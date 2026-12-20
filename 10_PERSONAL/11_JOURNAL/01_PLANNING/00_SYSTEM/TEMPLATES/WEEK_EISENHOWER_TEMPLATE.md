---
type: weekly-eisenhower
week_start: {{week_start}}
week_end: {{week_end}}
month: {{month}}
status: active
week_plan: "{{week_plan}}"
tags:
  - planning/weekly
  - planning/eisenhower
---

# Week Eisenhower — {{week_label}}

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "nav" })
```

> [!info]- Format d'un élément ([[{{root}}/00_SYSTEM/REFERENCES/EISENHOWER_MATRIX|règles]])
> `- [ ] Description [area:: ] [due:: YYYY-MM-DD] [obj:: OBJ-…] [item_status:: ] [decision:: ]`
> Cocher quand c'est traité. `obj` relie l'élément à un objectif de la semaine ou du mois.

## Q1 — DO (Important & Urgent)
- [ ]  [area:: ] [due:: ] [obj:: ] [item_status:: ] [decision:: Do now]

## Q2 — SCHEDULE (Important & Not Urgent)
- [ ]  [area:: ] [due:: ] [obj:: ] [item_status:: ] [decision:: Schedule]

## Q3 — DELEGATE (Not Important & Urgent)
- [ ]  [area:: ] [due:: ] [obj:: ] [item_status:: ] [decision:: Delegate to …]

## Q4 — ELIMINATE (Not Important & Not Urgent)
- [ ]  [area:: ] [due:: ] [obj:: ] [item_status:: ] [decision:: Eliminate]
