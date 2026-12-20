---
type: system
title: 10_PERSONAL/11_JOURNAL — Personal Journal
status: active
created: 2026-09-26
updated: 2026-12-12
origin: mixed
agent: claude-code
verified: false
---

# 🗂️ 10_PERSONAL/11_JOURNAL — Personal Journal

> Zone « vie personnelle » du Personal OS d'Exhorte : identité, vision, décisions, idées, notes, citations, et le planning opérationnel. Réorganisé le 2026-12-12 autour d'une architecture minimaliste à 5 dossiers.

## 1. Vision

Un espace qui fonctionne comme **journal électronique personnel et référentiel**, simple à utiliser au quotidien, sans devenir un deuxième système de gestion de projet ou de planification. `10_PERSONAL/11_JOURNAL` répond à ces questions :

| Question | Réponse |
|---|---|
| Où retrouver mes informations personnelles ? | [[10_PERSONAL/IDENTITY\|IDENTITY]] (racine de `10_PERSONAL`, depuis le 2026-12-20) |
| Où consulter ma vision de vie ? | [[10_PERSONAL/LIFE_VISION\|LIFE_VISION]] (racine de `10_PERSONAL`, depuis le 2026-12-20) |
| Où suivre mes disciplines quotidiennes (étude, travail) ? | `03_DISCIPLINES/` |
| Où capturer idées, visualisations, choses à retenir ? | `02_CAPTURES/` (IDEA, IMMORTALIZE, VISUALIZE) |
| Où enregistrer une idée (ancien système) ? | `04_RESOURCES/IDEAS/` |
| Où conserver une note ? | `04_RESOURCES/NOTES/` |
| Où retrouver une citation ? | `04_RESOURCES/QUOTES/` |
| Où accéder à mon planning ? | [[01_PLANNING/DASHBOARD\|01_PLANNING]] |
| Où retrouver les anciennes informations ? | `99_ARCHIVE/` |

## 2. Dossiers

```text
10_PERSONAL/11_JOURNAL/
├── README.md                  ce fichier
├── 00_HOME/
│   └── DASHBOARD.md            page d'accueil
├── 01_PLANNING/                système Personal Management — INDÉPENDANT, voir sa propre doc
├── 02_CAPTURES/
│   ├── IDEA/
│   ├── IMMORTALIZE/
│   └── VISUALIZE/
├── 03_DISCIPLINES/             disciplines quotidiennes à étudier et à travailler (une page par discipline)
├── 04_RESOURCES/
│   ├── IDEAS/                   idées (projets, produits, amélioration…)
│   ├── NOTES/                   notes générales, apprentissages, observations
│   └── QUOTES/                  citations
└── 99_ARCHIVE/                  anciennes structures et contenus inactifs (rien n'est supprimé)
```

> **Note du 2026-12-20** : `03_PERSONAL` (qui regroupait `IDENTITY.md`, `LIFE_VISION.md`, `IDENTITY-VISUALIZATION/`, `DECISIONS/`, `DISCIPLINES/`) a été dissous par une réorganisation manuelle d'Exhorte. `IDENTITY.md` et `LIFE_VISION.md` sont remontés à la racine de `10_PERSONAL/` ; `DISCIPLINES/` est devenu `03_DISCIPLINES/` ; un nouveau dossier `02_CAPTURES/` (IDEA, IMMORTALIZE, VISUALIZE) est apparu — son usage exact reste à documenter. `IDENTITY-VISUALIZATION/` et `DECISIONS/` ont été supprimés (confirmé intentionnel par Exhorte). Les liens de ce fichier et des autres pages du vault ont été corrigés en conséquence ; le contenu factuel n'a pas été modifié.

### `01_PLANNING` — système indépendant

`01_PLANNING` est le système **Personal Management** construit le 2026-12-06 (cascade Année → Mois → Semaine → Jour, matrice d'Eisenhower, routines, revues). Il a sa propre documentation (`01_PLANNING/README.md`, `SYSTEM_GUIDELINES.md`) et son propre moteur (`00_SYSTEM/SCRIPTS/`, testé — `node --test 01_PLANNING/00_SYSTEM/SCRIPTS/tests/`). **On n'y touche pas depuis l'extérieur** : les objectifs opérationnels, tâches, routines et finances restent dedans ; tout le reste de `10_PERSONAL/11_JOURNAL` n'y ajoute rien et ne le modifie pas.

Nécessite les plugins Obsidian **Dataview** (JS queries activées) et **Templater** — pas encore installés au 2026-12-12 : les blocs `dataviewjs` du dashboard ne s'affichent pas tant qu'ils ne sont pas activés (voir `01_PLANNING/README.md` § Installation).

## 3. Distinction Personal Journal / Personal Management / Knowledge Resources

| | Contient | Évolue |
|---|---|---|
| **10_PERSONAL/IDENTITY.md, LIFE_VISION.md** | Qui je suis, ma direction de vie | Rarement — révisé en revue (`review` YAML) |
| **02_CAPTURES / 03_DISCIPLINES** (Personal Journal) | Captures (idées, visualisation), disciplines quotidiennes | Régulièrement |
| **01_PLANNING** (Personal Management) | Objectifs datés, tâches, routines, finances, revues | Quotidiennement |
| **04_RESOURCES** (Knowledge Resources) | Idées, notes, citations capturées au fil du temps | En continu, capture libre |

Les événements et réflexions d'une journée précise restent dans les pages quotidiennes de `01_PLANNING`. Une réflexion qui mérite d'exister indépendamment de la journée va dans `04_RESOURCES/NOTES/`.

## 4. Conventions

- Dossiers et fichiers d'ancrage en anglais ; contenu en français.
- Dates ISO `YYYY-MM-DD`.
- Nouvelle discipline : `03_DISCIPLINES/NOM-DE-LA-DISCIPLINE.md` (une page par discipline, contenu libre — pas de template imposé).
- Nouvelle idée : `04_RESOURCES/IDEAS/IDEA-NAME.md`, `type: idea`.
- Nouvelle note : `04_RESOURCES/NOTES/Titre.md`, `type: personal-note` (template léger, libre).
- Nouvelle citation : `04_RESOURCES/QUOTES/`, avec auteur et source — **jamais inventés**.
- Les détails de propriétés YAML pour ces types sont dans [[00_SYSTEM/PROPERTY-SCHEMA|PROPERTY-SCHEMA]].

## 5. Utilisation quotidienne

1. Matin : [[00_HOME/DASHBOARD|DASHBOARD]] → lien vers la note du jour dans `01_PLANNING`.
2. Au fil de la journée : capture dans `70_INBOX/` (règle générale du vault) ou directement dans `04_RESOURCES/` si la destination est évidente.
3. Revue hebdomadaire/mensuelle : dans `01_PLANNING` (inchangé).
4. Revue de `03_DISCIPLINES` / `02_CAPTURES` : seulement à la date indiquée par `review` dans chaque fichier (pas quotidien).

## 6. Historique

- **2026-09-26** : création initiale (`11_IDENTITY`, `12_GOALS`, `14_PERSONAL` — gabarits).
- **2026-12-06** : construction du système Personal Management (alors `13_PLANNING`).
- **2026-12-12** : dossier renommé `10_LIFE` → `10_PERSONAL/11_JOURNAL`, puis réorganisation complète selon cette architecture (`13_PLANNING` → `01_PLANNING`, fusion de `11_IDENTITY`/`12_GOALS` dans `03_PERSONAL`, création de `04_RESOURCES`, archivage dans `99_ARCHIVE`). Détails : `99_ARCHIVE/` et `SESSIONS/` du projet concerné.
- **2026-12-12** (suite) : ajustement manuel par Exhorte de `01_PLANNING/` — suppression du sous-dossier interne redondant `01_PLANNING/01_PLANNING/` (les années `2026/`, `2027/`… sont désormais directement sous `01_PLANNING/`), suppression de `02_KNOWLEDGE/` (capture déplacée vers `04_RESOURCES/`) et renommage de `03_ARCHIVE/` en `01_ARCHIVE/`. Moteur, config et liens mis à jour en conséquence ; 4/4 tests et `check` repassent sans erreur nouvelle.
- **2026-12-20** : `10_JOURNAL` → `10_PERSONAL/11_JOURNAL` (numérotation de zone) ; `03_PERSONAL` dissous par réorganisation manuelle d'Exhorte (`IDENTITY.md`/`LIFE_VISION.md` remontés à la racine de `10_PERSONAL/`, `DISCIPLINES/` → `03_DISCIPLINES/`, nouveau `02_CAPTURES/`, `IDENTITY-VISUALIZATION/` et `DECISIONS/` supprimés). Liens corrigés, tests et `check` repassent sans erreur nouvelle.
