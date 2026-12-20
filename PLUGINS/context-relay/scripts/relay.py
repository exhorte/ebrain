#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""context-relay : relais de contexte automatique pour Claude Code.

Sous-commandes appelées par les hooks :
  post-tool      PostToolUse   mesure le contexte, demande le relais au seuil
  stop           Stop          impose le relais si le tour s'achève au-dessus du seuil
  session-start  SessionStart  réinjecte le point de reprise après /clear
Sous-commandes manuelles :
  push           commit + push de l'arbre de travail, puis consigne de vidage
  begin          lance le relais tout de suite, quel que soit le contexte
  status         affiche contexte, seuil et phase
  reset          remet la phase à zéro

Bibliothèque standard seulement (Python 3.9 ou plus). Les hooks PostToolUse et Stop
tournent après chaque outil et chaque tour : sous le seuil, le script n'importe que
os, sys, json et time, et les modules lourds ne se chargent qu'au moment du besoin.
Un hook ne doit jamais casser une session : toute erreur interne est journalisée puis ignorée.
"""
from __future__ import annotations

import json
import os
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))

DEFAULTS = {
    "threshold": 750_000,       # tokens de contexte qui déclenchent le relais
    "rearmMargin": 100_000,     # tokens gagnés après un relais avant d'en redemander un
    "push": True,               # pousser après le commit
    "stage": "all",             # all (git add -A) | tracked (git add -u) | handoff (point de reprise seul)
    "handoffPath": ".claude/handoff/HANDOFF.md",
    "maxFileMB": 5,             # au-delà, le fichier n'est pas commité
    "pushTimeout": 120,
    "pendingTtlDays": 7,
    "commitTrailer": "Co-Authored-By: Claude <noreply@anthropic.com>",
    "exclude": [
        ".env", ".env.*", "*.pem", "*.key", "*.p12", "*.pfx", "id_rsa*", "id_ed25519*",
        "credentials*.json", "*.log", "*.tmp", "*.swp", ".DS_Store", "Thumbs.db",
        "__pycache__/", "node_modules/", ".venv/", "venv/",
    ],
}

SECRET_REGEXES = [
    r"-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----",
    r"\bgh[pousr]_[A-Za-z0-9]{30,}\b",
    r"\bgithub_pat_[A-Za-z0-9_]{40,}\b",
    r"\bsk-(?:ant-)?[A-Za-z0-9_\-]{20,}\b",
    r"\bAKIA[0-9A-Z]{16}\b",
    r"\bxox[abprs]-[A-Za-z0-9\-]{10,}\b",
    r"\bAIza[0-9A-Za-z_\-]{35}\b",
    r"(?i)\b(?:api[_-]?key|secret|token|passwd|password)\b\s*[:=]\s*['\"][^'\"\s]{16,}['\"]",
]

TOKEN_KEYS = ("input_tokens", "cache_creation_input_tokens", "cache_read_input_tokens")


# --------------------------------------------------------------------------- utilitaires légers

def home_dir() -> str:
    return os.path.expanduser("~")


def data_dir() -> str:
    path = os.environ.get("CLAUDE_PLUGIN_DATA") or os.path.join(home_dir(), ".claude", "context-relay")
    os.makedirs(path, exist_ok=True)
    return path


def log(msg: str) -> None:
    try:
        with open(os.path.join(data_dir(), "relay.log"), "a", encoding="utf-8") as f:
            f.write(f"{time.strftime('%Y-%m-%d %H:%M:%S')} {msg}\n")
    except Exception:
        pass


def emit(obj: dict) -> None:
    sys.stdout.write(json.dumps(obj, ensure_ascii=True))
    sys.stdout.flush()


def read_hook() -> dict:
    try:
        raw = sys.stdin.buffer.read().decode("utf-8", "replace")
        return json.loads(raw) if raw.strip() else {}
    except Exception:
        return {}


def read_json(path: str, default=None):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return default


def write_json(path: str, obj) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(obj, f)


def parse_tokens(value, default: int) -> int:
    """Accepte 750000, '750k', '0.75M', '750 000'."""
    if value is None or value == "":
        return default
    if isinstance(value, (int, float)):
        return int(value)
    s = str(value).strip().lower().replace(",", ".").replace(" ", "")
    mult = 1
    if s.endswith("k"):
        mult, s = 1_000, s[:-1]
    elif s.endswith("m"):
        mult, s = 1_000_000, s[:-1]
    try:
        return int(float(s) * mult)
    except ValueError:
        return default


def posix(path) -> str:
    return str(path).replace("\\", "/")


def fmt(n: int) -> str:
    return f"{n:,}".replace(",", " ")


def safe_name(s: str) -> str:
    return "".join(c if (c.isalnum() or c in "_.-") else "_" for c in (s or "unknown"))


def state_path(session_id: str) -> str:
    return os.path.join(data_dir(), "state", safe_name(session_id) + ".json")


def render(name: str, **values) -> str:
    from string import Template
    with open(os.path.join(HERE, name), encoding="utf-8") as f:
        text = f.read()
    return Template(text).safe_substitute({k: str(v) for k, v in values.items()})


# --------------------------------------------------------------------------- mesure du contexte

def context_tokens(transcript_path) -> int:
    """Taille du contexte = entrée de la dernière réponse (même formule que la ligne d'état)."""
    if not transcript_path:
        return 0
    path = str(transcript_path)
    try:
        size = os.path.getsize(path)
    except OSError:
        return 0
    window = 256 * 1024
    while True:
        start = max(0, size - window)
        with open(path, "rb") as f:
            f.seek(start)
            chunk = f.read()
        lines = chunk.split(b"\n")
        if start > 0:
            lines = lines[1:]  # première ligne probablement tronquée
        for raw in reversed(lines):
            if b'"assistant"' not in raw:
                continue
            try:
                obj = json.loads(raw)
            except ValueError:
                continue
            if obj.get("type") != "assistant" or obj.get("isSidechain"):
                continue
            usage = (obj.get("message") or {}).get("usage") or {}
            total = sum(int(usage.get(k) or 0) for k in TOKEN_KEYS)
            if total > 0:
                return total
        if start == 0:
            return 0
        window *= 4


def find_transcript(session_id: str):
    if not session_id:
        return None
    import glob
    pattern = os.path.join(home_dir(), ".claude", "projects", "*", f"{session_id}.jsonl")
    for p in glob.glob(pattern):
        return p
    return None


# --------------------------------------------------------------------------- configuration

def load_config(project: str) -> dict:
    cfg = dict(DEFAULTS)
    warnings = []
    for p in (os.path.join(home_dir(), ".claude", "context-relay.json"),
              os.path.join(project, ".claude", "relay.json")):
        if os.path.exists(p):
            try:
                with open(p, encoding="utf-8") as f:
                    cfg.update(json.load(f))
            except Exception as e:
                warnings.append(f"{p}: {e}")
    cfg["threshold"] = parse_tokens(os.environ.get("CONTEXT_RELAY_THRESHOLD", cfg["threshold"]), DEFAULTS["threshold"])
    if os.environ.get("CONTEXT_RELAY_PUSH") == "0":
        cfg["push"] = False
    if cfg["threshold"] > 1_000_000:
        warnings.append(
            f"seuil {fmt(cfg['threshold'])} tokens impossible à atteindre (fenêtre de 1 000 000 au plus) : "
            f"ramené à {fmt(DEFAULTS['threshold'])}. Pour 750 000 tokens, écrire 750000 ou 750k."
        )
        cfg["threshold"] = DEFAULTS["threshold"]
    cfg["_warnings"] = warnings
    cfg["_disabled"] = os.environ.get("CONTEXT_RELAY_DISABLE") == "1"
    return cfg


def project_of(h: dict) -> str:
    return os.environ.get("CLAUDE_PROJECT_DIR") or h.get("cwd") or os.getcwd()


class Ctx:
    """Contexte d'un relais : session, projet, configuration, fichiers d'état."""

    def __init__(self, session_id: str, project: str, cfg: dict | None = None):
        self.sid = session_id or "unknown"
        self.project = project
        self.cfg = cfg or load_config(project)
        self.handoff = os.path.join(project, *self.cfg["handoffPath"].split("/"))
        self.state_file = state_path(self.sid)
        import hashlib
        key = hashlib.sha1(os.path.normcase(os.path.abspath(project)).encode("utf-8")).hexdigest()[:16]
        self.pending_file = os.path.join(data_dir(), "pending", key + ".json")

    def state(self) -> dict:
        return read_json(self.state_file, {"phase": "idle"})

    def save(self, st: dict) -> None:
        write_json(self.state_file, st)

    def load_pending(self):
        return read_json(self.pending_file)

    def save_pending(self, pend: dict) -> None:
        write_json(self.pending_file, pend)

    def protocol(self, tokens: int) -> str:
        return render(
            "protocol.md", tokens=fmt(tokens), threshold=fmt(self.cfg["threshold"]),
            handoff=posix(self.handoff), script=posix(os.path.join(HERE, "relay.py")),
            session=self.sid, project=posix(self.project),
        )

    def clear_text(self) -> str:
        return render("clear.md", handoff=posix(self.handoff))

    def handoff_fresh(self, st: dict) -> bool:
        try:
            stat = os.stat(self.handoff)
        except OSError:
            return False
        return stat.st_size > 200 and stat.st_mtime >= st.get("requested_at", 0) - 5


def rearm(st: dict, tokens: int, cfg: dict) -> dict:
    """Remet la phase à zéro si le contexte a nettement baissé (compactage) ou beaucoup regrossi."""
    phase = st.get("phase", "idle")
    if phase == "idle":
        return st
    if tokens < cfg["threshold"] * 0.6:
        return {"phase": "idle"}
    if phase in ("pushed", "failed") and tokens >= st.get("tokens_at_end", 0) + cfg["rearmMargin"]:
        return {"phase": "idle"}
    return st


def load_rearmed(ctx: Ctx, tokens: int) -> dict:
    """État de la session, remis à zéro (et enregistré) si le contexte a nettement changé."""
    before = ctx.state()
    after = rearm(before, tokens, ctx.cfg)
    if after is not before:
        ctx.save(after)
    return after


# --------------------------------------------------------------------------- git

def git(args, cwd, timeout=60):
    import subprocess
    env = dict(os.environ, GIT_TERMINAL_PROMPT="0", GCM_INTERACTIVE="never", LC_ALL="C")
    r = subprocess.run(
        ["git", "-c", "core.quotepath=false", *args], cwd=cwd, capture_output=True, text=True,
        encoding="utf-8", errors="replace", timeout=timeout, env=env,
    )
    return r.returncode, (r.stdout or "").strip(), (r.stderr or "").strip()


def excluded_by_pattern(path: str, patterns) -> str | None:
    import fnmatch
    base = path.rsplit("/", 1)[-1]
    for pat in patterns:
        if pat.endswith("/"):
            if f"/{pat}" in f"/{path}":
                return f"dossier exclu ({pat})"
        elif fnmatch.fnmatch(base, pat) or fnmatch.fnmatch(path, pat):
            return f"motif exclu ({pat})"
    return None


def scan_staged_for_secrets(root: str) -> dict:
    """Retourne {fichier: motif} pour chaque fichier dont les lignes ajoutées ressemblent à un secret."""
    import re
    patterns = [re.compile(p) for p in SECRET_REGEXES]
    _, diff, _ = git(["diff", "--cached", "--no-color", "-U0", "--no-ext-diff"], root, timeout=120)
    hits, current = {}, None
    for line in diff.splitlines():
        if line.startswith("+++ "):
            current = line[6:].rstrip("\t") if line.startswith("+++ b/") else None
        elif line.startswith("+") and current and current not in hits:
            if any(p.search(line) for p in patterns):
                hits[current] = "secret probable"
    return hits


def do_push(ctx: Ctx, tokens: int, reason: str = "relais de contexte") -> dict:
    import shutil
    from pathlib import Path
    cfg = ctx.cfg
    res = {"status": "ok", "committed": False, "sha": None, "branch": None, "pushed": False,
           "remote": None, "excluded": [], "warnings": [], "error": None}
    if not shutil.which("git"):
        res.update(status="no-git", error="git introuvable")
        return res
    import subprocess
    try:
        rc, root, _ = git(["rev-parse", "--show-toplevel"], ctx.project)
        if rc != 0:
            res.update(status="no-git", error="le dossier n'est pas un dépôt git")
            return res
        _, branch, _ = git(["symbolic-ref", "--short", "-q", "HEAD"], root)
        res["branch"] = branch or None

        # 1. indexation
        handoff_rel = None
        try:
            handoff_rel = Path(ctx.handoff).resolve().relative_to(Path(root).resolve()).as_posix()
        except ValueError:
            res["warnings"].append("le point de reprise est hors du dépôt : non versionné")
        if cfg["stage"] == "all":
            git(["add", "-A"], root, timeout=120)
        elif cfg["stage"] == "tracked":
            git(["add", "-u"], root, timeout=120)
        if handoff_rel and os.path.exists(ctx.handoff):
            if git(["check-ignore", "-q", "--", handoff_rel], root)[0] == 0:
                res["warnings"].append(f"{handoff_rel} est ignoré par .gitignore : il reste local, non poussé")
            else:
                git(["add", "--", handoff_rel], root)

        # 2. exclusions : motifs, taille, secrets
        _, names, _ = git(["diff", "--cached", "--name-only", "-z"], root)
        staged = [n for n in names.split("\0") if n]
        drop = {}
        limit = cfg["maxFileMB"] * 1024 * 1024
        for name in staged:
            why = excluded_by_pattern(name, cfg["exclude"])
            if why:
                drop[name] = why
                continue
            try:
                if os.path.getsize(os.path.join(root, name)) > limit:
                    drop[name] = f"plus de {cfg['maxFileMB']} Mo"
            except OSError:
                pass
        for name, why in scan_staged_for_secrets(root).items():
            drop.setdefault(name, why)
        if drop:
            rc, _, _ = git(["restore", "--staged", "--", *drop], root)
            if rc != 0:
                git(["rm", "--cached", "-q", "--ignore-unmatch", "--", *drop], root)
            res["excluded"] = sorted(drop.items())

        # 3. commit
        if git(["diff", "--cached", "--quiet"], root)[0] == 1:
            subject = f"chore(relay): {reason}, contexte à {tokens // 1000}k tokens"
            body = cfg["commitTrailer"] or ""
            rc, _, err = git(["commit", "-q", "-m", subject] + (["-m", body] if body else []), root, timeout=120)
            if rc != 0:
                res.update(status="error", error=f"commit refusé : {err[:300]}")
                return res
            res["committed"] = True
        _, sha, _ = git(["rev-parse", "--short", "HEAD"], root)
        res["sha"] = sha or None

        # 4. push
        if not cfg["push"]:
            res["warnings"].append("push désactivé par la configuration")
        elif not branch:
            res["warnings"].append("HEAD détaché : pas de push")
        else:
            remote_list = git(["remote"], root)[1].split()
            if not remote_list:
                res["warnings"].append("aucun remote configuré : rien à pousser")
            else:
                has_upstream = git(["rev-parse", "--abbrev-ref", "@{u}"], root)[0] == 0
                remote = "origin" if "origin" in remote_list else remote_list[0]
                args = ["push"] if has_upstream else ["push", "-u", remote, branch]
                rc, out, err = git(args, root, timeout=cfg["pushTimeout"])
                if rc == 0:
                    res["pushed"], res["remote"] = True, remote
                else:
                    res.update(status="partial", error=f"push refusé : {(err or out)[:300]}")
    except subprocess.TimeoutExpired:
        res.update(status="partial", error="délai dépassé pendant une commande git")
    except Exception as e:  # ne jamais casser le relais pour une erreur git
        log(f"do_push: {e!r}")
        res.update(status="error", error=repr(e))
    return res


def format_result(res: dict) -> str:
    lines = []
    if res["status"] == "no-git":
        lines.append(f"Git : {res['error']}. Point de reprise écrit sur disque seulement.")
    else:
        what = f"commit {res['sha']}" if res["committed"] else f"aucun changement à commiter (HEAD {res['sha']})"
        lines.append(f"Git : {what} sur « {res['branch'] or 'HEAD détaché'} ».")
        lines.append(f"Push : réussi vers {res['remote']}." if res["pushed"] else "Push : NON effectué.")
    for name, why in res["excluded"]:
        lines.append(f"Exclu du commit : {name} ({why}).")
    for w in res["warnings"]:
        lines.append(f"Attention : {w}.")
    if res["error"] and res["status"] != "no-git":
        lines.append(f"Erreur : {res['error']}")
    return "\n".join(lines)


def run_push(ctx: Ctx, tokens: int, st: dict, reason: str = "relais de contexte"):
    """Commit + push, enregistre la reprise en attente, et retourne (état, texte pour Claude)."""
    res = do_push(ctx, tokens, reason)
    summary = format_result(res)
    ok = res["status"] == "ok" and (res["pushed"] or not ctx.cfg["push"])
    ctx.save_pending({
        "created_at": time.time(), "from_session": ctx.sid, "tokens": tokens,
        "handoff": ctx.handoff, "git": summary, "push_ok": bool(res["pushed"]), "consumed": False,
    })
    st.update(phase="pushed", tokens_at_end=tokens, clear_prompted=True, push_ok=ok, sha=res.get("sha"))
    ctx.save(st)
    return st, summary


# --------------------------------------------------------------------------- hooks

def new_request(tokens: int) -> dict:
    return {"phase": "requested", "requested_at": time.time(), "tokens": tokens, "blocks": 0, "calls": 0, "nudges": 1}


def cmd_post_tool(h: dict) -> None:
    if h.get("agent_id"):  # appel venu d'un sous-agent
        return
    project = project_of(h)
    cfg = load_config(project)
    if cfg["_disabled"]:
        return
    sid = h.get("session_id", "")
    tokens = context_tokens(h.get("transcript_path"))
    quick = read_json(state_path(sid), {"phase": "idle"})
    if quick.get("phase", "idle") == "idle" and tokens < cfg["threshold"]:
        return  # chemin rapide : rien d'autre à charger

    ctx = Ctx(sid, project, cfg)
    st = load_rearmed(ctx, tokens)
    if st.get("phase", "idle") == "idle":
        if tokens < cfg["threshold"]:
            return
        ctx.save(new_request(tokens))
        emit({"hookSpecificOutput": {"hookEventName": "PostToolUse", "additionalContext": ctx.protocol(tokens)}})
    elif st["phase"] == "requested":
        st["calls"] = st.get("calls", 0) + 1
        if st["calls"] >= 20 and st.get("nudges", 0) < 3:
            st["calls"], st["nudges"] = 0, st.get("nudges", 0) + 1
            ctx.save(st)
            emit({"hookSpecificOutput": {"hookEventName": "PostToolUse", "additionalContext":
                  "RAPPEL : le relais de contexte est en attente. Termine l'unité de travail en cours puis "
                  f"exécute les étapes 1 à 4 du protocole (point de reprise : {posix(ctx.handoff)})."}})
        else:
            ctx.save(st)


def cmd_stop(h: dict) -> None:
    project = project_of(h)
    cfg = load_config(project)
    if cfg["_disabled"]:
        return
    sid = h.get("session_id", "")
    tokens = context_tokens(h.get("transcript_path"))
    quick = read_json(state_path(sid), {"phase": "idle"})
    if quick.get("phase", "idle") == "idle" and tokens < cfg["threshold"]:
        return

    ctx = Ctx(sid, project, cfg)
    st = load_rearmed(ctx, tokens)
    phase = st.get("phase", "idle")

    if phase == "idle":
        if tokens < cfg["threshold"] or h.get("stop_hook_active"):
            return
        ctx.save(new_request(tokens))
        emit({"decision": "block", "reason": ctx.protocol(tokens)})
        return

    if phase == "requested":
        if ctx.handoff_fresh(st):
            st, summary = run_push(ctx, tokens, st)
            emit({"decision": "block", "reason": "Point de reprise détecté. Sauvegarde Git effectuée automatiquement :\n"
                                                 f"{summary}\n\n{ctx.clear_text()}"})
            return
        st["blocks"] = st.get("blocks", 0) + 1
        if st["blocks"] > 2:
            st.update(phase="failed", tokens_at_end=tokens)
            ctx.save(st)
            emit({"systemMessage": f"context-relay : le point de reprise {posix(ctx.handoff)} n'a pas été écrit, "
                                   "relais abandonné. Lance /context-relay:relay pour le refaire."})
            return
        ctx.save(st)
        emit({"decision": "block", "reason": f"Le point de reprise {posix(ctx.handoff)} est absent ou périmé. "
                                             "Écris-le maintenant (étape 2 du protocole de relais), puis termine ton tour."})
    # pushed ou failed : le relais est fait, Claude peut s'arrêter


def cmd_session_start(h: dict) -> None:
    project = project_of(h)
    cfg = load_config(project)
    if cfg["_disabled"]:
        return
    ctx = Ctx(h.get("session_id", ""), project, cfg)
    cleanup_old()
    pend = ctx.load_pending()
    if not pend or pend.get("consumed"):
        return
    if time.time() - pend.get("created_at", 0) > cfg["pendingTtlDays"] * 86400:
        return
    handoff = pend.get("handoff", "")
    try:
        with open(handoff, encoding="utf-8") as f:
            content = f.read()[:20000]
    except OSError:
        return
    pend["consumed"] = True
    ctx.save_pending(pend)
    text = render("resume.md", tokens=fmt(pend.get("tokens", 0)), git_line=pend.get("git", ""),
                  handoff=posix(handoff), content=content)
    hso = {"hookEventName": "SessionStart", "additionalContext": text}
    if h.get("source") == "clear":
        # Champ documenté pour le mode -p, sans effet connu ailleurs : la reprise passe sinon
        # par la tâche planifiée du protocole ou par le premier message de l'utilisateur.
        hso["initialUserMessage"] = f"Reprise après relais de contexte : poursuis la « Prochaine action » de {posix(handoff)}."
    emit({"hookSpecificOutput": hso})


def cleanup_old() -> None:
    cutoff = time.time() - 14 * 86400
    for sub in ("state", "pending"):
        folder = os.path.join(data_dir(), sub)
        if not os.path.isdir(folder):
            continue
        for name in os.listdir(folder):
            p = os.path.join(folder, name)
            try:
                if name.endswith(".json") and os.path.getmtime(p) < cutoff:
                    os.remove(p)
            except OSError:
                pass


# --------------------------------------------------------------------------- commandes manuelles

def manual_ctx(args):
    project = args.project or os.environ.get("CLAUDE_PROJECT_DIR") or os.getcwd()
    transcript = args.transcript or find_transcript(args.session)
    ctx = Ctx(args.session or "manual", project)
    tokens = context_tokens(transcript) if transcript else 0
    return ctx, tokens, ctx.state()


def cmd_push(args) -> None:
    ctx, tokens, st = manual_ctx(args)
    if st.get("phase", "idle") == "idle":  # push lancé sans relais préalable : on le trace quand même
        st = {"phase": "requested", "requested_at": 0}
    st, summary = run_push(ctx, tokens or st.get("tokens", 0), st)
    print(summary)
    print()
    print(ctx.clear_text())


def cmd_begin(args) -> None:
    ctx, tokens, _ = manual_ctx(args)
    ctx.save(new_request(tokens))
    print(ctx.protocol(tokens))


def cmd_status(args) -> None:
    ctx, tokens, st = manual_ctx(args)
    thr = ctx.cfg["threshold"]
    print(f"Contexte  : {fmt(tokens)} tokens ({tokens * 100 // max(thr, 1)} % du seuil)")
    print(f"Seuil     : {fmt(thr)} tokens")
    print(f"Phase     : {st.get('phase', 'idle')}")
    print(f"Reprise   : {posix(ctx.handoff)} ({'présent' if os.path.exists(ctx.handoff) else 'absent'})")
    print(f"Push auto : {'oui' if ctx.cfg['push'] else 'non'} (indexation : {ctx.cfg['stage']})")
    print(f"Désactivé : {'oui' if ctx.cfg['_disabled'] else 'non'}")
    for w in ctx.cfg["_warnings"]:
        print(f"Alerte    : {w}")


def cmd_reset(args) -> None:
    ctx, _, _ = manual_ctx(args)
    ctx.save({"phase": "idle"})
    print("Phase remise à zéro.")


HOOKS = {"post-tool": cmd_post_tool, "stop": cmd_stop, "session-start": cmd_session_start}
MANUAL = {"push": cmd_push, "begin": cmd_begin, "status": cmd_status, "reset": cmd_reset}


def main() -> None:
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd in HOOKS:
        try:
            HOOKS[cmd](read_hook())
        except Exception as e:  # un hook ne casse jamais la session
            log(f"{cmd}: {e!r}")
        return
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except Exception:
        pass
    import argparse
    parser = argparse.ArgumentParser(prog="relay.py", description=__doc__,
                                     formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest="cmd", required=True)
    for name in HOOKS:
        sub.add_parser(name, help="appelé par un hook")
    for name in MANUAL:
        p = sub.add_parser(name)
        p.add_argument("--session", default="")
        p.add_argument("--project", default="")
        p.add_argument("--transcript", default="")
    args = parser.parse_args()
    MANUAL[args.cmd](args)


if __name__ == "__main__":
    main()
