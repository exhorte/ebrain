---
type: doc
title: "Mémoire - sessions, créations, inventaires"
kind: "index"
created: 2026-10-28
updated: 2026-10-28
origin: ai
agent: claude
verified: false
---

# _MEMOIRE - ce que nous discutons, créons et trouvons

Dossier unique où l'on retrouve **toutes les sessions** avec Claude, **tout ce qui a été créé** et **tous les fichiers trouvés** dans PERSONAL.

| Dossier | Contenu | Nommage |
|---|---|---|
| `SESSIONS/` | une note par session de discussion + `_INDEX.md` | `YYYY-MM-DD_S<NN>_<sujet>.md` |
| `CREATIONS/` | fichiers créés, rangés par catégorie : `CV/` (`Tech-Dakar`, `Banques-Assurances`, `Fintech`), `MESSAGES/`, `DOCS-PROJET/`, `OUTILS/` ; catalogue dans `CREATIONS/README.md` | préfixe de catégorie : `CV_`, `LETTRE_`, `MESSAGES_`, `DOCS-PROJET_`, `OUTILS_` |
| `INVENTAIRE/` | photographie des fichiers trouvés dans PERSONAL au départ (28 oct. 2026), avec la décision prise pour chacun ; export brut en `.csv` | `inventaire-<objet>_<date>` |

## Routine à la fin de chaque session
1. Écrire la note `SESSIONS/YYYY-MM-DD_S<NN>_<sujet>.md` (demandes, livrables, décisions, reste à faire) et ajouter une ligne à `SESSIONS/_INDEX.md`.
2. Copier chaque fichier créé dans `CREATIONS/<catégorie>/` (nom préfixé par la catégorie) et l'ajouter au catalogue `CREATIONS/README.md`. Un fichier destiné à un projet précis est rangé dans ce projet (`DOCUMENTATION/…`) et seulement listé dans le catalogue.
3. Relancer `CREATIONS/OUTILS/regenerer-historique.ps1 -Note "ce qui a changé"` : met à jour les `_HISTORIQUE.md` de tous les dossiers.

## Règles
- Claude ne supprime rien définitivement : le superflu va dans `../_A-SUPPRIMER/`, c'est vous qui le videz.
- Rien n'est envoyé à une entreprise sans demande explicite.
- Les dépôts git (`portfolio/04_code`, `exhorte_github_profil`) ne sont jamais modifiés par l'agent ; il ne fait ni commit ni push.
