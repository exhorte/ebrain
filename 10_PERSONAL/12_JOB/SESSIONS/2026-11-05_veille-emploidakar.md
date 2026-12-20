---
type: session
title: "Session du 2026-11-05 — Création de la veille Emploi Dakar et du dossier Scheduled"
project: "[[20_PROJECTS/PERSONAL/Recherche-Emploi/PROJECT|Recherche-Emploi]]"
created: 2026-11-05
origin: ai
agent: claude-cowork
verified: false
---

# Session du 5 nov. 2026 — Veille Emploi Dakar

## En bref
Demande d'Exhorte : une tâche récurrente (lundi, mercredi, vendredi, 10 h) qui analyse en profondeur la newsletter Emploi Dakar et produit un rapport personnalisé, plus un dossier `Scheduled` dans PERSONAL pour gérer toutes les tâches planifiées. Construit ; première exécution le vendredi 6 nov.

## Décisions
- Hub central `PERSONAL/Scheduled/` rangé par projet puis par tâche (`Scheduled/<Projet>/<tache>/`), avec `README.md` (règles) et `REGISTRE.md` (toutes les tâches). Un dossier `schedule` dans chaque projet n'a pas été retenu : le registre central donne une vue d'ensemble, et chaque projet reçoit seulement un pointeur dans son `HANDOFF.md`.
- La tâche planifiée contient un court message : « lis `PROMPT.md` et suis-le ». La procédure vit dans le coffre et se modifie sans recréer la tâche.
- Traitement de tous les emails non traités (pas seulement ceux du jour), tri rapide de toutes les offres puis analyse approfondie de 8 offres au plus, déduplication par `ETAT.md`, rapport daté jamais écrasé.
- Aucun envoi, aucune candidature, aucune création de CV par la tâche : elle prépare, Exhorte décide (« prépare le dossier X »).
- Heure : Africa/Dakar ; départ à 09 h 42 (pas à 10 h pile) pour que le rapport soit prêt vers 10 h.
- Accès de la session à tout `PERSONAL` (le dossier `Scheduled` n'existait pas et un accès plus étroit était impossible) ; la tâche s'interdit d'ouvrir les autres projets.

## Limites
- L'ordinateur doit être allumé, en ligne, application Claude ouverte, sinon l'exécution peut être manquée ou se replier sur un message sans archivage.
- Les pages d'offres d'emploidakar.com étaient refusées aux outils web lors des essais du 4 nov. : la tâche utilise alors le navigateur de l'ordinateur, sinon analyse l'extrait.
- `_HISTORIQUE.md` non régénéré (script PowerShell, à lancer sous Windows).
