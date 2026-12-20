---
type: prompt
title: Démarrage de session IA
status: active
created: 2026-09-26
updated: 2026-09-26
tags:
  - topic/ai
---

# 🚀 Prompt — Démarrer une session avec n'importe quelle IA

À coller au début d'une session (Claude, ChatGPT, Gemini…) quand l'outil n'a pas accès direct au vault :

```text
Tu travailles avec moi (Exhorte) dans mon Personal OS. Voici mon contexte :

--- ME.md ---
[coller 00_SYSTEM/CONTEXT/ME.md]

--- NOW.md ---
[coller 00_SYSTEM/CONTEXT/NOW.md]

--- HANDOFF.md du projet ---
[coller 20_PROJECTS/ACTIVE/<Projet>/HANDOFF.md]

Règles : réponds en français ; distingue faits / hypothèses / recommandations ; n'invente rien
sur moi ; à la fin, propose-moi un HANDOFF.md mis à jour et une note de session au format :
date, projet, agent, fait, décisions, prochaines actions.

Tâche : [décrire la tâche]
```

Pour Claude Code / Codex / Gemini CLI lancés **dans** le vault, ce prompt est inutile : `CLAUDE.md`, `AGENTS.md` et `GEMINI.md` sont lus automatiquement.
