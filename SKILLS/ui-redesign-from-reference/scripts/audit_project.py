#!/usr/bin/env python3
"""Audit rapide d'un projet front avant une refonte visuelle.

Détecte : framework et versions, Tailwind v3/v4, configuration shadcn,
composants UI présents, CSS global et format des tokens, mode sombre,
bibliothèques d'icônes / graphiques / formulaires / polices, routes (pages),
fichiers d'instructions pour agents, état git, variables d'environnement
attendues (noms seulement) et portail d'accès (middleware/proxy).

Usage :
    python audit_project.py <racine-du-projet>
Aucune dépendance externe. N'affiche jamais de valeur de variable d'environnement.
"""
from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

SKIP = {"node_modules", ".next", "dist", "build", ".git", ".turbo", ".vercel", "out", "coverage", ".svelte-kit", ".nuxt"}

GROUPS = {
    "Framework": ["next", "react", "react-dom", "vite", "@remix-run/react", "react-router", "astro", "nuxt", "vue",
                  "svelte", "@sveltejs/kit", "@angular/core", "solid-js"],
    "Styles": ["tailwindcss", "@tailwindcss/postcss", "@tailwindcss/vite", "tailwindcss-animate", "tw-animate-css",
               "tailwind-merge", "class-variance-authority", "clsx", "styled-components", "@emotion/react", "sass"],
    "Composants": ["radix-ui", "@mui/material", "@chakra-ui/react", "@mantine/core", "antd", "@headlessui/react",
                   "reka-ui", "bits-ui", "@ark-ui/react", "vaul", "cmdk", "sonner"],
    "Icônes": ["lucide-react", "lucide-vue-next", "@heroicons/react", "react-icons", "@tabler/icons-react",
               "@phosphor-icons/react", "@radix-ui/react-icons"],
    "Graphiques": ["recharts", "chart.js", "react-chartjs-2", "@nivo/core", "echarts", "@visx/visx", "@tremor/react"],
    "Formulaires": ["react-hook-form", "@hookform/resolvers", "zod", "formik", "yup", "@tanstack/react-form"],
    "Thème / polices": ["next-themes", "@fontsource/inter", "@fontsource-variable/inter", "geist"],
    "Données / auth": ["@supabase/supabase-js", "@prisma/client", "drizzle-orm", "next-auth", "@clerk/nextjs",
                       "firebase", "@tanstack/react-query", "swr", "trpc"],
}


def walk(root: Path, patterns):
    for p in root.rglob("*"):
        if any(part in SKIP for part in p.parts):
            continue
        if p.is_file() and any(p.match(pat) for pat in patterns):
            yield p


def section(title):
    print(f"\n## {title}")


def _utf8_stdout():
    """Évite le plantage sur une console Windows en cp1252 (caractères comme « → » ou « × »)."""
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8", errors="replace")


def main():
    _utf8_stdout()
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    root = Path(sys.argv[1]).resolve()
    pkg_path = root / "package.json"
    print(f"# Audit UI — {root}")

    deps = {}
    if pkg_path.exists():
        pkg = json.loads(pkg_path.read_text(encoding="utf-8"))
        deps = {**pkg.get("dependencies", {}), **pkg.get("devDependencies", {})}
        section("package.json")
        print(f"- nom : {pkg.get('name')} · scripts : {', '.join(pkg.get('scripts', {}).keys())}")
        for group, names in GROUPS.items():
            found = [f"{n}@{deps[n]}" for n in names if n in deps]
            if group == "Composants":
                found += [f"{n}@{v}" for n, v in deps.items() if n.startswith("@radix-ui/react-")][:30]
            if group == "Thème / polices":
                found += [f"{n}@{v}" for n, v in deps.items() if n.startswith("@fontsource") and f"{n}@{v}" not in found]
            print(f"- {group} : {', '.join(found) if found else '—'}")
    else:
        section("package.json")
        print("- absent (projet non-JS ? voir references/stacks.md)")

    tw = deps.get("tailwindcss", "")
    tw_major = "v4" if ("@tailwindcss/postcss" in deps or "@tailwindcss/vite" in deps or re.match(r"\D*4", tw)) else ("v3" if tw else "absent")
    section("Tailwind")
    print(f"- version : {tw_major} ({tw or 'non installé'})")
    configs = [p.name for p in root.glob("tailwind.config.*")]
    print(f"- tailwind.config : {', '.join(configs) if configs else 'aucun (normal en v4)'}")

    section("shadcn/ui")
    comp = root / "components.json"
    if comp.exists():
        c = json.loads(comp.read_text(encoding="utf-8"))
        print(f"- components.json : style={c.get('style')}, baseColor={c.get('tailwind', {}).get('baseColor')}, "
              f"css={c.get('tailwind', {}).get('css')}, iconLibrary={c.get('iconLibrary')}, aliases={c.get('aliases')}")
    else:
        print("- components.json absent (shadcn non initialisé)")
    ui_dirs = [p for p in root.rglob("ui") if p.is_dir() and not any(part in SKIP for part in p.parts) and "components" in p.parts]
    for d in ui_dirs[:3]:
        files = sorted(f.stem for f in d.iterdir() if f.suffix in {".tsx", ".jsx", ".vue", ".svelte", ".ts"})
        print(f"- {d.relative_to(root)} : {', '.join(files)}")

    section("CSS global et tokens")
    css_files = [p for p in walk(root, ["*.css"]) if re.search(r"@import\s+[\"']tailwindcss|@tailwind\s+base", p.read_text(encoding="utf-8", errors="ignore"))]
    for css in css_files[:3]:
        txt = css.read_text(encoding="utf-8", errors="ignore")
        fmt = "oklch" if "oklch(" in txt else ("triplets HSL (hsl(var(--x)))" if re.search(r"--background:\s*\d+\s+\d+%\s+\d+%", txt) else ("hex/rgb" if re.search(r"--background:\s*#", txt) else "?"))
        # Tokens de thème uniquement (les alias --color-* / --radius-* de @theme sont omis).
        tokens = sorted({t for t in re.findall(r"--([a-z0-9-]+)\s*:", txt)
                         if not t.startswith(("color-", "radius-", "font-", "tw-"))})
        print(f"- {css.relative_to(root)} : format={fmt}, mode sombre={'oui' if '.dark' in txt else 'non'}, "
              f"@theme={'oui' if '@theme' in txt else 'non'}, {len(tokens)} variables")
        print(f"  variables : {', '.join(tokens[:60])}{' …' if len(tokens) > 60 else ''}")
        applied = {"sidebar", "panel", "panel-highlight"} <= set(tokens)
        print("  design par défaut ExponentValue : "
              + ("DÉJÀ APPLIQUÉ (tokens sidebar, panel, panel-highlight) → contrôle de conformité plutôt que réapplication"
                 if applied else "non détecté"))

    section("Polices et thème")
    hits = []
    for f in walk(root, ["*.tsx", "*.jsx", "*.ts", "*.astro", "*.vue"]):
        t = f.read_text(encoding="utf-8", errors="ignore")
        # Import réel ou balise <link>, pas une simple mention dans un commentaire.
        if re.search(r"from\s+[\"']next/font/google[\"']", t) or re.search(r"href=[\"']https://fonts\.googleapis\.com", t):
            hits.append(f"{f.relative_to(root)} → Google Fonts (réseau requis au build)")
        if re.search(r"import\s+[\"']@fontsource", t):
            hits.append(f"{f.relative_to(root)} → fontsource (auto-hébergé)")
        if "next-themes" in t or "localStorage.getItem(\"theme\")" in t or "classList.toggle(\"dark\")" in t:
            hits.append(f"{f.relative_to(root)} → gestion du thème")
    print("\n".join(f"- {h}" for h in hits[:15]) or "- rien de détecté")

    section("Routes / pages")
    routes = []
    for base in [root / "src" / "app", root / "app"]:
        if base.exists():
            for p in base.rglob("page.*"):
                if any(part in SKIP for part in p.parts):
                    continue
                rel = p.parent.relative_to(base).as_posix()
                route = "/" + "/".join(s for s in rel.split("/") if not (s.startswith("(") and s.endswith(")")) and s != ".")
                routes.append(route.replace("//", "/"))
    for base in [root / "src" / "pages", root / "pages"]:
        if base.exists():
            routes += ["/" + p.relative_to(base).with_suffix("").as_posix() for p in base.rglob("*.*")
                       if p.suffix in {".tsx", ".jsx", ".vue", ".astro", ".svelte"} and not p.name.startswith("_")]
    print("\n".join(f"- {r}" for r in sorted(set(routes))) or "- aucune route détectée automatiquement")

    section("Portail d'accès / middleware")
    gates = [p.relative_to(root).as_posix() for p in walk(root, ["middleware.*", "proxy.*"]) if p.suffix in {".ts", ".js"}]
    print(f"- {', '.join(gates) if gates else 'aucun'}")

    section("Variables d'environnement attendues (noms uniquement)")
    for ex in list(root.glob(".env*.example")) + list(root.glob(".env.example")):
        names = re.findall(r"^\s*([A-Z0-9_]+)\s*=", ex.read_text(encoding="utf-8", errors="ignore"), re.M)
        print(f"- {ex.name} : {', '.join(sorted(set(names)))}")
    print(f"- .env.local présent : {'oui' if (root / '.env.local').exists() else 'non'}")

    section("Instructions pour agents")
    for name in ["AGENTS.md", "CLAUDE.md", ".cursorrules", ".github/copilot-instructions.md"]:
        p = root / name
        if p.exists():
            first = " ".join(p.read_text(encoding="utf-8", errors="ignore").split())[:300]
            print(f"- {name} : {first}")

    section("Git")
    try:
        br = subprocess.run(["git", "-C", str(root), "branch", "--show-current"], capture_output=True, text=True, timeout=20).stdout.strip()
        st = subprocess.run(["git", "-C", str(root), "status", "--short"], capture_output=True, text=True, timeout=20).stdout.strip()
        rm = subprocess.run(["git", "-C", str(root), "remote", "-v"], capture_output=True, text=True, timeout=20).stdout.split("\n")[0]
        print(f"- branche : {br or '?'} · arbre {'propre' if not st else 'modifié (' + str(len(st.splitlines())) + ' fichiers)'} · remote : {rm or 'aucun'}")
    except Exception as exc:  # pragma: no cover
        print(f"- git indisponible ({exc})")

    print("\nÀ lire ensuite à la main : CSS global, layout racine, chaque page et composant partagé, couche données.")


if __name__ == "__main__":
    main()
