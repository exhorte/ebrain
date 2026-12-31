---
title: "ORALEC — Politique de permissions"
type: company
domain: system
category: security
status: active
validation_status: unverified
priority: critical
created: 2026-12-31
updated: 2026-12-31
source: "Cahier des charges ORALEC § 10.3 et § 17"
responsible_agent: orchestrator
review_required: true
origin: ai
agent: gemini
verified: false
tags:
  - oralec
  - system
  - permissions
  - security
---

# Politique de permissions

↑ [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/README|00_SYSTEM]] · [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/01_AGENTS/AGENT_REGISTRY|Registre des agents]]

## Règle par défaut

Tout agent démarre au **Niveau 1 (Lecture & analyse)**. Toute montée en Niveau 2 ou Niveau 3 nécessite une validation explicite d'Exhorte enregistrée dans le registre des décisions.

## Matrice de permissions par zone

| Zone | Lecture | Proposition (`AGENT_INBOX`) | Écriture directe (N2) | Validation humaine requise |
|---|---|---|---|---|
| `00_SYSTEM/` (règles, permissions, schéma) | Tous | Tous | Interdit sans accord | **Oui (toujours)** |
| `00_SYSTEM/05_LOGS/` | Tous | — | Oui (ajout de son propre log) | Non |
| `01_HOME/` | Tous | Tous | Orchestrateur (synthèses `unverified`) | Sur priorités & décisions |
| `02_COMPANY/LEGAL_ADMINISTRATION/` | Selon besoin | Tous | **Interdit** | **Oui (toujours)** |
| `02_COMPANY/IDENTITY/` & `POLICIES/` | Tous | Strategy / Orchestrator | **Interdit** | **Oui (toujours)** |
| `03_BUSINESS_STRATEGY/STRATEGIC_DECISIONS/` | Tous | Strategy / Orchestrator | **Interdit** pour `DECISION` | **Oui (toujours)** |
| `04_BUSINESS_DOMAINS/*` | Tous | Agent du domaine | Drafts `unverified` (N2) | **Oui pour `SAFETY` & `STANDARDS`** |
| `05_COMMERCIAL/` | Tous | Commercial / Strategy | Drafts `unverified` | **Oui pour prix & contrats** |
| `06_OPERATIONS/` | Tous | Operations | Drafts `unverified` | **Oui pour procédures terrain** |
| `07_TOOLS_AND_EQUIPMENT/` | Tous | Procurement / Domaines | Fiches `unverified` | **Oui pour achats** |
| `08_FINANCE/` | Restreint | Finance | **Interdit** sur données validées | **Oui (toujours)** |
| `09_HUMAN_RESOURCES/` | Restreint | Operations / Strategy | **Interdit** | **Oui (toujours)** |
| `10_DIGITAL_ECOSYSTEM/01_WEBSITE/` | Tous | Website | Docs & suivi (N2) | **Oui avant déploiement prod** |
| `10_DIGITAL_ECOSYSTEM/02_ORALEC_OPERATIONS/` | Tous | Platform | Specs & suivi (N2) | **Oui sur architecture & MVP** |
| `11_CUSTOMERS_AND_PARTNERS/` | Restreint | Commercial / Procurement | Fiches fournisseurs `unverified` | **Oui pour données clients** |
| `12_RESEARCH_AND_INTELLIGENCE/` | Tous | Tous | Notes de recherche `unverified` | Sur revue |
| `90_INBOX/` | Tous | Tous | Oui (dépôt libre) | — |
| `99_ARCHIVE/` | Tous | — | Archivage sur accord | **Suppression interdite** |

## Interdictions absolues (tous niveaux)

- Supprimer des documents validés ou archiver en masse sans autorisation.
- Modifier un document marqué `validation_status: verified` sans créer une proposition ou incrémenter une revue.
- Enregistrer un mot de passe, jeton, clé API ou donnée bancaire sensible.
- Déployer automatiquement en production sur le site web ou la future plateforme.
- Transformer une `PROPOSAL` en `DECISION` sans validation humaine.
