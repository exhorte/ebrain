# Design par défaut : « ExponentValue Monochrome »

Design système appliqué dans le projet `exponentvalue-roi-app` (Calculateur ROI), utilisé **par défaut** quand l'utilisateur ne fournit ni ne mentionne aucun modèle visuel. Tout ce qui est décrit ici existe en code dans `assets/` : les valeurs ci-dessous sont celles du projet, relevées dans son thème et ses composants, pas des intentions.

## Sommaire

1. Quand l'appliquer
2. Identité et principes
3. Procédure d'application
4. Tokens de couleur
5. Typographie
6. Formes, bordures, ombres, espacements
7. Iconographie
8. Coque d'application
9. Composants
10. Compositions de pages
11. Mode sombre
12. Responsive
13. Accessibilité
14. Langue, ton, formats
15. Adapter à l'application
16. Points laissés ouverts
17. Checklist de conformité

---

## 1. Quand l'appliquer

| Situation | Mode |
|---|---|
| Aucune image, aucun lien, aucun nom de template ou de produit à imiter, et l'utilisateur demande d'améliorer, moderniser, refaire ou harmoniser l'interface | **Design par défaut** |
| L'utilisateur demande explicitement « mon style habituel », « le design ExponentValue », « le même design que exponentvalue-roi » | **Design par défaut** |
| Une image, une capture, une maquette, un fichier de design, un lien (site, Figma, Dribbble) ou « comme [produit] » est joint ou cité | Mode modèle : analyser et reproduire ce modèle (phases 2 et 3), **pas** le design par défaut |
| Description uniquement verbale et générale (« plus moderne », « plus épuré », « plus pro ») | **Design par défaut** : ce n'est pas un modèle |
| Contrainte verbale précise qui s'oppose au défaut (« en bleu », « très coloré », « fond sombre uniquement ») | Design par défaut **comme base**, avec les tokens concernés adaptés ; le signaler à l'utilisateur |
| Le projet utilise déjà les tokens `panel-*` et `sidebar-*` de ce design (l'audit l'indique) | Contrôle de conformité (§17) et correction des écarts, pas une réapplication complète |

Quand le design par défaut s'applique, le dire en une phrase avant de commencer (« Aucun modèle fourni : j'applique le design par défaut ExponentValue ») et proposer de basculer en mode modèle si l'utilisateur en a un.

## 2. Identité et principes

Un SaaS financier **monochrome, très aéré, sobre** : blanc et gris très clair, un noir légèrement bleuté pour tout ce qui est action ou mise en avant, un seul accent (menthe pâle), des couleurs franches réservées à la sémantique (succès, alerte, erreur). Surfaces plates : bordure fine plutôt qu'ombre.

Principes à préserver quand on adapte :

1. **Le noir bleuté est la couleur d'action** : boutons principaux, panneaux de métriques, bandeau KPI, en-têtes de tableau, aplats de graphique. Le texte reste en noir neutre.
2. **Un panneau sombre porte les chiffres clés** de chaque page, à droite (desktop) ou en premier (mobile).
3. **Un seul accent** : la pastille menthe qui met en avant une métrique du panneau. Pas d'autre couleur décorative.
4. **Profondeur par la couleur et le filet**, pas par l'ombre.
5. **Même vocabulaire partout** : toute page, y compris celles que le design n'a pas prévues, se compose avec les mêmes briques (§9, §10).
6. **Chaque nombre est lisible et comparable** : chiffres tabulaires, unité plus petite, libellé gris au-dessus.

## 3. Procédure d'application

1. **Annoncer** le mode (une phrase). Créer la branche de travail.
2. **Auditer** le projet (`scripts/audit_project.py`) : stack, version de Tailwind, format des tokens, primitives présentes, routes, contraintes (réseau restreint, instructions du dépôt).
3. **Inventorier les écrans** de l'application et construire le tableau de correspondance (§15) : écran → composition (§10) → composants. En montrer l'essentiel (5 à 10 lignes) avant de coder. Les phases d'analyse d'image (2 et 3) sont remplacées par cette étape.
4. **Tokens** : fusionner `assets/globals-monochrome.css` dans le CSS global du projet (garder son format de variables, ajouter les tokens manquants `sidebar-*`, `panel-*`, `chart-*`), installer la police, ajouter le script anti-flash du thème (voir `design-tokens.md` §5 et §6).
5. **Composants** : copier depuis `assets/components/` ce dont l'application a besoin (primitives `ui/`, coque `layout/`, composants signature, compositions `patterns/`). Fusionner avec les primitives existantes au lieu de les écraser.
6. **Pages** : recomposer chaque écran avec les compositions du §10, en séparant récupération des données et vue.
7. **Vérifier** (`verification.md`) puis **livrer** (`livraison.md`) comme dans le mode modèle. Le rapport final indique que le design par défaut a été appliqué et ce qui a été adapté.

Dépendances du kit (n'ajouter que celles dont les fichiers copiés ont besoin) : `class-variance-authority`, `clsx`, `tailwind-merge`, `lucide-react`, `tw-animate-css`, `@fontsource-variable/inter`, `@radix-ui/react-slot`, `-label`, `-dialog`, `-switch`, `-slider`, `-progress`, `-toggle`, `-toggle-group`, et `recharts` pour les graphiques. Les compositions utilisent `next/link` (à remplacer par le `Link` du routeur hors Next.js).

## 4. Tokens de couleur

Format : triplets HSL au format shadcn, lus par `hsl(var(--x))` (voir `assets/globals-monochrome.css`, qui contient le thème complet clair et sombre). L'hexadécimal est une aide de lecture.

| Token | Clair | Sombre | Rôle |
|---|---|---|---|
| `background` | `0 0% 100%` #FFFFFF | `240 6% 6%` #0E0E10 | Fond de page |
| `foreground` | `240 6% 10%` #18181B | `0 0% 96%` #F5F5F5 | Texte (noir neutre) |
| `card` | `0 0% 100%` | `240 6% 8.5%` #141417 | Cartes |
| `primary` | `249 27% 10%` ≈ #14121F | `0 0% 96%` | Boutons principaux (s'inversent en sombre) |
| `primary-foreground` | `0 0% 98%` | `240 6% 10%` | Texte sur `primary` |
| `secondary` | `240 5% 95.5%` #F3F3F4 | `240 5% 14%` | Boutons gris (thème, « Ouvrir ») |
| `muted` | `240 5% 96%` #F4F4F5 | `240 5% 13%` | Fonds discrets, puces d'unité |
| `muted-foreground` | `240 4% 46%` #71717A | `240 5% 63%` | Texte secondaire |
| `accent` | `240 5% 94%` | `240 5% 16%` | Survol |
| `border` / `input` | `240 6% 90%` / `88%` | `240 5% 16%` / `20%` | Bordures, champs |
| `ring` | `240 5% 65%` | `240 5% 45%` | Anneau de focus |
| `destructive` | `0 72% 51%` #DC2828 | `0 72% 58%` | Erreur, STOP |
| `success` | `152 62% 34%` #218C5A | `152 55% 48%` | Succès, GO |
| `warning` | `32 95% 42%` #D17205 | `36 92% 56%` | Alerte, ÉVALUER |
| `sidebar` | `330 10% 96%` ≈ #F6F4F5 | `240 6% 7.5%` | Fond de la barre latérale (gris légèrement rosé) |
| `sidebar-foreground` | `240 4% 42%` | `240 5% 63%` | Texte de navigation |
| `sidebar-border` | `240 6% 91%` | `240 5% 14%` | Filets de la barre latérale |
| `sidebar-accent` | `0 0% 100%` | `240 5% 13%` | Élément actif (blanc surélevé) |
| `panel` | `249 27% 10%` ≈ #14121F | `249 14% 13%` | Surfaces sombres (panneaux, bandeau, en-têtes de tableau) |
| `panel-foreground` | `0 0% 98%` | idem | Texte sur surface sombre |
| `panel-muted` | `249 8% 66%` | `249 6% 64%` | Libellés sur surface sombre |
| `panel-border` | `249 15% 19%` | `249 10% 21%` | Filets entre métriques |
| `panel-highlight` | `155 33% 93%` ≈ #E7F3EE | hérité | **Pastille mise en avant : vert menthe pâle** |
| `panel-success` / `-warning` / `-destructive` | `152 60% 58%` / `38 95% 62%` / `0 85% 70%` | hérités | Sémantique lisible sur fond sombre |
| `chart-1` … `chart-5` | `249 27% 10%`, `240 5% 74%`, `152 62% 38%`, `240 5% 46%`, `32 95% 50%` | `0 0% 92%`, `240 5% 34%`, `152 55% 50%`, `240 5% 60%` | Barres positives, négatives, courbe, compléments |

À retenir : la **teinte bleutée est sur les aplats** (`primary`, `panel`, `chart-1`), jamais sur le texte. Le « noir » de la maquette d'origine mesure #14121F ; l'arrondi HSL donne #151320, écart sans conséquence.

## 5. Typographie

**Inter** (variable), auto-hébergée (`@fontsource-variable/inter`), pile de repli système, `font-feature-settings: "cv11", "ss01"`. Chiffres tabulaires sur toutes les valeurs numériques.

| Usage | Classes |
|---|---|
| Titre de page | `text-2xl sm:text-[28px] font-semibold tracking-tight` |
| Titre de section (h2) | `text-xl font-semibold tracking-tight` ; introduction d'un formulaire : `text-lg` |
| Titre de carte ou de section de formulaire | `text-sm font-semibold` |
| Corps | `text-sm` (14 px) |
| Libellé de champ | `text-[13px] text-muted-foreground` |
| Micro-texte, légendes | `text-xs` ; puces d'unité `text-[11px] font-medium` |
| Sur-titre de navigation | `text-[11px] font-medium uppercase tracking-wider` |
| Grande valeur (panneau) | `text-2xl sm:text-[28px] font-semibold tabular-nums` + unité `text-base font-medium` |
| KPI héros (bandeau) | `text-2xl font-semibold tabular-nums` |

## 6. Formes, bordures, ombres, espacements

- **Rayon** : `--radius: 0.625rem`. Cartes, dialogues, panneaux, tableaux `rounded-xl` ; boutons, champs, badges, puces `rounded-md` ; éléments de navigation `rounded-lg` ; pastilles `rounded-full` ; panneau de la page de connexion `rounded-2xl`.
- **Bordures** : 1 px `border`. Une carte = `border` + `shadow-xs`. Le panneau sombre n'a pas de bordure (`shadow-sm`).
- **Ombres** : `shadow-xs` sur cartes, champs et boutons de contour ; rien de plus. Pas d'ombre portée marquée.
- **Espacements** : page `px-4 sm:px-6 lg:px-10`, `py-8 lg:py-10` ; entre grandes sections `gap-10` ; grilles `gap-6` ; cartes empilées `gap-4` ; carte `py-6 px-6`, section de formulaire `p-5`, métrique du panneau `p-6`.
- **Focus** : anneau de 3 px (`focus-visible:ring-[3px] ring-ring/40`) sur tout élément interactif.

## 7. Iconographie

Bibliothèque **Lucide** (contour, trait fin). Tailles : `size-4` dans l'interface ; `size-9` pour la pastille bordée d'un en-tête de section ; `size-8 stroke-[1.5]` dans le bandeau KPI ; `size-14 stroke-[1.25]` pour l'illustration d'état vide. Pastilles rondes de 32 px (`bg-white/10`) dans le panneau sombre, **une seule** pastille mise en avant en `panel-highlight`.

Choisir l'icône par le **sens** dans l'application. Repères : `LayoutDashboard` (accueil), `FolderKanban` (projets, objets), `Coins`/`Wallet` (argent), `Gauge` (score, performance), `TrendingUp` (croissance), `Timer`/`Clock` (durée), `Percent` (taux), `Users` (équipe), `ChartColumn` (rapports), `Info` (note), `TriangleAlert` (avertissement), `CircleCheck` (terminé), `Plus` (créer), `FileDown` (exporter), `Moon`/`Sun` (thème), `Menu` (tiroir), `LogOut` (déconnexion).

## 8. Coque d'application

`AppShell` (`assets/components/layout/app-shell.tsx`), Server Component.

| Zone | Spécification |
|---|---|
| Barre latérale | `w-64`, `sticky h-svh`, fond `sidebar`, bordure droite `sidebar-border`, **visible à partir de `lg`** ; rangée du logo `h-16` (alignée sur la barre supérieure), navigation `px-3 py-6`, pied `h-14` (aligné sur le pied de page) |
| Élément de navigation | `px-3 py-2 text-sm rounded-lg`, icône `size-4` ; actif : fond `sidebar-accent` blanc + `ring-1 ring-sidebar-border` + `shadow-xs`, texte plein ; inactif : texte `sidebar-foreground` |
| Barre supérieure | `sticky top-0 z-40 h-16`, `bg-background/80 backdrop-blur-md`, bordure basse ; gauche : info courte avec icône (`HeaderInfo`) ; droite : action principale, bascule de thème, hamburger (sous `lg`) |
| Contenu | conteneur centré `max-w-6xl`, **le même** pour la barre supérieure, la page et le pied de page (bords alignés) |
| Pied de page | `border-t`, `text-xs text-muted-foreground`, copyright à gauche, mentions de réassurance cochées à droite |

## 9. Composants

| Rôle | Composant | Fichier |
|---|---|---|
| Action principale | `Button` (noir) ; secondaire `Button variant="secondary"` (gris, sans bordure) ; contour `variant="outline"` | `ui/button.tsx` |
| Carte | `Card` | `ui/card.tsx` |
| Champ | `Input` (h-10), `NumberField` (unité en puce), `SliderField` (valeur en puce) | `ui/input.tsx`, `fields.tsx` |
| Interrupteur de section | `Switch`, `ToggleSection` | `ui/switch.tsx`, `toggle-section.tsx` |
| Choix exclusif court | `ToggleGroup` (segments gris, actif blanc) | `ui/toggle-group.tsx` |
| Section de formulaire | `FormSection` (pastille d'icône + titre + description) | `form-section.tsx` |
| Bandeau KPI | `HighlightBar` | `metric-panel.tsx` |
| Panneau de métriques | `MetricPanel`, `MetricPanelItem`, `MetricPanelList` | `metric-panel.tsx` |
| Badge d'état | `StatusBadge` (`onPanel` sur fond sombre), `StatusPill` (barre supérieure) | `status-badge.tsx` |
| Note | `Callout` (variantes info et warning) | `callout.tsx` |
| État vide | `EmptyState` | `empty-state.tsx` |
| Liste principale | `DataList` + `Table` (en-tête sombre), cartes mobiles | `patterns/data-list.tsx`, `ui/table.tsx` |
| Progression d'assistant | `StepProgress` | `step-progress.tsx` |
| Dialogue de création | `CreateDialog` | `patterns/create-dialog.tsx` |
| Tiroir mobile | `Sheet` via `MobileNav` | `ui/sheet.tsx`, `layout/mobile-nav.tsx` |
| Graphique | `BarLineChart` | `patterns/bar-line-chart.tsx` |
| Logo, thème, titre de page | `Logo`, `ThemeToggle`, `PageHeader` | `layout/` |

Le détail de chaque composant (anatomie, pièges) est dans `composants.md`.

## 10. Compositions de pages

Toutes reposent sur `SplitLayout` : `grid grid-cols-1 lg:grid-cols-5`, contenu `col-span-3`, panneau `col-span-2`.

**Tableau de bord**

```tsx
<AppShell activeKey="dashboard" headerInfo={<HeaderInfo icon={Activity}>…</HeaderInfo>} headerActions={<CreateDialog … />} sidebarFooter={…}>
  <div className="flex flex-col gap-10">
    <SplitLayout
      main={<>
        <PageHeader title="Tableau de bord" subtitle="…" />
        {items.length ? <CarteDeTravail /> : <EmptyState icon={FolderKanban} action={<CreateDialog trigger={<Button variant="outline" size="lg">Créer</Button>} … />} hint="…" />}
      </>}
      aside={<>
        <HighlightBar icon={Coins} value="…" label="…" />
        <MetricPanel>
          <MetricPanelItem label="…" value="…" icon={Percent} />
          <MetricPanelItem label="…" value="…" icon={ArrowUpRight} solidIcon />
          <MetricPanelItem label="…" value="…" unit="/ 20" icon={Activity} />
        </MetricPanel>
      </>}
    />
    <section> <PageHeader title={<h2 className="text-xl font-semibold tracking-tight">…</h2>} subtitle="…" icon={FolderKanban} /> <DataList … /> </section>
    <Callout title="Important">…</Callout>
  </div>
</AppShell>
```

La carte de travail du tableau de bord : en-tête de trois compteurs (`grid-cols-3 divide-x`, fond `muted/40`), barre de répartition, bouton noir pleine largeur « Reprendre… », liste clé/valeur (`dl`).

**Formulaire avec aperçu en direct**

```tsx
<form onSubmit={…} className="flex flex-col gap-8" noValidate>
  <SplitLayout stickyAside
    main={<>
      <div className="mb-1"><h2 className="text-lg font-semibold tracking-tight">Titre</h2><p className="mt-1 text-sm text-muted-foreground">…</p></div>
      <ToggleSection …>…</ToggleSection>
      <FormSection icon={…} title="…" description="…" contentClassName="grid gap-4 sm:grid-cols-2">…</FormSection>
    </>}
    aside={<AperçuEnDirect />}   {/* HighlightBar + MetricPanel + note « recalculé à chaque saisie » */}
  />
  <FormActions … />
</form>
```

**Résultats / détail**

`SplitLayout stickyAside asideFirstOnMobile` (indicateurs d'abord sur mobile) ; en-tête avec l'action principale à droite (ex. « Exporter ») ; puis section graphique (`PageHeader`-like + `<Card className="px-3 py-5 sm:px-5"><BarLineChart … /></Card>`), `DataList` détaillée, `Callout`, et barre de navigation (`Précédent` / `Retour`).

**Assistant multi-étapes** : `PageIntro` (fil d'Ariane, titre éditable dans un `<h1>`, sous-titre « Étape 2 sur 6 · … », `StepProgress`) ; la barre latérale liste les étapes (numéro à droite, coche verte pour les étapes validées) dans une section « Projet en cours ».

**Liste** : `DataList` (tableau à partir de `md`, cartes dessous). Colonnes de montants alignées à droite ; dernière colonne = action grise « Ouvrir ».

**Connexion** : `LoginScreen` (deux colonnes, panneau sombre arrondi masqué sous `lg`).

**État vide** : `EmptyState`, à la place de la carte de travail.

## 11. Mode sombre

Classe `.dark` sur `<html>`, appliquée avant le premier rendu par un script inline (`design-tokens.md` §5) ; bascule mémorisée dans `localStorage`. Les mêmes composants servent : seuls les tokens changent. Points d'attention : le panneau reste **distinct** du fond (fond 6 %, carte 8,5 %, panneau 13 % de luminosité) ; `primary` s'inverse (bouton clair sur fond sombre) ; `panel-highlight` et les couleurs `panel-*` restent identiques ; `chart-1` devient clair.

## 12. Responsive

| Taille | Comportement |
|---|---|
| `< lg` (1024 px) | barre latérale remplacée par un tiroir (hamburger) ; barre supérieure = logo seul + actions ; grilles en une colonne |
| `< sm` (640 px) | le bouton d'action principal de la barre supérieure devient une icône seule (libellé conservé en `sr-only`) |
| `< md` (768 px) | tableaux remplacés par des cartes |
| Ordre sur mobile | le panneau d'indicateurs passe avant le détail sur les pages de résultats (`asideFirstOnMobile`) ; l'aperçu en direct d'un formulaire reste après les champs |
| Débordement | aucune page ne défile horizontalement : `grid-cols-1` explicite, `min-w-0` sur les enfants flex qui tronquent, tableaux qui défilent dans leur conteneur |
| Dialogues | `max-h-[calc(100svh-2rem)] overflow-y-auto` |

## 13. Accessibilité

Contrastes mesurés (WCAG, texte normal ≥ 4,5:1) : `muted-foreground` sur blanc ≈ 4,8:1 ; `sidebar-foreground` sur la barre latérale 5,1:1 ; `panel-muted` sur `panel` 7,2:1 (6,3:1 en sombre) ; `panel-success` 9,8:1, `panel-warning` 10,4:1, `panel-destructive` 6,5:1 sur `panel` ; icône sur `panel-highlight` 16:1. Le texte gris de maquettes de ce type est souvent sous le seuil : ce design l'a volontairement assombri.

Obligatoire : `label` associé à chaque champ, `aria-invalid` + message d'erreur relié (`aria-describedby`), `aria-label` sur les boutons-icônes et les curseurs, `aria-current` sur la navigation, focus visible, icônes décoratives en `aria-hidden`, état jamais porté par la couleur seule (badge = pastille + texte).

## 14. Langue, ton, formats

- Textes du kit **en français** (« Précédent », « Suivant », « Fermer », « Se déconnecter », « Enregistrement… »). Si l'application est dans une autre langue, traduire toutes les chaînes des composants copiés, y compris les `aria-label` et les textes `sr-only`.
- Casse de phrase (pas de capitales partout), boutons à l'infinitif (« Créer », « Exporter en PDF »), pas d'émoji, textes d'aide courts et concrets.
- Nombres et dates formatés avec `Intl` dans la locale de l'application (`fr-FR` : « 12 345 € », « 52,4 % », « 05 oct. 2026 »), chiffres tabulaires.

## 15. Adapter à l'application

Raisonner par **rôle**. Tableau de correspondance à produire pour chaque projet :

| Rôle dans le design | Question à se poser | Exemples d'équivalents |
|---|---|---|
| Action principale (bouton noir, haut à droite) | Quelle est l'action de création la plus fréquente ? | Nouveau projet, Nouvelle commande, Ajouter un client |
| Info contextuelle (haut à gauche) | Quel contexte rassure ou situe ? | Dernière activité, période, espace de travail |
| Bandeau KPI | Quel est LE chiffre qui compte ? | Chiffre d'affaires, solde, utilisateurs actifs |
| Panneau de métriques (3 à 4) | Quels indicateurs complètent ce chiffre ? | Taux, objectifs atteints, score, délai |
| Carte de travail | Quelle action guidée ou synthèse sur la page d'accueil ? | Reprendre le dernier élément, répartition par statut |
| Liste principale | Quels objets métier lister ? | Projets, commandes, contacts |
| Note « Important » | Quelle règle ou méthode faut-il expliciter ? | Méthodologie, seuils, limites |
| Réassurance (pied de page) | Quelles propriétés **vraies** du produit ? | Hébergement, chiffrement, conformité, sauvegardes |
| Navigation | Quelles sections et étapes ? | Sections de l'app ; étapes d'un assistant |

**Propre à ExponentValue : ne pas reprendre.** Nom et monogramme, « Calculateur ROI », score ARIA et recommandations GO / ÉVALUER / STOP, mentions « Formules traçables » et « Données hébergées en UE » (vraies pour ce produit seulement), texte de la page de connexion, préréglages sectoriels, formats en euros. Utiliser la marque, le vocabulaire et les affirmations vérifiables du projet cible ; omettre toute mention de réassurance qu'on ne peut pas justifier.

**Couleur de marque** : le design est monochrome. Si le projet a une couleur de marque, la réserver au logo et, si utile, à la courbe des graphiques (`--chart-3`) ; ne pas remplacer `primary` ni `panel` sans accord explicite de l'utilisateur.

## 16. Points laissés ouverts

Le projet d'origine a été comparé à sa maquette ; ces écarts restent à trancher et **ne font pas partie** du design par défaut tant que l'utilisateur ne les décide pas : colonnes 50/50 au lieu de 3/5–2/5, suppression des ombres `shadow-xs`, valeurs du panneau en monochrome strict (le défaut colore ROI et VAN en vert ou rouge), échelle plus grande (texte 16 px, boutons de 64 px) contre l'échelle compacte actuelle, style de l'élément de navigation actif. Ne pas les modifier de sa propre initiative.

## 17. Checklist de conformité

- [ ] Tokens du §4 présents, clair **et** sombre ; aucune couleur codée en dur dans les pages
- [ ] Inter auto-hébergée ; chiffres tabulaires ; échelle du §5
- [ ] Coque conforme (§8) : barre latérale, barre supérieure, contenu `max-w-6xl`, pied de page, tiroir mobile
- [ ] Chaque page a son panneau d'indicateurs sombre (ou une raison de ne pas en avoir)
- [ ] Une seule pastille `panel-highlight` par panneau
- [ ] Listes : tableau à en-tête sombre sur desktop, cartes sur mobile
- [ ] Aucun débordement horizontal à 375 px (`scripts/check-overflow.js`)
- [ ] Mode sombre sans flash au chargement, sans avertissement d'hydratation
- [ ] Contrastes et accessibilité du §13
- [ ] Textes traduits dans la langue de l'application ; aucune affirmation ExponentValue reprise
