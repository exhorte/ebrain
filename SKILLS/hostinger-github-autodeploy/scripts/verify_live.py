#!/usr/bin/env python3
"""Contrôle d'un site en ligne avant / après un déploiement Hostinger.

Pour un domaine donné, interroge une liste de chemins et affiche : code HTTP,
URL finale, taille, ETag, Cache-Control, état du CDN (x-hcdn-cache-status, age),
serveur et x-powered-by, plus l'adresse IP du domaine. Peut mémoriser un état
« avant » et le comparer à l'état « après » (l'ETag change quand une nouvelle
version est servie).

Usage :
    python verify_live.py <domaine> [chemin[=code] ...] [options]

Exemples :
    python verify_live.py exhorte.dev / /fr /projects/tontyn /zzz=404
    python verify_live.py exhorte.dev --save-baseline avant.json
    python verify_live.py exhorte.dev --compare avant.json --expect "Mboumba"

Options :
    chemin=code            code HTTP attendu pour ce chemin (défaut : 200)
    --www                  contrôle aussi www.<domaine> (suit les redirections)
    --expect <texte>       texte qui doit figurer dans la page d'accueil
    --absent <texte>       texte qui ne doit PAS figurer (ex. une ancienne mention)
    --save-baseline <f>    enregistre l'état (statut, etag, taille) dans <f>
    --compare <f>          compare avec l'état enregistré
    --timeout <s>          délai par requête (défaut 30)

Aucune dépendance externe. Lecture seule (requêtes GET). Code de sortie 1 si un
contrôle échoue, 0 sinon.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import socket
import sys
import urllib.error
import urllib.request

# Console Windows (cp1252) : forcer l'UTF-8 pour l'affichage.
for _stream in (sys.stdout, sys.stderr):
    try:
        _stream.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, ValueError):
        pass

UA ="Mozilla/5.0 (compatible; hostinger-autodeploy-check/1.0)"
HEADERS_SHOWN = ["etag", "cache-control", "x-hcdn-cache-status", "age", "server", "x-powered-by"]


def normalize_path(raw: str) -> str:
    """Annule la conversion de Git Bash (MSYS) qui transforme « /fr » en « C:/Program Files/Git/fr ».

    Le plus simple reste de lancer la commande avec MSYS_NO_PATHCONV=1 ; ce filet de
    sécurité accepte aussi « fr » ou « home » (= accueil) sans barre oblique initiale.
    """
    path = raw.replace("\\", "/")
    exe = os.environ.get("EXEPATH", "").replace("\\", "/").rstrip("/")
    if exe and path.lower().startswith(exe.lower()):
        path = path[len(exe):] or "/"
    else:
        m = re.match(r"^[A-Za-z]:/(?:.*?/)?Git(?=/|$)(.*)$", path)
        if m:
            path = m.group(1) or "/"
    if path in ("", ".", "home"):
        path = "/"
    return path if path.startswith("/") else "/" + path


def fetch(url: str, timeout: int) -> tuple[int, dict, bytes, str]:
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "text/html,*/*"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.status, {k.lower(): v for k, v in resp.headers.items()}, resp.read(), resp.geturl()
    except urllib.error.HTTPError as err:
        return err.code, {k.lower(): v for k, v in err.headers.items()}, err.read(), url
    except Exception as exc:  # noqa: BLE001
        return 0, {"erreur": str(exc)}, b"", url


def main() -> int:
    ap = argparse.ArgumentParser(description="Contrôle d'un site en ligne")
    ap.add_argument("domain")
    ap.add_argument("paths", nargs="*", default=["/"])
    ap.add_argument("--www", action="store_true")
    ap.add_argument("--expect")
    ap.add_argument("--absent")
    ap.add_argument("--save-baseline")
    ap.add_argument("--compare")
    ap.add_argument("--timeout", type=int, default=30)
    args = ap.parse_args()

    domain = args.domain.replace("https://", "").replace("http://", "").strip("/")
    try:
        print(f"DNS {domain} -> {socket.gethostbyname(domain)}")
    except OSError as exc:
        print(f"DNS {domain} : échec ({exc})")

    baseline = {}
    if args.compare:
        try:
            baseline = json.load(open(args.compare, encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            print(f"Baseline illisible : {exc}")
            return 2

    failures = 0
    state: dict[str, dict] = {}
    home_body = b""
    print("-" * 78)
    for raw in args.paths:
        path, _, wanted = raw.partition("=")
        wanted_code = int(wanted) if wanted else 200
        path = normalize_path(path)
        status, headers, body, final = fetch(f"https://{domain}{path}", args.timeout)
        if path == "/":
            home_body = body
        ok = status == wanted_code
        failures += 0 if ok else 1
        print(f"{'OK    ' if ok else 'ECHEC '} {status} (attendu {wanted_code})  {path}   {len(body)} octets" + (f"  -> {final}" if final.rstrip('/') != f"https://{domain}{path}".rstrip('/') else ""))
        shown = {h: headers[h] for h in HEADERS_SHOWN if h in headers}
        if shown:
            print("       " + " | ".join(f"{k}={v}" for k, v in shown.items()))
        state[path] = {"status": status, "etag": headers.get("etag"), "length": len(body)}
        if path in baseline:
            old = baseline[path]
            same = old.get("etag") == state[path]["etag"]
            print(f"       vs avant : {'MÊME version (etag identique)' if same else 'NOUVELLE version servie (etag différent)'}"
                  f"  (taille {old.get('length')} -> {state[path]['length']})")

    if args.www:
        status, headers, body, final = fetch(f"https://www.{domain}/", args.timeout)
        ok = status == 200
        failures += 0 if ok else 1
        print(f"{'OK    ' if ok else 'ECHEC '} {status}  www.{domain}/  -> {final}")

    text = home_body.decode("utf-8", errors="ignore")
    if args.expect:
        ok = args.expect in text
        failures += 0 if ok else 1
        print(f"{'OK    ' if ok else 'ECHEC '} texte attendu {'présent' if ok else 'ABSENT'} : « {args.expect} »")
    if args.absent:
        ok = args.absent not in text
        failures += 0 if ok else 1
        print(f"{'OK    ' if ok else 'ECHEC '} texte interdit {'absent' if ok else 'PRÉSENT'} : « {args.absent} »")

    if args.save_baseline:
        with open(args.save_baseline, "w", encoding="utf-8") as fh:
            json.dump(state, fh, indent=2)
        print(f"État enregistré dans {args.save_baseline}")
    print("-" * 78)
    print("RÉSULTAT : " + ("tout est conforme" if not failures else f"{failures} contrôle(s) en échec"))
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
