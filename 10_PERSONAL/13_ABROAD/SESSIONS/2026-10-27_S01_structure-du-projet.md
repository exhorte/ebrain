---
type: session
date: "2026-10-27"
project: "[[20_PROJECTS/PERSONAL/Migration-Internationale/PROJECT|Migration-Internationale]]"
agent: claude-code
duration:
origin: ai
created: "2026-10-27"
---

# 🧑‍💻 2026-10-27 Claude Code - Structure du projet

## Objectif de la session
Donner au projet un cadre pour suivre la recherche de bourses d'études étrangères, les admissions (dont Campus France), l'emploi à l'étranger, l'expatriation et l'immigration, sans nouvelle zone dans le vault.

## Ce qui a été fait
- Lecture des règles du vault (constitution, conventions de nommage, schéma des propriétés) et du suivi de candidatures de `Recherche-Emploi`, pris comme modèle.
- Création des dossiers : `OPPORTUNITES/{Bourses, Etudes, Emploi-Etranger, Immigration}`, `CANDIDATURES/`, `RESEARCH/Pays/`, `DOCUMENTATION/{Lettres, Checklists}`.
- Création de `Suivi-Opportunites.md` : tableau vide (échéance, opportunité, voie, statut, prochaine action, note) et mode d'emploi.
- `PROJECT.md` mis à jour : périmètre élargi, frontière avec `Recherche-Emploi`, sections Branches et Règles de rangement, modèle de formulation pour l'outcome. L'`outcome` reste vide.
- `HANDOFF.md` et `TASKS.md` mis à jour.
- Sur demande suivante : note objectif `10_LIFE/12_GOALS/Vivre-ou-Etudier-a-l-Etranger.md` créée (modèle Goal, `horizon` et `target` vides, « Pourquoi » et « Résultat mesurable » laissés à Exhorte), liée au projet dans les deux sens.
- Sur demande suivante : dossier de suivi `CANDIDATURES/2026-Campus-France/` créé : `CANDIDATURE.md` (fiche centrale : statut, source officielle, étapes, échéances, formations, liens), `Pieces.md` (pièces ↔ fiches `15.xx`), `Echanges.md` (journal), `Formations/` et `Redaction/` (vides). Tableaux et champs laissés vides : procédure, pièces, échéances et statut viennent de la source officielle et d'Exhorte, rien n'a été écrit de mémoire.

## Décisions
- Un seul projet pour toutes les voies ; les voies sont des dossiers de `OPPORTUNITES/`, pas des projets séparés.
- Suivi par tableau et une note par opportunité (modèle de `suivi-candidatures.md`) ; un type de note « opportunité » dans `PROPERTY-SCHEMA` pourra venir plus tard, sur décision d'Exhorte.
- Aucune bourse, aucune date, aucun critère ni montant n'a été inventé : les choix d'opportunités appartiennent à Exhorte.
- `ROADMAP.md` n'est pas créé (hors de la demande). La note objectif de `10_LIFE/12_GOALS/` a été créée ensuite, sur demande.

## Problèmes rencontrés
- Le contrôle automatique des commandes shell a échoué par intermittence (aucun verdict, pas un refus) : la création des dossiers a été faite après plusieurs tentatives. Les fichiers ont été écrits avec les outils d'édition.

## Prochaines actions
- [ ] Définir l'outcome dans `PROJECT.md`
- [ ] Choisir les voies à suivre et remplir `Suivi-Opportunites.md`
- [x] Créer la note objectif « Vivre ou étudier à l'étranger » dans `10_LIFE/12_GOALS/` et la relier au projet
- [ ] Compléter la note objectif (pourquoi, résultat mesurable, jalons, horizon, date cible)
- [ ] Candidature Campus France 2026 : noter la source officielle et les échéances, lister les pièces, choisir les formations
- [ ] Rédiger les modèles de lettres et les checklists de pièces (renvoi aux fiches `15.xx`)

## Fichiers modifiés
- `20_PROJECTS/PERSONAL/Migration-Internationale/Suivi-Opportunites.md` (créé)
- `20_PROJECTS/PERSONAL/Migration-Internationale/PROJECT.md`
- `20_PROJECTS/PERSONAL/Migration-Internationale/HANDOFF.md`
- `20_PROJECTS/PERSONAL/Migration-Internationale/TASKS.md`
- 8 dossiers créés (vides)
- `10_LIFE/12_GOALS/Vivre-ou-Etudier-a-l-Etranger.md` (créé)
- `20_PROJECTS/PERSONAL/Migration-Internationale/CANDIDATURES/2026-Campus-France/` : `CANDIDATURE.md`, `Pieces.md`, `Echanges.md` (créés), `Formations/` et `Redaction/` (dossiers vides)
