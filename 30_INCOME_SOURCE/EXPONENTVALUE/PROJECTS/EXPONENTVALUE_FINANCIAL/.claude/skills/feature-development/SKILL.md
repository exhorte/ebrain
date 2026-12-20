---
name: feature-development
description: "Déroulé d'une tâche de développement back-end, front-end, API, import ou composant d'IA, de la lecture de la tâche à la vérification : contrat, tests d'abord, implémentation dans le lot, preuves. À utiliser pour toute implémentation, une fois l'ADR de stack accepté."
---

# feature-development

> Chemins `shared/…` et `.project/RESEARCH/` relatifs à la racine du workspace ; depuis un produit, les préfixer par `../`.

**Objectif** : livrer une fonctionnalité correcte, testée et vérifiée, sans casser les invariants financiers.

## Quand l'utiliser
- Tâche attribuée dans `TASKS.md`, avec lot de fichiers et critère.
- ADR de stack accepté (sinon : ne pas coder ; seul un spike jetable est possible).

## Étapes
1. Lire la tâche, le lot, le critère, la conception et les règles métier concernées.
2. Vérifier que le lot ne chevauche aucune tâche en cours ; sinon s'arrêter.
3. Écrire ou confirmer le contrat (entrées, sorties, erreurs) avec l'architecte du produit.
4. Écrire d'abord les tests : nominal, limites, erreurs, invariants, cas de rejet.
5. Implémenter dans le lot en respectant `.claude/rules/`.
6. Lancer tests, typage et linter ; conserver la sortie.
7. Mettre à jour la documentation du module.
8. Faire vérifier par l'agent QA du produit, par le spécialiste métier si une règle est en jeu, et par `security-quality-reviewer` si la modification est sensible.
9. Rendre le rapport de fin de tâche.

## API, imports et exports

- Valider à la frontière : types, bornes, devise, dates d'exercice, taille et type de fichier.
- Garantir l'idempotence ; conserver le fichier source ; produire un rapport ligne par ligne ; aucun rejet sans motif.
- Prévoir authentification, autorisations par entité et limites.
- Tester tous les cas de rejet avec des données synthétiques ; aucun identifiant réel.

## Front-end

- Calculs financiers faits et vérifiés côté serveur ; montants et devises selon la locale.
- États de chargement, d'erreur et vides ; navigation au clavier ; pages légères.

## Sources
- `shared/standards/CODING_STANDARDS.md`
- `shared/standards/SECURITY_BASELINE.md` §7 (modifications sensibles)
- `architecture/SYSTEM.md` du produit

## Livrables
- Code et tests du lot, documentation
- Rapport de fin de tâche (`shared/standards/AGENTIC_WORKFLOW.md` §5)

## Critères de validation
- Tests passants avec sortie réelle.
- Aucun fichier modifié hors lot.
- Validations requises obtenues.
