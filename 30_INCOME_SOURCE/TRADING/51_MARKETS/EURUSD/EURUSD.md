---
type: market
symbol: EURUSD
title: EURUSD — Euro / Dollar US
asset_class: forex
status: watching
bias: neutral
created: 2026-09-26
updated: 2026-09-26
---

# 💶 EURUSD — Euro contre dollar US

## Caractéristiques
- Paire la plus échangée au monde : spreads serrés, mouvements plus « techniques ».
- Pilotée par le différentiel de politique monétaire BCE / Fed.

## Sessions actives
- Londres et chevauchement Londres / New York.

## Événements macro à surveiller
- Décisions BCE et Fed, CPI zone euro et US, NFP.

## Niveaux clés (mis à jour chaque semaine)
- *(à compléter)*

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
