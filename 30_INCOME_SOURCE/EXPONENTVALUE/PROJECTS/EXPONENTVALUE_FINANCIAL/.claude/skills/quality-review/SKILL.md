---
name: quality-review
description: "Revue de qualité d'une modification de code en lecture seule : lot, justesse, erreurs, typage, tests, frontières de modules, avec constats classés et verdict. À utiliser avant d'intégrer une modification, dans les deux produits."
---

# quality-review

> Chemins `shared/…` et `.project/RESEARCH/` relatifs à la racine du workspace ; depuis un produit, les préfixer par `../`.

**Objectif** : donner un verdict d'intégration argumenté.

## Quand l'utiliser
- Modification de code prête à être intégrée, ou lot à relire.

## Étapes
1. Lire la tâche, son lot et son critère.
2. Vérifier que seuls les fichiers du lot ont changé (`git diff --stat`).
3. Relire la justesse : cas limites, erreurs, transactions, montants et devises.
4. Vérifier typage, validation des entrées et gestion des erreurs.
5. Vérifier présence et pertinence des tests ; les relancer si possible.
6. Vérifier les points propres au produit (ci-dessous).
7. Classer les constats (bloquant, important, mineur) et donner le verdict.

## Points propres au produit

- **Exponance** : seul l'Accounting Engine écrit des écritures ; écritures validées immuables.
- **Audexa** : lignée, immuabilité des sources et reproductibilité préservées ; vocabulaire « anomalie », jamais « fraude ».

## Sources
- `shared/standards/CODING_STANDARDS.md`
- `.claude/rules/` et `architecture/SYSTEM.md` du produit

## Livrables
- Rapport de revue avec verdict

## Critères de validation
- Constats localisés (fichier:ligne) et argumentés.
- Verdict : intégrable, intégrable après corrections mineures, non intégrable.
