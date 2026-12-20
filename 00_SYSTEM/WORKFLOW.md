---
type: system
title: Workflow
status: stable
created: 2026-09-26
updated: 2026-09-26
---

# 🔁 WORKFLOW

```text
Capture → Inbox → Classer → Distiller → Connecter → Dashboard → Revue → Archive
```

## 1. Capture — tout va dans `50_INBOX/`

Idée, message, article, vidéo, pensée, document, capture d'écran. Aucun classement à ce stade (Règle 01).

| Sous-dossier | Pour |
|---|---|
| `Quick-Capture/` | Notes rapides (Obsidian mobile, dashboard web, raccourci) |
| `Ideas/` | Idées brutes |
| `Links/` | Liens à lire/voir |
| `Screenshots/` | Captures d'écran (pièces jointes par défaut) |
| `Notes/` | Notes plus longues à retravailler |
| `Downloads/` | Fichiers reçus |
| `To-Process/` | Questions, propositions d'agents, éléments à décider |

## 2. Classer — l'arbre de décision (chaque soir, 10 min)

```text
Est-ce actionnable ?
├── Oui → a-t-il une fin et un résultat ?
│   ├── Oui → PROJET        → 20_PROJECTS/ (ou une tâche dans TASKS.md d'un projet)
│   └── Non → AREA           → 10_PERSONAL/11_JOURNAL/ ou 30_INCOME_SOURCE/<ENTREPRISE>/
└── Non → est-ce une information à garder ?
    ├── Ressource brute (livre, vidéo, repo) → 40_RESOURCES/<FORMAT>/
    ├── Idée / compréhension à moi          → 40_RESOURCES/KNOWLEDGE/ (concept, evergreen — zone 40_KNOWLEDGE/ séparée jamais créée, voir HANDOFF)
    ├── Pensée personnelle                  → 10_PERSONAL/11_JOURNAL/04_RESOURCES/NOTES/
    ├── Business                            → 30_INCOME_SOURCE/
    ├── Trading                             → 30_INCOME_SOURCE/TRADING/
    └── Plus utile                          → 60_ARCHIVE/
```

Le dashboard web propose ce classement en un clic (page **Inbox → Classer**) : il déplace la note et met à jour `type`/`status`.

## 3. Distiller

```text
Information brute → Information utile → Connaissance
```

- Une ressource consommée (`status: consumed`) doit produire au moins une note `concept` ou `evergreen` écrite avec mes mots → la ressource passe en `processed`.
- Maturité d'une connaissance : `seed` (brouillon) → `growing` (reliée, enrichie) → `evergreen` (stable, réutilisable).

## 4. Connecter

Chaque note importante reçoit au moins un lien vers un contexte supérieur : `[[Projet]]`, `[[Entreprise]]`, `[[MOC - …]]`, `[[Concept]]` (Règle 09).

## 5. Planification — méthode 6 mois → jour

```text
6 mois (YYYY-Hn) → 3 mois (YYYY-Qn) → mois (YYYY-MM) → 3 semaines (YYYY-Www-Www) → semaine (YYYY-Www) → jour (YYYY-MM-DD)
```

- Chaque horizon hérite de son parent (`parent: "[[…]]"`) et ne contient que ce qui fait avancer l'horizon supérieur.
- Début de période : **Plan** (objectifs, 3 max). Fin de période : **Bilan** (fait / pas fait / leçons).
- Le dashboard web crée la note de la période courante avec les bonnes dates et le bon parent.

## 6. Rituels

### Chaque jour (10 min)
1. Ouvrir [[🏠 Home]] (ou le dashboard web).
2. Créer la note du jour → choisir le **Top 3**.
3. Le soir : cocher, écrire 3 lignes de journal, vider l'inbox.

### Chaque semaine — dimanche (45 min)
Suivre [[Weekly-Review-Checklist]] : inbox à zéro, projets à jour, HANDOFF à jour, trading review, plan de la semaine suivante.

### Tous les 3 semaines (30 min)
Bilan du cycle : objectifs du cycle atteints ? Ajuster le cycle suivant.

### Chaque mois (1 h)
Suivre [[Monthly-Review-Checklist]] : finances, projets, objectifs, santé du vault (page **Santé** du dashboard).

### Chaque trimestre (2 h)
Bilan du trimestre, nouveau plan trimestriel, mise à jour de [[NOW]] et de [[ME]].

## 7. Git (sauvegarde + historique)

```bash
git add -A && git commit -m "vault: revue hebdo 2026-W39" && git push
```

Un commit par revue hebdomadaire minimum. Le repository est **privé**.
