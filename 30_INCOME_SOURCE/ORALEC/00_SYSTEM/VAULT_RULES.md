---
title: "ORALEC — Règles du Vault"
type: company
domain: system
category: governance
status: active
validation_status: unverified
priority: critical
created: 2026-12-31
updated: 2026-12-31
source: "Cahier des charges ORALEC § 3, § 10, § 17 + AGENTS.md"
responsible_agent: orchestrator
review_required: true
origin: ai
agent: gemini
verified: false
tags:
  - oralec
  - system
  - rules
---

# Règles du Vault ORALEC

↑ [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/README|00_SYSTEM]] · [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/PERMISSIONS_POLICY|Permissions]]

## Règles absolues (non négociables)

1. **Aucune information inventée** — Jamais de prix, coordonnées, clients, références, qualifications, équipements disponibles, marges, performances, certifications ou contrats signés fictifs. Marquer explicitement `UNKNOWN` ou laisser le champ vide.
2. **Sécurité des secrets** — Aucun mot de passe, jeton ou clé API dans les notes Markdown.
3. **Données clients & financières** — Ne pas exposer inutilement des données personnelles ou bancaires ; le Vault n'est pas la base transactionnelle principale (rôle d'**ORALEC Operations**).
4. **Validation humaine obligatoire** — Toute modification juridique, financière, contractuelle, stratégique ou liée à une procédure de sécurité terrain exige une validation explicite d'Exhorte.
5. **Archiver au lieu de supprimer** — Déplacer les documents obsolètes dans `99_ARCHIVE/` (ou dans le `99_ARCHIVE/` du domaine). Aucune suppression massive par un agent.
6. **Traçabilité** — Toute information critique précise `source`, date de collecte/vérification, niveau de fiabilité, `validation_status` et responsable.
7. **Provenance IA** — Tout contenu généré par un agent porte `origin: ai`, `agent: <nom>`, `verified: false` (règle du vault `ebrain`).
8. **Séparation des projets numériques** — Ne jamais mélanger la documentation, les backlogs ou les décisions d'**ORALEC Website** et d'**ORALEC Operations**.
9. **Réglementation locale** — Ne jamais présenter une norme ou réglementation étrangère comme automatiquement applicable au Sénégal sans vérification.
10. **Source unique de vérité** — Éviter les doublons ; utiliser des liens internes Obsidian plutôt que recopier un contenu.

## Classification épistémique obligatoire

Dans tout document d'analyse, rapport ou fiche critique, qualifier les éléments avec l'étiquette adaptée :

| Étiquette | Signification |
|---|---|
| `FACT` | Information vérifiée avec source identifiable |
| `OBSERVATION` | Élément constaté directement (code, site, terrain, document) |
| `HYPOTHESIS` | Hypothèse de travail à confirmer |
| `PROPOSAL` | Proposition d'un agent ou collaborateur *(jamais une décision validée)* |
| `DECISION` | Décision explicitement validée par le responsable |
| `UNKNOWN` | Information manquante ou non vérifiée |
| `OUTDATED` | Information dépassée, conservée pour historique |

## Sécurité technique terrain

- Les recommandations documentaires des agents (`ELECTRICITY_AGENT`, `HVAC_AGENT`, `REFRIGERATION_AGENT`, `PLUMBING_AGENT`) **ne remplacent jamais** une validation par un professionnel qualifié avant intervention terrain.
- Les opérations électriques sous tension ne sont pas une pratique ordinaire.
- La pressurisation d'un circuit frigorifique à l'oxygène ou à l'air comprimé est strictement proscrite.
