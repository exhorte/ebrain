---
type: yearly-financial-review
year: {{year}}
currency: XOF
status: planned
year_plan: "{{year_plan}}"
tags:
  - planning/yearly
  - planning/finance
---

# Year Financial Review — {{year}}

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "nav" })
```

> [!info] Consolidation automatique
> Totaux calculés depuis les pages quotidiennes dont la propriété **`date`** est en {{year}} (y compris les jours de janvier rangés dans la dernière semaine de décembre {{prev_year}}). Aucune donnée n'est saisie ni inventée ici.

## Totals, Breakdown, Monthly Evolution & Comparison with {{prev_year}}

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "finance" })
```

## Observations
- 

## Financial Decisions
- 
