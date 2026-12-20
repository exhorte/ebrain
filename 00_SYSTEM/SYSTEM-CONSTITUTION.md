---
type: system
title: Constitution du système
status: stable
version: 1.0
created: 2026-09-26
updated: 2026-09-26
review: 2026-12-31
tags:
  - topic/productivity
---

# 📜 SYSTEM CONSTITUTION

> Comment fonctionne mon cerveau numérique ?

Ce document est la loi du Personal OS. Tout le reste (dossiers, templates, dashboards, agents) en découle.
En cas de doute sur « où mettre quoi » ou « comment faire », la constitution tranche.

## Principes fondateurs

1. **Local-first** — les données vivent sur ma machine, en Markdown. Aucun outil ne les possède.
2. **Markdown = source de vérité** — Obsidian est une interface, le dashboard web aussi. Les fichiers restent.
3. **Propriétés > dossiers** — les dossiers donnent une adresse, les propriétés YAML donnent le sens (voir [[PROPERTY-SCHEMA]]).
4. **Simple d'abord** — un système que j'utilise vaut mieux qu'un système parfait que j'évite.
5. **L'IA est une couche, pas le propriétaire** — les agents lisent et proposent ; je valide.

## Les 10 règles

### Rule 01 — Capture first. Organize later.
Toute idée, lien, pensée ou document va d'abord dans `50_INBOX/` *(anciennement `70_INBOX/`, renommé par Exhorte — voir `00_SYSTEM/HANDOFF.md` du 2026-12-20)*. On ne classe jamais au moment de capturer.

### Rule 02 — One note = one purpose.
Une note répond à une seule question ou porte une seule idée. Si elle en porte deux, on la découpe.

### Rule 03 — Projects have outcomes.
Un projet a un résultat vérifiable (`outcome`) et une fin. Sans outcome, c'est une idée (`20_PROJECTS/IDEAS/`) ou une Area.

### Rule 04 — Areas have no end date.
Les responsabilités continues (santé, finances, université, ExponentValue) n'ont pas de date de fin. On les entretient, on ne les « termine » pas.

### Rule 05 — Resources are not knowledge.
Une vidéo, un livre, un repo sont des **ressources** (`40_RESOURCES/`). Ils ne deviennent **connaissance** qu'après avoir été étudiés, distillés et reformulés avec mes mots. *(Au 2026-12-20, le sous-dossier `40_RESOURCES/KNOWLEDGE/` existe mais la zone séparée `40_KNOWLEDGE/` imaginée à la conception n'a jamais été créée — la distinction ressource/connaissance n'est donc pas encore matérialisée par deux zones distinctes. Décision à prendre, voir `50_INBOX/To-Process/`.)*

### Rule 06 — Code belongs to GitHub.
Le code vit dans les repositories. Le vault garde la vision, l'architecture, les décisions, la roadmap, la recherche, la documentation et les sessions.

### Rule 07 — Obsidian stores context, decisions and knowledge.
Le vault est la mémoire du *pourquoi* : contexte, décisions (avec alternatives rejetées), connaissances.

### Rule 08 — AI-generated information must have provenance.
Tout contenu produit par une IA porte `origin: ai`, `agent: <nom>` et `verified: false` jusqu'à ma validation.

### Rule 09 — Nothing important exists without a link to a higher-level context.
Chaque note importante est reliée à un projet, une entreprise, un objectif ou une MOC. Une note orpheline est une note perdue.

### Rule 10 — Archive instead of deleting.
On ne supprime pas : on archive dans `60_ARCHIVE/` *(anciennement `80_ARCHIVE/`)*. L'historique a de la valeur.

## Rituels obligatoires

| Fréquence | Rituel | Durée |
|---|---|---|
| Chaque jour | Note du jour + Top 3 + vider l'inbox | 10 min |
| Chaque semaine | Revue hebdomadaire ([[Weekly-Review-Checklist]]) | 45 min |
| Tous les 3 semaines | Bilan du cycle | 30 min |
| Chaque mois | Revue mensuelle ([[Monthly-Review-Checklist]]) | 1 h |
| Chaque trimestre | Revue trimestrielle + mise à jour de [[NOW]] | 2 h |

## Amendements

Toute modification de cette constitution est une **décision** : elle est documentée dans `40_KNOWLEDGE/45_DECISIONS/` *(zone non créée, voir Rule 05 ci-dessus)* et la version ci-dessus est incrémentée.

| Version | Date | Changement |
|---|---|---|
| 1.0 | 2026-09-26 | Version initiale (PARA + Johnny.Decimal + Zettelkasten + MOC + Bases + AI Memory) |
| 1.0 | 2026-12-20 | Correction des chemins cités (Rules 01, 05, 10) après la renumérotation réelle du vault par Exhorte ; pas un amendement de fond, pas de montée de version — voir `00_SYSTEM/HANDOFF.md`. |
