---
type: project
title: "JOB"
aliases: ["Recherche d'emploi"]
status: planned
health: on-track
domain: life
priority: medium
outcome: ""
start:
due:
progress: 0
repo: ""
business: ""
created: "2026-10-24"
updated: "2026-10-27"
review:
origin: ai
agent: claude-code
verified: false
---

# 🚀 JOB

## 🎯 Outcome
> Résultat vérifiable qui dira que le projet est terminé (Règle 03).

*(à définir par Exhorte — l'import n'a volontairement pas inventé d'outcome)*

## Pourquoi
Projet créé lors de l'import du dossier `google-drive` (2026-10-24) pour héberger les CV et les notes de candidature qui existaient déjà. Depuis le 2026-10-27, c'est la base de travail unique de la recherche d'emploi : notes, analyses, recherches, CV, suivi et résumés de sessions s'y enregistrent (carte du dossier : [[README]] ; dernier résumé de session : [[2026-10-27_resume-session-recherche-emploi]]).

## Périmètre
- **Dans le périmètre :** les CV (`DOCUMENTATION/CV/`), la recherche de marché (`RESEARCH/`), les analyses (`ANALYSES/`), le suivi des candidatures (`SUIVI/`, [[suivi-candidatures]]), les dossiers de candidature (`CANDIDATURES/`), les résumés de sessions (`SESSIONS/`) et le journal des décisions (`DECISIONS/`).
- **Hors périmètre :** pièces d'identité, diplômes, relevés et contrats : ils sont dans `10_PERSONAL/16_LIFE_PRIVATE/` (voir [[Documents-Index]]).

## Fichiers du projet
- [[README]] · [[HANDOFF]] · [[TASKS]] · [[INSTRUCTIONS-PROJET]]
- [[suivi-candidatures]] · [[cibles-semaine-2026-10-26]] · [[2026-10-27_journal-des-decisions]] · [[SESSIONS/_INDEX]]
- Code : sans objet

## Notes liées
```base
filters:
  and:
    - 'file.hasLink(this.file)'
views:
  - type: table
    name: Notes liées
    order:
      - file.name
      - type
      - status
      - file.mtime
```
