# Catalogue de composants et compositions de pages

Le dossier `assets/components/` contient un kit prêt à copier (TypeScript,
React, Next.js App Router, Tailwind v4, Radix, Lucide), vérifié à la
compilation. Il suppose les tokens de `assets/globals-monochrome.css` et une
fonction `cn` dans `@/lib/utils` (clsx + tailwind-merge).

Copie seulement ce dont le projet a besoin, puis adapte : textes, nom du
produit, icônes de `nav-config.ts`. Si le projet a déjà une primitive du même
nom, **fusionne** plutôt que d'écraser (garde ses variantes métier).

## Sommaire

1. Règles transverses (serveur/client, `cn`, icônes)
2. Primitives `ui/` restylées
3. Coque : AppShell, SidebarNav, MobileNav, ThemeToggle, Logo, PageHeader
4. Composants signature : HighlightBar, MetricPanel, StatusBadge/StatusPill, Callout, EmptyState
5. Formulaires : FormSection, ToggleSection, NumberField, SliderField, segments
6. Listes : tableau à en-tête sombre + cartes mobiles
7. Dialogue de création
8. Graphiques (Recharts)
9. Compositions de pages types
10. Correspondance avec les blocs shadcn officiels
11. Compositions prêtes à l'emploi (`patterns/`)

---

## 1. Règles transverses

- **Frontière serveur → client** (Next.js App Router) : une prop passée d'un
  Server Component à un Client Component doit être sérialisable. Une icône
  Lucide est une fonction : elle ne passe pas. Solutions : référencer l'icône
  par nom (`nav-config.ts`), ou garder le composant récepteur sans
  `"use client"` (FormSection, MetricPanel, PageHeader, EmptyState le sont).
  Ne mets `"use client"` que sur les fichiers qui ont un état, un effet ou un
  gestionnaire d'événement (et sépare-les, cf. `toggle-section.tsx`).
- **Éléments React en props** (`headerActions={<Button/>}`) : autorisés à
  travers la frontière.
- **Icônes** : `size-4` dans l'interface, `size-8 stroke-[1.5]` en
  illustration de bandeau, `size-14 stroke-[1.25]` en état vide. Toujours
  `aria-hidden` si décoratives, `aria-label` si porteuses de sens.
- **Texte tronqué dans un flex** : `min-w-0` sur l'élément qui tronque (sinon
  il impose sa largeur minimale et fait déborder la page).

## 2. Primitives `ui/` restylées

| Fichier | Ce qui change par rapport à shadcn « nu » |
|---|---|
| `button.tsx` | Anneau de focus 3 px, `lg` = h-11, `secondary` gris clair pour les actions de ligne (« Ouvrir »), icônes auto-dimensionnées |
| `card.tsx` | `py-6 gap-6` au niveau de la carte, `shadow-xs` ; vérifie les anciennes cartes sans padding bas |
| `input.tsx` | h-10, fond `bg-background`, focus bordure + halo 3 px, état `aria-invalid` |
| `badge.tsx` | Variantes « douces » (`bg-success/10 text-success border-success/20`) au lieu d'aplats |
| `table.tsx` | Conteneur arrondi bordé, en-tête `bg-panel`, bande sombre peinte sur `<table>` contre les jointures |
| `toggle-group.tsx` | Segments sur fond gris, segment actif blanc avec ombre légère (style onglets) |
| `switch.tsx`, `sheet.tsx`, `dialog.tsx` | Sources shadcn v4 adaptées aux paquets `@radix-ui/react-*`, libellés FR |
| `slider.tsx` | `aria-label` transmis à la poignée (le rôle `slider` est sur la poignée) |

Pour une primitive absente du kit : outil MCP shadcn `get_component`, ou
`npx shadcn@latest add <nom>`. Adapte l'import Radix (`radix-ui` unifié dans
les sources récentes vs `@radix-ui/react-<x>` dans les projets plus anciens)
et le chemin de `cn` (les sources du registre importent parfois `"cn"`).

## 3. Coque

**AppShell** (`layout/app-shell.tsx`, serveur)
- Barre latérale `w-64` sticky `h-svh` fond `bg-sidebar`, cachée sous `lg`.
- Barre supérieure sticky `h-16`, `bg-background/80 backdrop-blur-md`,
  contenu dans `max-w-6xl` (même conteneur que la page et le pied → bords alignés).
- Slots : `headerInfo` (gauche, desktop), `headerActions` (droite),
  `sidebarSlot` (après la nav principale), `sidebarFooter` (déconnexion…),
  `footerBadges` (mentions ✓ — **uniquement des affirmations vraies**).

```tsx
<AppShell
  activeKey="dashboard"
  sections={[MAIN_NAV, { title: "Projet en cours", subtitle: project.name, items: steps }]}
  headerInfo={<HeaderInfo icon={Activity}>Dernière activité · 05 oct. 2026</HeaderInfo>}
  headerActions={<CreateDialog />}
  sidebarSlot={<CreateDialog trigger={<button className={navItemClass(false)}><Plus />Nouveau</button>} />}
  sidebarFooter={<form action={logout} className="w-full"><button className={navItemClass(false)}><LogOut />Se déconnecter</button></form>}
  footerBadges={["Données hébergées en UE"]}
>
```

Attention : `navItemClass` vient d'un module `"use client"` ; pour l'utiliser
dans un Server Component, recopie la chaîne de classes ou crée le bouton dans
un composant client.

**SidebarNav / MobileNav** : même contenu, colonne fixe ou tiroir (`Sheet`
côté droit, comme les hamburgers de la plupart des maquettes mobiles).
`onNavigate` ferme le tiroir après un clic. Étapes d'un assistant = une
section avec `badge` (numéro) ou `done` (coche verte).

**ThemeToggle** : bascule `.dark` + `localStorage`, rend Lune **et** Soleil
(`dark:hidden` / `hidden dark:block`) → aucun état React, aucun écart
d'hydratation. À combiner avec le script anti-flash (`design-tokens.md` §5).

**Logo** : pastille générique (anneau + disque + monogramme) à remplacer par
la vraie marque. Ne jamais reprendre celui du modèle.

**PageHeader** : titre `text-2xl sm:text-[28px] font-semibold tracking-tight`,
sous-titre avec icône (horloge par défaut) en `text-muted-foreground`, actions
à droite. `title` peut être un nœud (ex. un champ de renommage dans un `<h1>`).

## 4. Composants signature

**HighlightBar** — bandeau sombre « KPI héros » : grande icône au trait fin,
valeur `text-2xl`, libellé gris à droite, slot `aside` (ex. badge d'état).
Se place au-dessus d'un `MetricPanel`, aligné avec le titre de page.

**MetricPanel / MetricPanelItem / MetricPanelList** — panneau sombre empilé :
- item = libellé gris, valeur `text-[28px] font-semibold tabular-nums`, unité
  plus petite (`unit`), aide (`hint`), pastille d'icône ronde 32 px à droite ;
  `solidIcon` (pastille pleine `panel-highlight`, ex. vert menthe pâle) pour
  **une seule** métrique mise en avant ;
  `tone` colore la valeur avec les tokens `panel-*` (lisibles sur sombre).
- `MetricPanelList` = grille 2 colonnes clé/valeur compacte en bas du panneau.

**StatusBadge / StatusPill** — badge doux avec pastille de couleur ;
`onPanel` pour les surfaces sombres. La pastille de la barre supérieure
(StatusPill) reprend la « pastille d'adresse » des dashboards (h-9, fond gris).

**Callout** — encadré bordé `title` + texte gris indenté ; variante `warning`.
Idéal pour « Important : méthodologie / règles / limites ».

**EmptyState** — icône 56 px trait fin entourée de 4 étoiles à 4 branches
(SVG inline, aucune licence), bouton bordé, phrase d'aide. À afficher **à la
place** de la carte de travail quand il n'y a pas de données.

## 5. Formulaires

- **FormSection** : carte avec en-tête (pastille d'icône bordée 36 px + titre
  `text-sm font-semibold` + description) et contenu séparé par un filet.
  `contentClassName="grid gap-4 sm:grid-cols-2"` pour deux champs par ligne.
- **ToggleSection** (client) : même carte avec un `Switch` dans l'en-tête ;
  désactivée → `bg-muted/40` sans ombre, contenu masqué.
- **NumberField** : libellé `text-[13px]` gris, champ h-10, unité en puce
  grise à droite (`pr-20` sur l'input). Compatible `register()` de react-hook-form.
- **SliderField** : libellé + valeur dans une puce, curseur, aide en dessous.
- **Segments** : `ToggleGroup type="single"` pleine largeur pour un choix
  exclusif court (Faible / Moyenne / Élevée) — rendu « onglets » du modèle.
- **Navigation de formulaire** : `Précédent` (outline, flèche gauche) /
  `Suivant` (plein, flèche droite) en `size="lg"`, séparés du contenu par
  `border-t pt-6`, spinner `Loader2 animate-spin` pendant l'envoi.

## 6. Listes : tableau sombre + cartes mobiles

Pattern « liste principale » : tableau sur `md+`, cartes empilées dessous.

```tsx
<div className="hidden md:block">
  <Table>
    <TableHeader><TableRow>
      <TableHead>Projet</TableHead><TableHead>Statut</TableHead>
      <TableHead className="text-right">Montant</TableHead>
      <TableHead className="text-right">Action</TableHead>
    </TableRow></TableHeader>
    <TableBody>{rows.map((r) => (
      <TableRow key={r.id}>
        <TableCell>
          <div className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-full bg-muted text-[11px] font-semibold ring-1 ring-border">{initials(r.name)}</span>
            <div className="min-w-0"><p className="max-w-64 truncate font-medium">{r.name}</p><p className="text-xs text-muted-foreground">{r.category}</p></div>
          </div>
        </TableCell>
        <TableCell><StatusBadge tone={r.tone} label={r.status} /></TableCell>
        <TableCell className="text-right tabular-nums">{r.amount}</TableCell>
        <TableCell className="text-right"><Button asChild variant="secondary" size="sm"><Link href={r.href}>Ouvrir</Link></Button></TableCell>
      </TableRow>))}
    </TableBody>
  </Table>
</div>
<ul className="flex flex-col gap-3 md:hidden">{rows.map((r) => (
  <li key={r.id} className="rounded-xl border bg-card p-4 shadow-xs">
    {/* avatar + nom + badge, puis <dl className="mt-4 grid grid-cols-3 gap-3 text-sm"> libellé xs gris / valeur medium, puis bouton secondary pleine largeur */}
  </li>))}
</ul>
```

Les cellules ont `whitespace-nowrap` : sur petit écran le tableau défile **dans
son conteneur** (normal), jamais la page.

## 7. Dialogue de création

Bouton plein « Nouveau … » dans la barre supérieure (icône seule sous `sm` :
`max-sm:w-9 max-sm:px-0` + libellé `max-sm:sr-only`). Contenu :

- `DialogContent className="max-h-[calc(100svh-2rem)] overflow-y-auto sm:max-w-md"`
  (défile sur les écrans peu hauts) ;
- champ nom avec `autoFocus` ;
- choix du point de départ en **cartes radio** :
  `label.has-[input:checked]:border-foreground has-[input:checked]:bg-muted/40`
  avec un `<input type="radio" className="accent-foreground">` ;
- bouton de soumission pleine largeur qui lit `useFormStatus()` (« Création… »).
- Le formulaire peut appeler directement une Server Action (`<form action={createAction}>`) ;
  la redirection de l'action ferme naturellement le dialogue.
- Le même composant accepte un `children` comme déclencheur (lien de la barre
  latérale, bouton de l'état vide). Un dialogue ouvert depuis le tiroir mobile
  fonctionne (Radix gère l'imbrication).

## 8. Graphiques (Recharts)

Couleurs via tokens pour suivre le mode sombre :

```tsx
const C = { pos: "hsl(var(--chart-1))", neg: "hsl(var(--chart-2))", line: "hsl(var(--chart-3))",
            grid: "hsl(var(--border))", axis: "hsl(var(--muted-foreground))" };
<CartesianGrid vertical={false} stroke={C.grid} />
<XAxis tickLine={false} axisLine={false} tick={{ fill: C.axis }} fontSize={12} />
<YAxis tickLine={false} axisLine={false} tick={{ fill: C.axis }} width={64}
       tickFormatter={(v) => new Intl.NumberFormat("fr-FR", { notation: "compact" }).format(v) + " €"} />
<ReferenceLine y={0} stroke={C.axis} strokeOpacity={0.4} />
<Bar dataKey="v" radius={[6, 6, 0, 0]} maxBarSize={56}>{data.map((d) => <Cell key={d.k} fill={d.v >= 0 ? C.pos : C.neg} />)}</Bar>
<Line dataKey="cumul" stroke={C.line} strokeWidth={2.5} dot={{ r: 4, strokeWidth: 2, fill: "hsl(var(--card))" }} />
<Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }} />
```

Légende personnalisée au-dessus (petits carrés de couleur + libellés `text-xs`)
plutôt que la légende Recharts, plus fidèle aux maquettes. Dans un design
monochrome : barres positives quasi-noires, négatives grises, une seule
couleur d'accent pour la courbe.

## 9. Compositions de pages types

**Tableau de bord** (modèle « carte de travail + panneau sombre ») :
```
grid grid-cols-1 items-start gap-6 lg:grid-cols-5
├─ lg:col-span-3 : PageHeader + (EmptyState | carte de travail)
└─ lg:col-span-2 : HighlightBar + MetricPanel (3 items)
puis section « liste principale » (PageHeader h2 + liste) puis Callout « Important »
```

**Formulaire avec aperçu en direct** :
```
form
├─ grid grid-cols-1 items-start gap-6 lg:grid-cols-5
│  ├─ lg:col-span-3 : intro (h2 + description) + FormSection/ToggleSection…
│  └─ lg:col-span-2 lg:sticky lg:top-24 : HighlightBar + MetricPanel + note « recalculé en direct »
└─ barre Précédent / Suivant (border-t pt-6)
```

**Page de résultats** : en-tête (titre + action principale « Exporter »),
grille 3/5–2/5 avec le panneau sombre `order-first lg:order-none` (les
chiffres clés passent en premier sur mobile), puis graphique, tableau détaillé,
Callout, navigation.

**Assistant multi-étapes** : fil d'Ariane `text-xs`, nom de l'objet en titre
éditable, sous-titre « Étape 2 sur 6 · Coûts », `StepProgress`, puis la page ;
la barre latérale liste les étapes (coche pour les étapes validées).

**Connexion** : `grid min-h-svh lg:grid-cols-2` ; colonne formulaire (logo +
bascule de thème en haut, formulaire centré `max-w-sm`, copyright en bas) ;
colonne `aside` sombre arrondie `m-3 rounded-2xl bg-panel p-10` avec une
phrase forte et 3 atouts en liste séparée par des filets.

## 10. Blocs shadcn officiels

Pour accélérer, l'outil MCP shadcn (`list_blocks`, `get_block`) donne des
blocs complets (`dashboard-01`, `sidebar-07`, `login-03`…). Ils sont utiles
comme base de structure, mais ils imposent leur propre style et le composant
`Sidebar` officiel (lourd : Sheet, Tooltip, Skeleton, hook mobile). Quand le
modèle est très spécifique, la coque légère du kit est plus facile à rendre
fidèle ; quand le modèle ressemble déjà à un bloc officiel, pars du bloc.

## 11. Compositions prêtes à l'emploi (`patterns/`)

Compositions de page du design par défaut (voir `design-par-defaut.md` §10),
génériques et sans vocabulaire métier. Elles s'appuient sur les composants des
sections précédentes.

| Fichier | Rôle | Serveur / client |
|---|---|---|
| `split-layout.tsx` | `SplitLayout` : contenu 3/5 + panneau 2/5, option `stickyAside` (aperçu en direct) et `asideFirstOnMobile` (indicateurs d'abord sur mobile) | serveur |
| `form-actions.tsx` | `FormActions` : « Précédent » (contour) et action principale (noire) avec spinner, séparés par un filet | client |
| `page-intro.tsx` | `PageIntro` : fil d'Ariane, titre de page, actions et `StepProgress` d'un assistant | serveur |
| `data-list.tsx` | `DataList` (tableau à en-tête sombre dès `md`, cartes dessous), `Avatar`, `MobileCardHeader`, `MobileFields` | serveur |
| `create-dialog.tsx` | `CreateDialog` : nom + choix du point de départ en cartes radio, soumission à une Server Action | client |
| `login-screen.tsx` | `LoginScreen` : connexion en deux colonnes, panneau sombre arrondi avec atouts | serveur |
| `bar-line-chart.tsx` | `BarLineChart` : barres positives/négatives + courbe, couleurs lues dans les tokens, légende personnalisée | client |

Points d'attention :

- Les chaînes par défaut sont en français : les traduire si l'application l'est
  dans une autre langue.
- `LoginScreen` et `DataList` sont des Server Components : leurs props qui portent
  des icônes ou des fonctions de rendu (`cell`, `mobileCard`) ne doivent pas être
  transmises depuis un autre Server Component vers un composant client.
- `FormActions`, `CreateDialog` et `BarLineChart` sont des Client Components : les
  importer depuis un Server Component est possible, mais leurs props doivent être
  sérialisables (une Server Action l'est, une fonction anonyme non).
- Hors Next.js, remplacer `next/link` par le `Link` du routeur, et `useFormStatus`
  (React 19) reste valable avec React 19 seulement.
