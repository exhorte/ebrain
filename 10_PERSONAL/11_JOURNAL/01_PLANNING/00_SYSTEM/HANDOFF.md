---
type: handoff
title: Personal Management — HANDOFF
status: active
origin: ai
agent: claude-code
verified: false
created: 2026-12-06
updated: 2026-12-06
tags:
  - planning/system
---

# HANDOFF — Personal Management

> Point de reprise pour le prochain agent. Le dossier projet `20_PROJECTS/ACTIVE/Exhorte-Personal-OS/` n'existe plus sur le disque : le HANDOFF et les notes de session de ce système vivent ici.

## État au 2026-12-06

- Système **construit et testé** (phases 1 à 8) : voir [[10_PERSONAL/11_JOURNAL/01_PLANNING/README|README]] et le rapport [[70_INBOX/To-Process/2026-12-06 Personal Management - rapport final]].
- Périodes générées : `2026/`, `2026/12_DECEMBER/`, `WEEK_2026-12-06_TO_2026-12-12/` (22 fichiers, sans données).
- Tests : `node --test 10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/SCRIPTS/tests/` → 5/5. `check` sur le vault réel → 0 erreur.
- **Rien n'est commité** (le vault contient par ailleurs ~280 changements non commités d'autres travaux).

## Changement du 2026-12-09 — page quotidienne simplifiée (NON TESTÉ)

- Cinq groupes : Main Objectives · Morning Routine · Daily Tasks · Night Routine · Notes & Reflections. The Push et Workout sont dans Morning Routine.
- Décidé par Exhorte : suivi financier retiré à tous les niveaux. Routines marché (analyse, revue) retirées.
- Modifiés : DAY_TEMPLATE, les 7 pages de la semaine (elles étaient vierges), ROUTINE_LIBRARY, dashboards et revues (templates et pages), `pm_core.js`, `pm_view.js`, `pm.js`, `pm.test.js`, README, SYSTEM_GUIDELINES.
- **Aucun terminal ne démarrait** (Git Bash : fork 0xC0000142 ; PowerShell : « path not found » / `pwsh.exe` ENOENT) : tests et `check` **non exécutés**. À lancer en premier.
- Restes à supprimer (avec l'accord d'Exhorte) : les 3 `*_FINANCIAL_REVIEW.md` générés (vidés, `status: retired`), les 3 templates `*_FINANCIAL_REVIEW_TEMPLATE.md`, `FINANCIAL_CATEGORIES.md` et le code finances/marché inutilisé (le moteur charge encore `FINANCIAL_CATEGORIES` : ne pas supprimer ce fichier sans adapter `loadConfig`).
- Documentation pas encore alignée en détail : PLANNING_RULES, NAMING_CONVENTIONS, TASK_CATEGORIES, REVIEW_FRAMEWORK, SYSTEM_CONFIG.
- Les chiffres de l'état du 2026-12-06 ci-dessus sont dépassés.

### Nouvelles routines (même jour, NON TESTÉ)

- Liste fournie par Exhorte, appliquée à ROUTINE_LIBRARY, aux 7 pages et à `pm.test.js`. Matin : 20 Tractions, Capture Sky, Following the Market, English Training (1 h), Deep 30 min (lun–jeu). Soir : Daily Expense Review, Daily Review, Listen Universe, Plan Next Day.
- Absents de sa liste mais conservés à sa demande : Deep 60 min du week-end et Workout du samedi 06:00. Pas de Deep le vendredi (sa liste dit lundi à jeudi).
- « Daily Expense Review » a deux puces à remplir en texte (`Income :`, `Outcome :`) ; le suivi financier calculé reste retiré.
- Ensuite retirés à la demande d'Exhorte : la case « Daily Review » (RT-DAY-REVIEW) et le sous-groupe `### Next Day Plan`. Le sous-groupe `### Day Review` et la case « Plan Next Day » restent.
- Remplace la mention « The Push et Workout » ci-dessus. `TASK_CATEGORIES.md` cite encore les anciennes routines.

- Ajoutés le matin : « Plan Next Week » chaque samedi et « Plan Next Month » le dernier samedi du mois (champ `monthly: "last"`).

### Vérification du 2026-12-09

Terminal revenu (PowerShell) : tests **4/4** et `check` sur le vault réel **0 erreur, 0 avertissement**. Les mentions « NON TESTÉ » / « non exécutés » ci-dessus sont levées. Rien n'est commité.

## En attente d'Exhorte

1. Installer Dataview (+ JavaScript Queries) et Templater ; réglages dans le README › Installation.
2. Vérifier le rendu du DASHBOARD et des pages dans Obsidian.
3. Renseigner `trading.daily_analysis_note_pattern` / `weekly_review_note_pattern` (SYSTEM_CONFIG) quand une convention existera dans `50_TRADING/`.
4. Statuer sur les propositions hors périmètre (rapport final § 7).

## Prochaines étapes possibles

- Corriger tout widget qui s'afficherait mal dans le vrai Dataview (seul un Dataview simulé a été testé).
- Générer la semaine suivante le samedi 12 ou le dimanche 13 décembre (`PM_TODAY` / `pm.js today`).

## Pièges

- Bash (Git Bash) échoue sur cette machine (`fork: Resource temporarily unavailable`) : utiliser PowerShell.
- En PowerShell, ne pas passer de code contenant `$1` / `$2` entre guillemets doubles (expansion de variables).
- Les fichiers de période ont le même nom dans chaque dossier : toujours lier en chemin complet.
- Modifier `root` impose de modifier aussi `DEFAULT_ROOT` dans `pm_core.js` et la constante `PM_ROOT` de `pm_view.js`.

## Sessions

- [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/SESSIONS/2026-12-06 claude-code - construction Personal Management]]
