---
name: session-closeout
description: "Clôture d'une session de travail : sauvegarde du contexte dans les fichiers du projet avant la fin de session ou avant une compaction manuelle (/compact). À utiliser quand l'utilisateur termine, quand la session devient longue, ou avant /compact."
---

# session-closeout

> Chemins `shared/…` et `.project/RESEARCH/` relatifs à la racine du workspace ; depuis un produit, les préfixer par `../`.

**Objectif** : qu'aucune information utile (état, décisions, prochaine étape) ne reste seulement dans la conversation.

## Quand l'utiliser
- Fin de session, avant `/compact`, ou contexte devenu long ; dans le workspace ou dans un produit.

## Étapes
1. Déterminer la portée : workspace (`HANDOFF.md`, `.project/STATE.md`, `.project/SESSIONS/`) ou produit (`.project/STATE.md`, `.project/sessions/`).
2. Lister ce qui a été fait, avec preuves (fichiers, commandes, résultats). Ne rien déclarer fait sans preuve.
3. Dans un produit, mettre à jour `TASKS.md` : à faire, en cours, bloquées, terminées.
4. Mettre à jour la section « Reprise » : phase, prochaine action, décisions en attente.
5. Consigner les décisions (et qui les a prises) ; créer un ADR `proposed` si une décision structurante a émergé.
6. Créer la note de session `YYYY-MM-DD_<agent>_<sujet>.md` selon le modèle de `.project/SESSIONS/README.md` (racine du workspace).
7. Rédiger le message de reprise : ce que la prochaine session doit lire et faire en premier.

## Sources
- `shared/standards/DOCUMENTATION_STANDARDS.md` §2

## Livrables
- État et tâches à jour, note de session

## Critères de validation
- Une nouvelle session peut reprendre en lisant seulement « Reprise ».
- Aucune intention présentée comme un fait.
- Les décisions en attente sont nommées.
