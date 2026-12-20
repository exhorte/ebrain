---
type: reference
title: Eisenhower Matrix
status: active
origin: ai
agent: claude-code
verified: false
created: 2026-12-06
updated: 2026-12-06
tags:
  - planning/eisenhower
---

# EISENHOWER MATRIX

↑ [[10_PERSONAL/11_JOURNAL/01_PLANNING/SYSTEM_GUIDELINES|System Guidelines]]

> [!info] Rôle
> Règles communes aux quatre matrices : **YEAR_EISENHOWER**, **MONTH_EISENHOWER**, **WEEK_EISENHOWER** (fichiers indépendants) et la matrice **intégrée** à la page quotidienne.

## Les quatre quadrants

| Quadrant | Titre exact (ne pas modifier) | Décision | Exemple |
|---|---|---|---|
| **Q1 — DO** | `Q1 — DO (Important & Urgent)` | Faire maintenant, soi-même | échéance d'examen demain |
| **Q2 — SCHEDULE** | `Q2 — SCHEDULE (Important & Not Urgent)` | Planifier un créneau | apprentissage, stratégie, santé |
| **Q3 — DELEGATE** | `Q3 — DELEGATE (Not Important & Urgent)` | Déléguer, automatiser ou réduire | demandes ponctuelles |
| **Q4 — ELIMINATE** | `Q4 — ELIMINATE (Not Important & Not Urgent)` | Supprimer, refuser | distractions |

Les titres commencent par `Q1`…`Q4` : c'est ainsi que les dashboards reconnaissent les quadrants.

## Format d'un élément

```markdown
- [ ] Description [area:: Financial Life] [due:: 2026-12-20] [obj:: OBJ-2026-12-M1] [item_status:: In Progress] [decision:: Schedule]
```

| Champ | Rôle | Valeurs |
|---|---|---|
| Description | texte juste après `- [ ]` | libre |
| `area` | Life Area | Career & Education · Business & Entrepreneurship · Skills & Development · Financial Life · Health & Fitness · Personal Development |
| `due` | Deadline | `YYYY-MM-DD` (remonte dans les échéances des dashboards) |
| `obj` | Related Objective / projet | ID `OBJ-…` ou lien `[[…]]` |
| `item_status` | Status | Open · In Progress · Delegated · Done · Dropped |
| `decision` | Decision | Do now · Schedule (date) · Delegate to … · Eliminate |

Cocher la case = élément traité. Tous les champs sont facultatifs dans la matrice quotidienne.

## Règles

1. **Q2 d'abord** : chaque semaine, réserver des créneaux aux éléments Q2 (là où se construisent les objectifs).
2. Un Q1 récurrent signale un manque de planification Q2 : le noter dans la revue.
3. Q3 : toujours noter **à qui** ou **par quoi** l'élément est délégué.
4. Q4 : l'écrire sert à le refuser explicitement ; le cocher quand il est abandonné.
5. Les matrices ne contiennent pas les objectifs principaux (ils sont dans les plans) : elles contiennent les actions et décisions qui les servent.
6. Revue : la matrice de la semaine est relue pendant la Week Review ; celle du mois à la Month Review ; celle de l'année à chaque Month Review.

## Où s'affichent les priorités

- Dashboard général : Q1/Q2 ouverts du jour, de la semaine et du mois.
- Dashboards de période : Q1/Q2 (et Q3 pour la semaine) de leur matrice.
