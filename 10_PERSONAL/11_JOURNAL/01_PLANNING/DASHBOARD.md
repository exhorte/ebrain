---
type: dashboard
title: Personal Management — Dashboard
status: active
tags:
  - planning/dashboard
---

# 🧭 PERSONAL MANAGEMENT

> [!tip] Page d'accueil du système
> Tout ce qui suit est **calculé** depuis les pages sources (plans, matrices, pages quotidiennes). Rien n'est saisi ici.
> Nécessite **Dataview** avec *Enable JavaScript Queries* (voir [[10_PERSONAL/11_JOURNAL/01_PLANNING/README|README]] › Installation).

```dataviewjs
await dv.view("10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "home" })
```

## Quick Navigation

| Planning | Références | Système |
|---|---|---|
| Year / Month / Week / Today : voir *Current Planning* ci-dessus | [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/REFERENCES/ROUTINE_LIBRARY\|Routine Library]] | [[10_PERSONAL/11_JOURNAL/01_PLANNING/README\|README]] |
| `10_PERSONAL/11_JOURNAL/04_RESOURCES/NOTES/` | [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/REFERENCES/TASK_CATEGORIES\|Tasks]] | [[10_PERSONAL/11_JOURNAL/01_PLANNING/SYSTEM_GUIDELINES\|System Guidelines]] |
| [[01_DASHBOARD/📈 Trading\|📈 Trading Workspace]] | [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/REFERENCES/EISENHOWER_MATRIX\|Eisenhower Matrix]] | [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/CONFIG/SYSTEM_CONFIG\|System Config]] |
| [[00_SYSTEM/CONTEXT/NOW\|NOW]] | [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/REFERENCES/REVIEW_FRAMEWORK\|Review Framework]] | [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/CONFIG/PLANNING_RULES\|Planning Rules]] |

## System Health

> [!note]- Contrôle de cohérence (dates, semaines, pages manquantes, propriétés, liens, routines, transactions, objectifs)
> ```dataviewjs
> await dv.view("10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/SCRIPTS/views/pm_view", { widget: "check" })
> ```
