---
type: weekly-plan
week_start: {{week_start}}
week_end: {{week_end}}
month: {{month}}
year: {{year}}
status: planned
month_plan: "{{month_plan}}"
tags:
  - planning/weekly
---

# Week Plan — {{week_label}}

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "nav" })
```

## Weekly Focus

[weekly_focus:: ]

## Weekly Objectives

> [!tip] Maximum 3 objectifs
> Écrire l'objectif juste après `- [ ]`. `parent_obj` = ID d'un objectif mensuel (`OBJ-{{month}}-M1`…). `obj_status` : Not Started · In Progress · Achieved · Partially Achieved · Not Achieved · Dropped.

- [ ]  [obj_id:: OBJ-{{week_start}}-W1] [parent_obj:: ] [obj_status:: Not Started] [due:: ]
- [ ]  [obj_id:: OBJ-{{week_start}}-W2] [parent_obj:: ] [obj_status:: Not Started] [due:: ]
- [ ]  [obj_id:: OBJ-{{week_start}}-W3] [parent_obj:: ] [obj_status:: Not Started] [due:: ]

## Top 3 Priorities

1. 
2. 
3. 

## Monthly Goals Alignment

Objectifs du mois ({{month_plan}}) — chaque objectif hebdomadaire cite son `parent_obj` :

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "objectives", file: "{{month_plan_path}}.md" })
```

## Projects & Work

- [ ] 

## Weekly Task Distribution

| Day | Tasks | Notes |
|---|---|---|
{{week_distribution_rows}}

## Market Review & Preparation

> [!info] Résumé seulement
> Préparé pendant la *Market Review* du week-end. Les analyses détaillées restent dans le Trading Workspace : {{trading_links}}

### Previous Week Recap
- 

### Market Conditions
- 

### Major Economic Events
- 

### Upcoming Week Preparation
- 

### Important Market Levels

| Pair | Key Levels | Bias | Notes |
|---|---|---|---|
{{market_levels_rows}}

### Link to Detailed Market Analysis
{{weekly_analysis_link}}
- Lien : [weekly_market_analysis_link:: ]

### Trading Discipline Review
- **Règles respectées :** 
- **Écarts / erreurs :** 
- **Ajustement pour la semaine :** 

## Deadlines & Events

- [ ]  [due:: ]

## Expected Results

- 

## Notes & Reflections

- 

## Days of the Week

{{week_day_links}}
