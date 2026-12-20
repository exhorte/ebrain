---
type: plan
title: "Plan de reprise — conformité au plan de mission et incréments restants"
project: "trading-operating-system"
created: "2026-11-01"
updated: "2026-11-08"
origin: ai
agent: claude-code
verified: false
---

# 🧭 Plan de reprise (mis à jour le 2026-11-22, après les ADR 0041 à 0045 ; poste réinstallé, application en marche)

Ce document dit **où le projet en est par rapport au plan de mission** (`01_context/plan trading operating system.md`, noté « le plan » ci-dessous) et **dans quel ordre
continuer**. Il ne remplace ni `HANDOFF.md` (le point d'entrée) ni `04_code/context/project/roadmap.md` (les phases) : il relie les deux au plan.

Règle de lecture : le plan est l'autorité sur *quoi construire* ; `04_code/.claude/CLAUDE.md` et les ADR sont l'autorité sur *comment* (rien d'irréversible, jamais d'ordre
déclenché par Claude, un ADR avant chaque code). Les notes stratégiques `07_trading_strategy/` sont de la **connaissance, pas une spécification** : le plan (§5) les rend
prioritaires pour S02, mais toute règle qu'elles ne chiffrent pas reste à l'utilisateur (le plan, §23 : ne pas la deviner — la rendre configurable, la laisser inerte, la documenter).

## 0. Ce qui a été fait depuis la première version de ce plan

| Incrément | État | ADR |
|---|---|---|
| **A** Agent MQL5 : `LIMIT`, `MODIFY`, `CLOSE`, `PARTIAL_CLOSE`, `CANCEL` derrière un seul `ExecuteOrder` | **fait** (2026-11-01). Compilé sur copie, 0 erreur ; test d'architecture ; **jamais éprouvé chez un courtier** (agent `OBSERVE`) | 0029 |
| **C** Fenêtres horaires | **fait** : S02 = 02–05 / 08:30–11:00 NY, S01 inchangée, réglables par `STRATEGY_S0x_WINDOWS` | 0030 |
| **D** N8 | **construit, désactivé et inerte** : plafond réduire-seulement par pas de 0,1 % ; la plus petite unité reste à écrire | 0031 |
| **E** Guardian complet | **fait** (2026-11-02) : spread, glissement, santé, exposition, « entrée autorisée ? », demande de réconciliation ; annulation sur spread large désactivée par défaut | 0032 |
| **M** Plusieurs environnements — Exness Standard et FTMO (mission du 2026-11-03) | **étapes 1 à 7 faites** (identification, adaptateurs, profil, spécification d'instrument, politique effective, règles FTMO, règles Exness) + carte cockpit ; **commité et poussé** (`0c38365`). Vérifié sur terminal **simulé**, puis la démo Exness relue sur le vrai terminal le 2026-11-05 (fournisseur confirmé ; produit Standard déduit du seul suffixe `m` ; migration 0006 appliquée) | 0036 |
| **P** Cycle de vie des workers MT5 (2026-11-05) | **validations 1 et 2 sur 3 faites** (simulation, puis cœur réel le 2026-11-05) : une annulation, un délai dépassé ou une fermeture termine le worker **et ses enfants** ; `shutdown` ne relance rien ; `connect()` nettoie sur annulation ; `mt5Workers` dans la santé. pytest 2 920 passés, 15 ignorés. **Commité et poussé** (`9dbc774`). Reste la validation 3 (cause des coupures) | 0037 |
| **R** Retrait de `PAPER` et de `SIMULATED` (2026-11-13) | **ADR 0041 accepté (périmètre choisi par Exhorte : garder `OBSERVE`) ; construit, non commité** : échelle sans PAPER, ordre refusé `MODE_NOT_PERMITTING` en OFF/OBSERVE/HALTED, plus d'état/événement/statut « simulé », fermeture globale en refus `AGENT_OBSERVE`, agent **1.15** compilé sur copie (0/0), non déployé ; le 1.14 attaché est lu comme un refus définitif. Reste à toi : redémarrer le cœur, décider du 1.15, C10 | 0041 |
| **Q** Lanceur Trading OS et déploiement MT5 (2026-11-06 et 2026-11-07) | **ADR 0038, 0039 et 0040 acceptés ; I1 (lecture seule), I2 (démarrer, arrêter, adopter), I2b (`TradingOS.bat`, modes, `doctor`) et I3 (découverte et registre des terminaux MT5) construits, non commités** ; **arrêt réel joué le 2026-11-08** (application arrêtée à ta demande), démarrage réel jamais joué ; I4 à I10 restants (rien n'est écrit dans MetaTrader 5) | 0038, 0039, 0040 |
| Mesures live L1 | **fait** (2026-11-03) : `GET /api/system/live-metrics`, `live-report` ; commité avec M | 0035 |
| Sorties sous arrêt | **tranché** (2026-11-02, « Laisser passer ») : sous `HALTED`, les fermetures et annulations **humaines** passent (cœur + agent 1.13) ; le reste, et tout l'automatique, refusé | 0033 |

Réponses d'Exhorte reçues : fenêtre New York **08:30–11:00** pour S02, Londres conservée ; N8 **0,1 %** de granularité et réduire seulement ; agent MQL5 **oui** ; arrêt : **laisser passer les sorties**.
**Toujours ouvertes** : M5 ou M1 ; la plus petite unité de N8 ; les valeurs posées (voir `HANDOFF.md`) ; un arrêt doit-il déclencher une fermeture automatique.

## 1. Conformité au plan, section par section

● fait et testé · ◐ partiel · ○ pas fait

| § du plan | Exigence | État | Où / pourquoi |
|---|---|---|---|
| 1 | Python, monolithe modulaire, déterministe, séparation des rôles, Risk Engine incontournable | ● | `04_code/python/trading_os/` ; test d'architecture |
| 2-3 | Audit du dépôt, fonctions du système | ● | audit fait en phase 0 ; les 22 fonctions du §3 existent côté cœur et, depuis l'agent 1.13, côté agent (non éprouvées chez un courtier) |
| 4 | XAUUSD/EURUSD, timeframes H4/H1/M15/M5/M1, killzones New York | ◐ | M15 pour la carte (S02) ; **détection en M1, pas M5** (*B*) ; horaires **tranchés** (ADR 0030) |
| 5 | Moteur ICT/SMC sur N5 (+N6, N4, N8), interdits (martingale, grille…) | ◐ | S02 suit N5/N6 ; N8 construit, inerte (ADR 0031) ; invalidation dynamique N6 non construite (règle « non définie mathématiquement » par la note) |
| 5.3 | `LIMIT`/`MARKET`, gestion des ordres en attente | ● | cœur et agent ; invalidation par spread : alerte du Guardian et annulation optionnelle (ADR 0032) ; invalidation par clôture de corps : non construite (règle non définie) |
| 6 | Risk Engine : grille, 200 $, limites, lots, arrêts | ● | ADR 0019 ; limite par symbole retirée sur ta décision (ADR 0022) ; N8 en plafond supplémentaire |
| 7 | Deux comptes, mêmes règles internes, règle la plus stricte | ● | ADR 0020/0021 ; un seul compte connecté à la fois (plus restrictif que le plan) |
| 8 | Agent MQL5 exécuteur, protocole, panne | ◐ | protocole des deux côtés (ADR 0029, 0033) ; **jamais éprouvé chez un courtier** (démo à faire par l'utilisateur, README de l'agent) |
| 9 | Account Guardian | ● | ADR 0025, 0032, 0033 ; `HALTED` laisse passer les sorties humaines |
| 10 | Position Manager | ● | ADR 0023 ; fin de séance selon la fenêtre de la stratégie qui a ouvert la position (ADR 0030) |
| 11 | Qualité des données, calendrier économique | ◐ | existant (`feed_status`, FRED, échec fermé) ; le Guardian relit désormais la fraîcheur du flux ; **non revu** pour le reste |
| 12 | Backtesting, coûts, walk-forward, Monte Carlo, analyses | ◐ | ADR 0026 ; **spread constant** (pas l'historique), **jamais lancé sur de vraies bougies** (*F*, *I*) |
| 13 | Journal, observabilité, « WHY NO TRADE? » | ◐ | évaluations enregistrées, panneau fait, rapport du Guardian (`watch`) ; le journal ne garde pas chaque étape intermédiaire d'une opportunité |
| 14-16 | Projets de référence, réutilisation du code externe | ○ | non étudiés, aucun code repris (donc aucune attribution due) → *J* (facultatif) |
| 17 | Nettoyage et simplification | ○ | seule la limite par symbole a été retirée → *G* |
| 18 | Modes d'autonomie OBSERVE→LIVE_AUTO | ◐ | échelle du dépôt OFF/OBSERVE/CONFIRM/ARMED/AUTONOMOUS (PAPER retiré, ADR 0041) ; **correspondance avec DEMO_AUTO/LIVE_CONFIRM/LIVE_AUTO non écrite** → *H* |
| 19-20 | Architecture cible, phases 0 à 7 | ◐ | phases 1 à 7 construites ; **phase 0 non close** |
| 21 | Tests | ◐ | **2 533 tests Python, 231 côté cockpit** (2026-11-02) ; aucun test contre un vrai terminal pour les ordres (les 15 tests de terminal live sont ignorés sans `MT5_LIVE_TESTS=1`) |
| 22 | Documentation | ● | ADR 0019–0033, fiches, état, roadmap, README du projet et de l'agent à jour |
| 24 | Sécurité | ● | aucun ordre réel, aucun secret, aucune protection désactivée ; mode de l'agent compilé `OBSERVE` |

## 2. Incréments restants, dans l'ordre recommandé

Chacun : un ADR (ou l'amendement de l'ADR existant) avant le code, des tests ciblés après chaque lot, la suite complète à la fin, puis mise à jour de `state.md`, `session-log.md`, `HANDOFF.md`.

### B. Détection en M5 (plan §4)
Décider d'abord (question 1 ci-dessous). Si oui : `S02Config.execution_timeframe`, `StrategyService` déclenché à la clôture M5, rejeu du banc de validation sur M5, `act_within` ≥ 5 min. M1 reste le niveau de précision de l'entrée et de la gestion.

### F. Banc de validation : spread historique et analyses
Brancher `repos.market.spread_by_hour` ; analyse par instrument et par type de setup ; sauvegarder les rapports ; ne jamais comparer ni choisir de configurations (ADR 0026).

### G. Nettoyage (plan §17, phase 0)
`PUT /api/active-account` + `AccountService.set_active` + schémas + types (ADR 0021), `restart: unless-stopped` sur la base, tables héritées (`drop_legacy_tables`, `drop_capture_window` : **seulement sur ta demande**, après sauvegarde), audit des dépendances et du code mort (supprimer ce qui est réellement remplacé et inutile, en préservant données, protections et fonctionnalités nécessaires).

### H. Échelle d'autonomie — **correspondance écrite le 2026-11-02 (ADR 0034, `domain/autonomy/plan_modes.py`)** ; restent les critères de passage mesurés ci-dessous
Écrire la correspondance DEMO_AUTO/LIVE_CONFIRM/LIVE_AUTO ↔ ARMED/AUTONOMOUS selon l'environnement du compte (démo/réel) dans un ADR ; compléter les critères de passage (période en PAPER — retiré par l'ADR 0041 —, période sur démo, jours en ARMED sans arrêt d'urgence — aujourd'hui « non mesuré »).

### I. Mesurer (aucun code)
`python -m trading_os validate --strategy S01|S02 --symbol EURUSDm --from … --to … --spread …` sur de vraies bougies (importer d'abord : `export-history` / `import-candles`) ; `STRATEGY_S02=measure` pendant les killzones de S02 ; laisser tourner S01 (EA-02). **Avant tout mode plus haut** : vérifier l'agent sur démo (README de l'agent) — c'est à l'utilisateur, jamais à Claude.

### J. Projets de référence (plan §14-16, facultatif)
Comparer `joshyattridge/smart-money-concepts` aux détecteurs existants (look-ahead, licence) ; ne rien copier sans attribution et test.

### L. Boutons du cockpit (ADR 0034) — construits le 2026-11-02, à éprouver par Exhorte
« FERMER TOUTES LES POSITIONS » et « DÉMARRER LE SYSTÈME » existent et sont testés avec un agent et un courtier simulés. **À faire par Exhorte** : sur la démo, agent compilé en `CONFIRM` (sa décision), démarrer puis fermer 2-3 positions BUY/SELL sur deux symboles, et une fermeture sous `HALTED` (README de l'agent, point 7). **À trancher** : fermer aussi les positions que l'agent n'a pas placées (autre numéro magique — modifie l'unique `OrderSend`, ADR et accord séparés) ; rétrograder en continu sur les six conditions propres au démarrage (aujourd'hui exigées à la montée à `CONFIRM` et à l'autorisation de l'automatique seulement) ; une politique d'annulation des ordres en attente sous arrêt (aujourd'hui : option explicite de la fermeture globale uniquement).

### M. Plusieurs environnements (ADR 0036) — étapes 1 à 7 faites, 8 à 11 et 13 restantes
Fait : identification par signaux indépendants ; 8 jeux de règles sourcés ; planchers de perte FTMO avec références persistées ; restrictions de news, de pauses et de requêtes (le doute bloque) ; politique effective ; commission du porteur ; spécification d'instrument sans valeur supposée ; carte cockpit sur Compte.
**Restent, dans l'ordre de la mission** : 8 ticks à la milliseconde par `copy_ticks_range` (L2) ; 9 latences et coûts de bout en bout (L1 fait) ; 10 cycle d'exécution (états `PLACED` / `PARTIALLY_FILLED`, `OnTradeTransaction`, `MqlTradeResult` — pages MQL5 non encore consultées) ; 11 résilience (L5) ; 13 démarrage automatique de MT5 et de l'agent (`startup.ini`, profil dédié ; l'agent doit être recompilé pour exposer les sessions : accord séparé) ; vues de marché du cockpit. Les essais d'exécution sur la démo restent **tes gestes** (agent compilé au-dessus de `OBSERVE`, limites écrites, préparation verte).
**Pour avancer** : une source de calendrier restreint FTMO et d'horaires de pause (sans elles, un FTMO Account Standard refuse ses entrées) ; le produit déclaré de chaque compte FTMO.

### P. Cycle de vie des workers MT5 (ADR 0037) — validations 1 et 2 faites, 3 restante
**Condition posée par Exhorte (2026-11-05) : pas d'`armed` ni d'`autonomous` tant que les validations 1 et 2 ne sont pas faites.** Trois validations **distinctes** :
1. **Simulation — faite** : tests d'annulation, de délai dépassé et de fermeture sur la vraie classe de transport (le worker et ses enfants disparaissent, le compteur revient à sa base) ; `connect()` annulé ; pytest 2 920 passés, 15 ignorés ; `ruff`, `mypy`, `gen-types`, `tsc`, `eslint`, `vitest` propres.
2. **Cœur réel — faite le 2026-11-05** : cœur redémarré sur le code de l'ADR 0037 (22 workers orphelins de l'ancien cœur tués avec lui), démo rattachée sans mot de passe, **quatre rattachements successifs : `alive` = 1 à chaque fois, une seule paire de processus**, aucun ordre, mode `OFF`, plafond `OBSERVE`. **Limite** : le chemin d'annulation (le défaut d'origine) n'est éprouvé qu'en simulation ; le compteur dira si une panne naturelle fuit encore. Consigne d'origine : le cœur en marche exécute l'**ancien** code et garde 16 processus orphelins. Redémarrage contrôlé (arrêter l'arbre du cœur, le relancer depuis `04_code\python`, rattacher la démo **sans mot de passe**), puis constater `mt5Workers.alive` = 1 (2 processus Windows) et qu'il tient après plusieurs rattachements ; **aucun ordre, aucun bouton d'exécution, aucun mode relevé**.
3. **Cause des coupures — pas commencée** : seulement après collecte de métriques (`mt5Workers`, incidents, trous de cotes, charge du poste), sans hypothèse retenue d'avance. Les deux séries observées coïncident avec le lancement d'applications lourdes ; rien ne le prouve.
**Laissé ouvert par l'ADR** : le délai du job `supervisor` (30 s) contre `initialize` (60 s). Deux voies : (A) reconnexion dans sa propre tâche, avec son échéance ; (B) délai du job relevé à ~90 s (détection plus lente d'un superviseur lui-même bloqué). À décider après la validation 3.

### Q. Lanceur et déploiement MT5 (ADR 0038, 0039, 0040) — **I1 à I9 faits, I10 fait sauf le redémarrage réel de MetaTrader (2026-11-12)**
**Mise à jour du 2026-11-12** : I4 (build, manifeste, déploiement), I5 (preset, `startup.ini`), I6 (états, démarrage contrôlé), I7 (lecture de 14 conditions), I8 (System Center : API + page `/system`) et I9 (agent 1.14) sont **construits, non commités** ; I10 : terminal enregistré, agent 1.14 compilé et déployé, preset préparé, premier démarrage réel du lanceur réussi (application en marche) — **reste le redémarrage réel de MetaTrader (ton geste : la phrase `FERMER …`)**, puis la lecture de `hello`, `/config` (R1) et WebRequest (R2). Détail : ADR 0039 et 0040 « Avancement », `HANDOFF.md` point 6. Les lignes ci-dessous sont l'état du 2026-11-08, gardées comme historique.
**Mise à jour du 2026-11-22 (poste réinstallé)** : I1 à I10 sont **commités** (`000efec`) ; jonction, jeton de l'agent et presets recréés ; agent connecté sur XAUUSDm, `mt5 verify` sans rouge — **mais l'agent a été attaché à la main : le redémarrage réel de MetaTrader par `mt5 start` (R1, WebRequest) n'a toujours pas été joué** ; porte `AUTOPILOT_PAUSED` ajoutée (le pilote ré-attachait le compte, R16) ; **le lanceur n'écrit pas le jeton de l'agent** (à ajouter à `mt5 prepare`) ; `TradingOS.bat` démarre Docker Desktop (A11 repris dans l'autre sens).
Source : `04_code/context/execution/launcher-mt5-integration-audit.md` (audit, risques R1 à R15, choix A1 à A11), `04_code/docs/architecture/MT5_DEPLOYMENT_AUDIT.md` (audit du 2026-11-07, conflits C1 à C10, risques R16 à R24) et `04_code/context/adr/0038-…`, `0039-…`, `0040-…` (décisions, « Avancement »). **Un ADR avant chaque code.**
- **I1 fait** (`launcher plan|status`, lecture seule), **I2 fait** (`launcher start|stop|adopt`, verrou, sauvegarde avant migration, un seul module qui termine un processus), **I2b fait** (`TradingOS.bat`, modes `Full / Infrastructure / MT5 / Status / Stop / Doctor`, `launcher doctor`), **I3 fait** (`launcher mt5 detect|list|plan|register`, registre `var/launcher/terminals.json`, verrou par terminal) — voir `HANDOFF.md`. **Rien de commité (C10, ta décision).**
- **Essai réel de l'I2 — arrêt fait le 2026-11-08, démarrage restant** : l'application est arrêtée (`adopt cockpit`, `adopt core`, `stop --dry-run --include-database`, `stop --include-database` : cockpit forcé, cœur arrêté poliment, base `docker stop`). **Reste, avec ton accord** : `TradingOS.bat Infrastructure` (premier démarrage réel : base, schéma, cœur qui retombe à `OFF`, cockpit), puis rattacher la démo et constater `mt5Workers.alive` = 1 et qu'aucun processus orphelin ne reste. Vérifie aussi la vraie sauvegarde `pg_dump` + `docker cp` (seulement si une migration est en attente) et `docker compose up` (seulement si le conteneur n'existe pas) : jamais joués.
- **Suite pytest complète à rejouer poste libre** (la dernière complète, avant l'I3 : 3 282 passés, 15 ignorés).
- **Déclarer ton terminal** : `launcher mt5 register --terminal D0E8209F77C8CF37AD8BF550E51FF075 …` (compte, login attendu, graphique, magic, symboles, fournisseur, produit — **tes** déclarations) pour que `EA_READY` soit atteignable (C6, option b).
- **I3 (fait)** : découverte des installations MT5 (registre Windows, dossiers connus, processus) et registre observé/déclaré, association explicite compte ↔ terminal ; aucune sélection automatique s'il y a plusieurs résultats. **I4** script de compilation sur copie + manifeste (SHA-256 du `.ex5` et des sources), gestionnaire de déploiement (copie atomique, sauvegarde, retour arrière, jonction existante respectée). **I5** preset `.set` généré depuis les entrées lues dans le source (jamais de jeton, jamais `InpTradableLogins` / `InpClosableLogins`) et `startup.ini` `[StartUp]` seul ; **essai de `/config:` sur la démo avec ton accord** (risque R1 : pourrait remplacer `common.ini` et faire perdre la liste WebRequest codée). **I6** lancement ou redémarrage contrôlé de MT5 (fermeture de la fenêtre principale, jamais un kill ; refusé si des positions ou ordres en attente), vérification de l'attachement par le `hello`, états distincts. **I7** `READY_NOT_ARMED` en lecture du cœur. **I8** `GET /api/system/center` et page System Center (v1 : commandes affichées, pas de boutons sur les processus). **I9** agent 1.14 (télémétrie en lecture : protocole, graphique, instance, initialisation) — **ADR séparé**, mode compilé `OBSERVE` et unique `OrderSend` inchangés. **I10** validation sur la démo, documentation (guides EA, MT5, multi-terminal, System Center).
- **A10** (réparer l'installation éditable du venv, qui pointe vers `C:\Dev\…`) : à ton accord, indépendant du reste.

### R. Mode unique et spécialisation XAUUSD (ADR 0044, 0045) — **décidés le 2026-11-22, à construire**
Décisions d'Exhorte : « le plafond est et doit toujours être AUTONOMOUS » → **ADR 0044** (un seul mode, `AUTONOMOUS`, plus l'arrêt d'urgence `HALTED` ; `OFF`, `OBSERVE`, `CONFIRM`, `ARMED` et le plafond retirés ; **limites de risque gardées**) ; « nous allons nous spécialiser sur le XAUUSD » → **ADR 0045** (seuils de S01 posés comme ceux du BTC — **faits** —, puis purge des autres actifs du code, des tests, du cockpit et de la documentation courante ; les ADR et journaux restent).
- **Ordre recommandé** : 0044 d'abord (domaine → services → API et types → cockpit → réglages), puis 0045 étape 2 (fixtures et faux terminaux sur XAUUSDm, attentes numériques recalculées) — **sur une branche**, l'application tournant depuis ce dossier.
- **Ampleur mesurée le 2026-11-22** : modes — ~15 fichiers du cœur, ~30 de tests, 11 du cockpit ; actifs — EURUSD dans 14 fichiers de code, 81 de tests, 5 du cockpit (545 occurrences), plus GBPUSD, BTCUSD, GBPJPY, USDJPY.
- **À relire sur un jour ouvré** : les seuils de l'or ont été posés sur une cote de dimanche (spread 0,24 $).

### K. Si Exhorte le demande
- **Fermeture automatique sous arrêt** : aujourd'hui le Guardian et le Position Manager n'agissent pas d'eux-mêmes pendant `HALTED` (ADR 0023, 0025, 0033). Un ADR dédié, côté cœur seulement.
- **N8** : écrire `RISK_N8_MINIMUM_PERCENT`, puis seulement décider s'il faut une montée par palier (taille de palier non donnée) ou un Soft Start (« session » non définie).
- **Cœur qui refuse d'armer un agent sans la capacité `dead_man`** (état, « Questions ouvertes »).

## 3. Questions ouvertes pour l'utilisateur

1. **M5 ou M1** pour la détection (le plan écrit M5 ; les notes admettent 5/3/2/1 minutes) ?
2. **N8** : quelle plus petite unité de risque (multiple de 0,1 ; 0 = bloquer), et l'activer ?
3. Un arrêt `HALTED` doit-il **déclencher une fermeture automatique** (aujourd'hui non) ?
4. Les **valeurs posées** (plan de sortie, Guardian, seuils de passage, tolérance des Equal Highs/Lows à 3 pips, expiration des ordres en attente à 60 min) sont-elles bonnes ?
5. Le cœur doit-il refuser d'armer un agent sans `dead_man` ?
6. **Perte maximale glissante du 1-Step** : son montant est-il bien un pourcentage du capital **initial** (lecture retenue) ?
7. **Fuseau du jour FTMO** : `Europe/Prague` (00:00 CE(S)T), ou l'horloge du serveur FTMO (la page technique dit GMT+2 avec heure d'été) ? À constater sur un terminal FTMO.
8. Les **prudences posées** : aucune entrée à moins de 30 min d'une pause restreinte ; entrées stoppées à 90 % des 2 000 requêtes du jour ?
9. Les **5 $/lot** encore écrits dans les règles de la démo : les réécrire (geste dans Settings) ?

10. **Délai du job `supervisor`** (30 s) contre `initialize` (60 s) : voie (A) ou (B) de l'ADR 0037 ? (après la validation 3)
11. **Produit Exness** : faut-il un second signal que le suffixe `m` pour confirmer Exness Standard (aujourd'hui son seul indice ; le « confirmé » de l'API vient du contrat FTMO déclaré) ?
12. **C10** : commiter en local I1, I2, I2b et I3 (sans attribution, sans push) ? Le vault, lui, n'est jamais poussé.
13. **Premier démarrage réel du lanceur** (`TradingOS.bat Infrastructure`) : maintenant, avec moi ou seul ? A10 (réparer le venv éditable cassé) : oui ou non ?
14. **Rendre le compte non exécutable sans produit déclaré** (au-delà de la seule préparation `EA_READY`, C6) : décision et ADR séparés.
15. **`mt5Workers` 16 → 24 lancés en une nuit et MetaTrader redémarré** (observés le 2026-11-08, non analysés) : les analyser dans la validation 3 de l'ADR 0037 ?

## 4. Actions de l'utilisateur (non faisables par Claude)

Relire le travail (**commité et poussé** dans `04_code` le 2026-11-04, `0c38365` ; le vault est commité en local, non poussé) ; le cœur a été **redémarré sur le code de l'ADR 0037** (validation 2 faite le 2026-11-05 ; migration 0006 appliquée) ; **sauvegarder la base avant de relancer le cœur** (migration 0005) ; **élargir les fenêtres de la démo à 07:00–11:00** dans Settings si S02 doit trader jusqu'à 11:00 ; saisir les limites dans Settings et cocher « Ces limites sont les miennes » ;
relire l'agent 1.13, lancer `TradingOsRequestCheck` sur la démo, puis (seulement s'il le décide) compiler l'agent lui-même avec un mode plus haut et vérifier les points du README de l'agent ; tester une fois la connexion avec mot de passe ; relire/fusionner la PR n°2 ; **accorder le premier démarrage réel du lanceur** (l'arrêt réel est fait le 2026-11-08), **C10** (commit local) et **A10** (lanceur, ADR 0038) ; **déclarer ton terminal** (`launcher mt5 register`, I3) ; rattacher la démo après tout redémarrage du cœur.

**Mise à jour du 2026-11-22** : le code est **commité en local** (`000efec`, `cd36007`) — C10 est donc fait ; **reste le push** (`git push origin main`, connexion GitHub à faire sur ce poste neuf) ; regarder l'état lundi avant 08:00 (Paris) : le pilote doit être remonté en `AUTONOMOUS` une fois S01 sur XAUUSDm ; faire un `pg_dump` régulier ; le vault n'est jamais poussé sans demande (dépôt public).
