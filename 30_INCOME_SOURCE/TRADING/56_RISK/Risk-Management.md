---
type: doc
title: Règles de gestion du risque
status: stable
domain: trading
created: 2026-09-26
updated: 2026-09-26
review: 2026-10-31
---

# 🛡️ Gestion du risque

> Mes règles, fixées **à froid**. Les valeurs sont à définir par moi — le dashboard web compare ensuite mes trades à ces règles.

| Règle | Valeur | Pourquoi |
|---|---|---|
| Risque maximum par trade | *(à définir)* % | |
| Perte maximum par jour | *(à définir)* % ou *(n)* pertes | |
| Perte maximum par semaine | *(à définir)* % | |
| R:R minimum | *(à définir)* | |
| Nombre maximum de trades par jour | *(à définir)* | |
| Marchés autorisés | [[XAUUSD]], [[BTCUSD]], [[EURUSD]], [[GBPUSD]], [[GBPJPY]] | |

## Règles comportementales
- Pas de trade de revanche : après *(n)* pertes consécutives, arrêt pour la journée.
- Pas de trade sans les cases de la checklist de la stratégie.
- Chaque trade est journalisé (template **Trade**) le jour même.
