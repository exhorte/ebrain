---
type: system
title: Structure et résumé du dossier 10_JOURNAL
status: draft
created: 2026-12-12
updated: 2026-12-12
origin: ai
agent: gemini
verified: false
tags:
  - topic/ai
---

# 🗂️ Structure de `10_JOURNAL`

> Dossier « vie personnelle » du vault Personal OS : identité, objectifs, planification (système Personal Management sous Obsidian) et carnet personnel.

## 1. Schéma de l'arborescence

```text
10_JOURNAL/
├── 11_IDENTITY/
│   ├── About-Me.md
│   ├── Principles.md
│   ├── Roles.md
│   ├── Values.md
│   ├── Vision.md
│   └── Visualization/
│       ├── Remember/   (5 images : .webp, .jpg)
│       ├── See-It/     (4 images : .avif, .jpg, .png)
│       └── Think/      (5 images : .jpg)
├── 12_GOALS/
│   ├── 1-Year.md
│   ├── 3-Year.md
│   ├── 5-Year.md
│   ├── Current-Cycle.md
│   ├── Life-Vision.md
│   └── Vivre-ou-Etudier-a-l-Etranger.md
├── 01_PLANNING/
│   ├── DASHBOARD.md
│   ├── README.md
│   ├── SYSTEM_GUIDELINES.md
│   ├── 00_SYSTEM/
│   │   ├── HANDOFF.md
│   │   ├── CONFIG/        (NAMING_CONVENTIONS, PLANNING_RULES, SYSTEM_CONFIG)
│   │   ├── REFERENCES/    (EISENHOWER_MATRIX, FINANCIAL_CATEGORIES, REVIEW_FRAMEWORK,
│   │   │                   ROUTINE_LIBRARY, TASK_CATEGORIES)
│   │   ├── SCRIPTS/
│   │   │   ├── cli/pm.js
│   │   │   ├── core/pm_core.js
│   │   │   ├── tests/pm.test.js
│   │   │   └── views/pm_view.js
│   │   ├── SESSIONS/      (2 notes de session du 2026-12-06 et 2026-12-09)
│   │   └── TEMPLATES/
│   │       ├── DAY_TEMPLATE.md
│   │       ├── WEEK_*  (TEMPLATE, DASHBOARD, EISENHOWER, FINANCIAL_REVIEW, REVIEW)
│   │       ├── MONTH_* (idem)
│   │       ├── YEAR_*  (idem)
│   │       └── COMMANDS/  (PM_TODAY, PM_NEW_DAY, PM_NEW_WEEK, PM_NEW_MONTH, PM_NEW_YEAR)
│   ├── 01_PLANNING/
│   │   └── 2026/
│   │       ├── YEAR_PLAN / YEAR_DASHBOARD / YEAR_EISENHOWER / YEAR_REVIEW / YEAR_FINANCIAL_REVIEW .md
│   │       └── 12_DECEMBER/
│   │           ├── MONTH_PLAN / MONTH_DASHBOARD / MONTH_EISENHOWER / MONTH_REVIEW / MONTH_FINANCIAL_REVIEW .md
│   │           ├── WEEK_2026-12-06_TO_2026-12-12/
│   │           │   ├── 7 pages quotidiennes (2026-12-06_SUNDAY … 2026-12-12_SATURDAY)
│   │           │   └── WEEK_PLAN / WEEK_DASHBOARD / WEEK_EISENHOWER / WEEK_REVIEW / WEEK_FINANCIAL_REVIEW .md
│   │           └── WEEK_2026-12-13_TO_2026-12-19/
│   │               ├── 7 pages quotidiennes (2026-12-13_SUNDAY … 2026-12-19_SATURDAY)
│   │               └── WEEK_PLAN / WEEK_DASHBOARD / WEEK_EISENHOWER / WEEK_REVIEW .md
│   ├── 02_KNOWLEDGE/
│   │   ├── INBOX.md
│   │   ├── IDEAS/        (vide)
│   │   ├── QUOTES/       (vide)
│   │   └── REFLECTIONS/  (vide)
│   └── 03_ARCHIVE/
│       ├── COMPLETED_YEARS/  (vide)
│       └── OLD_SYSTEMS/      (vide)
└── 14_PERSONAL/
    ├── Decisions/    (vide)
    ├── Ideas/        (vide)
    ├── Journal/      (vide)
    └── Reflections/  (vide)
```

## 2. Résumé des dossiers et fichiers

### 11_IDENTITY — Qui je suis
Notes de type `identity` (modèles à remplir, créées le 2026-09-26) :

| Fichier | Contenu |
|---|---|
| `About-Me.md` | Version longue et personnelle de la fiche `ME`. |
| `Principles.md` | Règles de décision personnelles, nées d'expériences. |
| `Roles.md` | Rôles de vie, chacun vu comme une « Area » (responsabilité sans date de fin). |
| `Values.md` | 3 à 5 valeurs maximum servant à choisir. |
| `Vision.md` | Vision personnelle à 10 ans. |
| `Visualization/` | Banque d'images de motivation : *Remember* (symbole tatouage, carnet « every second counts », Sten Dux, Takashi Kotegawa, The Bear), *See-It* (4 visuels view1–4), *Think* (6 images dont « Don't Give Up », Hercule/Achélous, « Proceso de diseño »). |

### 12_GOALS — Où je vais
Notes de type `goal` (statut actif, progression 0 %) par horizon :
- `1-Year.md` (cible 2027-09-30), `3-Year.md` (2029-09-30), `5-Year.md` (2031-09-30)
- `Current-Cycle.md` : cycle en cours, cible 2026-12-31
- `Life-Vision.md` : vision de vie à long terme
- `Vivre-ou-Etudier-a-l-Etranger.md` : objectif spécifique (vivre/étudier à l'étranger), créé le 2026-10-27 par IA.

### 01_PLANNING — Système « Personal Management »
Système de planification Obsidian (Dataview + Templater) créé le 2026-12-06 par Claude Code, organisé en cascade Année → Mois → Semaine (dimanche→samedi) → Jour, avec matrice d'Eisenhower et revues.
- **Racine** : `DASHBOARD.md` (page d'accueil calculée automatiquement), `README.md` (présentation du système), `SYSTEM_GUIDELINES.md` (règles d'usage).
- **00_SYSTEM** : le moteur.
  - `HANDOFF.md` : état et passation du projet.
  - `CONFIG/` : conventions de nommage, règles de planification, configuration.
  - `REFERENCES/` : matrice d'Eisenhower, catégories financières, cadre de revue, bibliothèque de routines, catégories de tâches.
  - `SCRIPTS/` : code JavaScript — `pm_core.js` (génération des pages, ~44 Ko), `pm.js` (CLI), `pm_view.js` (widgets Dataview), `pm.test.js` (tests).
  - `SESSIONS/` : journaux de sessions IA (construction du système ; simplification de la page quotidienne).
  - `TEMPLATES/` : modèles pour jour/semaine/mois/année (plan, dashboard, Eisenhower, revue, revue financière) et `COMMANDS/` (scripts Templater `PM_TODAY`, `PM_NEW_DAY/WEEK/MONTH/YEAR`, idempotents).
- **01_PLANNING/2026** : planification réelle. Année 2026 (plan, dashboard, Eisenhower, revue ; `YEAR_FINANCIAL_REVIEW` retiré le 2026-12-09 car le suivi financier a été supprimé) → décembre (5 fichiers de mois) → deux semaines (06–12 et 13–19 décembre) avec 7 pages quotidiennes chacune + plan, dashboard, Eisenhower, revue.
- **02_KNOWLEDGE** : `INBOX.md` (boîte de capture) ; sous-dossiers `IDEAS`, `QUOTES`, `REFLECTIONS` vides.
- **03_ARCHIVE** : `COMPLETED_YEARS` et `OLD_SYSTEMS` vides (futur archivage).

### 14_PERSONAL — Carnet personnel
Quatre dossiers vides prêts à l'emploi : `Decisions`, `Ideas`, `Journal`, `Reflections`.

## 3. Observations
- Les notes d'identité et d'objectifs sont encore des gabarits (progression 0 %).
- Les liens internes de `01_PLANNING` pointent vers `10_JOURNAL/01_PLANNING/...`, donc ce chemin doit rester stable.
- Dossiers vides : `02_KNOWLEDGE/*`, `03_ARCHIVE/*`, `14_PERSONAL/*`.
- Le résumé des contenus repose sur l'en-tête YAML et les premières lignes de chaque fichier ; les pages quotidiennes/hebdomadaires n'ont pas été lues en détail.
