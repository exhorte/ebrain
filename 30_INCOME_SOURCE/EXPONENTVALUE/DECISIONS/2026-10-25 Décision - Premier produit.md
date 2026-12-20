---
type: decision
date: 2026-10-25
status: proposed
project: ""
business: "[[30_INCOME_SOURCE/EXPONENTVALUE/BUSINESS|ExponentValue]]"
domain: business
source: "[[30_INCOME_SOURCE/EXPONENTVALUE/RESEARCH/vision|Discussion de repositionnement (vision.md)]]"
origin: ai
agent: claude-code
verified: false
created: 2026-10-25
updated: 2026-10-25
---

# ⚖️ Décision D2 — Choix du premier produit

## Contexte
La discussion recommande de commencer par **un** problème précis et propose **Exponent Reconcile** comme premier choix, tout en précisant qu'il « ne faut pas le considérer comme définitivement validé avant d'avoir interrogé des clients potentiels » (vision.md, l. 2455). Le site V1 et l'analyse du jour retiennent au contraire **Inventory & Cash Control** comme vertical de lancement. L'existence d'un prototype ou d'un client pilote pour l'un ou l'autre n'est pas documentée.

## Options considérées
1. **Exponent Reconcile** — récurrent, MVP faisable avec des règles sur fichiers, composants réutilisables ; volonté de payer inconnue ([[Exponent-Reconcile]]).
2. **Exponent Stock + Cashflow** (≈ Inventory & Cash Control) — douleur forte à la lecture de l'analyse, mais intégrations et prévisions plus lourdes.
3. **Exponent Receivables** — lien direct avec la trésorerie, probablement plus facile à faire payer.
4. **Exponent Docs** (factures fournisseurs) — très réutilisable, qualité documentaire incertaine.
Pré-évaluation chiffrée : [[Priorisation-Produits]] (écarts inférieurs à l'incertitude).

## Décision proposée
1. **Hypothèse de travail** : Exponent Reconcile, utilisée pour préparer les entretiens et le premier prototype du Value Scan.
2. **Aucun développement du MVP avant** : (a) les entretiens de la phase 1 ([[Guide-Entretiens-Clients]]), (b) la grille de [[Priorisation-Produits]] remplie avec des données réelles, (c) au moins un signal de volonté de payer.
3. Cette note passe à `accepted` (Reconcile ou autre produit) à la fin de la phase 1 de [[Plan-12-Mois]] (2026-11-29 si le plan démarre le 2026-11-02), au plus tard le 2026-12-06 (KR 1.3 de [[Objectifs-OKR]]).

## Conséquences
- Positives : on évite de construire sur une intuition ; on conserve le temps d'étudier les actifs existants.
- Négatives / risques : retard si les entretiens sont difficiles à obtenir ; tentation de coder avant d'avoir les preuves (R8, R1 de [[Risques]]).

## Révision
À revoir : après 8 entretiens ; après le premier pilote ; si un client potentiel finance un produit différent.
