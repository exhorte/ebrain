---
type: doc
title: Priorisation des produits — ExponentValue
status: draft
business: "[[30_INCOME_SOURCE/EXPONENTVALUE/BUSINESS|ExponentValue]]"
domain: business
source: "[[30_INCOME_SOURCE/EXPONENTVALUE/RESEARCH/vision|Discussion de repositionnement (vision.md), §18 l. 3781-3807]]"
origin: ai
agent: claude-code
verified: false
created: 2026-10-25
updated: 2026-10-25
review: 2026-12-06
tags:
  - topic/business
---

# ⚖️ Priorisation des produits

> Chaque opportunité reçoit une note sur 100. **Le score est un outil de décision, pas une preuve de marché** : il se confronte aux entretiens, aux pilotes et aux décisions d'achat (vision.md, l. 3799).

## 1. La grille

| Critère | Poids | Question |
|---|--:|---|
| Importance du problème pour le client | 25 | Quel coût ou manque à gagner ? |
| Fréquence du problème | 15 | À quel rythme se produit-il ? |
| Volonté de payer probable | 20 | Le client paie-t-il déjà, ou chercherait-il à payer ? |
| Faisabilité technique | 15 | Les données et outils disponibles suffisent-ils ? |
| Possibilité de réutilisation | 15 | Les composants servent-ils d'autres produits ? |
| Délai avant un premier résultat | 10 | En combien de temps une première amélioration est-elle visible ? |
| **Total** | **100** | |

Chaque critère est noté de **1 à 5**. Score = Σ (poids × note ÷ 5).

## 2. Trois règles anti-dispersion

1. Pas de produit parce que la technologie est intéressante.
2. Pas de produit parce qu'un concurrent le propose.
3. Pas de nouvelle famille tant que le produit prioritaire n'a pas franchi ses étapes de validation.

## 3. Pré-évaluation *(jugement a priori de l'IA — à remplacer par les résultats d'entretiens)*

⚠️ Ces notes reposent sur le raisonnement de la discussion, **sans aucune donnée de terrain**. Elles servent à illustrer la méthode et à repérer les hypothèses à tester ; **elles ne doivent pas décider du premier produit**.

| Produit candidat | Importance | Fréq. | Payer | Faisab. | Réutil. | Délai | **Score /100** |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| [[Exponent-Reconcile]] | 4 | 5 | 3 | 4 | 4 | 4 | **79** |
| [[Exponent-Docs]] (factures fournisseurs) | 4 | 5 | 3 | 3 | 5 | 3 | **77** |
| Exponent Receivables (créances, impayés) | 4 | 4 | 4 | 4 | 3 | 4 | **77** |
| Exponent Stock + Cashflow (≈ vertical V1 « Inventory & Cash Control ») | 5 | 5 | 4 | 2 | 3 | 2 | **75** |
| [[Exponent-Flow]] | 3 | 4 | 3 | 3 | 5 | 2 | **67** |

Justifications :
- **Reconcile** : tâche récurrente, MVP faisable avec des règles déterministes sur fichiers CSV/Excel, composants réutilisables par les produits financiers ; volonté de payer inconnue.
- **Docs** : très réutilisable (alimente Reconcile, Finance, Procurement) mais qualité des documents réels (scans, formats, langues) incertaine.
- **Receivables** : lien direct avec la trésorerie, donc probablement plus facile à faire payer ; moins de composants partagés.
- **Stock + Cashflow** : douleur la plus forte à la lecture de l'analyse du site, mais dépend d'intégrations et de prévisions fiables, donc plus lent.
- **Flow** : le plus réutilisable, mais le périmètre déborde vite et le risque est de refaire des outils d'automatisation existants.

**Lecture honnête** : l'écart entre le premier et le quatrième est de 4 points, **inférieur à l'incertitude des notes**. La pré-évaluation ne permet pas de dire que Reconcile est supérieur à Receivables ou à Stock + Cashflow. Elle rappelle surtout que la **volonté de payer** (note 3 « inconnue ») est le critère à documenter en priorité.

## 4. Procédure

1. Après chaque entretien ([[Guide-Entretiens-Clients]]), mettre à jour les notes de fréquence, d'importance et de volonté de payer **avec la citation qui la justifie**.
2. Après 8 entretiens (cible proposée), recalculer les scores.
3. Documenter la décision dans [[2026-10-25 Décision - Premier produit]].
4. Réévaluer après chaque pilote.

Un produit dont la volonté de payer reste notée 1-2 après les entretiens n'est pas développé, quel que soit son score total.
