# ADR-0001 — Deux produits indépendants dans un workspace commun

- Statut : proposed
- Date : 2026-12-06
- Décideur : Exhorte
- Portée : écosystème

## Contexte

ExponentValue développe EXPONANCE (gestion financière) et AUDEXA (audit financier assisté par IA). Les deux visent le même marché initial (Sénégal, UEMOA, OHADA) et partagent un vocabulaire et des textes de référence, mais pas les mêmes utilisateurs ni le même cycle de vente. La mission de mise en place demande deux applications autonomes et un `shared/` limité au réellement commun.

## Options étudiées

| Option | Avantages | Inconvénients |
|---|---|---|
| A. Un seul produit avec deux modules | Un seul code, une seule équipe | Couple deux cycles de vente et deux niveaux d'exigence (l'audit exige l'indépendance vis-à-vis des données produites) ; contraire à la mission |
| B. Deux produits + socle de code partagé dès le départ | Moins de duplication | Dépendance créée avant tout besoin constaté ; ralentit chaque produit |
| **C. Deux produits indépendants, commun limité aux standards et aux textes** | Autonomie, séparation des contextes d'agents, mutualisation possible plus tard par paquets versionnés | Un peu de duplication documentaire assumée (règles, permissions) |

## Décision proposée

Option C. Un paquet commun ne naît que d'un besoin constaté dans les deux produits, comme composant versionné dans `shared/packages/`, consommé par version figée, après ADR.

## Conséquences

- Positives : chaque produit peut être livré, vendu, hébergé ou cédé seul ; les agents d'un produit ne voient jamais le contexte de l'autre.
- Négatives : certaines règles et les permissions sont répétées dans chaque produit.
- À surveiller : la tentation de partager une base ou une authentification ; elle passe par un ADR.
