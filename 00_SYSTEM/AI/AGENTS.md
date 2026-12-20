---
type: system
title: Registre des agents
status: stable
created: 2026-09-26
updated: 2026-09-26
tags:
  - topic/ai/agents
---

# 🤖 Registre et protocole des agents

Un agent = une **fiche** dans `AGENTS/` (ou `30_INCOME_SOURCE/<ENTREPRISE>/AI-STAFF/`) avec `type: agent`.
La fiche est le contrat : mission, périmètre de lecture (`scope`), périmètre d'écriture (`writes`), déclencheurs (`schedule`).

## Cycle de vie

```text
idea → draft → active ⇄ paused
```

- `idea` : on sait ce qu'on veut.
- `draft` : la fiche est complète (mission, scope, writes, prompt) mais l'agent ne tourne pas encore.
- `active` : l'agent tourne (manuellement ou planifié) et produit des sorties.

## Agents personnels (`AGENTS/`)

| Agent | Mission |
|---|---|
| [[Knowledge-Librarian]] | Maintenir le vault propre (orphelins, doublons, propriétés, liens) |
| [[Weekly-Review-Agent]] | Préparer la revue hebdomadaire |
| [[Project-Manager-Agent]] | Tenir projets, TASKS et HANDOFF à jour |
| [[Research-Agent]] | Produire des synthèses de recherche sourcées |
| [[Personal-Assistant]] | Planification quotidienne et rappels |
| [[Business-Analyst]] | Analyser ExponentValue (offres, revenus, pipeline) |
| [[Trading-Research-Agent]] | Analyser le journal de trading et la recherche marché |

## Staff IA d'ExponentValue (`30_INCOME_SOURCE/EXPONENTVALUE/AI-STAFF/`)

CEO · CTO · CMO · Sales · Research · Finance · Operations — chacun lit uniquement la partie du vault qui le concerne.

## Protocole commun

1. **Lire** : `AGENTS.md` (racine du vault) → [[ME]] → [[NOW]] → la fiche de l'agent → le contexte de la tâche.
2. **Écrire** uniquement dans ses dossiers `writes` + `50_INBOX/To-Process/` pour toute proposition hors périmètre.
3. **Provenance** : `origin: ai`, `agent: <nom-de-l-agent>`, `verified: false`.
4. **Terminer** : note de session + `HANDOFF.md` à jour (voir [[AI-WORKFLOW]]).

## Priorité d'activation recommandée

1. [[Knowledge-Librarian]] — les contrôles déterministes existent déjà (page **Santé** du dashboard web).
2. [[Weekly-Review-Agent]] — gros levier sur l'adoption du système.
3. [[Project-Manager-Agent]] — dès que 3+ projets sont réellement actifs.
