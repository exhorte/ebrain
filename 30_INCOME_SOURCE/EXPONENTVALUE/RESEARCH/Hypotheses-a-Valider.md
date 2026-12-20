---
type: research
title: Hypothèses à valider — ExponentValue
status: open
question: "Quelles hypothèses de la nouvelle vision doivent être testées avant d'investir davantage ?"
business: "[[30_INCOME_SOURCE/EXPONENTVALUE/BUSINESS|ExponentValue]]"
domain: business
source: "[[30_INCOME_SOURCE/EXPONENTVALUE/RESEARCH/vision|Discussion de repositionnement (vision.md)]]"
origin: ai
agent: claude-code
verified: false
created: 2026-10-25
updated: 2026-10-25
review: 2026-12-06
tags:
  - topic/business
---

# 🧪 Hypothèses à valider

> La discussion le répète : le premier produit, la cible et les gains sont des **hypothèses** (l. 2455, 3923, 4041). Cette note les rend testables. Les **seuils sont des propositions** à fixer **avant** chaque test pour éviter de les ajuster après coup.

| # | Hypothèse | Si elle est fausse | Test | Seuil proposé | Statut |
|---|---|---|---|---|---|
| H1 | Les dirigeants de TPME/PME de la cible décrivent spontanément des problèmes de finance, de suivi ou de tâches répétitives coûteux | Mauvaise cible ou mauvais discours | 8 entretiens ([[Guide-Entretiens-Clients]]) | ≥ 5 sur 8 décrivent un problème précis, récent et chiffrable | À tester |
| H2 | Le **rapprochement de transactions** est fréquent et coûteux chez les PME et cabinets comptables | Le premier produit n'est pas Reconcile | Entretiens + observation d'un cas réel | ≥ 3 sur 8 le font au moins chaque semaine, avec temps et personnes identifiés | À tester |
| H3 | Ces clients **paieraient** pour le résoudre | Pas de modèle économique sur ce produit | Question de budget, engagement à fournir des données, prix testé en pilote | ≥ 2 acceptent un pilote ; ≥ 1 discute un prix | À tester |
| H4 | Les **données** sont accessibles (CSV/Excel, exports bancaires) et de qualité suffisante | MVP impossible tel que conçu | Demande d'échantillons anonymisés | ≥ 3 échantillons exploitables | À tester |
| H5 | Les **règles déterministes** couvrent la grande majorité des rapprochements, l'IA traitant le reste | Coût et complexité plus élevés que prévu | Test du MVP sur échantillons | Taux d'appariement automatique à mesurer et à fixer avec les données | À tester |
| H6 | Le **Value Scan** attire des prospects qualifiés et mène à un Blueprint | L'acquisition repose sur un autre canal | Prototype, mesure du taux d'achèvement et de demande de consultation | À fixer après le premier lot de tests | À tester |
| H7 | Le discours **« problème → système »** parle plus que « agents IA » | Message à revoir | Comparaison de deux formulations en entretien et sur le site | Préférence nette dans la majorité des cas | À tester |
| H8 | Les clients acceptent une **couche complémentaire** et ne veulent pas changer d'outils | Il faudra remplacer des outils (mode 3) | Questions sur les outils actuels et la tolérance au changement | Majorité qui garde ses outils | À tester |
| H9 | Les **composants** (import, appariement, workflows, journal) sont réutilisables d'un client à l'autre | ExponentOS reste un projet théorique | Comparaison du 1ᵉʳ et du 2ᵉ projet | Part de réutilisation mesurée | À tester après le 2ᵉ client |
| H10 | La **mesure avant/après** est possible et acceptée par les clients | Pas de preuve, pas de références | Baseline convenue en début de pilote | Baseline écrite pour chaque pilote | À tester |
| H11 | Un seul fondateur peut **livrer les pilotes** en parallèle des autres priorités | Retards, qualité dégradée | Estimation des heures disponibles | Réponse de capacité ([[2026-10-25 EV - Questions ouvertes]]) | À documenter |
| H12 | Le choix de **marché géographique** est cohérent avec les prix, la langue et les canaux (WhatsApp, banques, paiements mobiles) | Textes, intégrations et tarifs décalés | Entretiens + recherche ([[Marche-et-Concurrence]]) | Décision écrite | À décider |

## Règles d'usage

- Une hypothèse passe à **Validée** ou **Invalidée** avec la preuve (citations, chiffres, fichiers) rattachée à la note.
- Une hypothèse invalidée déclenche une mise à jour de la [[Synthese-Vision-V2]] et des décisions D1-D3.
- Revue à chaque fin de phase de [[Plan-12-Mois]].
