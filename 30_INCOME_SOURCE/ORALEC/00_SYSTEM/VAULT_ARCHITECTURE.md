---
title: "ORALEC — Architecture du Vault"
type: company
domain: system
category: architecture
status: active
validation_status: unverified
priority: critical
created: 2026-12-31
updated: 2026-12-31
source: "Cahier des charges ORALEC § 3 et § 4"
responsible_agent: orchestrator
review_required: true
origin: ai
agent: gemini
verified: false
tags:
  - oralec
  - system
  - architecture
---

# Architecture du Vault ORALEC

↑ [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/README|00_SYSTEM]] · [[30_INCOME_SOURCE/ORALEC/01_HOME/DASHBOARD|Dashboard]]

## Principes structurants

1. **Organisation par domaine métier** — Électricité, Climatisation, Froid/Réfrigération et Plomberie disposent chacun d'un espace autonome sous `04_BUSINESS_DOMAINS/`.
2. **Séparation connaissance / exécution** — Les fiches techniques et procédures sont distinctes des offres, clients, devis, interventions, tâches et données financières.
3. **Deux actifs numériques indépendants** — `01_WEBSITE/` (site vitrine) et `02_ORALEC_OPERATIONS/` (future plateforme de gestion centrale) sont suivis séparément dans `10_DIGITAL_ECOSYSTEM/`.
4. **Orienté agents IA** — Chaque agent dispose de son périmètre, ses sources, ses permissions et ses règles de validation dans `00_SYSTEM/01_AGENTS/`.
5. **Traçabilité et honnêteté factuelle** — Aucune donnée inventée ; tout fait critique porte sa source, sa date et son statut de validation.
6. **Lisible sans plugin** — Aucun plugin communautaire n'est activé actuellement dans `.obsidian/community-plugins.json` ; le Vault fonctionne en pur Markdown + propriétés YAML.

## Carte des zones

| Zone | Rôle |
|---|---|
| `00_SYSTEM/` | Gouvernance, règles, métadonnées, agents IA, templates, workflows, logs |
| `01_HOME/` | Cockpit de pilotage quotidien et hebdomadaire |
| `02_COMPANY/` | Identité, juridique/admin, organisation, politiques, historique |
| `03_BUSINESS_STRATEGY/` | Modèle économique, marché, concurrence, SWOT, objectifs, risques, décisions, roadmap |
| `04_BUSINESS_DOMAINS/` | 4 métiers autonomes : `01_ELECTRICITY/`, `02_AIR_CONDITIONING/`, `03_REFRIGERATION/`, `04_PLUMBING/` |
| `05_COMMERCIAL/` | Stratégie de vente, segments, offres, `ORALEC_CARE/`, devis et propositions |
| `06_OPERATIONS/` | Modèle opérationnel, interventions, projets d'installation, maintenance, qualité, sécurité |
| `07_TOOLS_AND_EQUIPMENT/` | Inventaire maître des outils, priorités d'achat (P0–P3), EPI, véhicules |
| `08_FINANCE/` | Modèle financier, revenus, charges, factures, paiements, fiscalité, rentabilité |
| `09_HUMAN_RESOURCES/` | Équipe, fiches de poste, compétences, formations, recrutement |
| `10_DIGITAL_ECOSYSTEM/` | Stratégie numérique, `01_WEBSITE/` et `02_ORALEC_OPERATIONS/` |
| `11_CUSTOMERS_AND_PARTNERS/` | Base clients, fournisseurs, sous-traitants, partenariats |
| `12_RESEARCH_AND_INTELLIGENCE/` | Veille marché, concurrence, technique, réglementaire et fournisseurs |
| `13_PROJECT_MANAGEMENT/` | Registre des projets, tâches, décisions, réunions, rapports |
| `14_DOCUMENTATION_AND_RESOURCES/` | Manuels, documentation fabricant, normes, supports de formation, formulaires |
| `15_REPORTS_AND_ANALYTICS/` | Rapports quotidiens, hebdomadaires, mensuels, métier et analyses IA |
| `90_INBOX/` | Capture brute, documents à traiter, recherches à relire, inbox des agents |
| `99_ARCHIVE/` | Historique, anciens projets, documents obsolètes *(ne jamais supprimer)* |

## Décision d'audit (2026-12-31)

- Les 50 fichiers de l'ancien dossier `ORALEC/` présents dans Git `HEAD` (logos officiels, `oralec.pdf`, `oralec.pptx`, `PLAN_SITE_ORALEC.md`, `ETAT_REFONTE_ORALEC.md`, `Feanor.md`, etc.) n'ont **pas** été restaurés sur le disque (décision d'Exhorte : reconstruction propre à neuf). Ils restent récupérables via l'historique Git si nécessaire.
- `AGENT_REGISTRY.md` a une **source unique de vérité** : [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/01_AGENTS/AGENT_REGISTRY|00_SYSTEM/01_AGENTS/AGENT_REGISTRY.md]].
