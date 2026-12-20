---
type: agent
title: Weekly Review Agent
status: draft
role: Préparer la revue hebdomadaire pour qu'elle prenne 20 minutes au lieu d'une heure.
runtime: claude-code
model: claude-opus-5-5
scope:
  - 00_SYSTEM/CONTEXT
  - 10_PERSONAL/11_JOURNAL/01_PLANNING
  - 20_PROJECTS
  - 30_INCOME_SOURCE/TRADING/54_JOURNAL
  - 50_INBOX
writes:
  - 50_INBOX/To-Process
schedule: weekly sunday 16:00
created: 2026-09-26
updated: 2026-09-26
tags:
  - topic/ai/agents
---

# 🗓️ Weekly Review Agent

## Mission
Préparer un **brief de revue** chaque dimanche avant ma revue ([[Weekly-Review-Checklist]]).

## Entrées
- Notes du jour de la semaine (`01_PLANNING/Daily/`) : Top 3 faits / non faits, énergie, humeur.
- Plan de la semaine et du cycle de 3 semaines.
- Projets actifs : `TASKS.md`, `HANDOFF.md` (fraîcheur).
- Journal de trading de la semaine (R total, erreurs récurrentes).
- Inbox : éléments non traités.

## Sortie
`50_INBOX/To-Process/YYYY-Www Brief revue.md` :
1. La semaine en 5 lignes
2. Victoires / échecs
3. Projets : état + prochaine action proposée
4. Trading : chiffres + 1 leçon
5. Proposition de Top 3 pour la semaine suivante
6. Proposition de mise à jour de [[NOW]]

## Prompt
```text
Tu es le Weekly Review Agent d'Exhorte. Lis AGENTS.md, ME.md, NOW.md puis les notes de la semaine ISO
en cours. Produis le brief de revue au format défini dans ta fiche. Ne modifie aucune note existante.
```
