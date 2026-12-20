---
type: report
title: Personal Management — rapport final de construction
status: proposed
origin: ai
agent: claude-code
verified: false
created: 2026-12-06
related: "[[10_JOURNAL/01_PLANNING/README]]"
tags:
  - planning/system
---

# Personal Management — rapport final (Phase 8)

Audit et plan : [[70_INBOX/To-Process/2026-12-06 Personal Management - audit et plan]] (architecture validée par Exhorte le 2026-12-06 ; anciennes notes de planification laissées supprimées, sur sa décision).

## 1. Éléments construits

| Zone | Contenu |
|---|---|
| Documentation | `README.md`, `DASHBOARD.md`, `SYSTEM_GUIDELINES.md` |
| `00_SYSTEM/CONFIG/` | `SYSTEM_CONFIG.md` (paramètres JSON), `NAMING_CONVENTIONS.md`, `PLANNING_RULES.md` |
| `00_SYSTEM/REFERENCES/` | `EISENHOWER_MATRIX.md`, `TASK_CATEGORIES.md`, `ROUTINE_LIBRARY.md` (9 routines, JSON), `FINANCIAL_CATEGORIES.md` (JSON), `REVIEW_FRAMEWORK.md` |
| `00_SYSTEM/TEMPLATES/` | 19 templates : YEAR / MONTH / WEEK / DAY + Eisenhower ×3 + Dashboard ×3 + Review ×3 + Financial Review ×3 |
| `00_SYSTEM/TEMPLATES/COMMANDS/` | 5 commandes Templater : `PM_TODAY`, `PM_NEW_DAY`, `PM_NEW_WEEK`, `PM_NEW_MONTH`, `PM_NEW_YEAR` |
| `00_SYSTEM/SCRIPTS/` | `core/pm_core.js` (moteur), `views/pm_view.js` (13 widgets DataviewJS), `cli/pm.js` (CLI), `tests/pm.test.js` |
| `01_PLANNING/` | `2026/` (5 fichiers), `2026/12_DECEMBER/` (5), `WEEK_2026-12-06_TO_2026-12-12/` (5 + 7 pages quotidiennes) — 22 fichiers, **vides de données** |
| `02_KNOWLEDGE/` | `INBOX.md` (capture + procédure de traitement), `IDEAS/`, `QUOTES/`, `REFLECTIONS/` |
| `03_ARCHIVE/` | `COMPLETED_YEARS/`, `OLD_SYSTEMS/` (vides) |

## 2. Automatisations opérationnelles

| Automatisation | Où | État |
|---|---|---|
| Génération année / mois / semaine (+7 jours) / jour, idempotente | CLI Node | ✅ testée |
| Même génération depuis Obsidian | Templater (`COMMANDS/`) | ⏳ prête, **non exécutée** : Templater n'est pas installé |
| Calcul dimanche / samedi / 7 dates / transitions mois-année | moteur | ✅ testé |
| Injection des routines selon le jour | moteur | ✅ testée |
| Liens parent / enfant / navigation | templates + widget `nav` / `children` | ✅ liens vérifiés par `check` |
| Consolidation financière (jour, semaine, mois, année, catégorie, type, évolution mensuelle, comparaison) | moteur + widget `finance` + CLI `finance` | ✅ testée |
| Dashboards dynamiques | DataviewJS | ✅ exécutés avec un Dataview simulé ; ⏳ rendu réel à vérifier après installation de Dataview |
| Contrôle de cohérence | CLI `check` + widget `check` (DASHBOARD › System Health) | ✅ testé ; vault réel : 0 erreur, 0 avertissement |

## 3. Plugins

| Plugin | Requis | Disponible dans le vault |
|---|---|---|
| Dataview (JavaScript Queries activé) | oui, pour tous les dashboards et revues | **non** — à installer |
| Templater | oui, pour générer depuis Obsidian (sinon CLI) | **non** — à installer |
| Tasks | non (choix : cases natives + `[due:: ]`) | non |
| Bases, Properties, Backlinks (natifs) | utiles, non requis | oui |

## 4. Tests réalisés

`node --test 10_LIFE/01_PLANNING/00_SYSTEM/SCRIPTS/tests/` → **5 suites, 0 échec**, dans un vault temporaire supprimé après chaque test (aucune donnée fictive dans le vrai vault ; vérifié : aucun dossier temporaire restant).

| # | Test du cahier des charges | Résultat |
|---|---|---|
| 1 | Création d'une année | ✅ |
| 2 | Création d'un mois | ✅ |
| 3 | Semaine dimanche-samedi (depuis un mercredi) | ✅ |
| 4 | Sept pages quotidiennes nommées correctement | ✅ |
| 5 | Routines insérées selon le jour (samedi, dimanche, lundi) | ✅ |
| 6 | Liens entre périodes (+ titres incorporés) | ✅ |
| 7 | Page quotidienne manquante détectée (+ routine le mauvais jour, 4 objectifs, date incohérente, montant négatif, semaine ne commençant pas un dimanche, propriété manquante, lien cassé) | ✅ |
| 8 | Consolidation de transactions fictives | ✅ |
| 9 | Net Cash Flow (emprunt exclu, dette distinguée) | ✅ |
| 10 | Agrégation mensuelle à travers une frontière de mois | ✅ |
| 11 | Agrégation annuelle à travers une frontière d'année | ✅ |
| 12 | Affichage des dashboards (tous les widgets) | ✅ (Dataview simulé) |
| 13 | Aucun doublon ni écrasement à la seconde génération | ✅ (+ vérifié sur le vault réel) |

Tests complémentaires : année bissextile, ligne invalide ⇒ aucun total, une erreur d'une année ne bloque pas l'année suivante.

## 5. Limitations

1. Les dashboards n'ont pas été vus dans Obsidian (plugins absents) : rendu visuel à valider.
2. Les commandes Templater n'ont pas été exécutées dans Obsidian.
3. Pas de lien automatique vers l'analyse de marché détaillée : `trading.daily_analysis_note_pattern` et `trading.weekly_review_note_pattern` sont vides dans SYSTEM_CONFIG (aucune convention n'existe dans `50_TRADING/`).
4. « Aujourd'hui » = date locale de la machine qui exécute (Obsidian ou Node).
5. Les liens d'un template modifié ne s'appliquent qu'aux pages créées ensuite (aucune réécriture automatique, par principe).

## 6. Actions manuelles restantes (Exhorte)

1. Installer **Dataview** (+ *Enable JavaScript Queries*) et **Templater** (dossiers indiqués dans le README › Installation).
2. Ouvrir `10_LIFE/01_PLANNING/DASHBOARD` et vérifier l'affichage ; signaler tout widget en erreur.
3. Remplir `YEAR_PLAN` 2026 (ou directement 2027 avec `PM_NEW_YEAR`), `MONTH_PLAN` de décembre, `WEEK_PLAN` de la semaine.
4. Décider des modèles de nom des analyses de marché détaillées et les renseigner dans SYSTEM_CONFIG.

## 7. Propositions hors périmètre (non appliquées)

- `01_DASHBOARD/📅 Planning.md` et `BASES/Planning.base` décrivent l'ancien système (6 mois → … → jour, `type: plan`). Proposition : y remplacer le contenu par un lien vers `10_LIFE/01_PLANNING/DASHBOARD`.
- `01_DASHBOARD/💰 Finance.md` / `Finance.base` (une note par transaction) coexistent avec le nouveau Daily Financial Log. Proposition : choisir une seule source pour les finances personnelles.
- `00_SYSTEM/CONTEXT/NOW.md` parle du trimestre Q4 et de l'ancien cycle : à mettre à jour à la prochaine revue.
- `90_TEMPLATES/` a disparu du disque (suppression non commitée, 31 templates) alors qu'`AGENTS.md` y renvoie.
