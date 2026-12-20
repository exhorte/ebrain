---
type: session
date: "2026-11-15"
project: "[[30_BUSINESS/EXPONENTVALUE/BUSINESS|ExponentValue]]"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-15"
---

# 🧑‍💻 Barre de navigation flottante, image du hero et méthode animée

## Objectif de la session
Rendre le site plus vivant à partir de trois références fournies par Exhorte : la barre de navigation de palantir.com (détachée du haut, flottante, translucide), une image « main humaine + main robotique + anneau lumineux » à placer sans son fond dans la partie gauche, plus étroite, du hero, et la section « méthode » de morningside.ai (formes géométriques qui se forment et se retirent au défilement, cartes animées), sans copier leurs formes.

## Ce qui a été fait
- **Analyse** (skill `ui-redesign-from-reference`, mode modèle, améliorations ciblées) : barre Palantir mesurée `#1B232A` sur `#0D151D`, bouton blanc à angles droits ; fond de l'image `#101115` (presque notre `#121316`) ; section Morningside sur `#090909`.
- **Barre de navigation** (`components/Nav.tsx`) : fixe, à 12 px du haut, bords arrondis, flou d'arrière-plan. Verre clair au-dessus des fonds clairs (bouton noir), verre sombre au-dessus des surfaces `data-nav-theme="dark"` (hero, sections `tone="dark"`, pied de page ; bouton blanc comme Palantir). Logo noir/blanc en fondu. Menu mobile en panneau flottant sombre ; la barre prend son fond quand il est ouvert. Éléments inchangés (logo, 4 liens, « Trouver mon opportunité »).
- **Hero** (`app/page.tsx`) : image à gauche (colonne 0,8 fr), message à droite (1,2 fr) ; sur mobile, le message d'abord. Le schéma `FlowDiagram` sort du hero (composant conservé, plus utilisé).
- **Image détourée** : `public/images/hero-mains-cercle.webp` (564 × 705, 153 Ko, transparence). Alpha minimal par rapport au fond le plus sombre (seules les zones plus claires deviennent opaques : le halo reste semi-transparent), lissage des blocs JPEG du halo, bords estompés (les bras sortent du cadre). Script et originaux : `06_assets/ui-2026-11-15/`.
- **Vie du hero** : l'image flotte (9 s) et un halo cyan respire derrière l'anneau (6 s).
- **Méthode** (`components/MethodSteps.tsx`) : les trois temps en cartes ; l'en-tête reste collé à gauche pendant que les cartes défilent à droite. Chaque carte glisse en entrant (une sur deux de l'autre côté), un cadre « fantôme » décalé la rejoint, et sa forme au trait se trace quand la carte arrive puis se retire quand elle sort. Formes propres : cible (Identifier), cube en fil de fer de 2 × 2 × 2 (Construire), courbe exponentielle (Améliorer, clin d'œil au nom) ; un trait rouge d'accent par forme.
- **Accessibilité** : « réduire les animations » coupe tout ; sans JavaScript tout est visible ; formes `aria-hidden`.
- **Tokens** (`app/globals.css`) : `--glass-light`, `--glass-dark`, `--halo`, `--nav-offset` ; la première section de chaque page réserve la hauteur de la barre ; `scroll-padding-top` ajusté. README (principes) mis à jour.
- **Vérifié** : `tsc`, lint, build de production (15 pages) ; navigateur en 1440 × 900 et 375 × 812 : barre sombre sur le hero, claire sur les sections claires, sombre sur une section sombre de /methode, menu mobile (ouverture, Échap, défilement bloqué), cartes et formes au fil du défilement, aucun débordement horizontal, console sans erreur.

## Décisions
- Travail sur la branche locale **`feat/ui-nav-hero-methode`** : rien n'est commité, rien n'est parti en production (chaque push sur `main` déploie).
- « Carousel » compris comme le hero de l'accueil (le site n'a pas de carousel).
- Barre adaptative (clair / sombre) plutôt que toujours sombre comme Palantir : notre site alterne fonds clairs et sombres.
- Animations en JavaScript léger (une mesure par image) plutôt qu'en CSS `animation-timeline`, pour que Firefox les ait aussi.

## Problèmes rencontrés
- Débordement horizontal causé par les cartes qui glissent : corrigé avec `overflow-x-clip` (et non `hidden`, qui casserait l'en-tête collant).
- `python -I` ne voit pas Pillow (installé dans le site utilisateur) : lancer sans `-I`.
- Captures d'écran blanches tant que le volet du navigateur est masqué ; `preview_start` cherche `.claude/launch.json` à la racine de la session (`30_BUSINESS/EXPONENTVALUE/`), supprimé après usage.

## Prochaines actions
- [x] Exhorte : commit `4f9ad93` fusionné dans `main` et poussé ; run GitHub Actions réussi, `deploy` à `8aa072e`, site en ligne identique à `deploy` (HTML et image), 6 pages + 404 + `www` conformes (2026-11-15).
- [ ] Confirmer les **droits d'usage de l'image** des mains (image fournie par Exhorte, origine non documentée).
- [ ] Idéalement, fournir une version plus grande de l'image (≥ 1 000 px de large) : en 564 px elle est un peu douce sur écran haute densité ; relancer `06_assets/ui-2026-11-15/extract_hands.py`.
- [ ] Non vérifié : Safari et Firefox réels, vrai réglage « réduire les animations » du système.
- [ ] Possible suite : réutiliser les cartes animées sur la page /methode (huit étapes EXPONENT).

## Fichiers modifiés
- `04_code/components/Nav.tsx`, `04_code/components/MethodSteps.tsx` (nouveau), `04_code/components/Section.tsx`, `04_code/components/Footer.tsx`
- `04_code/app/page.tsx`, `04_code/app/globals.css`, `04_code/README.md`
- `04_code/public/images/hero-mains-cercle.webp` (nouveau)
- `06_assets/ui-2026-11-15/` (références, image d'origine, script de détourage)
- `HANDOFF.md`, cette note
