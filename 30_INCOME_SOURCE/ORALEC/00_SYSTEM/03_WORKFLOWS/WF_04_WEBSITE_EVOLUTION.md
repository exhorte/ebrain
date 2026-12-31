---
title: "Workflow 4 — Évolution du site web (ORALEC Website)"
type: procedure
domain: website
category: workflow
status: active
validation_status: unverified
priority: high
created: 2026-12-31
updated: 2026-12-31
source: "Cahier des charges ORALEC § 7 et § 15"
responsible_agent: website_agent
review_required: true
origin: ai
agent: gemini
verified: false
tags:
  - oralec
  - workflow
  - website
---

# Workflow 4 — Évolution du site web (`01_WEBSITE`)

↑ [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/README|00_SYSTEM]] · [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/02_TEMPLATES/TEMPLATE_DEVELOPMENT_UPDATE|Template dev update]]

## Étapes

1. **Identifier** la modification (contenu, bug, SEO, design, fonctionnalité).
2. **Examiner** le code existant (`https://github.com/exhorte/oralec`).
3. **Vérifier** la cohérence avec la documentation dans `10_DIGITAL_ECOSYSTEM/01_WEBSITE/`.
4. **Documenter** le besoin (feature spec ou bug report).
5. **Préparer** la modification dans une branche dédiée *(jamais directement en production par un agent)*.
6. **Tester** (`tsc`, `eslint`, `build`, responsive mobile, liens).
7. **Valider** par Exhorte.
8. **Déployer** sur Vercel.
9. **Mettre à jour** `CHANGELOG.md`, `DEPLOYMENT_HISTORY.md` et `DEVELOPMENT_DASHBOARD.md`.
