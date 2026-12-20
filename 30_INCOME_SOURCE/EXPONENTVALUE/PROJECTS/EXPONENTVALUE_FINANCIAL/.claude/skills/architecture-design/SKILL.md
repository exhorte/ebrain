---
name: architecture-design
description: "Conception d'architecture : frontières de modules, contrats d'API, modèle de données, isolation, front-end, composants d'IA, comparaison d'options, spike et rédaction d'un ADR. À utiliser avant toute décision technique structurante dans un produit ou dans l'écosystème."
---

# architecture-design

> Chemins `shared/…` et `.project/RESEARCH/` relatifs à la racine du workspace ; depuis un produit, les préfixer par `../`.

**Objectif** : prendre des décisions techniques argumentées, réversibles quand c'est possible, et tracées.

## Quand l'utiliser
- Choix de technologie, nouveau module, nouvelle interface, modèle de données, composant commun.

## Étapes
1. Partir des exigences et contraintes (spécification, sécurité, hébergement, volumes), pas d'une technologie.
2. Définir les frontières : responsabilité de chaque module, dépendances autorisées, qui écrit quelle donnée.
3. Comparer au moins deux options sur des critères explicites, avec un niveau de confiance.
4. Si la confiance est insuffisante, cadrer un spike jetable : question, critère mesurable, durée, jeu de données synthétique.
5. Traiter les points de contrôle ci-dessous qui s'appliquent.
6. Décrire les contrats (entrées, sorties, erreurs) avant tout travail parallèle et répartir les lots de fichiers.
7. Rédiger l'ADR en `proposed` et mettre à jour `SYSTEM.md`.

## Points de contrôle

- **Données** : invariants exprimés en contraintes ou en tests ; isolation entre clients démontrable ; historisation ; conservation.
- **Opérations financières** : atomiques, traçables, montants décimaux avec devise.
- **Imports et API** : validation à la frontière, idempotence, rapport ligne par ligne, fichier source conservé.
- **Front-end** : parcours critiques avec états d'erreur, accessibilité, langues, budget de poids de page.
- **IA** : explication prévue pour chaque sortie, versionnement, évaluation, données envoyées à l'extérieur (décision d'Exhorte).
- **Sécurité** : modèle de menaces, contrôle d'accès, journal d'audit ; une mesure ou un risque accepté pour chaque menace.
- **Exploitation** : portabilité de l'hébergement, sauvegardes, observabilité, coût.
- **Dépendance nouvelle** : utilité, licence, maintenance, vulnérabilités (`CODING_STANDARDS.md` §7).

## Sources
- `shared/architecture/FINANCIAL_DATA_PRINCIPLES.md`
- `shared/standards/SECURITY_BASELINE.md`
- `.project/RESEARCH/TECH_STACK_STUDY.md` (étude, pas décision)
- `architecture/SYSTEM.md` et `decisions/` du produit

## Livrables
- ADR `proposed`, `SYSTEM.md` à jour, contrats
- Résultats de spike mesurés, le cas échéant

## Critères de validation
- Aucune technologie présentée comme choisie sans ADR accepté par Exhorte.
- Chaque exigence est couverte par un module.
- Aucune dépendance entre Exponance et Audexa sans ADR transverse.
