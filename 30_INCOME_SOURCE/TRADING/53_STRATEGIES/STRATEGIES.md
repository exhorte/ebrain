---
type: doc
title: Stratégies — index et règles de rangement
status: stable
domain: trading
created: 2026-11-22
updated: 2026-11-22
review: 2027-02-22
origin: ai
agent: claude-code
verified: false
tags:
  - topic/trading
---

# ♟️ STRATÉGIES

> Registre unique de **toutes** mes stratégies, discrétionnaires et algorithmiques. Contexte supérieur : [[📈 Trading]] · risque : [[Risk-Management]].

## Principe

- **Une stratégie = une note** `type: strategy`, quel que soit son mode d'exécution. Les trades, les backtests et le dashboard la retrouvent par son nom (`strategy: "[[Nom]]"`).
- Ce qui distingue une stratégie algorithmique d'une stratégie discrétionnaire est la **propriété** `execution` (`algorithmic` / `discretionary`), pas le dossier (Constitution, principe 3). Les dossiers ne servent qu'à ranger.
- **53 = la fiche d'identité** (quoi, pourquoi, règles, paramètres, statut). **58 = l'atelier** (EA, backtests, MT5, recherche). Le **code** vit dans GitHub (Règle 06).

## Où est quoi

```text
50_TRADING/
├── 53_STRATEGIES/
│   ├── STRATEGIES.md                 ← ce fichier
│   ├── Discretionary/                ← Liquidity-Sweep, Breakout-Retest
│   └── Algorithmic/
│       └── <Nom-Kebab>/              ← un dossier par stratégie algorithmique
│           ├── <Nom-Kebab>.md        ← la fiche (template Strategy-Algo)
│           └── Source/               ← fichier d'origine importé, jamais modifié
└── 58_ALGORITHMIC/
    ├── Backtests/<Nom-Kebab>/        ← une note par test (template Backtest)
    ├── EAs/                          ← documentation des EA (le code est dans GitHub)
    ├── MT5/                          ← terminal, courtier, presets, environnement
    └── Research/                     ← recherche algorithmique transverse
```

| Je veux ranger… | Où | Template |
|---|---|---|
| une stratégie algorithmique | `53_STRATEGIES/Algorithmic/<Nom>/<Nom>.md` | `Strategy-Algo` |
| le fichier d'origine que j'importe | `53_STRATEGIES/Algorithmic/<Nom>/Source/` | — |
| un résultat de backtest | `58_ALGORITHMIC/Backtests/<Nom>/YYYY-MM-DD <Nom> vX.Y <marché> <TF> <type>.md` | `Backtest` |
| la doc d'un EA | `58_ALGORITHMIC/EAs/<Nom-EA>.md` | — |
| le code (MQL5, Python) | un dépôt GitHub, lien dans `repo` | — |
| une stratégie manuelle (SMC, ICT…) | `53_STRATEGIES/Discretionary/<Nom>.md` | `Strategy` |

## Cycle de vie (`status`)

`idea` → `testing` → `active` → `retired`. Pour une stratégie algorithmique :

| Statut | Entrée |
|---|---|
| `idea` | règles écrites, rien de mesuré |
| `testing` | au moins un backtest daté et lié |
| `active` | critères de passage de la fiche remplis (out-of-sample, forward-test démo) |
| `retired` | critère de retrait atteint ; on archive, on ne supprime pas (Règle 10) |

## Importer une stratégie algorithmique

1. Déposer le fichier tel quel dans `Algorithmic/<Nom-Kebab>/Source/`.
2. Créer la fiche depuis `Strategy-Algo` et n'y reporter que ce que la source dit ; le reste reste vide. Si une IA a normalisé le contenu : `origin: mixed`, `agent`, `verified: false` jusqu'à relecture.
3. Si la source contient du code, le pousser dans GitHub et renseigner `repo`.
4. Les tests vont dans `58_ALGORITHMIC/Backtests/<Nom-Kebab>/` avec `strategy: "[[Nom-Kebab]]"`.

## Vue d'ensemble

```base
filters:
  and:
    - 'type == "strategy"'
    - '!file.inFolder("90_TEMPLATES")'
views:
  - type: table
    name: Algorithmiques
    filters:
      and:
        - 'execution == "algorithmic"'
    order:
      - file.name
      - status
      - markets
      - timeframe
      - platform
      - version
      - updated
  - type: table
    name: Discrétionnaires
    filters:
      and:
        - 'execution == "discretionary"'
    order:
      - file.name
      - status
      - markets
      - timeframe
      - style
      - updated
```

## Liens

- Plateforme de trading automatique en cours : [[20_PROJECTS/ACTIVE/trading-operating-system/HANDOFF|Trading Operating System]] (sa recherche de stratégies reste dans `07_trading_strategy/` du projet).
- Gestion du risque : [[Risk-Management]]
