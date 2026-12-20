---
type: monthly-dashboard
year: {{year}}
month: {{month}}
status: active
month_plan: "{{month_plan}}"
tags:
  - planning/monthly
  - planning/dashboard
---

# Month Dashboard — {{month_name}} {{year}}

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "nav" })
```

## Overview

![[{{month_plan_path}}#Monthly Focus]]

## Monthly Objectives

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "objectives" })
```

## Top 3

![[{{month_plan_path}}#Top 3 Priorities]]

## Eisenhower Priorities

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "priorities" })
```

## Weeks of the Month

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "children" })
```

## Deadlines

![[{{month_plan_path}}#Deadlines & Events]]

## Projects Progress

![[{{month_plan_path}}#Projects & Work]]

```dataviewjs
await dv.view("{{root}}/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "perf" })
```

## Reviews

{{month_review}} · {{month_eisenhower}}
