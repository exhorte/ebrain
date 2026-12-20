> **Étude de conception du 2026-09-25**, pour la demande « connexion au compte depuis l'application, démarrage de l'agent, prise de positions, clôture de toutes les positions ». Produite par un workflow de 16 agents en lecture seule (5 cartographies, 3 conceptions concurrentes, 3 juges, synthèse, 3 critiques, révision), relue par Claude. Rien n'a été codé. Aucune règle du projet n'a été changée.
>
> **Vérifié à nouveau par Claude après l'étude (2026-09-25, lecture seule)** :
> - `tradingos-backend` et `tradingos-timescaledb` sont en `Exited (255)` depuis environ 10:50, sans redémarrage automatique (`restart: no`). `terminal64` a été relancé à 10:51:40.
> - La base est publiée sur `0.0.0.0:5433`.
> - Dans `MQL5\Experts` :
>   - `Ultimate_ICT_Gold_Scalper_v4.0` (`.mq5` + `.ex5`), plus une copie dans `Advisors\` — **présents, mais leur attache à un graphique n'a pas été vérifiée** ;
>   - une copie périmée de `TradingOsAgent.ex5`, datée du 2026-09-23 et donc avec le bug de framing, à la racine, à côté de la jonction `TradingOsAgent\`.
> - `MQL5\Libraries` contient `FigaroWidgetProxy64.dll`.
> - `lib/risk/sizing.ts:44-47` code en dur le facteur de l'or. Pour EURUSD (10 k$, 1 %, stop à 5 pips), il donne environ 2000 lots. La fonction n'est pas encore branchée sur un ordre réel.
> - `CockpitHub.cs:27-33` : `risk.lockout.cleared` et `risk.lockout.acknowledged` sont publiables par n'importe quel client du hub.

---

## Suivi d'avancement — où on en est (fin de session du 2026-09-26, vers 05:30)

**Mise à jour du 2026-10-08 — la pile change, le plan d'incréments non.**
Depuis l'ADR 0016 (2026-10-07), le cœur du système devient un monolithe
Python : le Gateway .NET, SignalR et l'observer cités plus bas sont
**supersédés**, et les incréments I3 à I8 se construiront sur ce cœur (l'EA
reste l'unique exécutant, port 9765 conservé), pas sur le Gateway. I0 à I2
existent côté pile actuelle (commités le 2026-09-26, **toujours pas
déployés**) ; leur équivalent Python dépend de l'application FastAPI et du
runtime, pas encore construits. La migration est **suspendue le 2026-10-08**
pour la refonte visuelle du cockpit (ADR 0017) ; son point de reprise est
`04_code/docs/architecture/migration-map.md`, §10. Tout ce qui suit décrit
fidèlement le code qui tourne aujourd'hui.

Cette section est la référence pour reprendre. Le détail de chaque
incrément est au §3 ci-dessous, et ce qui a été fait est dans
`04_code/context/project/session-log.md`.

**Accords nommés donnés le 2026-09-25**, notés mot pour mot dans le
session-log :
- ADR 0013 (connexion depuis l'application) ;
- ADR 0014, volet armement ;
- EA-08, fermeture globale, « démo Exness d'abord » ;
- EA-07, « jusqu'à CONFIRM sur la démo Exness ».

Ils couvrent I3 à I5.

**Décision de l'utilisateur, 2026-09-25 au soir — l'autonomie.** Le but de
l'agent est de rendre l'application autonome : qu'elle fonctionne sans son
intervention et exécute des ordres selon la stratégie configurée. Les
garde-fous doivent être cohérents avec cette autonomie. Pour I5 : « plus de
démo », le compte réel.

Claude avait décliné un mode autonome tant qu'il aurait fallu inventer une
stratégie. Exécuter **la stratégie configurée par l'utilisateur** (S01, sa
propre méthode formalisée) lève cette objection. Les garde-fous qui
demandent une intervention humaine sont retirés en mode autonome : la
validation de chaque ordre, et le bail renouvelé par l'onglet. Les limites
automatiques restent, parce qu'elles ne demandent aucune intervention : elles
sont ce qui rend l'autonomie possible sans surveillance.

Tout cela est écrit dans l'**ADR 0015, accepté le 2026-09-26**
(`04_code/context/adr/0015-mode-autonome.md`). Reçu de l'utilisateur ce
jour-là, mot pour mot dans `session-log.md` :
- son accord nommé : « J'approuve l'ADR 0015 » ;
- ses limites pour le compte réel (tableau plus bas) ;
- sa confirmation de la stratégie : « je confirme S01 » (EURUSD
  aujourd'hui ; XAUUSD suppose de passer ses seuils en relatif à l'ATR,
  non décidé).

**Paires** : XAUUSD et EURUSD ; GBPUSD mis de côté (appliqué). Preset de
l'agent mis à jour par l'utilisateur ; agent rattaché sur un graphique
XAUUSDm, une instance, vérifié le 2026-09-25 à 23:52. Copie périmée
supprimée. S01 reste sur EURUSD seul : sa fiche exclut XAUUSD tant que ses
seuils ne sont pas relatifs à l'ATR.

**Trajectoire révisée vers l'autonomie.** Elle remplace I6 à I8 du §3 ;
I0 à I5 sont inchangés, sauf le compte réel à I5.

| Incrément | État au 2026-09-25 |
|---|---|
| I0 | **Fait (code), le 2026-09-26 ; déploiement en attente.** Gateway corrigé (BOM, registre d'agents, rapports, writer) et déployé le 2026-09-25. Base recréée sur le vrai volume, liée à `127.0.0.1`, vérifiée. Le 2026-09-26 : jeton et Origin sur chaque requête `/hub` et chaque écriture `/api`, WebSockets seuls, `AllowedHosts`, jeton masqué dans les logs ; `next dev` sur `127.0.0.1` et `proxy.ts` (Host loopback) ; jeton pour l'observateur ; fin de l'`agent.disconnected` toutes les 3 s. Vérifié sur une instance isolée (détail : fiche EA-05). **À faire par l'utilisateur** : `pwsh -File scripts\start-live.ps1 -Build`. **Reporté à I1** : le jeton de l'agent (9765). |
| I1 | **Fait (code), le 2026-09-26 ; vérification en réel en attente.** Identité tirée du login, halt local, instance unique, spread par symbole en unités de prix, jeton de l'agent, hello/heartbeat enrichis, `control.ping`/`control.halt`, store par login, trace courte, rapports renvoyés à la reconnexion, harnais `scripts/dev-submit-command.ts`. Trouvé et corrigé : ids courtier envoyés en nombres (le rapport du premier vrai remplissage aurait été jeté). **L'homme mort** : le ping existe et l'agent mesure le silence ; la coupure agit avec l'armement (I4). **À faire par l'utilisateur** : `start-live -Build`, réattacher l'EA (preset : `InpMaxSpreadCsv`), étapes 2 à 6 du README de l'agent. |
| I2 | **Fait (code), le 2026-09-26 ; vérification en réel en attente.** Fenêtre compte de MT5 publiée par l'observateur (type, levier, hedging/netting, permissions — jamais le nom), arrêt de l'observateur si le login change, état de l'agent dans le hub, remise à zéro du cockpit au changement de compte, écran Account enrichi. **Reporté à I7** : le registre de réglages clé par compte (D13). |
| I3 | Accordé (ADR 0013) : connexion depuis l'application. |
| I4 | Accordé (ADR 0014) : armement. À rédiger avec un bail renouvelé **côté serveur** et un plafond de mode compilé qui peut atteindre AUTO (ADR 0015). |
| I5 | Accordé (EA-08) : fermeture globale, **sur le compte réel**. |
| I6 | Risk Engine **côté serveur** qui fait foi ; taille calculée depuis les spécifications du courtier (corrige le surdimensionnement d'environ 1000 fois hors XAUUSD) ; chemin proposition → risque → commande → agent ; ticket manuel disponible. |
| I7 | Configuration de la stratégie et de ses limites dans l'application ; stop et cible posés à l'ouverture ; gestion de sortie de S01 ; S01 sur XAUUSD si l'utilisateur le décide (seuils relatifs à l'ATR). |
| I8 | Activation de l'autonomie (ADR 0015) : boucle côté serveur, supervision et redémarrage, alertes. |

**Limites fixées par l'utilisateur pour le compte réel (2026-09-26)** ;
l'autonomie refuse de démarrer sans chacune d'elles :

| Limite | Valeur | Lecture de Claude, à confirmer |
|---|---|---|
| Risque par trade | 0,1 % | du solde au moment de l'ordre |
| Perte maximale du jour | 5 % | du capital de référence, depuis l'équité à l'ancre du jour ; levée seulement par accusé (ADR 0015 amendé, 2026-09-26) |
| Perte maximale totale | 10 % | du capital de référence ; levée par accusé ; plus deux arrêts de stratégie : drawdown de 20 R, revue à 50 trades (moins de 20 gagnants) |
| Trades par jour | **4** (validé le 2026-09-26, au lieu de 7) | ce que la méthode produit au plus : 2 killzones × (1 setup + 1 ré-entrée) |
| Positions ouvertes | **2** (validé le 2026-09-26, au lieu de 7) | barrière de l'agent `InpMaxOpenPositions=2` dans `ea1.set` — elle compte aussi les positions manuelles |
| Spread maximal par symbole | **pas de plafond fixe** (décision du 2026-09-26 : « s'adapter au regle du broker ») | seule reste la porte de coût de S01 (c ≤ 0,25 du stop, spread lu en direct), à la décision et au remplissage ; ADR 0015 et agent (`SPREAD_LIMIT_MISSING`) à adapter avec leur code — `02_Plan_Projet/regles-deduites-scalp-marco-2026-09-26.md` |
| Fenêtres de trading | killzones de S01 | Londres 02:00–05:00, NY AM 07:00–10:00, heure de New York |
| Capital de référence | **manque** | à saisir dans Settings ; vide, le plancher des 10 % glisse |

**Reprendre ici, dans l'ordre :**

État du dépôt : I0, I1 et I2 sont écrits, testés et commités (`89a06d8`,
`85e0813`, `6065631`), ADR 0013 et 0014 rédigés (`3c20b0f`) ; **rien de cela
n'est déployé** — le conteneur backend et l'agent attaché tournent encore
l'ancien code. Non poussé (`main` en avance sur `origin/main`).

1. **Gestes de l'utilisateur** (Claude ne les fait pas) :
   - `pwsh -File scripts\start-live.ps1 -Build` depuis `04_code` : crée les
     trois jetons dans `.env`, écrit `tradingos_agent.token` dans
     `MQL5\Files` du terminal, reconstruit et recrée le backend, relance
     l'observateur et le cockpit ;
   - dans MT5 : retirer l'agent du graphique, le rattacher (nouveau `.ex5`,
     déjà compilé) avec `InpMaxSpreadCsv` renseigné (sinon tout ordre est
     refusé) — `InpAccountId` peut rester vide. Depuis la décision « pas de
     plafond fixe » (2026-09-26), une valeur large qui ne bride rien suffit,
     ex. `EURUSDm=0.01,XAUUSDm=10`, sans effet tant que `g_mode` est figé à
     OBSERVE, à retirer quand le contrôle relatif arrive ;
   - étapes 2 à 6 du README de l'agent, avec le harnais
     `npx tsx scripts/dev-submit-command.ts`.
2. **Réponses attendues de l'utilisateur** : capital de référence du compte
   réel (Settings) ; confirmation des lectures du tableau des limites, dont
   celle du spread ; les huit décisions du § 5 de
   `regles-deduites-scalp-marco-2026-09-26.md` ; relecture des ADR 0013 et
   0014. (Le spread maximal par symbole est tranché : pas de plafond fixe.)
3. **Claude, à la reprise** : vérifier le déploiement en réel (`/health` :
   `access` à trois `true`, `agentConnected` ; journal du backend : aucun
   refus d'agent ; cockpit connecté ; Account → Liaison MT5 rempli par le
   vrai agent), puis I3 (fiche T13 d'abord) et I4 — l'ordre est au choix de
   l'utilisateur, I3 n'est pas sur le chemin critique de l'autonomie —, puis
   I5 (fiche EA-08 d'abord), I6 à I8.
4. **Points ouverts à ne pas perdre :**
   - ~~un rapport REJECTED arrive au cockpit sous
     `execution.command.rejected`~~ : lu et traité le 2026-09-26 — le store
     l'ignorait entièrement ; le fil l'affiche désormais (I1) ;
   - `lib/risk/sizing.ts` surdimensionne environ 1000 fois hors XAUUSD —
     **à corriger avant tout ordre réel (I6)** ;
   - `risk.lockout.cleared` est publiable par n'importe quel client du hub
     porteur du jeton (I6 : méthode validée côté serveur) ;
   - la gate de spread du cockpit n'est pas par symbole (I6) ; avec la
     décision du 2026-09-26, elle devient la porte de coût relative de S01,
     comme le contrôle de l'agent au remplissage ;
   - l'ADR 0015 (« sans clic » après la perte du jour) contredit T02c
     (accusé obligatoire pour tout verrou non chronométré) : à trancher avant
     I8 (analyse du 2026-09-26, § 3.3) ;
   - réglages de compte clé par compte (D13) : reportés à I7 ;
   - ~~l'observateur arrêté fait écrire un `agent.disconnected` toutes les
     3 s en base~~ : corrigé (I0), effectif après le `-Build`.
5. **Gestes Docker** (recréer ou reconstruire un conteneur) : l'outil de
   Claude les a refusés le 2026-09-25. Donner les commandes exactes à
   l'utilisateur, puis vérifier soi-même le résultat.
---
# Connexion au compte, pilotage de l'agent et clôture globale : plan recommandé (révisé après revue)

**Ce que j'ai vérifié en direct aujourd'hui (2026-09-25), en lecture seule :**
- Je n'ai modifié aucun fichier et je n'ai touché ni à MT5, ni au Gateway, ni au port 9765.
- `docker ps -a` montre `tradingos-backend` et `tradingos-timescaledb` en « Exited (255) » depuis environ 10:50. Leur politique de redémarrage est `no`. `e-commerce-db-1` est en `unless-stopped` et partage le port 5433.
- `terminal64` tourne depuis 10:51:40. L'EA n'est donc **pas** connecté au Gateway en ce moment, contrairement à l'état supposé.
- Je n'ai pu lancer aucune requête SQL. Les chiffres S01 cités sont les derniers documentés.
- `tradingos-timescaledb` est publié sur `0.0.0.0:5433` : la base est joignable depuis le réseau local.

**L'essentiel :**
- Une connexion depuis l'application, l'identification complète du compte, un bouton Démarrer/Arrêter et une vraie clôture globale sont faisables. Chacun suppose de changer une règle que tu as écrite, par une décision nommée, avant le code.
- Il n'existe **aucune logique d'entrée validée**. Un agent qui « analyse et prend des positions » tout seul n'aurait rien d'éprouvé à exécuter.
- Je recommande donc de construire la clôture globale d'abord, puis des ordres que tu valides un par un (CONFIRM) sur la démo Exness. AUTO reste derrière une porte que toi seul peux ouvrir.

---

## 1. Ce qui est faisable techniquement

### 1.1 Connexion depuis l'application (serveur, login, mot de passe)

| Voie | Mécanisme | Verdict |
|---|---|---|
| A | `mt5.login(login, password=, server=)` depuis un processus Windows local | **Recommandée**, mot de passe facultatif |
| B | `mt5.login(login, server=)` sans mot de passe : MT5 prend alors le mot de passe qu'il a enregistré | **Recommandée pour passer d'un compte connu à l'autre**. Toujours passer `server`, car sans lui la doc dit « the last used server is applied automatically » |
| C | Relancer `terminal64.exe /config:ini` avec `[Common] Password` | Refusée : le mot de passe resterait en clair sur le disque |
| D | Dans le Gateway (Docker Linux) | Impossible : paquet MetaTrader5 Windows uniquement, et chaque enveloppe hub/bridge est persistée |
| E | Dans l'observateur | Exclue : il doit rester en lecture seule (ADR 0010:57-58), et `login()` fait aussi changer l'EA de compte |
| F | Mot de passe **investisseur** (lecture seule, ne peut pas trader) | Option proposée dans le formulaire. Pour observer FTMO, le saisir directement dans MT5 plutôt que dans l'application |

**Où placer le code.** Dans un nouveau superviseur, `tools/mt5-supervisor/` : du Python sur l'hôte Windows qui n'écoute que sur 127.0.0.1. C'est `start-live.ps1` et `probe_terminal.py` transformés en service.

**Attention : ici, le loopback n'isole pas.** Aujourd'hui, le conteneur backend joint déjà l'observateur, qui est lié à 127.0.0.1 (`mt5_observer.py:577`, lancé sans `--host` par `start-live.ps1:150`), via `ws://host.docker.internal:8765` (`docker-compose.yml:50`). N'importe quel conteneur pourrait donc appeler le superviseur. Il faut un jeton sur **chaque** endpoint.

**Déroulé d'une connexion :**
1. Refus si une session est armée, si des positions sont ouvertes **ou si des ordres en attente existent** sur le compte courant.
2. Arrêt de l'observateur.
3. `mt5.initialize(path)`, puis `mt5.login(login, server=…, password=…)`.
4. Lecture de `account_info()` et `terminal_info()`, puis `mt5.shutdown()`.
5. Relance de l'observateur sur le bon symbole.
6. Attente du hello de l'observateur **et** de celui de l'EA, identifié sur le nouveau login. On vérifie ensuite Algo Trading : l'option `[Experts] Account=1` de ce terminal le coupe à chaque changement de compte.
7. Si le nouveau compte porte déjà des positions ou des ordres, ils sont affichés comme « existants », pas comme de nouvelles ouvertures. Tu dois en accuser réception avant tout armement.

**Liste déroulante des serveurs.** Aucune API officielle ne liste les serveurs, et le format de `servers.dat` n'est pas documenté (je ne l'ai pas ouvert et il ne sera pas analysé). La liste combine donc :
- une liste tenue à la main ;
- les sous-dossiers de `bases\` (aujourd'hui seulement `Exness-MT5Trial9`) ;
- les serveurs déjà vus dans les hellos ;
- tes ajouts manuels.

Un courtier jamais utilisé sur ce terminal doit d'abord être ajouté une fois dans MT5, via « Find your broker ».

### 1.2 Identification automatique du compte

C'est déjà en partie fait (T12), et aucune règle n'est à changer. Un seul `account_info()` renvoie 28 champs. On publie ceux-ci :
- login, serveur, société ;
- `trade_mode`, levier, `margin_mode` (hedging ou netting), `fifo_close` ;
- devise, marge, marge libre, niveau de marge ;
- `trade_allowed`, `trade_expert`.

On **exclut `name`**, le nom du titulaire : c'est une donnée personnelle, et les enveloppes sont persistées et immuables (ADR 0009).

`terminal_info()` ajoute l'état du bouton Algo Trading et l'état de connexion.

Aujourd'hui, le Gateway laisse tomber `server`, `margin` et `freeMargin` (`Mt5WireTranslator.cs:22-35`). Le type `BrokerAccount` existe mais n'est pas utilisé (`lib/domain/account.ts:11-19`).

### 1.3 Démarrer et arrêter l'agent depuis l'application

**Ce qu'on ne peut pas faire par code.** Aucune fonction Python ne permet d'attacher un EA. En MQL5, seul `ChartApplyTemplate` le fait, et seulement depuis un programme déjà lancé, sans pouvoir accorder le droit de trader. Rien n'active Algo Trading.

**Les quatre permissions de trading** sont indépendantes, et aucune ne se règle par code :
- le bouton Algo Trading du terminal (`TERMINAL_TRADE_ALLOWED`) ;
- la case « Allow Algo Trading » de l'EA (`MQL_TRADE_ALLOWED`) ;
- la permission serveur `ACCOUNT_TRADE_EXPERT` ;
- `ACCOUNT_TRADE_ALLOWED`, qui vaut faux avec un mot de passe investisseur.

**Les options :**
- **a. Recommandée : l'EA reste attaché en permanence et l'application l'« arme ».**
  - Le plafond de mode est fixé à la compilation.
  - `control.arm` peut **élever** le mode effectif, jamais au-dessus du plafond, et seulement tant qu'un bail est renouvelé depuis l'onglet cockpit. N'importe quel message peut l'**abaisser**.
  - L'EA publie son plafond et son mode effectif dans chaque heartbeat. Aujourd'hui, le mode n'est que dans le hello (`TradingOsAgent.mq5:260`), et le heartbeat (`:267-277`) n'en porte aucun.
- **b. Relancer le terminal avec `/config`** et `[StartUp] Expert=… ExpertParameters=…`. C'est la seule façon officielle d'attacher un EA de l'extérieur, mais elle suppose de **fermer MT5 d'abord**. Python n'a pas de fonction pour ça. `taskkill` saute `OnDeinit`, donc les fichiers de l'agent risquent de ne pas être vidés. `TerminalClose()` ne doit être déclenché que par une action humaine sur le graphique. C'est un secours seulement : c'est toi qui fermes MT5.
- **c. `ChartApplyTemplate`** : écarté.
- **d. `set_mode` sans plafond** : écarté.

**Arrêter.** Il faut un drapeau « halt » persistant dans l'EA. Le kill switch local qu'exige `context/execution/safety.md:28` **n'existe pas** aujourd'hui. Désarmer ou poser le halt **ne ferme jamais** une position.

**Danger à traiter avant tout.** Le bouton Algo Trading active **tous** les EA attachés, pas seulement le nôtre. Ce terminal contient :
- un EA tiers qui trade, `Ultimate_ICT_Gold_Scalper_v4.0.mq5` (`CTrade`, `PositionClose`, magic 20260702) ;
- une DLL tierce, `MQL5\Libraries\FigaroWidgetProxy64.dll`, avec `AllowDllImport=1`.

L'agent doit donc lister les EA attachés à tous les graphiques (`ChartFirst`/`ChartNext` et `CHART_EXPERT_NAME`).

### 1.4 Prendre des positions

Le seul `OrderSend` existe (`TradingOsAgent.mq5:514-538`). Deux verrous le bloquent : `const g_mode = MODE_OBSERVE` (:64) et le garde du hub (`CockpitHub.cs:95-100`). Les lever est facile en code, **mais `OrderSend` n'a jamais été exécuté une seule fois**. Le remplissage IOC et la trace de commentaire d'environ 51 caractères n'ont jamais été testés.

Ce qui manque, du plus grave au moins grave :

- **Aucune logique d'entrée validée.** S01 est le seul détecteur :
  - 595 évaluations et 0 proposition au 2026-09-15 ;
  - le tunnel ne dépasse jamais l'étape 4 sur 9 ;
  - aucun backtest (ADR 0002), aucun historique live, et la fiche ne revendique aucun edge ;
  - aucun export écrit depuis le 2026-09-18.

  Quand S01 finira par proposer, ce sera **la première exécution live de ses étapes 5 à 9**. Ses stops et ses cibles n'ont jamais été observés. Tes trades manuels documentés (XAUUSDm, sans stop, tenus moins d'une minute) ne ressemblent pas non plus à S01.
- **Dimensionnement faux hors XAUUSD** (`lib/risk/sizing.ts:44-47`). Pour EURUSD avec 10 k$, 1 % de risque et un SL de 5 pips, il calcule environ 2000 lots au lieu de 2. Le plancher `Math.max(0.01, …)` peut en plus dépasser le budget. Le registre statique n'est pas une bonne source : il est propre à Exness (`EURUSDm`) et suppose une devise en USD. Il faut dimensionner à partir des spécifications courtier que l'EA envoie.
- **Aucun chemin proposition → ordre** : `buildPlaceOrderCommand` n'est appelé que par les tests. Rien ne dédoublonne les propositions (clé primaire `(symbol, event_at)`).
- **Envoi au marché uniquement**, alors que S01 prescrit un ordre limite au CE.
- **Aucune gestion de sortie** : ni partiel, ni break-even, ni invalidation, ni sortie à plat avant 12:00 New York.
- **Aucun contrôle de risque côté serveur.** `SubmitCommand` ne vérifie ni `riskApprovalId` ni les lockouts. De plus, **n'importe quel client du hub peut publier `risk.lockout.cleared` et `risk.lockout.acknowledged`** (`CockpitHub.cs:30-32`). T02b n'est évalué que dans l'onglet du navigateur : onglet fermé, aucun lockout n'est jamais écrit.

Deux voies :
- **CONFIRM, recommandée** : tu valides chaque ordre.
- **AUTO** : faisable techniquement, pas recommandée maintenant (I8).

### 1.5 Fermer toutes les positions

**Le motif officiel :**
- parcourir les positions en sens inverse ;
- envoyer `TRADE_ACTION_DEAL` avec `position=ticket` et le sens opposé ;
- prix : BID pour fermer un achat, ASK pour fermer une vente ;
- le ticket est obligatoire en hedging.

**Le volume est relu au moment de l'envoi** (`PositionSelectByTicket` puis `POSITION_VOLUME`), jamais repris du dialogue. En netting, un volume périmé plus grand que la position la **retournerait**.

| Code retour | Traitement |
|---|---|
| 10009 | Succès |
| 10036 (position déjà fermée) | Succès |
| 10039 (ordre de clôture déjà en cours) | À réconcilier |
| 10038 (volume supérieur à la position) | Relire le volume |
| 10004, 10020, 10021, 10010 | Au plus 3 essais, chacun avec un BID/ASK frais |
| 10018 (marché fermé) | Échec rouge, pas de nouvel essai |
| 10026, 10027, 10045 | Remontés bruyamment |

`CTrade::PositionClose` appelle lui-même `::OrderSend` (vérifié dans le `Trade.mqh` local). La voie recommandée est un `HandleCloseAll` dans l'EA qui passe par **un seul** wrapper `SendTradeRequest`.

Pour fermer, il faut le bouton du terminal **et** la case de l'EA. Cela retire la barrière côté terminal sur laquelle compte le README (`tools/mt5-execution-agent/README.md:71-77`). Je refuse `order_send` en Python, car il contournerait les barrières de l'EA. Aujourd'hui, seuls les types TypeScript existent, et le kill switch ne ferme rien.

### 1.6 Faits vérifiés et suppositions

**Vérifié, dans les docs officielles ou par lecture locale :**
- Signatures de `initialize` et `login`. Sans mot de passe, MT5 prend celui qu'il a enregistré ; sans serveur, `login` prend le dernier utilisé : https://www.mql5.com/en/docs/python_metatrader5/mt5login_py.
- Paquet Windows uniquement : https://pypi.org/project/MetaTrader5/.
- Aucune fonction Python pour attacher un EA ; `ChartApplyTemplate` n'accorde pas le trading ; les quatre permissions : https://www.mql5.com/en/docs/runtime/tradepermission.
- Clés de `/config`, mot de passe en clair dans l'ini, pas deux copies depuis le même dossier : https://www.metatrader5.com/en/terminal/help/start_advanced/start.
- `REASON_ACCOUNT` au changement de compte : https://www.mql5.com/en/docs/constants/namedconstants/uninit.
- Motif de clôture et codes retour, dont 10038 et 10039 : https://www.mql5.com/en/docs/constants/errorswarnings/enum_trade_return_codes.
- SignalR (https://learn.microsoft.com/en-us/aspnet/core/signalr/security) :
  - « The protections provided by CORS don't apply to WebSockets » ;
  - le client navigateur envoie le jeton dans l'URL, et ASP.NET Core journalise les URL au niveau Info ;
  - ici, `appsettings.json:5` met déjà `Microsoft.AspNetCore` à `Warning`.
- En local :
  - `common.ini`, section `[Experts]` : `Account=1`, `AllowDllImport=1` ;
  - `bases\` ne contient que `Exness-MT5Trial9` ;
  - un `TradingOsAgent.ex5` périmé (2026-09-23) traîne à la racine d'`Experts\` ;
  - l'EA tiers et la DLL cités au §1.3 ;
  - `package.json:6` lance `next dev` sans hôte ;
  - `appsettings.json:8` a `AllowedHosts: "*"` ;
  - `signalr-client.ts:157` garde tous les transports ;
  - le heartbeat ne porte pas de mode.
- FTMO autorise les EA. FTMO interdit l'accès d'un tiers, les positions opposées (y compris entre comptes), plus de 2000 requêtes par jour et un logiciel ou une IA donnant un « unfair advantage ». La FAQ dit : « all accounts we provide to our clients are demo accounts » (https://ftmo.com/en/faq/, https://ftmo.com/en/forbidden-trading-practices/).

**Supposé ou non vérifié :**
- La valeur de `ACCOUNT_TRADE_MODE` sur un compte FTMO, jamais observée. Conclusion inchangée : on filtre sur une allowlist de logins, jamais sur `trade_mode`.
- Si un mot de passe passé à `mt5.login` est ensuite mémorisé par MT5.
- Si `login` fonctionne vers un serveur jamais ajouté au terminal.
- Le comportement de `/config` quand le terminal tourne, et quand `AllowLiveTrading` est absent.
- La limite du commentaire d'ordre, environ 31 caractères d'après un forum.
- Le BOM UTF-8 est **très probable**. `Encoding.UTF8` et un `NetworkStream` non positionnable le font écrire (`Mt5AgentServer.cs:127`) ; reste à le confirmer par capture.
- Si le compte démo Exness est en hedging ou en netting.
- Le sens exact de `Api=0` et `Enabled=1`.
- Que l'EA garde son ancien `InpAccountId` après `REASON_ACCOUNT` (déduit du code).
- Que Docker Desktop relaie vers le loopback de l'hôte : déduit du montage actuel, qui fonctionne.
- Que FTMO ne considère pas ton logiciel local comme un « tiers ».

---

## 2. Ce que chaque demande heurte, et comment changer la règle proprement

**Ces règles sont les tiennes, et tu peux les changer.** Le dépôt demande seulement une décision écrite et nommée, **avant** le code. On ne modifie pas un ADR : on le remplace par un nouveau (`context/adr/README.md:22`).

| Demande | Règles heurtées | Changement propre |
|---|---|---|
| Connexion in-app | `.claude/CLAUDE.md:25` ; ADR 0003:17, repris par ADR 0012:68-69 ; T12, décisions 4 et 12 ; runbook.md:99,206-207 ; information_architecture.md:209-210 ; README de l'observateur:12-13 | **ADR 0013**. CLAUDE.md:25 devient « Aucun mot de passe de compte n'est stocké, journalisé ou transmis par le Trading OS ; MT5 peut le conserver dans son propre accounts.dat selon ses réglages ». L'ADR liste aussi les identifiants persistés (login, serveur, société) et le modèle de menace. Fiche T13, docs et pieds de page mis à jour. Même un sélecteur sans mot de passe manipule un « identifiant de compte ». |
| Identification | Aucune | Incrément de la fiche T12 |
| Attacher l'agent en OBSERVE | Aucun ADR | Mise à jour des fiches |
| Armer depuis l'application | CLAUDE.md:23 (« pas de mode rendu configurable ») ; échelle d'ADR 0010 | **ADR 0014, volet armement**, et ton accord nommé. Le plan EA-07 prévoit déjà une bascule délibérée, journalisée et jamais persistée (`02_Plan_Projet/prompt-claude-code-vague-ea.md:773-775,792`). |
| Fermer toutes les positions | CLAUDE.md:23 (pas de second `OrderSend`) ; T02:40 ; ta décision du 2026-09-17 « Durcir sans exécuter » ; `riskApprovalId` obligatoire (`lib/domain/execution.ts:116-117`) ; gates de `quality_gates.md` | Fiche **EA-08**, ton accord nommé et une révision explicite de la décision du 2026-09-17. Une gate de sortie approuve toute réduction de risque déclenchée par un humain. C'est compatible avec le principe 6 de la charte. |
| Positions en CONFIRM | CLAUDE.md:22-23 ; EA-07 sans fiche ; préconditions d'ADR 0010:75-79 non remplies ; six lignes « zéro défaut » ; `quality_gates.md` (« verrous côté moteur, pas côté interface ») | Fiche EA-07 validée avant tout code ; préconditions redéfinies par écrit (D9) ; ton accord nommé ; CLAUDE.md:22-23 réécrit |
| Positions en AUTO | ADR 0010:45-48 (« exigera un ADR qui supersède celui-ci ; ce n'est pas un paramètre de configuration ») ; principe 6 de la charte ; ADR 0001 ; CLAUDE.md:3,17,19 ; roadmap.md:142 ; catalogue.md:269 ; ADR 0002 et 0011:52-55 ; ADR 0005 si une IA décide | **ADR 0015** qui remplace l'ADR 0010 et amende l'ADR 0001 ; charte v3 ; CLAUDE.md réécrit ; retrait de la roadmap et du catalogue ; un ADR sur 0002/0011 pour toute question de performance |

**Ton accord global.** « Je prends la responsabilité de tous les risques » sera noté comme une intention, pas comme les accords nommés. Le précédent du 2026-09-15 dit : « écrire la voie et pouvoir l'emprunter sont deux accords distincts ». CLAUDE.md:23 précise que ces accords ne se déduisent « d'aucune consigne générale ».

À corriger au passage : `quality_gates.md:43-56` affirme encore qu'« aucun appel de trade n'existe ».

---

## 3. Plan par incréments

Chaque incrément se livre et se vérifie seul. Tu peux t'arrêter après n'importe lequel. Le plus dangereux vient en dernier.

### I0 : remettre la base en route et fermer les trous du Gateway (aucune règle à changer)

**Code**
- `docker-compose.yml:12` : `"127.0.0.1:5433:5432"`. On garde `restart: no`, car `e-commerce-db-1` redémarre seul et partage le port 5433. `start-live.ps1` démarre les conteneurs après avoir vérifié que 5433 est libre.
- `Mt5AgentServer.cs` :
  - :127 : `new UTF8Encoding(false)` ;
  - :156-166 : retirer un writer selon l'identité de sa connexion, pas selon l'accountId ;
  - :55/:192 : un état par compte (hello, mode effectif), effacé à la déconnexion, plus un verrou d'écriture ;
  - refuser un second hello pour un login déjà connecté ;
  - :212-222 : FILLED, PARTIALLY_FILLED, FAILED et CLOSED deviennent des événements distincts, et le commentaire périmé est corrigé.
- `CockpitHub.cs:95` : lire l'état du compte visé.
- `PersistenceMapper.cs:51` : ne plus planter sur un rejet au format rapport.
- Champs courtier dans `schema.sql:220-230` et `lib/realtime/store.ts:250-278`.
- Hub :
  - jeton et Origin exigés **sur chaque requête `/hub`**, negotiate compris. À défaut, client et serveur limités aux WebSockets (`skipNegotiation`). L'Origin est une défense d'appoint, pas une authentification ;
  - `AllowedHosts` restreint à `localhost;127.0.0.1` ;
  - filtre qui masque `access_token=` dans les logs.
- Agent : jeton dans le hello sur le port 9765. Il ne protège que contre les processus locaux hors MQL5, car un programme MQL5 du terminal peut lire `MQL5\Files` et les paramètres d'entrée.
- Next : lier le serveur à 127.0.0.1 et refuser tout Host hors localhost/127.0.0.1. Vérifier l'option `hostname` et le fichier `proxy`/`middleware` de Next 16 dans `node_modules/next/dist/docs/`, comme l'exige AGENTS.md.
- Observateur (8765) : jeton, ou exposition assumée par écrit.

**Vérification**
- `dotnet test` couvre : la course à la reconnexion ; le mapping des rapports ; un rejet persisté sans passer la DB à « down » ; les trois premiers octets sur le socket, qui ne doivent pas être EF BB BF.
- Réponse 403 sans jeton, avec un Host forgé, ou avec une Origin étrangère sur un negotiate long-polling.
- `docker logs tradingos-backend` ne contient jamais le jeton.
- `docker ps` : la base n'est publiée que sur 127.0.0.1.

### I1 : durcir l'agent MQL5 et finir EA-05 (`OrderSend` reste inatteignable)

**Code** (`TradingOsAgent.mq5`)
- **Identité au runtime.** L'agent tire son identité d'`AccountInfoInteger(ACCOUNT_LOGIN)` et d'`ACCOUNT_SERVER`, dans `OnInit` et sur `REASON_ACCOUNT`. `InpAccountId` devient une valeur attendue facultative, avec des allowlists `InpClosableLogins` et `InpTradableLogins`. Sur un écart, l'agent **reste chargé** en état de refus, avec un statut typé dans le hello et le heartbeat. Jamais `INIT_FAILED`, qui détacherait l'agent à chaque bascule. Le hello est renvoyé après `REASON_ACCOUNT`. Le Gateway route selon le vrai login.
- **Kill switch local** : un drapeau halt persistant, par login et magic. On le pose par un bouton sur le graphique, par `control.halt` (qui ne peut que rétrograder) ou par un fichier. Il fonctionne backend éteint.
- **Instance unique** par login et magic (`GlobalVariableSetOnCondition` ou verrou de fichier exclusif). Une seconde instance se retire avec `ExpertRemove()`.
- **Hello et heartbeat publient :**
  - le plafond et le mode effectif ;
  - l'identifiant de build ;
  - `ACCOUNT_MARGIN_MODE` et FIFO ;
  - les quatre permissions ;
  - la liste des EA attachés au terminal.
- `CommandStoreRecord` renvoie un booléen, et l'envoi est abandonné si l'écriture UNKNOWN échoue. Un store par login. Une trace courte d'au plus 31 caractères. Le mode de remplissage lu dans `SYMBOL_FILLING_MODE`. `SYMBOL_MISMATCH` typé. Les rapports finaux récents renvoyés à chaque reconnexion.
- Un harnais de dev pour appeler `SubmitCommand`.

**Vérification**
- Compilation MetaEditor sans erreur ni avertissement.
- Au plus **un seul appel réel** à `OrderSend(`, et zéro `OrderSendAsync`, `CTrade` ou `#include <Trade\` dans `tools/mt5-execution-agent/**`. `g_mode` reste `const MODE_OBSERVE`.
- Étapes 2 à 4 du README :
  - étape 2 : un ordre SIMULATED est persisté ;
  - étape 3 : un vrai ACCOUNT_MISMATCH, provoqué par le harnais avec un autre login. C'est impossible aujourd'hui, car le routage et le contrôle comparent la même chaîne ;
  - étape 4 : on tue le terminal, et le store survit.
- Halt posé backend éteint : la commande est toujours refusée après la reconnexion.
- Une seconde instance est retirée.

**Gouvernance** : fiches EA-05 et EA-06, `safety.md`.

### I2 : identification complète du compte (aucune règle à changer)

**Code**
- Observateur (`mt5_observer.py`) :
  - :94-132 : ajout des champs listés au §1.2, **sans `name`** ;
  - boucle :533-559 : sortie avec un code dédié quand le login change.
- Gateway et contrats :
  - `Mt5WireTranslator.cs:22-35`, `ReadModels.cs:8-18` et `snapshots.ts:16-27` transportent les nouveaux champs ;
  - `BrokerAccount` est alimenté ;
  - `GatewayState.cs:17-45` et `GatewayBridgeService.cs:94-121` passent au compte par compte.
- Cockpit :
  - `signalr-client.ts:222-226,359-362,385` : remise à zéro et réhydratation à chaque changement d'accountId ;
  - `connection-chain.tsx:55-103` affiche : démo ou réel, levier, hedging ou netting, les quatre permissions, les EA étrangers attachés, et le compte vu par l'EA face à celui du terminal.
- Ledger `account_settings` clé par compte (D13).

**Vérification**
- pytest avec un faux module MetaTrader5, `dotnet test`, vitest et un rendu en mode mock.
- Un test garantit que `name` n'est jamais émis.
- En live : /account correspond à la fenêtre compte de MT5.
- En SQL en lecture seule : les ancres sont écrites pour le bon `account_id`, sans `position.opened` fantôme.

### I3 : connexion depuis l'application (ADR 0013)

**Superviseur**
- Endpoints `GET /status`, `GET /servers`, `POST /login {login, server, password?}`. `server` est obligatoire, y compris pour la bascule sans mot de passe. Déroulé du §1.1.
- **Protections sur chaque endpoint :**
  - jeton comparé en temps constant ;
  - Host exactement `127.0.0.1:<port>` ou `localhost:<port>` ;
  - Origin dans l'allowlist, `null` refusé ;
  - en-tête personnalisé, qui force un preflight ;
  - jamais `Access-Control-Allow-Origin: *` ni `Allow-Private-Network` ;
  - aucun changement d'état sur un GET.
- Le quick switch et « Attacher l'agent » ont les mêmes gardes que `/login`.
- **Le cadre HTTP ne renvoie jamais la saisie :**
  - le mot de passe a un type secret ;
  - une erreur de validation ne renvoie que les noms de champs ;
  - corps limité à 4 Ko ;
  - pas de mode debug, pas de journal des requêtes ;
  - les exceptions de `mt5.login` sont relancées sans arguments ;
  - pas de faulthandler.
- Jetons écrits dans `%LOCALAPPDATA%\TradingOS\`, avec une ACL réservée à ton compte. Ils sont régénérés à chaque `start-live`, jamais affichés, et lus seulement par un composant serveur `force-dynamic`.
- Une table `supervisor_actions` enregistre chaque demande acceptée ou refusée, sans mot de passe. Un toast signale toute bascule que l'onglet courant n'a pas lancée.
- Après la connexion, si `trade_allowed` ou `trade_expert` vaut faux (cas du mot de passe investisseur), le compte est marqué observation seule et l'armement est refusé.

**Formulaire**
- Il est rendu après hydratation, avec `method="post"`.
- Le champ mot de passe n'a **pas d'attribut `name`**. Il n'est pas contrôlé, il est lu par ref, avec `autocomplete="current-password"` (l'enregistrement par le navigateur reste ton choix). Il est vidé dans un `finally`.
- Le mot de passe ne va jamais dans un état React, un store, une URL, le storage ou la console.
- Envoi par `fetch` avec `cache: 'no-store'`, `credentials: 'omit'` et `referrerPolicy: 'no-referrer'`, directement au superviseur. Jamais par Next, SignalR ou le Gateway.

**Vérification**
- Tests « sentinelle », y compris sur des corps malformés (champ manquant, mauvais type, JSON invalide, 1 Mo, exception de `mt5.login`) et sur un envoi JS désactivé.
- Le faux mot de passe doit être absent de :
  - les réponses HTTP, stdout, stderr et les logs ;
  - `Logs\` et `MQL5\Logs\` de MT5 ;
  - `%TEMP%` et les sorties console de Next et du superviseur ;
  - les `docker logs` des deux conteneurs ;
  - `Win32_Process` ;
  - les tables `envelopes` et `supervisor_actions`.
- Test négatif **depuis un conteneur** : `curl http://host.docker.internal:<port>/status` renvoie 403.
- En live, c'est toi qui fais tout :
  - tu te connectes à la démo Exness **dans ton propre navigateur**, jamais dans le panneau navigateur de Claude ;
  - le superviseur tourne dans sa propre fenêtre, pas dans un onglet de terminal de Claude ;
  - tu ne tapes jamais le vrai mot de passe dans un shell, une requête SQL ou le chat ;
  - si tu veux une preuve sur le vrai mot de passe, le script `scan_secret.py` le lit par `getpass`, cherche en mémoire et n'affiche que des comptes ;
  - tu vérifies dans MT5 si le mot de passe a été mémorisé (reconnexion automatique au redémarrage).

**Gouvernance** : ADR 0013, avec :
- le modèle de menace : défense contre le réseau, les conteneurs et les navigateurs, pas contre un logiciel malveillant qui tourne sous ton compte ; les dumps de crash peuvent contenir le mot de passe ;
- l'écart assumé « un terminal, des comptes successifs » face à ADR 0010:80.

Plus CLAUDE.md:25, la fiche T13 et les docs.

### I4 : Démarrer et Arrêter depuis l'application, plafond OBSERVE (ADR 0014, volet armement)

**Code**
- Un ledger `execution_sessions`. Le système démarre toujours désarmé, et un Gateway redémarré revient désarmé.
- Méthodes du hub, authentifiées : `ArmExecution`, `DisarmExecution`, `HaltAgent`.
- **Bail** : l'onglet cockpit renouvelle toutes les 10 s, par le chemin navigateur → hub → EA. L'EA se désarme après 30 s sans renouvellement. Fermer l'onglet désarme donc l'agent.
- **Plafond compilé**, deux builds :
  - `TradingOsAgent.mq5`, plafond OBSERVE ;
  - `TradingOsAgentConfirm.mq5`, qui définit le plafond et inclut le cœur, en I6.
- `control.arm` élève jusqu'au plafond. Tout message peut abaisser. Le mode armé ne vit qu'en RAM et revient à OBSERVE sur `OnInit`, `OnDeinit`, une déconnexion, le halt ou `REASON_ACCOUNT`.
- L'EA acquitte chaque `control.arm` et chaque `control.halt`. Le Gateway garde le mode effectif par compte, et c'est ce mode que `SubmitCommand` contrôle.
- **Check-list de pré-vol** calculée côté serveur. Elle vérifie :
  - les quatre permissions ;
  - **aucun EA étranger attaché** ;
  - une seule instance de l'agent ;
  - des ticks de moins de 10 s ;
  - le login de l'EA égal au login du terminal, et présent dans l'allowlist ;
  - un build connu ;
  - la DB disponible ;
  - aucun lockout actif ;
  - aucun UNKNOWN en attente.

  Pour chaque point rouge, elle indique le clic MT5 à faire.
- Interface : `agent-control.tsx`. « Arrêt d'urgence » devient « lockout + halt », avec la mention « ne ferme aucune position ».
- Secours « Attacher l'agent » via `/config` :
  - seulement sans position ouverte ;
  - c'est toi qui fermes MT5, jamais `taskkill` ;
  - preset `.set` sans jeton ;
  - jamais de mot de passe ni `AllowLiveTrading`.

**Vérification**
- Tests : démarrage désarmé ; `arm` au-dessus du plafond refusé ; expiration du bail ; Gateway redémarré désarmé.
- En live, par toi :
  - tu armes et tu désarmes : les résultats sont SIMULATED ;
  - tu fermes l'onglet, ou tu arrêtes le backend : l'EA se désarme en 30 s au plus ;
  - tu poses le halt par le bouton du graphique, backend éteint.

**Gouvernance** : ADR 0014 et ton accord nommé. CLAUDE.md:23 est amendé en : « mode effectif élevable depuis le cockpit par `control.arm`, jamais au-dessus du plafond compilé, seulement sous bail renouvelé par l'onglet ; tout message peut l'abaisser ; OBSERVE à chaque démarrage ».

### I5 : « Fermer toutes les positions » (EA-08), premier appel réel au courtier, sur la démo

**Prérequis dur** : le mode hedging ou netting du compte est lu (I1/I2).

**Code**
- Contrats : les types TypeScript (`lib/domain/execution.ts:151-156`, `lib/contracts/mt5-wire.ts:331-336`) passent de `symbol|null` à `tickets[]` avec `expiresAt`. Les contrats C# correspondants sont créés, avec la constante d'événement et `Mt5WireTranslator.FlattenCloseAll`.
- Méthode du hub `SubmitCloseAll(accountId, tickets[], confirmationToken)`, avec son propre garde.
- `evaluateExitRisk` approuve toute réduction de risque déclenchée par un humain.
- EA : un seul wrapper `SendTradeRequest(kind, …)`.
  - OPEN exige CONFIRM.
  - CLOSE exige la constante `g_allow_flatten`.
  - Le halt ne bloque pas les fermetures.
- `HandleCloseAll`, dans cet ordre :
  1. idempotence ;
  2. login réel dans `InpClosableLogins` ;
  3. expiration de 10 s au plus, **au démarrage de la commande seulement** : une boucle lancée va jusqu'au bout.
  4. pour chaque ticket de la liste que tu as vue : sélection par ticket (on saute s'il a disparu) ; volume courant ; en netting, jamais plus que le volume courant ; UNKNOWN écrit ; envoi ; résultat selon le tableau du §1.5.
- Un **scan des positions après la boucle** calcule l'état final (« X positions restent ouvertes »).
- `InpCloseDryRun`.
- Réconciliation : la position a disparu, ou un `DEAL_ENTRY_OUT` existe. Aujourd'hui, seuls les `DEAL_ENTRY_IN` sont cherchés (:710).
- Persistance : une colonne `kind`, ou une table `close_results`.
- Interface :
  - un dialogue qui sépare les positions Trading OS et les positions manuelles, avec leur P&L ;
  - le résultat par ticket ;
  - le repli « agent injoignable sur ce compte, ferme dans MT5 » ;
  - un avertissement rouge si un EA étranger est actif ;
  - l'option « verrouiller + tout fermer » dans l'arrêt d'urgence ;
  - textes revus dans `kill-switch-button.tsx:13-15,31` et `lockout-ack-banner.tsx:70-73,87`.

**Vérification**
- Tests :
  - le volume réduit entre le dialogue et l'envoi : c'est le volume courant qui part ;
  - en netting, jamais de retournement ;
  - le tableau des codes retour ;
  - le dry-run comparé aux positions de l'observateur ;
  - le décompte d'`OrderSend` comme en I1.
- En live sur la démo, par toi :
  - tu ouvres deux ou trois positions de 0,01, tu cliques : tout est fermé ;
  - on rejoue le même commandId : DUPLICATE ;
  - Algo Trading coupé : 10027 s'affiche ;
  - backend arrêté : le message de repli s'affiche ;
  - une position ouverte après l'affichage du dialogue n'est pas touchée ;
  - la trace de commentaire est vérifiée.

**Gouvernance** : fiche EA-08 et ton accord nommé, avec la révision de la décision du 2026-09-17. CLAUDE.md:22-23 réécrit : wrapper unique, fermeture active, entrées toujours inatteignables. `quality_gates.md` mis à jour.

### I6 : CONFIRM (EA-07) sur la démo Exness, chaque ordre validé par toi

**Code**
- **Origine 1 : le ticket manuel**, voie principale. Au marché, avec SL **et** TP obligatoires côté courtier.
- **Origine 2 : le panneau S01.**
  - Un `proposal_id` et un dédoublonnage par `proposal_key` en UNIQUE.
  - Le R:R et la gate de coût sont recalculés au prix courant.
  - Les N premières propositions sont seulement montrées en OBSERVE : tu contrôles le stop et la cible sur le graphique avant que « Valider » s'active pour cette origine.
- **Dimensionnement** à partir des spécifications courtier que publie l'agent : valeur du tick dans la devise du compte, taille du tick, volume min, max et pas.
  - Elles sont rafraîchies à l'envoi.
  - Le registre statique ne sert plus que de fixture de test.
  - L'ordre est refusé si le lot minimum dépasse le budget.
  - L'EA revérifie volume × distance du stop × valeur du tick face au risque approuvé.
  - Le symbole courtier vient du hello de l'agent.
- **Panneau de validation complet** et **jeton de confirmation** à usage unique, lié au hash de la commande, valable environ 15 s.
- **Barrière serveur indépendante du navigateur** : le Gateway recalcule lui-même :
  - le lockout actif (`RiskTodayRepository.GetActiveLockoutAsync`, :83) ;
  - **T02b à partir de `closed_trades`** ;
  - un plafond de volume par symbole ;
  - un risque au plus égal au budget.

  Il échoue fermé si la DB est indisponible. `risk.lockout.cleared` et `risk.lockout.acknowledged` sortent de la liste blanche de `PublishEvent` (`CockpitHub.cs:30-32`) et passent par une méthode validée côté serveur, qui ne raccourcit jamais une pause T02b.
- **Ce que `SubmitCommand` exige, tout à la fois :**
  - une session confirm armée ;
  - le jeton ;
  - le recalcul du Gateway ;
  - le mode effectif confirm ;
  - un login dans l'allowlist.
- **Fenêtres** : entrée refusée dans les 30 min avant la clôture du vendredi. Après 12:00 New York, refus pour S01 et avertissement pour un ticket manuel. Un bandeau « positions ouvertes sans gestion de sortie active » s'affiche si le Gateway ou l'agent tombe.
- EA :
  - allowlist `InpTradableLogins` ;
  - plancher de perte journalière local ;
  - compteur d'`OrderSend` par jour, très en dessous de 2000 ;
  - refus d'une position opposée ;
  - le code pour l'argent réel reste derrière `#ifdef TRADINGOS_ALLOW_REAL`, qu'aucun build ne définit.

**Vérification**
- Tests :
  - EURUSD, 10 k$, 1 %, SL 5 pips donne 2,00 lots ;
  - une devise de compte autre que l'USD ;
  - propriété : volume × stop × valeur du tick ne dépasse jamais le budget ;
  - un jeton ne sert qu'une fois ;
  - un lockout ou un T02b est refusé côté serveur, même si le client l'a « levé » ;
  - une proposition ne peut être validée qu'une fois.
- En live, par toi : un premier ordre de 0,01 sur EURUSDm, avec SL et TP.
- **Porte de sortie chiffrée**, écrite dans la fiche avant tout résultat :
  - au moins 20 ordres validés ;
  - 0 doublon, 0 ACCOUNT_MISMATCH, 0 UNKNOWN non résolu ;
  - SL et TP sur chaque ordre ;
  - un risque réalisé à ±10 % du risque affiché ;
  - le kill switch testé backend éteint ;
  - chaque refus journalisé ;
  - les trades hors chemin (EXTERNAL_POSITION) comptés à part. Un trade ouvert pendant un lockout actif arrête l'essai.

  **Cette porte mesure la plomberie, pas la rentabilité.**

**Gouvernance** : ADR 0014, volet CONFIRM, qui supprime PAPER. Fiche EA-07, en remplaçant la référence au T04 retiré. D9 et ton accord nommé. Le principe 6 de la charte reste intact.

### I7 : avant tout compte à argent réel (différé, décision séparée)

- Un Risk Engine qui fait foi, dans un worker sur l'hôte qui réutilise `lib/risk`.
- T11 : un terminal portable par compte, qui ne contient que TradingOsAgent.
- Supervision : tâches planifiées que tu enregistres toi-même.
- Revue des six lignes « zéro défaut ».
- T02a et T02b vérifiés en réel.
- Le taux d'accord EA-02, si S01 doit servir.
- Une nouvelle décision nommée, et un build qui définit `TRADINGOS_ALLOW_REAL`.

### I8 : AUTO (optionnel, seulement par l'ADR 0015)

**Contenu**
- Une boucle côté serveur : proposition, Risk Engine, commande, EA.
- La gestion des sorties S01.
- Supervision et watchdog qui pose le halt.

**Porte d'entrée**, avec des seuils écrits avant de voir le moindre résultat :
- N propositions en OBSERVE et un taux d'accord au moins égal au seuil ;
- I6 réussi ;
- les sorties testées ;
- le moteur de risque côté serveur ;
- les tests d'arrêt brutal passés ;
- la démo uniquement.

**Honnêtement :** cette porte mesure l'accord entre la machine et toi, pas la rentabilité. Aucune étape de ce plan ne prouve qu'une stratégie gagne de l'argent : AUTO resterait un pari sur une logique sans historique. Avec S01 tel qu'il est, AUTO n'enverrait probablement rien aujourd'hui. Assouplir les seuils pour le faire trader, c'est précisément la dérive que le plan interdit.

---

## 4. Décisions à prendre nommément

| # | Décision | Options | Recommandation |
|---|---|---|---|
| D1 | Modèle d'identifiants | A : sélecteur sans mot de passe · B : formulaire avec mot de passe facultatif, transmis en mémoire · C : ini · D : statu quo | **B**, avec A par défaut pour les comptes mémorisés, et l'option mot de passe investisseur. C est refusée. |
| D2 | Topologie | Un terminal qui change de compte · un terminal portable par compte (T11) | Un seul terminal pour l'instant. Bascule refusée si session armée, positions ou ordres en attente. T11 avant tout argent réel. |
| D3 | Mécanisme de mode | Plafond compilé + `control.arm` sous bail · armement par bouton sur le graphique uniquement · entrée `InpMode` · `set_mode` sans plafond | **Plafond compilé + `control.arm` sous bail renouvelé par l'onglet.** Le bouton sur le graphique est l'alternative la plus prudente. `InpMode` persiste dans le profil. |
| D4 | Algo Trading | ON en permanence · ON seulement si seul TradingOsAgent est attaché · OFF sauf pendant une session ou une clôture | **ON seulement si le pré-vol ne voit aucun EA étranger.** Toi, tu retires l'EA tiers du profil et tu coupes les imports DLL si rien n'en a besoin. |
| D5 | Accord EA-08 | Maintenant, sur la démo · tous comptes · différer | **Maintenant, démo d'abord**, en révisant la décision du 2026-09-17 |
| D6 | Périmètre de la clôture | Magic seulement · tout le compte · liste de tickets figée au clic | **Liste de tickets affichée**, positions manuelles comprises mais séparées, volume relu à l'envoi |
| D7 | Clôture sous plafond OBSERVE | Oui, via `g_allow_flatten` · seulement avec CONFIRM | **Oui.** Il faut le bouton du terminal **et** la case de l'EA, ce qui retire la barrière du README ; restent la constante et le pré-vol. |
| D8 | Premiers appels réels | La clôture d'abord · les entrées d'abord | **La clôture d'abord** |
| D9 | Préconditions d'EA-07 | Les garder · les redéfinir · les lever | **Les redéfinir** (détail sous le tableau) |
| D10 | Origine et type d'entrée | Ticket manuel et/ou S01 ; marché · ordre limite au CE | **Ticket manuel, au marché, SL et TP obligatoires.** S01 d'abord en observation seule. |
| D11 | Comptes autorisés | Démo Exness · + FTMO · + réel | **Démo Exness seule**, allowlist sur trois couches. FTMO exclu jusqu'à une réponse écrite de FTMO (tiers, positions opposées entre comptes). Pour observer FTMO, mot de passe investisseur saisi dans MT5. |
| D12 | Où le risque fait foi | Navigateur seul · navigateur + recalcul Gateway · worker sur l'hôte | **Navigateur + recalcul Gateway indépendant** pour la démo (lockout, T02b, volume, risque), sans ledger modifiable par le client. Ce n'est pas encore la gate « côté moteur » : le worker vient avant l'argent réel. |
| D13 | Clé du ledger de réglages | Par compte · par firme | **Par compte**, avec migration |
| D14 | PAPER | Démo réelle · SIMULATED · supprimer | **Supprimer** |
| D15 | AUTO | Jamais · derrière une porte mesurable · tout de suite sur la démo | **Derrière une porte (I8), pas construit maintenant.** Le choix t'appartient, par un ADR. Toute question de performance demande un ADR sur 0002/0011. |
| D16 | Forme des accords | Un accord global · un par un, avant le code | **Un par un**, notés dans session-log.md |
| D17 | Démarrage des conteneurs | `restart: unless-stopped` · démarrage par `start-live` | **Par `start-live`**, après vérification que 5433 est libre, à cause de la collision avec `e-commerce-db-1` |

**Détail de D9.** Pour la démo, on exige :
- I0 à I5 faits et les étapes 2 à 4 du README réussies ;
- l'authentification du hub et de l'agent ;
- le recalcul serveur et le dimensionnement par spécifications courtier ;
- la clôture globale vérifiée ;
- T02a et T02b provoqués sur la démo ;
- **au moins N sessions de killzone sans trade ouvert pendant un lockout actif**, mesurées en SQL sur `position_opens` face à `risk_lockouts`.

Le taux d'accord EA-02 et la clôture de la Vague 1 ne s'appliquent qu'à l'argent réel.

Exemples de phrases d'accord :
- « J'approuve l'ADR 0013. »
- « J'approuve l'ADR 0014, volet armement, plafond OBSERVE. »
- « J'autorise EA-08 : close_all via le wrapper OrderSend unique, compte démo Exness d'abord ; je lève la décision du 2026-09-17. »
- « J'autorise EA-07 jusqu'à l'activation de CONFIRM sur le compte démo Exness, préconditions selon D9. »

---

## 5. Risques réels et parades

| Risque | Gravité | Parade |
|---|---|---|
| **Mot de passe** : une vérification live qui le ferait taper dans un shell, en SQL ou dans le chat | Critique | Étape supprimée. Preuves par sentinelle ; `scan_secret.py` optionnel (`getpass`, comptes seulement). |
| **Mot de passe** : fuite vers les enveloppes immuables, les logs, l'argv, l'ini, un écho d'erreur ou une URL (envoi avant hydratation) | Critique | Chemin direct navigateur → superviseur, champ sans `name`, erreurs sans écho, sentinelles sur corps malformés et JS désactivé. Limite assumée : une chaîne Python ne s'efface pas de façon fiable. |
| **Argent** : un EA tiers activé par Algo Trading ON | Critique | Liste des EA attachés, pré-vol bloquant pour l'armement, avertissement sur la clôture. Tu retires l'EA tiers et tu coupes les DLL. |
| **Argent** : une clôture qui retourne une position en netting (volume périmé) | Critique | Volume relu à l'envoi, jamais plus que le volume courant, tests |
| **Argent** : dimensionnement environ 1000× trop grand hors XAUUSD | Critique | Spécifications courtier en direct, contrôle dans l'EA, `InpMaxVolumePerOrder` gardé. Aucune entrée avant que les tests passent. |
| **Argent** : l'EA exécute sous une ancienne identité après une bascule | Critique | Identité tirée d'`ACCOUNT_LOGIN`, allowlist, bascule refusée si armé, positions ou ordres en attente |
| **Sécurité** : hub, port 9765 et superviseur joignables depuis un conteneur, par DNS rebinding ou par le LAN (`next dev`, DB sur 0.0.0.0) | Critique | Jetons partout, contrôle du Host, Origin, liaison sur 127.0.0.1, test négatif depuis un conteneur |
| **Argent** : un lockout levé par un client du hub ; T02b muet onglet fermé | Élevée | Liste blanche réduite, T02b recalculé côté serveur, échec fermé si la DB tombe |
| **Argent** : la clôture ne marche plus après une bascule (agent en refus, Algo Trading coupé) | Élevée | Pré-vol « agent identifié sur le nouveau login », bouton remplacé par « ferme dans MT5 » |
| **Argent** : deux agents attachés (`.ex5` périmé) | Élevée | Verrou d'instance unique, second hello refusé. Tu supprimes l'`.ex5` périmé. |
| **Argent** : une logique sans aucune preuve (S01, étapes 5 à 9 jamais exécutées) | Élevée | Pas d'AUTO, ticket manuel, S01 d'abord observé, aucun assouplissement de seuil |
| **Argent** : une position CONFIRM sans gestion de sortie (Gateway tombé, week-end) | Moyenne | SL et TP obligatoires, fenêtre avant la clôture du vendredi, bandeau |
| **Argent** : clôture partielle (10027, 10045, 10018, requotes) | Élevée | Tableau des codes retour, essais bornés, état final tiré du scan des positions |
| **FTMO** : `trade_mode` inutilisable, tiers, positions opposées entre comptes, plus de 2000 requêtes par jour, compte 511333949 échoué | Élevée | Allowlist de logins, FTMO exclu jusqu'à une réponse écrite, budget de requêtes, mot de passe investisseur dans MT5 |
| **Sécurité** : processus du même utilisateur, dumps de crash, DLL chargées dans terminal64 | Moyenne | Écrit dans l'ADR 0013, pas de faulthandler, imports DLL coupés |
| **Fiabilité** : bugs de chaîne (FILLED classé en rejet, mapper, writer, hello global, BOM) | Élevée | I0 et I1, avec tests |
| **Fiabilité** : environnement arrêté, pas de supervision, collision sur 5433 | Moyenne | `start-live` vérifie et démarre, retour désarmé, supervision en I7 |
| **Vie privée** : `name` et identifiants persistés | Faible | `name` exclu, identifiants listés dans l'ADR, export local uniquement |
| **Gouvernance** : ton accord global pris pour les accords nommés | Moyenne | Un accord par élargissement, noté avant le code |

---

## 6. Ce que Claude fera, et ce qu'il ne fera pas

**Claude fera :**
- rédiger les ADR 0013, 0014 (et 0015 si tu le demandes) et les fiches T13, EA-07 et EA-08, que tu valides ;
- écrire le code et les tests : faux module MetaTrader5, sentinelles, tests négatifs depuis un conteneur, `dotnet test`, vitest, pytest ;
- compiler dans MetaEditor et vérifier l'appel `OrderSend` unique ;
- vérifier en mode mock ;
- lire les logs Experts et Gateway, lancer du SQL en lecture seule et rédiger les rapports d'audit ;
- redémarrer les conteneurs, uniquement avec ton feu vert.

**Claude ne fera pas :**
- **Voir ton mot de passe, le saisir, le coller, le lire, ou tester avec le vrai.** Il n'ouvrira pas `accounts.dat`, `servers.dat`, les lignes Login/Password des ini ni les `.env`. Pendant le test live d'I3, il n'utilisera pas le panneau navigateur ni les outils JS sur /settings, et ne lira pas l'onglet de terminal du superviseur.
- **Cliquer sur un bouton qui passe, valide ou ferme des ordres** : Démarrer ou armer, Valider et envoyer, Fermer toutes les positions, Arrêt d'urgence, halt. Il n'enverra aucun ordre ni aucun `close_all` à un agent en live.
- Changer le compte du terminal, activer Algo Trading ou la case de l'EA, couper les imports DLL, retirer l'EA tiers, supprimer l'`.ex5` périmé, fermer MT5 ou enregistrer des tâches planifiées. Ces gestes t'appartiennent.
- **Présenter S01, ou toute logique non testée, comme rentable.** Il n'inventera pas de stratégie, n'assouplira pas les seuils et n'intégrera pas `Ultimate_ICT_Gold_Scalper_v4.0` sans l'avoir examiné. Claude n'est pas conseiller financier agréé.
- Traiter « je prends la responsabilité de tous les risques » comme l'un des accords nommés.

Tu gardes l'autorité sur toutes ces règles. Une fois informé, tu peux en changer n'importe laquelle. Le dépôt demande seulement que ce soit écrit et nommé avant le code qui en dépend.

**Point de départ.** I0, I1 et I2 ne demandent aucun changement de règle. Pour commencer, dis « lance I0 à I2 ».

---

## Corrections après revue

**Appliquées.** J'ai vérifié chaque point en lecture seule : `docker ps` et `docker inspect`, `CockpitHub.cs:30-32`, `docker-compose.yml:12,50`, `package.json:6`, `appsettings.json:5,8`, `TradingOsAgent.mq5:260,267-277`, `mt5_observer.py:577`, les listings `MQL5\Libraries` et `Experts`, un grep de l'EA tiers, la doc SignalR de Microsoft et la page `mt5.login`.

- **Sécurité :**
  - suppression de la recherche du vrai mot de passe dans la DB et les logs ;
  - jeton sur chaque endpoint et test négatif depuis un conteneur ;
  - Host et Origin, `AllowedHosts`, contrôle sur chaque requête `/hub`, Next lié à 127.0.0.1 ;
  - EA tiers, DLL et liste des EA attachés ;
  - erreurs sans écho ;
  - formulaire sans `name`, envoi après hydratation ;
  - règles sur le panneau navigateur et les onglets de terminal de Claude ;
  - reformulation de CLAUDE.md:25, option mot de passe investisseur ;
  - emplacement et ACL des jetons, filtre `access_token` ;
  - dumps de crash ;
  - authentification de toutes les actions du superviseur ;
  - liste des identifiants persistés.
- **Risque de trading :**
  - Algo Trading et EA tiers ;
  - volume relu à l'envoi et netting ;
  - identité après bascule ;
  - ordres en attente ;
  - lockout modifiable par le client et T02b côté serveur ;
  - instance unique ;
  - honnêteté sur les portes I6 et I8, et sur les étapes 5 à 9 de S01 ;
  - TP obligatoire et fenêtres d'entrée ;
  - codes retour de clôture ;
  - `restart` et port 5433 ;
  - dimensionnement par spécifications courtier ;
  - précondition comportementale dans D9 ;
  - FTMO entre comptes et réponse écrite ;
  - bail renouvelé par l'onglet.
- **Exactitude MT5 :**
  - armement réécrit, avec le mode effectif publié dans le heartbeat ;
  - jamais `INIT_FAILED` ;
  - quatre permissions ;
  - fermeture manuelle de MT5 avant `/config` ;
  - CORS et WebSocket passés en « vérifié » ;
  - base liée à 127.0.0.1 ;
  - recalcul serveur ;
  - `trade_mode` FTMO passé en « supposé » ;
  - `name` exclu ;
  - 10038 et 10039, contrat `tickets[]` ;
  - contrôle `OrderSendAsync`, `CTrade` et `Trade.mqh` ;
  - formulation sur `ChartApplyTemplate` ;
  - citation CLAUDE.md:22-23 et BOM « très probable » ;
  - symbole et dimensionnement tirés du hello ;
  - `server` obligatoire.

**Rejetées ou adaptées :**
- **La clôture n'est pas bloquée par un EA étranger** (adapté). Le refuser n'enlèverait rien, puisque le bouton Algo Trading est déjà ON au moment de fermer, et empêcherait de réduire l'exposition en urgence. Seul l'armement est bloqué ; la clôture affiche un avertissement rouge.
- **D4 « OFF sauf pendant une session ou une clôture »** (adapté). Imposer un clic MT5 avant une clôture d'urgence ralentit le geste au pire moment. Je retiens « ON seulement sans EA étranger », avec le retrait de l'EA tiers par toi.
- **Coupure de 12:00 New York pour toutes les entrées** (adapté). Elle s'applique aux origines S01 ; pour un ticket manuel, c'est un avertissement, car cette règle vient de S01, pas de ta façon de trader.
- **Journalisation du jeton du hub** (nuancé). Le dépôt met déjà `Microsoft.AspNetCore` à `Warning`, donc rien n'est journalisé aujourd'hui. Le filtre et le test restent, comme garde-fou.
- **`middleware.ts` et `next dev -H`** (adapté). Next 16 diffère de ce que je connais (AGENTS.md). Le nom exact du fichier et de l'option est à confirmer dans `node_modules/next/dist/docs/`.
- **`AllowedHosts` incluant `host.docker.internal`** (non retenu). Aucun appelant connu n'utilise ce Host ; je le restreins à `localhost;127.0.0.1`.

