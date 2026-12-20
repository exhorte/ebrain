---
type: doc
title: "Scheduled — hub des tâches planifiées"
kind: "index"
created: 2026-11-05
updated: 2026-11-05
origin: ai
agent: claude-cowork
verified: false
---

# Scheduled — hub des tâches planifiées

Tout ce qui tourne automatiquement (veilles, rapports, rappels) est rangé ici, **un dossier par projet, puis un dossier par tâche**. Le suivi de toutes les tâches est dans [[REGISTRE]].

## Structure
```
Scheduled/
├── README.md              ← ce fichier (règles)
├── REGISTRE.md            ← une ligne par tâche (calendrier, statut, dernier rapport)
└── <Projet>/              ← même nom que le dossier du projet dans PERSONAL
    └── <tache>/           ← nom court en minuscules, sans espace
        ├── PROMPT.md      ← procédure complète (source de vérité, modifiable)
        ├── ETAT.md        ← mémoire de la tâche (ce qui a déjà été vu ou traité)
        ├── JOURNAL.md     ← une ligne par exécution
        └── rapports/      ← un fichier par exécution : YYYY-MM-DD_<tache>.md
```
Tâches actuelles : [[JOB/veille-emploidakar/PROMPT|veille-emploidakar]].

## Règles
- La tâche planifiée elle-même ne contient qu'un court message : « lis `PROMPT.md` et suis-le ». Pour changer le comportement, on modifie `PROMPT.md` (pas besoin de recréer la tâche).
- Une exécution n'écrit **que** dans le dossier de sa tâche (+ sa ligne du registre). Les rapports ne sont jamais écrasés.
- Aucune tâche n'envoie d'email, ne postule ni ne supprime : elle prépare, tu décides.
- Une tâche qui a besoin de l'ordinateur (lire et écrire dans le coffre) ne tourne que si l'ordinateur est allumé, en ligne, avec l'application Claude ouverte. Sinon elle peut être manquée : le journal le montre.
- Nommer les rapports par date (`YYYY-MM-DD`), conventions de `PERSONAL/README.md` ; pas de sous-dossier avant d'avoir plusieurs fichiers.

## Ajouter une tâche
1. Créer `Scheduled/<Projet>/<tache>/` avec `PROMPT.md`, `ETAT.md`, `JOURNAL.md` et `rapports/` (copier ceux de [[JOB/veille-emploidakar/PROMPT|veille-emploidakar]] comme modèle).
2. Créer la tâche planifiée (calendrier, accès à l'ordinateur, notification) avec un message court qui pointe vers le `PROMPT.md`.
3. Ajouter une ligne dans [[REGISTRE]] (identifiant de la tâche, calendrier, statut).
4. Ajouter un pointeur dans le `HANDOFF.md` du projet concerné.

## Idées de prochaines tâches (non créées)
- Relances : rappel à J+7–10 et J+21 des candidatures envoyées (lit `SUIVI/suivi-candidatures.md`).
- Veille d'autres sources : ConcoursN, LinkedIn, sites carrières des banques.
- Bilan hebdomadaire de la recherche d'emploi (candidatures, réponses, relances dues).
