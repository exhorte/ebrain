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

> ⚠️ **Carte à jour le 2026-12-20** (audit complet, voir `00_SYSTEM/HANDOFF.md` § « Audit complet du vault »). La numérotation des zones a changé au moins deux fois en décembre 2026 suite à des réorganisations manuelles d'Exhorte. Si les dossiers réels ne correspondent plus à ce qui suit, fais confiance au disque et signale l'écart dans `00_SYSTEM/HANDOFF.md`, ne corrige pas cette carte sans le dire.

## 1. Ordre de lecture (obligatoire au démarrage d'une session)

1. `00_SYSTEM/CONTEXT/ME.md` — qui est Exhorte, ses rôles, sa façon de travailler avec l'IA.
2. `00_SYSTEM/CONTEXT/NOW.md` — ce qui compte **maintenant** (focus, trimestre, décisions en attente). *(Revue trimestrielle en retard depuis le 2026-10-03 — voir note dans le fichier.)*
3. `00_SYSTEM/SYSTEM-CONSTITUTION.md` — les 10 règles du système.
4. Selon la tâche :
   - un projet → `20_PROJECTS/<Projet>/HANDOFF.md` puis `PROJECT.md` *(il n'y a plus de sous-dossier `ACTIVE/` : `20_PROJECTS/` ne contient aujourd'hui que `ARCHIVED/`, `IDEAS/`, `PROJECTv1/` — voir note du 2026-12-20)*
   - une entreprise → `30_INCOME_SOURCE/<ENTREPRISE>/BUSINESS.md`
   - le trading (connaissance/journal) → `01_DASHBOARD/📈 Trading.md` et `30_INCOME_SOURCE/TRADING/53_STRATEGIES/` *(la zone Trading a été déplacée de `50_TRADING/` vers `30_INCOME_SOURCE/TRADING/`, numérotation interne 51-58 inchangée ; `30_INCOME_SOURCE/TRADING_OS/` est le code de la plateforme — repo GitHub séparé — et `30_INCOME_SOURCE/trading-operating-system/` un ancien projet non encore clarifié, voir note du 2026-12-20)*
   - la connaissance → `40_RESOURCES/KNOWLEDGE/` *(le zettelkasten `40_KNOWLEDGE/41_MOC/` prévu à la racine n'existe pas — voir note du 2026-12-20)*

Ne lis pas tout le vault : `NOW.md` et les `HANDOFF.md` existent précisément pour éviter ça.

## 2. Carte des dossiers

| Dossier | Rôle | Un agent peut… |
|---|---|---|
| `00_SYSTEM/` | Règles, schéma, contexte, définitions d'agents | lire ; proposer des modifications dans `50_INBOX` |
| `01_DASHBOARD/` | Cockpits Obsidian (Bases) | lire |
| `10_PERSONAL/11_JOURNAL/` | Vie personnelle, objectifs, planning, documents | lire (documents : **jamais** copier de données sensibles) |
| `10_PERSONAL/16_LIFE_PRIVATE/` | Originaux sensibles (identité, banque, paie, contrats) | **ne pas lire, ne pas copier, ne pas résumer** : s'appuyer sur les fiches `10_PERSONAL/11_JOURNAL/15_DOCUMENTS/` *(dossier prévu, pas encore créé)* |
| `20_PROJECTS/` | Projets (le code vit dans GitHub) — actuellement `ARCHIVED/`, `IDEAS/`, `PROJECTv1/` seulement | lire ; écrire `SESSIONS/`, `HANDOFF.md`, `TASKS.md` |
| `30_INCOME_SOURCE/` | Entreprises (ExponentValue, Trading, Oralec, Mercy, Shoe Commerce, Quality Center…), revenus | lire ; écrire dans `RESEARCH/` |
| `40_RESOURCES/` | Ressources brutes (livres, vidéos, repos, cours…) et sous-dossier `KNOWLEDGE/` pour la connaissance distillée | créer des fiches ressource |
| `50_INBOX/` | Capture | **écrire librement** (propositions, idées, rapports) |
| `60_ARCHIVE/` | Historique inactif | lire |
| `PLUGINS/`, `SKILLS/` | Outillage Claude Code (plugins, skills installés) — pas une zone de contenu Personal OS | lire ; ne pas y ranger de notes |

**N'existent pas encore** (mentionnés ailleurs dans la doc mais absents du disque, voir `00_SYSTEM/HANDOFF.md`) : `40_KNOWLEDGE/` en zone racine séparée (la connaissance vit pour l'instant sous `40_RESOURCES/KNOWLEDGE/`), `90_TEMPLATES/`, `10_PERSONAL/11_JOURNAL/15_DOCUMENTS/`.

## 3. Règles d'écriture

- **Toujours** partir d'un template de `90_TEMPLATES/` et respecter `00_SYSTEM/PROPERTY-SCHEMA.md`. *(Ce dossier n'existe pas encore — en son absence, repartir de la structure d'une note existante du même type.)*
- **Provenance obligatoire** sur tout contenu généré : `origin: ai`, `agent: <nom>`, `verified: false`.
- **Ne jamais supprimer** : archiver dans `60_ARCHIVE/` (Règle 10).
- **Ne jamais inventer** de faits sur Exhorte, ses finances ou ses trades. Si une info manque → la demander ou créer une question dans `50_INBOX/To-Process/`.
- Toute note importante doit être **reliée** à un contexte supérieur (projet, entreprise, MOC) — Règle 09.
- Fin de session : mettre à jour le `HANDOFF.md` concerné et créer une note de session (modèle : s'inspirer des notes existantes dans `SESSIONS/`, `90_TEMPLATES/Session.md` n'existe pas encore).

## 4. Conventions rapides

- Notes périodiques : `YYYY-MM-DD` (jour), `YYYY-Www` (semaine), `YYYY-Www-Www` (cycle 3 semaines), `YYYY-MM` (mois), `YYYY-Qn` (trimestre), `YYYY-Hn` (semestre).
- Fichiers d'ancrage en MAJUSCULES : `PROJECT.md`, `HANDOFF.md`, `TASKS.md`, `ROADMAP.md`, `BUSINESS.md`.
- Détails : `00_SYSTEM/NAMING-CONVENTIONS.md`, `00_SYSTEM/TAGGING-SYSTEM.md`, `00_SYSTEM/AI/AI-RULES.md`.

## 5. Protocole de session

Voir `00_SYSTEM/AI/AI-WORKFLOW.md` : **Start** (lire contexte) → **Work** → **End** (HANDOFF + session log + inbox).
