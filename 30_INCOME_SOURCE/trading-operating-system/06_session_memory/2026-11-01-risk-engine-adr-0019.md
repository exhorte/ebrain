---
type: session
date: "2026-11-01"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-01"
---

# 🧑‍💻 Phases 0 et 1 — Risk Engine (ADR 0019)

## Objectif de la session
Mission « Trading OS autonome » : inspecter le dépôt réel (phase 0) puis implémenter les nouvelles règles de risque (phase 1). Rien d'autre n'a été construit.

## Ce qui a été fait
- Inspection : le code est dans `04_code/` (dépôt propre, branche `refactor/python-native-architecture`). `origin/main` contient déjà la migration (PR #1, `44e797c`) — le `HANDOFF.md` précédent était périmé sur ce point ; seul le `main` local est en retard.
- Base de référence avant changement : suite verte. Le harnais lance un vrai PostgreSQL privé : les tests `db` tournent (le handoff les disait non lancés).
- ADR 0019 + `dynamic_risk.py` : grille de risque, déclencheur 200 $, minimum de tous les plafonds ; `gate-weekly-loss`, `gate-performance-stop` ; défauts 15 trades / 5 positions / 10 % hebdo ; ancre de semaine persistée (migration 0004) ; plafonds contractuels FTMO 2-Step ; `RiskDecision.allowance` persistée avant tout envoi.
- Défaut trouvé et corrigé : l'historique du démarrage ne remontait qu'au début du jour, ce qui aurait sous-estimé la perte hebdomadaire d'un cœur lancé en milieu de semaine.
- Types TypeScript regénérés, fixtures du cockpit mises à jour.
- Mesuré : pytest 2197 passés / 10 ignorés (`live_mt5`) ; ruff, mypy strict ; vitest 171/171, tsc, eslint, `next build` — tout vert.

## Décisions
- La mission vaut accord explicite pour S02, les ordres LIMIT/MODIFY/CLOSE/PARTIAL_CLOSE, le backtest et FTMO, mais chaque élargissement attend son propre ADR (`.claude/CLAUDE.md`). Seul l'ADR 0019 est construit.
- Interprétations de l'ADR 0019 (palier atteint tronqué vers zéro, base `min(balance, équité)`, semaine = lundi 00:00 serveur, sans capital initial fixé aucune entrée) : à confirmer par Exhorte.

## Problèmes rencontrés
- Le déclencheur de 200 $ « sous le capital initial » ne change jamais rien avec la grille ; la grille est non monotone (0,1 % à −2 %, 0,3 % à −4 %) ; le plafond de risque ouvert à 2 % limite à 2 positions. Rien n'a été deviné : voir `04_code/context/domain/risk_rules.md`, « Points ouverts ».
- `migrate.py` (modification non commitée, non formatée) : non touché.

## Prochaines actions
- [ ] Exhorte : trancher les points ouverts de l'ADR 0019 (200 $, grille, risque ouvert), fixer le capital de référence des deux comptes.
- [x] Lot commité (`7c2b4ab`) et poussé le 2026-11-01. [ ] Exhorte : mettre le `main` local à jour.
- [ ] Phase 2 : ADR S02 puis stratégie ICT 2022 ; phase 3 : protocole d'ordres (LIMIT, MODIFY, CLOSE, PARTIAL_CLOSE, CANCEL) — chacune après son ADR.

## Fichiers modifiés
- `04_code/python/trading_os/domain/risk/` (`dynamic_risk.py` nouveau ; `policy`, `gates`, `evaluate`, `decision`, `state`, `view`, `trading_day`), `domain/accounts/profiles.py`, `services/risk.py`, `services/positions.py`, `services/accounts.py`, `infrastructure/database/{migrations/0004_weekly_anchor.sql,repositories/risk.py}`
- Tests : `tests/unit/domain/risk/` (2 fichiers nouveaux), `tests/unit/services/{test_risk_service,test_accounts_service}.py`
- Cockpit : `lib/api/generated.ts` (généré) et 4 fixtures de test
- Docs : `context/adr/0019-…`, `context/domain/risk_rules.md`, `state.md`, `session-log.md`, `.claude/CLAUDE.md`
