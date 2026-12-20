---
type: system
title: Mémoire IA
status: stable
created: 2026-09-26
updated: 2026-09-26
tags:
  - topic/ai/agents
---

# 🧠 AI MEMORY

Le vault est la mémoire persistante de tous les agents. Elle est organisée en **3 niveaux**, du plus stable au plus volatil.

```text
┌──────────────────────────────────────────────────────────┐
│ 1. MÉMOIRE D'IDENTITÉ   ME.md · SYSTEM-CONSTITUTION.md    │  change rarement
├──────────────────────────────────────────────────────────┤
│ 2. MÉMOIRE DE TRAVAIL   NOW.md · HANDOFF.md · TASKS.md    │  change chaque semaine
├──────────────────────────────────────────────────────────┤
│ 3. MÉMOIRE LONG TERME   40_KNOWLEDGE · SESSIONS · DECISIONS│  s'accumule
└──────────────────────────────────────────────────────────┘
```

## Règles de lecture

- Toujours : niveau 1 (court) + [[NOW]].
- Tâche projet : `HANDOFF.md` du projet **avant** tout autre fichier.
- Recherche : partir d'une MOC (`41_MOC/`) et suivre les liens, plutôt que chercher en plein texte.

## Règles d'écriture (memory write protocol)

| Événement | Où écrire |
|---|---|
| Fin de session de travail | `SESSIONS/YYYY-MM-DD Agent - Sujet.md` + mise à jour `HANDOFF.md` |
| Décision prise | `DECISIONS/` du projet ou `40_KNOWLEDGE/45_DECISIONS/` |
| Nouvelle connaissance | `40_KNOWLEDGE/43_CONCEPTS/` en `status: seed`, reliée à une MOC |
| Changement de priorités | Proposition de mise à jour de [[NOW]] dans `50_INBOX/To-Process/` |
| Fait nouveau sur Exhorte | Question dans `50_INBOX/To-Process/` (jamais d'écriture directe dans [[ME]]) |

## Futur : recherche sémantique

Phase 8 : indexer le vault dans une base vectorielle (embeddings) pour une recherche sémantique — voir [[RAG]], [[Vector Database]], [[Semantic Search]]. Le Markdown reste la source de vérité ; l'index est reconstructible.
