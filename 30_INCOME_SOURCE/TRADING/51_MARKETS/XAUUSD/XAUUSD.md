---
type: market
symbol: XAUUSD
title: XAUUSD — Or / Dollar US
asset_class: metal
status: active
bias: neutral
created: 2026-09-26
updated: 2026-09-26
---

# 🥇 XAUUSD — Or contre dollar US

## Caractéristiques
- Actif refuge ; très sensible aux **taux réels américains**, au **dollar (DXY)** et au risque géopolitique.
- Volatilité intraday élevée, mouvements rapides autour des annonces macro.

## Sessions actives
- Londres (ouverture) et New York (ouverture + annonces US).

## Corrélations à surveiller
- Inverse du DXY et des rendements réels US (tendance générale, pas une règle).

## Niveaux clés (mis à jour chaque semaine)
- *(à compléter)*

## Événements macro à surveiller
- CPI, NFP, décisions de la Fed (FOMC), discours de la Fed.

## Trades sur ce marché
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
      - direction
      - strategy
      - r
      - result
    sort:
      - property: date
        direction: DESC
    summaries:
      r: Sum
```
