---
name: database-migration
description: "Création et vérification d'une migration de base de données sans perte de données financières, de sources importées ni de preuves : classement, plan de conservation, test de montée et descente. À utiliser pour toute modification de schéma, dans les deux produits."
---

# database-migration

> Chemins `shared/…` et `.project/RESEARCH/` relatifs à la racine du workspace ; depuis un produit, les préfixer par `../`.

**Objectif** : faire évoluer le schéma sans jamais perdre ni corrompre une donnée financière ou une preuve.

## Quand l'utiliser
- Toute modification de schéma (table, colonne, contrainte, index).

## Étapes
1. Décrire le changement et sa raison ; vérifier sa conformité au modèle de données du produit.
2. Classer la migration : additive, transformante, destructrice.
3. Destructrice sur des données financières, des sources importées ou des preuves : s'arrêter et obtenir un plan de conservation validé par Exhorte.
4. Écrire la migration et sa réversion quand c'est possible.
5. Tester sur une base de test : montée, descente, remontée ; vérifier contraintes et données.
6. Mesurer l'impact si le volume est important (index, verrous).
7. Joindre la sortie des tests au rapport.

## Sources
- `shared/standards/CODING_STANDARDS.md` §6
- `.claude/rules/database-migrations.md` du produit

## Livrables
- Migration, tests, rapport

## Critères de validation
- Montée et descente testées (sortie jointe).
- Aucune perte de données ; immuabilité des sources et preuves préservée (Audexa).
- Jamais exécutée par un agent sur une base de production.
