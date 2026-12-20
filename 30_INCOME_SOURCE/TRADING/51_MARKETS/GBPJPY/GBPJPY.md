---
type: market
symbol: GBPJPY
title: GBPJPY — Livre sterling / Yen
asset_class: forex
status: watching
bias: neutral
created: 2026-09-26
updated: 2026-09-26
---

# 💴 GBPJPY — cross très volatil

## Caractéristiques
- Cross sans dollar, amplitude journalière importante : stops plus larges, donc taille de position ajustée pour garder un risque constant en %.
- Sensible au sentiment de risque (yen refuge) et aux politiques BoE / BoJ.

## Sessions actives
- Fin de session asiatique et session de Londres.

## Événements macro à surveiller
- Décisions BoE et BoJ, interventions sur le yen.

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
