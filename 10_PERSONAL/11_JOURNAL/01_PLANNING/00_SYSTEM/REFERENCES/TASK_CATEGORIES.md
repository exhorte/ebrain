---
type: reference
title: Task Categories
status: active
origin: ai
agent: claude-code
verified: false
created: 2026-12-06
updated: 2026-12-06
tags:
  - planning/tasks
---

# TASK CATEGORIES

↑ [[10_PERSONAL/11_JOURNAL/01_PLANNING/SYSTEM_GUIDELINES|System Guidelines]]

> [!info] Rôle
> Définit les groupes de tâches de la section **Tasks & Activities** de la page quotidienne et le format d'une tâche.

## Groupes de la page quotidienne

| Groupe (titre H3) | Contenu | Exemple |
|---|---|---|
| Main Objectives | actions qui font avancer les 3 objectifs du jour | rédiger le chapitre 2 |
| Projects & Work | projets (Fluent, ExponentValue, TRADING_OS…), travail | corriger le bug X |
| Learning | apprentissage du jour (cours, lecture, pratique) | 1 h de cours de statistiques |
| Personal Tasks | vie personnelle | appeler la famille |
| Administrative Tasks | démarches, papiers, paiements à faire | renouveler un document |
| Other Tasks | le reste | |

Groupes portés par d'autres sections de la page (ne pas les dupliquer dans *Tasks & Activities*) :

| Groupe | Section |
|---|---|
| Discipline Rules | `## Discipline Rules` (The Push) |
| Morning Routine | `## Morning Routine` (Deep, Synch Sky) |
| Night Routine | `## Night Routine` (Day Review, Next Day Plan) |

## Format d'une tâche

```markdown
- [ ] Description [due:: 2026-12-10]
- [ ] Lire [[Nom de la note]] avant la réunion
- [x] Tâche terminée
```

- Une case vide sans texte (laissée par le template) est **ignorée** par les statistiques.
- `[due:: YYYY-MM-DD]` fait remonter la tâche dans les **échéances proches** du dashboard général.
- Une tâche n'est écrite qu'une fois : si elle est reportée, la déplacer (couper / coller) dans la page du jour suivant.

## Ce qui est compté comme « tâche »

Les statistiques (Completed Tasks, Achievement Rate) comptent les tâches de premier niveau **non vides** des sections *Tasks & Activities* et *Daily Eisenhower Matrix*. Les routines (`[routine:: …]`) et les objectifs (`[obj_id:: …]`) sont comptés à part.
