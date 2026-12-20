---
type: session
date: "2026-11-06"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-06"
---

# 🧑‍💻 Relance de toute l'application et point d'état

## Objectif de la session
Redémarrer toute l'application (demande d'Exhorte : « redémarrer toute l'application »), puis analyser et résumer le rapport d'état du projet, puis la mission « lanceur Trading OS, déploiement MT5 et préparation d'exécution » : Phase 0 (audit) et Phase 1 (ADR 0038).

## Ce qui a été fait
- **Constat avant d'agir (lecture seule)** : rien n'écoutait sur 3000, 8000, 9765 ni 5433 ; le conteneur `tradingos-timescaledb` était sorti (code 137, arrêt voulu du 2026-11-05 au soir) ; MT5 ouvert (`terminal64.exe`) ; `dossier-db-1` tournait sur 5435 (pas de conflit). L'application était donc **entièrement arrêtée** : il s'agissait de la démarrer, pas de la redémarrer.
- **Relance**, dans l'ordre du runbook : `docker start tradingos-timescaledb` → `healthy` ; journal de la base lu (« database system was shut down at 2026-11-05 17:07:47 UTC » = arrêt propre) ; `db status` : 0001 à 0006 `applied`, **aucune migration en attente** (donc pas de sauvegarde `pg_dump` ni de `db migrate` utile) ; cœur ouvert **depuis `04_code\python`** dans une fenêtre PowerShell « Trading OS - coeur » (contournement du piège de `start.ps1`) ; puis `scripts\start.ps1`, qui a laissé le cœur tel quel, réécrit le jeton de l'agent dans `MQL5\Files` du terminal et lancé le cockpit dans sa fenêtre.
- **Contrôles** : 3000, 5433, 8000 et 9765 à l'écoute sur 127.0.0.1 ; cockpit HTTP 200 ; `GET /api/system/health` : `status: ok`, base `up`, 14 tâches de fond sans échec, aucun `findings`, 0 agent, `mt5Workers` 0 lancé / 0 vivant (aucun compte rattaché pour l'instant).
- **Point d'état** (relecture de `HANDOFF.md`, `Suivi.md`, `state.md`, `plan-reprise-2026-11-01.md`, puis recoupement avec Git) : `04_code` sur `main`, identique à `origin/main` (`9dbc774`), `git ls-files -d` vide ; 37 ADR (0019 à 0037) ; aucun ordre jamais envoyé ; agent MQL5 1.13 compilé `OBSERVE`, jamais attaché ; résumé rendu à Exhorte dans la conversation.
- **Documents mis à jour** (accord d'Exhorte : « Oui, mets à jour ») : `04_code/context/project/state.md` (en-tête, chiffres de tests, contrôles d'autonomie 3 sur 16, ports et migrations de la base, ligne `start.ps1`, nouvelle section « Application (2026-11-06) », « main local à jour ») ; `HANDOFF.md` (date, nouveau paragraphe de relance, commit du vault, chiffres de tests) ; cette note.

- **Mission lanceur — Phase 0 (audit, lecture seule)** : lecture de `start.ps1`, du runbook, de l'agent MQL5 (entrées, hello, heartbeat, lecture du jeton), du lien agent, de la préparation (16 contrôles) et du démarrage dans le cœur, du cockpit ; relevés sur le poste (une installation MT5, déjà ouverte, sans EA attaché ; `Enabled=0` ; liste WebRequest codée, illisible ; jonction de l'EA ; EA tiers installé ; `MQL5\Presets` absent ; `ea1.set` périmé ; paquet `trading-os` du venv en éditable vers un dossier disparu) ; page officielle MT5 lue par un sous-agent de lecture (`/config`, `[StartUp]`, `.set`). Livrable : `04_code/context/execution/launcher-mt5-integration-audit.md`.
- **Mission lanceur — Phase 1** : ADR 0038 rédigé, puis **accepté par Exhorte** (« Oui, accepté »), choix A1 à A11 aux valeurs recommandées ; ligne ajoutée au README des ADR.
- **Mission lanceur — incrément I1 (sur le go d'Exhorte)** : paquet `trading_os/launcher/` en **lecture seule** (modèles, ports, registre de processus, événements JSONL, plan pur, observateur, adaptateurs Windows, rapports) et `python -m trading_os launcher plan|status`. **Tests écrits avant le code** (échec par import absent, puis verts), 138 tests dédiés (dont 8 invariants d'architecture) ; deux règles cassées exprès (pid recyclé tenu pour le nôtre, composant étranger « gardé ») sont détectées. `ruff`, `ruff format`, `mypy` propres, `gen-types --check` à jour, **pytest complet : 3 058 passés, 15 ignorés (15 min 47 s)** = 2 920 + 138 ; `vitest`, `tsc`, `eslint`, `next build` non relancés (aucun fichier du cockpit changé). **Lu sur le poste réel (lecture seule)** : base, cœur (pid 1668) et cockpit (pid 7900) reconnus, « rien à faire », rien écrit (`var/` absent). Défaut corrigé en cours de route : sorties redirigées en cp1252 (accents illisibles pour un enveloppeur) → la commande écrit en UTF-8, test à l'appui. Aucun processus lancé ni arrêté, aucun code MT5.
- **Mission lanceur — incrément I2 (sur le go d'Exhorte)** : `launcher start | stop | adopt`, `lock.py`, registre étendu aux conteneurs, `starter.py`, `stopper.py`, `adopt.py`, `actions.py`, `process_control.py` (le seul module qui termine un processus). Tests écrits avant le code, monde simulé, **vrais processus factices** (arrêt poli, voisin épargné, arbre, non-chef de groupe), deux règles cassées exprès détectées ; suite complète 3 146 passés / 15 ignorés (38 min 49 s) puis 229 tests ciblés du lanceur verts (3 ajoutés après la suite), `ruff` et `mypy` propres. **Mesuré** : Ctrl+C désactivable et hérité ; Ctrl+Break envoyé à toute la console tuait l'aide ; **Ctrl+Break envoyé au groupe de la cible** marche (le cœur est lancé chef de son groupe) ; un processus adopté n'est pas chef de groupe → arrêt forcé. Sur le poste réel : `plan`, `stop --dry-run`, `start` (rien changé) ; un faux « Docker ne répond pas » sous charge → deux tentatives. **Jamais joué pour de vrai** : démarrage/arrêt réels (ils arrêtent l'application d'Exhorte).
- **Documents mis à jour pour cette mission** : `HANDOFF.md` (nouveau paragraphe, prochaines actions, fichiers importants) et `state.md` (nouvelle section). Aucun code.

## Décisions
- **ADR 0038 accepté** (2026-11-06) : lanceur Python + enveloppe PowerShell, processus possédés seulement, déploiement de l'EA par copie avec manifeste, preset et `[StartUp]` sans jeton ni identifiant ni permission, `READY_NOT_ARMED` en lecture, System Center en lecture ; agent 1.14 et actions de processus du cockpit = ADR fils.
- Pour la relance et le point d'état : aucune décision de fond. Ni le code, ni un garde-fou, ni l'agent, ni un bouton du cockpit n'ont été touchés ; aucun ordre, aucun armement, aucun commit.
- `state.md` et `HANDOFF.md` ont été mis à jour seulement là où les faits étaient mesurés ou lus dans cette session ; le reste reste tel quel.

## Problèmes rencontrés
- **`state.md` était périmé** sur plusieurs points (5 contrôles rouges au lieu de 3, base « sur 5434 », `start.ps1` « jamais lancé », migration 0005 « non appliquée », `main` local « en retard ») : corrigés.
- **Non vérifié dans cette session** : le mode d'autonomie après relance (`OFF` attendu, non relu par l'API : le jeton du cockpit n'a pas été utilisé) ; le nombre de contrôles d'autonomie rouges (dernière mesure : 2026-11-03) ; le piège de `start.ps1` (documenté dans le HANDOFF, évité ici en ouvrant le cœur à la main, pas reproduit).
- **Le journal de la base** (étape 1 du « Pour reprendre » du HANDOFF) n'a été lu qu'après coup, pas avant le démarrage du cœur ; sans conséquence ici (arrêt propre, cœur `ok`).

## Prochaines actions
- [ ] Exhorte : accorder l'**essai réel de l'I2** (`launcher adopt core`, `adopt cockpit`, `stop`, `start` : arrête puis relance le vrai cœur et le vrai cockpit ; autonomie à `OFF`, démo à rattacher de nouveau) ; accorder **séparément** A10 (`pip install -e` du venv depuis le dépôt actuel) ; le moment venu, accorder l'essai `/config` et le redémarrage contrôlé de MT5 sur la démo.
- [ ] Claude, avant l'agent 1.14 : un ADR fils (télémétrie en lecture ; mode compilé `OBSERVE` et unique `OrderSend` inchangés). Avant les actions de processus du cockpit : un ADR fils.
- [ ] Exhorte : rattacher la démo (Settings → « Enregistrer le compte », ou `POST /api/accounts/exness-486046157/connect`), puis contrôler `mt5Workers.alive` = 1 dans `GET /api/system/health`.
- [ ] Exhorte : attacher l'agent 1.13 à UN graphique MT5 s'il le décide ; élargir les fenêtres de la démo à 07:00–11:00 ; écrire les limites ; décider des 5 $/lot stockés.
- [ ] Exhorte : décisions ouvertes (M5 ou M1, plus petite unité de N8, fermeture automatique sous `HALTED`, valeurs posées, refus d'armer sans `dead_man`) — voir `HANDOFF.md`.
- [ ] Commiter les docs (`state.md`, `session-log.md` dans `04_code` ; HANDOFF, suivi, plan de reprise et notes dans le vault) quand Exhorte le demande. **Ne pas pousser le vault** : dépôt GitHub public, décision d'Exhorte.
- [ ] Côté Claude, selon les réponses : validation 3 de l'ADR 0037 (cause des coupures, après métriques), délai du job `supervisor` (30 s contre 60 s), étapes 8 à 11 et 13 de l'ADR 0036.

## Fichiers modifiés
- `04_code/python/trading_os/launcher/` (nouveau : `__init__`, `model`, `ports`, `registry`, `events`, `plan`, `observe`, `adapters`, `report`, `cli`), `04_code/python/trading_os/cli/main.py` (une importation, un enregistrement, une ligne de docstring), `04_code/.gitignore` (`/var/`)
- I2 : `04_code/python/trading_os/launcher/` gagne `lock`, `starter`, `stopper`, `adopt`, `actions`, `process_control` ; `registry`, `model`, `ports`, `events`, `adapters`, `report`, `cli` étendus
- `04_code/python/tests/unit/launcher/` (nouveau : `support`, `world`, `test_plan`, `test_observe`, `test_registry`, `test_events`, `test_adapters`, `test_cli`, `test_start`, `test_stop`, `test_adopt`, `test_lock`, `test_actions`, `test_process_control`, `test_cli_acting`) et `04_code/python/tests/architecture/test_launcher_invariants.py` (nouveau)
- `04_code/context/infrastructure/runbook.md` (une section « Voir l'état et le plan de démarrage, sans rien lancer »)
- `04_code/context/execution/launcher-mt5-integration-audit.md` (nouveau, dépôt de code, non commité)
- `04_code/context/adr/0038-lanceur-trading-os-et-orchestration-du-terminal-mt5.md` (nouveau, non commité) et `04_code/context/adr/README.md` (une ligne)
- `04_code/context/project/state.md` (dépôt de code, non commité)
- `HANDOFF.md` (vault, non commité)
- `06_session_memory/2026-11-06-relance-application-et-point-d-etat.md` (nouveau, vault, non commité)
