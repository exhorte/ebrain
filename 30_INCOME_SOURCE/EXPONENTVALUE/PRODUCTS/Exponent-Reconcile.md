---
type: doc
title: Exponent Reconcile
status: idea
business: "[[30_INCOME_SOURCE/EXPONENTVALUE/BUSINESS|ExponentValue]]"
domain: business
source: "[[30_INCOME_SOURCE/EXPONENTVALUE/RESEARCH/vision|Discussion de repositionnement (vision.md), §5.1 l. 2386-2456]]"
origin: ai
agent: claude-code
verified: false
created: 2026-10-25
updated: 2026-10-25
review: 2026-12-06
tags:
  - topic/business
  - topic/finance
---

# 🔗 Exponent Reconcile

> **Maturité** : Idée. **Hypothèse de départ pour le premier produit spécialisé, non validée** : « il ne faut pas le considérer comme définitivement validé avant d'avoir interrogé des clients potentiels » (vision.md, l. 2455). Décision : [[2026-10-25 Décision - Premier produit]].

## 1. Problème

Les entreprises doivent rapprocher des transactions, factures, relevés bancaires, paiements ou écritures venant de plusieurs sources. Une partie du travail est répétitive, difficile à contrôler et coûteuse en temps (l. 2390-2392).

## 2. Solution

Un système intelligent de rapprochement et de contrôle des transactions. Il importe des fichiers CSV ou Excel de plusieurs sources puis identifie :
correspondances exactes · correspondances probables · paiements sans facture · factures sans paiement identifié · montants différents · doublons potentiels · transactions à vérifier.
Il **propose** les correspondances et laisse l'utilisateur **valider les cas incertains** (l. 2398-2410).

Pas de présentation « agent IA de rapprochement » : le produit compare, identifie les anomalies, propose, explique les écarts, prépare les corrections et conserve la trace des validations (l. 2788-2799).

## 3. Clients cibles (hypothèses)

PME · cabinets comptables · entreprises de distribution · fintechs · équipes financières · entreprises qui gèrent de nombreux paiements · à terme, établissements financiers et assureurs (l. 2429-2437). À confirmer par [[Guide-Entretiens-Clients]].

## 4. MVP (l. 2412-2427)

1. Importer deux fichiers de transactions.
2. Normaliser dates, montants et références.
3. Correspondances **exactes**.
4. Correspondances **approximatives**.
5. Identifier les exceptions.
6. Tableau de bord des résultats.
7. Export des résultats.
8. Enregistrer les validations de l'utilisateur.

Principe : **règles déterministes** pour l'essentiel ; l'IA seulement pour interpréter des libellés ambigus, extraire des informations de documents ou assister l'analyse d'une anomalie.

## 5. Fonctionnalités ultérieures

Suggestions de correspondance expliquées · règles apprises des validations · connexion à des logiciels comptables · import de factures via [[Exponent-Docs]] · relances via [[Exponent-Flow]] · trésorerie (Cashflow) et créances (Receivables).

## 6. Intégrations

Au départ : **fichiers** (CSV, Excel). Ensuite, selon les clients : exports bancaires, logiciels de gestion, API. Ne pas chercher à tout connecter d'emblée (l. 2886). Les sources réelles de paiement du marché cible (banque, paiement mobile, espèces) sont à découvrir en entretien.

## 7. Indicateurs de réussite (l. 2439-2447)

Temps moyen de rapprochement · % de transactions rapprochées automatiquement · nombre d'exceptions restantes · taux de correspondances incorrectes · temps de clôture du rapprochement. **À mesurer sur de vraies données avant de promettre des gains.**

## 8. Pourquoi ce candidat (l. 2449-2455)

Périmètre assez précis pour un MVP, ouvre la voie à plusieurs produits financiers, peut servir de démonstrateur public. Limite : sa supériorité sur Receivables ou Stock + Cashflow n'est pas démontrée ([[Priorisation-Produits]]).

## 9. Risques

| Risque | Mesure |
|---|---|
| Formats de fichiers très variables | Échantillons réels anonymisés dès l'entretien (H4) |
| Faux appariements aux conséquences financières | Validation humaine des cas incertains ; journal de toutes les décisions |
| Données financières sensibles | Données synthétiques d'abord ; accord écrit ; isolation ([[Principes-Directeurs]] A5) |
| Volonté de payer inconnue | Question de budget en entretien ; prix testé en pilote (H3) |
| Concurrence des fonctions de rapprochement des logiciels comptables | Vérifier en entretien ce que les outils actuels font déjà |

## 10. Dépendances techniques

Import/normalisation · moteur d'appariement · interface des exceptions · journal de validation · export · authentification et permissions de base. Ces briques sont les premiers candidats à devenir composants d'[[ExponentOS]].

## 11. Hypothèses commerciales

H2 (fréquence et coût), H3 (volonté de payer), H4 (données accessibles), H5 (règles déterministes suffisantes) : voir [[Hypotheses-a-Valider]].
