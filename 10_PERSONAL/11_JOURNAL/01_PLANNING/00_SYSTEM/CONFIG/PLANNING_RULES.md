---
type: system-config
title: Personal Management — Planning Rules
status: active
origin: ai
agent: claude-code
verified: false
created: 2026-12-06
updated: 2026-12-06
tags:
  - planning/system
---

# PLANNING RULES

↑ [[10_PERSONAL/11_JOURNAL/01_PLANNING/SYSTEM_GUIDELINES|System Guidelines]] · [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/CONFIG/SYSTEM_CONFIG|System Config]]

> [!info] Rôle
> Règles et contraintes de planification. En cas de doute, ce fichier tranche.

## R1 — Hiérarchie unique

```text
YEAR ─► MONTH ─► WEEK ─► DAY
```

Pas de trimestre, pas de cycle de trois semaines, pas de semestre.

| Sens | Flux |
|---|---|
| Descendant (planification) | objectifs annuels → orientent les mensuels → les hebdomadaires → les quotidiens (champ `parent_obj`) |
| Montant (bilans) | revues quotidiennes → alimentent la revue hebdomadaire → la mensuelle → l'annuelle |

## R2 — Trois objectifs principaux maximum

À chaque niveau (Year, Month, Week, Day) : **au plus 3** objectifs principaux, chacun avec un identifiant stable.
Les tâches, projets et actions secondaires ne sont pas limités. `check` signale tout plan dépassant 3 objectifs renseignés.

## R3 — Semaine dimanche → samedi, bornée au mois

La semaine suit le cycle **dimanche → samedi**, mais **aucun dossier de semaine ne déborde sur un autre mois** :
- La **dernière semaine** d'un mois s'arrête au dernier jour de ce mois (on n'ajoute pas les jours du mois suivant pour atteindre 7 jours ; les fichiers du dossier ne citent que les jours présents).
- La **première semaine** d'un mois qui commence en cours de semaine ne contient que les jours restants de cette semaine (du 1er du mois au samedi).
- Un mois ne contient donc que ses propres jours, et chaque dossier `WEEK_<début>_TO_<fin>/` porte exactement les dates incluses.

## R4 — Sélection par date réelle

Toute consolidation (finances, routines, tâches, productivité) sélectionne les pages quotidiennes par leur propriété `date`. Les dashboards mensuels listent toutes les semaines du mois (première semaine à partir du 1er du mois, puis chaque dimanche).

## R5 — Source unique de vérité

| Information | Source unique | Affichée (jamais recopiée) dans |
|---|---|---|
| Transactions | tableaux *Daily Financial Log* des pages quotidiennes | Financial Reviews, dashboards |
| Définition des routines | ROUTINE_LIBRARY | pages quotidiennes générées |
| Exécution des routines | cases des pages quotidiennes | revues, dashboards |
| Objectifs d'une période | son `*_PLAN.md` | dashboards, revues, plans enfants |
| Priorités | les `*_EISENHOWER.md` et la matrice quotidienne | dashboards |
| Analyses de marché détaillées | Trading Workspace (`50_TRADING/`) | lien depuis les pages de planification |
| Paramètres | SYSTEM_CONFIG | moteur |

## R6 — Génération contrôlée

- On ne crée pas toutes les pages d'une année d'avance. On génère : l'année et le mois au besoin, la semaine (avec uniquement ses jours inclus dans le mois) au plus tard le dimanche ou le 1er du mois.
- La génération ne remplace jamais un fichier existant ; relancer une commande est sans risque.
- Une page quotidienne se crée toujours avec sa semaine complète.

## R7 — Rythme

| Moment | Action |
|---|---|
| Chaque matin | ouvrir la page du jour, fixer Focus + 3 objectifs, routines du matin, Market Analysis |
| Chaque soir | Night Routine : Day Review, finances, Next Day Plan |
| Samedi / dimanche | Market Review, Week Review, Inbox, génération et préparation de la semaine suivante |
| Fin de mois | Month Review + Month Financial Review + MONTH_PLAN suivant |
| Fin d'année | Year Review + Year Financial Review + YEAR_PLAN suivant |

## R8 — Modification des fichiers

1. Les fichiers de période appartiennent à Exhorte : un agent IA ne les modifie qu'à sa demande et ne réécrit jamais une note existante en entier.
2. On ne supprime rien : on archive dans `01_ARCHIVE/` (années terminées dans `COMPLETED_YEARS/`).
3. Ne jamais saisir de données fictives dans `01_PLANNING/` (les tests utilisent un vault temporaire).
4. Après une modification de structure : lancer `check`.
