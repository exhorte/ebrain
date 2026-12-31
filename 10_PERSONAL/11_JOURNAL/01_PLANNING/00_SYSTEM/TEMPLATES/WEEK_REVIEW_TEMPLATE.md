---
type: weekly-review
week_start: {{week_start}}
week_end: {{week_end}}
month: {{month}}
status: planned
week_plan: "{{week_plan}}"
tags:
  - planning/weekly
  - planning/review
---

# Week Review — {{week_label}}

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "nav" })
```

> [!info] Revue hebdomadaire ([[{{root}}/00_SYSTEM/REFERENCES/REVIEW_FRAMEWORK|Review Framework]])
> À faire le samedi soir ou en fin de mois. Les chiffres ci-dessous sont **calculés** depuis les pages quotidiennes de la semaine : ne rien recopier, écrire seulement la synthèse.

## Weekly Objectives Review

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "objectives" })
```

## Achievement Rate

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "perf" })
```

## Completed Tasks

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "tasks", done: true })
```

## Incomplete Tasks

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "tasks", done: false })
```

> Décider pour chaque tâche incomplète : reporter (semaine suivante), déléguer ou abandonner.

## Routine Completion

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "routines" })
```

## Productivity Review

- **Synthèse :** 

## What Went Well
- 

## Challenges
- 

## Lessons Learned
- 

## Improvements
- 

## Inbox Processing
- [ ] `10_PERSONAL/11_JOURNAL/04_RESOURCES/NOTES/` traitées

## Next Week Decisions
- 
