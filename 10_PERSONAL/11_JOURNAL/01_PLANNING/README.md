---
type: readme
title: Personal Management — README
status: active
origin: ai
agent: claude-code
verified: false
created: 2026-12-06
updated: 2026-12-06
tags:
  - planning/system
---

# PERSONAL MANAGEMENT

> Système de gestion de vie : planifier, suivre et évaluer la vie personnelle et professionnelle
> selon **Year › Month › Week › Day**, dans le vault Obsidian, lisible par les agents IA.

Accueil : [[10_PERSONAL/11_JOURNAL/01_PLANNING/DASHBOARD|🧭 Dashboard]] · Règles : [[10_PERSONAL/11_JOURNAL/01_PLANNING/SYSTEM_GUIDELINES|System Guidelines]]

## Vision

- Une seule hiérarchie : **YEAR → MONTH → WEEK → DAY** (pas de trimestre).
- **3 objectifs principaux maximum** à chaque niveau, avec identifiants stables.
- **La page quotidienne est le centre opérationnel** : Main Objectives, Morning Routine, Daily Tasks, Night Routine, Notes & Reflections (simplifiée le 2026-12-09 ; plus de suivi financier ni d'analyse de marché).
- **Source unique** : chaque information est saisie une fois ; revues et dashboards la calculent.
- Semaines **dimanche → samedi**, devise **XOF**.

## Architecture

```text
01_PLANNING/
├── README.md                  ← ce fichier
├── DASHBOARD.md               ← page d'accueil (dynamique)
├── SYSTEM_GUIDELINES.md       ← règles de référence (humains + agents)
├── 00_SYSTEM/
│   ├── CONFIG/                SYSTEM_CONFIG (paramètres JSON) · NAMING_CONVENTIONS · PLANNING_RULES
│   ├── REFERENCES/            EISENHOWER_MATRIX · TASK_CATEGORIES · ROUTINE_LIBRARY · FINANCIAL_CATEGORIES · REVIEW_FRAMEWORK
│   ├── HANDOFF.md · SESSIONS/ point de reprise et journal des sessions d'agents
│   ├── TEMPLATES/             13 templates de période actifs + COMMANDS/ (commandes Templater)
│   └── SCRIPTS/
│       ├── core/pm_core.js    moteur unique (dates, génération, finances, analyses, contrôles)
│       ├── views/pm_view.js   vue DataviewJS (tous les widgets des dashboards)
│       ├── cli/pm.js          CLI Node (génération, check, finance)
│       └── tests/pm.test.js   tests automatisés (vault temporaire)
├── YYYY/                      YEAR_* (4 fichiers)
│   └── MM_MONTHNAME/          MONTH_* (4 fichiers)
│       └── WEEK_<dim>_TO_<sam>/   WEEK_* (4 fichiers) + 7 pages YYYY-MM-DD_DAYNAME.md
└── 01_ARCHIVE/                COMPLETED_YEARS/ · OLD_SYSTEMS/
```

## Installation (actions manuelles — une seule fois)

Aucun plugin communautaire n'était installé dans le vault au 2026-12-06. Dans Obsidian :

1. **Settings → Community plugins** → *Turn on community plugins* (désactiver le mode restreint).
2. *Browse* → installer et activer **Dataview** ; dans ses réglages, activer **Enable JavaScript Queries**.
3. *Browse* → installer et activer **Templater** ; réglages :
   - *Template folder location* : `10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/TEMPLATES/COMMANDS`
   - *Script files folder location* : `10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/SCRIPTS/core`
   - (facultatif) *Startup templates* : `PM_TODAY` → la semaine en cours est créée à l'ouverture d'Obsidian.
4. Ouvrir [[10_PERSONAL/11_JOURNAL/01_PLANNING/DASHBOARD|DASHBOARD]] : les tableaux doivent s'afficher.

Sans ces plugins : les pages restent lisibles et éditables, la CLI Node fonctionne, mais les blocs `dataviewjs` ne s'affichent pas.

## Démarrer

| Quand | Quoi |
|---|---|
| Une fois | remplir `YEAR_PLAN` (vision, 3 objectifs `OBJ-YYYY-00n`), puis le `MONTH_PLAN` du mois |
| Chaque dimanche | générer la semaine (`PM_NEW_WEEK` ou `PM_TODAY`), remplir `WEEK_PLAN` (3 objectifs, Market Review & Preparation) |
| Chaque matin | ouvrir la page du jour : 3 objectifs, Morning Routine, Daily Tasks |
| Chaque soir | Night Routine : cocher, Day Review, Next Day Plan, notes |
| Fin de semaine / mois / année | revues correspondantes (voir [[\|]]) |

## Automatisations

### Dans Obsidian (Templater)

Commande *Templater: Open insert template modal* (depuis n'importe quelle note ouverte, par exemple le Dashboard) puis choisir une commande. Elles n'insèrent aucun texte dans la note active.

| Commande | Effet |
|---|---|
| `PM_TODAY` | crée la semaine en cours si besoin (4 fichiers + 7 jours, mois et année parents) et ouvre la page du jour |
| `PM_NEW_DAY` | demande une date, crée sa semaine si besoin, ouvre la page |
| `PM_NEW_WEEK` | demande une date, crée la semaine dimanche → samedi qui la contient |
| `PM_NEW_MONTH` | demande `YYYY-MM`, crée le mois (4 fichiers) |
| `PM_NEW_YEAR` | demande `YYYY`, crée l'année (4 fichiers) |

Astuce : *Settings → Templater → Template hotkeys* pour associer un raccourci à `PM_TODAY`.

### En ligne de commande (Node, sans dépendance)

Depuis la racine du vault :

```powershell
node 10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/SCRIPTS/cli/pm.js today
node 10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/SCRIPTS/cli/pm.js new-week 2027-01-06 --dry-run
node 10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/SCRIPTS/cli/pm.js check
node --test 10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/SCRIPTS/tests/
```

Commandes : `today`, `new-year`, `new-month`, `new-week`, `new-day`, `check`, `routines <date>`, `week-of <date>`. Option `--dry-run` : affiche sans écrire.

### Garanties

- **Idempotence** : un fichier existant n'est **jamais** modifié ni remplacé ; relancer une commande ne crée aucun doublon.
- **Dates** : dimanche/samedi, 7 dates, transitions de mois et d'année calculées par le moteur (testées).
- **Routines** : seules les routines prévues ce jour-là sont insérées (définies dans [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/REFERENCES/ROUTINE_LIBRARY|Routine Library]]).
- **Contrôle** : `check` (CLI) ou *System Health* (Dashboard) détecte pages manquantes, liens cassés, dates incohérentes, semaines mal construites, propriétés manquantes, transactions mal formatées, plus de 3 objectifs, routines le mauvais jour.

## Fichiers principaux

| Fichier | Rôle |
|---|---|
| [[10_PERSONAL/11_JOURNAL/01_PLANNING/DASHBOARD\|DASHBOARD]] | vue globale du moment |
| [[10_PERSONAL/11_JOURNAL/01_PLANNING/SYSTEM_GUIDELINES\|SYSTEM_GUIDELINES]] | règles d'architecture et d'usage |
| [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/CONFIG/SYSTEM_CONFIG\|SYSTEM_CONFIG]] | tous les paramètres |
| [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/CONFIG/NAMING_CONVENTIONS\|NAMING_CONVENTIONS]] | noms, identifiants, propriétés |
| [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/CONFIG/PLANNING_RULES\|PLANNING_RULES]] | règles de planification |
| [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/REFERENCES/ROUTINE_LIBRARY\|ROUTINE_LIBRARY]] | définition des routines |
| [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/REFERENCES/FINANCIAL_CATEGORIES\|FINANCIAL_CATEGORIES]] | catégories et règles financières |
| [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/REFERENCES/EISENHOWER_MATRIX\|EISENHOWER_MATRIX]] | règles des matrices |
| [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/REFERENCES/TASK_CATEGORIES\|TASK_CATEGORIES]] | groupes et format des tâches |
| [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/REFERENCES/REVIEW_FRAMEWORK\|REVIEW_FRAMEWORK]] | méthode des revues |
| `10_PERSONAL/11_JOURNAL/04_RESOURCES/NOTES/` | capture rapide (hors 01_PLANNING) |

## Décisions techniques

| # | Décision | Raison |
|---|---|---|
| D1 | Un moteur JavaScript unique (`pm_core.js`) partagé par Templater, la CLI et DataviewJS | une seule logique de dates et de calcul, testable hors d'Obsidian |
| D2 | Paramètres, routines et catégories en blocs JSON dans des notes Markdown | lisibles par l'humain et la machine, sans dépendance |
| D3 | Templates à variables `{{…}}` rendus par le moteur (pas de syntaxe Templater dans les templates) | même rendu depuis Obsidian et depuis la CLI |
| D4 | Plugin natif *Daily Notes* non utilisé | il ne sait pas ranger une page dans un dossier `WEEK_<dim>_TO_<sam>` |
| D5 | Bases non utilisé pour les finances | Bases lit les propriétés, pas les lignes d'un tableau ; DataviewJS lit les tableaux |
| D6 | Plugin *Tasks* non utilisé | cases à cocher natives + champs `[due:: ]` suffisent |
| D7 | Liens toujours en chemin complet | les fichiers de période portent le même nom dans chaque dossier |
| D8 | Pas de propriété de provenance (`origin: ai`) dans les pages de période générées | ce sont les notes d'Exhorte ; la provenance figure sur la documentation écrite par l'IA |
| D9 | Le dashboard général Obsidian `01_DASHBOARD/📅 Planning.md` (ancien système) n'est pas modifié | hors du périmètre `01_PLANNING` ; proposition déposée dans `70_INBOX` |
