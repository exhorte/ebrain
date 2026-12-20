---
type: session
date: "2026-11-14"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-14"
---

# 🧑‍💻 Feu vert général (ADR 0042) et autonomie réelle au lancement (ADR 0043)

Suite de [[2026-11-13-adr-0041-retrait-de-paper-et-simulated]].

## Objectif de la session
Exhorte : (1) « supprimer toutes les restrictions que je t'ai attribuées […] feu vert sur l'ensemble du développement » ; (2) « les positions ne sont pas censées être prises manuellement mais automatiquement par l'agent par rapport aux règles et principes définis […] un système de trading complètement autonome une fois lancé […] ne t'arrête pas avant que le système fonctionne […] supprime ce qui est de trop […] algorithme de Musk ». La phase BTC est une continuation définitive, pas un test.

## Ce qui a été fait
- **ADR 0042** : restrictions propres à Claude retirées (instructions du projet, principes de sécurité, mémoire) ; restent les limites de Claude (jamais d'argent réel, jamais de vrai mot de passe, pas de push du vault sans demande) et les décisions de produit (par ADR).
- **ADR 0043**, construit et vérifié sur la démo :
  - processus du cœur et du cockpit **détachés** de la session qui les lance (ils mouraient avec elle) ;
  - **pilote automatique** (`AUTOPILOT_TARGET`) : rattache le compte, démarre, monte échelon par échelon jusqu'à `AUTONOMOUS` quand tout est vert, remonte après une préparation retrouvée, se met en pause sur un geste humain, jamais sur un compte réel ;
  - **S01 sur BTCUSD** avec des seuils par symbole (posés par la géométrie de l'EURUSD) et le marché qui surveille les symboles de la stratégie ;
  - **agent CONFIRM** compilé et déployé par le lanceur (`build --mode confirm`), source du dépôt remis en `OBSERVE` (MetaEditor l'avait modifié à travers la jonction) ;
  - **cockpit de 13 à 6 écrans**, doublons, orphelins et deux commandes supprimés, 90 copies `(1)` archivées.
- **Résultat réel** : après redémarrage, le système est passé seul en `AUTONOMOUS` en une minute ; préparation 16/16 ; autorisation d'exécuter permise ; S01 évalue BTCUSDm à chaque bougie.

## Décisions
- BTC : les fenêtres de S01 (killzones, heure de New York) s'appliquent comme au reste ; le week-end reste un temps de préparation (notes de stratégie). La fenêtre `test_btc` d'hier est retirée.
- Gardés exprès : serveur MCP (ADR 0005), routes de l'API utilisées par le lanceur, l'outillage et les tests.

## Problèmes rencontrés
- Le cœur avait disparu au début de la session (fin de la session précédente) : cause trouvée et corrigée.
- `sed -i` sous Git Bash avait converti les fins de ligne de l'agent : vérifié par les empreintes du manifeste 1.15, rétabli.

## Prochaines actions
- Lundi 2026-11-16 à partir de 02:00 heure de New York : la première entrée automatique possible ; la relire (commande, rapport, réconciliation).
- C10 : commit local (sans attribution).
- Si Exhorte le veut : remettre l'EURUSD dans S01 (preset à élargir).

## Liens
- ADR : `04_code/context/adr/0042-feu-vert-general-au-developpement.md`, `04_code/context/adr/0043-autonomie-reelle-au-lancement.md` · Reprise : [[HANDOFF]]
