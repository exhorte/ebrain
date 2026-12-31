---
title: "Workflow 1 — Nouvelle information"
type: procedure
domain: system
category: workflow
status: active
validation_status: unverified
priority: high
created: 2026-12-31
updated: 2026-12-31
source: "Cahier des charges ORALEC § 15"
responsible_agent: orchestrator
review_required: true
origin: ai
agent: gemini
verified: false
tags:
  - oralec
  - workflow
---

# Workflow 1 — Nouvelle information

↑ [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/README|00_SYSTEM]] · [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/KNOWLEDGE_MANAGEMENT|Knowledge Management]]

## Étapes

1. **Déposer** l'information brute dans `90_INBOX/RAW_INFORMATION/` (ou `DOCUMENTS_TO_PROCESS/`).
2. **Identifier** le domaine concerné (`02_COMPANY`, `04_BUSINESS_DOMAINS`, `05_COMMERCIAL`, etc.).
3. **Vérifier** la source, la date et le niveau de fiabilité (`FACT`, `OBSERVATION`, `HYPOTHESIS`, `UNKNOWN`).
4. **Déterminer** le document de destination selon [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/KNOWLEDGE_MANAGEMENT|Knowledge Management]].
5. **Mettre à jour** (ou créer depuis un template de `00_SYSTEM/02_TEMPLATES/`) le document concerné en respectant les [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/PERMISSIONS_POLICY|permissions]].
6. **Ajouter** les liens internes Obsidian (chemin complet `30_INCOME_SOURCE/ORALEC/...`).
7. **Enregistrer** l'activité dans `00_SYSTEM/05_LOGS/` et mettre à jour [[30_INCOME_SOURCE/ORALEC/01_HOME/AGENT_ACTIVITY|AGENT_ACTIVITY]].
