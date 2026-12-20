---
type: strategy
title: Breakout Retest
status: testing
execution: discretionary
markets:
  - "[[EURUSD]]"
  - "[[GBPJPY]]"
  - "[[XAUUSD]]"
timeframe: M15
style: intraday
created: 2026-09-26
updated: 2026-11-22
tags:
  - topic/trading
---

# ♟️ Breakout Retest

> Squelette de stratégie à remplacer par mes règles réelles.

## Principe
Après la cassure franche d'un niveau clé, attendre que le prix revienne **tester** ce niveau (ancienne résistance devenue support, ou inversement) et entrer sur confirmation.

## Déclencheur
- Cassure avec clôture au-delà du niveau
- Retest du niveau avec bougie de rejet **clôturée**
- *(à compléter)*

## Entrée · Stop-loss · Take-profit
- Entrée : après clôture de la bougie de retest
- Stop-loss : de l'autre côté du niveau retesté
- Take-profit : *(à compléter)*

## Invalidation
- Réintégration franche du niveau

## Checklist pré-trade
- [ ] Cassure nette (pas une mèche)
- [ ] Bougie de retest clôturée
- [ ] R:R ≥ objectif
- [ ] Risque conforme à [[Risk-Management]]

## Statistiques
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
