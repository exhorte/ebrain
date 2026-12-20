---
type: doc
title: Exponent Docs
status: idea
business: "[[30_INCOME_SOURCE/EXPONENTVALUE/BUSINESS|ExponentValue]]"
domain: business
source: "[[30_INCOME_SOURCE/EXPONENTVALUE/RESEARCH/vision|Discussion de repositionnement (vision.md), §5.4 l. 2651-2689]]"
origin: ai
agent: claude-code
verified: false
created: 2026-10-25
updated: 2026-10-25
review: 2027-01-31
tags:
  - topic/business
---

# 📄 Exponent Docs

> **Maturité** : Idée. Quatrième produit du noyau de départ ; il alimente les trois autres.

## 1. Problème

Les entreprises reçoivent et produisent beaucoup de documents (factures, contrats, relevés) dont le traitement manuel est répétitif.

## 2. Solution

Transformer les documents en **données structurées et exploitables**.

## 3. Fonctionnalités possibles (l. 2663-2674)

Import de PDF et d'images · OCR des documents numérisés · extraction des champs importants · classification · détection des informations manquantes · recherche · vérification de cohérence · validation humaine · archivage et traçabilité · transmission aux applications existantes.

## 4. Cas d'usage initiaux (l. 2676-2685)

Factures fournisseurs · bons de commande · relevés bancaires · devis · contrats · dossiers administratifs.
**Recommandation** : commencer par un cas précis — l'**extraction et le contrôle des factures fournisseurs** — plutôt que par un système documentaire universel.

## 5. Place dans le portefeuille

Alimente [[Exponent-Reconcile]], Exponent Finance/Receivables et Exponent Procurement. Exemple de la réutilisation visée : plusieurs produits exploitent les mêmes composants sans obliger le client à acheter une plateforme gigantesque (l. 2689).

## 6. Indicateurs

Temps de traitement d'un document · taux d'extraction correcte par champ · taux de documents nécessitant correction · temps pour retrouver une information.

## 7. Risques

| Risque | Mesure |
|---|---|
| Qualité des documents réels (scans, formats, langues) | Échantillons réels dès l'entretien ; validation humaine |
| Données sensibles | Isolation par client, journalisation, accès contrôlé |
| Périmètre universel | Un seul type de document au départ |

## 8. Dépendances

OCR et modèle d'extraction · stockage de fichiers · permissions · journal · [[ExponentOS]] (modèle commun clients/documents/événements).
