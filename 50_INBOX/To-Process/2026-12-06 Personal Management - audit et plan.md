---
type: report
title: Personal Management — audit de l'environnement et plan d'implémentation
status: validated
origin: ai
agent: claude-code
verified: false
created: 2026-12-06
related: "[[10_JOURNAL/01_PLANNING]]"
tags:
  - planning/system
---

# Personal Management — Phase 1 (audit) et Phase 2 (plan)

> Mission : construire le système Personal Management dans `10_LIFE/01_PLANNING/`.
> Ce document attend la validation d'Exhorte avant la construction (phases 3 à 8).

## 1. Rapport d'audit (Phase 1)

### 1.1 Répertoire cible `10_LIFE/01_PLANNING/`

- **Vide sur le disque.** Git (HEAD) contient encore 7 notes de l'ancien système, supprimées dans l'arbre de travail et **non commitées** :
  `3-Month/2026-Q3.md`, `3-Month/2026-Q4.md`, `3-Week/2026-W37-W39.md`, `6-Month/2026-H2.md`, `Daily/2026-09-26.md`, `Monthly/2026-09.md`, `Weekly/2026-W39.md`.
- Ancien modèle : `6 mois → 3 mois → mois → 3 semaines → semaine → jour`, `type: plan` / `type: daily`, semaines ISO lundi-dimanche. **Incompatible** avec le nouveau cahier des charges (pas de trimestre, semaines dimanche-samedi).
- Ces notes sont récupérables par `git show HEAD:<chemin>`.

### 1.2 Templates du vault

- `90_TEMPLATES/` **n'existe plus sur le disque** (31 templates supprimés, non commités, dont `Daily.md`, `Weekly.md`, `Monthly.md`, `Session.md`, `Transaction.md`). Hors périmètre de cette mission, mais `AGENTS.md` et `CLAUDE.md` y renvoient (template de session).
- Plus largement : 187 suppressions non commitées dans le vault (20_PROJECTS, 30_BUSINESS, 60_RESOURCES…). Je n'y touche pas.

### 1.3 Configuration Obsidian (`.obsidian/`)

- Configuration remise à zéro le 2026-12-06 vers 03:00 : `app.json` = `{}`, `daily-notes.json`, `templates.json`, `bookmarks.json`, `types.json` supprimés.
- **Plugins communautaires : aucun.** Pas de dossier `.obsidian/plugins/`, pas de `community-plugins.json`. **Templater, Dataview et Tasks sont absents.**
- Plugins natifs actifs : Properties, Templates, Daily Notes, Backlinks, Outgoing links, **Bases**, Canvas, Bookmarks, Command palette, Sync…
- Outils disponibles sur la machine : **Node.js** et **Python 3.14** (utiles pour un moteur de génération et de tests hors Obsidian).

### 1.4 Systèmes de planification et routines existants

- `01_DASHBOARD/📅 Planning.md` + `BASES/Planning.base` : cockpit de l'ancien système (`type: plan`, `horizon`). Il ne verra pas le nouveau système (autres `type`).
- `01_DASHBOARD/💰 Finance.md` + `BASES/Finance.base` : modèle « une note par transaction » (`type: transaction`). Le nouveau cahier des charges impose l'inverse : les transactions vivent dans des tableaux de la page quotidienne.
- `10_LIFE/12_GOALS/` : objectifs 1 an / 3 ans / 5 ans (cycle octobre → septembre). Réutilisables comme contexte supérieur du `YEAR_PLAN`, sans les dupliquer.
- `10_LIFE/16_ROUTINES/` : routines du matin, du soir, revues hebdo et mensuelle (génériques, « à compléter »). La nouvelle `ROUTINE_LIBRARY` les remplace pour la planification ; je les lie sans les modifier.

### 1.5 Trading Workspace — emplacement identifié

Emplacement réel : **`50_TRADING/`** + cockpit **`01_DASHBOARD/📈 Trading.md`** (+ projet code `20_PROJECTS/ACTIVE/TRADING_OS`).

| Besoin | Note existante |
|---|---|
| Cockpit trading | `[[📈 Trading]]` |
| Marchés suivis | `50_TRADING/51_MARKETS/{XAUUSD,BTCUSD,EURUSD,GBPUSD,GBPJPY}/<PAIR>.md` |
| Stratégies | `50_TRADING/53_STRATEGIES/STRATEGIES.md` |
| Risque | `50_TRADING/56_RISK/Risk-Management.md` |
| Journal des trades | `50_TRADING/54_JOURNAL/Trades/` |
| Analyses détaillées | `50_TRADING/52_ANALYSIS/{SMC,ICT,Technical,Fundamental,Correlations}/` (dossiers **vides**) |
| Journal quotidien / hebdo | `50_TRADING/54_JOURNAL/{Daily,Weekly}/` (dossiers **vides**) |

Il n'existe **aucune convention de nom** pour une analyse quotidienne ou une revue hebdomadaire de marché. Je ne l'invente pas : `SYSTEM_CONFIG.md` portera les chemins des dossiers (vérifiés) et un champ « modèle de nom de note d'analyse » à compléter. Les pages de planification afficheront le lien vers le dossier et un champ `market_analysis_link` à remplir.

### 1.6 Conventions du vault à respecter

- Provenance sur le contenu généré : `origin: ai`, `agent`, `verified: false` (Règle 08).
- Ne jamais supprimer → archiver (Règle 10). Le cahier des charges prévoit `01_PLANNING/03_ARCHIVE/OLD_SYSTEMS/`.
- Dates ISO, ancres en MAJUSCULES — cohérent avec le cahier des charges.

## 2. Validation de l'architecture (Phase 2)

### 2.1 Écarts et incompatibilités

| # | Constat | Décision proposée |
|---|---|---|
| E1 | Templater et Dataview absents | Exhorte les installe depuis Obsidian (Community plugins). Je ne télécharge ni n'installe de code tiers moi-même. Je prépare leur configuration. |
| E2 | Le plugin natif Daily Notes ne sait pas écrire dans un dossier de semaine `WEEK_<dim>_TO_<sam>` (format moment.js insuffisant) | La création des pages passe par Templater (dans Obsidian) ou par la CLI Node (hors Obsidian). Daily Notes natif n'est pas utilisé pour ce système. |
| E3 | Bases ne lit que les propriétés YAML, pas les lignes d'un tableau Markdown | Bases pour les listes de périodes ; **DataviewJS** pour la consolidation financière (lecture des tableaux des pages quotidiennes). |
| E4 | Ancien système de planification incompatible (trimestres, ISO) | Restauration depuis git des 7 notes dans `03_ARCHIVE/OLD_SYSTEMS/2026-09_PERSONAL_OS_V1/` — **à valider**. |
| E5 | `📅 Planning.md`, `💰 Finance.md`, `Planning.base` (hors périmètre) pointent vers l'ancien modèle | Je ne les modifie pas. Proposition de mise à jour déposée dans `70_INBOX`. |
| E6 | `90_TEMPLATES/` supprimé (template de session absent) | Hors périmètre ; signalé. La note de session sera écrite avec les mêmes propriétés que l'ancien template. |

### 2.2 Décisions techniques (mineures, prises et documentées)

1. **Un seul moteur de dates en JavaScript** : `00_SYSTEM/SCRIPTS/pm_core.js` (calcul du dimanche, du samedi, des 7 jours, des noms de dossiers, des routines du jour, parsing financier). Il est utilisé :
   - par Templater (scripts utilisateur) pour générer depuis Obsidian ;
   - par une CLI Node `pm.js` (`new-year`, `new-month`, `new-week`, `today`, `check`, `finance`) pour générer, vérifier et tester hors Obsidian ;
   - par les vues DataviewJS (`dv.view`) pour les dashboards.
   Une seule logique, testable par Node, sans dépendance npm.
2. **Idempotence** : toute génération vérifie l'existence du fichier/dossier ; un fichier existant n'est jamais réécrit (rapport « skipped »).
3. **Routines** : définies une fois dans `ROUTINE_LIBRARY.md` (tableau + bloc YAML lisible par la machine) ; la page quotidienne générée ne contient que les routines du jour.
4. **Finances** : tableaux `Income` / `Expenses` de la page quotidienne = source unique. Parsing strict : montant positif, chiffres (séparateurs d'espaces tolérés), catégorie de la liste officielle. Une ligne invalide est signalée et **aucun total n'est affiché** pour la période concernée tant qu'elle n'est pas corrigée. Emprunt reçu : jamais dans `Income` (consigné dans une ligne « Non-income inflows », non comptée). Remboursement : catégorie `Debt`.
5. **Rattachement aux périodes par date réelle** : chaque page quotidienne porte `date`. Les revues mensuelles/annuelles filtrent par `date`, jamais par dossier. Les dashboards mensuels listent les semaines dont `week_start` est dans le mois.
6. **Objectifs** : identifiants stables `OBJ-YYYY-NNN` (année), `OBJ-YYYY-MM-NN` (mois), `OBJ-YYYY-MM-DD-WNN` (semaine, clé = dimanche). La CLI `check` signale plus de 3 objectifs.
7. **Pas de plugin Tasks** : les cases à cocher natives + Dataview suffisent.

### 2.3 Périodes générées au départ

Aujourd'hui = dimanche 2026-12-06. Génération contrôlée :
- `2026/` (5 fichiers de l'année) ;
- `2026/12_DECEMBER/` (5 fichiers du mois) ;
- `WEEK_2026-12-06_TO_2026-12-12/` (5 fichiers + 7 pages quotidiennes).
Le reste (2027, janvier…) à la demande via la CLI ou Templater.

### 2.4 Plan d'implémentation

| Phase | Contenu | Vérification |
|---|---|---|
| 3 Foundation | Arborescence, README, DASHBOARD (squelette), SYSTEM_GUIDELINES, CONFIG (3), REFERENCES (5), 02_KNOWLEDGE, 03_ARCHIVE | liens internes résolus |
| 4 Templates | 18 templates (Year/Month/Week/Day, Eisenhower ×3, Dashboard ×3, Review ×3, Financial Review ×3) | propriétés conformes, limite 3 objectifs |
| 5 Automation | `pm_core.js`, `pm.js` (CLI), scripts Templater, génération idempotente | tests Node |
| 6 Dashboards | Dashboard général + périodes en DataviewJS, vues `dv.view` | rendu après installation de Dataview (par Exhorte) |
| 7 Testing | 13 tests du cahier des charges dans un vault temporaire hors du vault réel (scratchpad), données fictives supprimées ensuite | rapport de tests |
| 8 Final | Rapport final, HANDOFF, note de session | — |

### 2.5 Actions manuelles requises (Exhorte)

1. Obsidian → Settings → Community plugins → désactiver le mode restreint → installer et activer **Templater** et **Dataview**.
2. Dataview → activer **Enable JavaScript Queries** (DataviewJS).
3. Templater → *Template folder* = `10_LIFE/01_PLANNING/00_SYSTEM/TEMPLATES`, *User script folder* = `10_LIFE/01_PLANNING/00_SYSTEM/SCRIPTS`.
