---
type: yearly-review
year: {{year}}
status: planned
year_plan: "{{year_plan}}"
tags:
  - planning/yearly
  - planning/review
---

# Year Review — {{year}}

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "nav" })
```

> [!info] Bilan annuel ([[{{root}}/00_SYSTEM/REFERENCES/REVIEW_FRAMEWORK|Review Framework]])
> S'appuie sur les 12 revues mensuelles ; indicateurs calculés depuis les pages quotidiennes dont la **date** est en {{year}}.

## Annual Objectives Review

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "objectives" })
```

| Objective (ID) | Résultat : Achieved / Partially Achieved / Not Achieved | Commentaire |
|---|---|---|
| OBJ-{{year}}-001 |  |  |
| OBJ-{{year}}-002 |  |  |
| OBJ-{{year}}-003 |  |  |

## Year Performance

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "perf" })
```

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "routines" })
```

## Results by Life Area

| Life Area | Résultats | Note /10 |
|---|---|---|
| Career & Education |  |  |
| Business & Entrepreneurship |  |  |
| Skills & Development |  |  |
| Financial Life |  |  |
| Health & Fitness |  |  |
| Personal Development |  |  |

## Completed Projects
- 

## Difficulties
- 

## Lessons Learned
- 

## Personal Growth
- 

## Decisions for Next Year ({{next_year}})
- 
