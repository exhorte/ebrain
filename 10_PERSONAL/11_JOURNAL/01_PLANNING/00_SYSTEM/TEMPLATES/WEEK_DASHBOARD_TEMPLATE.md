---
type: weekly-dashboard
week_start: {{week_start}}
week_end: {{week_end}}
month: {{month}}
status: active
week_plan: "{{week_plan}}"
tags:
  - planning/weekly
  - planning/dashboard
---

# Week Dashboard — {{week_label}}

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "nav" })
```

## Weekly Focus

![[{{week_plan_path}}#Weekly Focus]]

## Three Objectives

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "objectives" })
```

## Top 3

![[{{week_plan_path}}#Top 3 Priorities]]

## Eisenhower Priorities

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "priorities", quadrants: ["Q1", "Q2", "Q3"] })
```

## Seven Daily Notes

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "children" })
```

## Progress

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "perf" })
```

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "routines" })
```

## Weekly Review

{{week_review}} · {{week_eisenhower}}
