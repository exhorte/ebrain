---
type: reference
title: Routine Library
status: active
origin: ai
agent: claude-code
verified: false
created: 2026-12-06
updated: 2026-12-09
tags:
  - planning/routines
---

# ROUTINE LIBRARY

↑ [[10_PERSONAL/11_JOURNAL/01_PLANNING/SYSTEM_GUIDELINES|System Guidelines]] · [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/CONFIG/SYSTEM_CONFIG|System Config]]

> [!info] Rôle
> **Définition unique de toutes les routines.** Une routine est définie ici une seule fois.
> Son **exécution** est suivie **uniquement** dans les pages quotidiennes.
> Lors de la génération d'une journée, le moteur lit le bloc JSON ci-dessous et n'insère
> **que** les routines prévues ce jour-là (jamais les autres).

## Vue d'ensemble

| Routine ID | Routine | Schedule | Target | Section de la page quotidienne |
|---|---|---|---|---|
| RT-THE-PUSH | 20 Tractions | Every day | 20 tractions | Morning Routine |
| RT-CAPTURE-SKY | Capture Sky | Every day | Capturer le ciel | Morning Routine |
| RT-FOLLOW-MARKET | Following the Market | Every day | Suivre le marché | Morning Routine |
| RT-ENGLISH | English Training | Every day | 1 h d'entraînement | Morning Routine |
| RT-DEEP-WEEKDAY | Deep | Monday–Thursday | 30 min | Morning Routine |
| RT-DEEP-WEEKEND | Deep | Saturday–Sunday | 60 min | Morning Routine |
| RT-WORKOUT | Workout | Saturday, 06:00 | 30 min de corde à sauter | Morning Routine |
| RT-PLAN-NEXT-WEEK | Plan Next Week | Saturday | Préparer la semaine suivante | Morning Routine |
| RT-PLAN-NEXT-MONTH | Plan Next Month | Last Saturday of the month | Préparer le mois suivant | Morning Routine |
| RT-EXPENSE-REVIEW | Daily Expense Review | Every evening | Revoir les dépenses du jour | Night Routine |
| RT-LISTEN-UNIVERSE | Listen Universe | Every evening | Écouter l'univers | Night Routine |
| RT-NEXT-DAY-PLAN | Plan Next Day | Every evening | Préparer le lendemain | Night Routine |

## Statuts d'exécution

| Statut | Comment le noter dans la page quotidienne |
|---|---|
| **Completed** | cocher la case (`- [x]`) |
| **Partially Completed** | laisser la case vide et écrire `[rt_status:: Partially Completed]` |
| **Missed** | `[rt_status:: Missed]` ; une routine non cochée et sans statut d'un jour **passé** est comptée **Missed** |

## Modifier les routines

1. Modifier le bloc JSON ci-dessous (et le tableau de vue d'ensemble pour la lecture humaine).
2. Les **nouvelles** pages générées appliquent le changement. Les pages existantes ne sont pas réécrites par le moteur.
3. Lancer `node 10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/SCRIPTS/cli/pm.js check` : une routine présente un jour où elle n'est pas prévue est signalée.

Champs : `id` (stable), `name`, `group` (`morning` ou `night` — section de la page quotidienne), `days` (`SUN`…`SAT`), `monthly` (facultatif : `"last"` = seulement le dernier de ces jours du mois), `time` (facultatif), `target`, `steps` (sous-étapes facultatives : terminée par `:` = puce à remplir en texte, sinon case à cocher).

## Définitions (lisibles par la machine)

```json
[
  { "id": "RT-THE-PUSH", "name": "20 Tractions", "group": "morning", "days": ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"], "target": "20 tractions" },
  { "id": "RT-CAPTURE-SKY", "name": "Capture Sky", "group": "morning", "days": ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"], "target": "Capturer le ciel" },
  { "id": "RT-FOLLOW-MARKET", "name": "Following the Market", "group": "morning", "days": ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"], "target": "Suivre le marché" },
  { "id": "RT-ENGLISH", "name": "English Training", "group": "morning", "days": ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"], "target": "1 h d'entraînement" },
  { "id": "RT-DEEP-WEEKDAY", "name": "Deep", "group": "morning", "days": ["MON", "TUE", "WED", "THU"], "target": "30 min" },
  { "id": "RT-DEEP-WEEKEND", "name": "Deep", "group": "morning", "days": ["SAT", "SUN"], "target": "60 min" },
  { "id": "RT-WORKOUT", "name": "Workout", "group": "morning", "days": ["SAT"], "time": "06:00", "target": "30 min de corde à sauter" },
  { "id": "RT-PLAN-NEXT-WEEK", "name": "Plan Next Week", "group": "morning", "days": ["SAT"], "target": "Préparer la semaine suivante" },
  { "id": "RT-PLAN-NEXT-MONTH", "name": "Plan Next Month", "group": "morning", "days": ["SAT"], "monthly": "last", "target": "Préparer le mois suivant" },
  { "id": "RT-EXPENSE-REVIEW", "name": "Daily Expense Review", "group": "night", "days": ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"], "target": "Revoir les dépenses du jour", "steps": ["Income :", "Outcome :"] },
  { "id": "RT-LISTEN-UNIVERSE", "name": "Listen Universe", "group": "night", "days": ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"], "target": "Écouter l'univers" },
  { "id": "RT-NEXT-DAY-PLAN", "name": "Plan Next Day", "group": "night", "days": ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"], "target": "Préparer le lendemain" }
]
```

## Liens

- Anciennes fiches de routine (génériques, non modifiées) : [[10_PERSONAL/11_JOURNAL/16_ROUTINES/Morning/Morning-Routine|Morning-Routine]] · [[10_PERSONAL/11_JOURNAL/16_ROUTINES/Evening/Evening-Routine|Evening-Routine]]
