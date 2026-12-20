---
type: monthly-financial-review
year: {{year}}
month: {{month}}
currency: XOF
status: planned
month_plan: "{{month_plan}}"
tags:
  - planning/monthly
  - planning/finance
---

# Month Financial Review — {{month_name}} {{year}}

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "nav" })
```

> [!info] Consolidation automatique
> Totaux calculés depuis les pages quotidiennes dont la propriété **`date`** appartient à {{month}}, quel que soit leur dossier (une semaine à cheval sur deux mois est rangée sous le mois de son dimanche).

## Totals, Breakdown & Comparison with Previous Month

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "finance" })
```

## Financial Observations
- 

## Decisions
- 
