---
type: session
date: "2026-11-26"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-26"
---

# 🧑‍💻 Plateforme de stratégies — phases A et B, fondations C : NautilusTrader v2 moteur principal

Suite de [[2026-11-25-phase0-plateforme-de-strategies]]. La consigne d'Exhorte est la directive « Master Directive — Radical Platform
Transformation », avec trois points d'attention :
- comparer réellement les moteurs ;
- choisir un moteur principal et ajouter les autres seulement par adaptateurs ;
- séparer l'autonomie des agents de l'autorité financière.

## Objectif de la session
Reprendre l'audit, examiner les ADR contradictoires, rechercher et essayer les solutions externes, fixer l'architecture cible, puis
commencer les fondations.

## Ce qui a été fait
- **Worktree** `trading-operating-system-platform`, branche `feat/strategy-platform`. Les documents de Phase 0 y sont commités.
- **Phase A** : relu en entier les ADR 0001, 0002, 0005, 0026, 0036, 0037, 0041, 0044 et 0045. La revue est dans `docs/strategy-platform/08`.
- **Phase B, recherche** :
  - 41 dépôts lus par l'API GitHub (licence, activité) et les versions PyPI ;
  - un agent de recherche a lu la documentation officielle ;
  - résultat : 4 documents dans `docs/opensource/`.
- **Phase B, essai** : NautilusTrader **v1.231** (dernière 1.x, en fin de vie) et **v2.0.0rc9**, sous Windows et Python 3.14.
  - Données : une semaine de cotations **synthétiques** de l'or, au format XAUUSDm.
  - Chaque entrée passe par `evaluate_risk_state`, `risk_allowance` et `size_position` de Trading OS.
  - **v2 : 0,8 s contre 6,3 s en v1** ; mêmes 13 positions ; avec une perte journalière resserrée à 0,5 %, 21 entrées refusées par « Daily
    loss guard » ; deux lancements identiques donnent le même résultat.
- **Phase C** :
  - ADR 0046 à 0050, bandeaux sur les ADR remplacés, index ;
  - `CLAUDE.md` et `AGENTS.md` réécrits, bandeau sur la charte ;
  - documents 09 (architecture v2), 10 (plan v2) et 11 (état des livrables).
- **Code** dans `python/trading_os/platform/` :
  - `engine/` : épinglage de la version, conversion lots ↔ unités et instrument `Cfd`, porte de risque pure, manifeste et empreintes,
    `run_backtest` ;
  - `sdk/` : `TradingOsStrategy` avec `enter()`, journal des décisions, enregistrement des exceptions de rappel ;
  - extra `platform` dans `pyproject.toml` ;
  - **20 tests verts** (unitaires, architecture « seul `engine/` et `sdk/` importent Nautilus », contrat du moteur) ; `mypy` et `ruff` propres.

## Décisions
- **NautilusTrader v2** est le moteur principal, épinglé à `2.0.0rc9`, derrière une frontière unique (ADR 0050). LEAN, Freqtrade, Jesse,
  Backtrader, vectorbt, backtesting.py, ArcticDB et MLflow sont écartés ou reportés (raisons dans le rapport).
- Trading OS garde l'autorité financière : en live, le cœur refait la décision de risque et elle fait foi.
- Recherche rouverte (ADR 0047), agents libres sauf sur l'argent (ADR 0048), environnements et autorisations séparés (ADR 0049).

## Problèmes rencontrés
- **Premier lancement à froid de la v1 : 347 s** (compilation des modules et antivirus), puis 10 s.
- **Portage vers la v2**, l'API a beaucoup changé :
  - imports à plat ;
  - `StrategyConfig` n'est plus héritable ;
  - modèle de frais obligatoire ;
  - `is_net_flat` et `cache.quote` à la place des anciennes méthodes.
- **pandas 3** compte les horodatages en microsecondes : le moteur les lisait en 1970, et il a fallu les convertir en nanosecondes.
- **La v2 journalise une exception de stratégie et continue** : le SDK l'enregistre maintenant et le backtest échoue.
- Un test attendait un verrou alors que c'était le dimensionnement qui refusait : le budget restant était sous le risque du lot minimum.
  C'est le comportement voulu, et le test a été corrigé.
- La suite complète a d'abord échoué à la collecte : l'extra `mcp` manquait dans le nouveau venv. Il a été installé.

## Prochaines actions
- [ ] C4 : migration additive `0007` (schéma `research`, rôles), testée sur une base jetable. Il faut Docker.
- [ ] D1 (registre et versions immuables), D4 (S01 sur `TradingOsStrategy` et test de parité), E1 (historique XAUUSD depuis MT5).
- [ ] Exhorte : relancer l'application actuelle quand il le souhaite (`TradingOS.bat`), et vérifier l'EA dans MetaTrader.

## Fichiers modifiés
- `trading-operating-system-platform/` : `docs/strategy-platform/08…11`, `docs/opensource/*`, `context/adr/0046…0050` et les
  bandeaux, `AGENTS.md`, `.claude/CLAUDE.md`, `context/project/charter.md`, `context/project/session-log.md`, `python/pyproject.toml`,
  `python/trading_os/platform/**`, `python/tests/{unit,integration}/platform/**`, `python/tests/architecture/test_engine_boundary.py`,
  `python/spikes/nautilus_xauusd/**`.
- `HANDOFF.md` (bloc de tête).

## Suite de la session (après-midi) — lot C4 et README d'état
- **Docker relancé** sur ton « oui » ; conteneur jetable `tradingos-testdb` (port 55432) pour les tests de base ; la vraie base reste arrêtée.
- **Lot C4** : migration `0007_research_schema.sql` (13 tables, 1 vue, 2 rôles sans connexion, verrous) et `tests/db/test_research_schema.py`
  (89 cas). Correctif de `tests/support/postgres.py` : sur l'image TimescaleDB, le clonage d'une base échouait au hasard (« source database is
  being accessed by other users ») ; nouvelle tentative brève. Tests de base : 128 verts. **Suite complète : 4 000 passés, 15 exclus, 25 min 20 s.**
- **Non commité** (en attente de ta réponse) : la migration, son test, `postgres.py`, documents 09, 10, 11 et les ADR 0048 et 0049 (notes d'avancement).
- **Ta demande** : un résumé complet et détaillé de l'état du projet dans un fichier README → **`README.md` à la racine du dossier projet**
  (état, nouveautés de la plateforme, reste à faire, blocages, arborescence complète et contenu). Le `README.md` du dépôt de code n'a pas été touché
  (il décrit encore la vision d'avant la plateforme ; réécriture prévue au lot J1).
- Constaté : le checkout `main` garde des copies non commitées des documents de Phase 0 (`docs/strategy-platform/`) et une modification de
  `session-log.md` ; la référence est la branche.
