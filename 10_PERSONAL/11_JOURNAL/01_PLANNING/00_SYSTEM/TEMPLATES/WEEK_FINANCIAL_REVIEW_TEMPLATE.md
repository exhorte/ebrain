---
type: weekly-financial-review
week_start: {{week_start}}
week_end: {{week_end}}
month: {{month}}
currency: XOF
status: planned
week_plan: "{{week_plan}}"
tags:
  - planning/weekly
  - planning/finance
---

# Week Financial Review — {{week_label}}

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "nav" })
```

> [!info] Consolidation automatique
> Totaux calculés depuis les *Daily Financial Log* des pages quotidiennes dont la **date** est comprise entre {{week_start}} et {{week_end}}. Aucune transaction n'est saisie ici.

## Totals, Breakdown & Comparison with Previous Week

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "finance" })
```

## Observations
- 

## Decisions
- 
