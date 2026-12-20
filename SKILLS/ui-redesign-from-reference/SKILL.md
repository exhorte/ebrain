---
name: ui-redesign-from-reference
description: Refonte complète du design d'une application, plateforme, dashboard, back-office ou site web avec shadcn/ui et Tailwind CSS. Deux modes. Si l'utilisateur fournit ou cite un modèle visuel (capture, maquette, template, site, lien Figma), reproduit son style après une analyse approfondie (palette mesurée, typographie, grille, composants, icônes, responsive). Sans aucun modèle, applique par défaut le design système ExponentValue (monochrome noir bleuté et blanc, barre latérale, panneaux de métriques sombres, thème clair et sombre, Inter, Lucide). Couvre l'audit du code, les tokens, les composants, la refonte page par page, la vérification dans le navigateur (desktop, mobile, mode sombre) et la livraison git/PR. Utilise ce skill dès que l'utilisateur veut améliorer, moderniser, refaire, relooker ou harmoniser une interface, avec ou sans image, même sans citer shadcn ni Tailwind, et en anglais (redesign, restyle, revamp, make it look like this mockup, apply my default design).
---

# Refonte d'interface à partir d'un modèle visuel

Ce skill transforme une demande du type « voici une image, refais le design de ma
plateforme dans ce style » en une refonte complète, vérifiée et livrable. Il
condense une méthode éprouvée sur un vrai projet (Next.js 16 + Tailwind v4 +
shadcn/ui, maquette de dashboard monochrome) et la généralise à d'autres stacks.

Il fonctionne aussi **sans aucun modèle** : dans ce cas il applique par défaut le
design système du projet exponentvalue-roi-app (voir « Choisir le mode »).

## Choisir le mode

À décider en premier, d'après ce que l'utilisateur apporte :

| Situation | Mode |
|---|---|
| Une image, capture, maquette, template, un lien (site, Figma, Dribbble) ou un « comme [produit] » est **joint ou cité** | **Mode modèle** : analyser puis reproduire ce modèle (phases 0 à 8 ci-dessous) |
| **Rien** de tel, ou description seulement verbale (« plus moderne », « plus épuré »), ou demande explicite du « style habituel » / « design ExponentValue » | **Mode design par défaut** : appliquer le design de `references/design-par-defaut.md`, sans réclamer de modèle |
| Contrainte verbale précise opposée au défaut (« en bleu », « très coloré ») | Design par défaut comme base, tokens concernés adaptés, signalé à l'utilisateur |
| L'utilisateur parle d'un modèle sans le fournir (« comme l'image ci-dessus » sans pièce jointe) | Le lui demander plutôt que basculer sur le défaut |

Pourquoi un défaut : demander un modèle à quelqu'un qui n'en a pas ajoute une
question sans valeur ; un design système cohérent, déjà éprouvé et livrable tout
de suite sert mieux. En mode défaut, annoncer le choix en une phrase (« Aucun
modèle fourni : j'applique le design par défaut ExponentValue ») et proposer de
basculer en mode modèle si l'utilisateur en a un.

**Ce qui change en mode design par défaut** : les phases 0, 1, 7 et 8 sont
identiques. Les phases 2 et 3 (analyse d'image) sont remplacées par un inventaire
des écrans de l'application et un tableau de correspondance vers les compositions
du design (`design-par-defaut.md` §10 et §15). Les phases 4, 5 et 6 appliquent
tels quels le thème, le kit de composants et les compositions de `assets/`.

## Principes directeurs

Ces principes priment sur tout le reste, parce que ce sont eux qui distinguent
une refonte réussie d'un simple « ravalement de façade » qui casse l'application :

1. **Copier le langage visuel, pas la marque.** On reproduit la palette, la
   typographie, la disposition, la forme des cartes, le style d'icônes et le
   rythme d'espacement. On ne reprend jamais le logo, le nom, les textes, les
   illustrations protégées ni les affirmations du modèle (ex. un badge « KYC
   Verified » devient une mention vraie pour l'application, ou disparaît).
2. **Ne rien casser fonctionnellement.** Le moteur métier, les appels serveur,
   la validation, les routes et les données ne changent pas. Une refonte qui
   modifie un calcul ou un flux de sauvegarde est une régression déguisée.
3. **Adapter le contenu, pas le forcer.** Chaque bloc du modèle est traduit vers
   ce que l'application a réellement à montrer (voir la phase 3). Un panneau
   « APY / TVL / Index » devient « ROI / VAN / Score », pas des chiffres inventés.
4. **Un système, pas des retouches.** On passe par des tokens de thème et des
   composants partagés ; aucune couleur codée en dur dans les pages. C'est ce
   qui rend le résultat cohérent et maintenable (et le mode sombre gratuit).
5. **Vérifier avec les yeux, pas seulement avec le compilateur.** Un build vert
   ne dit rien d'un débordement mobile ou d'un contraste illisible. Chaque écran
   est contrôlé dans le navigateur avant de déclarer le travail terminé.

## Déroulé en 9 phases (de 0 à 8)

| Phase | Objectif | Livrable | Référence |
|---|---|---|---|
| 0. Cadrage | Comprendre la demande, fixer le périmètre | Périmètre + branche de travail | ci-dessous |
| 1. Audit du projet | Connaître la stack et ses contraintes | Notes d'audit | `scripts/audit_project.py` |
| 2. Analyse du modèle | Décortiquer l'image en détail | Fiche d'analyse | `references/analyse-maquette.md` |
| 3. Correspondance | Relier chaque bloc du modèle à l'app | Tableau de mapping | `references/analyse-maquette.md` |
| 4. Tokens & thème | Traduire l'analyse en variables | `globals.css` (clair + sombre) | `references/design-tokens.md` |
| 5. Composants | Primitives shadcn + composants signature | `components/…` | `references/composants.md` |
| 6. Pages | Recomposer chaque écran | Pages refondues | `references/composants.md` |
| 7. Vérification | Types, lint, build, contrôle visuel | Matrice vérifiée | `references/verification.md` |
| 8. Livraison | Commit, push, PR (si demandé) | PR avec description | `references/livraison.md` |

En mode design par défaut, la référence centrale est `references/design-par-defaut.md`
(tokens, typographie, coque, composants, compositions, checklist de conformité).

Avance phase par phase, et tiens l'utilisateur informé en une phrase à chaque
changement de phase. Les phases 2-3 sont le cœur intellectuel du travail : ne
les bâcle pas pour arriver plus vite au code, car une analyse superficielle
produit une refonte qui « ressemble vaguement » au lieu de « reproduire ».

---

## Phase 0 — Cadrage

Extrais de la demande ce qui est déjà dit ; n'interroge l'utilisateur que sur
ce qui change réellement le travail. Valeurs par défaut raisonnables :

- **Périmètre** : toutes les pages de l'application (shell, tableau de bord,
  formulaires, détails, connexion). Le PDF, les e-mails et autres sorties hors
  navigateur sont hors périmètre sauf demande explicite.
- **Stack UI** : shadcn/ui + Tailwind CSS + icônes Lucide. Si le projet utilise
  autre chose, lis `references/stacks.md` avant de décider.
- **Mode sombre** : oui, dérivé des mêmes tokens (coût marginal faible).
- **Git** : crée une branche dédiée dès le départ (`feat/ui-redesign-…`) ;
  ne commite, ne pousse et n'ouvre de PR que si l'utilisateur le demande.

- **Modèle** : s'il n'y en a pas, ne pas en réclamer (voir « Choisir le mode »).

Si plusieurs images sont fournies (desktop, tablette, mobile), elles décrivent
le même système à des tailles différentes : analyse-les ensemble. S'il n'y a pas
de code (l'utilisateur veut seulement voir le résultat), produis une maquette
HTML autonome à partir de la fiche d'analyse (voir `references/stacks.md`).

## Phase 1 — Audit du projet

Lance d'abord l'audit automatique, il évite de relire vingt fichiers à la main :

```bash
python <chemin-du-skill>/scripts/audit_project.py <racine-du-projet>
```

Il détecte framework et versions, Tailwind v3/v4, configuration shadcn
(`components.json`), composants UI présents, format des tokens (triplets HSL,
oklch, hex), bibliothèque d'icônes, polices, mode sombre, routes/pages et
fichiers d'instructions agents (`AGENTS.md`, `CLAUDE.md`). Il indique aussi si le
design par défaut est **déjà appliqué** (tokens `panel-*` et `sidebar-*`) : dans ce
cas, faire un contrôle de conformité plutôt qu'une réapplication complète.

Puis lis toi-même, intégralement :
- les fichiers d'instructions du dépôt (ils peuvent imposer des règles fortes,
  ex. « lis la doc de Next dans `node_modules/next/dist/docs/` avant de coder »
  — respecte-les, les API changent entre versions) ;
- le CSS global, le layout racine, chaque page et chaque composant partagé ;
- la couche données (actions serveur, API) juste assez pour savoir ce qui est
  serveur ou client, la forme des données affichées, et ce qui bloquera une
  prévisualisation locale (clé d'API absente, base distante, authentification).

Note les **contraintes** découvertes : réseau restreint au build (pas de Google
Fonts), CLI shadcn indisponible, version de React/Next, conventions de code
(langue des commentaires, style des imports). Elles orientent les phases 4-5.

## Phase 2 — Analyse approfondie du modèle

Selon la forme du modèle :
- **Image** (capture, maquette, export Dribbble) : ouvre-la avec l'outil de
  lecture d'image.
- **Lien vers un site** : ouvre-le dans le navigateur, capture-le en 1440 px et
  375 px, puis lis les styles calculés en JavaScript (`getComputedStyle` sur le
  `body`, les titres, les boutons, les cartes) : police, tailles, couleurs,
  rayons et ombres exacts, bien plus fiables qu'une estimation visuelle.
- **Lien Figma** : utilise le connecteur Figma s'il est autorisé (variables,
  styles, composants) ; sinon demande un export PNG des écrans.

Ouvre l'image (ou les captures). Si des détails sont trop petits
(icônes, libellés, valeurs), recadre et agrandis la zone :

```bash
python <chemin-du-skill>/scripts/crop_zoom.py <image> --box x0,y0,x1,y1 --scale 3 --out <scratch>/zone.png
```

Extrais la palette réelle plutôt que de la deviner à l'œil, en limitant la
mesure à un écran (`--box`) pour exclure le fond d'une planche de présentation,
puis zone par zone pour les petites pastilles et accents :

```bash
python <chemin-du-skill>/scripts/extract_palette.py <image> --colors 10 --box x0,y0,x1,y1
```

Le script renvoie les couleurs dominantes (hex, triplet HSL au format shadcn,
oklch, proportion), propose des rôles (fond, surface, texte, action, accents),
signale les **neutres teintés** (noir bleuté, blanc menthe… que l'œil confond
avec du neutre) et calcule les contrastes WCAG. Exemple vécu : une pastille
qui semblait blanche était vert menthe pâle, révélée seulement au zoom ×2.

Ensuite, remplis la **fiche d'analyse** (`assets/fiche-analyse-template.md`) en
suivant la grille de 13 dimensions de `references/analyse-maquette.md` :
intention, structure, grille et espacements, couleurs, typographie, formes,
iconographie, inventaire des composants, présentation des données, états et
interactions, responsive, accessibilité, éléments à ne pas copier.

Présente à l'utilisateur un **résumé court** de l'analyse (5 à 10 lignes : ce
que tu as compris du style et comment tu comptes le transposer) avant d'écrire
du code : c'est le moment le moins coûteux pour corriger un malentendu.
Continue ensuite sans attendre, sauf si l'utilisateur a demandé à valider
l'analyse ou si un choix structurant reste ambigu (ex. le modèle montre deux
styles incompatibles, ou il faudrait changer de bibliothèque de composants).

## Phase 3 — Correspondance modèle → application

Construis un tableau « élément du modèle → équivalent dans l'application →
composant à créer ». Raisonne par **rôle** et non par apparence : le gros
bouton noir en haut à droite est « l'action principale » (Connect Wallet →
Nouveau projet) ; la pastille sombre avec un montant est « le KPI héros » ;
le panneau sombre empilé est « les indicateurs clés » ; le tableau à en-tête
noir est « la liste principale ». Les exemples complets sont dans
`references/analyse-maquette.md`.

Identifie aussi les **écrans de l'application qui n'existent pas dans le
modèle** (ex. un assistant en 6 étapes) : ils doivent être composés à partir
du même vocabulaire de composants pour que l'ensemble paraisse conçu d'un bloc.

## Phase 4 — Tokens et thème

Traduis la fiche en variables CSS : tokens shadcn de base (background,
foreground, primary, muted, border, ring…) + extensions utiles au modèle
(`sidebar-*`, `panel-*` pour les surfaces sombres, variantes sémantiques
lisibles sur fond sombre, couleurs de graphiques), en clair **et** en sombre.
Garde le format de tokens déjà utilisé par le projet (triplets HSL, oklch…)
pour ne pas casser les composants existants.

Points qui reviennent à chaque fois, détaillés dans `references/design-tokens.md` :
police auto-hébergée (`@fontsource-variable/*`) si le build n'a pas accès au
réseau ; script inline dans `<head>` pour appliquer le thème sombre avant le
premier rendu ; bascule de thème sans état React (pas d'écart d'hydratation).
Un point de départ prêt à adapter se trouve dans `assets/globals-monochrome.css`.

## Phase 5 — Composants

1. **Primitives shadcn** : récupère les sources canoniques (outil MCP shadcn
   `get_component`, ou `npx shadcn@latest add`, ou la doc) et adapte-les aux
   conventions du projet (paquets `@radix-ui/react-*` vs `radix-ui`, chemin de
   `cn`, style). Mets à jour les primitives existantes (Card, Button, Input,
   Badge, Table, Toggle…) pour qu'elles portent le nouveau style par défaut.
2. **Coque d'application** : barre latérale, barre supérieure, contenu centré,
   pied de page, tiroir mobile, bascule de thème.
3. **Composants signature** du modèle : ceux qui font qu'on reconnaît le style
   au premier coup d'œil (panneau de métriques sombre, bandeau KPI, tableau à
   en-tête sombre, encadré « Important », pastille d'état, état vide illustré…).

Le dossier `assets/components/` contient un **kit prêt à copier** (primitives
`ui/` restylées, coque `layout/`, panneau de métriques, badges d'état, sections
de formulaire, champs, progression, état vide, et dans `patterns/` les
compositions de page : mise en page 3/5–2/5, liste tableau et cartes, dialogue
de création, écran de connexion, graphique, en-tête d'assistant), vérifié à la
compilation ;
`references/composants.md` explique chaque pièce, les compositions de pages et
les règles serveur/client. Copie seulement ce qui sert, fusionne avec les
primitives existantes au lieu de les écraser, et ajoute les dépendances
strictement nécessaires en les justifiant.

## Phase 6 — Refonte des pages

Ordre conseillé : coque → tableau de bord → formulaires → pages de détail →
connexion. Pour chaque page :

- **Sépare la récupération des données de la vue** (`DashboardView({ projects })`
  rendue par une page qui fait le `fetch`). C'est plus propre, et c'est ce qui
  permet la prévisualisation avec données fictives en phase 7.
- Reproduis la **composition** du modèle (ex. colonne formulaire 3/5 + colonne
  panneau sombre 2/5, titre aligné avec le haut du panneau).
- Respecte les règles responsive : `grid-cols-1` explicite sous les points de
  rupture, `min-w-0` sur les enfants flex qui tronquent du texte, tableaux qui
  deviennent des cartes sur mobile, ordre des blocs pensé pour le mobile.
- Conserve les attributs d'accessibilité (labels, `aria-*`, focus visibles) et
  améliore ce que le modèle néglige (contraste du texte secondaire, cibles tactiles).

## Phase 7 — Vérification

Ne déclare rien terminé avant d'avoir parcouru `references/verification.md`.
En résumé :

1. Vérifications statiques : types, lint, tests existants, build de production.
2. Prévisualisation : serveur de dev ; si les données réelles sont inaccessibles,
   route temporaire avec données fictives (`assets/preview-page-template.tsx`).
3. Matrice visuelle : chaque écran en 1440×900 et 375×812, clair et sombre,
   états vides et remplis, interactions clés (interrupteurs, dialogues, tiroir,
   recalcul en direct), console sans erreur d'hydratation.
4. **Fidélité** : compare côte à côte une capture de chaque écran refondu avec
   la zone correspondante du modèle (même taille, `crop_zoom.py`) et liste les
   écarts (couleur, rayon, espacement, graisse, alignement). Corrige ceux qui
   relèvent du style ; les écarts voulus (contenu métier, accessibilité) restent.
5. Détection automatique du débordement horizontal sur toutes les vues
   (`scripts/check-overflow.js`).
6. Corrige, revérifie, puis supprime tout fichier temporaire (route de
   prévisualisation, `.env.local` de test, `launch.json`, types générés obsolètes).

Une capture qui « semble cassée » (champs vides, graphique incomplet) est
souvent prise avant la fin du rendu ou d'une animation : confirme dans le DOM
avant de corriger quoi que ce soit.

## Phase 8 — Livraison

Si l'utilisateur le demande : commit unique et descriptif, push de la branche,
PR avec le modèle de `assets/pr-template.md` (résumé, changements, dépendances,
tests effectués, **tests restant à faire avec les vraies données**), puis
lecture de l'état CI. Détails et pièges dans `references/livraison.md`.

## Pièges les plus fréquents

Lis la section correspondante quand tu rencontres le symptôme ; la liste
complète et expliquée est dans `references/verification.md`.

- Débordement horizontal sur mobile → grille implicite qui s'élargit au
  contenu `nowrap` : `grid-cols-1` + `min-w-0`.
- Fines lignes claires dans un en-tête de tableau sombre → jointures entre
  cellules : peindre aussi le fond sur `<table>`.
- Badges vert/orange/rouge illisibles sur panneau sombre → tokens
  sémantiques éclaircis dédiés (`panel-success`…).
- Passer une icône (fonction) d'un Server Component à un Client Component →
  erreur de sérialisation : transmettre depuis un composant client ou rendre
  le composant côté serveur.
- Bascule de thème avec `useState` → écart d'hydratation : rendre les deux
  icônes et laisser `dark:` choisir.
- Primitive shadcn d'une ancienne version (ex. Card sans padding bas) → lire
  la primitive avant de l'utiliser.

## Rapport final à l'utilisateur

Termine par un compte rendu honnête, dans la langue de l'utilisateur :
ce qui a changé (par écran), ce qui a été vérifié et comment, ce qui **n'a pas**
pu l'être (ex. actions qui écrivent dans la base réelle), les dépendances
ajoutées, l'emplacement des changements (branche, PR) et la suite proposée. En mode
design par défaut, préciser ce qui a été adapté à l'application (vocabulaire,
marque, mentions de réassurance) et proposer de basculer vers un modèle si
l'utilisateur en a un.
