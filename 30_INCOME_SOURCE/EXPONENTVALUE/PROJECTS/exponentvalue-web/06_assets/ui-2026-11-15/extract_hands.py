"""Détoure l'image « mains + cercle lumineux » : fond sombre -> transparence.

Modèle : pixel = alpha * F + (1 - alpha) * B, B = couleur de fond estimée.
On prend l'alpha minimal qui garde F dans [0, 1] (le halo devient
semi-transparent, la main blanche reste opaque), on supprime le bruit JPEG du
fond, puis on estompe les bords (les bras sortent du cadre).

Usage : python extract_hands.py <entrée.jpg> <sortie.webp> <dossier_aperçus>
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

src, dst, preview_dir = sys.argv[1], sys.argv[2], Path(sys.argv[3])
img = np.asarray(Image.open(src).convert("RGB")).astype(np.float64) / 255.0
h, w, _ = img.shape

# --- 1. Fond : échantillons dans les zones vides (coins et bords) -----------
patches = {
    "haut-gauche": img[0:40, 0:40],
    "haut-centre": img[0:30, 200:300],
    "milieu-gauche": img[330:380, 0:30],
    "milieu-droite": img[330:380, w - 30 : w],
    "bas-droite": img[h - 40 : h, w - 40 : w],
    "bas-centre": img[h - 30 : h, 300:400],
}
for name, p in patches.items():
    m = (p.reshape(-1, 3).mean(0) * 255).round().astype(int)
    print(f"fond {name:14s} #{m[0]:02x}{m[1]:02x}{m[2]:02x}")
# Le fond est un dégradé (#101115 en haut, plus clair et bleuté plus bas, à
# cause du halo) : on prend sa teinte la plus sombre comme référence, et
# seules les zones PLUS CLAIRES deviennent opaques. (Diviser par un fond très
# sombre pour les zones plus sombres donnait un voile partout.)
B = np.median(np.concatenate([patches["haut-gauche"].reshape(-1, 3), patches["haut-centre"].reshape(-1, 3)]), axis=0)
print("fond retenu   #%02x%02x%02x" % tuple((B * 255).round().astype(int)))

# --- 2. Alpha minimal ------------------------------------------------------
eps = 1e-6
up = (img - B) / np.maximum(1.0 - B, eps)  # plus clair que le fond
alpha = np.clip(np.max(up, axis=2), 0.0, 1.0)

# --- 3. Bruit du fond (JPEG) : seuil doux --------------------------------
def smoothstep(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0.0, 1.0)
    return t * t * (3 - 2 * t)

# Les zones faibles (halo lointain) portent les blocs 8x8 du JPEG : on les
# lisse, en gardant intact le détail des zones franches (mains, anneau).
from PIL import ImageFilter

blurred = (
    np.asarray(
        Image.fromarray((alpha * 255).round().astype(np.uint8), "L").filter(
            ImageFilter.GaussianBlur(1.8)
        )
    ).astype(np.float64)
    / 255.0
)
keep = smoothstep(0.15, 0.35, alpha)
alpha = keep * alpha + (1 - keep) * blurred
alpha = alpha * smoothstep(0.05, 0.13, alpha)

# --- 4. Bords estompés (les bras sortent du cadre) -------------------------
yy, xx = np.mgrid[0:h, 0:w]
edge = np.minimum.reduce([xx, w - 1 - xx, yy, h - 1 - yy]).astype(np.float64)
alpha = alpha * smoothstep(0.0, 46.0, edge)

# --- 5. Couleur « dé-mélangée » -------------------------------------------
a = alpha[..., None]
F = np.where(a > 1e-3, (img - (1.0 - a) * B) / np.maximum(a, 1e-3), 0.0)
F = np.clip(F, 0.0, 1.0)

rgba = np.dstack([F, alpha])
out = Image.fromarray((rgba * 255).round().astype(np.uint8), "RGBA")
out.save(dst, "WEBP", quality=88, method=6, exact=True)
print("écrit", dst, Path(dst).stat().st_size, "octets", out.size)

# --- 6. Aperçus : sur le fond du hero, sur blanc, et masque alpha ---------
preview_dir.mkdir(parents=True, exist_ok=True)
for name, color in {"sur-ink": (18, 19, 22), "sur-blanc": (255, 255, 255)}.items():
    bg = Image.new("RGBA", out.size, color + (255,))
    Image.alpha_composite(bg, out).convert("RGB").save(preview_dir / f"apercu-{name}.png")
Image.fromarray((alpha * 255).round().astype(np.uint8), "L").save(preview_dir / "apercu-alpha.png")
# Écart avec l'original une fois recomposé sur le fond estimé (contrôle du modèle)
recomposed = a * F + (1 - a) * B
print("écart max recomposé/original (hors bords) : %.4f" % np.abs(recomposed - img)[50:-50, 50:-50].max())
