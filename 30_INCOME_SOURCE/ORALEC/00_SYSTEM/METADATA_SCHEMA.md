---
title: "ORALEC — Schéma de métadonnées YAML"
type: company
domain: system
category: standards
status: active
validation_status: unverified
priority: critical
created: 2026-12-31
updated: 2026-12-31
source: "Cahier des charges ORALEC § 6.6 et § 11 + AGENTS.md"
responsible_agent: orchestrator
review_required: true
origin: ai
agent: gemini
verified: false
tags:
  - oralec
  - system
  - metadata
---

# Schéma de métadonnées YAML

↑ [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/README|00_SYSTEM]] · [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/NAMING_CONVENTIONS|Nommage]]

## Frontmatter standard (tous documents importants)

```yaml
---
title: "Titre lisible du document"
type: technical_documentation
domain: electricity
category: installation
status: draft
validation_status: unverified
priority: high
created: 2026-12-31
updated: 2026-12-31
source: ""
responsible_agent: electricity_agent
review_required: true
origin: ai          # requis par AGENTS.md du vault parent
agent: gemini       # nom de l'agent ayant généré la note
verified: false     # passe à true uniquement après validation humaine
tags:
  - oralec
  - electricity
  - installation
---
```

## Valeurs autorisées — `type`

`company` · `strategy` · `technical_documentation` · `equipment` · `procedure` · `service` · `supplier` · `customer` · `project` · `decision` · `report` · `research` · `financial` · `development` · `task` · `meeting`

## Valeurs autorisées — `domain`

`system` · `company` · `strategy` · `electricity` · `air_conditioning` · `refrigeration` · `plumbing` · `commercial` · `operations` · `equipment` · `finance` · `hr` · `website` · `platform` · `customers` · `research` · `projects` · `resources` · `reporting`

## Valeurs autorisées — statuts

| Propriété | Valeurs |
|---|---|
| `status` | `draft` · `active` · `planned` · `in_progress` · `blocked` · `completed` · `archived` · `outdated` |
| `validation_status` | `unverified` · `pending_review` · `verified` · `rejected` · `outdated` |
| `priority` | `critical` (`P0`) · `high` (`P1`) · `medium` (`P2`) · `low` (`P3`) |
| `confidence` *(optionnel)* | `high` · `medium` · `low` · `unknown` |

## Schéma spécifique — `equipment` (§ 6.6)

```yaml
---
type: equipment
name: ""
category: ""
domain: ""
priority: P0
status: unknown           # available | to_purchase | ordered | maintenance | out_of_service | to_replace | unknown
purchase_status: not_purchased
estimated_price:
actual_price:
currency: XOF
supplier: ""
manufacturer: ""
model: ""
serial_number: ""
purchase_date:
condition: unknown
assigned_to: ""
last_inspection:
next_maintenance:
source: ""
validation_status: unverified
origin: ai
agent: gemini
verified: false
---
```

> **Règle :** ne jamais renseigner `estimated_price`, `actual_price`, `serial_number` ou `purchase_date` sans source vérifiée.
