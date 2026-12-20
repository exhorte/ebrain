---
type: session
date: "2026-12-04"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-12-04"
---

# 📦 Lot E1 — le Data Center (sans MetaTrader)

Suite de [[2026-12-04-lot-d1-registre-des-strategies]]. Branche `feat/strategy-platform`, worktree `trading-operating-system-platform`.

## Objectif de la session
Pousser la branche (D1 et G2-a), puis faire E1 (21 §3) : connecteurs, normalisation, qualité, séances, catalogue, API 15 §6.3, quota.

## Ce qui a été fait
- Push : `7fbc556..674cdfc` vers `origin feat/strategy-platform` (G2-a et D1 sont en ligne).
- `python/trading_os/platform/data/` : `models`, `sessions` (calendrier New York : rollover 17 h–18 h, week-end vendredi 17 h →
  dimanche 18 h, jours fériés non modélisés), `frames` (schémas Arrow, empreinte du contenu), `quality` (contrôle au fil de l'eau),
  `paths` (dossier d'import, liens et jonctions refusés), `connectors/` (`synthetic`, `csv` dont l'export MT5, `parquet`), `catalog`
  (un Parquet zstd par jour UTC, `manifest.json`, lecture seule, quota), `repository`, `service` (`DataCenter`).
- Worker : le travail `data.import` est enregistré (`app/data_jobs.py`, `job_kinds()`). Réglage `research_catalog_quota_gb` (20 Go).
- API `/api/data` : 10 routes (sources, sessions, import et suivi, liste, jeu, qualité, aperçu, partitions, archive). Types du cockpit
  régénérés.
- Docs : 21 (ligne E1, §6), 10 (E1), 15 §6.3 (état), 16 §7 et REUSE_DECISIONS (écart du catalogue), `session-log.md`.

## Décisions
- **Catalogue en Parquet simple**, pas le `ParquetDataCatalog` Nautilus : sinon le Data Center importerait Nautilus, hors de la frontière
  de l'ADR 0050. Le moteur convertira à la lecture (E2).
- **La plateforme n'importe pas le runtime** : le Data Center parle à la file par un port (`JobPort`) ; le travail `data.import` et
  l'adaptateur `QueuePort` vivent dans `app/data_jobs.py`, les sortes de travaux s'assemblent dans `app/worker_container.job_kinds()`.
  (Une première version les mettait dans `runtime/jobs/kinds.py` : le test d'architecture a refusé le cycle de paquets.)
- Une qualité `fail` est un travail réussi sans jeu (`datasetId: null`, rapport joint). Même contenu = même jeu.
- Archiver : route sous `data:import`, mais le service exige une personne et refuse un jeu utilisé par un run actif.
- Reportés à **E1-MT5** : connecteur `mt5` et `/data/instruments` (MetaTrader fermé).

## Vérifié
- Tests du lot : 12 unitaires (1 ignoré : lien symbolique sans privilège ; la jonction est vérifiée), 5 en base, 2 d'API.
- Suite complète **4 458 passés, 17 ignorés** ; ruff et `mypy trading_os` propres. Commit local `45cc02f`, non poussé.

## Suite
H0 (cockpit), puis K1 (un seul mode) et D4 (S01 et S02 portées) ; E1-MT5 quand MetaTrader est ouvert ; E2 (backtests en service) après.
