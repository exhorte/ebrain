---
type: monthly-eisenhower
year: {{year}}
month: {{month}}
status: active
month_plan: "{{month_plan}}"
tags:
  - planning/monthly
  - planning/eisenhower
---

# Month Eisenhower — {{month_name}} {{year}}

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "nav" })
```

> [!info]- Format d'un élément ([[{{root}}/00_SYSTEM/REFERENCES/EISENHOWER_MATRIX|règles]])
> `- [ ] Description [area:: ] [due:: YYYY-MM-DD] [obj:: OBJ-{{month}}-M1] [item_status:: ] [decision:: ]`
> `obj` relie la priorité à un objectif ou un projet du mois.

## Q1 — DO (Important & Urgent)
- [ ]  [area:: ] [due:: ] [obj:: ] [item_status:: ] [decision:: Do now]

## Q2 — SCHEDULE (Important & Not Urgent)
- [ ]  [area:: ] [due:: ] [obj:: ] [item_status:: ] [decision:: Schedule]

## Q3 — DELEGATE (Not Important & Urgent)
- [ ]  [area:: ] [due:: ] [obj:: ] [item_status:: ] [decision:: Delegate to …]

## Q4 — ELIMINATE (Not Important & Not Urgent)
- [ ]  [area:: ] [due:: ] [obj:: ] [item_status:: ] [decision:: Eliminate]
