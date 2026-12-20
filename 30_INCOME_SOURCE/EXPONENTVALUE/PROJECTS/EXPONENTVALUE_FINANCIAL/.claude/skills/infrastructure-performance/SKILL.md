---
name: infrastructure-performance
description: "Infrastructure et performance d'un produit : conteneurs, environnements, CI, sauvegardes, observabilité, budgets et mesures de performance. À utiliser pour écrire la CI ou les conteneurs, préparer un environnement, ou mesurer avant d'optimiser, une fois la stack décidée."
---

# infrastructure-performance

> Chemins `shared/…` et `.project/RESEARCH/` relatifs à la racine du workspace ; depuis un produit, les préfixer par `../`.

**Objectif** : des environnements reproductibles et des optimisations fondées sur des mesures.

## Quand l'utiliser
- Tâche d'infrastructure, de CI ou de performance, après l'ADR de stack.

## Étapes
1. Décrire l'environnement visé (développement, recette, production) et ses contraintes.
2. Écrire conteneurs et CI : tests, typage, analyse de dépendances ; reproductibilité des analyses pour Audexa.
3. Prévoir sauvegardes testées, journalisation et instrumentation sans données sensibles.
4. Fixer les budgets : temps de réponse, durée d'import, volume, poids de page.
5. Mesurer sur données synthétiques, avec commande et environnement notés.
6. Proposer l'optimisation la plus simple ; remesurer ; vérifier que les résultats sont inchangés.

## Sources
- `infrastructure/README.md` du produit
- `shared/standards/SECURITY_BASELINE.md`

## Livrables
- Fichiers d'`infrastructure/` et de CI
- Rapport de mesure avant / après

## Critères de validation
- Environnement reproductible depuis le dépôt.
- Mesures reproductibles.
- Aucun secret versionné ; aucun déploiement ni choix d'hébergeur sans accord d'Exhorte.
