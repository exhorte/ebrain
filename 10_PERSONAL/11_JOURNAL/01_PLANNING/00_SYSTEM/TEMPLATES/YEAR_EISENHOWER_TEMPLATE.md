---
type: yearly-eisenhower
year: {{year}}
status: active
year_plan: "{{year_plan}}"
tags:
  - planning/yearly
  - planning/eisenhower
---

# Year Eisenhower — {{year}}

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "nav" })
```

> [!info]- Format d'un élément ([[{{root}}/00_SYSTEM/REFERENCES/EISENHOWER_MATRIX|règles]])
> `- [ ] Description [area:: Life Area] [due:: YYYY-MM-DD] [obj:: OBJ-{{year}}-001] [item_status:: ] [decision:: ]`

## Q1 — DO (Important & Urgent)
- [ ]  [area:: ] [due:: ] [obj:: ] [item_status:: ] [decision:: Do now]

## Q2 — SCHEDULE (Important & Not Urgent)
- [ ]  [area:: ] [due:: ] [obj:: ] [item_status:: ] [decision:: Schedule]

## Q3 — DELEGATE (Not Important & Urgent)
- [ ]  [area:: ] [due:: ] [obj:: ] [item_status:: ] [decision:: Delegate to …]

## Q4 — ELIMINATE (Not Important & Not Urgent)
- [ ]  [area:: ] [due:: ] [obj:: ] [item_status:: ] [decision:: Eliminate]

## Strategic Prioritization

- **Ce qui compte le plus cette année (Q2 à protéger) :** 
- **Ce que je refuse cette année (Q4) :** 
- **Arbitrages entre Life Areas :** 
- **Revue :** relire cette matrice à chaque revue mensuelle.
