---
title: "ORALEC — Gestion des connaissances"
type: company
domain: system
category: knowledge_management
status: active
validation_status: unverified
priority: high
created: 2026-12-31
updated: 2026-12-31
source: "Cahier des charges ORALEC § 3, § 10, § 14"
responsible_agent: orchestrator
review_required: true
origin: ai
agent: gemini
verified: false
tags:
  - oralec
  - system
  - knowledge
---

# Gestion des connaissances (Knowledge Management)

↑ [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/README|00_SYSTEM]] · [[30_INCOME_SOURCE/ORALEC/00_SYSTEM/METADATA_SCHEMA|Schéma de métadonnées]]

## Cycle de vie d'une connaissance

```text
90_INBOX/ → Analyse & vérification → Note structurée (draft / unverified)
         → Revue humaine ou technique → Validée (verified) → Maintenue ou 99_ARCHIVE/
```

## Distinction stricte entre types de contenus

| Nature | Dossier cible | Exemple |
|---|---|---|
| Information brute non triée | `90_INBOX/RAW_INFORMATION/` | Capture rapide, note brute, PDF reçu |
| Recherche & veille | `12_RESEARCH_AND_INTELLIGENCE/` | Étude fournisseur Dakar, norme NS 01-001 |
| Connaissance technique durable | `04_BUSINESS_DOMAINS/<domaine>/` | Fiche composant, diagnostic, méthode |
| Procédure opérationnelle (SOP) | `04_BUSINESS_DOMAINS/<domaine>/.../PROCEDURES/` ou `06_OPERATIONS/` | Checklist mise en service split |
| Offre / prix / commercial | `05_COMMERCIAL/` | Plan `ORALEC_CARE`, grille tarifaire validée |
| Décision validée | `03_BUSINESS_STRATEGY/STRATEGIC_DECISIONS/` ou `13_PROJECT_MANAGEMENT/DECISIONS/` | Choix d'architecture, positionnement |
| Exécution / rapports | `06_OPERATIONS/`, `13_PROJECT_MANAGEMENT/`, `15_REPORTS_AND_ANALYTICS/` | Rapport d'intervention, bilan mensuel |

## Qualité des sources

Par ordre de priorité décroissante :
1. Textes officiels et organismes de normalisation (ex. ASN / normes sénégalaises, normes IEC/NF citées explicitement comme étrangères ou transposées).
2. Documentation fabricant et fiches techniques officielles.
3. Devis, catalogues et tarifs datés de fournisseurs identifiables au Sénégal.
4. Retours d'expérience terrain documentés par ORALEC.
5. Articles techniques secondaires (à croiser avant de classer en `FACT`).

## Règles de révision

- Chaque document critique (`validation_status: unverified`) apparaît dans la liste de vérification du tableau de bord ou de la revue hebdomadaire (`01_HOME/WEEKLY_REVIEW.md`).
- Lorsqu'une information change, mettre à jour `updated`, conserver la trace dans l'historique ou archiver la version précédente si le changement est structurant.
