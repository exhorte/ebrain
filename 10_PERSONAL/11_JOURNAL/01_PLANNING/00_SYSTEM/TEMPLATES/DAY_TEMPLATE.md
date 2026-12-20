---
type: daily-plan
date: {{date}}
day: {{day}}
week_start: {{week_start}}
status: planned
week_plan: "{{week_plan}}"
month_plan: "{{real_month_plan}}"
tags:
  - planning/daily
---

# {{day}} {{date}}

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "nav" })
```

## Main Objectives

> [!tip] Les 3 objectifs les plus importants de la journée
> Écrire l'objectif juste après `- [ ]`. `parent_obj` = ID de l'objectif hebdomadaire servi (ex. `OBJ-{{week_start}}-W1`).

- [ ]  [obj_id:: {{obj_prefix}}-D1] [parent_obj:: ]
- [ ]  [obj_id:: {{obj_prefix}}-D2] [parent_obj:: ]
- [ ]  [obj_id:: {{obj_prefix}}-D3] [parent_obj:: ]

## Morning Routine

{{morning_block}}

## Daily Tasks

- [ ] 

## Night Routine

{{night_block}}

### Day Review
- **Achievements :** 
- **Challenges :** 
- **Lessons Learned :** 

## Notes & Reflections

- 
