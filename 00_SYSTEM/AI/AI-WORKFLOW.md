---
type: system
title: Workflow IA
status: stable
created: 2026-09-26
updated: 2026-09-26
tags:
  - topic/ai/agents
---

# 🔄 AI WORKFLOW

## Protocole de session (tout agent)

```text
START ──► WORK ──► END
```

### START (2 min)
1. Lire `AGENTS.md` (racine), [[ME]], [[NOW]].
2. Lire le `HANDOFF.md` du projet concerné.
3. Reformuler la tâche et ce qui est attendu.

### WORK
- Travailler dans le repo GitHub pour le code, dans le vault pour le contexte.
- Noter les décisions au fil de l'eau (`DECISIONS/`).

### END (3 min)
1. Mettre à jour `HANDOFF.md` : état actuel, fait, reste, bloqueurs, prochaines actions.
2. Créer la note de session (`90_TEMPLATES/Session.md`).
3. Déposer dans `50_INBOX/To-Process/` tout ce qui demande une décision humaine.

## Handoff entre agents

```text
Claude Code ──► Codex ──► Gemini ──► Claude ──► toi
      └────────── HANDOFF.md ──────────┘
```

Tout le monde retrouve le contexte grâce au `HANDOFF.md` : c'est le **seul** fichier qu'un agent entrant doit lire pour reprendre un projet.

## Architecture cible

```text
                     PERSONAL OS
                          │
          ┌───────────────┼────────────────┐
       Obsidian         GitHub           APIs
          └───────────────┼────────────────┘
                     AI MEMORY (vault)
        ┌─────────────────┼─────────────────┐
    Research Agent   Project Agent    Personal Agent
        └─────────────────┼─────────────────┘
                       Dashboard
```
