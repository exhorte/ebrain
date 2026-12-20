---
type: question
title: "Décisions - audit du vault (2026-12-20)"
status: open
created: 2026-12-20
origin: ai
agent: claude-code
verified: false
---

# Décisions à prendre — audit complet du vault (2026-12-20)

Issu de la session [[00_SYSTEM/SESSIONS/2026-12-20 claude-code - audit complet du vault]]. Ces points demandent un choix d'Exhorte ; je n'ai pas tranché à sa place.

## 1. `NOW.md` — revue trimestrielle en retard
`00_SYSTEM/CONTEXT/NOW.md` n'a pas été revu depuis sa création (2026-09-26), alors que la revue était due le 2026-10-03. Sa section « Current Projects » listait 5 projets (`Fluent`, `Personal AI Assistant`, `AI Tech Watch`, `Gesture PC Control`, `Exhorte Personal OS`) qui sont tous aujourd'hui dans `20_PROJECTS/ARCHIVED/`.
**Question** : quels sont les focus réels de ce trimestre (Q4 2026) ? Doivent-ils être reconstruits autour de `PROJECTv1`, des entreprises de `30_INCOME_SOURCE/`, ou autre chose ?

## 2. Modèle de `20_PROJECTS/`
`00_SYSTEM/NAMING-CONVENTIONS.md` documente un modèle `ACTIVE/PERSONAL/TECH/AI/EXPERIMENTS/IDEAS/ARCHIVED` pour `20_PROJECTS/`. La réalité au 2026-12-20 : seuls `ARCHIVED/`, `IDEAS/` et `PROJECTv1/` existent. `PROJECTv1` n'a ni `PROJECT.md` ni `HANDOFF.md` à sa racine (seulement `AGENTS.md`, `README.md`, `.gitignore`).
**Question** : `PROJECTv1` est-il le nouveau nom du projet actif unique ? Faut-il lui créer un `PROJECT.md`/`HANDOFF.md`, le renommer, ou abandonner le modèle `ACTIVE/PERSONAL/TECH/AI/EXPERIMENTS` documenté au profit d'un nouveau (à documenter dans `NAMING-CONVENTIONS.md` une fois tranché) ?

## 3. Trois dossiers « trading » sous `30_INCOME_SOURCE/`
- `TRADING/` — connaissance/journal (marchés, stratégies, trades), ex-`50_TRADING`.
- `TRADING_OS/` — code de la plateforme, dépôt GitHub privé `exhorte/trading_os` (confirmé par la mémoire des sessions précédentes).
- `trading-operating-system/` — contient `trading-operating-system/`, `trading-operating-system-platform/`, et une structure de gestion de projet (`01_context`, `02_plan`, `03_project_monitoring`, `05_assets`, `06_session_memory`, `07_trading_strategy`, `08_release`, `_archive`, `HANDOFF.md`). Ressemble à un ancien projet antérieur à la migration vers `TRADING_OS`.
**Question** : `trading-operating-system/` est-il un reliquat à archiver dans `60_ARCHIVE/` (Règle 10 — on n'archive pas sans confirmation), ou contient-il encore quelque chose d'actif et distinct de `TRADING_OS` ?

## Points mineurs (pour information, pas de décision urgente)
- `30_INCOME_SOURCE/MERCY` et `SHOE_COMMERCE` sont vides (aucun fichier).
- `30_INCOME_SOURCE/ORALEC` a un `HANDOFF.md` mais pas de `BUSINESS.md`.
- `PLUGINS/` et `SKILLS/` à la racine du vault (outillage Claude Code) ne sont pas documentés dans `AGENTS.md` — ajouté une ligne de clarification dans cette session.
