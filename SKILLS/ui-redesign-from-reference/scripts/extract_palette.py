#!/usr/bin/env python3
"""Extrait la palette dominante d'une image de référence (maquette, capture).

Sortie : couleurs dominantes avec hex, triplet HSL au format shadcn
("240 6% 10%"), oklch, part de l'image, luminance ; rôles suggérés
(fond, surface, texte, action, accents) ; contrastes WCAG des paires clés.

Usage :
    python extract_palette.py image.jpg
    python extract_palette.py image.jpg --colors 12 --box 0,0,800,600
    python extract_palette.py image.jpg --json > palette.json

Dépendance : Pillow (pip install pillow).
"""
from __future__ import annotations

import argparse
import colorsys
import json
import math
import sys

try:
    from PIL import Image
except ImportError:  # pragma: no cover
    sys.exit("Pillow est requis : pip install pillow")


# --------------------------------------------------------------------------- #
# Conversions de couleurs
# --------------------------------------------------------------------------- #
def to_hex(rgb):
    return "#{:02X}{:02X}{:02X}".format(*rgb)


def hsl_triplet(rgb):
    r, g, b = (c / 255 for c in rgb)
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    return f"{round(h * 360)} {round(s * 100)}% {round(l * 100)}%"


def _lin(c):
    c /= 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def luminance(rgb):
    r, g, b = (_lin(c) for c in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(a, b):
    la, lb = sorted((luminance(a), luminance(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


def oklch(rgb):
    r, g, b = (_lin(c) for c in rgb)
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l_, m_, s_ = (math.copysign(abs(v) ** (1 / 3), v) for v in (l, m, s))
    L = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_
    A = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_
    B = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_
    C = math.hypot(A, B)
    H = math.degrees(math.atan2(B, A)) % 360
    return L, C, H


def oklch_str(rgb):
    L, C, H = oklch(rgb)
    return f"oklch({L:.3f} {C:.3f} {H:.1f})"


def hue_name(h):
    names = [(20, "rouge"), (50, "orange"), (100, "jaune"), (160, "vert"), (200, "menthe/cyan"),
             (250, "bleu"), (300, "violet/indigo"), (340, "magenta"), (361, "rouge")]
    for limit, name in names:
        if h < limit:
            return name
    return "rouge"


# --------------------------------------------------------------------------- #
# Extraction
# --------------------------------------------------------------------------- #
def extract(path, n_colors, box):
    img = Image.open(path).convert("RGB")
    if box:
        img = img.crop(box)
    img.thumbnail((500, 500))
    q = img.quantize(colors=max(n_colors * 2, 16), method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()
    counts = q.getcolors(maxcolors=4096) or []
    total = sum(c for c, _ in counts) or 1
    colors = []
    for count, idx in sorted(counts, reverse=True):
        rgb = tuple(pal[idx * 3: idx * 3 + 3])
        colors.append({"rgb": rgb, "share": count / total})

    # Fusion des teintes quasi identiques (bruit de compression JPEG).
    merged = []
    for c in colors:
        for m in merged:
            if sum((a - b) ** 2 for a, b in zip(c["rgb"], m["rgb"])) ** 0.5 < 14:
                m["share"] += c["share"]
                break
        else:
            merged.append(dict(c))
    merged.sort(key=lambda c: c["share"], reverse=True)
    return merged[:n_colors], img.size


def describe(c):
    rgb = c["rgb"]
    _, chroma, hue = oklch(rgb)
    return {
        "hex": to_hex(rgb),
        "hsl": hsl_triplet(rgb),
        "oklch": oklch_str(rgb),
        "share": round(c["share"] * 100, 1),
        "luminance": round(luminance(rgb), 3),
        "chroma": round(chroma, 3),
        "hue": round(hue),
    }


def suggest_roles(colors):
    """Heuristiques simples (chroma oklch) : à valider à l'œil, jamais à appliquer aveuglément.

    - chroma < 0.03  : neutre (blanc, gris, noir) — éventuellement légèrement teinté ;
    - chroma >= 0.03 : accent ou couleur sémantique.
    Les neutres teintés (0.01-0.03 : noir bleuté, gris chaud, blanc menthe) sont
    signalés à part : reproduire cette teinte dans les tokens fait souvent la
    différence entre « ressemble » et « reproduit ».
    """
    neutrals = [c for c in colors if c["chroma"] < 0.03]
    accents = [c for c in colors if c["chroma"] >= 0.03]
    lights = sorted([c for c in neutrals if c["luminance"] > 0.75], key=lambda c: -c["share"])
    darks = sorted([c for c in neutrals if c["luminance"] < 0.06], key=lambda c: -c["share"])
    mids = [c for c in neutrals if 0.06 <= c["luminance"] <= 0.75]
    roles = {}
    if lights:
        roles["fond dominant (background — attention aux planches de présentation)"] = lights[0]["hex"]
        if len(lights) > 1:
            roles["surface claire secondaire (carte, barre latérale, muted)"] = lights[1]["hex"]
    if darks:
        roles["quasi-noir (foreground / primary / panel)"] = darks[0]["hex"]
    else:
        roles["couleur la plus sombre"] = min(colors, key=lambda c: c["luminance"])["hex"]
    if mids:
        mid = sorted(mids, key=lambda c: -c["share"])[0]
        roles["gris intermédiaire (muted-foreground ou border)"] = mid["hex"]
    for i, a in enumerate(sorted(accents, key=lambda c: -c["chroma"])[:3]):
        roles[f"accent / sémantique #{i + 1} ({hue_name(a['hue'])})"] = a["hex"]
    for c in neutrals:
        if c["chroma"] >= 0.01:
            roles[f"neutre teinté {c['hex']}"] = f"teinte {hue_name(c['hue'])} (chroma {c['chroma']})"
    return roles


def _utf8_stdout():
    """Évite le plantage sur une console Windows en cp1252 (caractères comme « → » ou « × »)."""
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8", errors="replace")


def main():
    _utf8_stdout()
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("image")
    ap.add_argument("--colors", type=int, default=10, help="nombre de couleurs à retenir (défaut 10)")
    ap.add_argument("--box", help="zone x0,y0,x1,y1 en pixels de l'image d'origine")
    ap.add_argument("--json", action="store_true", help="sortie JSON")
    args = ap.parse_args()

    box = tuple(int(v) for v in args.box.split(",")) if args.box else None
    raw, size = extract(args.image, args.colors, box)
    colors = [describe(c) | {"rgb": c["rgb"]} for c in raw]
    roles = suggest_roles(colors)

    lightest = max(colors, key=lambda c: c["luminance"])
    darkest = min(colors, key=lambda c: c["luminance"])
    pairs = []
    for c in colors:
        if c is not lightest:
            pairs.append((c["hex"], lightest["hex"], contrast(c["rgb"], lightest["rgb"])))
    pairs.append((lightest["hex"], darkest["hex"], contrast(lightest["rgb"], darkest["rgb"])))

    if args.json:
        out = {
            "image": args.image,
            "size": size,
            "colors": [{k: v for k, v in c.items() if k != "rgb"} for c in colors],
            "roles": roles,
            "contrasts": [{"fg": a, "bg": b, "ratio": round(r, 2)} for a, b, r in pairs],
        }
        print(json.dumps(out, ensure_ascii=False, indent=2))
        return

    print(f"Image : {args.image}  (échantillon {size[0]}×{size[1]}{', zone ' + args.box if args.box else ''})\n")
    print("| # | Hex | HSL (shadcn) | oklch | Part | Lum. | Chroma |")
    print("|---|---|---|---|---|---|---|")
    for i, c in enumerate(colors, 1):
        print(f"| {i} | {c['hex']} | {c['hsl']} | {c['oklch']} | {c['share']} % | {c['luminance']} | {c['chroma']} |")
    print("\nRôles suggérés (à valider à l'œil) :")
    for role, hexv in roles.items():
        print(f"- {role} : {hexv}")
    print(f"\nContrastes WCAG contre le fond le plus clair ({lightest['hex']}) — 4.5 texte normal, 3 grand texte :")
    for a, b, r in sorted(pairs, key=lambda p: -p[2]):
        flag = "OK" if r >= 4.5 else ("grand texte seulement" if r >= 3 else "insuffisant")
        print(f"- {a} sur {b} : {r:.2f}:1 ({flag})")
    print("\nNote : la compression JPEG et l'anticrénelage créent des teintes parasites ;"
          " arrondis vers une palette cohérente (ex. zinc/neutral de Tailwind).")


if __name__ == "__main__":
    main()
