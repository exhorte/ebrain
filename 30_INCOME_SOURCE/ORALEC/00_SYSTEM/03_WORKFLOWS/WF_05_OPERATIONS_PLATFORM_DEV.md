---
title: "Workflow 5 — Développement d'ORALEC Operations"
type: procedure
domain: platform
category: workflow
status: active
validation_status: unverified
priority: high
created: 2026-12-31
updated: 2026-12-31
source: "Cahier des charges ORALEC § 8 et § 15"
responsible_agent: platform_agent
review_required: true
origin: ai
agent: gemini
verified: false
tags:
  - oralec
  - workflow
  - platform
---

# Workflow 5 — Développement d'ORALEC Operations (`02_ORALEC_OPERATIONS`)

↑ [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/README|00_SYSTEM]] · [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/02_TEMPLATES/TEMPLATE_FEATURE_SPECIFICATION|Template feature spec]]

## Étapes

1. **Identifier** le problème métier concret à résoudre.
2. **Documenter** le besoin dans `10_DIGITAL_ECOSYSTEM/02_ORALEC_OPERATIONS/`.
3. **Définir** les utilisateurs concernés et leurs permissions.
4. **Définir** les règles métier exactes.
5. **Étudier** les dépendances entre modules (CRM, devis, facturation, interventions, etc.).
6. **Définir** la fonctionnalité via [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/02_TEMPLATES/TEMPLATE_FEATURE_SPECIFICATION|TEMPLATE_FEATURE_SPECIFICATION]].
7. **Évaluer** la priorité (alignée sur les phases 1 → 4 de la plateforme).
8. **Ajouter** au `FEATURE_BACKLOG.md`.
9. **Développer** uniquement après validation humaine.
10. **Tester** selon les critères d'acceptation.
11. **Documenter** l'architecture et les décisions (`ARCHITECTURE_DECISIONS/`).
12. **Mettre à jour** `PROJECT_STATUS.md`, `CHANGELOG.md` et `DEVELOPMENT_DASHBOARD.md`.
