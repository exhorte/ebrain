---
type: yearly-dashboard
year: {{year}}
status: active
year_plan: "{{year_plan}}"
tags:
  - planning/yearly
  - planning/dashboard
---

# Year Dashboard — {{year}}

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "nav" })
```

## Year Vision

![[{{year_plan_path}}#Year Vision]]

## Annual Objectives & Progress

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "objectives" })
```

## Strategic Projects

![[{{year_plan_path}}#Strategic Projects]]

## Priorities

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "priorities" })
```

## Deadlines

![[{{year_plan_path}}#Important Deadlines]]

## Months

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "children" })
```

## Year Review

{{year_review}} · {{year_eisenhower}} · {{general_dashboard}}
