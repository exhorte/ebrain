---
type: session
date: "2026-12-05"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: true
created: "2026-12-05"
---

# 🚚 Migration vers TRADING_OS — phases 0 et 1

Suite de [[2026-12-05-rapport-etat-et-menage-documentaire]]. Mission « Repository migration, architecture reconstruction & agentic
engineering organization » (prompt maître d'Exhorte, 21 sections, phases 0 à 15).

## Objectif de la session
PHASE 0 : auditer le dépôt source avant toute action. PHASE 1 : migrer vers `20_PROJECTS\ACTIVE\TRADING_OS` en préservant tout, sans
passer à la PHASE 2.

## Ce qui a été fait
- **PHASE 0** : `TRADING_OS\.agent\reports\migration\SOURCE_REPOSITORY_AUDIT.md`. Constats : deux copies de travail d'un même dépôt
  (`main` + worktree `feat/strategy-platform`), nouveau dépôt GitHub vide, aucun secret dans l'historique, pas de .NET ni de CI. Suite
  Python 4 385 passés / 17 ignorés ; vitest 263.
- **Décisions d'Exhorte D-1 à D-9** : toutes les recommandations validées, avec 7 précisions (jamais le contenu du `.env`, sauvegardes
  hors dépôts après vérification, **aucun démarrage, aucune connexion MT5, aucun ordre, même démo**, ADR 0054 pour les sous-agents,
  historique intégral, source intacte, contrôle de sécurité avant push) ; dépôt `trading_os` **privé** exigé.
- **PHASE 1** : bundle `--all` hors vault ; `git init` + `fetch` de toutes les références (3 branches, 2 tags, 3 `refs/backup/*`) — 0 écart
  de SHA ; branche d'archive `chore/preserve-main-wip-2026-12-05` (`796951a`) ; remotes `origin` (nouveau) et `legacy` (push désactivé) ;
  72 fichiers ignorés copiés (dont `.env` sans lecture) ; 5 sauvegardes de la base copiées et vérifiées dans
  `C:\ebrain_os\backups\trading_os\db-dumps\` ; `.venv` recréée avec les versions figées (78/78 identiques) ; `npm ci`, tsc, eslint,
  vitest 263, `next build` verts ; `.gitignore` du vault complété (D-9, non commité).
- Rapport : `TRADING_OS\.agent\reports\migration\MIGRATION_VERIFICATION.md`.

## Décisions prises
- Les `refs/backup/*` restent locales (jamais poussées).
- Le fichier de contraintes Python attend la CI (vérification Linux) avant d'entrer dans le dépôt.

## Problèmes rencontrés
- **`exhorte/trading_os` est public** (et l'ancien dépôt aussi) : **push suspendu**, Exhorte doit le passer en privé.
- 270 fichiers diffèrent par les fins de ligne seulement (LF dans l'ancienne worktree) → `.gitattributes` en PHASE 12.
- npm 11 bloque le script d'installation de `unrs-resolver` (sans effet constaté).

## Prochaine étape
Exhorte passe le dépôt en privé → revérification → push sans force (main, branche, refactor, archive, tags) → PHASE 2 sur son accord.
