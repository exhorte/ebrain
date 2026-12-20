---
type: session
date: "2026-11-22"
project: "[[20_PROJECTS/ARCHIVED/ebrain_os/PROJECT|ebrain_os]]"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-22"
---

# 🧑‍💻 2026-11-22 Claude Code - Structure stratégies algorithmiques

## Objectif de la session
Exhorte : analyser le vault et organiser `50_TRADING/53_STRATEGIES/` pour avoir un emplacement dédié aux stratégies de trading algorithmique, avant d'y importer un fichier de stratégie.

## Ce qui a été fait
- Lecture de `NOW`, de la constitution, du schéma de propriétés, des conventions de nommage et de `50_TRADING/`. Constat : `53_STRATEGIES/` ne contenait que deux squelettes discrétionnaires (Liquidity-Sweep, Breakout-Retest) ; `58_ALGORITHMIC/` (Backtests, EAs, MT5, Research) et `57_SYSTEMS/` existaient, vides, sans rôle dans le schéma. Aucun fichier du vault ne référence ces chemins en dehors de `PROPERTY-SCHEMA.md` et `AGENTS.md`.
- `53_STRATEGIES/` : création de `Discretionary/` (les deux notes y ont été déplacées, `execution: discretionary` ajouté) et de `Algorithmic/` (vide, un dossier par stratégie à l'import). Index et règles de rangement : [[STRATEGIES]].
- `90_TEMPLATES/` : nouveaux `Strategy-Algo.md` et `Backtest.md`.
- `58_ALGORITHMIC/` conservé tel quel : la fiche d'identité vit dans 53, l'implémentation et les mesures dans 58.
- Amendements de schéma proposés (non appliqués : `00_SYSTEM/` et `01_DASHBOARD/` sont en lecture seule pour un agent) : [[2026-11-22 Schema - strategies algorithmiques]].

## Décisions
- Une stratégie = une note `type: strategy`, algorithmique ou non ; la différence est la propriété `execution`, pas le dossier (principe 3 de la constitution).
- Déplacer les deux notes existantes dans `Discretionary/` : les liens `[[Liquidity-Sweep]]` et `strategy:` des trades sont par nom, donc intacts.

## Problèmes rencontrés
- Le code du dashboard web n'est pas sur ce poste : impossible de vérifier s'il lit `53_STRATEGIES/` récursivement. Le schéma dit qu'il lit par propriété.
- Les `.base` ajoutés (index et templates) n'ont pas été ouverts dans Obsidian.

## Prochaines actions
- [ ] Exhorte : donner le chemin du fichier de stratégie à importer
- [ ] Valider ou amender la proposition de schéma (inbox)
- [ ] Décider du rôle de `57_SYSTEMS/`

## Fichiers modifiés
- `50_TRADING/53_STRATEGIES/` (STRATEGIES.md, Discretionary/, Algorithmic/)
- `90_TEMPLATES/Strategy-Algo.md`, `90_TEMPLATES/Backtest.md`
- `70_INBOX/To-Process/2026-11-22 Schema - strategies algorithmiques.md`
