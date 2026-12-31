---
title: "ORALEC — Registre des agents IA (source unique)"
type: company
domain: system
category: agents
status: active
validation_status: unverified
priority: critical
created: 2026-12-31
updated: 2026-12-31
source: "Cahier des charges ORALEC § 9"
responsible_agent: orchestrator
review_required: true
origin: ai
agent: gemini
verified: false
tags:
  - oralec
  - system
  - agents
---

# Registre des agents IA — ORALEC

↑ [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/README|00_SYSTEM]] · [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/AI_OPERATING_SYSTEM|AI OS]] · [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/PERMISSIONS_POLICY|Permissions]]

> [!important] Source unique de vérité
> Ce fichier est l'unique registre officiel des agents ORALEC (décision d'audit du 2026-12-31). Tous les agents sont initialement au **Niveau 1 (Lecture & analyse)** jusqu'à validation explicite d'Exhorte.

## Liste des 12 agents

| ID | Agent | Dossier | Mission principale | Niveau | Statut | Fiche `AGENT.md` |
|---|---|---|---|---|---|---|
| `orchestrator` | Orchestrator | `01_AGENTS/ORCHESTRATOR/` | Coordination générale, routage, synthèses, cohérence | N1 | Prévu (Phase 5) | *À créer en Phase 5* |
| `strategy_agent` | Strategy | `01_AGENTS/STRATEGY_AGENT/` | Stratégie, positionnement, concurrence, roadmap | N1 | Prévu (Phase 5) | *À créer en Phase 5* |
| `electricity_agent` | Electricity | `01_AGENTS/ELECTRICITY_AGENT/` | Documentation électrique, normes, procédures, matériel | N1 | Prévu (Phase 5) | *À créer en Phase 5* |
| `hvac_agent` | HVAC | `01_AGENTS/HVAC_AGENT/` | Climatisation, installation, maintenance, réfrigérants | N1 | Prévu (Phase 5) | *À créer en Phase 5* |
| `plumbing_agent` | Plumbing | `01_AGENTS/PLUMBING_AGENT/` | Plomberie, sanitaire, réseaux, diagnostic | N1 | Prévu (Phase 5) | *À créer en Phase 5* |
| `refrigeration_agent` | Refrigeration | `01_AGENTS/REFRIGERATION_AGENT/` | Froid commercial, chambres froides, réfrigération | N1 | Prévu (Phase 5) | *À créer en Phase 5* |
| `operations_agent` | Operations | `01_AGENTS/OPERATIONS_AGENT/` | Interventions, planning, techniciens, qualité, maintenance | N1 | Prévu (Phase 5) | *À créer en Phase 5* |
| `commercial_agent` | Commercial | `01_AGENTS/COMMERCIAL_AGENT/` | Offres, devis, prospection, CRM, `ORALEC_CARE` | N1 | Prévu (Phase 5) | *À créer en Phase 5* |
| `finance_agent` | Finance | `01_AGENTS/FINANCE_AGENT/` | Analyse financière, coûts, marges, trésorerie | N1 | Prévu (Phase 5) | *À créer en Phase 5* |
| `procurement_agent` | Procurement | `01_AGENTS/PROCUREMENT_AGENT/` | Fournisseurs, prix sourcés, achats, stocks | N1 | Prévu (Phase 5) | *À créer en Phase 5* |
| `website_agent` | Website | `01_AGENTS/WEBSITE_AGENT/` | Suivi du site vitrine, repo GitHub, SEO, bugs | N1 | Prévu (Phase 5) | *À créer en Phase 5* |
| `platform_agent` | Platform | `01_AGENTS/PLATFORM_AGENT/` | Conception & suivi d'**ORALEC Operations** | N1 | Prévu (Phase 5) | *À créer en Phase 5* |

## Déploiement recommandé (progressif)

1. **Vague 1 :** `orchestrator`, `website_agent`, `platform_agent`, `procurement_agent`
2. **Vague 2 :** `electricity_agent`, `hvac_agent`, `plumbing_agent`, `refrigeration_agent`
3. **Vague 3 :** `strategy_agent`, `commercial_agent`, `operations_agent`, `finance_agent`
