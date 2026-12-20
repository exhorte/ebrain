---
type: dashboard
title: 10_PERSONAL/11_JOURNAL — Dashboard
created: 2026-12-12
updated: 2026-12-12
origin: ai
agent: claude-code
verified: false
---

# 🧭 10_PERSONAL/11_JOURNAL — Dashboard

↑ [[10_PERSONAL/11_JOURNAL/README|README]]

## A. Personal Overview

[[10_PERSONAL/IDENTITY|Identity]] · [[10_PERSONAL/LIFE_VISION|Life Vision]]

## B. Planning

> Système indépendant — voir [[10_PERSONAL/11_JOURNAL/01_PLANNING/README|README]] et [[10_PERSONAL/11_JOURNAL/01_PLANNING/SYSTEM_GUIDELINES|System Guidelines]].

| Horizon | Lien |
|---|---|
| Dashboard du système | [[10_PERSONAL/11_JOURNAL/01_PLANNING/DASHBOARD\|Planning Dashboard]] |
| Année en cours | [[10_PERSONAL/11_JOURNAL/01_PLANNING/2026/YEAR_DASHBOARD\|2026]] |
| Mois en cours | [[10_PERSONAL/11_JOURNAL/01_PLANNING/2026/12_DECEMBER/MONTH_DASHBOARD\|Décembre 2026]] |
| Semaine en cours | [[10_PERSONAL/11_JOURNAL/01_PLANNING/2026/12_DECEMBER/WEEK_2026-12-06_TO_2026-12-12/WEEK_DASHBOARD\|06 → 12 déc.]] |
| Aujourd'hui | [[10_PERSONAL/11_JOURNAL/01_PLANNING/2026/12_DECEMBER/WEEK_2026-12-06_TO_2026-12-12/2026-12-12_SATURDAY\|Samedi 12 décembre]] |

## C. Personal Resources

[[10_PERSONAL/11_JOURNAL/04_RESOURCES/IDEAS|Ideas]] · [[10_PERSONAL/11_JOURNAL/04_RESOURCES/NOTES|Notes]] · [[10_PERSONAL/11_JOURNAL/04_RESOURCES/QUOTES|Quotes]]

## D. Recent Activity

> Nécessite le plugin **Dataview** (JS queries activées) — pas encore installé au 2026-12-12. Sans lui, cette section reste vide.

```dataviewjs
const files = dv.pages('"10_PERSONAL/11_JOURNAL/02_CAPTURES" OR "10_PERSONAL/11_JOURNAL/03_DISCIPLINES" OR "10_PERSONAL/11_JOURNAL/04_RESOURCES"')
  .sort(p => p.file.mtime, 'desc')
  .limit(10);
dv.table(["Note", "Modifiée"], files.map(p => [p.file.link, p.file.mtime.toFormat("yyyy-MM-dd")]));
```

## E. Quick Navigation

[[10_PERSONAL/11_JOURNAL/README|README]] · [[10_PERSONAL/IDENTITY|Identity]] · [[10_PERSONAL/LIFE_VISION|Life Vision]] · [[10_PERSONAL/11_JOURNAL/01_PLANNING/DASHBOARD|Planning]] · [[10_PERSONAL/11_JOURNAL/04_RESOURCES/IDEAS|Ideas]] · [[10_PERSONAL/11_JOURNAL/04_RESOURCES/NOTES|Notes]] · [[10_PERSONAL/11_JOURNAL/04_RESOURCES/QUOTES|Quotes]] · [[10_PERSONAL/11_JOURNAL/99_ARCHIVE|Archive]]
