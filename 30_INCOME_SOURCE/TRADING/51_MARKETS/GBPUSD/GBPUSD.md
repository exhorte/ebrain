---
type: market
symbol: GBPUSD
title: GBPUSD — Livre sterling / Dollar US
asset_class: forex
status: watching
bias: neutral
created: 2026-09-26
updated: 2026-09-26
---

# 💷 GBPUSD — « Cable »

## Caractéristiques
- Plus volatile que EURUSD ; réagit fortement aux données britanniques et à la Banque d'Angleterre.

## Sessions actives
- Londres (principalement) et chevauchement avec New York.

## Événements macro à surveiller
- Décisions BoE et Fed, CPI UK et US, emploi UK.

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
