---
type: project
title: "ABROAD"
aliases: ["Migration internationale", "Études à l'étranger"]
status: planned
health: on-track
domain: life
priority: medium
outcome: ""
start:
due:
progress: 0
repo: ""
business: ""
created: "2026-10-24"
updated: "2026-10-27"
review:
origin: ai
agent: claude-code
verified: false
---

# 🚀 ABROAD

## 🎯 Outcome
> Résultat vérifiable qui dira que le projet est terminé (Règle 03).

*(à définir par Exhorte — aucun outcome n'a été inventé)*

Modèle de formulation, à remplir ou à réécrire (autre voie possible : emploi, immigration) : « Obtenir une admission financée en [filière] à l'étranger pour la rentrée [année] ».

## Pourquoi
Projet créé lors de l'import du dossier `google-drive` (2026-10-24) à partir du dossier `migration_international`. Il héberge les CV « Master IA 2026 » déjà produits. Structuré le 2026-10-27 en branches pour piloter au même endroit les bourses d'études étrangères, les admissions (dont Campus France), l'emploi à l'étranger et l'immigration.

**Objectif lié :** `Vivre ou étudier à l'étranger` — *note supprimée le 2026-12-20 avec le dossier `DECISIONS/`, à recréer si besoin* (Règle 09).

## Périmètre
- **Dans le périmètre :** toute démarche qui suppose de partir : bourses d'études étrangères, admissions (dont Campus France), emploi à l'étranger, expatriation et immigration (visas, résidence). Contenu déjà présent : les CV Master IA (`DOCUMENTATION/Campus-France/CV-Master-IA/`, versions du 2026-10-04 et du 2026-10-10). « Campus France » est bien un sujet du projet (confirmé par Exhorte le 2026-10-27).
- **Frontière avec [[10_PERSONAL/12_JOB/PROJECT|JOB]] :** la recherche d'emploi locale à Dakar reste dans ce projet-là ; ici, tout ce qui demande un départ.
- **Hors périmètre :** les documents administratifs et d'identité liés : ils sont dans `10_PERSONAL/16_LIFE_PRIVATE/` (voir [[Documents-Index]]).

## Fichiers du projet
- [[HANDOFF]] · [[TASKS]] · [[Suivi-Opportunites]]
- Code : sans objet

## Branches
| Dossier | Contenu |
|---|---|
| `OPPORTUNITES/` | une note par bourse, programme ou offre (`YYYY-MM-DD Nom.md`, la date est l'échéance), rangée par voie : `Bourses/`, `Etudes/`, `Emploi-Etranger/`, `Immigration/` |
| `CANDIDATURES/` | un dossier par candidature déposée ou en préparation (projet d'études, lettre de motivation, CV adapté, échanges). Première candidature : [[10_PERSONAL/13_ABROAD/CANDIDATURES/2026-Campus-France/CANDIDATURE\|Campus France 2026]] |
| `RESEARCH/Pays/` | une note par pays : coût de la vie, langue, visa, marché de l'emploi |
| `DOCUMENTATION/` | modèles réutilisables : `Campus-France/CV-Master-IA/`, `Lettres/`, `Checklists/` (pièces à fournir par procédure) |
| `DECISIONS/` · `MEETINGS/` · `SESSIONS/` | choix de pays ou de voie, rendez-vous et entretiens, sessions IA |

## Règles de rangement
- Les pièces (passeport, diplômes, relevés) ne sont jamais copiées ici : les checklists renvoient aux fiches `15.xx` ([[Documents-Index]]). Les originaux et les dossiers PDF assemblés restent dans `10_PERSONAL/16_LIFE_PRIVATE/`.
- Aucun identifiant ni mot de passe (Campus France, portails de bourses) dans le vault.
- Aucune échéance, aucun critère ni aucun montant sans la source officielle : l'URL est notée dans la note de l'opportunité.

## Notes liées
```base
filters:
  and:
    - 'file.hasLink(this.file)'
views:
  - type: table
    name: Notes liées
    order:
      - file.name
      - type
      - status
      - file.mtime
```
