---
type: session
date: "2026-11-22"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-22"
---

# 🧑‍💻 Réinstallation du poste : restauration du code, de la base et de l'environnement, contrôle de MT5

Suite de [[2026-11-14-adr-0042-0043-autonomie-reelle]].

## Objectif de la session
Exhorte : « après une réinstallation de la machine, analyse le projet, répare les anomalies survenues — Docker, dépendances, environnement, MT5, connexion — et assure-toi que le projet soit prêt ».

## État trouvé
- Poste neuf : profil Windows `nirmata` (l'ancien était `exhorte`), vault en `C:\ebrain_os`. **Docker vierge** (ni conteneur, ni volume, ni image : la base avait disparu), **Node absent**, aucun `.venv`, MetaTrader 5 **réinstallé** (build 5.0.0.6328 ; l'agent MQL5 et sa jonction n'y sont plus).
- **Anomalie principale** : le dossier du code avait été remis à l'état de `main` (`9dbc774`) alors que l'**index git gardait tout le travail non commité** des ADR 0038 à 0043 (lanceur, page `/system`, agent 1.15, autopilote : 240 fichiers, ≈ 21 500 lignes ; 109 fichiers indexés mais absents du disque). Ce travail n'a **jamais été commité** (C10).

## Ce qui a été fait
- **Sauvegardes avant tout geste** : refs git `refs/backup/index-2026-11-22`, `refs/backup/worktree-2026-11-22`, `refs/backup/drive-worktree-2026-11-22` ; copie brute de `.git` et copie de la sauvegarde Drive dans `C:\Users\nirmata\trading-os-recovery-2026-11-22\`.
- **Code restauré** depuis la copie Google Drive de l'ancien portable (`G:\Other computers\My Laptop\ebrain\…\04_code`, synchro ≈ 15/11) : son arbre est **identique à l'index** (à un fichier près). Synchronisé (`robocopy /MIR`, sans `.git`, `.venv`, `node_modules`) : 117 fichiers rendus, 621 réalignés, 32 retirés — exactement ceux que l'index avait supprimés (cockpit réduit à 6 écrans). Le résidu `python/trading_os/cli/live_report.py` (commande supprimée le 14/11, ressuscitée par la synchro) a été supprimé à son tour. **Le dépôt est maintenant identique à l'index** (110 A, 97 M, 33 D par rapport à `main`, rien de non indexé, rien de non suivi).
- **Node.js** 26.13.1 + npm 11.20.0 (winget, `OpenJS.NodeJS.LTS`) ; `npm ci` (326 paquets).
- **Python** : `python/.venv` en 3.14.10 (la roue `MetaTrader5 5.0.6231` existe pour cp314), `pip install -e ".[dev,mcp]"`.
- **Base** : volume externe `trading_operating_system_algorithmique_tradingos-pgdata` recréé, conteneur `tradingos-timescaledb` relancé par `docker compose`. Le dump du **2026-11-05** (`exports/backups/tradingos-20261105-105328.dump`, le plus récent qui existe, aussi sur Drive) est en **TimescaleDB 2.28.2** : restauré dans une image `2.28.2-pg17` (`timescaledb_pre_restore` / `post_restore`), puis `ALTER EXTENSION timescaledb UPDATE` avec l'image du compose → **2.32.1**. Migration 0006 appliquée ; 40 tables, 2 hypertables, la démo `exness-486046157` présente.
- **MT5** : terminal ouvert sur la démo `486046157 – Exness-MT5Trial10` ; **tests de contrat réels en lecture seule : 14 passés, 1 ignoré exprès** (comme le 2026-11-05). Registre du lanceur : `dataPath` corrigé de `C:\Users\exhorte\…` en `C:\Users\nirmata\…` (`launcher mt5 register` ne rafraîchit jamais ce champ : un seul champ édité à la main, copies `.bak` faites). `launcher mt5 deploy --dry-run` : action `INSTALL` vers `MQL5\Experts\TradingOS\`. **Rien n'a été écrit dans MetaTrader.**
- **Vérifications** : `launcher doctor` et `TradingOS.bat Doctor` sans problème ; `tsc`, `eslint`, **vitest 232** (= 14/11), `next build` (10 routes) ; ruff propre, mypy propre (271 fichiers), `gen-types --check` à jour ; test de fumée du cœur sous `TRADING_MODE=OBSERVE` / `AUTOPILOT_TARGET=OFF` forcés (processus arrêté ensuite) : santé `ok`, base `up`, autopilote 0 exécution, 0 worker, 0 agent, aucun signalement. **pytest complet : 3 855 passés, 15 ignorés (les tests de contrat MT5, lancés à part) en 13 min 34 s**, sur un serveur TimescaleDB jetable distinct de la vraie base (conteneur temporaire, supprimé ensuite).

## Décisions
- **L'application n'a pas été lancée par cette session** : le `.env` restauré contient `TRADING_MODE=AUTONOMOUS` et `AUTOPILOT_TARGET=AUTONOMOUS`. Mes essais ont forcé `OBSERVE` / `OFF` dans leur propre processus, sans toucher au `.env`. Elle a été lancée ensuite, à 07:24, par le lanceur (voir « Analyse du lancement »).
- **L'agent CONFIRM n'a pas été déployé** (binaire capable d'envoyer un ordre ; réglages MT5 à refaire à la main de toute façon) : le build 1.15 CONFIRM compilé le 14/11 (`1.15-934e13c7`) existe toujours dans `var/launcher/mt5/builds/`.
- **Rien commité** (C10 reste à Exhorte), rien poussé.

## Problèmes rencontrés
- **Données perdues** : tout ce qui a été écrit dans la base **après le dump du 2026-11-05 10:53 UTC** (cotes, évaluations, journal, audit) et **les réglages du compte posés le 14/11** : en base restaurée le plafond du compte (`maxMode`) est **`OBSERVE`** et les limites de risque sont `configured: false`. L'autopilote ne peut donc pas dépasser `OBSERVE` tant que ces réglages ne sont pas refaits. Référence : `var/rules-backup/exness-486046157-before-test-window-2026-11-13.json` (limites écrites, plafond `OBSERVE`, fenêtres Londres et New York AM).
- Première restauration de la base échouée (catalogue TimescaleDB 2.28.2 contre image 2.32.1) : volume vide recréé, rien de perdu.
- ruff 0.17.6 (non épinglé) reformaterait `tests/unit/services/test_guardian_service.py` : dérive de version, fichier non touché.

## Analyse du lancement (07:24, lecture seule)
Lancé par le lanceur **sans mes surcharges** (le parent éphémère a disparu : je ne sais pas qui a lancé). Séquence relevée dans `var/launcher/events-20261122.jsonl` et les journaux :
- 07:24:29 base reconnue et laissée ; schéma déjà à jour ; **cœur** `serve` détaché, prêt en 4 s, « ceiling AUTONOMOUS », lien agent sur 9765 ; 07:24:38 **le pilote rattache la démo** (1 worker MT5) ; 07:24:43 démarrage vers `OBSERVE` ; 07:24:48 « OFF → OBSERVE armed by startup » ; 07:24:58 **cockpit** `next dev` (prêt en 1 s).
- Régime établi : santé `ok`, 0 signalement, 283 cotes écrites / 0 perdue, 12 lignes d'audit, job `autopilot` 63 passages / 0 échec, **0 commande d'exécution**, 0 agent connecté.
- **Pourquoi `OBSERVE`** : plafond = `min(TRADING_MODE du .env = AUTONOMOUS, maxMode du compte = OBSERVE restauré)` (`services/autonomy.py`) ; le pilote (`services/autopilot.py`) n'a rien à gravir. Deuxième barrière : `authorize_automatic` refuse tant qu'une des 16 conditions est rouge (agent absent : `EA_NOT_DEPLOYED`, limites `configured: false`). Le plafond du compte relevé, ce second verrou tiendrait encore.
- **Interaction pilote × R16 (corrigée ensuite, voir « Correctif »)** : le pilote ré-attache le compte à chaque passage (seuls désarmer / arrêt d'urgence le mettent en pause) ; `launcher mt5 start --dry-run` refuse `CORE_WORKER_DETACHED` (R16) et le code du lanceur MT5 ne mentionne pas le pilote ; l'ADR 0043 non plus. Risque déduit, non éprouvé : un terminal fermé pour le redémarrage peut être relancé sans l'agent par le worker du pilote. Contournement : cœur redémarré avec `AUTOPILOT_TARGET=OFF` le temps du déploiement.
- Autres refus de `mt5 start --dry-run` (attendus) : `AGENT_DEPLOYED` et `PRESET_PREPARED` (enregistrements de l'ancien poste). Mes sondes sans jeton ont laissé 3 `WARNING origin_refused` dans le journal du cœur (07:30:06) : refus normal. `mt5 status` / `verify` mettent à jour `lastState` dans `terminals.json`.

## Correctif — le pilote et le redémarrage de MetaTrader (sur ta réponse « Oui, ici »)
- **Preuve** : aucun `mt5 start` réel n'apparaît dans l'historique du lanceur (11/12 au 11/15) : le risque est établi par le code (le superviseur respecte un détachement humain, le pilote seul l'ignorait ; la porte `CORE_WORKER_DETACHED` ne voyait pas un pilote qui allait attacher), pas par une panne vécue. Test écrit d'abord : rouge pour la bonne raison (`active=True` après un détachement).
- **Construit** : détachement humain → pilote en pause (avant d'agir, rendu si refusé ; ni « reconnecter » ni un compte non attaché) ; `GET /api/system/health` → `autopilot.active` ; lanceur : porte `AUTOPILOT_PAUSED` (refuse si actif ou non dit). Fichiers : `api/routes/accounts.py`, `api/routes/system.py`, `api/schemas/system.py`, `launcher/{model,adapters}.py`, `launcher/mt5/control.py`, `lib/api/generated.ts` (+5 lignes), ADR 0043 « Avancement », runbook.
- **Vérifié** : tests ciblés verts, ruff, mypy 271 fichiers, `gen-types --check`, `tsc`, eslint, vitest 232 ; **suite Python complète : 3 866 passés, 15 ignorés, 0 échec en 16 min 6 s** (3 855 avant ; +11 tests ; la première tentative avait été interrompue avec la session, rejouée en entier ensuite). **Pas joué sur un vrai MetaTrader** ; le cœur lancé à 07:24 exécute l'ancien code (à redémarrer pour appliquer la règle), je ne l'ai pas touché.

## Suite de la journée (10:00 – 12:20)
- **MetaTrader** : jeton de l'agent `MQL5\Files\tradingos_agent.token` écrit (le lanceur ne l'écrit pas : trou à combler) ; terminal déclaré XAUUSDm M5 ; preset `TradingOS-XAUUSDm.set` complet (listes de logins = 486046157) ; agent connecté, `mt5 verify` sans rouge, exécution « AUTORISÉE ». Erreur d'analyse corrigée dans le HANDOFF : il n'y a jamais eu de seconde instance d'agent refusée (j'avais lu un journal figé à 10:04:11).
- **Règles du compte** (versionnées, posées par l'API : le cockpit ne règle pas le plafond) : `maxMode` `AUTONOMOUS` (`rules-e642a18a821e`), puis 20 trades par jour (`rules-2c2afadec6ce`) ; sauvegardes dans `var/rules-backup/`. Exhorte a cliqué « DÉMARRER LE SYSTÈME » : système en `AUTONOMOUS` à 11:10.
- **Décisions** : plafond toujours `AUTONOMOUS` ; **ADR 0044** (un seul mode + `HALTED`, à construire) ; **ADR 0045** (XAUUSD seul : seuils de S01 posés — 1,0 $ / 0,3 $ / 0,3 $ / 2 décimales — et `.env` `STRATEGY_S01_SYMBOLS=XAUUSD` faits, purge à faire) ; Docker Desktop démarré par le `.bat`.
- **Git** : `000efec` (ADR 0038 à 0043) et `cd36007` (correctifs du jour), **non poussés** (pas d'identifiants GitHub : `gh` non connecté) ; vault : commits locaux seulement.
- **Cœur redémarré à 12:14** (S01 sur XAUUSD) après un `pg_dump` (`exports/backups/tradingos-20261122-121204.dump`) : le pilote attend en `OBSERVE` tant que S01 n'a pas évalué l'or (`strategy_valid` rouge, marché fermé le dimanche).

## Prochaines actions
- [ ] **À toi** : `git push origin main` (connexion GitHub à faire sur ce poste).
- [ ] **À toi** : lundi avant 08:00 (Paris), vérifier que le pilote est remonté en `AUTONOMOUS` (S01 a évalué XAUUSDm) ; sinon me le dire.
- [ ] Refontes **ADR 0044** (un seul mode) puis **ADR 0045** (purge des autres actifs), idéalement sur une branche.
- [ ] Faire écrire le jeton de l'agent par `mt5 prepare` ; éprouver un vrai `mt5 start` (R1, WebRequest).
- [ ] Relire le spread de l'or un jour ouvré (seuils posés sur une cote de dimanche).
- [ ] Rejouer la suite pytest complète (dernière : 3 866 passés, avant le script Docker et les seuils XAUUSD).
- [ ] `pg_dump` régulier ; confirmer le réglage « démarrer Docker Desktop à l'ouverture de session ».

## Fichiers modifiés
- Vault : `HANDOFF.md`, `03_project_monitoring/Suivi.md`, cette note.
- Dépôt de code : `context/project/session-log.md` ; `python/trading_os/cli/live_report.py` supprimé ; `var/launcher/terminals.json` (non suivi) ; tout le reste = restauration à l'identique de l'index.

- Ajoutés ensuite : ADR 0044 et 0045 (+ index `context/adr/README.md`), `scripts/TradingOS.Docker.ps1`, `tests/unit/launcher/test_docker_script.py`, seuils XAUUSD (`domain/strategy/s01/config.py`), `plan-reprise-2026-11-01.md`, `state.md`, `roadmap.md`.

## Liens
- [[HANDOFF]] · récupération : `C:\Users\nirmata\trading-os-recovery-2026-11-22\`
