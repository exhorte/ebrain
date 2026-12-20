"""Tests de context-relay : mesure, machine à états des hooks, git, reprise.

Lancer depuis le dossier du plugin :  python -m unittest discover -s tests -v
"""
import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parents[1] / "scripts"
RELAY = SCRIPTS / "relay.py"
sys.path.insert(0, str(SCRIPTS))
import relay  # noqa: E402

FAKE_TOKEN = "gh" + "p_" + "A" * 36  # assemblé à l'exécution : aucun faux secret dans le dépôt


def run(cmd, cwd, check=True):
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, encoding="utf-8")
    if check and r.returncode != 0:
        raise AssertionError(f"{cmd} -> {r.stderr}")
    return r.stdout.strip()


class Sandbox:
    """Dépôt de travail + remote nu + dossiers de données isolés."""

    def __init__(self, tmp: Path, with_git=True, threshold="1000"):
        self.tmp = tmp
        self.data = tmp / "data"
        self.home = tmp / "home"
        self.proj = tmp / "proj"
        self.remote = tmp / "remote.git"
        self.transcript = tmp / "session.jsonl"
        self.threshold = threshold
        for d in (self.data, self.home, self.proj):
            d.mkdir(parents=True, exist_ok=True)
        if with_git:
            run(["git", "init", "-q", "--bare", "-b", "main", str(self.remote)], tmp)
            run(["git", "init", "-q", "-b", "main"], self.proj)
            run(["git", "config", "user.name", "Test"], self.proj)
            run(["git", "config", "user.email", "test@example.com"], self.proj)
            (self.proj / "README.md").write_text("base\n", encoding="utf-8")
            run(["git", "add", "-A"], self.proj)
            run(["git", "commit", "-q", "-m", "init"], self.proj)
            run(["git", "remote", "add", "origin", str(self.remote)], self.proj)
            run(["git", "push", "-q", "-u", "origin", "main"], self.proj)
        self.set_tokens(10)

    def set_tokens(self, total: int):
        entry = {"type": "assistant", "isSidechain": False,
                 "message": {"usage": {"input_tokens": 2, "cache_creation_input_tokens": total - 2,
                                       "cache_read_input_tokens": 0, "output_tokens": 5}}}
        with self.transcript.open("a", encoding="utf-8") as f:
            f.write(json.dumps({"type": "user", "message": "x"}) + "\n" + json.dumps(entry) + "\n")

    def env(self, **extra):
        env = dict(os.environ, CLAUDE_PLUGIN_DATA=str(self.data), CLAUDE_PROJECT_DIR=str(self.proj),
                   CONTEXT_RELAY_THRESHOLD=self.threshold, HOME=str(self.home), USERPROFILE=str(self.home),
                   PYTHONIOENCODING="utf-8")
        env.pop("CONTEXT_RELAY_DISABLE", None)
        env.update(extra)
        return env

    def hook(self, name, payload=None, **env):
        body = {"session_id": "S1", "transcript_path": str(self.transcript), "cwd": str(self.proj)}
        body.update(payload or {})
        r = subprocess.run([sys.executable, str(RELAY), name], input=json.dumps(body), capture_output=True,
                           text=True, encoding="utf-8", env=self.env(**env))
        self.last_returncode = r.returncode
        return json.loads(r.stdout) if r.stdout.strip() else None

    def cli(self, *args, **env):
        r = subprocess.run([sys.executable, str(RELAY), *args], capture_output=True, text=True,
                           encoding="utf-8", env=self.env(**env))
        return r.stdout

    def write_handoff(self, text="# Point de reprise\n" + "contenu utile\n" * 30):
        path = self.proj / ".claude" / "handoff" / "HANDOFF.md"
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8")
        return path

    def phase(self):
        return json.loads((self.data / "state" / "S1.json").read_text(encoding="utf-8"))["phase"]


class Base(unittest.TestCase):
    def setUp(self):
        self._tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self._tmp.cleanup)
        self.sb = Sandbox(Path(self._tmp.name))


class TestMeasure(Base):
    def test_last_usage_wins_and_sidechain_ignored(self):
        t = self.sb.transcript
        self.sb.set_tokens(500)
        self.sb.set_tokens(120_000)
        with t.open("a", encoding="utf-8") as f:
            f.write(json.dumps({"type": "assistant", "isSidechain": True,
                                "message": {"usage": {"input_tokens": 999_999}}}) + "\n")
            f.write(json.dumps({"type": "assistant", "isSidechain": False, "message": {"usage": {
                "input_tokens": 0, "cache_creation_input_tokens": 0, "cache_read_input_tokens": 0}}}) + "\n")
        self.assertEqual(relay.context_tokens(t), 120_000)

    def test_window_expands_past_large_tail(self):
        self.sb.set_tokens(333_000)
        with self.sb.transcript.open("a", encoding="utf-8") as f:
            for _ in range(60):
                f.write(json.dumps({"type": "user", "message": "x" * 20_000}) + "\n")
        self.assertEqual(relay.context_tokens(self.sb.transcript), 333_000)

    def test_missing_transcript_is_zero(self):
        self.assertEqual(relay.context_tokens(self.sb.tmp / "nope.jsonl"), 0)
        self.assertEqual(relay.context_tokens(None), 0)

    def test_parse_tokens(self):
        self.assertEqual(relay.parse_tokens("750k", 1), 750_000)
        self.assertEqual(relay.parse_tokens("0.75M", 1), 750_000)
        self.assertEqual(relay.parse_tokens("750000", 1), 750_000)
        self.assertEqual(relay.parse_tokens("n'importe quoi", 42), 42)


class TestHooks(Base):
    def test_below_threshold_is_silent(self):
        self.assertIsNone(self.sb.hook("post-tool"))
        self.assertIsNone(self.sb.hook("stop"))
        self.assertEqual(self.sb.last_returncode, 0)

    def test_post_tool_triggers_once(self):
        self.sb.set_tokens(5000)
        out = self.sb.hook("post-tool")
        ctx = out["hookSpecificOutput"]["additionalContext"]
        self.assertEqual(out["hookSpecificOutput"]["hookEventName"], "PostToolUse")
        self.assertIn("RELAIS DE CONTEXTE", ctx)
        self.assertIn(".claude/handoff/HANDOFF.md", ctx)
        self.assertIn("relay.py", ctx)
        self.assertEqual(self.sb.phase(), "requested")
        self.assertIsNone(self.sb.hook("post-tool"))

    def test_subagent_calls_are_ignored(self):
        self.sb.set_tokens(5000)
        self.assertIsNone(self.sb.hook("post-tool", {"agent_id": "a1"}))

    def test_disabled_by_env(self):
        self.sb.set_tokens(5000)
        self.assertIsNone(self.sb.hook("stop", CONTEXT_RELAY_DISABLE="1"))

    def test_full_stop_flow_commits_and_pushes(self):
        self.sb.set_tokens(5000)
        first = self.sb.hook("stop")
        self.assertEqual(first["decision"], "block")
        self.assertIn("RELAIS DE CONTEXTE", first["reason"])

        again = self.sb.hook("stop", {"stop_hook_active": True})
        self.assertEqual(again["decision"], "block")
        self.assertIn("absent ou périmé", again["reason"])

        self.sb.write_handoff()
        (self.sb.proj / "work.txt").write_text("travail en cours\n", encoding="utf-8")
        done = self.sb.hook("stop", {"stop_hook_active": True})
        self.assertEqual(done["decision"], "block")
        self.assertIn("Push : réussi", done["reason"])
        self.assertIn("clear_session", done["reason"])
        self.assertEqual(self.sb.phase(), "pushed")

        local = run(["git", "rev-parse", "HEAD"], self.sb.proj)
        remote = run(["git", "--git-dir", str(self.sb.remote), "rev-parse", "main"], self.sb.tmp)
        self.assertEqual(local, remote)
        tree = run(["git", "ls-tree", "-r", "--name-only", "HEAD"], self.sb.proj).splitlines()
        self.assertIn("work.txt", tree)
        self.assertIn(".claude/handoff/HANDOFF.md", tree)
        self.assertIsNone(self.sb.hook("stop", {"stop_hook_active": True}))

    def test_gives_up_after_three_missing_handoffs(self):
        self.sb.set_tokens(5000)
        for _ in range(3):
            self.assertEqual(self.sb.hook("stop")["decision"], "block")
        last = self.sb.hook("stop")
        self.assertIn("systemMessage", last)
        self.assertNotIn("decision", last)
        self.assertIsNone(self.sb.hook("stop"))

    def test_rearms_after_context_shrinks(self):
        self.sb.set_tokens(5000)
        self.sb.hook("post-tool")
        self.assertEqual(self.sb.phase(), "requested")
        self.sb.set_tokens(100)  # compactage ou nouveau contexte
        self.assertIsNone(self.sb.hook("post-tool"))
        self.assertEqual(self.sb.phase(), "idle")


class TestGit(Base):
    def test_push_excludes_secrets_logs_and_env(self):
        self.sb.write_handoff()
        (self.sb.proj / "ok.txt").write_text("a livrer\n", encoding="utf-8")
        (self.sb.proj / ".env").write_text("A=1\n", encoding="utf-8")
        (self.sb.proj / "debug.log").write_text("bruit\n", encoding="utf-8")
        (self.sb.proj / "notes.md").write_text(f"clé : api_key = '{FAKE_TOKEN}'\n", encoding="utf-8")
        (self.sb.proj / "dir with space").mkdir()
        (self.sb.proj / "dir with space" / "é.txt").write_text(f"{FAKE_TOKEN}\n", encoding="utf-8")
        out = self.sb.cli("push", "--session", "S1", "--project", str(self.sb.proj))
        tree = run(["git", "ls-tree", "-r", "--name-only", "HEAD"], self.sb.proj).splitlines()
        self.assertIn("ok.txt", tree)
        for banned in (".env", "debug.log", "notes.md", "dir with space/é.txt"):
            self.assertNotIn(banned, tree)
            self.assertIn(banned, out)
        self.assertIn("Push : réussi", out)
        self.assertIn("clear_session", out)

    def test_nothing_to_commit_still_reports(self):
        out = self.sb.cli("push", "--session", "S1", "--project", str(self.sb.proj))
        self.assertIn("aucun changement à commiter", out)

    def test_push_failure_is_reported_not_raised(self):
        run(["git", "remote", "set-url", "origin", str(self.sb.tmp / "absent.git")], self.sb.proj)
        (self.sb.proj / "x.txt").write_text("x\n", encoding="utf-8")
        out = self.sb.cli("push", "--session", "S1", "--project", str(self.sb.proj))
        self.assertIn("Push : NON effectué", out)
        self.assertIn("Erreur : push refusé", out)

    def test_push_can_be_disabled(self):
        (self.sb.proj / "x.txt").write_text("x\n", encoding="utf-8")
        out = self.sb.cli("push", "--session", "S1", "--project", str(self.sb.proj), CONTEXT_RELAY_PUSH="0")
        self.assertIn("push désactivé", out)
        self.assertIn("Push : NON effectué", out)

    def test_not_a_git_repo(self):
        with tempfile.TemporaryDirectory() as t:
            sb = Sandbox(Path(t), with_git=False)
            sb.write_handoff()
            out = sb.cli("push", "--session", "S1", "--project", str(sb.proj))
            self.assertIn("pas un dépôt git", out)
            self.assertIn("clear_session", out)


class TestResume(Base):
    def test_session_start_injects_handoff_once(self):
        self.sb.write_handoff("# Point de reprise\nProchaine action : finir le module X\n" + "ligne\n" * 40)
        self.sb.cli("push", "--session", "S1", "--project", str(self.sb.proj))
        out = self.sb.hook("session-start", {"session_id": "S2", "source": "clear"})
        hso = out["hookSpecificOutput"]
        self.assertEqual(hso["hookEventName"], "SessionStart")
        self.assertIn("Prochaine action : finir le module X", hso["additionalContext"])
        self.assertIn("Git :", hso["additionalContext"])
        self.assertIn("initialUserMessage", hso)
        self.assertIsNone(self.sb.hook("session-start", {"session_id": "S3", "source": "clear"}))

    def test_startup_injects_without_initial_message(self):
        self.sb.write_handoff()
        self.sb.cli("push", "--session", "S1", "--project", str(self.sb.proj))
        out = self.sb.hook("session-start", {"session_id": "S2", "source": "startup"})
        self.assertNotIn("initialUserMessage", out["hookSpecificOutput"])

    def test_nothing_pending_is_silent(self):
        self.assertIsNone(self.sb.hook("session-start", {"source": "clear"}))


class TestConfig(Base):
    def test_impossible_threshold_is_clamped_with_warning(self):
        out = self.sb.cli("status", "--session", "S1", "--project", str(self.sb.proj),
                          CONTEXT_RELAY_THRESHOLD="750000000")
        self.assertIn("750 000", out)
        self.assertIn("Alerte", out)

    def test_project_config_file(self):
        cfg = self.sb.proj / ".claude" / "relay.json"
        cfg.parent.mkdir(parents=True, exist_ok=True)
        cfg.write_text(json.dumps({"threshold": 4242}), encoding="utf-8")
        env = self.sb.env()
        env.pop("CONTEXT_RELAY_THRESHOLD")
        out = subprocess.run([sys.executable, str(RELAY), "status", "--session", "S1", "--project",
                              str(self.sb.proj)], capture_output=True, text=True, encoding="utf-8", env=env).stdout
        self.assertIn("4 242", out)


if __name__ == "__main__":
    unittest.main()
