#!/usr/bin/env python3
"""Recadre et agrandit une zone d'une image de référence pour l'examiner en détail.

Les petits détails (style d'icône, graisse, libellés de 11 px, filets) ne sont
lisibles qu'agrandis ×2 à ×4. Deux modes :

  1. Grille de repérage : superpose une grille numérotée pour choisir les zones.
       python crop_zoom.py maquette.jpg --grid 100 --out grille.png
  2. Recadrage :
       python crop_zoom.py maquette.jpg --box 60,60,680,470 --scale 3 --out zone.png
       python crop_zoom.py maquette.jpg --frac 0,0,0.5,0.4 --scale 2 --out haut-gauche.png

Puis lis l'image produite avec l'outil de lecture d'image.
Dépendance : Pillow (pip install pillow).
"""
from __future__ import annotations

import argparse
import sys

try:
    from PIL import Image, ImageDraw
except ImportError:  # pragma: no cover
    sys.exit("Pillow est requis : pip install pillow")


def draw_grid(img: Image.Image, step: int) -> Image.Image:
    out = img.convert("RGB").copy()
    d = ImageDraw.Draw(out)
    w, h = out.size
    for x in range(0, w, step):
        d.line([(x, 0), (x, h)], fill=(255, 0, 80), width=1)
        d.text((x + 2, 2), str(x), fill=(255, 0, 80))
    for y in range(0, h, step):
        d.line([(0, y), (w, y)], fill=(0, 120, 255), width=1)
        d.text((2, y + 2), str(y), fill=(0, 120, 255))
    return out


def _utf8_stdout():
    """Évite le plantage sur une console Windows en cp1252 (caractères comme « → » ou « × »)."""
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8", errors="replace")


def main():
    _utf8_stdout()
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("image")
    ap.add_argument("--box", help="x0,y0,x1,y1 en pixels")
    ap.add_argument("--frac", help="x0,y0,x1,y1 en fractions (0-1) de la largeur/hauteur")
    ap.add_argument("--scale", type=float, default=2.0, help="facteur d'agrandissement (défaut 2)")
    ap.add_argument("--grid", type=int, help="dessine une grille tous les N pixels au lieu de recadrer")
    ap.add_argument("--out", required=True, help="fichier PNG de sortie")
    args = ap.parse_args()

    img = Image.open(args.image)
    w, h = img.size

    if args.grid:
        draw_grid(img, args.grid).save(args.out)
        print(f"Grille tous les {args.grid}px enregistrée : {args.out} (image {w}×{h})")
        return

    if args.box:
        box = tuple(int(v) for v in args.box.split(","))
    elif args.frac:
        fx0, fy0, fx1, fy1 = (float(v) for v in args.frac.split(","))
        box = (int(fx0 * w), int(fy0 * h), int(fx1 * w), int(fy1 * h))
    else:
        box = (0, 0, w, h)

    x0, y0, x1, y1 = box
    x0, y0 = max(0, x0), max(0, y0)
    x1, y1 = min(w, x1), min(h, y1)
    if x1 <= x0 or y1 <= y0:
        sys.exit(f"Zone vide ou hors image : {box} (image {w}×{h})")

    crop = img.crop((x0, y0, x1, y1))
    size = (max(1, round(crop.width * args.scale)), max(1, round(crop.height * args.scale)))
    crop.resize(size, Image.Resampling.LANCZOS).save(args.out)
    print(f"Zone ({x0},{y0})-({x1},{y1}) ×{args.scale} → {size[0]}×{size[1]} : {args.out}")


if __name__ == "__main__":
    main()
