---
type: monthly-review
year: {{year}}
month: {{month}}
status: planned
month_plan: "{{month_plan}}"
tags:
  - planning/monthly
  - planning/review
---

# Month Review — {{month_name}} {{year}}

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "nav" })
```

> [!info] Revue mensuelle ([[{{root}}/00_SYSTEM/REFERENCES/REVIEW_FRAMEWORK|Review Framework]])
> Indicateurs calculés depuis les pages quotidiennes dont la **date** tombe dans le mois (y compris celles rangées dans une semaine du mois précédent). S'appuyer sur les revues hebdomadaires pour la synthèse.

## Monthly Objectives Review

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "objectives" })
```

## Achievement Rate

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "perf" })
```

## Tasks & Projects Review

- **Projets avancés :** 
- **Projets bloqués :** 

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "tasks", done: false })
```

## Routine & Discipline Review

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "routines" })
```

## What Went Well
- 

## Challenges
- 

## Lessons Learned
- 

## Improvements
- 

## Decisions for Next Month
- 
