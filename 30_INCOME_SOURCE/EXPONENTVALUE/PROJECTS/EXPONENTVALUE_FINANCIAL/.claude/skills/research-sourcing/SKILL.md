---
name: research-sourcing
description: "Méthode de recherche sourcée : technologies, marché et concurrence, réglementation OHADA/UEMOA/BCEAO/CDP, normes d'audit. Questions, sources primaires, citations, statut de chaque affirmation. À utiliser pour toute question dont la réponse dépend de sources externes."
---

# research-sourcing

> Chemins `shared/…` et `.project/RESEARCH/` relatifs à la racine du workspace ; depuis un produit, les préfixer par `../`.

**Objectif** : produire des recherches vérifiables par un tiers, sans affirmation inventée.

## Quand l'utiliser
- Tâche de recherche de `TASKS.md`, ou question externe qui conditionne une fonctionnalité ou un choix technique.

## Étapes
1. Relire la tâche : questions, livrable, critère de validation.
2. Chercher d'abord les sources primaires (textes officiels, institutions, documentation officielle, fichier LICENSE).
3. Utiliser les sources secondaires seulement pour trouver les primaires, ou comme contexte signalé comme tel.
4. Pour chaque affirmation : source (intitulé, article ou page, URL), date de consultation, statut (fait sourcé, déduit, hypothèse, à vérifier).
5. Appliquer les exigences du type de recherche (ci-dessous).
6. Signaler contradictions et informations périmées.
7. Rédiger : synthèse de 10 lignes au plus, détail, conséquences pour le produit, questions ouvertes pour Exhorte.
8. Proposer, sans les appliquer, les mises à jour de `CONTEXT.md` ou de la spécification.

## Exigences par type de recherche

| Type | Exigences propres |
|---|---|
| Technologie | Au moins deux options ; critères explicites ; maturité, maintenance, licence, coût d'exploitation ; popularité ≠ pertinence |
| Réglementation | Texte, article, version ; ce qui est permis, interdit, soumis à agrément ; questions pour un professionnel. Jamais « autorisé » sans texte cité |
| Comptabilité et normes d'audit | Référence précise (article, norme, paragraphe, version) ; résumer, ne pas recopier les textes protégés ; interprétations signalées |
| Marché | Chiffres datés et sourcés ; estimations avec calcul et hypothèses visibles |
| Concurrence | Une fiche par concurrent : cible, fonctions, prix publics, conformité affichée ; « affiché par l'éditeur » distingué de « vérifié » |

## Sources
- `shared/resources/OFFICIAL_SOURCES.md` (mettre à jour le statut d'un texte lu)
- `shared/standards/DOCUMENTATION_STANDARDS.md` §3

## Livrables
- Rapport sourcé dans `.project/research/` du produit, ou `.project/RESEARCH/` si transverse

## Critères de validation
- Aucune affirmation factuelle sans source ou sans « à vérifier ».
- Sources primaires identifiées comme telles.
- Critère de la tâche satisfait.
