---
type: system-config
title: Personal Management — System Config
status: active
origin: ai
agent: claude-code
verified: false
created: 2026-12-06
updated: 2026-12-06
tags:
  - planning/system
---

# SYSTEM CONFIG

↑ [[10_PERSONAL/11_JOURNAL/01_PLANNING/README|README]] · [[10_PERSONAL/11_JOURNAL/01_PLANNING/SYSTEM_GUIDELINES|System Guidelines]]

> [!info] Rôle
> **Seul fichier de paramètres** du système. Le bloc JSON ci-dessous est lu par le moteur
> `00_SYSTEM/SCRIPTS/core/pm_core.js` (Templater, CLI Node, vues DataviewJS).
> Modifier une valeur ici suffit : aucun autre fichier ne la recopie.
> Les routines sont dans [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/REFERENCES/ROUTINE_LIBRARY|ROUTINE_LIBRARY]],
> les catégories financières dans [[10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/REFERENCES/FINANCIAL_CATEGORIES|FINANCIAL_CATEGORIES]].

## Paramètres (lisibles par la machine)

```json
{
  "root": "10_PERSONAL/11_JOURNAL/01_PLANNING",
  "planning_dir": "",
  "templates_dir": "00_SYSTEM/TEMPLATES",
  "currency": "XOF",
  "week_start": "Sunday",
  "week_end": "Saturday",
  "hierarchy": ["YEAR", "MONTH", "WEEK", "DAY"],
  "max_objectives": 3,
  "deadline_horizon_days": 14,
  "language": {
    "folders": "en",
    "files": "en",
    "properties": "en",
    "documentation": "fr"
  },
  "followed_pairs": ["XAUUSD", "BTCUSD", "EURUSD", "GBPUSD", "GBPJPY"],
  "correlation_assets": ["DXY", "US10Y", "EURUSD", "USDJPY", "NQ100", "SP500", "Silver", "Brent", "BTC"],
  "trading": {
    "dashboard": "01_DASHBOARD/📈 Trading",
    "market_note_pattern": "30_INCOME_SOURCE/TRADING/51_MARKETS/{pair}/{pair}",
    "analysis_dir": "30_INCOME_SOURCE/TRADING/52_ANALYSIS",
    "journal_daily_dir": "30_INCOME_SOURCE/TRADING/54_JOURNAL/Daily",
    "journal_weekly_dir": "30_INCOME_SOURCE/TRADING/54_JOURNAL/Weekly",
    "strategies": "30_INCOME_SOURCE/TRADING/53_STRATEGIES/STRATEGIES",
    "risk": "30_INCOME_SOURCE/TRADING/56_RISK/Risk-Management",
    "daily_analysis_note_pattern": "",
    "weekly_review_note_pattern": "",
    "economic_calendar_url": "https://www.forexfactory.com/calendar"
  }
}
```

## Explication des paramètres

| Clé | Valeur | Rôle |
|---|---|---|
| `root` | `10_PERSONAL/11_JOURNAL/01_PLANNING` | Racine du système (chemin depuis la racine du vault). Le moteur a la même valeur en constante d'amorçage `DEFAULT_ROOT` : les deux doivent rester identiques. |
| `planning_dir` | *(vide)* | Sous-dossier des périodes Year > Month > Week > Day sous `root`, s'il y en a un. Vide = les périodes (`2026/`, `2027/`...) sont directement sous `root`. |
| `templates_dir` | `00_SYSTEM/TEMPLATES` | Templates rendus par le moteur (variables `{{...}}`). |
| `currency` | `XOF` | Devise unique des montants. |
| `week_start` / `week_end` | Sunday / Saturday | **Règle fondamentale** : cycle dimanche → samedi, **strictement borné au mois** (aucune semaine ne déborde sur le mois suivant ; la première semaine d'un mois peut débuter le 1er en cours de semaine). |
| `max_objectives` | 3 | Limite d'objectifs principaux par période (contrôlée par `check`). |
| `deadline_horizon_days` | 14 | Horizon des « échéances proches » du dashboard général. |
| `followed_pairs` | 5 paires | Paires affichées dans la Market Analysis quotidienne et les niveaux hebdomadaires. |
| `correlation_assets` | 9 actifs | Actifs de corrélation à surveiller. |
| `trading.*` | chemins | Liens vers le **Trading Workspace** existant (`30_INCOME_SOURCE/TRADING/` + `01_DASHBOARD/📈 Trading`), mis à jour le 2026-12-28. |

## Trading Workspace — champs à compléter

Le Trading Workspace n'a pas encore de convention de nom pour les analyses détaillées.
Ces deux champs sont **volontairement vides** (aucun chemin inventé) :

- `daily_analysis_note_pattern` — modèle de chemin de l'analyse quotidienne détaillée, par exemple `30_INCOME_SOURCE/TRADING/54_JOURNAL/Daily/{date}` (variables : `{date}`, `{week_start}`).
- `weekly_review_note_pattern` — modèle de chemin de la revue de marché hebdomadaire, par exemple `30_INCOME_SOURCE/TRADING/54_JOURNAL/Weekly/{week_start}`.

Une fois renseignés, les **nouvelles** pages générées contiendront le lien. Tant qu'ils sont vides, les pages affichent un champ `market_analysis_link` à remplir à la main.

## Réglages des plugins (à faire par Exhorte dans Obsidian)

| Plugin | Réglage | Valeur |
|---|---|---|
| Templater | Template folder location | `10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/TEMPLATES/COMMANDS` |
| Templater | Script files folder location | `10_PERSONAL/11_JOURNAL/01_PLANNING/00_SYSTEM/SCRIPTS/core` |
| Templater | Trigger Templater on new file creation | désactivé (inutile) |
| Templater | Startup templates (optionnel) | `PM_TODAY` — crée la semaine en cours au démarrage |
| Dataview | Enable JavaScript Queries | **activé** |
| Dataview | Enable Inline JavaScript Queries | facultatif |
