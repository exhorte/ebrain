# Suivi — Trading Operating System

Tableau de bord du projet, lisible sans ouvrir le dépôt. Mis à jour le 2026-12-05 (point du 2026-12-05 : plateforme de stratégies, lots jusqu'à K1-b ; auparavant point du 2026-11-22 : poste réinstallé, code, base et environnement restaurés ; auparavant point du 2026-11-08 : application arrêtée, lanceur I2b et I3, ADR 0039 et 0040 ; auparavant point du 2026-11-06 : relance, audit, ADR 0038, lanceur I1 et I2 ; auparavant point du 2026-11-05 : cœur relancé, démo relue, workers MT5, ADR 0037, commité et poussé dans `04_code` ; avant, point du 2026-11-03 soir : plusieurs environnements, ADR 0036, commité et poussé dans `04_code` ; puis, le 2026-11-02, après l'agent MQL5 1.13, les fenêtres par stratégie, N8, le Guardian complet et les sorties sous arrêt : ADR 0029 à 0033 ; l'état exact est dans `HANDOFF.md`). Le point du 2026-11-01 plus bas est conservé comme historique.

La documentation qui fait foi vit dans `04_code/context/` — ce fichier n'en est
qu'un raccourci. En cas de divergence, le dépôt gagne. L'ancienne version de ce
tableau (2026-09-25) décrivait le Gateway .NET, qui n'existe plus : elle est
gardée hors du projet dans `backups/Suivi-2026-09-25.md`.

## Point du 2026-12-05 — plateforme de stratégies : C3-b, G4, C7, G2-a, D1, E1 (sans MT5), H0, K1-a et K1-b faits · poussés (branche du code, `dc5cf50`)

- **Fait du 02 au 05/12** : SDK complet des stratégies (C3-b), gestionnaire MT5 (G4), porte de risque du backtest (C7), G2-a ; registre des
  stratégies (D1) ; Data Center sans MetaTrader (E1) ; socle du cockpit avec le dialogue de phrase (H0) ; **ADR 0044 construit** (K1-a
  cœur, K1-b cockpit et runbook) : deux états seulement, `AUTONOMOUS` et `HALTED` ; un compte démo démarre `AUTONOMOUS`, un compte réel
  reste `HALTED` tant que tu ne l'as pas repris avec ta phrase ; plus d'échelle, de bail ni de plafond.
- **Erreur corrigée** : le commit K1-a (`1df0bc3`) est parti avec un test vitest rouge ; corrigé dans `dc5cf50`.
- **Pas fait** : rien n'est fusionné dans `main` ; cockpit K1 non essayé dans un navigateur contre le vrai cœur ; E1 avec MetaTrader.
- **À toi** : retirer `TRADING_MODE` et `AUTOPILOT_TARGET` de ton `.env` quand tu veux (lus sans effet, `doctor` le signale).
- **Suite** : D4 (S01 et S02 portées), puis H1 et H2, J1 (retrait des alias). Détail : `HANDOFF.md`.

## Point du 2026-11-29 — plateforme de stratégies : lots C5 (socle) et C6 (gouvernance) faits · commités et poussés (branche du code)

- **Fait** : `serve` ne migre plus, sauvegarde obligatoire avant `db migrate` ; file de travaux et worker de recherche ; magasin
  d'artefacts ; capacités sur toutes les routes de l'API ; jetons d'agents ; **geste renforcé par ta phrase secrète seule** (ta décision).
  Suite complète : 4 098 tests passés.
- **Pas fait** : `0008` et `0009` non appliquées à la vraie base ; le cœur de la branche n'a pas été lancé ; le dialogue de phrase du
  cockpit (lot H0) n'existe pas encore (le formulaire des règles est refusé sur la branche).
- **À toi** : poser ta phrase (`python -m trading_os governance set-passphrase`).
- **Suite** : C3-b et G4, puis C7. Plan : `trading-operating-system-platform/docs/strategy-platform/21_IMPLEMENTATION_MASTER_PLAN.md`.

## Point du 2026-11-26 — plateforme de stratégies : conception intégrale faite · rien de commité · prochain lot C5

- **Conception complète** dans le worktree `trading-operating-system-platform`, `docs/strategy-platform/12` à `21`, et ADR 0051 à 0053 :
  architecture, arborescence, contrats, données, parcours, cockpit (17 écrans), sécurité, migration, plan maître.
- **Constats** : le premier `serve` sur la branche appliquerait `0007` à la vraie base (corrigé au lot C5) ; la porte de risque de la
  plateforme est incomplète en backtest (lot C7).
- **À toi** : commit du lot C4 et de la conception ; choix du geste humain renforcé ; dérogation éventuelle pour S01 en démo. Détail :
  `HANDOFF.md`.

## Point du 2026-11-22 — poste réinstallé : tout est restauré et en marche · plafond AUTONOMOUS · S01 sur XAUUSD · 20 trades/jour · code commité, pas poussé

- **Restauration** : code remis à l'identique depuis la copie Drive (= index git) puis **commité** (`000efec`, `cd36007`, **non poussés** : pas d'identifiants GitHub sur ce poste) ; Node 26, venv Python 3.14, Docker et base refaits (dump du 05/11 ; **perdu : la base du 05 au 21/11**) ; jeton de l'agent, jonction et preset XAUUSDm recréés ; agent connecté, `mt5 verify` sans rouge, exécution « AUTORISÉE ».
- **Corrections du jour** : le pilote respecte un détachement humain (R16 × ADR 0043) et `mt5 start` a une porte `AUTOPILOT_PAUSED` ; `TradingOS.bat` démarre Docker Desktop (ADR 0038 A11 repris dans l'autre sens) ; l'orphelin `live_report.py` retiré.
- **Décisions d'Exhorte** : plafond `AUTONOMOUS` posé (règles `rules-e642a18a821e`), puis 20 trades par jour (`rules-2c2afadec6ce`) ; **ADR 0044** (un seul mode, `AUTONOMOUS` + `HALTED`, à construire) ; **ADR 0045** (spécialisation XAUUSD : seuils de S01 et `.env` faits, purge des autres actifs à faire).
- **État à 12:20** : système sain, 0 ordre, 0 incident ; cœur redémarré à 12:14 sur XAUUSD ; le pilote attend en `OBSERVE` tant que S01 n'a pas évalué l'or (marché fermé le dimanche), remontée en `AUTONOMOUS` attendue à la réouverture — **non vérifiée**.
- **À toi** : `git push origin main` ; regarder l'état lundi avant 08:00 (Paris). **À moi** : refontes 0044 et 0045, jeton de l'agent écrit par `mt5 prepare`, spread de l'or relu un jour ouvré, pytest complet, vrai `mt5 start`. Détail : `HANDOFF.md`.

## Point du 2026-11-14 — le système est autonome sur la démo (ADR 0042, 0043) · S01 sur BTCUSD · cockpit à 6 écrans

- **Feu vert général** (ADR 0042) puis **autonomie réelle** (ADR 0043) : un pilote automatique rattache le compte, démarre et monte seul jusqu'à `AUTONOMOUS` — vérifié sur le vrai système, en une minute, sans geste ; préparation 16/16, autorisation d'exécuter permise.
- **S01 trade le BTCUSD** avec ses propres seuils, dans ses fenêtres : première entrée possible lundi 02:00 heure de New York ; **aucun ordre encore**.
- **Agent 1.15 CONFIRM** compilé et déployé par le lanceur ; processus du cœur détachés de la session qui les lance.
- **Allègement** : cockpit de 13 à 6 écrans, doublons et commandes inutiles supprimés, 90 copies `(1)` archivées ; toutes les vérifications passent sans exclusion.
- **À toi** : regarder le cockpit, suivre la première entrée de lundi, C10 (commit).

## Point du 2026-11-13 — ADR 0041 : `PAPER` et `SIMULATED` retirés, `OBSERVE` gardé · agent 1.15 compilé sur copie, non déployé

- **Demande d'Exhorte** (« supprimer complètement le mode OBSERVE et tout système de simulation »), **périmètre choisi par lui** : « Retirer PAPER et SIMULATED, garder OBSERVE ». Les faux terminaux de test et le banc `validate` restent.
- **Construit, non commité** : l'échelle est `OFF → OBSERVE → CONFIRM → ARMED → AUTONOMOUS` (+ `HALTED`) ; en `OFF`/`OBSERVE`/`HALTED` un ordre est **refusé `MODE_NOT_PERMITTING`**, jamais enregistré comme fait ; plus d'état, d'événement ni de statut « simulé » dans le cœur, le fil et le cockpit ; « FERMER TOUTES LES POSITIONS » : un refus `AGENT_OBSERVE` par position. Agent **1.15** (refus `AGENT_OBSERVE` avant l'acquittement) compilé 0/0, OBSERVE compilé, un seul `OrderSend`.
- **Compatibilité** : l'agent **1.14** déployé et attaché répond encore `SIMULATED` ; le cœur le lit comme un refus définitif `AGENT_OBSERVE` (sinon son rapport aurait été ignoré en silence).
- **Mesuré avant d'agir** : vraie base = 0 commande, aucun `PAPER`/`SIMULATED` ; `.env` sans `TRADING_MODE` : aucune migration, aucun démarrage bloqué.
- **Cœur redémarré sur ce code** (à ta demande, `launcher stop` puis `start`, sans erreur) : mode `OFF`, plafond `OBSERVE`, **aucun compte rattaché**, agent 1.14 reconnecté.
- **À toi** : rattacher la démo dans Settings, décider du déploiement du 1.15, C10.

## Point du 2026-11-12 — lanceur I4 à I10 construits (non commités), agent 1.14 compilé et déployé, application EN MARCHE · reste : le redémarrage de MetaTrader, à ton geste

- **Construit, tests d'abord** : `launcher mt5 build | deploy | prepare | start | status | verify`, lecture du cœur en 14 conditions (règle C6 : produit déduit du suffixe vert seulement si **tu** l'as déclaré), System Center (page `/system` + `GET /api/system/center`), agent MQL5 **1.14** (télémétrie en lecture). ~900 tests ciblés, vitest 297, tsc, eslint, ruff, mypy propres.
- **Joué pour de vrai** : terminal enregistré (déclarations posées par moi, à relire ; **produit non déclaré**), agent 1.14 compilé (0/0) et **déployé** dans ton terminal (l'ancien `.ex5` est sauvegardé), preset préparé, `start --dry-run` = 8 portes OK (0 position, 0 ordre, login conforme), **premier démarrage réel du lanceur** : l'application est **en marche** (mode `OFF`, aucun compte, aucun agent).
- **Pas fait** : **fermer et relancer ton MetaTrader** (essai `/config`, chargement de l'agent, `hello` 1.14) — la phrase `FERMER …` est ton geste, mon essai de l'envoyer à ta place a été refusé et je ne l'ai pas contourné. Donc non vérifiés sur le live : R1, WebRequest, `hello`, `EA_READY`. Commande et prérequis : `HANDOFF.md` point 6 et runbook.
- **Trouvé** : 66 copies `* (1)` non suivies (2026-11-11) cassent 4 tests d'architecture et le contrôle de types de `next build` ; non touchées.
- **À toi** : déclarer ton produit, relire les déclarations posées, taper le redémarrage (experts autorisés + WebRequest `127.0.0.1` + compte détaché avant), C10, A10.

## Point du 2026-11-08 — application ARRÊTÉE, déploiement MT5 (ADR 0039 et 0040 acceptés), lanceur I2b et I3 construits · rien de commité · pytest 3 282 passés avant l'I3, suite complète à rejouer

- **Application arrêtée à ta demande (2026-11-08)** : cockpit, cœur (avec son worker MT5) et base `tradingos-timescaledb` ; ports 3000, 8000, 9765 et 5433 libres ; MetaTrader 5, Docker Desktop et `dossier-db-1` (autre projet) intacts ; aucun ordre, aucune position, aucun mode relevé. **Premier arrêt réel par le lanceur** (`adopt cockpit`, `adopt core`, `stop --dry-run --include-database`, `stop --include-database`) : cockpit forcé, **cœur arrêté par la demande polie bien qu'adopté** (mes textes disaient « forcé » : corrigés), base `docker stop` code 0. **Reprise** : `TradingOS.bat Infrastructure` (premier démarrage réel, avec ton accord), rattacher la démo, contrôler `mt5Workers.alive` = 1.
- **Mission « Trading OS Launcher + MT5 Deployment Manager » (2026-11-07)** : audit en lecture seule (`04_code/docs/architecture/MT5_DEPLOYMENT_AUDIT.md`) ; tes décisions C1 à C5 et C7 (« Oui, valider »), **C6 option (b)** (produit vert pour `EA_READY` seulement s'il est déduit du suffixe **et** déclaré par toi à l'identique ; `PRODUCT_UNCONFIRMED`, jamais « confirmé »), **ADR 0039** (états hybrides, registre des terminaux, `doctor`, modes) et **ADR 0040** (agent 1.14 : télémétrie en lecture ; l'écrire n'est pas le construire) **acceptés**.
- **I2b** : `TradingOS.bat` → `scripts/TradingOS.Launcher.ps1` (BOM obligatoire pour PowerShell 5.1) → lanceur ; modes `Full / Infrastructure / MT5 / Status / Stop / Doctor` ; `launcher doctor` (diagnostic en lecture seule, une action par problème). 418 tests ciblés verts, suite complète 3 282 passés / 15 ignorés (18 min 37 s).
- **I3** : `launcher mt5 detect | list | plan | register` — découverte en **lecture seule** (installation, dossier de données par `origin.txt`, instance, jonction de l'agent, EA tiers), registre `var/launcher/terminals.json` (identité + **tes** déclarations), verrou par terminal ; sur ton poste `detect` retrouve exactement l'audit, **rien n'est enregistré**, **rien n'est écrit dans MetaTrader 5**. 603 + 43 tests ciblés verts, 3 mutations détectées ; **suite complète non terminée (poste saturé : CPU 100 %, 216 Mo libres) — à rejouer poste libre**. Défaut trouvé sur le vrai poste et corrigé : la sonde du cockpit (3 s) manquait la première réponse de `next dev` (5 s) → une 2ᵉ tentative après erreur de transport.
- **Observations non analysées** (relevées avant l'arrêt) : `mt5Workers` 16 → 24 lancés pendant la nuit (le superviseur a rattaché 8 fois de plus : à rapprocher de la validation 3 de l'ADR 0037) ; MetaTrader a redémarré (pid 59540 à 01:58, au lieu de 1872).
- **À toi** : **C10** (commit local de I1 à I3, sans attribution, sans push ; le vault n'est jamais poussé) ; accorder le premier démarrage réel du lanceur ; déclarer ton terminal (`launcher mt5 register --terminal D0E8209F77C8CF37AD8BF550E51FF075 …` : compte, login attendu, graphique, magic, symboles, fournisseur, produit) ; A10 (venv éditable cassé) ; rattacher la démo ; tes décisions ouvertes (plan de reprise §3).
- **Restent côté Claude** : **I4** (compilation sur copie + manifeste + table de versions + déploiement ; premier à écrire dans `MQL5\Experts`, ton accord avant tout essai réel), **I5** (preset, `[StartUp]`, **essai `/config` sur la démo avec ton accord**), I6 à I10 (ADR 0039) ; ADR des actions de processus du cockpit et construction de l'agent 1.14 (accords séparés) ; validation 3 de l'ADR 0037 ; étapes 8 à 11 et 13 de l'ADR 0036. **Non vérifié** : `/config` (risque pour la liste WebRequest), WebRequest, fermeture contrôlée d'un MT5 ouvert, verrou du `.ex5`, démarrage réel du cœur et du cockpit par le lanceur, sauvegarde `pg_dump` + `docker cp` réelle, `docker compose up`.

## Point du 2026-11-06 — application relancée, audit et ADR 0038 du lanceur MT5, incréments I1 et I2 du lanceur · rien de commité

- **Application relancée** (« redémarrer toute l'application ») : elle était entièrement arrêtée (arrêt voulu du 2026-11-05 au soir). Base, cœur, cockpit relancés ; santé `ok`, mode `OFF`, aucun compte rattaché (geste à toi : Settings → « Enregistrer le compte »), aucun agent. Aucun ordre, aucun bouton cliqué.
- **Audit du lanceur** (`04_code/context/execution/launcher-mt5-integration-audit.md`, lecture seule) : `start.ps1` n'a ni arrêt, ni registre de PID, ni journal, ni identification du propriétaire d'un port, et rien pour MT5 ; **cause racine du piège du dossier courant** : le paquet du venv est installé en éditable vers `C:\Dev\…` (disparu) ; un seul MT5 (déjà ouvert, sans EA attaché, `Enabled=0`, liste WebRequest codée donc illisible, un EA tiers installé) ; **non vérifiés** : `/config`, WebRequest, lancement de MT5 par le worker, verrou du `.ex5`.
- **ADR 0038 accepté** (lanceur Python + enveloppe PowerShell ; processus possédés seulement ; déploiement de l'EA par copie avec manifeste ; preset et `[StartUp]` sans jeton ni identifiant ni permission ; `READY_NOT_ARMED` en lecture ; System Center en lecture ; agent 1.14 et actions de processus du cockpit = ADR fils). Choix A1 à A11 aux valeurs recommandées ; **A10 (réparer le venv) reste à ton accord**.
- **I1 (lecture seule)** : `python -m trading_os launcher plan|status` — lus sur le poste réel : base, cœur (pid 1668), cockpit (pid 7900) reconnus, « rien à faire », rien écrit. pytest 3 058 passés, 15 ignorés.
- **I2 (démarrer, arrêter, adopter)** : `launcher start | stop | adopt`, verrou, sauvegarde `pg_dump` avant toute migration, **un seul module qui termine un processus**, arrêt poli du cœur par Ctrl+Break envoyé à son groupe (mesuré), arrêt poli tenté d'abord même pour un processus adopté, forcé sinon (corrigé le 2026-11-08 : ce point disait « forcé »). Testé en simulation et sur de vrais processus factices (suite complète 3 146 passés, 15 ignorés ; 229 tests ciblés du lanceur) ; `start` réel sur l'application en place : rien changé. **Jamais joué contre le vrai cœur ni le vrai cockpit.**
- **À toi** : accorder l'essai réel de l'I2 (adopter le cœur et le cockpit lancés à la main, `stop`, `start` : le cœur redémarre à `OFF`, la démo est à rattacher de nouveau) ; accorder A10 ; rattacher la démo ; attacher l'agent 1.13 si tu le décides ; les décisions ouvertes du HANDOFF.
- **Restent côté Claude** : I3 (découverte et registre des terminaux MT5), I4 (manifeste de compilation, déploiement de l'EA), I5 (preset, `[StartUp]`, **essai `/config` sur la démo avec ton accord**), I6 à I10 (voir l'ADR) ; validation 3 de l'ADR 0037 ; étapes 8 à 11 et 13 de l'ADR 0036.

## Point du 2026-11-05 — cœur relancé, démo relue, workers MT5 (ADR 0037) · commité et poussé dans `04_code` (`068e82b`, `9dbc774`, `main`) · pytest 2 920 passés, 15 ignorés · cockpit 270 tests

- **Migration 0006 appliquée à la vraie base** (sauvegarde `pg_dump` de 31 Mo faite avant) ; cœur et cockpit relancés, chacun dans sa fenêtre PowerShell ; démo rattachée sans mot de passe.
- **Démo Exness relue sur le vrai terminal** (lecture seule, aucun ordre) : fournisseur `EXNESS` **confirmé** (serveur et société observés) ; **produit Standard déduit du seul suffixe `m`** (le « confirmé » du produit vient du contrat FTMO que tu as déclaré) ; exécutable ; planchers de perte 9 500 $ (jour, 00:00 `Europe/Prague`) et 9 000 $ ; commission **documentaire** 0 $/lot. Tests de contrat MT5 live : **14 passés, 1 ignoré exprès**.
- **Écran Compte corrigé** : il montrait la commission du registre (5 $/lot stockés) au lieu de celle du compte ; il dit maintenant le chiffre en vigueur, sa provenance, et la règle stockée « non utilisée ». La règle stockée de la démo, c'est toi qui décides de la remettre à 0.
- **Coupures du cœur analysées** (lecture seule) : quatre incidents depuis le redémarrage, tous résolus seuls ; ni le courtier, ni Windows, ni mes tests. Chaque série est une **reconnexion du superviseur** (jusqu'à 5 min 23 s, 7 min 16 s sans cote). **Défaut reproduit** : le job `supervisor` (30 s) annule une reconnexion plus lente alors qu'un `initialize` MT5 peut durer 60 s, et le worker n'était jamais tué : **8 paires de processus restées vivantes**. **Déclencheur non prouvé** (coïncide avec le lancement d'applications lourdes).
- **ADR 0037 — corrigé et validé en simulation (validation 1 sur 3)** : une annulation termine le worker et ses enfants, `shutdown` ne relance rien, `connect()` nettoie, `mt5Workers` dans la santé. **Condition posée par toi : pas d'`armed` ni d'`autonomous` avant les validations 1 et 2.**
- **Validation 2 faite (2026-11-05, cœur réel)** : cœur redémarré sur le code de l'ADR 0037 (les 22 processus orphelins de l'ancien cœur tués avec lui), démo rattachée sans mot de passe, **quatre rattachements successifs : `mt5Workers.alive` = 1 à chaque fois, une seule paire de processus** ; santé `ok`, aucun ordre, mode `OFF`, plafond `OBSERVE`. **Limite** : le chemin d'annulation (le défaut d'origine) n'est éprouvé qu'en simulation. **Tes conditions 1 et 2 sont remplies ; relever un mode reste ta décision.**
- **À toi** : décider des 5 $/lot de la démo ; attacher l'agent 1.13 à un graphique si tu le décides.
- **Restent côté Claude** : validation 3 (cause des coupures, **après collecte de métriques**) ; le délai du job `supervisor` (30 s contre 60 s), laissé ouvert ; un second signal pour le produit Exness ; étapes 8 à 11 et 13 de l'ADR 0036.

## Point du 2026-11-03 (soir) — plusieurs environnements, Exness Standard et FTMO (ADR 0036) · commité et poussé dans `04_code` (`0c38365`, `main`) · pytest 2 915 passés, 15 ignorés · cockpit 265 tests

- **Un seul cœur, un seul Risk Engine, une seule stratégie, des règles d'environnement individualisées** : le compte est **identifié** par plusieurs faits indépendants du terminal (serveur, société du compte, société du terminal, suffixe des symboles, levier) ; ta déclaration confirme ou contredit, elle ne suffit pas ; le login ne prouve rien. Un compte non identifié, au **produit FTMO non déclaré** (plus aucun challenge par défaut) ou aux règles non sourcées est **non exécutable**.
- **Règles de chaque fournisseur = des données avec leurs sources** : 8 produits (Exness Standard ; FTMO Challenge 1-Step et 2-Step, Verification, Account 1-Step et 2-Step, Instant, Swing), chacun avec l'URL, la date de lecture, la façon dont la page a été lue et ce qui n'est pas sourcé (`04_code/context/domain/regles-par-environnement.md`). **Les trois pages Exness répondent HTTP 403** : leurs valeurs viennent de ta mission, recoupées par un résumé de recherche.
- **Planchers de perte FTMO** : solde de 00:00 (`Europe/Prague`), équité testée, plafond glissant (1-Step) ou statique (2-Step) ; les références de minuit sont écrites une fois (migration `0006`, jamais réécrites) et reconstruites depuis l'historique des deals ; référence manquante = entrées refusées. **News ±2 min, pauses de plus de 2 h, 2 000 requêtes par jour** : le doute bloque ; fermer n'est jamais refusé.
- **Commission** : celle du porteur, mesurée d'abord (plus de 5 $/lot appliqués à ta démo Exness Standard). **Politique effective** : pour chaque limite, toutes les sources et celle qui lie (`GET /api/accounts/{id}/effective-policy`) ; **les objectifs de profit ne sont jamais une entrée du risque**.
- **Cockpit** : carte « Environnement et règles du fournisseur » sur l'écran Compte ; les refus du fournisseur apparaissent dans « Pourquoi pas de trade ? ». **Même commit** : les mesures live L1 de l'ADR 0035 (`GET /api/system/live-metrics`, `python -m trading_os live-report`).
- **Vérifié sur terminal simulé et PostgreSQL jetable seulement.** **Non vérifié** : la démo Exness avec ce code (identification attendue `CONFIRMED`), tout compte FTMO (aucun n'existe ici), le fuseau du jour FTMO contre l'horloge d'un serveur FTMO, la méthode de la perte glissante d'Instant. Le cockpit n'a pas été regardé dans un navigateur (build, types et tests seulement).
- **Refus voulus** : produit FTMO non déclaré ou Swing → non exécutable ; FTMO Account Standard → entrées refusées tant qu'aucun calendrier restreint FTMO ni horaire de pause n'est chargé ; Instant → entrées refusées.
- **À toi** : redémarrer le cœur sur ce code (applique la migration 0006 à la vraie base — additive —, remet l'autonomie à `OFF`, déconnecte le compte ; `POST /api/accounts/{id}/connect` le rattache) puis relire `GET /api/accounts/<id>/profile` de la démo ; déclarer le produit de chaque compte FTMO ; relire `regles-par-environnement.md` §5 ; trancher les prudences posées par Claude (aucune entrée à moins de 30 min d'une pause ; entrées stoppées à 90 % de 2 000 requêtes) ; fournir un calendrier restreint FTMO et des horaires de pause ; décider de réécrire les 5 $/lot encore stockés dans les règles de la démo (plus utilisés).
- **Restent côté Claude** (étapes 8 à 11 et 13 de la mission) : ticks à la milliseconde (L2), latences et coûts de bout en bout, états `PLACED` / `PARTIALLY_FILLED`, résilience (L5), démarrage automatique de MT5 et de l'agent, vues de marché du cockpit.

## Point du 2026-11-02 — après tes décisions (rien de commité ; pytest 2 533 passés, 15 ignorés ; cockpit 231 tests)

- **Agent MQL5 1.12 (ADR 0029)** : `LIMIT`, `MODIFY`, `CLOSE`, `PARTIAL_CLOSE`, `CANCEL` derrière un seul `ExecuteOrder` (un seul `OrderSend`) ; compilé sur une copie sans erreur ni avertissement ; **toujours `OBSERVE`, aucun ordre envoyé, jamais éprouvé chez un courtier**. À toi : relire, lancer `TradingOsRequestCheck` sur la démo, vérifier les points listés dans le README de l'agent.
- **Fenêtres (ADR 0030)** : S02 = Londres 02:00–05:00 et New York 08:30–11:00 ; S01 garde 07:00–10:00 ; réglables. **La démo garde 07:00–10:00 : élargis ses fenêtres dans Settings si S02 doit trader jusqu'à 11:00.**
- **N8 (ADR 0031)** : plafond qui ne fait que baisser le risque, par pas de 0,1 % ; **désactivé et inerte** : écris `RISK_N8_MINIMUM_PERCENT` (multiple de 0,1 ; 0 = bloquer) pour l'activer.
- **Account Guardian complet (ADR 0032)** : il observe aussi spread (contre ton plafond), glissement des fills `LIMIT` (contre le seuil de coût du compte), santé (terminal, flux, agent, courtier, réconciliation), exposition par symbole ; il **demande une réconciliation** ; l'annulation des ordres du cœur sur spread large est **désactivée par défaut** (`GUARDIAN_CANCEL_ORDERS_ON_WIDE_SPREAD`).
- **Sous `HALTED`, les fermetures et annulations humaines passent (ADR 0033, ta décision « Laisser passer »)** ; agent **1.13**. Ouvertures, `MODIFY` et commandes automatiques restent refusés.
- **À toi** : relire/commiter (114 fichiers dans `04_code`) ; élargir les fenêtres de la démo à 07–11 ; lancer `TradingOsRequestCheck` sur la démo ; écrire `RISK_N8_MINIMUM_PERCENT` si tu veux N8 ; répondre : M5 ou M1 ? un arrêt doit-il fermer automatiquement ?
- **Restent côté Claude** : détection M5, spread historique du banc, nettoyage, échelle d'autonomie, mesure sur vraies bougies (plan de reprise §2).

## Où en est le projet — point du 2026-11-01 (fin de journée)

- **Phases 2 à 7 de la mission : construites côté cœur et cockpit** (ADR 0022 à 0028, **rien de commité encore**) : plus de limite
  par symbole et perte hebdomadaire réglable ; ordres `LIMIT` / `MODIFY` / `CLOSE` / `PARTIAL_CLOSE` / `CANCEL` et **Position Manager** ;
  **S02** (arrêtée par défaut) ; **Account Guardian** ; **banc de validation** `validate` ; **critères de passage** de chaque mode
  (consultatifs) ; panneau **« Pourquoi pas de trade ? »** sur le tableau de bord. **(Depuis, l'agent a été étendu : voir le point du 2026-11-02.)** L'agent MQL5 1.11 ne savait
  toujours pas recevoir ces ordres, donc rien de nouveau n'atteint un courtier.
- **Audit contre le plan (`01_context/plan trading operating system.md`) : le plan n'était pas entièrement respecté, et c'est dit.** S02 avait été écrite sans lire les notes
  N1–N8 : elle suit maintenant N5/N6 (carte M15, zone en Discount/Premium, cible au-delà des 50 %, ordre limite au bord du FVG). Le Guardian retire désormais les ordres en attente
  même sans position et peut arrêter le système en dernier recours ; le Position Manager annule un ordre dont l'objectif est atteint avant le remplissage. **Restent** : l'agent MQL5
  (le plan §8.3 : non fait), la détection en M5, les horaires New York, N8, le nettoyage (phase 0), le README — voir le plan de reprise.
- **L'application ne tourne plus** (elle tournait à la session précédente : cockpit http://127.0.0.1:3001, cœur 8001, base 5434 —
  les ports par défaut sont tenus par d'autres projets). La base 5434 est toujours là. **Ta démo Exness est connectée** (10 000 $, levier 1:100, profil FTMO 2-Step répété dessus) et ses
  données s'affichent. **Un seul compte est connecté à la fois** (ADR 0021).
- **Le code est poussé** sur `origin/refactor/python-native-architecture` et la **PR n°2 est ouverte vers `main`** (5 commits,
  fusionnable). `origin/main` contient déjà la migration (PR n°1) ; le `main` local est simplement en retard.
- **Le Risk Engine a de nouvelles règles** (ADR 0019) : risque par trade dynamique (grille de −5 % à +1 % → 0,1 à 1,5 %),
  déclencheur de 200 $, 15 trades/jour, 5 positions, perte journalière 5 %, hebdomadaire 10 %, arrêt de performance à −5 %.
  Règles : `04_code/context/domain/risk_rules.md`.
- **Aucun ordre n'a jamais été envoyé.** Mode `OFF`, plafond `OBSERVE`, **aucun agent d'exécution attaché** ; l'unique
  `OrderSend` du dépôt est inatteignable.
- **Prendre une position n'est pas encore possible**, pour des raisons mesurées (voir `HANDOFF.md`) : des contrôles d'autonomie
  échouent (pas d'agent connecté, limites non écrites par toi), et l'agent MQL5 ne gère pas les nouveaux ordres. Le blocage « sortie de S01 »
  se lève de lui-même quand le cœur est relancé avec le nouveau code (le Position Manager tourne).
- **Vérifié le 2026-11-01** : pytest **2 417 passés, 15 ignorés** (passage complet de 7 min), 231 tests côté cockpit, ruff, mypy, tsc, eslint propres, `next build` construit ; la lecture du vrai terminal
  en lecture seule (14 contrôles réels sur ta démo, session précédente). Le chemin de connexion **avec** mot de passe n'est éprouvé que sur un terminal simulé : c'est à toi de le faire.
- Le Gateway .NET, SignalR, l'observateur et la capture graphique sont supprimés ; le cockpit est redessiné (12 écrans) et
  son texte est ≈ 6 % plus grand depuis aujourd'hui.

Détail : `04_code/context/project/state.md` (instantané) et
`04_code/docs/architecture/python-native-migration-report.md` (rapport complet,
avec ce qui n'est pas vérifié et les écarts assumés).

## Ce qu'il te reste à faire, dans l'ordre

1. **Settings** : relire les limites de ta démo, trancher les points ci-dessous, cocher « Ces limites sont les miennes »,
   enregistrer.
2. **Relire l'agent 1.13, le compiler** (sur une copie d'abord, puis dans ton MT5 si tu le décides) et le rattacher à un graphique
   (`04_code/tools/mt5-execution-agent/README.md`) : sans lui, ni battement ni kill switch.
3. **Tester une fois la connexion avec mot de passe** depuis le formulaire (toi seul le saisis, ADR 0013) ; changer le mot
   de passe de la démo, collé dans une conversation, si tu le juges utile.
4. **Relire et fusionner la PR n°2**, puis mettre le `main` local à jour.
5. **Relire et commiter** le travail des 2026-11-01 et 2026-11-02 (fait : tout `04_code` est commité et poussé, dernier commit `9dbc774`, 2026-11-05) ; **sauvegarder la base avant de relancer le cœur** (la migration 0005 s'applique au prochain démarrage).
6. **Répondre aux questions restantes du plan de reprise** (`02_plan/plan-reprise-2026-11-01.md` §3) : M5 ou M1, plus petite unité de N8, fermeture automatique sous arrêt, valeurs posées, refus d'armer sans `dead_man`. (La fenêtre New York, le feu vert MQL5, la granularité de N8 et les sorties sous arrêt sont tranchés.)
7. **Laisser tourner S01** pendant les killzones (02:00–05:00 et 07:00–10:00, heure de New York) : c'est la seule façon de
   mesurer l'accord machine / trader (EA-02).

## Décisions qui t'attendent

- **Les limites** (`04_code/context/domain/risk_rules.md`) : risque ouvert 2 % (à 1 % par trade, 2 positions seulement) ;
  exposition corrélée 1,5 % (EURUSD + XAUUSD dans le même sens = « short dollar » deux fois : le second est refusé) ;
  déclencheur 200 $ sans effet tel qu'écrit ; grille non monotone (0,1 % à −2 %, 0,3 % à −4 %).
- **Le plafond de stop à 7 pips**, **la demi-heure de Francfort** (`02_plan/regles-deduites-scalp-marco-2026-09-26.md`).
- **Les tables héritées** : `db manual drop_legacy_tables` et `drop_capture_window`. Rien ne les supprime tant que tu ne
  l'as pas demandé.
- **`04_code/exports/observer-2026-09/`** : les exports de bougies de l'ancien observateur (Git ne peut pas les rendre). À
  supprimer, ou à importer avec `python -m trading_os import-candles`.
- **Les choix de l'ADR 0016 marqués « à confirmer »** (les ordres passent par l'agent et non par `mt5.order_send`, un
  processus MT5 en lecture seule par terminal, `UNKNOWN` → SAFE + RECONCILE, l'arrêt d'urgence du cockpit n'engage que le
  verrou…).
- **Corrigé le 2026-11-01** (ADR 0022) : plus de limite par symbole ; la perte hebdomadaire se règle dans Settings. **Pas construits** : les arrêts 20 R / 50 trades de l'ADR 0015.
- **Sortie de S01 (dette TD-09)** : levée côté cœur par le Position Manager (ADR 0023) au prochain démarrage ; l'agent 1.12+ sait exécuter ces sorties (jamais éprouvé chez un courtier).
- **Le cœur doit-il refuser d'armer un agent sans la capacité `dead_man`** (build < 1.11) ? Aujourd'hui il l'accepte, et la
  documentation le dit.

## Agent d'exécution MT5 (EA)

| Étape | Ce que ça fait | Statut |
|---|---|---|
| EA-01 | Détection de la séquence S01 | livré — portée dans le cœur Python (`domain/strategy/s01/`) |
| EA-02 | Mode OBSERVE, comparaison machine/humain | livré — **zéro proposition en réel** à ce jour |
| EA-03 | Protocole d'exécution et machine à états | livré — `domain/execution/`, `services/execution.py` |
| EA-04 | Profils de compte, modèle de coût, symboles | livré |
| EA-05 | Agent MQL5 | source **1.13** (ADR 0029 et 0033 : `MARKET`, `LIMIT`, `MODIFY`, `CLOSE`, `PARTIAL_CLOSE`, `CANCEL` derrière un seul `ExecuteOrder` ; homme mort `DEAD_MAN` ; le halt n'arrête plus les sorties) ; compilée sur copie, 0 erreur ; **jamais déployée ni éprouvée chez un courtier** ; le `.ex5` du dépôt date du 2026-09-26 ; un seul `OrderSend`, inatteignable hors `CONFIRM` (mode compilé à `OBSERVE`) |
| EA-06 | Réconciliation `UNKNOWN` + positions externes | livré — service Python |
| EA-07 | Mode CONFIRM : chaque ordre validé par l'humain | accordé par incrément (I6, jusqu'à CONFIRM sur la démo Exness) ; **pas commencé** |
| EA-08 | Fermeture de toutes les positions | accordé par incrément (I5, démo Exness d'abord) ; **pas commencé** |

Rien ne s'élargit sans ton accord explicite et séparé : autre chemin d'exécution,
autre stratégie, autre compte, garde-fou retiré (`04_code/.claude/CLAUDE.md`).

## Vagues d'outils

- **Vague 1 — construite, toujours pas close.** Critère de sortie non rempli : deux
  incidents réels de lockout contourné (2026-09-14, découvert le 09-17 ; 2026-09-15),
  six trades ouverts pendant un verrou actif. T02c a durci le verrou, ça prévient
  la récidive sans refermer ce qui s'est passé. La pause de 30 min sur deux pertes
  consécutives (T02b) n'a jamais été déclenchée en réel. T01 et T04 sont retirés
  (2026-09-14).
- **Vague 2 — livrée** (T06 journal, T07 conformité, T15 serveur MCP, T08 revue
  hebdomadaire). Les captures automatiques de T05 sont supprimées (ADR 0018).
  Le serveur MCP et la revue hebdomadaire sont des commandes du cœur :
  `python -m trading_os mcp` (lecture seule) et `python -m trading_os weekly-review`.
- **Vague 3 — commencée** : T09 (checklist de pré-vol, `/preflight`) livré ; T10
  (brief pré-séance) est le prochain outil pré-autorisé ; T11/T12 (multi-compte,
  Prop Firm Control Center) remontent en tête si un deuxième compte prop firm est ouvert.
- Le reste (T07 à T19, vagues 2 à 4) : `04_code/context/product/backlog.md` et
  `04_code/context/project/roadmap.md`.

## Où lire quoi

| Question | Fichier |
|---|---|
| Ce que le projet est, et ce qu'il n'est plus | `04_code/context/project/charter.md` |
| État courant et prochaine action | `04_code/context/project/state.md` |
| Ce qui s'est passé, session par session | `04_code/context/project/session-log.md` |
| Les décisions qui gouvernent (ADR jusqu'au 0040 ; lanceur : 0038, 0039, 0040) | `04_code/context/adr/` |
| La migration Python : rapport, architecture, audit de départ | `04_code/docs/architecture/python-native-migration-report.md`, `python-native-architecture.md`, `migration-map.md` |
| Les vagues et les outils, et les phases de la mission du 2026-11-01 | `04_code/context/project/roadmap.md` |
| Les règles de risque en vigueur | `04_code/context/domain/risk_rules.md` |
| Le plan de mission, la conformité à ce plan et la suite | `01_context/plan trading operating system.md`, `02_plan/plan-reprise-2026-11-01.md` |
| La stratégie S02 (règles explicites, déduites, interprétées, non spécifiées) | `04_code/context/product/tools/S02-strategie-ict-2022.md`, `07_trading_strategy/00_Synthese_strategies.md` |
| Connecter un compte (formulaire, lecture chez le courtier) | `04_code/context/product/tools/T13-connexion-compte.md`, ADR 0020 et 0021 |
| Le raisonnement derrière les 19 outils | `04_code/context/product/catalogue.md` |
| Démarrer l'environnement | `04_code/context/infrastructure/runbook.md` et `04_code/scripts/start.ps1` |
| L'agent MQL5, ce qu'il fait et ne fait pas | `04_code/tools/mt5-execution-agent/README.md` et `04_code/context/product/tools/EA-05-agent-mql5.md` |
| Les prompts qui pilotent les sessions | `02_plan/prompt-claude-code-vague-1.md`, `prompt-claude-code-vague-ea.md` |
| Pourquoi le pivot, et ce qui a été supprimé | `04_code/context/project/pivot-2026-09-04.md` |

## Points de vigilance

- **Les gates prouvent que le code compile et que la logique est juste — pas que la chaîne tient en réel.** Depuis le
  2026-11-01 le cœur lit un vrai terminal (lecture seule) et tourne sur la vraie base ; **aucun agent n'est attaché et aucun
  ordre n'est parti** : ne pas lire un « vérifié » comme « vérifié sur un ordre réel ».
- **Le mode simulé (`MT5_ENABLED=false`) vérifie le rendu et la logique, pas le
  câblage MT5 ni agent.** Un chemin de risque se vérifie contre le vrai terminal.
- **Un « le détecteur ne propose rien » ne veut rien dire tant que le câblage n'est
  pas vérifié** (le 2026-09-18, trois défauts de câblage expliquaient seuls l'absence
  de toute proposition). Avant de lire un chiffre d'entonnoir : le cœur tourne,
  `event_at` avance.
- **Ne jamais coller le contenu d'un fichier `.env` dans une conversation** : une
  clé FRED a déjà fini dans une sortie d'outil, via une ligne commentée.
- **L'historique git a été réécrit le 2026-09-05** (squash en commit racine). L'état
  d'avant le pivot est aux tags `archive/pre-pivot-2026-09-04` et
  `archive/pivot-commits-2026-09-04` — vérifiés présents sur GitHub le 2026-10-10.
- **Fins de ligne** : le clone est en CRLF, l'index git en LF, réglé par
  `core.autocrlf=true`. Si `git status` affiche soudain tout le dépôt comme modifié,
  c'est ce réglage — ne pas commiter la différence.
