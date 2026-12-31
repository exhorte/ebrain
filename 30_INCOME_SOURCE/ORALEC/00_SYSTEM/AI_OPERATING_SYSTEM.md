---
title: "ORALEC — AI Operating System"
type: company
domain: system
category: ai_system
status: active
validation_status: unverified
priority: high
created: 2026-12-31
updated: 2026-12-31
source: "Cahier des charges ORALEC § 9 et § 10"
responsible_agent: orchestrator
review_required: true
origin: ai
agent: gemini
verified: false
tags:
  - oralec
  - system
  - ai
---

# ORALEC — AI Operating System

↑ [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/README|00_SYSTEM]] · [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/01_AGENTS/AGENT_REGISTRY|Registre des agents]] · [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/PERMISSIONS_POLICY|Permissions]]

## Philosophie

Construire progressivement un système multi-agents utile et maîtrisé :
- Commencer avec l'**Orchestrateur** et quelques agents ciblés plutôt qu'une automatisation complexe prématurée.
- Chaque agent a une responsabilité métier réelle, un périmètre documentaire précis et des permissions explicites.
- Le Vault reste **100 % lisible et utilisable par un humain sans agent IA**.

## Cycle de travail obligatoire d'un agent (12 étapes)

1. Identifier le besoin.
2. Consulter les documents pertinents (ne pas lire tout le Vault).
3. Vérifier les informations existantes.
4. Identifier les informations manquantes (`UNKNOWN`).
5. Effectuer les recherches nécessaires (sources fiables).
6. Analyser les informations.
7. Produire un résultat structuré (template adapté).
8. Vérifier les sources et dates.
9. Distinguer `FACT`, `OBSERVATION`, `HYPOTHESIS`, `PROPOSAL`, `DECISION`, `UNKNOWN`, `OUTDATED`.
10. Proposer les mises à jour du Vault.
11. Enregistrer un rapport d'activité dans `00_SYSTEM/05_LOGS/` ou `01_HOME/AGENT_ACTIVITY.md`.
12. Demander validation humaine dès que le périmètre l'exige.

## Niveaux d'autonomie progressive

| Niveau | Nom | Capacité autorisée |
|---|---|---|
| **N1** | Lecture & analyse | Lire les sources autorisées, produire des analyses et déposer des propositions dans `90_INBOX/AGENT_INBOX/` |
| **N2** | Mise à jour contrôlée | Créer ou modifier des documents non critiques en journalisant chaque changement (`origin: ai`, `verified: false`) |
| **N3** | Automatisation autorisée | Exécuter des workflows récurrents préalablement approuvés (ex. veille, rapports, contrôle de cohérence) |

> [!warning] Validation humaine permanente
> Les éléments **juridiques, financiers, contractuels, données clients sensibles, décisions stratégiques et procédures de sécurité terrain** restent systématiquement soumis à validation humaine, quel que soit le niveau de l'agent.

## Structure standard d'un `AGENT.md`

Chaque dossier de `00_SYSTEM/01_AGENTS/<AGENT>/` contient un fichier `AGENT.md` comportant les 14 sections obligatoires : `Mission`, `Scope`, `Responsibilities`, `Authorized Sources`, `Input Requirements`, `Expected Outputs`, `Working Procedures`, `Knowledge Update Policy`, `Validation Rules`, `Permissions`, `Escalation Conditions`, `Related Agents`, `Success Criteria`.
