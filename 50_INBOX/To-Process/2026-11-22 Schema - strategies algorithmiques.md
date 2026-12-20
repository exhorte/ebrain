---
type: inbox
status: to-process
captured: "2026-11-22 12:00"
source: agent
origin: ai
agent: claude-code
verified: false
created: "2026-11-22"
---

# Schéma — stratégies algorithmiques (à valider)

Contexte : réorganisation de [[STRATEGIES|53_STRATEGIES]] pour accueillir les stratégies de trading algorithmique. Les agents ne modifient ni `00_SYSTEM/` ni `01_DASHBOARD/` (AGENTS.md §2) : voici donc les amendements **proposés**, à appliquer par toi ou sur ton feu vert.

## Déjà en place (hors zones protégées)

- `50_TRADING/53_STRATEGIES/` : `Discretionary/` (Liquidity-Sweep, Breakout-Retest déplacés, `execution: discretionary` ajouté), `Algorithmic/` (vide, prêt), index [[STRATEGIES]].
- `90_TEMPLATES/` : `Strategy-Algo.md` et `Backtest.md`.
- `50_TRADING/58_ALGORITHMIC/` : existait déjà (Backtests, EAs, MT5, Research), inchangé.

## À amender dans `00_SYSTEM/PROPERTY-SCHEMA.md` (version 1.0 → 1.1)

1. **§4 Stratégie** — ajouter les propriétés : `execution` (`algorithmic` `discretionary`), `platform` (`mt5` `python` `tradingview` `other`), `language` (`mql5` `python` `pine` `other`), `version` (texte, ex. `"0.1"`), `repo` (URL GitHub).
2. **§2 Types** — la ligne `strategy` devient : `53_STRATEGIES/Discretionary/` et `53_STRATEGIES/Algorithmic/<Nom>/`, templates `Strategy.md` et `Strategy-Algo.md`.
3. **§2 Types** — nouveau type `backtest`, dans `58_ALGORITHMIC/Backtests/<Nom>/`, template `Backtest.md`.
4. **§4** — propriétés du `backtest` : `date`, `strategy` (lien), `strategy_version`, `kind` (`in-sample` `out-of-sample` `walk-forward` `forward-demo` `live`), `market`, `timeframe`, `period_start`, `period_end`, `data_source`, `initial_deposit`, `trades`, `net_profit`, `win_rate`, `profit_factor`, `expectancy_r`, `max_drawdown`, `verdict` (`pass` `fail` `inconclusive`).

## À amender ailleurs

- `00_SYSTEM/TAGGING-SYSTEM.md` : ajouter `topic/trading/algo`.
- `01_DASHBOARD/📈 Trading.md` : sous « Stratégies », ajouter `Index et stratégies algorithmiques : [[STRATEGIES]]`.
- `AGENTS.md` §2 : rien à changer (le chemin `53_STRATEGIES/` reste valide).

## Question ouverte

`50_TRADING/57_SYSTEMS/` est vide et sans rôle défini dans le schéma. À toi de dire s'il doit accueillir les « systèmes » (stratégie + risque + exécution) ou être retiré.
