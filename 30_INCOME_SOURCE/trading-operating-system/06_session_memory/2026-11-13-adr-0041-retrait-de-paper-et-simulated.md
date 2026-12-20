---
type: session
date: "2026-11-13"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-13"
---

# 🧑‍💻 ADR 0041 — retrait de `PAPER` et de `SIMULATED` (OBSERVE gardé), agent 1.15

Suite de [[2026-11-08-arret-application-et-mise-a-jour-des-documents]] et de la mission du lanceur (I1 à I10, `HANDOFF.md` point 6).

## Objectif de la session
Exhorte : « peux-tu maintenant supprimer complètement le mode OBSERVE et tout système de simulation de l'application ». Je lui ai posé la question du périmètre ; il a répondu **« Retirer PAPER et SIMULATED, garder OBSERVE »** (OBSERVE = barreau « aucun ordre » et constante compilée de l'agent ; faux terminaux de test et banc `validate` restent).

## Ce qui a été fait
- **ADR 0041** (accepté) et **tests écrits d'abord** : `test_ladder_without_paper.py`, `test_no_simulated_outcome.py`, `test_agent_no_simulation.py`.
- **Incrément 1 — PAPER** : échelle `OFF → OBSERVE → CONFIRM → ARMED → AUTONOMOUS` (+ `HALTED`) ; `TRADING_MODE=PAPER` refusé avec un message ; critères de passage sans barreau PAPER ; cible de « Démarrer le système » limitée à `OBSERVE`/`CONFIRM` ; cockpit et types régénérés.
- **Incrément 2 — SIMULATED** : un ordre en `OFF`/`OBSERVE`/`HALTED` est **refusé `MODE_NOT_PERMITTING`** et enregistré REJECTED ; plus de `CommandState.SIMULATED`, `SIMULATED_LOCALLY`, `REPORT_SIMULATED`, `ObserveSender`, `CloseAllItemStatus.SIMULATED`, `simulated_only`, compteur « simulées » ; fermeture globale : refus `AGENT_OBSERVE` par position + action `ENABLE_AGENT` ; durées des mesures live limitées aux commandes envoyées.
- **Agent 1.15** : refus `AGENT_OBSERVE` après la validation, avant l'acquittement ; plus de `MODE_PAPER`, plus de rapport `SIMULATED` ; compilé sur copie par `launcher mt5 build` (0 erreur, 0 avertissement, OBSERVE compilé, un seul `OrderSend`) ; **rien écrit dans MetaTrader**.
- **Compatibilité de l'agent 1.14 attaché** : son rapport `SIMULATED` est lu par `wire.py` comme un `FAILED` codé `AGENT_OBSERVE` avec « order NOT sent » (sinon il aurait été ignoré en silence et la commande serait restée `ACKNOWLEDGED`).
- **Documents** : protocole, machine à états, sécurité, modes d'autonomie, `state.md`, `session-log.md`, runbook, README du dépôt et de l'agent, `.env.example`, instructions `.claude/CLAUDE.md`, HANDOFF, Suivi, plan de reprise (ligne R), mémoire de Claude.

## Décisions
- Périmètre : celui d'Exhorte (ci-dessus). Réutilisation du code `MODE_NOT_PERMITTING` existant plutôt que d'en créer un `MODE_NO_ORDERS`.
- Pas de lecture tolérante d'anciennes lignes `SIMULATED` ni de migration : la vraie base n'a **aucune** commande ni aucun `PAPER`/`SIMULATED` (mesuré), et le `.env` ne fixe pas `TRADING_MODE`.

## Problèmes rencontrés
- Trois tests d'API que j'avais passés sur OBSERVE par erreur : le Risk Engine n'y approuve aucune décision (`autonomy_not_permitting`) → remis sur CONFIRM.
- Les 66 copies `* (1)` non suivies cassent toujours des tests d'architecture (elles importent `PaperSender`/`ObserveSender`) et mypy/`next build` ; non touchées ; contournées par `--ignore-glob="*(1)*"` et un plugin pytest du scratchpad.
- La suite complète est lente poste chargé (plus d'une heure) ; arrêts de lots intermédiaires, PostgreSQL de test orphelins arrêtés avec `pg_ctl`.

## Prochaines actions (à Exhorte)
- Redémarrer le cœur : il tourne encore avec l'ancien code en mémoire (je n'ai rien arrêté ni relancé).
- Décider du déploiement et de l'attachement de l'agent 1.15 (`launcher mt5 deploy`, puis son geste dans MT5) ; retirer la compatibilité de `wire.py` quand tous les agents seront en 1.15.
- C10 : commit local (sans attribution, sans push) ; A10 inchangé.

## Liens
- ADR : `04_code/context/adr/0041-retirer-paper-et-simulated.md` · Projet : [[PROJECT]] · Reprise : [[HANDOFF]]
