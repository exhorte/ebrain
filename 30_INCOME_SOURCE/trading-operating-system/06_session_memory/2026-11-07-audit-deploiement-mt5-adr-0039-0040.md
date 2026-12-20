---
type: session
date: "2026-11-07"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-07"
---

# 🧑‍💻 Audit du déploiement MT5 et ADR 0039 / 0040 (aucun code)

## Objectif de la session
Mission « Trading OS Launcher + MT5 Deployment Manager » d'Exhorte : Phase 0 (audit complet, strictement en lecture seule, avec rapport avant toute modification), puis Phase 1 (architecture cible et ADR) après sa validation des recommandations.

## Ce qui a été fait
- **Phase 0 — audit** : lecture de `start.ps1`, du paquet `launcher/` (I1 + I2), de la configuration, du moteur, du lien agent, de l'identification du compte, de la machine d'états des commandes, de la préparation et du démarrage, de l'agent MQL5 (entrées, `hello`), du protocole, du cockpit ; relevés en lecture seule sur le poste (ports, processus, conteneurs, dossiers MT5, clés non sensibles de `common.ini`) ; `launcher status` et `launcher plan` exécutés (aucune écriture : `var/launcher/` est resté vide) ; `GET /api/system/health`. Rapport : `04_code/docs/architecture/MT5_DEPLOYMENT_AUDIT.md` (seul fichier créé pendant la Phase 0).
- **Constats** : le brief recoupe ~80 % de l'ADR 0038 (déjà accepté, I1 et I2 construits, non commités) ; les numéros d'ADR demandés sont pris ; `scripts/` ne contient que `start.ps1` ; `ACCOUNT_IDENTITY_UNVERIFIED` n'existe pas ; `hello.symbol` n'est pas le symbole du graphique ; un produit déduit du suffixe est `PROBABLE` et exécutable ; MT5 est ouvert (pid 1872) avec un worker du cœur rattaché (`mt5Workers` 15 / 14 / 1), aucun EA attaché ; Pester 3.4.0 seulement.
- **Validation d'Exhorte** (« Oui, valider ») des recommandations C1 à C5 et C7.
- **Phase 1** : ADR 0039 (`context/adr/0039-deploiement-mt5-machine-a-etats-registre-des-terminaux-et-doctor.md`) et ADR 0040 (`context/adr/0040-agent-1-14-telemetrie-en-lecture-seule.md`), tous deux proposés puis **acceptés** par Exhorte (« Oui, accepter ») ; deux lignes dans `context/adr/README.md` ; section « Suites » (§ 15) et renumérotation dans le rapport d'audit ; `state.md`, `session-log.md` et `HANDOFF.md` mis à jour.
- **Incrément I2b** (sur l'acceptation des ADR, tests d'abord) : `TradingOS.bat` + `scripts/TradingOS.Launcher.ps1` (modes `Full / Infrastructure / MT5 / Status / Stop / Doctor`, UTF-8 avec BOM) et `python -m trading_os launcher doctor` (`launcher/doctor.py`, pur, lecture seule, sans verrou ni écriture) ; `CoreHealth` lit aussi `agentsConnected`, `mt5Workers`, `executionMode` ; `Observation` garde la santé du cœur ; `lock.inspect_lock` regarde le verrou sans le toucher. 418 tests ciblés verts (dont 58 d'enveloppe sur de vrais PowerShell 5.1 et 7 avec un faux paquet, depuis un chemin à espaces), `ruff`, `ruff format`, `mypy` (245 fichiers), `gen-types --check` propres ; suite complète : 3 282 passés, 15 ignorés en 18 min 37 s (lancée avant les derniers ajustements des messages de `doctor` et de la pause du `.bat` ; les 418 tests ciblés du lanceur et de l'architecture ont été rejoués après, verts). Mutation : sans son BOM, Windows PowerShell 5.1 écrit « incrÃ©ments ». Lu sur le poste réel, en lecture seule : `TradingOS.bat Doctor` (16 constats, code 0), `Stop -DryRun`, `MT5`, `Doctor -Json` sous 5.1 ; `var/launcher/` reste vide ; cœur (pid 1668) et cockpit (pid 7900) non touchés. Runbook : section « `TradingOS.bat`, les modes et `doctor` » ; ADR 0039 : section « Avancement ».
- **Incrément I3** (« continu » ; aucun commit, l'accord de C10 n'a pas été donné) : `launcher/mt5/` — découverte en lecture seule, registre `terminals.json`, verrou par terminal, états d'opération, `mt5 detect | list | plan | register` ; `MT5` = `mt5 plan`, `Full` = `start` puis ce plan ; `doctor` regarde MetaTrader. Tests d'abord ; 603 tests ciblés verts (lanceur hors enveloppe, architecture, CLI, types générés) et 43 tests d'enveloppe verts sous PowerShell 7 et sous Windows PowerShell 5.1 ; trois mutations d'architecture détectées (écriture dans la découverte, champ « ligne de commande », option `--password`) ; suite complète : non terminée (poste saturé) ; dernière suite complète verte avant l'I3 : 3 282 passés, 15 ignorés. `detect` sur le poste réel = l'audit du 2026-11-06 ; **rien enregistré** (les déclarations sont celles d'Exhorte).

## Décisions
- **C1** : l'ADR 0038 reste la base ; 0039 (déploiement MT5) et 0040 (agent 1.14) s'y ajoutent ; l'ADR des actions de processus du cockpit prendra le numéro suivant. **C2** : logique en Python + enveloppe PowerShell mince (`TradingOS.bat`). **C3** : machine à états hybride. **C4** : cockpit en lecture d'abord. **C5** : plusieurs terminaux enregistrés sans connexion simultanée (ADR 0021 intact). **C7** : accord pour écrire l'ADR de l'agent 1.14.
- Appliquées sans question car conformes aux règles du dépôt : C8 (tests d'abord, un ADR avant chaque code), C9 (ADR et runbooks dans `context/`).
- **ADR 0039 et 0040 acceptés** (2026-11-07) ; l'accepter n'autorise pas à construire l'agent 1.14.
- **Écarts avec l'ADR 0039, consignés dans son « Avancement »** : codes de sortie = ceux d'I1 et I2 (0 / 1 / 2) ; pause du `.bat` seulement sans argument ; `doctor` ne conseille jamais `adopt database`.
- **Jamais d'ordre, aucun mode relevé, aucun processus relancé ou tué, aucun compte rattaché ni détaché, aucun commit** (ni avant ni après l'I2b).

## Problèmes rencontrés
- **C6 tranché par Exhorte (« Oui, option (b) »)** : pour `EA_READY`, un produit déduit du suffixe n'est vert que si Exhorte a déclaré le même produit (avertissement `PRODUCT_UNCONFIRMED` ; `PRODUCT_UNDECLARED` / `PRODUCT_MISMATCH` sinon) ; consigné dans l'ADR 0039 § 9 et ses tests ; `identity.py` et `executable` inchangés. **Ouvert, hors mission** : rendre le *compte* non exécutable sans produit déclaré (resserrement d'une entrée du Risk Engine : décision et ADR séparés).
- **Ouvert, à trancher par Exhorte** : **C10** (commit local de I1 + I2, qui n'existent que dans l'arbre de travail) ; accepter ou amender les ADR 0039 et 0040.
- **Non vérifié** : tout ce qui touche MT5 (`/config` remplace-t-il `common.ini`, WebRequest, fermeture contrôlée d'un terminal ouvert, verrou du `.ex5`, encodage du `.set`) ; les fonctions MQL5 de l'ADR 0040 ; les verrous (lockouts) dans « compte non bloqué » ; les positions de la démo (aucun appel authentifié).
- Le lanceur n'a jamais lancé, adopté ni arrêté un vrai processus.
- **Trois défauts trouvés en construisant l'I2b, corrigés avant la fin** : (1) `doctor` conseillait `launcher adopt database`, que le code refuse (« la base est un conteneur ») ; (2) la pause finale du `.bat`, déclenchée par `cmd /c`, aurait fait attendre une touche à tout utilisateur de terminal (PowerShell, Python et les planificateurs lancent aussi les `.bat` ainsi) et a **bloqué un test** au-delà de 300 s — arrêté par mes soins, aucun processus orphelin, cœur et cockpit intacts — d'où « pause seulement sans argument » et un test qui tue l'arbre au lieu de se bloquer ; (3) un test d'accents trop faible, resserré après la mutation « sans BOM ».
- **2026-11-08 — arrêt de l'application à la demande d'Exhorte** (« arrête l'application ») : `adopt cockpit`, `adopt core`, `stop --dry-run --include-database`, `stop --include-database` ; premier arrêt réel par le lanceur : cockpit forcé, **cœur par la demande polie (il s'est terminé de lui-même)**, base `docker stop` (code 0). Contrôlé : ports libres, aucun worker, `dossier-db-1` et MetaTrader 5 (pid 59540, nouveau depuis hier) intacts, registre vide. Observations non analysées : `mt5Workers` 16 → 24 lancés pendant la nuit, MetaTrader redémarré. Textes corrigés (diagnostic, runbook, ADR 0038). Reprise : `TradingOS.bat Infrastructure`.
- **Défaut trouvé en lançant `doctor` sur le poste réel (I3), corrigé** : un faux « problème » du cockpit (sonde à 3 s, première réponse de `next dev` en 5 s sous charge, HTTP 200 vérifié ensuite) → une seconde tentative après une erreur de transport, jamais après une réponse.
- **Mutations** : un premier script de mutation a planté à mi-course (marqueur périmé par le reformatage, fins de ligne CRLF) ; ses `finally` avaient restauré les fichiers, vérifié par `grep` avant de relancer.
- **Non fait / non vérifié (I2b)** : `Full`, `Infrastructure` et un `Stop` réel (ils appellent `start` / `stop` : accord d'Exhorte) ; la pause du double-clic dans une vraie fenêtre ; l'enveloppe depuis le dossier réel du dépôt avec un chemin à espaces (éprouvée sur une copie) ; tout ce qui touche MetaTrader 5.

## Prochaines actions
- [x] Exhorte : ADR 0039 et 0040 acceptés (2026-11-07).
- [ ] Exhorte : essayer `TradingOS.bat Doctor`, `Status`, `Stop -DryRun` (lecture seule) ; accorder, le moment venu, l'essai réel de `Infrastructure` / `Full` (ils appellent `start`).
- [ ] Exhorte : dire si I1 + I2 sont commités en local (C10) ; déclarer le produit de la démo Exness quand `launcher mt5 register` existera (sinon `EA_READY` reste bloqué par `PRODUCT_UNDECLARED`).
- [ ] Exhorte : déclarer ton terminal (`launcher mt5 register --terminal D0E8209F77C8CF37AD8BF550E51FF075 --account-id … --expected-login … --symbol … --period … --magic … --allowed-symbols … --provider … --product …`) ; c'est le registre qui décidera de `EA_READY` côté produit.
- [ ] Claude : I4 (script de compilation sur copie + manifeste, table de versions, déploiement — premier incrément qui écrit dans MQL5\Experts : **ton accord avant tout essai réel**), puis I5 — un incrément à la fois, tests d'abord ; avant tout code du cockpit, lire `node_modules/next/dist/docs/`.
- [ ] Exhorte, plus tard et séparément : essai réel de l'I2, A10, essai `/config` sur la démo, tout redémarrage du cœur ou de MT5 (après détachement du compte).

## Fichiers modifiés
- Créés : `04_code/docs/architecture/MT5_DEPLOYMENT_AUDIT.md`, `04_code/context/adr/0039-…md`, `04_code/context/adr/0040-…md`, cette note.
- Modifiés : `04_code/context/adr/README.md` (deux lignes), `04_code/context/project/state.md`, `04_code/context/project/session-log.md`, `HANDOFF.md`.
- **I2b (dépôt de code `04_code`, non commité)** : créés `TradingOS.bat`, `scripts/TradingOS.Launcher.ps1`, `python/trading_os/launcher/doctor.py`, `python/tests/unit/launcher/{test_doctor,test_cli_doctor,test_wrapper}.py` ; modifiés `launcher/{model,adapters,observe,lock,cli}.py`, `tests/unit/launcher/{support,test_adapters,test_observe,test_lock}.py`, `tests/architecture/test_launcher_invariants.py`, `context/infrastructure/runbook.md`, ADR 0039 (« Avancement »), `context/adr/README.md`.
- Aucun `.env`, aucune configuration, aucun fichier de MT5, aucun code d'exécution, aucun garde-fou touché.
