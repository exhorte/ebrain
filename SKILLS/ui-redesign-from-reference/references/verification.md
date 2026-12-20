# Vérifier une refonte

Un build vert prouve que le code compile, pas que l'interface est juste. Cette
procédure combine contrôles statiques, prévisualisation avec données fictives
et inspection systématique dans le navigateur.

## Sommaire

1. Contrôles statiques
2. Lancer une prévisualisation (même sans base de données)
3. Piloter le navigateur intégré
4. Matrice de vérification
5. Interactions à tester
6. Débordement horizontal (script)
7. Nettoyage
8. Pièges et symptômes

---

## 1. Contrôles statiques

Dans cet ordre (le plus rapide d'abord) :

```bash
npx tsc --noEmit            # types (Next : `npx next typegen` d'abord si LayoutProps/PageProps manquent)
npx eslint src              # lint : distingue les avertissements préexistants des nouveaux
npm run test                # ou le smoke test du projet s'il existe
npm run build               # build de production
```

Note ce qui préexistait (ex. avertissements `react-hooks/incompatible-library`
sur `watch()` de react-hook-form) pour ne pas les attribuer à la refonte.

Vérifie dans le CSS compilé que les classes inhabituelles ont bien été
générées (`has-[…]`, `bg-[length:…]`, couleurs personnalisées avec opacité) :
cherche-les dans `.next/static/chunks/*.css` (ou `dist/assets/*.css`).

## 2. Prévisualiser même sans base de données

Les pages d'une application réelle dépendent souvent d'une base distante, d'une
clé secrète ou d'une authentification absentes en local. Ne demande pas les
secrets de l'utilisateur : contourne proprement.

1. **Vues présentationnelles** : la refonte a séparé récupération des données
   et affichage (`DashboardView({ items })`). Tu peux donc rendre les vues avec
   des données fictives.
2. **Route temporaire** : copie `assets/preview-page-template.tsx` vers
   `src/app/preview-ui/page.tsx` (Next App Router). Elle choisit la vue via
   `?view=…`, construit des données plausibles (y compris un cas vide) et
   refuse de s'afficher en production (`notFound()` si `NODE_ENV === "production"`).
   Le nom ne doit pas commencer par `_` (dossiers privés non routés).
3. **Portail d'accès** : si un middleware/proxy exige un mot de passe,
   crée un `.env.local` **temporaire** (vérifie qu'il est ignoré par git) avec
   une valeur générée (`node -e "console.log(require('crypto').randomBytes(6).toString('hex'))"`),
   jamais un vrai secret. Connecte-toi via le formulaire de la page de login
   locale. Ne crée pas ce fichier s'il existe déjà : n'écrase jamais la
   configuration de l'utilisateur.
4. **Serveur de dev** : avec le navigateur intégré de Claude, `preview_start`
   exige un `.claude/launch.json` **à la racine du dossier de session** (pas
   forcément la racine du projet). Pour un projet dans un sous-dossier :
   `"runtimeExecutable": "npm", "runtimeArgs": ["--prefix", "sous-dossier", "run", "dev"]`.
   Si le port est déjà pris par le serveur de dev **du même projet**, réutilise-le
   (navigue simplement vers `http://localhost:<port>`).

## 3. Piloter le navigateur intégré

- `resize_window` : `{width:1440,height:900}` pour le desktop, preset `mobile`
  (375×812). La taille émulée est réinitialisée quand la largeur du panneau
  change : redéfinis-la si besoin, et remets `desktop` à la fin.
- `screenshot` : peut échouer (« timed out ») si le panneau n'est pas affiché ;
  réessaie une fois, sinon vérifie par le DOM (`javascript_tool`, `find`,
  `read_page`, `get_page_text`).
- Les captures sont réduites : un détail fin (poignée de curseur, filet) peut
  sembler absent. Mesure dans le DOM (`getBoundingClientRect`, `getComputedStyle`)
  avant de conclure.
- **Captures trop tôt** : champs affichés vides, graphique à moitié dessiné,
  barres trop courtes → capture prise avant la peinture ou pendant une
  animation. Vérifie la valeur dans le DOM (`input.value`, attribut `d` du tracé)
  puis reprends la capture.
- Clic : par `ref` (`find`) ou via JS (`element.click()`) — fiable pour les
  déclencheurs Radix (Dialog, Sheet, Switch).
- Saisie dans un champ contrôlé par React : le setter natif + événement `input`,
  sinon React ne voit pas le changement :
  ```js
  const set = (sel, v) => { const el = document.querySelector(sel);
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(el, v);
    el.dispatchEvent(new Event("input", { bubbles: true })); };
  ```
- Console : `read_console_messages` avec `onlyErrors`, puis motifs `ydrat`
  (hydratation) et `script`. Une erreur attendue (ex. la vraie page sans clé
  d'API) se distingue des erreurs de la refonte.

## 4. Matrice de vérification

Pour **chaque** écran refondu, coche :

| Contrôle | 1440×900 clair | 1440×900 sombre | 375×812 clair |
|---|---|---|---|
| Fidélité au modèle (disposition, couleurs, typo, cartes) | ☐ | ☐ | ☐ |
| Aucun débordement horizontal de la page | ☐ | – | ☐ |
| Textes lisibles (contraste, troncatures propres) | ☐ | ☐ | ☐ |
| États : vide, rempli, erreur de saisie | ☐ | ☐ | ☐ |
| Navigation : élément actif, tiroir mobile | ☐ | ☐ | ☐ |
| Console sans erreur ni avertissement d'hydratation | ☐ | ☐ | ☐ |

Plus : thème sombre conservé après rechargement (pas de flash), focus clavier
visible sur les éléments interactifs, ordre des blocs logique sur mobile.

**Comparaison de fidélité** : pour chaque écran du modèle, recadre la zone
(`crop_zoom.py`) et capture l'écran refondu à une taille proche ; regarde les
deux à la suite et note les écarts par catégorie (couleur, rayon, bordure,
ombre, espacement, taille/graisse de texte, icône, alignement). Les meilleurs
indices de « presque mais pas tout à fait » : nuance du noir, couleur des
pastilles d'icône, épaisseur des bordures, interlettrage des titres.

**Sans navigateur pilotable** : `npx playwright screenshot --viewport-size=375,812 <url> mobile.png`
(et 1440,900) donne des captures à relire avec l'outil d'image ; le contrôle
de débordement peut se faire avec un petit script Playwright qui évalue
`document.documentElement.scrollWidth`.

## 5. Interactions à tester

- Interrupteurs de sections : les champs apparaissent/disparaissent.
- Saisie → recalcul en direct si l'app en a un (compare valeur avant/après).
- Segments, curseurs (valeur affichée qui suit).
- Dialogue de création : ouverture depuis la barre supérieure, la barre
  latérale, l'état vide et le tiroir mobile ; focus initial ; option par défaut.
  **Ne soumets pas** un formulaire qui écrit dans une vraie base.
- Tiroir mobile : liens, fermeture au clic.
- Bascule de thème + rechargement.

## 6. Débordement horizontal (script)

`scripts/check-overflow.js` charge chaque vue dans une iframe à la largeur
voulue et liste les éléments qui dépassent. Colle son contenu dans
`javascript_tool` après avoir adapté `VIEWS` et `WIDTH`. Résultat attendu :
`scrollW === vw` pour chaque vue. Des cellules de tableau signalées sont
normales si le tableau défile **dans son conteneur** (`overflow-x-auto`).

## 7. Nettoyage (obligatoire avant commit)

- Supprime la route de prévisualisation, le `.env.local` temporaire et le
  `.claude/launch.json` que tu as créés (pas ceux de l'utilisateur).
- Next.js : supprime les types générés devenus obsolètes
  (`rm -rf .next/types .next/dev/types` puis `npx next typegen`), sinon `tsc`
  échoue sur `Cannot find module '…/preview-ui/page.js'`.
- Relance types + lint + build, puis `git status` : seuls les fichiers de la
  refonte doivent apparaître.

## 8. Pièges et symptômes

| Symptôme | Cause | Correction |
|---|---|---|
| La page défile horizontalement sur mobile, une carte est coupée à droite | `grid` sans colonnes explicites : la colonne implicite `auto` s'élargit au contenu minimal (texte `nowrap`, bouton tronqué) | `grid-cols-1 lg:grid-cols-N` ; `min-w-0` sur les enfants flex qui tronquent |
| Libellé court qui passe sur deux lignes à côté d'un titre | Élément compressé par le flex | `shrink-0` (ou `whitespace-nowrap`) sur le libellé |
| Fines lignes verticales claires dans l'en-tête sombre d'un tableau | Le fond du `thead` est peint cellule par cellule ; jointures aux positions fractionnaires | Peindre aussi une bande sombre sur `<table>` (fait dans `ui/table.tsx`) |
| Coins de l'en-tête de tableau non arrondis | `border-radius` sur cellules ignoré en `border-collapse` | Conteneur `rounded-xl border overflow-hidden/auto` |
| Badge vert/orange illisible dans le panneau sombre | Couleur sémantique pensée pour fond clair | Tokens `panel-*` éclaircis + prop `onPanel` |
| Erreur « Functions cannot be passed directly to Client Components » | Icône (fonction) passée d'un composant serveur à un composant client | Nom d'icône résolu côté client, ou composant récepteur sans `"use client"` |
| Avertissement d'hydratation sur la bascule de thème | Icône choisie via `useState`/`localStorage` au rendu | Rendre les deux icônes, `dark:` choisit |
| Flash blanc au chargement en mode sombre | Classe `.dark` appliquée après hydratation | Script inline dans `<head>` + `suppressHydrationWarning` sur `<html>` |
| Carte sans espace en bas | Primitive Card d'une ancienne version (padding sur header/content seulement) | Lire la primitive ; uniformiser `py-6` sur Card |
| Le build échoue au téléchargement des polices | `next/font/google` sans réseau | `@fontsource-variable/<police>` |
| `tsc` ne trouve pas `LayoutProps` | Types globaux générés par Next | `npx next typegen` |
| Script bash avec heredoc qui échoue sous Windows | Guillemets/échappements mal interprétés | Écrire le script dans un fichier puis l'exécuter |
| Commande `gh`/réseau qui semble bloquée | Latence réseau | Lancer en arrière-plan et lire la sortie ensuite |
