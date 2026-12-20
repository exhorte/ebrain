# Des observations aux tokens de thème

Les tokens sont le contrat entre l'analyse et le code. Une fois bien posés, les
composants n'ont plus à « savoir » les couleurs : ils utilisent `bg-panel`,
`text-muted-foreground`, et le mode sombre suit automatiquement.

## Sommaire

1. Architecture des tokens
2. Tailwind v4 (`@theme inline`) et Tailwind v3 (`tailwind.config`)
3. Format des valeurs : rester cohérent avec le projet
4. Surfaces sombres et couleurs sémantiques lisibles
5. Mode sombre sans flash
6. Polices
7. Rayons, ombres, échelle typographique
8. Exemple complet

---

## 1. Architecture des tokens

Trois couches, dans cet ordre :

1. **Tokens shadcn de base** (ne pas renommer, les primitives en dépendent) :
   `background`, `foreground`, `card`, `popover`, `primary`, `secondary`,
   `muted`, `accent`, `destructive`, `border`, `input`, `ring`, `chart-1..5`,
   chacun avec son `-foreground` quand il porte du texte.
2. **Extensions sémantiques** du projet : `success`, `warning` (+ `-foreground`).
3. **Extensions de mise en page** dictées par le modèle :
   - `sidebar`, `sidebar-foreground`, `sidebar-border`, `sidebar-accent`,
     `sidebar-accent-foreground` (barre latérale d'un gris distinct du contenu) ;
   - `panel`, `panel-foreground`, `panel-muted`, `panel-border` (surfaces
     sombres : panneaux de métriques, bandeaux KPI, en-têtes de tableau) ;
   - `panel-success`, `panel-warning`, `panel-destructive` (sémantique lisible
     sur fond sombre, voir §4) ;
   - `panel-highlight` (+ `-foreground`) : la couleur de mise en avant propre
     au modèle (ex. pastille vert menthe pâle dans un panneau quasi-noir).

Règle de nommage : nomme par **rôle** (`panel`), jamais par apparence
(`dark-gray`), sinon le mode sombre devient incohérent.

Dans un design monochrome, `primary` = quasi-noir en clair et quasi-blanc en
sombre : les boutons principaux s'inversent, ce qui est le comportement attendu.

Mesure la **teinte** des neutres : un « noir » de maquette est souvent un noir
bleuté (ex. `249 27% 10%`) réservé aux aplats (boutons, panneaux, en-têtes),
tandis que le texte reste en noir neutre. Mettre la teinte sur `primary`,
`panel` et `chart-1` mais pas sur `foreground` reproduit fidèlement ce choix.

## 2. Déclarer les tokens

### Tailwind v4 (CSS-first)

```css
@import "tailwindcss";
@import "tw-animate-css";
@custom-variant dark (&:is(.dark *));

:root { --panel: 240 6% 10%; /* … */ }
.dark { --panel: 240 5% 12%; /* … */ }

@theme inline {
  --color-panel: hsl(var(--panel));   /* → bg-panel, text-panel, border-panel… */
  /* une ligne par token */
}
```

`@theme inline` est indispensable quand la valeur référence une autre variable :
sans `inline`, Tailwind fige la valeur au lieu de suivre `.dark`.

### Tailwind v3

```js
// tailwind.config.js
module.exports = {
  darkMode: "class",
  theme: { extend: { colors: {
    panel: { DEFAULT: "hsl(var(--panel))", foreground: "hsl(var(--panel-foreground))" },
  } } },
};
```

Les variables restent déclarées dans le CSS global (`:root` / `.dark`).

## 3. Format des valeurs

Garde le format déjà présent :
- **Triplets HSL** (`240 6% 10%`, utilisés via `hsl(var(--x))`) — anciens
  projets shadcn ; le script `extract_palette.py` les fournit directement.
- **oklch** (`oklch(0.21 0.006 285.9)`) — shadcn récent ; le script les fournit aussi.
- Mélanger les formats casse les usages existants (`hsl(var(--x))` sur une
  valeur oklch donne une couleur invalide). Si tu changes de format, change
  tous les usages, y compris dans les graphiques (Recharts lit souvent
  `hsl(var(--chart-1))` en dur).

Les modificateurs d'opacité (`bg-success/10`) fonctionnent avec tous les formats
en Tailwind v4 (color-mix). Préfère les pas standards (5, 10, 15, 20…).

## 4. Surfaces sombres et sémantique lisible

Une couleur de succès pensée pour fond blanc (vert ~35 % de luminosité) devient
illisible sur un panneau quasi-noir. Prévois des variantes dédiées :

```css
--panel-success: 152 60% 58%;
--panel-warning: 38 95% 62%;
--panel-destructive: 0 85% 70%;
```

Et un composant qui les choisit (`<RecommendationBadge onPanel />`). Vérifie le
contraste : ≥ 4,5:1 pour du texte normal, ≥ 3:1 pour du texte ≥ 24 px ou gras
≥ 19 px (le script de palette calcule ces ratios).

En mode sombre, le panneau doit rester **distinct** du fond : un gris un peu
plus clair que la carte (ex. fond 6 %, carte 8,5 %, panneau 12 %).

## 5. Mode sombre sans flash

Stratégie par classe `.dark` sur `<html>`, appliquée **avant le premier rendu**
par un script inline (sinon la page clignote en clair au chargement) :

```tsx
// layout racine (Next.js App Router)
const THEME_SCRIPT = `(function(){try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}})()`;

<html lang="fr" suppressHydrationWarning>
  <head><script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} /></head>
  <body>{children}</body>
</html>
```

`suppressHydrationWarning` sur `<html>` est nécessaire car le script modifie
sa classe avant l'hydratation. Pour suivre la préférence système par défaut,
ajoute `|| (!t && matchMedia('(prefers-color-scheme: dark)').matches)`.

La bascule ne doit **pas** stocker le thème dans un `useState` initialisé côté
serveur (écart d'hydratation) : elle bascule la classe et `localStorage`, et
rend les deux icônes en laissant CSS choisir (voir `composants.md`, ThemeToggle).

Alternative : `next-themes` si le projet l'utilise déjà.

## 6. Polices

- Réseau disponible au build et Next.js : `next/font/google` est simple.
- Réseau restreint / reproductibilité : `@fontsource-variable/<police>`
  (`npm i @fontsource-variable/inter`, puis `import "@fontsource-variable/inter"`
  dans le layout). Les fichiers sont servis par l'application, aucune requête
  externe au build ni à l'exécution.
- Déclare la pile dans `--font-sans` en gardant des replis système :
  `"Inter Variable", "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.
- Pour Inter, `font-feature-settings: "cv11", "ss01"` donne un rendu plus net
  des chiffres et de certaines lettres.

## 7. Rayons, ombres, échelle typographique

- `--radius` pilote `rounded-sm/md/lg/xl` des primitives : 0.625rem (10 px)
  convient aux designs SaaS actuels ; 0.375rem pour un style plus strict.
- Ombres : un design « bordure + plat » utilise `shadow-xs` (1 px très léger)
  sur les cartes et `shadow-sm` sur les surfaces sombres, rien de plus.
- Échelle de texte typique d'un dashboard moderne :
  titre de page `text-2xl sm:text-[28px] font-semibold tracking-tight` ;
  titre de section `text-lg font-semibold` ; corps `text-sm` ;
  libellés `text-[13px] text-muted-foreground` ; micro `text-xs` ;
  grandes valeurs `text-2xl sm:text-[28px] font-semibold tabular-nums`.

## 8. Exemple complet

`assets/globals-monochrome.css` contient le thème complet (clair + sombre,
barre latérale, panneau, sémantique, graphiques, police) issu du projet de
référence. Copie-le comme point de départ, puis remplace les valeurs par celles
de ta fiche d'analyse.
