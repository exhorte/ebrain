---
type: session
date: "2026-12-02"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-12-02"
---

# 🧩 Lots C3-b (SDK), G4 (terminal MT5), C7 (porte de risque) et G2-a (client live)

Suite de [[2026-11-29-lots-c5-c6-socle-et-gouvernance]]. Branche `feat/strategy-platform`, worktree `trading-operating-system-platform`.

## Objectif de la session
Faire C3-b (SDK complet des stratégies) avec G4 (gestionnaire MT5) en parallèle, puis C7 ; puis, à la demande d'Exhorte,
pousser la branche et faire le lot suivant (G2-a).

## Ce qui a été fait
- **Réparation** du document 21, abîmé au commit du lot C6 (chaque « g » devenu « e ») : `b852414`.
- **C3-b** : paramètres bornés, manifeste `strategy.toml` lisible sans le moteur, `enter` (cible, plan de sortie, fraction de risque),
  `exit` et `move_stop` avec refus nommés, état sauvé encadré, gabarit `_template`, tests de contrat.
- **G4** : un worker ne lance jamais `terminal64.exe` ; refus `terminal_not_running` / `terminal_orphaned`, constat du superviseur ;
  seule une demande d'une personne peut connecter le terminal à un compte. `6b81f7a` (avec C3-b).
- **C7** : `LocalRiskGate` appelle `domain/risk/decision.decide` sur un `TradingContext` simulé (`platform/engine/context.py`,
  `NOT_MODELLED`), allocation et fraction de risque en `extra_caps`, positions et stops dans la vue du compte, parité P1 sur 200
  situations. `7fbc556`.
- Branche poussée sur demande d'Exhorte (`237c23e..7fbc556`).
- **G2-a** (essai du client live) : clients Python dans un `LiveNode` rc9 contre un faux cœur sur tuyau, `PAPER` par le
  `Sandbox` ; **H1 et H2 vraies** ; rapport 22 ; test de contrat `test_live_client_contract.py`. `91fb53b` (local, non poussé).
- Suite complète : **4 371 passés, 16 ignorés** ; ruff et mypy propres.

## Décisions
- Codes de refus de la porte : `locked:`, `allowance:`, `sizing:` (termes de l'ordre), nouveau `check:` ; toutes les raisons gardées.
- La parité P1 compare à une transcription de `RiskService._build`, pas au service en base (dit dans les documents).

## Problèmes rencontrés
- Git Bash toujours cassé (PowerShell partout, y compris pour surveiller une tâche).
- G4 non éprouvé contre un vrai MetaTrader (fermé).

## Prochaines actions
- [ ] D1 registre, avec E1 et H0 en parallèle.
- [ ] Éprouver G4 contre un vrai terminal ouvert (lecture seule).
- [ ] Pousser la branche, seulement sur demande d'Exhorte.

## Fichiers modifiés
- `python/trading_os/platform/sdk/` (params, manifest, account, strategy, `__init__`), `platform/engine/risk_gate.py`, `context.py`
- `python/trading_os/infrastructure/mt5/` (terminal_manager, protocol, worker, client), `services/accounts.py`, `runtime/supervisor.py`
- `python/trading_os/domain/risk/evaluate.py`, `domain/system/supervision.py`, `python/strategies/_template/`, tests
- `docs/strategy-platform/15_…`, `21_…`, `context/project/session-log.md`
