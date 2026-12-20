---
type: session
date: "2026-12-05"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-12-05"
---

# 🔀 Lot K1-a — un seul mode, AUTONOMOUS ou HALTED

Suite de [[2026-12-05-lot-h0-socle-du-cockpit]]. Branche `feat/strategy-platform`, worktree `trading-operating-system-platform`.

## Objectif de la session
Pousser H0, puis construire l'ADR 0044 (lot K1) : deux états seulement, plus d'échelle, de bail, de plafond ni de promotion.

## Décisions d'Exhorte (avant de construire)
- Au démarrage : un compte **démo** est `AUTONOMOUS` ; un compte **réel** est `HALTED` tant qu'une personne ne l'a pas repris, dans ce
  processus, avec la phrase secrète. Un `HALTED` enregistré reste `HALTED`. Les entrées attendent toujours les 16 contrôles verts.
- **Un seul état pour le processus** (le compte actif) ; `/halt` et `/resume` refusent un autre compte. L'état par compte vient avec G3.
- **Deux lots** : K1-a (cœur, API, réglages sans effet, suite verte, le cockpit affiche l'état) puis K1-b (passe complète du cockpit).

## Ce qui a été fait
- Push : `45cc02f..9db0f71` (H0 en ligne).
- `domain/account_state/` remplace `domain/autonomy/` ; `AccountStateService` remplace l'autonomie et la promotion.
- Superviseur sans `DISARM` (un défaut bloque les entrées) ; démarrage sans cible ni autorisation automatique ; pilote « rattacher et
  tenir » (jamais sur un compte réel).
- API : `/api/accounts/{id}/state|halt|resume` (reprise = geste renforcé) ; anciennes routes de l'échelle en `410 gone` ;
  `/api/autonomy/halt` et `/state` gardés en alias jusqu'à J1 ; événement `account.state_changed`.
- `TRADING_MODE`, `AUTOPILOT_TARGET`, `maxMode` : lus sans effet, dits par le journal du cœur, la santé (`ignoredSettings`) et `doctor`.
- Cockpit : l'état `AUTONOMOUS`/`HALTED` partout où l'échelle s'affichait ; écran Démarrage avec démarrer, arrêter, reprendre par geste.
- Trouvé en route : deux collisions de noms de schémas cassaient la génération des types (`AccountStatus`, `AccountState`) — renommés
  `AccountStateStatus` et `AccountLiveState`. Un ordre envoyé par une personne est enregistré `confirm`, celui du système `automatic`.

## Vérifié
- Voir le bloc K1-a du HANDOFF (suite Python, ruff, mypy, tsc, eslint, vitest, next build).
- **Non vérifié** : la reprise par geste dans un navigateur contre le vrai cœur ; le comportement sur un vrai compte réel (jamais essayé,
  et ne doit pas l'être sans Exhorte).

## Suite
K1-b (passe complète du cockpit, runbook), D4 (S01 et S02 portées), puis H1 et H2 ; E1-MT5 quand MetaTrader est ouvert.
