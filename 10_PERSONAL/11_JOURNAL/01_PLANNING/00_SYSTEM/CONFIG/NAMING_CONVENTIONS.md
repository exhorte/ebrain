---
type: system-config
title: Personal Management — Naming Conventions
status: active
origin: ai
agent: claude-code
verified: false
created: 2026-12-06
updated: 2026-12-06
tags:
  - planning/system
---

# NAMING CONVENTIONS

↑ [[10_PERSONAL/11_JOURNAL/01_PLANNING/SYSTEM_GUIDELINES|System Guidelines]] · [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/CONFIG/SYSTEM_CONFIG|System Config]]

> [!info] Rôle
> Règles de nommage du système. Le moteur (`pm_core.js`) les applique ; la commande `check` signale tout écart.

## Langue

| Élément | Langue |
|---|---|
| Dossiers, fichiers, propriétés YAML, identifiants, titres de sections | anglais |
| Documentation, consignes, notes personnelles | français |

## Périodes

| Niveau | Modèle | Exemple |
|---|---|---|
| Year | `YYYY/` | `2027/` |
| Month | `MM_MONTHNAME/` (majuscules) | `01_JANUARY/`, `12_DECEMBER/` |
| Week | `WEEK_<début>_TO_<fin>/` | `WEEK_2027-01-03_TO_2027-01-09/` |
| Day | `YYYY-MM-DD_DAYNAME.md` | `2027-01-03_SUNDAY.md` |

Chemin complet d'une page quotidienne :
`10_PERSONAL/11_JOURNAL/01_PLANNING/2027/01_JANUARY/WEEK_2027-01-03_TO_2027-01-09/2027-01-03_SUNDAY.md`

### Transitions de mois et d'année

Aucune semaine ne traverse deux mois : chaque dossier de semaine est **strictement borné** au 1er et au dernier jour de son mois (règle R3).

```text
2026/12_DECEMBER/WEEK_2026-12-27_TO_2026-12-31/   ← 5 jours (dim. 27 → jeu. 31)
2027/01_JANUARY/WEEK_2027-01-01_TO_2027-01-02/    ← 2 jours (ven. 1er → sam. 2)
```

Les fichiers `WEEK_*` ne listent que les jours effectivement présents dans leur dossier.
Les numéros de semaine ISO ne sont **pas** utilisés (ISO = lundi-dimanche).

## Fichiers de période

| Niveau | Fichiers (même nom dans chaque dossier) |
|---|---|
| Year | `YEAR_DASHBOARD.md` · `YEAR_PLAN.md` · `YEAR_EISENHOWER.md` · `YEAR_REVIEW.md` · `YEAR_FINANCIAL_REVIEW.md` |
| Month | `MONTH_DASHBOARD.md` · `MONTH_PLAN.md` · `MONTH_EISENHOWER.md` · `MONTH_REVIEW.md` · `MONTH_FINANCIAL_REVIEW.md` |
| Week | `WEEK_DASHBOARD.md` · `WEEK_PLAN.md` · `WEEK_EISENHOWER.md` · `WEEK_REVIEW.md` · `WEEK_FINANCIAL_REVIEW.md` |

Comme ces noms se répètent, **tous les liens utilisent le chemin complet** depuis la racine du vault :
`[[10_PERSONAL/11_JOURNAL/01_PLANNING/2027/01_JANUARY/MONTH_PLAN|January 2027]]`. Ne jamais écrire `[[MONTH_PLAN]]`.

## Propriété `type`

| Niveau | Plan | Eisenhower | Review | Financial Review | Dashboard |
|---|---|---|---|---|---|
| Year | `yearly-plan` | `yearly-eisenhower` | `yearly-review` | `yearly-financial-review` | `yearly-dashboard` |
| Month | `monthly-plan` | `monthly-eisenhower` | `monthly-review` | `monthly-financial-review` | `monthly-dashboard` |
| Week | `weekly-plan` | `weekly-eisenhower` | `weekly-review` | `weekly-financial-review` | `weekly-dashboard` |
| Day | `daily-plan` | — | — | — | — |

## Identifiants stables

| Élément | Modèle | Exemple |
|---|---|---|
| Objectif annuel | `OBJ-YYYY-NNN` | `OBJ-2027-001` |
| Objectif mensuel | `OBJ-YYYY-MM-Mn` | `OBJ-2027-01-M2` |
| Objectif hebdomadaire | `OBJ-<week_start>-Wn` | `OBJ-2027-01-03-W1` |
| Objectif quotidien | `OBJ-YYYY-MM-DD-Dn` | `OBJ-2027-01-05-D3` |
| Routine | `RT-NOM` | `RT-THE-PUSH` |
| Projet (si besoin) | `PRJ-NOM` ou lien vers `20_PROJECTS/…/PROJECT` | `[[20_PROJECTS/ACTIVE/Fluent/PROJECT]]` |

Un identifiant n'est jamais réutilisé ni renuméroté.

## Champs inline (Dataview)

Les champs posés sur une ligne utilisent la syntaxe `[champ:: valeur]` et des noms distincts des propriétés YAML :
`obj_id`, `parent_obj`, `obj_status`, `area`, `due`, `obj`, `item_status`, `decision`, `routine`, `rt_status`, `productivity`, `daily_focus`, `main_intention`, `weekly_focus`, `monthly_focus`, `market_analysis_link`, `weekly_market_analysis_link`.

## Tags

`planning/daily`, `planning/weekly`, `planning/monthly`, `planning/yearly`, `planning/eisenhower`, `planning/review`, `planning/finance`, `planning/dashboard`, `planning/system`, `planning/routines`, `planning/tasks`, `planning/knowledge`.
