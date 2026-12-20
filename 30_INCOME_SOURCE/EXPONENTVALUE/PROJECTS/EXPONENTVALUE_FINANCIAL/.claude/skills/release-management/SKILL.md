---
name: release-management
description: "Préparation d'une version d'un produit : vérification des tâches et des preuves, tests complets, CHANGELOG, numéro de version, notes. Sur demande explicite d'Exhorte uniquement."
disable-model-invocation: true
---

# release-management

> Chemins `shared/…` et `.project/RESEARCH/` relatifs à la racine du workspace ; depuis un produit, les préfixer par `../`.

**Objectif** : publier des versions traçables et vérifiées.

## Quand l'utiliser
- Demande explicite d'Exhorte.

## Étapes
1. Vérifier que toutes les tâches incluses sont terminées, avec preuves.
2. Lancer la suite de tests complète (reproductibilité incluse pour Audexa) et joindre la sortie.
3. Obtenir `quality-review` et `security-compliance-review` sans constat bloquant ; pour Audexa, aussi le recalcul indépendant d'`audit-testing`.
4. Déterminer le numéro SemVer ; pour Audexa, incrémenter la version du catalogue de règles si un test d'audit a changé.
5. Mettre à jour `.project/releases/CHANGELOG.md` et les notes de version.
6. Préparer le commit et l'étiquette ; ne jamais pousser ni publier sans accord explicite.

## Sources
- `.project/releases/CHANGELOG.md`
- `docs/agentic/TEAMS.md` (validation avant intégration)

## Livrables
- CHANGELOG, notes de version, liste des validations

## Critères de validation
- Toutes les validations présentes.
- Aucun push sans accord d'Exhorte.
