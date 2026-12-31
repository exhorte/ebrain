---
type: system-guidelines
title: Personal Management — System Guidelines
status: active
origin: ai
agent: claude-code
verified: false
created: 2026-12-06
updated: 2026-12-06
tags:
  - planning/system
---

# SYSTEM GUIDELINES

> [!warning] Changement du 2026-12-09 (prime sur la suite de ce document)
> La page quotidienne n'a que cinq groupes : **Main Objectives · Morning Routine · Daily Tasks · Night Routine · Notes & Reflections**.
> Retirés : Eisenhower du jour, Market Analysis et Market Review, time blocking, **suivi financier** (à tous les niveaux), revue de performance.
> La liste des routines du matin et du soir est dans ROUTINE_LIBRARY. Chaque période a 4 fichiers (plus de FINANCIAL_REVIEW). Les sections 4, 6 et 8 ci-dessous ne décrivent plus la page quotidienne.

↑ [[10_PERSONAL/11_JOURNAL/01_PLANNING/README|README]] · [[10_PERSONAL/11_JOURNAL/01_PLANNING/DASHBOARD|Dashboard]]

> [!info] Document de référence pour les humains **et les agents IA**
> Un agent qui découvre le système lit, dans l'ordre : ce fichier → [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/CONFIG/SYSTEM_CONFIG|SYSTEM_CONFIG]] → [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/CONFIG/PLANNING_RULES|PLANNING_RULES]] → la page du jour. Il n'a pas besoin de lire les autres périodes.

## 1. Règles architecturales

1. Tout le système vit dans `10_PERSONAL/11_JOURNAL/01_PLANNING/`. Il ne modifie aucun autre dossier du vault.
2. Trois zones : `00_SYSTEM/` (règles, templates, moteur), `<année>/` (périodes, directement sous la racine), `01_ARCHIVE/` (historique).
3. Chaque fichier a une fonction unique (voir [[10_PERSONAL/11_JOURNAL/01_PLANNING/README|README]] › Fichiers principaux).
4. La logique vit dans un seul moteur : `00_SYSTEM/SCRIPTS/core/pm_core.js`. Templater, la CLI et les dashboards l'appellent ; aucune logique n'est dupliquée dans les notes.
5. Les paramètres vivent dans un seul fichier : SYSTEM_CONFIG (bloc JSON).

## 2. Hiérarchie Year > Month > Week > Day

- 4 niveaux, pas de trimestre. Chaque niveau a 5 fichiers (DASHBOARD, PLAN, EISENHOWER, REVIEW, FINANCIAL_REVIEW) ; le jour a **une seule page**.
- Semaine **dimanche → samedi**, strictement bornée aux limites du mois (pas de jours du mois suivant ni du mois précédent dans un dossier de semaine).
- Chaque page porte des liens vers sa période parente (propriétés `year_plan`, `month_plan`, `week_plan`) et une barre de navigation calculée (parent, précédent / suivant, fichiers de la période).
- Détails : [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/CONFIG/NAMING_CONVENTIONS|NAMING_CONVENTIONS]].

## 3. Limite de trois objectifs principaux

- Year, Month, Week, Day : **3 objectifs maximum** chacun, déclarés comme tâches portant `[obj_id:: …]`.
- Chaque objectif cite l'objectif du niveau supérieur qu'il sert : `[parent_obj:: OBJ-…]`.
- Les tâches et projets secondaires ne sont pas limités.

## 4. Matrice d'Eisenhower

- Présente aux 4 niveaux : fichiers indépendants pour Year / Month / Week, section intégrée dans la page quotidienne.
- Titres de quadrants commençant par `Q1`…`Q4`. Format et règles : [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/REFERENCES/EISENHOWER_MATRIX|EISENHOWER_MATRIX]].

## 5. Routines

- Définies **une seule fois** dans [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/REFERENCES/ROUTINE_LIBRARY|ROUTINE_LIBRARY]] (bloc JSON).
- Insérées dans une page quotidienne **uniquement** les jours où elles sont prévues.
- Exécution suivie **uniquement** dans les pages quotidiennes : case cochée = Completed ; `[rt_status:: Partially Completed]` ; `[rt_status:: Missed]`.

## 6. Finances

- Les transactions se saisissent **uniquement** dans le *Daily Financial Log* de la page quotidienne (tableaux Income / Expenses / Non-Income Inflows), en **XOF**, montants positifs.
- Les revues financières (Week, Month, Year) et les dashboards **calculent** Total Income, Total Expenses, Net Cash Flow par **date réelle**.
- Emprunt reçu → *Non-Income Inflows* (non compté). Remboursement → *Expenses* / `Debt`.
- Une ligne invalide bloque l'affichage des totaux de la période (pas de chiffre faux). Règles : [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/REFERENCES/FINANCIAL_CATEGORIES|FINANCIAL_CATEGORIES]].
- Ne jamais inventer de donnée financière.

## 7. Revues

- Quatre niveaux : Daily (dans la page du jour), Weekly, Monthly, Yearly.
- Les chiffres sont calculés ; la revue écrit la synthèse, les leçons et les décisions propres à sa période, sans recopier le niveau inférieur.
- Méthode : [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/REFERENCES/REVIEW_FRAMEWORK|REVIEW_FRAMEWORK]].

## 8. Intégration du Trading Workspace

| Dans Personal Management | Dans le Trading Workspace (`50_TRADING/`, [[01_DASHBOARD/📈 Trading\|📈 Trading]]) |
|---|---|
| Market Analysis quotidienne : fait / pas fait, points clés en une ligne | analyses détaillées SMC/ICT, technique, fondamentale, corrélations |
| calendrier économique vérifié, événements importants | ForexFactory, notes d'événements |
| Market Review samedi + dimanche (routine) | journal de trading, statistiques de performance |
| *Market Review & Preparation* du WEEK_PLAN (résumé + niveaux clés) | stratégies, recherche, MT5, Expert Advisors (`20_PROJECTS/ACTIVE/TRADING_OS`) |
| discipline et régularité | gestion du risque |

- Paires suivies : XAUUSD, BTCUSD, EURUSD, GBPUSD, GBPJPY (liens vers `50_TRADING/51_MARKETS/<PAIR>/<PAIR>`).
- Corrélations surveillées : DXY, US10Y, EURUSD, USDJPY, NQ100, SP500, Silver, Brent, BTC.
- **Interdit** : recopier une analyse complète dans une page de planification, créer un second espace de trading, inventer un chemin. Les modèles de nom des analyses détaillées se configurent dans SYSTEM_CONFIG (`trading.daily_analysis_note_pattern`, `trading.weekly_review_note_pattern`).

## 9. Conventions de nommage

Anglais pour dossiers, fichiers, propriétés et identifiants ; français pour la documentation. Liens toujours en chemin complet. Détails : [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/CONFIG/NAMING_CONVENTIONS|NAMING_CONVENTIONS]].

## 10. Règles de modification des fichiers

| Qui | Peut | Ne doit pas |
|---|---|---|
| Exhorte | tout éditer | — |
| Moteur (Templater / CLI) | **créer** des fichiers absents | modifier ou remplacer un fichier existant |
| Dashboards (DataviewJS) | lire et afficher | écrire quoi que ce soit |
| Agent IA | lire ; générer des périodes via la CLI ; proposer des changements dans `70_INBOX/` ; éditer une note **à la demande** d'Exhorte en préservant ses propriétés YAML | supprimer, déplacer, réécrire une note entière, saisir des données fictives ou inventer des faits |

- Ne rien supprimer : archiver dans `01_ARCHIVE/` (années terminées → `COMPLETED_YEARS/`, anciens systèmes → `OLD_SYSTEMS/`).
- Modifier un template n'affecte que les pages créées **ensuite**.
- Après toute modification de structure : `node 10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/SCRIPTS/cli/pm.js check` et `node --test 10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/SCRIPTS/tests/`.

## 11. Interdictions de duplication

1. Une transaction n'existe que dans une page quotidienne.
2. Une routine n'est définie que dans la ROUTINE_LIBRARY.
3. Un objectif n'est écrit que dans le plan de sa période (les dashboards l'affichent, les plans enfants le citent par son ID).
4. Les dashboards incorporent (`![[…#Section]]`) ou calculent ; ils ne recopient pas.
5. Une analyse de marché détaillée n'existe que dans le Trading Workspace.
6. Un paramètre n'existe que dans SYSTEM_CONFIG (exception documentée : la racine `DEFAULT_ROOT` du moteur).

## 12. Pour un agent IA — accès rapide

| Besoin | Lecture |
|---|---|
| Où en est Exhorte aujourd'hui ? | page du jour (`node …/cli/pm.js today --dry-run` donne son chemin) |
| Objectifs actuels | `YEAR_PLAN`, `MONTH_PLAN`, `WEEK_PLAN` courants (tâches `[obj_id:: …]`) |
| Santé du système | `node …/cli/pm.js check` |
| Routines d'une date | `node …/cli/pm.js routines YYYY-MM-DD` |
