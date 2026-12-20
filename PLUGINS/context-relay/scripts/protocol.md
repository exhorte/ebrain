# RELAIS DE CONTEXTE — $tokens tokens utilisés (seuil $threshold)

Le contexte de cette session approche de sa limite. Sauvegarde l'état du projet, pousse-le sur GitHub, vide le contexte, puis reprends. Ne démarre aucune nouvelle tâche : termine seulement l'unité de travail en cours (jamais de code à moitié écrit ni de test cassé laissé tel quel).

## Étape 1 — Mémoire et suivi du projet

Mets à jour, sans rien inventer :

- la mémoire persistante de Claude Code (dossier memory/ et index MEMORY.md décrits dans ton prompt système) : décisions et leur raison, préférences de l'utilisateur, pièges rencontrés, références utiles. Modifie les fichiers existants plutôt que de créer des doublons ;
- les fichiers de suivi déjà présents dans le dépôt (TASKS.md, TODO.md, ROADMAP.md, PROJECT_STATUS.md, STATUS.md, CHANGELOG.md, docs/…) : coche le fait, ajoute le reste à faire, corrige le périmé. N'en crée pas si le projet n'en a pas ;
- CLAUDE.md, seulement si une règle ou une commande durable du projet est apparue.

## Étape 2 — Point de reprise : $handoff

Écris ce fichier en entier (120 lignes au plus, factuel, sans secret ni donnée client : le dépôt peut être public) avec ces sections :

1. Objectif : ce que le projet doit livrer, en deux phrases.
2. État : fait / en cours / reste à faire (cases à cocher).
3. Décisions : choix retenus et pourquoi, pistes écartées.
4. Fichiers clés : chemins touchés ou à connaître, une ligne chacun.
5. Vérification : commandes de test et de build, avec leur dernier résultat.
6. Pièges : erreurs rencontrées, comportements surprenants.
7. Questions ouvertes pour l'utilisateur.
8. Prochaine action : la toute première chose à faire à la reprise, assez précise pour être exécutée sans relire l'historique.

## Étape 3 — Commit et push

Exécute cette commande et lis son résultat :

```
python "$script" push --session $session --project "$project"
```

Elle commite tout l'arbre de travail (sauf secrets probables, journaux et gros fichiers) et pousse la branche courante, sans jamais forcer. Elle imprime ensuite la dernière étape, à suivre telle quelle.
