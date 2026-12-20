---
type: doc
title: "PERSONAL - carte du dossier"
kind: "index"
created: 2026-10-28
updated: 2026-11-05
origin: ai
agent: claude
verified: false
---

# PERSONAL - carte du dossier

Projets personnels d'Exhorte (`10_PERSONAL`). Chaque dossier est un projet Ebrain OS : lire `HANDOFF.md` pour reprendre, `PROJECT.md` pour le cadre, `TASKS.md` pour la suite. **Chaque dossier a un `_HISTORIQUE.md` à sa racine** (date de création et de modification de chaque fichier) ; le tableau d'ensemble est dans [[10_PERSONAL/_HISTORIQUE|_HISTORIQUE]].

| Dossier | À quoi il sert | Point d'entrée |
|---|---|---|
| `JOB/` | recherche d'emploi et de stage à Dakar : CV, lettres, suivi des candidatures, cibles, plateformes | [[10_PERSONAL/12_JOB/HANDOFF\|HANDOFF]] |
| `PROFESSIONAL/` | cohérence CV, GitHub, LinkedIn, portfolio, positionnement | [[10_PERSONAL/14_PROFESSIONAL/HANDOFF\|HANDOFF]] |
| `portfolio/` | site exhorte.dev (code Next.js dans `04_code`, versions déployables dans `07_releases`) | [[10_PERSONAL/15_PORTFOLIO/HANDOFF\|HANDOFF]] |
| `ABROAD/` | bourses, Campus France, emploi et études à l'étranger | [[10_PERSONAL/13_ABROAD/HANDOFF\|HANDOFF]] |
| `exhorte_github_profil/` | copie locale du dépôt du profil GitHub public (dépôt git) | `README.md` |
| `Scheduled/` | tâches planifiées (veilles, rapports) : un dossier par projet puis par tâche, registre de toutes les tâches | [[10_PERSONAL/Scheduled/README\|README]] |
| `_MEMOIRE/` | sessions avec Claude, fichiers créés, inventaires | [[10_PERSONAL/_MEMOIRE/README\|README]] |
| `_A-SUPPRIMER/` | quarantaine : ce que Claude juge inutile, à vider par vous | `LISEZ-MOI.md` |

## Où ranger quoi
| Je veux ranger… | Dans… |
|---|---|
| un CV ou une lettre pour une entreprise | `JOB/DOCUMENTATION/` (`Par-Cible`, `Stage`, `General`) |
| une candidature suivie (statut, relance) | `JOB/SUIVI/` et `CANDIDATURES/` |
| une analyse datée (GitHub, CV, marché) | `PROFESSIONAL/ANALYSES/` ou `JOB/ANALYSES/` |
| une décision | `<projet>/DECISIONS/` |
| une session de discussion | `_MEMOIRE/SESSIONS/` (globale) ou `<projet>/SESSIONS/` (propre au projet) |
| un fichier fabriqué avec Claude, toutes catégories | `_MEMOIRE/CREATIONS/<catégorie>/`, listé dans son catalogue |
| le rapport ou la procédure d'une tâche planifiée | `Scheduled/<Projet>/<tache>/` (voir `Scheduled/REGISTRE.md`) |
| une version à déployer du site | `portfolio/07_releases/` |

## Conventions
- Dates au format `YYYY-MM-DD` ; sessions `YYYY-MM-DD_S<NN>_<sujet>.md` ; analyses datées jamais écrasées (voir `PROFESSIONAL/DOCUMENTATION/CONVENTIONS.md`).
- Fichiers créés avec Claude : nom préfixé par la catégorie (`CV_`, `LETTRE_`, `MESSAGES_`, `DOCS-PROJET_`, `OUTILS_`).
- `ARCHIVE/` n'est jamais supprimée. Pas de commit ni de push par l'agent.
- Peu de sous-dossiers : viser trois niveaux sous un projet, hors dépôts de code ; ne créer un sous-dossier que s'il contient déjà plusieurs fichiers.
- Les noms qui commencent par `_` sont des dossiers ou fichiers de gestion (mémoire, historique, quarantaine).
