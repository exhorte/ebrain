---
name: repository-analysis
description: "Analyse en 12 étapes d'un dépôt open source déjà cloné par Exhorte dans resources/repositories d'un produit : licence, structure, modèles, workflows, tests, dépendances, activité, restrictions de réutilisation. À utiliser pour tout dépôt de l'index au statut cloné."
---

# repository-analysis

> Chemins `shared/…` et `.project/RESEARCH/` relatifs à la racine du workspace ; depuis un produit, les préfixer par `../`.

**Objectif** : savoir ce qu'un dépôt peut inspirer et ce qu'il interdit de réutiliser, sur des faits lus dans le dépôt.

## Quand l'utiliser
- Le dépôt est cloné localement (sinon : demander à Exhorte, ne jamais cloner).
- Une ligne existe dans `REPOSITORY_INDEX.md` du produit.

## Étapes
1. Lire le README : objet, public, état.
2. Lire LICENSE et les licences des sous-dossiers ; type exact et obligations. Licence absente = tous droits réservés.
3. Cartographier la structure (dossiers, langages).
4. Identifier les modules liés à nos domaines fonctionnels.
5. Étudier les modèles de données (montants, devises, plans comptables, entités).
6. Étudier les workflows métier.
7. Examiner les tests (présence, jeux de données).
8. Examiner les dépendances et leurs licences.
9. Évaluer l'activité dans le clone (`git log -1 --format=%ci`, contributeurs, versions).
10. Rédiger le rapport au format du guide.
11. Lister ce qui peut inspirer notre architecture (concepts, pas code).
12. Lister les restrictions de réutilisation ; mettre à jour statut et date dans l'index.

## Sources
- `shared/standards/REPOSITORY_ANALYSIS_GUIDE.md`

## Livrables
- `<produit>/.project/research/repositories/<nom>.md`
- Index mis à jour

## Critères de validation
- Licence lue dans le clone (chemin cité).
- Chaque affirmation renvoie à un fichier du dépôt.
- Verdict explicite : inspiration, écarté, à approfondir.
- Aucun code copié.
