---
type: strategy
title: Liquidity Sweep
status: testing
execution: discretionary
markets:
  - "[[XAUUSD]]"
  - "[[BTCUSD]]"
  - "[[EURUSD]]"
timeframe: M15
style: intraday
created: 2026-09-26
updated: 2026-11-22
tags:
  - topic/trading/smc
---

# ♟️ Liquidity Sweep

> Stratégie issue des concepts **SMC** (Smart Money Concepts). Les règles ci-dessous sont un **squelette** à remplacer par mes règles réelles.

## Principe
Les stops s'accumulent au-dessus des sommets et sous les creux évidents (liquidité). Le prix va souvent « chercher » cette liquidité (sweep) avant de repartir dans l'autre sens. On trade le **rejet** après le sweep, dans le sens du contexte supérieur.

## Contexte (timeframe supérieur)
- *(à compléter : biais H4/H1, zone de prix)*

## Déclencheur (timeframe d'entrée)
- Sweep d'un plus haut/plus bas identifié (ex. range asiatique)
- Changement de structure (CHoCH / BOS) sur le timeframe d'entrée
- *(à compléter)*

## Entrée · Stop-loss · Take-profit
- Entrée : *(à compléter)*
- Stop-loss : au-delà de la mèche du sweep
- Take-profit : liquidité opposée ; *(à compléter)*

## Invalidation
- *(à compléter)*

## Checklist pré-trade
- [ ] Contexte HTF aligné
- [ ] Session favorable
- [ ] R:R ≥ objectif
- [ ] Risque conforme à [[Risk-Management]]

## Statistiques
Voir le dashboard web → **Trading** (par stratégie) ou :
```base
filters:
  and:
    - 'type == "trade"'
    - 'file.hasLink(this.file)'
views:
  - type: table
    name: Trades
    order:
      - date
      - market
      - direction
      - r
      - result
    summaries:
      r: Sum
```
