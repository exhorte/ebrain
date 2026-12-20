# Adapter la méthode à d'autres stacks

La méthode (audit → analyse → mapping → tokens → composants → pages →
vérification) est indépendante de la stack. Ce qui change : où vivent les
tokens, d'où viennent les composants, et les contraintes serveur/client.

## Choisir la bibliothèque de composants

| Projet existant | Recommandation |
|---|---|
| React (Next, Vite, Remix/React Router, Astro + React) | shadcn/ui + Tailwind (ce skill tel quel) |
| Vue / Nuxt | shadcn-vue (même API de tokens, composants Reka UI) |
| Svelte / SvelteKit | shadcn-svelte (Bits UI) |
| Angular | Spartan UI (inspiré de shadcn) ou Angular Material restylé via tokens |
| HTML/PHP/WordPress sans framework JS | Tailwind (CLI ou build) + composants HTML ; interactions avec Alpine.js |
| Bibliothèque déjà en place (MUI, Chakra, Mantine, Ant) | Ne change pas de bibliothèque sans accord : traduis la fiche en **thème** de la bibliothèque existante |

Changer de bibliothèque de composants est une migration, pas une refonte
visuelle : ne le fais que si l'utilisateur le demande ou l'accepte explicitement.

## Next.js

- **App Router** : Server Components par défaut ; `"use client"` seulement
  pour l'interactivité. Voir les règles de frontière dans `composants.md` §1.
- **Versions récentes** : lis la doc embarquée (`node_modules/next/dist/docs/`)
  si le dépôt le demande — ex. Next 16 renomme `middleware.ts` en `proxy.ts`,
  types globaux `LayoutProps`/`PageProps` générés par `next typegen`.
- **Pages Router** : layout dans `_app.tsx`, script de thème dans `_document.tsx`.
- Polices : `next/font` si le réseau est disponible au build, sinon fontsource.

## Vite + React / React Router / Remix

- Pas de frontière serveur/client (sauf Remix/React Router en SSR : le script
  anti-flash va dans `root.tsx`, dans `<head>`).
- Alias `@/` à configurer dans `vite.config.ts` et `tsconfig.json`.
- Remplace `next/link` par le `Link` du routeur dans le kit.

## Astro

- Composants React en îlots (`client:load`) pour Dialog/Sheet/Switch ; la
  coque peut être en `.astro`. Script de thème dans le layout `<head>` avec
  `is:inline`.

## Tailwind v3 vs v4

| Sujet | v3 | v4 |
|---|---|---|
| Configuration | `tailwind.config.js` | CSS (`@theme`, `@custom-variant`) |
| Mode sombre | `darkMode: "class"` | `@custom-variant dark (&:is(.dark *));` |
| Couleurs personnalisées | `theme.extend.colors` | `@theme inline { --color-x: … }` |
| Animations shadcn | `tailwindcss-animate` | `tw-animate-css` |
| `shadow-xs`, `size-*` | `size-*` dès 3.4 ; `shadow-xs` absent → `shadow-sm` | présents |

Ne migre pas de v3 à v4 pendant une refonte visuelle sauf demande : ce sont
deux chantiers distincts.

## Obtenir les composants shadcn

1. **CLI** : `npx shadcn@latest add dialog sheet switch` — le plus simple si
   le réseau le permet et si `components.json` existe. Vérifie le diff : la CLI
   peut modifier le CSS global ou ajouter des dépendances.
2. **Outil MCP shadcn** (`get_component`, `get_component_demo`, `get_block`,
   `list_themes`) : sources canoniques sans toucher au projet ; adapte les
   imports (`radix-ui` → `@radix-ui/react-<x>` si le projet utilise les paquets
   séparés, `"cn"` → `@/lib/utils`).
3. **Kit du skill** (`assets/components/ui/`) : déjà restylé, vérifié à la compilation.

## Pas de code du tout (maquette seule, site statique)

Si l'utilisateur veut seulement voir le résultat : produis une page HTML
autonome (Tailwind via CDN autorisé) qui applique la fiche d'analyse à son
contenu, ou un artefact publié, puis propose l'intégration dans son code.
