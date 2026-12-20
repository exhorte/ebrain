---
type: session
date: "2026-11-03"
project: "[[30_BUSINESS/EXPONENTVALUE/BUSINESS|ExponentValue]]"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-03"
---

# 🧑‍💻 Remplacement des logos et icônes par le kit exports_v2

## Objectif de la session
Remplacer partout dans le site les logos et icônes actuels par ceux du dossier `06_assets/Exponentvalue branding assets/exports_v2` (dernière modification de logo d'Exhorte).

## Ce qui a été fait
- **Kit lu** : symbole contouré (deux formes), logo complet « Exponentvalue » (symbole + nom en tracés), favicons 16/32/48/180/192/512, carte de partage noire 1200×630, déclinaisons noir/blanc. Un seul tracé par SVG, `fill` noir ou blanc.
- **En-tête / pied de page** : `Wordmark` affiche maintenant `public/logo-black.svg` (fond clair) ou `public/logo-white.svg` (fond sombre) via `next/image`, hauteur 28 px. Fini l'ancien « symbole + texte ExponentValue ».
- **Symbole inline** : `components/Logomark.tsx` reprend le tracé de `symbol-black.svg` (couleur = texte), utilisé dans le schéma du hero (28 px : le trait est fin).
- **Icônes** : `app/icon.svg`, `app/favicon.ico` (16/32/48), `app/apple-icon.png`, `public/icon-192.png`, `public/icon-512.png`, `app/opengraph-image.png` remplacés ; PNG et ICO identiques octet pour octet aux sources.
- **SVG** : seul le bloc `<metadata>` C2PA (~8 Ko de base64) est retiré des copies du site ; tracé inchangé. Originaux intacts dans le vault.
- Texte alternatif de la carte de partage : « Logo ExponentValue, blanc sur fond noir ». README et commentaire de `globals.css` mis à jour.
- Lint et build OK ; 307 liens et ressources vérifiés, aucun cassé ; logos chargés (en-tête, pied de page), aucun débordement à 375 px ; zip de déploiement régénéré et vérifié (89 fichiers, 618 Ko).

## Décisions
- **Périmètre** : le site `exponentvalue-web`, puis, sur demande d'Exhorte, le calculateur ROI (`exponentvalue-roi/04_code`, dépôt git séparé).
- **Calculateur ROI** : `logo.tsx` remplacé (`LogoMark` = nouveau symbole, 28 px ; `Logo` = logo complet 165×20 px sous lequel reste « Calculateur ROI »). SVG inline avec `fill="currentColor"` : noir en thème clair, blanc en thème sombre, sans second fichier ; tracés recopiés du kit dans `logo-paths.ts`. `src/app/favicon.ico` remplacé par la copie exacte du kit (2740 octets, 16/32/48). L'ancienne pastille ronde (courbe sur disque) disparaît partout : barre latérale, tiroir mobile, en-tête mobile, page de connexion.
- **Icônes non ajoutées au ROI** : pas d'`icon.svg` ni d'`apple-icon` (l'ancien ROI n'avait que `favicon.ico`). `src/proxy.ts` redirige vers `/login` tout chemin hors de son `matcher` (`_next/static`, `_next/image`, `favicon.ico`) : un fichier d'icône ajouté ne s'afficherait pas sur la page de connexion tant que le `matcher` ne l'exclut pas.
- **PDF du business case** : l'en-tête n'affiche que le texte « ExponentValue — Business Case IA », sans logo : inchangé.
- **Rouge `#ec3013`** conservé comme accent discret (demande d'Exhorte du 25/10), alors que le nouveau logo et la carte de partage sont noir et blanc.
- **Nom de marque dans le texte** : le logo s'écrit « Exponentvalue » (v minuscule), le texte du site « ExponentValue ». Non harmonisé : à trancher.

## Problèmes rencontrés
- Le favicon est noir sur fond transparent : peu visible sur un onglet de navigateur sombre. Le kit contient `symbol-white.svg` ; un favicon qui s'adapte au thème est possible si besoin.
- Les scripts de contrôle du dossier temporaire avaient été purgés entre deux sessions : le vérificateur de liens a été réécrit.

## Prochaines actions
- [ ] Relire le rendu (en-tête, pied de page, onglet, carte de partage) puis déployer `04_code/exponentvalue-site.zip`
- [ ] Trancher « Exponentvalue » ou « ExponentValue » dans le texte
- [x] Calculateur ROI : nouveaux logos appliqués (non commité, dépôt `exponentvalue-roi/04_code`)
- [ ] Relire le ROI dans le navigateur avec une vraie session (le tableau de bord n'a pas été ouvert : pas de Supabase en local), puis commiter dans son dépôt

## Fichiers modifiés
- `04_code/` : `components/Wordmark.tsx`, `components/Logomark.tsx`, `components/Footer.tsx`, `components/FlowDiagram.tsx`, `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`, `app/opengraph-image.png`, `app/opengraph-image.alt.txt`, `app/globals.css`, `public/logo-black.svg`, `public/logo-white.svg`, `public/icon-192.png`, `public/icon-512.png`, `README.md` ; non commité
- `exponentvalue-roi/04_code/` : `src/components/layout/logo.tsx`, `src/components/layout/logo-paths.ts` (nouveau), `src/app/favicon.ico` ; non commité. Lint (0 erreur, 5 avertissements existants hors logo), `tsc` et `next build` OK ; vérifié sur la page de connexion (clair et sombre) et sur la coque via une page temporaire, supprimée ensuite : logo 165×20 px dans la barre latérale (256 px) et le tiroir mobile (288 px), symbole 28 px en mobile, aucun débordement à 375 px, favicon servi en 200 sans connexion.
- `HANDOFF.md` (mis à jour)
