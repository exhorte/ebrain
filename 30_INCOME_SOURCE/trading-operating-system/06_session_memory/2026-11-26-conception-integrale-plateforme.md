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

# 🏗️ Conception intégrale de la plateforme Trading OS — documents 12 à 21, ADR 0051 à 0053

Suite de [[2026-11-26-plateforme-phases-a-b-c]]. Mission d'Exhorte : « terminer la conception technique et structurelle de l'intégralité
de la nouvelle plateforme avant de poursuivre le développement des fonctionnalités individuelles ».

## Fait
- **Audit vérifié** (worktree `trading-operating-system-platform`, branche `feat/strategy-platform`) : HEAD `85b63fc`, 3 commits locaux,
  lot C4 non commité (8 fichiers), `0007` non appliquée ; Python 3.14.10, Nautilus 2.0.0rc9 ; base jetable active, vraie base arrêtée,
  MetaTrader fermé. Trois inventaires du code par des agents (Python, base/API/événements, cockpit/outils/tests). **109 tests relancés,
  verts.**
- **Documents** `docs/strategy-platform/` : 12 (état de référence), 13 (architecture), 14 (arborescence), 15 (contrats), 16 (données),
  17 (parcours), 18 (cockpit, rédigé par un agent puis relu et corrigé), 19 (sécurité), 20 (migration), 21 (plan maître).
- **ADR** 0051 (architecture, processus, protocole des hôtes, file de travaux, plus de migration au démarrage), 0052 (capacités, geste
  renforcé), 0053 (chaîne d'ordre multi-stratégies, portefeuille). Index mis à jour.
- Mises à jour : 09 et 10 (bandeaux), 11, `context/README.md` (bandeau), `session-log.md`, `state.md` (note), `docs/opensource/`
  (décisions, registre), `HANDOFF.md`.

## Constats importants
- Le cœur applique les migrations au démarrage : le premier `serve` de la branche appliquerait `0007` à la vraie base (corrigé par C5).
- `LocalRiskGate` n'est pas la décision complète du noyau : backtests plus permissifs que le live (corrigé par C7).
- Le « README du 2026-11-26 » cité par le HANDOFF n'existe pas.
- Le serveur MCP lit la base directement (à refaire au-dessus de l'API, F3) ; cycles d'import dans le noyau (listés, traités par lots).

## Décisions prises (mandat technique)
Monolithe modulaire à plusieurs processus ; noyau financier en place, contextes de plateforme en tranches verticales ; hôtes de
stratégie par tuyaux JSON (processus ou conteneur `--network none`) ; file de travaux dans PostgreSQL, pas de courtier ; décision du cœur
qui fait foi, consommée une fois ; portefeuille dans le noyau ; aucune autorisation accordée par un agent, même `DEMO`, par défaut.

## Pour Exhorte
Commit de C4 et de la conception ; mécanisme du geste renforcé ; droit `DEMO` des agents ; dérogation d'approbation de S01 en démo.

## Suite
Lot C5 (socle), puis C6 ; en parallèle C3-b et G4 (21 §6).
