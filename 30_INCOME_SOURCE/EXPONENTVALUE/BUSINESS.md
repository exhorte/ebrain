---
type: business
title: ExponentValue
aliases:
  - ExponentValue
status: active
stage: building
domain: business
priority: high
website: "https://exponentvalue.com/"
created: 2026-09-26
updated: 2026-11-14
review: 2026-10-31
---

# 🏢 ExponentValue

> Focus n°1 de [[NOW]]. **ExponentValue conçoit des systèmes métier intelligents (applications, automatisation, IA) qui transforment les problèmes opérationnels des TPME et PME en valeur mesurable.** *(proposition issue de la discussion de repositionnement du 2026-10-25 — à valider par Exhorte)*

> **Site** : la V2 de https://exponentvalue.com/ est en ligne depuis le 2026-11-13 et se déploie automatiquement à chaque push sur `main` du dépôt `exhorte/exponent.com` — état et reste à faire : [[30_INCOME_SOURCE/EXPONENTVALUE/PROJECTS/exponentvalue-web/HANDOFF|HANDOFF exponentvalue-web]].

## Mission
*(proposition)* Transformer les problèmes opérationnels des entreprises en systèmes intelligents qui créent une valeur mesurable. Signature : **Multiply what matters.** → [[ExponentValue-Vision]] · [[Positionnement-et-Marque]]

## Offre
- **Produits** : portefeuille cible, aucun produit documenté comme disponible → [[Catalogue-Produits]] · [[Exponent-Business-Value-Scan]] · [[Exponent-Reconcile]] · [[Exponent-Flow]] · [[Exponent-Docs]] · [[ExponentOS]] (`PRODUCTS/`)
- **Services** : méthode [[Methode-EXPONENT]] (`SERVICES/`)
- **Offres commerciales** : [[Parcours-Offres]] — Value Scan → Value Blueprint → Value Build → Value Operations (`OFFERS/`)

## Clients cibles
TPME, PME et entreprises individuelles. **Marché géographique et langue : à trancher** ([[2026-10-25 EV - Questions ouvertes]]). Analyse : [[Marche-et-Concurrence]] · entretiens : [[Guide-Entretiens-Clients]]. Fiches clients dans `CLIENTS/` (template **Person**).

## Modèle économique
Sur mesure d'abord (diagnostic, conception, développement), puis produits standardisés et revenus récurrents d'exploitation. Prix et marges à définir → [[Modele-Economique]].

## Stratégie, plan, objectifs
[[ExponentValue-Strategy]] · [[Principes-Directeurs]] · [[Priorisation-Produits]] · [[Risques]] · [[Plan-12-Mois]] · [[Objectifs-OKR]] · [[Hypotheses-a-Valider]]

## Décisions en attente
[[2026-10-25 Décision - Repositionnement Business Systems]] · [[2026-10-25 Décision - Premier produit]] · [[2026-10-25 Décision - Rôle d'ExponentOS et des agents]] — et les 10 décisions de [[ANALYSE-2026-10-25]] §6.

## Organisation du dossier
| Dossier | Contenu |
|---|---|
| `COMPANY/` | [[Company-Profile]] — identité de l'entreprise |
| `VISION/` | [[ExponentValue-Vision]] · [[Positionnement-et-Marque]] |
| `STRATEGY/` | [[ExponentValue-Strategy]] · [[Principes-Directeurs]] · [[Plan-12-Mois]] · [[Objectifs-OKR]] · [[Priorisation-Produits]] · [[Risques]] |
| `DECISIONS/` | Décisions D1-D3 (statut `proposed`) |
| `OFFERS/` `PRODUCTS/` `SERVICES/` | Ce qu'on vend : [[Parcours-Offres]], [[Catalogue-Produits]], [[Methode-EXPONENT]] |
| `CLIENTS/` `SALES/` `MARKETING/` | Qui achète et comment : [[Strategie-Acquisition]], [[Site-Web-V2]] |
| `RESEARCH/` | [[Synthese-Vision-V2]] · [[Marche-et-Concurrence]] · [[Hypotheses-a-Valider]] · [[Guide-Entretiens-Clients]] · source brute `vision.md` |
| `FINANCE/` | [[Modele-Economique]] (transactions : `30_INCOME_SOURCE/REVENUE/`) |
| `OPERATIONS/` | [[Mesure-de-la-Valeur]] |
| `AI-STAFF/` | Le staff IA de l'entreprise |
| `PROJECTS/` | Projets internes à l'entreprise : `exponentvalue-web`, `exponentvalue-roi` |

## 🤖 Staff IA

```text
ExponentValue
     ├── CEO          vision & arbitrages
     ├── CTO          architecture & produits
     ├── CMO          positionnement & acquisition
     ├── Sales        pipeline & propositions
     ├── Research     marché & concurrence
     ├── Finance      trésorerie & prévisions
     └── Operations   processus & automatisations
```

[[EV-CEO]] · [[EV-CTO]] · [[EV-CMO]] · [[EV-Sales]] · [[EV-Research]] · [[EV-Finance]] · [[EV-Operations]]

## Notes liées
```base
filters:
  and:
    - 'file.hasLink(this.file)'
views:
  - type: table
    name: Notes liées
    order:
      - file.name
      - type
      - status
      - file.mtime
```
