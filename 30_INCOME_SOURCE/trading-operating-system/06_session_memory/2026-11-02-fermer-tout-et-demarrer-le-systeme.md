---
type: session
date: "2026-11-02"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-02"
---

# 🧑‍💻 « Fermer toutes les positions » et « Démarrer le système » depuis le cockpit (ADR 0034)

## Objectif de la session
Mission d'Exhorte : rendre le Trading OS utilisable au quotidien depuis son interface — un bouton qui ferme toutes les positions du compte MT5 sélectionné (dans tous les modes, `HALTED` compris), un bouton qui démarre l'application et le système de trading avec une progression contrôlée jusqu'à l'autorisation de prendre des positions ; correspondance de l'échelle d'autonomie avec celle du plan (§18) ; réutiliser l'existant, aucun second mécanisme de fermeture.

## Ce qui a été fait
- **Inspection d'abord** : `CLOSE` humain, idempotence, `UNKNOWN` jamais rejoué, réconciliation et sortie sous `HALTED` existaient. Les moteurs sont tous lancés par le cœur au démarrage du processus ; l'autonomie repart toujours `OFF`. « Démarrer » = **vérifier et faire monter l'autonomie**, pas un second lanceur.
- **Deux manques réels corrigés** (ADR 0034) : une sortie humaine n'atteignait l'agent qu'en `CONFIRM` et `HALTED` (en `OFF`/`OBSERVE`/`PAPER` elle était « enregistrée pour rien ») ; « Disable Trading » refusait aussi une fermeture. Les deux amendent l'ADR 0033.
- **Fermer toutes les positions** : `CloseAllService` + 4 routes + dialogue. Prévisualisation en lecture fraîche (rien d'envoyé), confirmation `CONFIRMER LA FERMETURE DE TOUTES LES POSITIONS`, une commande `CLOSE` par position (`ca-<lot>-<position>`, idempotente), option séparée d'annulation des ordres en attente, suivi en direct, vérification/réconciliation, rapport (fermées / encore ouvertes / refusées ou inconnues, motifs, action recommandée). `CONFIRMED` seulement si MT5 ne montre plus la position ; `COMPLETE` seulement après une réconciliation ; `SIMULATED` ne ferme rien et le dit ; `UNKNOWN` jamais renvoyé. Le lot survit à un redémarrage (événement d'audit écrit avant le premier envoi).
- **Démarrer le système** : `StartupService`, treize étapes (états `STOPPED`…`HALTED`), 22 conditions avant une position (16 de préparation + 6 propres), lecture du terminal et réconciliation forcées, connexion du compte sélectionné **sans mot de passe**, montée `OFF → OBSERVE` (`PAPER`/`CONFIRM` si demandé), **jamais plus haut**. « AUTORISER LE TRADING AUTOMATIQUE » est un geste séparé (un échelon, tout vert à cet instant, case cochée sur un compte réel). Bandeau rouge `COMPTE RÉEL — LES ORDRES PEUVENT ENTRAÎNER UNE PERTE FINANCIÈRE`.
- **Échelle du plan** : `OBSERVE`, `PAPER`, `CONFIRM`/`LIVE_CONFIRM` (même état, selon l'environnement), `DEMO_AUTO`/`LIVE_AUTO` (`ARMED`/`AUTONOMOUS` selon l'environnement). Une **lecture**, aucun état du dépôt renommé.
- **Cockpit** : écran Démarrage (étapes, conditions, carte du compte : fournisseur, serveur, compte masqué, démo/réel, devise, balance, equity, connexion, autorisation), barre de contrôle sur le Command Center, bouton de fermeture aussi sur Positions.
- **Tests** : 27 (fermeture, service) + 27 (démarrage) + 35 (domaine pur) + 8 (routes) + 3 tests de l'ADR 0033 amendés (en remplaçant 1) + gardes OpenAPI ; cockpit : 21 nouveaux (252 au total). Suite complète : **2 634 passés, 15 ignorés, 2 échecs** (les deux gardes OpenAPI, amendées ensuite et rejouées vertes : 144 tests) — la suite entière n'a pas été relancée après cet amendement. Un défaut trouvé par un test : la vérification avant `CONFIRM` lisait une préparation en cache — recalculée.
- **Contrôle visuel** en lecture seule sur un cœur jetable (terminal simulé, base éphémère, ports 8011/3011, tout arrêté ensuite) : écran Démarrage et Command Center rendus, contraste du bouton rouge 5,45:1, prévisualisation lue de bout en bout. **Aucun bouton d'action cliqué.**

## Décisions
- L'agent MQL5 **n'est pas touché** (toujours compilé `OBSERVE`) : toute fermeture répond `SIMULATED` tant qu'Exhorte ne l'a pas recompilé en `CONFIRM` — c'est sa décision.
- Une position qui n'a pas le numéro magique de l'agent (ouverte à la main, autre EA) est `NOT_CLOSABLE` et reste « à fermer dans MT5 » : la lever demande de modifier l'unique `OrderSend` — accord et ADR séparés.
- Le garde de contrat OpenAPI qui interdisait `close-all` a été amendé pour **exactement** les quatre routes de la famille.

## Problèmes rencontrés
- **67 fichiers suivis avaient disparu de l'arbre de travail de `04_code`** vers 17:39 (composants du cockpit, ADR 0016-0033, `lib/accounts`…), une minute après le commit « edit » d'Exhorte (17:38) ; ils étaient intacts dans `HEAD`. Cause **inconnue** (aucune commande de cette session ne les a supprimés). Restaurés depuis `HEAD` (`git restore --source=HEAD`, sans rien écraser). À surveiller : synchronisation du vault, Obsidian Git, ou outil externe.
- `next dev` : « 404 partout sauf `/` » (défaut documenté du runbook) — `.next/dev` supprimé, relancé.

## Prochaines actions
- [ ] Exhorte : relire l'ADR 0034 et `context/execution/autonomy-modes.md`, puis commiter (20 fichiers nouveaux, 28 modifiés dans `04_code`).
- [ ] Exhorte : décider s'il compile l'agent en `CONFIRM` sur la démo, puis tester **lui-même** : démarrer, fermer tout sur 2-3 positions BUY/SELL de deux symboles, et la fermeture sous `HALTED` (README de l'agent, point 7).
- [ ] Exhorte : trancher la fermeture des positions étrangères à l'agent, la rétrogradation continue sur les 6 conditions de démarrage.
- [ ] Claude (sur demande) : B (M5), F, G, I ; incrément H désormais couvert pour la correspondance de l'échelle (restent les critères de passage mesurés).

## Fichiers modifiés
- `04_code/python/trading_os/` : `services/execution.py`, `domain/execution/validation.py`, `domain/execution/close_all.py` (nouveau), `domain/autonomy/plan_modes.py` (nouveau), `domain/system/startup.py` (nouveau), `domain/events.py`, `services/close_all.py` (nouveau), `services/startup.py` (nouveau), `infrastructure/database/repositories/execution.py`, `api/routes/execution.py`, `api/routes/system.py`, `api/schemas/*`, `app/container.py`
- `04_code/` cockpit : `app/(cockpit)/demarrage/page.tsx`, `app/(cockpit)/page.tsx`, `app/(cockpit)/positions/page.tsx`, `components/cockpit/{close-all-button,startup-panel,system-controls}.tsx`, `components/ui/dialog.tsx`, `components/shell/{nav.ts,kill-switch-button.tsx,lockout-ack-banner.tsx}`, `lib/cockpit/{close-all,startup}.ts(+test)`, `lib/api/generated.ts`
- Tests Python : `tests/unit/services/test_{close_all,startup}_service.py`, `tests/unit/domain/test_plan_modes_and_close_all.py`, `tests/unit/api/test_close_all_and_startup_routes.py`, `test_execution_service.py`, `test_execution.py`, `test_openapi_contract.py`, `tests/support/core.py`
- Documentation : ADR 0034 + index, `context/execution/{autonomy-modes,protocol}.md`, `context/infrastructure/runbook.md`, `README.md`, `.claude/CLAUDE.md`, `context/project/{state,roadmap,session-log}.md`, `tools/mt5-execution-agent/README.md`
