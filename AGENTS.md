---
type: system
title: Carte du vault pour les agents IA
status: stable
created: 2026-09-26
updated: 2026-09-26
tags:
  - topic/ai
---

# 🤖 AGENTS.md — Mode d'emploi du vault EXHORTE PERSONAL OS

Tu es un agent IA (Claude Code, Codex, Gemini, n8n…) qui travaille dans le **Personal OS** d'Exhorte.
Ce vault est la **mémoire humaine** et la **source de vérité** : des fichiers Markdown + propriétés YAML, versionnés localement.

## 1. Ordre de lecture (obligatoire au démarrage d'une session)

1. `00_SYSTEM/CONTEXT/ME.md` — qui est Exhorte, ses rôles, sa façon de travailler avec l'IA.
2. `00_SYSTEM/CONTEXT/NOW.md` — ce qui compte **maintenant** (focus, trimestre, décisions en attente).
3. `00_SYSTEM/SYSTEM-CONSTITUTION.md` — les 10 règles du système.
4. Selon la tâche :
   - un projet → `20_PROJECTS/ACTIVE/<Projet>/HANDOFF.md` puis `PROJECT.md`
   - une entreprise → `30_INCOME_SOURCE/<ENTREPRISE>/BUSINESS.md`
   - le trading → `01_DASHBOARD/📈 Trading.md` et `50_TRADING/53_STRATEGIES/`
   - la connaissance → `60_RESOURCES/KNOWLEDGE/` *(le zettelkasten `40_KNOWLEDGE/41_MOC/` prévu ici n'existe pas encore — voir note du 2026-12-20)*

Ne lis pas tout le vault : `NOW.md` et les `HANDOFF.md` existent précisément pour éviter ça.

## 2. Carte des dossiers

| Dossier | Rôle | Un agent peut… |
|---|---|---|
| `00_SYSTEM/` | Règles, schéma, contexte, définitions d'agents | lire ; proposer des modifications dans `70_INBOX` |
| `01_DASHBOARD/` | Cockpits Obsidian (Bases) | lire |
| `10_PERSONAL/11_JOURNAL/` | Vie personnelle, objectifs, planning, documents | lire (documents : **jamais** copier de données sensibles) |
| `10_PERSONAL/16_LIFE_PRIVATE/` | Originaux sensibles (identité, banque, paie, contrats) | **ne pas lire, ne pas copier, ne pas résumer** : s'appuyer sur les fiches `10_PERSONAL/11_JOURNAL/15_DOCUMENTS/` |
| `20_PROJECTS/` | Projets (le code vit dans GitHub) | lire ; écrire `SESSIONS/`, `HANDOFF.md`, `TASKS.md` |
| `30_INCOME_SOURCE/` | Entreprises (ExponentValue…), revenus | lire ; écrire dans `RESEARCH/` |
| `40_KNOWLEDGE/` *(n'existe pas encore, voir note du 2026-12-20)* | Zettelkasten : MOC, concepts, evergreen | écrire des notes `status: seed` avec provenance |
| `50_TRADING/` | Marchés, stratégies, journal | lire ; écrire dans `55_RESEARCH/` |
| `60_RESOURCES/` | Ressources brutes (livres, vidéos, repos) | créer des fiches ressource |
| `70_INBOX/` | Capture | **écrire librement** (propositions, idées, rapports) |
| `80_ARCHIVE/` | Historique inactif | lire |
| `90_TEMPLATES/` *(n'existe pas encore, voir note du 2026-12-20)* | Modèles de notes | lire (toujours partir d'un template) |

## 3. Règles d'écriture

- **Toujours** partir d'un template de `90_TEMPLATES/` et respecter `00_SYSTEM/PROPERTY-SCHEMA.md`.
- **Provenance obligatoire** sur tout contenu généré : `origin: ai`, `agent: <nom>`, `verified: false`.
- **Ne jamais supprimer** : archiver dans `80_ARCHIVE/` (Règle 10).
- **Ne jamais inventer** de faits sur Exhorte, ses finances ou ses trades. Si une info manque → la demander ou créer une question dans `70_INBOX/To-Process/`.
- Toute note importante doit être **reliée** à un contexte supérieur (projet, entreprise, MOC) — Règle 09.
- Fin de session : mettre à jour le `HANDOFF.md` concerné et créer une note de session (`90_TEMPLATES/Session.md`) dans `SESSIONS/`.

## 4. Conventions rapides

- Notes périodiques : `YYYY-MM-DD` (jour), `YYYY-Www` (semaine), `YYYY-Www-Www` (cycle 3 semaines), `YYYY-MM` (mois), `YYYY-Qn` (trimestre), `YYYY-Hn` (semestre).
- Fichiers d'ancrage en MAJUSCULES : `PROJECT.md`, `HANDOFF.md`, `TASKS.md`, `ROADMAP.md`, `BUSINESS.md`.
- Détails : `00_SYSTEM/NAMING-CONVENTIONS.md`, `00_SYSTEM/TAGGING-SYSTEM.md`, `00_SYSTEM/AI/AI-RULES.md`.

## 5. Protocole de session

Voir `00_SYSTEM/AI/AI-WORKFLOW.md` : **Start** (lire contexte) → **Work** → **End** (HANDOFF + session log + inbox).
