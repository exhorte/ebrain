---
title: "ORALEC — Conventions de nommage"
type: company
domain: system
category: standards
status: active
validation_status: unverified
priority: high
created: 2026-12-31
updated: 2026-12-31
source: "Cahier des charges ORALEC § 4 et § 11"
responsible_agent: orchestrator
review_required: true
origin: ai
agent: gemini
verified: false
tags:
  - oralec
  - system
  - naming
---

# Conventions de nommage

↑ [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/README|00_SYSTEM]] · [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/METADATA_SCHEMA|Schéma de métadonnées]]

## Langue

| Élément | Langue |
|---|---|
| Dossiers structurants, fichiers d'ancrage, propriétés YAML, valeurs d'enum | **Anglais** (`UPPER_SNAKE_CASE` pour dossiers et ancres, `snake_case` pour YAML) |
| Documentation, procédures, rapports, contenu métier | **Français** |

## Modèles de noms de fichiers

| Type | Modèle | Exemple |
|---|---|---|
| Dossier numéroté | `NN_NAME/` | `04_BUSINESS_DOMAINS/` |
| Fichier d'ancrage / gouvernance | `UPPER_SNAKE_CASE.md` | `BRAND_GUIDELINES.md`, `AGENT.md` |
| Note périodique / log / réunion | `YYYY-MM-DD <Titre>.md` | `2026-12-31 Weekly Report.md` |
| Décision | `DEC-YYYY-NNN - <Titre>.md` | `DEC-2026-001 - Separation Website Operations.md` |
| Fiche équipement | `EQ-<DOM>-NNN - <Nom>.md` | `EQ-ELEC-001 - Multimetre numerique.md` |
| Fiche fournisseur | `SUP-<Nom>.md` | `SUP-Fournisseur-Dakar.md` |
| Bug | `BUG-NNN - <Titre>.md` | `BUG-001 - Titre en doublon.md` |
| Rapport d'agent | `YYYY-MM-DD <agent> - <Sujet>.md` | `2026-12-31 website_agent - Audit repo.md` |
| Archive | déplacer vers `99_ARCHIVE/` (sans supprimer) | — |

## Codes de domaines (`<DOM>`)

| Code | Domaine |
|---|---|
| `ELEC` | `01_ELECTRICITY` |
| `HVAC` | `02_AIR_CONDITIONING` |
| `REFR` | `03_REFRIGERATION` |
| `PLMB` | `04_PLUMBING` |
| `GEN` | Transversal / général |
| `PPE` | Équipements de protection individuelle |
| `VEH` | Véhicules et transport |

## Liens internes

Toujours utiliser le chemin complet depuis la racine du vault `ebrain` pour éviter les collisions avec les autres dossiers (`00_SYSTEM`, `90_INBOX`, `99_ARCHIVE`, `DASHBOARD`) :
`[[30_INCOME_SOURCE/ORALEC/01_HOME/DASHBOARD|Dashboard ORALEC]]`
