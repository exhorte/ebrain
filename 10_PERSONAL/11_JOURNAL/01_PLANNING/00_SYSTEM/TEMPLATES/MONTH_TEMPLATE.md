---
type: monthly-plan
year: {{year}}
month: {{month}}
status: planned
year_plan: "{{year_plan}}"
tags:
  - planning/monthly
---

# Month Plan — {{month_name}} {{year}}

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "nav" })
```

## Monthly Focus

[monthly_focus:: ]

## Monthly Vision

- 

## Monthly Objectives

> [!tip] Maximum 3 objectifs
> Écrire l'objectif juste après `- [ ]`. `parent_obj` = ID d'un objectif annuel (`OBJ-{{year}}-001`…). `obj_status` : Not Started · In Progress · Achieved · Partially Achieved · Not Achieved · Dropped.

- [ ]  [obj_id:: OBJ-{{month}}-M1] [parent_obj:: ] [obj_status:: Not Started] [due:: ]
- [ ]  [obj_id:: OBJ-{{month}}-M2] [parent_obj:: ] [obj_status:: Not Started] [due:: ]
- [ ]  [obj_id:: OBJ-{{month}}-M3] [parent_obj:: ] [obj_status:: Not Started] [due:: ]

## Expected Results

- 

## Alignment with Annual Goals

Objectifs de l'année ({{year_plan}}) — chaque objectif mensuel cite son `parent_obj` :

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "objectives", file: "{{year_plan_path}}.md" })
```

## Projects & Work

| Project | Contribution ce mois | Objective |
|---|---|---|
|  |  |  |

## Top 3 Priorities

1. 
2. 
3. 

## Monthly Distribution by Week

> Cycle dimanche → samedi, **strictement borné au mois** : la dernière semaine s'arrête au dernier jour du mois et la première semaine ne contient que les jours restants à partir du 1er.

| Week | Dates | Focus / étapes |
|---|---|---|
{{weekly_distribution_rows}}

## Deadlines & Events

- [ ]  [due:: ]

## Notes & Reflections

- 
