---
type: session
date: "2026-11-25"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-25"
---

# 🧑‍💻 Mission « plateforme de stratégies » — Phase 0 : audit, écarts, cible, plan, décisions

Suite de [[2026-11-25-enquete-calages-mt5-veille-du-poste]]. Consigne d'Exhorte : prompt maître « Transformation radicale de Trading OS »
(plateforme de recherche, validation et exécution de stratégies importées) — « commence exclusivement par la PHASE 0 », sans modifier le code.

## Objectif de la session
Établir l'état réel, les écarts avec la cible, l'architecture cible, le plan de migration et les décisions humaines, fondés sur le code.

## Ce qui a été fait
- Lu : HANDOFF, `AGENTS.md`, `.claude/CLAUDE.md`, ADR 0001, 0002, 0005, 0026, 0044, 0045, et le code de la stratégie, du risque, de l'exécution, du
  banc de validation, du moteur, des migrations, de la sécurité, du transport MT5. Mesuré : lignes par paquet (≈ 39 000 lignes Python, ≈ 3 150 MQL5),
  140 fichiers et 2 381 fonctions de test, tables des migrations, dépendances, état Git (`main` = `origin/main` = `22826d1`, arbre propre).
- Licences et activité des six projets de référence vérifiées par l'API publique GitHub (Jesse MIT, Nautilus LGPL-3.0, LEAN Apache-2.0,
  Freqtrade GPL-3.0, Backtrader GPL-3.0 inactif depuis 08/2024, VectorBT « Other » = Apache-2.0 + Commons Clause).
- Écrit dans le dépôt du code, **non commité** : `docs/strategy-platform/00_CURRENT_STATE_AUDIT.md` à `07_DECISIONS_REQUIRED.md` ; une entrée
  dans `context/project/session-log.md`.

## Constats principaux
- Le cœur protège bien le capital (risque pur et testé, exécution idempotente, UNKNOWN jamais rejoué, refus d'un OPEN sans décision de risque,
  réconciliation, Guardian, lanceur) mais **n'a aucune couche « plateforme »** : S01/S02 sont appelées en dur (`evaluate_setup`), pas d'API de
  stratégie, de registre, d'import, de bac à sable, de moteur de backtest générique (le banc ADR 0026 compte en R, une stratégie câblée), ni de
  gestion de jeux de données ou de graphiques.
- **La mission contredit des ADR acceptés** : 0002 (recherche close), 0026 (aucune comparaison ni sélection), 0005 (l'IA ne propose rien), 0001 ;
  et entre en tension avec 0041 (PAPER retiré), 0044 (un seul mode) et 0045 (XAUUSD seul, purge).
- Atouts : domaine pur réutilisable en backtest (parité live/backtest possible), crochet `extra_caps` pour l'allocation par stratégie, attribution
  par la trace de commande, motif « processus isolé + JSON par lignes » déjà utilisé pour MT5.
- **État vivant (lecture seule)** : santé `ok`, 16 jobs sans échec, mais **`agentsConnected: 0`** à 16:35 et 16:47 UTC ; `terminal64.exe`
  redémarré à 17:35 Paris (par qui : non établi) ; `doctor` ne classe ce cas qu'en information.

## Arrêt complet (22:06–22:07 Paris, demande d'Exhorte : « Arrête l'application, ferme tout »)
- Avant l'arrêt : `terminal64.exe` (pid 16424) avait pour parent le worker de lecture `trading_os.infrastructure.mt5.worker --backend real`
  (pid 15904, lancé à 17:34:59) → **c'est le cœur qui a relancé MetaTrader à 17:35, par `mt5.initialize`, sans l'EA** (R16 confirmé).
- `TradingOS.bat Stop` : cockpit (arbre forcé), cœur (terminé de lui-même, workers compris), base (`tradingos-timescaledb` arrêté, données
  dans le volume). MetaTrader fermé par `CloseMainWindow` (sorti proprement). `docker desktop stop`. Vérifié : aucun processus du projet,
  ports 3000, 8000, 9765, 5433 libres. Aucune position fermée, aucun ordre envoyé.

## Décisions
- Aucune prise : D1 à D16 proposées dans `07_DECISIONS_REQUIRED.md` (recommandation pour chacune).

## Problèmes rencontrés
- Aucun. Le jeton du cockpit n'a pas été lu (`.env`), donc pas de lecture authentifiée de l'état du pilote.

## Prochaines actions
- [ ] Exhorte : trancher D1 à D7, autoriser ou non les commits locaux par lot (D15), regarder l'agent dans MetaTrader (D14).
- [ ] Puis L1 (ADR 0046–0049) et L2 à L11 dans un worktree séparé, sans toucher à l'application en marche.

## Fichiers modifiés
- `trading-operating-system/docs/strategy-platform/00…07` (nouveaux)
- `trading-operating-system/context/project/session-log.md`
- `HANDOFF.md` (bloc de tête)
