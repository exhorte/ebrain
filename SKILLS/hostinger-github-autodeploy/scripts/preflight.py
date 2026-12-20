#!/usr/bin/env python3
"""Pré-vol avant de relier un dépôt GitHub à Hostinger (déploiement automatique).

Vérifie, AVANT de toucher à hPanel, que le dépôt est prêt à être déployé depuis
la branche choisie : branche présente et poussée, arbre propre, package.json
(scripts build/start, moteur Node), gestionnaire de paquets et lockfile suivi,
secrets non versionnés, variables d'environnement attendues (noms seulement),
dépôt GitHub (visibilité, branche par défaut, webhooks).

Détecte aussi le TYPE DE SITE (ligne « Type de site ») : application Node.js (flux A du
skill) ou site statique (flux B : export Next.js « output: 'export' », GitHub Actions +
branche de publication + GIT d'hPanel). Pour un site statique, --branch est la branche
de travail (celle dont chaque push déclenche le workflow).

Usage :
    python preflight.py <racine-du-depot> --branch <branche> [options]

Options :
    --root-dir <dossier>   dossier de l'application dans le dépôt (défaut : racine)
    --publish-branch <b>   flux B : branche de publication (ex. deploy) ; contrôle son
                           état sur GitHub, le workflow et le script de publication,
                           les règles de public/.htaccess
    --output-dir <dossier> flux B : dossier de sortie du build (défaut : out)
    --clean-build          clone frais de la branche, puis npm ci + npm run build
                           (EXÉCUTE le code du dépôt : à réserver à TES dépôts ;
                           lourd : plusieurs minutes, sature le processeur) ;
                           site statique : contrôle aussi <sortie>/index.html et .htaccess
    --workdir <dossier>    où cloner pour --clean-build (défaut : dossier temporaire)
    --keep                 garde le clone de --clean-build

Lecture seule sans --clean-build : seules les commandes git et gh (facultatif) sont
lancées, package.json est lu comme du JSON. Aucune valeur de variable
d'environnement n'est jamais affichée. Aucune dépendance externe.
Code de sortie : 1 s'il y a au moins un ÉCHEC, sinon 0.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import stat
import subprocess
import sys
import tempfile
from pathlib import Path

# Console Windows (cp1252) : forcer l'UTF-8 pour ne jamais planter sur un caractère comme « ≠ ».
for _stream in (sys.stdout, sys.stderr):
    try:
        _stream.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, ValueError):
        pass

SKIP_DIRS = {"node_modules", ".next", "dist", "build", ".git", ".turbo", ".vercel", "out",
             "coverage", ".svelte-kit", ".nuxt", ".output", ".cache"}
SRC_EXT = {".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".vue", ".svelte", ".astro"}
LOCKFILES = {
    "package-lock.json": "npm",
    "pnpm-lock.yaml": "pnpm",
    "yarn.lock": "yarn",
    "bun.lockb": "bun",
    "bun.lock": "bun",
}
# Frameworks reconnus -> (libellé, vérifié sur Hostinger ?)
FRAMEWORKS = [
    ("next", "Next.js", True),
    ("nuxt", "Nuxt", False),
    ("@nestjs/core", "NestJS", False),
    ("express", "Express", False),
    ("fastify", "Fastify", False),
    ("astro", "Astro", False),
    ("@sveltejs/kit", "SvelteKit", False),
    ("vite", "Vite", False),
    ("react-scripts", "Create React App", False),
]

results: list[tuple[str, str, str]] = []
default_branch: str | None = None  # renseignée par check_github (branche par défaut du dépôt)


def add(level: str, title: str, detail: str = "") -> None:
    results.append((level, title, detail))


def run(cmd: list[str], cwd: Path | None = None, timeout: int = 60) -> tuple[int, str]:
    try:
        p = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, timeout=timeout,
                           encoding="utf-8", errors="replace")
        return p.returncode, (p.stdout + p.stderr).strip()
    except FileNotFoundError:
        return 127, f"commande introuvable : {cmd[0]}"
    except subprocess.TimeoutExpired:
        return 124, "délai dépassé"


def parse_github(url: str) -> tuple[str, str] | None:
    m = re.search(r"github\.com[:/]+([^/]+)/([^/]+?)(?:\.git)?/?$", url.strip())
    return (m.group(1), m.group(2)) if m else None


def major(version_spec: str) -> int | None:
    m = re.search(r"(\d+)", version_spec or "")
    return int(m.group(1)) if m else None


def check_git(repo: Path, branch: str) -> tuple[str | None, str | None]:
    rc, top = run(["git", "rev-parse", "--show-toplevel"], repo)
    if rc != 0:
        add("ECHEC", "Dossier Git", f"{repo} n'est pas dans un dépôt Git")
        return None, None
    rc, url = run(["git", "remote", "get-url", "origin"], repo)
    gh = parse_github(url) if rc == 0 else None
    if not gh:
        add("ECHEC", "Remote origin", f"origine GitHub introuvable (obtenu : {url or 'aucun remote'})")
        return None, None
    owner, name = gh
    add("OK", "Dépôt GitHub", f"{owner}/{name}")

    rc, out = run(["git", "ls-remote", "--heads", "origin", branch], repo, 90)
    remote_sha = out.split()[0] if rc == 0 and out else ""
    if not remote_sha:
        add("ECHEC", f"Branche « {branch} » sur GitHub", "introuvable côté distant (non poussée ou nom inexact)")
        return owner, name
    add("OK", f"Branche « {branch} » sur GitHub", f"présente ({remote_sha[:7]})")

    rc, cur = run(["git", "rev-parse", "--abbrev-ref", "HEAD"], repo)
    cur = cur if rc == 0 else "?"
    rc, local_sha = run(["git", "rev-parse", f"refs/heads/{branch}"], repo)
    if rc != 0:
        add("AVERT", "Branche locale", f"aucune branche locale « {branch} » (courante : {cur}) : le contrôle suivant compare avec GitHub uniquement")
    elif local_sha.split()[0] != remote_sha:
        add("ECHEC", "Local ≠ GitHub", f"« {branch} » local {local_sha[:7]} ≠ distant {remote_sha[:7]} : pousser (ou récupérer) avant de déployer")
    else:
        add("OK", "Local = GitHub", f"« {branch} » identique des deux côtés")
    if cur != branch and cur != "?":
        add("INFO", "Branche courante du dossier", f"{cur} (déployé : « {branch} », pas la branche courante)")

    rc, st = run(["git", "status", "--porcelain"], repo)
    lines = [l for l in st.splitlines() if l.strip()]
    if lines:
        shown = "; ".join(l.strip() for l in lines[:8]) + (f" … (+{len(lines) - 8})" if len(lines) > 8 else "")
        add("AVERT", "Arbre de travail non propre", f"{len(lines)} élément(s) non commités : ils ne seront PAS déployés ({shown})")
    else:
        add("OK", "Arbre de travail propre")
    return owner, name


def detect_framework(deps: dict) -> tuple[str, bool] | None:
    for key, label, verified in FRAMEWORKS:
        if key in deps:
            return label, verified
    return None


def check_package(repo: Path, app_dir: Path, branch: str) -> bool:
    """Contrôle package.json et le framework ; renvoie True si le site est un export statique (flux B)."""
    is_static = False
    pkg_path = app_dir / "package.json"
    if not pkg_path.is_file():
        add("ECHEC", "package.json", f"introuvable dans {app_dir} : pas une application Node, ou « répertoire root » à préciser (--root-dir)")
        return False
    try:
        pkg = json.loads(pkg_path.read_text(encoding="utf-8"))
    except Exception as exc:  # noqa: BLE001
        add("ECHEC", "package.json", f"illisible : {exc}")
        return False
    scripts = pkg.get("scripts", {})
    deps = {**pkg.get("dependencies", {}), **pkg.get("devDependencies", {})}
    add("OK", "package.json", f"nom « {pkg.get('name', '?')} »")

    fw = detect_framework(deps)
    if fw:
        label, verified = fw
        add("OK" if verified else "AVERT", f"Framework : {label}",
            "préréglage vérifié sur Hostinger" if verified else "préréglage Hostinger NON vérifié avec ce skill : lire l'écran « Configuration de la construction »")
    else:
        add("AVERT", "Framework", "non reconnu : choisir le préréglage à la main dans l'assistant")

    build = scripts.get("build")
    if not build:
        add("ECHEC", "Script « build »", "absent de package.json : Hostinger lance « npm run build »")
    else:
        add("OK", "Script « build »", build)
    start = scripts.get("start")

    # Type de site : export statique Next.js (vérifié) ou autre
    if "next" in deps:
        for name in ("next.config.ts", "next.config.js", "next.config.mjs"):
            cfg = app_dir / name
            if cfg.is_file():
                text = cfg.read_text(encoding="utf-8", errors="replace")
                if re.search(r"output\s*:\s*['\"]export['\"]", text):
                    is_static = True
    if is_static:
        add("INFO", "Type de site", "SITE STATIQUE (Next.js « output: 'export' ») : suivre le flux B du skill (GitHub Actions + branche de publication + GIT d'hPanel, references/site-statique.md), PAS l'assistant « Déployer depuis Git » des applications Node")
        add("INFO", "Script « start »", f"{start} (inutilisé par un site statique)" if start else "absent : normal pour un site statique")
    elif not start and fw and fw[0] in ("Vite", "Astro", "Create React App"):
        add("AVERT", "Type de site", f"probablement statique ({fw[0]}, pas de script « start ») : le flux B n'est PAS vérifié avec ce générateur (dossier de sortie, contrôles et .htaccess à adapter) ; confirmer le type avec l'utilisateur")
        add("INFO", "Script « start »", "absent")
    else:
        add("INFO", "Type de site", "application Node.js (flux A du skill) si le site tourne sur un serveur Node ; en cas de doute, demander à l'utilisateur")
        add("OK" if start else "AVERT", "Script « start »", start or "absent (nécessaire pour une application Node ; un site statique n'en a pas besoin : voir le flux B)")

    nv = pkg.get("engines", {}).get("node")
    add("INFO", "Moteur Node demandé", nv or "non précisé (hPanel propose une version, 22.x choisie avec succès pour Next.js 16)")

    if "next" in deps:
        nmaj = major(deps["next"])
        if nmaj and nmaj >= 16 and "--webpack" not in (build or "") and not is_static:
            add("INFO", "Next.js ≥ 16 et Turbopack", "si le build Hostinger échoue avec une erreur Turbopack (« node process exited… »), utiliser « next build --webpack »")

    # gestionnaire de paquets et lockfile suivi par git
    found = [n for n in LOCKFILES if (app_dir / n).is_file()]
    if not found:
        add("AVERT", "Lockfile", "aucun lockfile : les versions installées par Hostinger peuvent différer des tiennes")
    else:
        rc, tracked = run(["git", "ls-files", "--", *[str((app_dir / n).relative_to(repo)).replace("\\", "/") for n in found]], repo)
        tracked_names = {Path(t).name for t in tracked.splitlines()}
        for n in found:
            mgr = LOCKFILES[n]
            if n in tracked_names:
                add("OK", f"Lockfile {n}", f"suivi par git : choisir « {mgr} » comme gestionnaire de paquets")
            else:
                add("ECHEC", f"Lockfile {n}", "présent mais NON suivi par git : Hostinger ne le verra pas")

    # secrets versionnés
    rc, files = run(["git", "ls-files"], repo)
    envs = [f for f in files.splitlines() if re.search(r"(^|/)\.env(\.|$)", f) and not re.search(r"\.(example|sample|template)$", f)]
    if envs:
        add("ECHEC", "Fichiers .env versionnés", "à retirer de Git et des clés à changer : " + ", ".join(envs[:5]))
    else:
        add("OK", "Aucun fichier .env versionné")

    # variables d'environnement utilisées (noms seulement)
    names: set[str] = set()
    for p in app_dir.rglob("*"):
        if p.suffix in SRC_EXT and not (set(p.relative_to(app_dir).parts) & SKIP_DIRS):
            try:
                text = p.read_text(encoding="utf-8", errors="ignore")
            except OSError:
                continue
            names.update(re.findall(r"process\.env\.([A-Z][A-Z0-9_]+)", text))
            names.update(re.findall(r"import\.meta\.env\.([A-Z][A-Z0-9_]+)", text))
    names -= {"NODE_ENV"}
    if names:
        add("INFO", "Variables d'environnement utilisées", ", ".join(sorted(names)) + "  → à créer dans l'assistant (« Variables d'environnement ») ; les valeurs sensibles sont saisies PAR L'UTILISATEUR")
    else:
        add("OK", "Variables d'environnement", "aucune utilisée dans le code (rien à renseigner)")
    return is_static


def check_github(owner: str, name: str, branch: str) -> None:
    global default_branch
    rc, out = run(["gh", "auth", "status"], None, 30)
    if rc == 127:
        add("INFO", "GitHub CLI", "gh absent : contrôles GitHub ignorés")
        return
    if rc != 0:
        add("INFO", "GitHub CLI", "non connecté : contrôles GitHub ignorés")
        return
    rc, out = run(["gh", "repo", "view", f"{owner}/{name}", "--json", "visibility,defaultBranchRef"], None, 30)
    if rc == 0:
        try:
            info = json.loads(out)
            vis = info.get("visibility", "?")
            default = (info.get("defaultBranchRef") or {}).get("name", "?")
            default_branch = default if default != "?" else None
            add("OK" if vis == "PUBLIC" else "AVERT", "Visibilité du dépôt",
                f"{vis}" + ("" if vis == "PUBLIC" else " : dépôt privé, parcours NON vérifié (autorisation GitHub sur le dépôt, geste de l'utilisateur)"))
            if default != branch:
                add("AVERT", "Branche demandée ≠ branche par défaut",
                    f"demandée « {branch} », par défaut « {default} » : l'assistant hPanel préremplit la branche par défaut, la changer avant « Déployer »")
            else:
                add("OK", "Branche demandée = branche par défaut", default)
        except json.JSONDecodeError:
            add("INFO", "gh repo view", "réponse illisible")
    else:
        add("AVERT", "gh repo view", out.splitlines()[0] if out else "échec")
    rc, out = run(["gh", "api", f"repos/{owner}/{name}/hooks", "--jq", "length"], None, 30)
    if rc == 0 and out.strip().isdigit():
        n = int(out.strip())
        add("INFO", "Webhooks du dépôt", f"{n} (Hostinger passe par son intégration GitHub : zéro est normal)")


def check_static_output(app: Path, out_dir: str) -> tuple[str, str, str]:
    """Contrôle la sortie d'un build statique : index.html et .htaccess (fichier caché) présents.

    Renvoie (niveau, titre, détail). Lecture seule.
    """
    out = app / out_dir
    if not out.is_dir():
        return ("ECHEC", f"Sortie statique « {out_dir}/ »",
                "dossier absent après le build : mauvais dossier de sortie (--output-dir) ou export non activé")
    missing = [n for n in ("index.html", ".htaccess") if not (out / n).is_file()]
    if missing:
        return ("ECHEC", f"Sortie statique « {out_dir}/ »",
                "fichier(s) absent(s) : " + ", ".join(missing)
                + " (un .htaccess dans public/ est recopié dans la sortie par Next ; sans lui, HTTPS, 404 de marque et blocage de .git disparaissent)")
    return ("OK", f"Sortie statique « {out_dir}/ »",
            "index.html et .htaccess présents (attention : un build Windows peut ranger les fichiers __next.* autrement que le build Linux de GitHub)")


def check_static(repo: Path, app_dir: Path, branch: str, publish_branch: str | None) -> None:
    """Contrôles propres au flux B (site statique) : branche de publication, workflow, .htaccess."""
    if not publish_branch:
        add("INFO", "Branche de publication", "non précisée : relancer avec --publish-branch <nom> (ex. deploy) pour contrôler son état sur GitHub")
    else:
        if publish_branch == branch:
            add("ECHEC", "Branche de publication", f"« {publish_branch} » est aussi la branche de travail : Hostinger suivrait le code source et casserait le site")
        else:
            rc, out = run(["git", "ls-remote", "--heads", "origin", publish_branch], repo, 90)
            sha = out.split()[0] if rc == 0 and out else ""
            if sha:
                add("AVERT", f"Branche de publication « {publish_branch} »",
                    f"existe déjà ({sha[:7]}) : le script de publication REMPLACE tout son contenu par la sortie du build (sans force-push) ; ne continuer que s'il s'agit d'une ancienne publication de ce site, sinon choisir un autre nom")
            else:
                add("OK", f"Branche de publication « {publish_branch} »", "n'existe pas encore : elle sera créée par le premier run du workflow")
            if default_branch and publish_branch != default_branch:
                add("AVERT", "Formulaire GIT d'hPanel",
                    f"il préselectionne la branche par défaut (« {default_branch} », le code source) : choisir « {publish_branch} » et relire le champ avant « Déployer »")

    # Workflow et script de publication : présents et suivis par git (GitHub ne verra pas le reste)
    rc, tracked = run(["git", "ls-files", ".github"], repo)
    tracked_files = tracked.splitlines() if rc == 0 else []
    workflows = [f for f in tracked_files if re.match(r"\.github/workflows/[^/]+\.ya?ml$", f)]
    has_script = ".github/scripts/publish-deploy.sh" in tracked_files
    if workflows:
        add("OK", "Workflow GitHub Actions", ", ".join(workflows) + " (suivi par git)")
    elif (repo / ".github").is_dir():
        add("AVERT", "Workflow GitHub Actions", ".github/ présent mais aucun workflow suivi par git : commiter et pousser (geste de l'utilisateur)")
    else:
        add("INFO", "Workflow GitHub Actions", "absent : à copier depuis assets/site-statique/ (deploy.yml, publish-deploy.sh) puis à faire commiter par l'utilisateur")
    if workflows and not has_script:
        add("AVERT", "Script de publication", ".github/scripts/publish-deploy.sh absent ou non suivi par git (le workflow modèle l'appelle)")
    elif has_script:
        add("OK", "Script de publication", ".github/scripts/publish-deploy.sh (suivi par git)")

    # public/.htaccess : blocage de .git et réécriture conditionnelle des préchargements Next
    htaccess = app_dir / "public" / ".htaccess"
    if not htaccess.is_file():
        add("AVERT", "public/.htaccess", "absent : sans lui, pas de HTTPS forcé, pas de 404 de marque, pas de blocage de .git dans public_html")
    else:
        text = htaccess.read_text(encoding="utf-8", errors="replace")
        if re.search(r"RedirectMatch\s+404\s+/\\\.git", text):
            add("OK", "public/.htaccess : blocage de .git", "règle « RedirectMatch 404 /\\.git » présente (le GIT d'hPanel clone dans public_html)")
        else:
            add("AVERT", "public/.htaccess : blocage de .git", "règle « RedirectMatch 404 /\\.git » absente : le workflow modèle refusera de publier ; le GIT d'hPanel clone dans public_html")
        if re.search(r"__next\\?\.", text) and "!-f" not in text:
            add("AVERT", "public/.htaccess : préchargements Next", "réécriture « __next.* » sans « RewriteCond %{REQUEST_FILENAME} !-f » : 404 possibles selon que le build est Linux ou Windows")
        elif "__next" in text:
            add("OK", "public/.htaccess : préchargements Next", "réécriture conditionnée par « !-f »")


def force_rmtree(path: Path) -> None:
    """Supprime un dossier même avec des fichiers en lecture seule (.git sous Windows)."""
    def fix(func, p, *_exc):
        try:
            os.chmod(p, stat.S_IWRITE)
            func(p)
        except OSError:
            pass
    if sys.version_info >= (3, 12):
        shutil.rmtree(path, onexc=lambda func, p, exc: fix(func, p))
    else:
        shutil.rmtree(path, onerror=lambda func, p, exc: fix(func, p))


def summarize_failure(out: str) -> str:
    """Début utile d'un échec : premières lignes d'erreur, puis les dernières lignes."""
    lines = [l.strip() for l in out.splitlines() if l.strip()]
    errs = [l[:220] for l in lines if re.search(r"(?i)\b(error|failed|cannot|enoent|eresolve)\b", l)]
    head = errs[:5]
    tail = [l[:220] for l in lines[-3:]]
    text = "\n".join(dict.fromkeys(head + tail))
    if re.search(r"(?i)next/font|google fonts|font-loader|next-font", out):
        text += ("\nIndice : échec du chargement des polices Google (next/font). Cas vu une fois, passager (le second essai a réussi), "
                 "cause non établie : refaire un essai ; si cela se reproduit, auto-héberger les polices (next/font/local).")
    return text


def clean_build(owner: str, name: str, branch: str, workdir: str | None, keep: bool, app_rel: str,
                static: bool = False, out_dir: str = "out") -> None:
    base = Path(workdir) if workdir else Path(tempfile.mkdtemp(prefix="hostinger-preflight-"))
    base.mkdir(parents=True, exist_ok=True)
    dest = base / "clone"
    if dest.exists():
        force_rmtree(dest)
    url = f"https://github.com/{owner}/{name}.git"
    print(f"… clone frais de {owner}/{name}@{branch} dans {dest}", flush=True)
    rc, out = run(["git", "clone", "--depth", "1", "--branch", branch, url, str(dest)], None, 600)
    if rc != 0:
        add("ECHEC", "Clone frais", out.splitlines()[-1] if out else "échec")
        return
    app = dest / app_rel if app_rel else dest
    npm = shutil.which("npm")
    if not npm:
        add("ECHEC", "npm", "introuvable dans le PATH")
        return
    print("… npm ci (peut durer 1 à 2 minutes)", flush=True)
    rc, out = run([npm, "ci"], app, 1200)
    (base / "npm-ci.log").write_text(out, encoding="utf-8", errors="replace")
    if rc != 0:
        add("ECHEC", "npm ci sur clone frais", summarize_failure(out) + f"\nJournal complet : {base / 'npm-ci.log'}")
    else:
        add("OK", "npm ci sur clone frais")
        print("… npm run build (plusieurs minutes, sature le processeur)", flush=True)
        rc, out = run([npm, "run", "build"], app, 2400)
        (base / "build.log").write_text(out, encoding="utf-8", errors="replace")
        if rc != 0:
            add("ECHEC", "npm run build sur clone frais", summarize_failure(out) + f"\nJournal complet : {base / 'build.log'}")
        else:
            add("OK", "npm run build sur clone frais", "build réussi depuis un clone propre")
            if static:
                add(*check_static_output(app, out_dir))
    if keep:
        add("INFO", "Clone conservé", str(dest))
    else:
        force_rmtree(dest)  # le clone est supprimé, les journaux (npm-ci.log, build.log) restent dans le dossier de travail
        add("INFO", "Journaux conservés", str(base))


def main() -> int:
    ap = argparse.ArgumentParser(description="Pré-vol avant déploiement Hostinger depuis GitHub")
    ap.add_argument("repo", help="racine du dépôt (ou un sous-dossier)")
    ap.add_argument("--branch", required=True, help="branche à déployer (à DEMANDER à l'utilisateur, jamais supposée)")
    ap.add_argument("--root-dir", default="", help="dossier de l'application dans le dépôt")
    ap.add_argument("--publish-branch", default="", help="flux B (site statique) : branche de publication, ex. deploy")
    ap.add_argument("--output-dir", default="out", help="flux B : dossier de sortie du build (défaut : out)")
    ap.add_argument("--clean-build", action="store_true")
    ap.add_argument("--workdir")
    ap.add_argument("--keep", action="store_true")
    args = ap.parse_args()

    repo = Path(args.repo).resolve()
    if not repo.exists():
        print(f"Dossier introuvable : {repo}")
        return 2
    rc, top = run(["git", "rev-parse", "--show-toplevel"], repo)
    repo_root = Path(top) if rc == 0 else repo
    app_dir = (repo_root / args.root_dir).resolve() if args.root_dir else repo_root

    owner_name = check_git(repo_root, args.branch)
    is_static = check_package(repo_root, app_dir, args.branch)
    if owner_name[0] and owner_name[1]:
        check_github(owner_name[0], owner_name[1], args.branch)
        if is_static or args.publish_branch:
            check_static(repo_root, app_dir, args.branch, args.publish_branch or None)
        if args.clean_build:
            if any(level == "ECHEC" for level, _, _ in results):
                add("INFO", "Clone frais", "ignoré : corriger d'abord les ÉCHECS ci-dessus")
            else:
                clean_build(owner_name[0], owner_name[1], args.branch, args.workdir, args.keep, args.root_dir,
                            is_static, args.output_dir)
    elif args.clean_build:
        add("INFO", "Clone frais", "ignoré : dépôt GitHub non identifié")

    marks = {"OK": "[ OK  ]", "AVERT": "[AVERT]", "ECHEC": "[ECHEC]", "INFO": "[info ]"}
    print(f"\nPré-vol Hostinger — {repo_root} — branche « {args.branch} »\n" + "-" * 70)
    for level, title, detail in results:
        print(f"{marks[level]} {title}" + (f" — {detail}" if detail else ""))
    fails = sum(1 for l, _, _ in results if l == "ECHEC")
    warns = sum(1 for l, _, _ in results if l == "AVERT")
    print("-" * 70)
    if fails:
        print(f"RÉSULTAT : {fails} échec(s), {warns} avertissement(s) → NE PAS continuer avant correction.")
    else:
        print(f"RÉSULTAT : prêt ({warns} avertissement(s) à lire).")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
