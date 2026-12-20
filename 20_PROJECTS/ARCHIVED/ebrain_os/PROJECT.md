---
type: project
title: Exhorte Personal OS
aliases:
  - Personal OS
status: active
health: on-track
domain: productivity
priority: high
outcome: "Un Personal OS local-first utilisé chaque jour : vault Obsidian (source de vérité), dashboard web shadcn/ui et premiers agents IA actifs."
start: 2026-09-22
due: 2026-12-31
progress: 55
repo: "https://github.com/exhorte/ebrain-dasboard"
created: 2026-09-26
updated: 2026-09-26
review: 2026-10-04
---

# 🚀 Exhorte Personal OS

## 🎯 Outcome
Un Personal OS local-first **utilisé chaque jour** : le vault Obsidian est la source de vérité, le dashboard web (Next.js + shadcn/ui) donne la vue opérationnelle, et au moins un agent IA (Knowledge Librarian) tourne chaque semaine.

## Pourquoi
Aller au-delà d'un simple « Second Brain » : un système central pour piloter vie, connaissances, projets, entreprises, revenus, apprentissage, trading et, à terme, agents IA.

## Périmètre
- **Dans le périmètre :** architecture du vault, templates, propriétés, dashboards (Bases + web), workflow, Git, couche IA (ME/NOW/AGENTS/HANDOFF), agents.
- **Hors périmètre (pour l'instant) :** hébergement public du dashboard, application mobile native, base vectorielle.

## Fichiers du projet
- [[VISION]] · [[OBJECTIVES]] · [[ROADMAP]] · [[TASKS]] · [[HANDOFF]]
- Dashboard web : `C:\Ebrai_os\personal-os-dashboard\`
- Décision de stack : [[2026-09-26 Décision - Stack du dashboard web]]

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
