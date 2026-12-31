---
title: "Workflow 3 — Achat d'équipement"
type: procedure
domain: equipment
category: workflow
status: active
validation_status: unverified
priority: high
created: 2026-12-31
updated: 2026-12-31
source: "Cahier des charges ORALEC § 6 et § 15"
responsible_agent: procurement_agent
review_required: true
origin: ai
agent: gemini
verified: false
tags:
  - oralec
  - workflow
  - procurement
---

# Workflow 3 — Achat d'équipement

↑ [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/README|00_SYSTEM]] · [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/02_TEMPLATES/TEMPLATE_EQUIPMENT_SHEET|Template équipement]]

## Étapes

1. **Identifier** le besoin opérationnel (outil manquant, remplacement, EPI, projet).
2. **Vérifier** l'inventaire maître dans `07_TOOLS_AND_EQUIPMENT/`.
3. **Déterminer** la priorité (`P0` Critique → `P3` Faible). *Les outils de sécurité `P0` passent avant toute intervention concernée.*
4. **Rechercher** les fournisseurs réels (prioritairement au Sénégal).
5. **Comparer** les prix sourcés et datés (en `XOF`, sans prix fictif).
6. **Évaluer** les caractéristiques techniques et de sécurité (ex. catégorie CAT, fluides compatibles).
7. **Préparer** une proposition d'achat (`PROPOSAL`) dans `90_INBOX/AGENT_INBOX/` ou `06_OPERATIONS/09_PURCHASING/`.
8. **Faire valider** l'achat par Exhorte *(validation humaine obligatoire)*.
9. **Mettre à jour** la fiche équipement et `PURCHASE_HISTORY/` après acquisition.
