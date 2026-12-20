---
type: doc
title: Principes directeurs — ExponentValue
status: draft
business: "[[30_INCOME_SOURCE/EXPONENTVALUE/BUSINESS|ExponentValue]]"
domain: business
source: "[[30_INCOME_SOURCE/EXPONENTVALUE/RESEARCH/vision|Discussion de repositionnement (vision.md)]]"
origin: ai
agent: claude-code
verified: false
created: 2026-10-25
updated: 2026-10-25
review: 2026-12-31
tags:
  - topic/business
---

# 🧱 Principes directeurs — ExponentValue

> La « constitution » de l'entreprise : les règles qui tranchent en cas de doute sur un produit, une offre ou une promesse. Elles proviennent de la discussion de repositionnement et sont à faire valider par Exhorte.

## A. Les 7 principes stratégiques (vision.md, l. 1993-2001)

1. **Le client commence par son problème**, pas par notre technologie.
2. ExponentValue construit des **systèmes métier**, pas simplement des automatisations.
3. On **complète** les logiciels existants plutôt que de remplacer tous les ERP.
4. **ExponentOS** est la couche technologique commune de nos produits.
5. Les **agents IA sont des capacités** intégrées aux produits, pas nécessairement des produits autonomes.
6. Le **diagnostic** est un produit d'acquisition et de création de valeur.
7. Chaque projet produit des **résultats mesurables** et nous rapproche d'une **plateforme réutilisable**.

## B. Règles de produit

| # | Règle | Source |
|---|---|---|
| P1 | Ne pas développer un produit parce que la technologie est intéressante. | l. 3803 |
| P2 | Ne pas développer un produit parce qu'un concurrent le propose. | l. 3805 |
| P3 | Aucune nouvelle famille de produits tant que le produit prioritaire n'a pas franchi ses étapes de validation. | l. 3807 |
| P4 | Un produit réellement utilisé vaut mieux qu'une dizaine d'applications incomplètes : **un produit prioritaire à la fois**. | l. 2713 |
| P5 | Un produit se note sur 100 avant d'être lancé ([[Priorisation-Produits]]) — et la note ne remplace jamais les entretiens. | l. 3783-3799 |

## C. Règles d'architecture

| # | Règle | Source |
|---|---|---|
| A1 | **Intégrer avant de reconstruire** : « Pouvons-nous résoudre le problème en connectant les outils existants ? » Si oui, on intègre. | l. 2363-2371 |
| A2 | Trois modes de déploiement : (1) augmenter les outils existants, (2) construire une application complémentaire, (3) remplacer un outil devenu insuffisant — **le mode 3 seulement si le besoin le justifie**. | l. 2341-2361 |
| A3 | **Règles déterministes d'abord**, IA ensuite : calculs financiers par moteur fiable, IA pour interpréter, extraire, expliquer. | l. 2425, 2919-2927 |
| A4 | ExponentOS naît des besoins des produits ; **aucune infrastructure gigantesque avant les premiers utilisateurs**. | l. 2968 |
| A5 | Sécurité, isolation des données entre clients, sauvegardes et traçabilité **conçues dès le départ**. | l. 2940 |
| A6 | Ne pas imposer un GraphRAG à tous les produits : un modèle relationnel et une recherche classique suffisent souvent. | l. 2869 |
| A7 | Architecture modulaire simple avant toute architecture distribuée. | l. 3813-3815 |

## D. Autonomie des systèmes intelligents (l. 2756-2784)

| Niveau | Comportement | Exemple |
|---|---|---|
| 1 — Observer | Collecte les informations autorisées et signale | Détecter une facture échue |
| 2 — Analyser | Interprète et propose une action | Expliquer pourquoi la facture est impayée, proposer une relance |
| 3 — Préparer | Prépare l'action, **attend la validation humaine** | Rédiger l'e-mail de relance à relire |
| 4 — Exécuter sous contrôle | Agit dans des limites définies | Envoyer un rappel standard selon les règles de l'entreprise |

Paiements, modifications financières importantes et décisions réglementées : contrôles renforcés, jamais de niveau 4 par défaut.

## E. Règles de communication et de vérité

| # | Règle |
|---|---|
| C1 | Parler de **fonction métier**, pas d'« agent » ([[Positionnement-et-Marque]]). |
| C2 | Le temps économisé n'est pas un gain financier automatique : distinguer temps récupéré, coût réduit, capacité, revenu, risque évité ([[Mesure-de-la-Valeur]]). |
| C3 | Toute estimation affiche ses **hypothèses** et ses **informations manquantes**. |
| C4 | Distinguer **disponible / pilote / en développement / feuille de route**. |
| C5 | Aucune étude de cas sans autorisation du client ; distinguer mesures réelles et estimations. |
| C6 | Réutiliser les architectures, méthodes et composants dont on a le droit ; **jamais les données privées** d'un client. |

## F. Règle de décision en cas de doute

> Que ferait un dirigeant de PME qui n'a ni le temps ni l'envie de comprendre l'IA ? — Si la réponse n'est pas « une chose simple qui règle mon problème et que je peux mesurer », on simplifie.
