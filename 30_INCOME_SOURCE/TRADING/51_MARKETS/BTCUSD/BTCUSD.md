---
type: market
symbol: BTCUSD
title: BTCUSD — Bitcoin / Dollar US
asset_class: crypto
status: active
bias: neutral
created: 2026-09-26
updated: 2026-09-26
---

# ₿ BTCUSD — Bitcoin contre dollar US

## Caractéristiques
- Marché ouvert **24/7**, volatilité élevée, liquidations en cascade possibles.
- Sensible à la liquidité globale, aux flux (ETF), et au sentiment de risque.

## Sessions actives
- Pas de session officielle ; volumes plus forts pendant le chevauchement Londres / New York.

## Corrélations à surveiller
- Actifs risqués (indices tech) sur certaines périodes — corrélation instable.

## Niveaux clés (mis à jour chaque semaine)
- *(à compléter)*

## Événements à surveiller
- Annonces macro US, flux ETF, événements réglementaires.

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
