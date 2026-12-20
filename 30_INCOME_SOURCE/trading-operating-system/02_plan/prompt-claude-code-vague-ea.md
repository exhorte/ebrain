# Prompt Claude Code — Vague EA

Écrit le 2026-09-12, après l'interview de cadrage du 2026-09-11. Couvre la
construction de l'agent d'exécution MT5 et de la stratégie S01, **jusqu'au mode
CONFIRM uniquement** : Phase 0 puis EA-01 → EA-07. Environ 11 à 19 jours de
travail effectif.

Répertoire de travail : `C:\Dev\trading-operating-system\04_code`.

Ce fichier ne remplace pas `prompt-claude-code-vague-1.md`, qui reste la
référence pour la clôture de la Vague 1 — repoussée, pas annulée.

---

## Mode d'emploi

Identique à celui de la Vague 1.

**Le prompt de lancement** se colle une fois, au début de la session. Il fait le
cadrage : ce qu'est le projet aujourd'hui, ce qui vient de changer, ce que Claude
Code ne doit pas faire.

**Les blocs par phase** se collent au fur et à mesure, un par phase. Chaque bloc
est autonome : il ouvre par sa propre liste de lecture et peut être collé dans
une session neuve. C'est la manière recommandée — on valide entre chaque phase,
et une session qui déraille ne coûte qu'une phase.

Sous chaque bloc, hors du prompt, se trouvent les **critères d'acceptation** :
ton contrôle, pas le sien. Ils ne sont pas dans le prompt exprès.

**Ce qui change par rapport à la Vague 1** : à partir d'EA-05, le dépôt contient
pour la première fois du code capable de passer un ordre réel. Les blocs
correspondants portent des garde-fous que les blocs T01–T05 n'avaient pas besoin
d'avoir. Ne les allège pas.

---

## Prompt de lancement de session

À coller une fois, au démarrage.

```
Tu reprends le projet Trading Operating System, dans
C:\Dev\trading-operating-system\04_code.

Avant toute chose, lis dans cet ordre :
1. .claude/CLAUDE.md
2. context/project/charter.md
3. context/project/state.md
4. context/adr/ en entier (11 ADR courts — les 0009, 0010 et 0011 sont
   récents et cadrent précisément ce que tu vas construire)
5. context/product/tools/S01-strategie-sweep-aligne.md
6. context/project/roadmap.md
7. context/product/tools/README.md

Contexte. Ce projet a pivoté le 2026-09-04 : il n'est plus une recherche
d'edge algorithmique, c'est un poste de travail personnel qui automatise,
mesure et fait respecter le process d'un trader intraday. Le KPI est le taux
de conformité au plan, pas le P&L.

Ce qui vient de changer, le 2026-09-11 : l'ADR 0010 autorise le Trading OS à
émettre des ordres d'exécution réels, à travers un agent MT5 qui n'est
qu'un exécutant. La phrase "aucun appel de trade n'existe dans ce dépôt",
encore présente dans le README et la charte, deviendra fausse en EA-05 — tu
la corrigeras à ce moment-là, pas avant.

Interdits, sans discussion :
- proposer un backtester, un optimiseur, un générateur de signaux, ou de
  "juste tester rapidement une idée" — la recherche d'edge est close
  (ADR 0002). Le banc de replay autorisé par l'ADR 0011 vit dans un dépôt
  séparé et ne calcule aucune métrique de performance ;
- implémenter une règle de trading dans l'interface plutôt que dans  une gate
  du Risk Engine (ADR 0007) ;
- faire produire à un composant IA autre chose qu'une lecture (ADR 0005) ;
- écrire un appel de trade ailleurs que dans l'agent MQL5, et ailleurs que
  derrière le protocole d'exécution ;
- implémenter un mode AUTO, ou un raccourci qui permettrait d'y arriver par
  configuration. La progression s'arrête à CONFIRM. Le passage à AUTO
  exigera un ADR qui supersède le 0010 ;
- porter lib/analysis/ en C# ou en MQL5 (ADR 0004, ADR 0009).

Piège principal de ce dépôt : réécrire du code qui existe déjà. lib/risk/,
lib/analysis/, lib/domain/, lib/contracts/ et toute la chaîne temps réel
sont écrits, testés et validés en live contre un compte de démonstration
réel. La fiche S01 nomme les fichiers d'ancrage : lis-les avant de créer
quoi que ce soit.

Deuxième piège, propre à cette vague : la stratégie S01 est la formalisation
d'un process humain existant, pas un candidat issu d'une optimisation. Si tu
te surprends à vouloir "améliorer" une règle, ajuster un seuil pour qu'il
marche mieux, ou mesurer si une variante serait plus rentable — arrête-toi et
dis-le moi. C'est exactement la dérive que l'ADR 0002 interdit.

Plan de la session, dans l'ordre :
- Phase 0 : mesurer le spread réel et résoudre les préalables. Aucun code
  de production.
- EA-01 : détection S01 en TypeScript pur, testée, sans exécution.
- EA-02 : mode OBSERVE et mesure du taux d'accord machine/humain.
- EA-03 : protocole d'exécution et machine à états, sans MQL5.
- EA-04 : profils de compte, modèle de coût, registre de symboles.
- EA-05 : agent MQL5.
- EA-06 : réconciliation.
- EA-07 : mode CONFIRM.

Méthode pour chaque phase : /outil-start EA-nn, tu lis le code d'ancrage, tu
proposes une analyse d'impact et un découpage en incréments, tu attends ma
validation, tu implémentes, tu vérifies avec les gates de
context/governance/quality_gates.md, puis /outil-close EA-nn.

La fiche d'une phase s'écrit AVANT de coder (ADR 0006). Si la fiche n'existe
pas encore, ta première tâche de la phase est de l'écrire et de me la faire
valider.

Commence par la Phase 0 et ne va pas plus loin sans mon accord.
```

---

## Ordre de travail, et pourquoi

```
Phase 0  préalables et mesure du spread                    0,5 j
   ↓
EA-01    détection S01, pur TypeScript                     2–3 j
   ↓
EA-02    mode OBSERVE + taux d'accord                      1–2 j
   ↓
EA-03    protocole d'exécution et machine à états          1–2 j
   ↓
EA-04    profils de compte, coût, symboles                 1–2 j
   ↓
EA-05    agent MQL5                                        3–5 j
   ↓
EA-06    réconciliation                                    1–2 j
   ↓
EA-07    mode CONFIRM                                      1–2 j
```

Deux phases lancent une horloge qui tourne en jours calendaires, pas en jours de
travail. Elles passent donc en premier.

**Phase 0 en premier** parce que le seuil de la porte de coût dépend du spread
réellement constaté, aux heures exactes où la stratégie travaille. Cette mesure
demande plusieurs séances. Elle ne peut pas être rattrapée plus tard : plus tôt
elle démarre, plus tôt le seuil est calibrable.

**EA-02 en troisième** pour la même raison : le taux d'accord machine/humain se
mesure sur un échantillon de séances. Tant que la détection ne tourne pas en
OBSERVE, aucune donnée ne s'accumule. Tout ce qui suit peut se construire pendant
que cette collecte tourne en fond.

**EA-01 avant tout le reste du code** parce que c'est la seule partie entièrement
pure : pas de réseau, pas d'exécution, pas de risque. Elle se teste sur des
séquences de bougies construites à la main et ne peut rien casser.

**EA-05 tard** parce que c'est la première surface capable de passer un ordre, et
qu'elle se conçoit mieux une fois le protocole figé. Écrire du MQL5 avant d'avoir
arrêté les contrats reviendrait à les découvrir depuis le mauvais bout.

**EA-07 en dernier**, et sous condition : le mode CONFIRM ne s'active que lorsque
la barrière de sécurité listée dans son bloc est franchie en totalité.

---

## Phase 0 — Préalables et mesure

Aucun code de production dans cette phase. On mesure, on résout, on sécurise.

Trois choses à régler, dont une seule est vraiment urgente : le spread. La fiche
S01 pose une porte de coût dont le seuil est provisoirement à 0,25, posé et non
dérivé. Il ne pourra être calibré qu'avec des données réelles, prises aux heures
où la stratégie travaille.

### Prompt

```
Projet : C:\Dev\trading-operating-system\04_code — Trading Operating System.
Lis d'abord .claude/CLAUDE.md, context/project/state.md et
context/product/tools/S01-strategie-sweep-aligne.md, section "Portes de
viabilité" et section "À vérifier avant de coder".

Cette phase ne produit aucun code de production. Trois tâches.

TÂCHE 1 — Journaliser le spread réel.

L'observer Python (tools/mt5-observer/mt5_observer.py) est déjà connecté à
MT5, en lecture seule, et validé en live. NE LE MODIFIE PAS.

Écris à côté un script autonome et jetable :
  tools/mt5-observer/log_spread.py

Il se connecte à MT5 exactement comme l'observer, échantillonne toutes les
5 secondes pour EURUSD et GBPUSD, et écrit une ligne par échantillon dans un
fichier JSONL local (pas dans TimescaleDB, pas sur le fil SignalR, pas via
les contrats — c'est une mesure jetable, pas une donnée de domaine) :

  { "ts": "<ISO UTC>", "symbol": "...", "bid": ..., "ask": ...,
    "spread_points": ..., "spread_pips": ... }

Contraintes :
  - lecture seule stricte, aucun appel d'ordre, aucune écriture MT5 ;
  - aucune dépendance nouvelle ; stdlib + MetaTrader5 uniquement ;
  - il doit tourner en parallèle de l'observer sans interférer ;
  - résout le nom de symbole côté broker, qui peut porter un suffixe.

Écris aussi un petit script d'analyse qui lit le JSONL et sort, par symbole
et par tranche horaire de 15 minutes en heure de New York : spread médian,
p90, p99, et le maximum. Ce sont les tranches d'ouverture de Londres et de
New York qui m'intéressent — c'est là que la stratégie travaille et c'est là
que le spread s'élargit.

TÂCHE 2 — Résoudre les suffixes de symboles.

Depuis MT5, liste les symboles réellement disponibles correspondant à
EURUSD, GBPUSD et XAUUSD sur ce terminal, avec leur nom exact, leur digits,
leur point, leur tick value et leur volume minimum. Écris le résultat dans
context/domain/symbols-broker.md. C'est la base du registre de symboles
d'EA-04.

TÂCHE 3 — Pousser les tags d'archive.

Les tags archive/pre-pivot-2026-09-04 et archive/pivot-commits-2026-09-04
existent en local mais ne sont pas sur GitHub — vérifié le 2026-09-11.
Ils portent l'ancien lib/backtest/. Vérifie, et si c'est confirmé,
pousse-les. Montre-moi la commande avant de l'exécuter.

Ne commence aucune phase de code. Compte rendu court à la fin.
```

### Critères d'acceptation

- `log_spread.py` tourne en parallèle de l'observer sans perturber le flux live.
- `mt5_observer.py` n'a pas été modifié — vérifie le diff.
- Le JSONL se remplit, et le script d'analyse sort des chiffres par tranche
  horaire.
- `context/domain/symbols-broker.md` existe et contient les vrais noms de
  symboles avec leurs caractéristiques.
- `git ls-remote --tags origin` montre les deux tags d'archive.

### Après la Phase 0

Laisse tourner `log_spread.py` pendant au moins cinq séances complètes avant de
prétendre calibrer le seuil de `c`. Les phases suivantes n'attendent pas : elles
se construisent pendant que la mesure s'accumule.

---

## EA-01 — Détection S01, en TypeScript pur

Effort 2–3 j · Fiche : `context/product/tools/S01-strategie-sweep-aligne.md`

La partie la plus sûre de toute la vague : pas de réseau, pas d'exécution, pas
d'ordre. Des fonctions pures qui prennent des bougies et rendent une proposition
de setup, ou rien.

### Prompt

```
Projet : C:\Dev\trading-operating-system\04_code — Trading Operating System.
Lis d'abord .claude/CLAUDE.md, context/project/charter.md,
context/adr/0002-fin-de-la-recherche-d-edge.md,
context/adr/0007-risk-engine-point-de-controle.md, puis la fiche complète
context/product/tools/S01-strategie-sweep-aligne.md.

Lance /outil-start EA-01.

Objectif : implémenter la détection de la séquence S01 en TypeScript pur et
testé. Aucune exécution, aucun ordre, aucune modification du Risk Engine.

AVANT d'écrire une ligne, lis ces fichiers et dis-moi ce que tu y trouves
déjà, et ce qui manque réellement :
  lib/analysis/          — swings, structure, liquidité, PD arrays, sessions, ATR
  lib/domain/            — le modèle de domaine et ses conventions
  lib/contracts/         — les read models et snapshots
  lib/risk/policy.ts     — defaultRiskPolicy
  lib/risk/sizing.ts     — evaluateSignalRisk

Une grande partie de la séquence S01 est de l'assemblage de lib/analysis/,
pas du neuf. Je veux ta cartographie avant ton code : pour chacune des neuf
étapes de la fiche, dis-moi si la brique existe, si elle existe partiellement,
ou si elle manque.

Crée ensuite lib/setup/ — une fonction pure par étape, une par fichier, avec
son fichier de test :

  bias.ts            biais H4/D1, BOS/CHoCH validé en clôture de corps
  dealing-range.ts   range 1H, external high/low, équilibre 50 %
  liquidity.ts       PDH/PDL, Asia H/L, EQH/EQL, et la cible opposée
  sweep.ts           dépassement + réintégration dans la même bougie
  displacement.ts    MSS en corps + FVG non comblé + corps ≥ 1,5 × ATR(14)
  poi.ts             FVG du déplacement, sinon OB/Breaker d'origine, et le CE
  stop.ts            au-delà de la mèche du sweep + buffer de spread
  gates.ts           porte de coût et porte R:R
  proposal.ts        assemble le tout et rend SetupProposal | null

NE CRÉE PAS lib/strategy/. C'est le nom qu'a supprimé l'ADR 0002 ; le
réutiliser laisserait croire à une réintroduction de la recherche d'edge.
lib/setup/ est le nom retenu, il est dans la fiche.

Sur la porte de coût, la formule est dans la fiche :
  c = coût aller-retour ÷ distance SL
  R_réel = (R_nominal − c) / (1 + c)
Le coût est le spread lu en direct plus la commission du compte. Le seuil est
un paramètre, provisoirement 0,25. Ne le code pas en dur : il vient du profil
de compte (EA-04). En attendant, expose-le comme paramètre avec cette valeur
par défaut.

Tests : sur des séquences de bougies construites à la main, pas sur des
données de marché. Chaque fonction doit avoir au moins un cas qui passe, un
cas qui échoue de justesse, et le cas piège correspondant :
  - sweep : la bougie qui dépasse SANS réintégrer (c'est une cassure, pas un
    sweep — doit rendre null) ;
  - displacement : la cassure par la mèche seule, corps en deçà (doit rendre
    null) ;
  - poi : le FVG dont un corps a clôturé au-delà du CE (invalidé) ;
  - gates : le stop très serré dont le coût dépasse le seuil (refusé).

Ces quatre cas sont les erreurs qui coûtent de l'argent en réel. Je veux les
voir testés explicitement.

Aucune fonction de lib/setup/ ne lit l'horloge, le réseau, ou un état global.
Tout entre par les arguments. C'est ce qui les rend testables et rejouables.

Donne-moi ta cartographie et ton découpage en incréments, puis attends ma
validation.
```

### Critères d'acceptation

- `lib/setup/` contient neuf modules purs, chacun avec ses tests.
- Les quatre cas pièges sont testés explicitement et passent.
- Aucune fonction ne lit l'horloge, le réseau ou un état global.
- `lib/analysis/`, `lib/risk/`, `lib/domain/` **n'ont pas été modifiés** — vérifie
  le diff.
- `lib/strategy/` n'existe pas.
- Gates vertes : `npm run lint`, `npx tsc --noEmit`, `npm test`, `npm run build`.
- La fiche S01 a son journal complété avec les décisions prises en route.

---

## EA-02 — Mode OBSERVE et taux d'accord

Effort 1–2 j

C'est l'instrument de mesure, pas un écran de signaux. La distinction compte :
ce panneau existe pour comparer la machine à toi, pas pour te dire quoi faire.

### Prompt

```
Projet : C:\Dev\trading-operating-system\04_code — Trading Operating System.
Lis .claude/CLAUDE.md, context/product/tools/S01-strategie-sweep-aligne.md
section "Critère de réussite", context/adr/0011-banc-de-replay.md, et
context/product/tools/T05-captures-auto.md.

Lance /outil-start EA-02.

Objectif : faire tourner la détection S01 en continu sur le flux live, en
mode OBSERVE, et mesurer l'écart entre ce que la machine propose et ce que je
trade réellement.

Aucune exécution. Aucun ordre. Aucun bouton qui envoie quoi que ce soit.

AVANT d'écrire : lis comment T05 capture les entrées et sorties
(journal.position.opened, journal.trade_closed, la table trade_captures et la
table closed_trades), parce que c'est déjà la source de "ce que j'ai
réellement tradé". Ne construis pas un second mécanisme de détection de mes
trades : il existe.

À construire :

1. Un service qui évalue la séquence S01 à chaque nouvelle bougie M1 sur
   EURUSD et GBPUSD, pendant les fenêtres horaires uniquement, et persiste
   chaque proposition dans une nouvelle table setup_proposals : horodatage,
   symbole, sens, niveau balayé, prix d'entrée, stop, cible, c, R:R attendu,
   et l'étape exacte à laquelle la séquence s'est arrêtée quand elle n'aboutit
   pas. Ce dernier champ est le plus utile : il dit POURQUOI la machine n'a
   rien proposé.

2. Un panneau cockpit qui affiche les propositions de la séance en cours et
   l'étape de blocage de celles qui n'ont pas abouti.

3. Une vue de rapprochement : pour une période donnée, mettre en regard les
   propositions et mes trades réels (depuis closed_trades), et classer chaque
   ligne en :
     - PROPOSÉ_ET_PRIS
     - PROPOSÉ_ET_REFUSÉ
     - PRIS_SANS_PROPOSITION
   Le troisième cas est le plus important : c'est là que la stratégie codée
   diverge de la mienne.

Le rapprochement se fait par symbole et par fenêtre de temps, avec une
tolérance que tu me proposeras — un trade pris trois minutes après une
proposition sur le même niveau est le même trade.

N'affiche AUCUNE métrique de performance : ni P&L, ni win rate, ni espérance,
ni courbe. L'ADR 0011 est explicite et ce panneau n'y échappe pas. Ce qui est
mesuré est l'accord, pas la rentabilité.

Écris la fiche EA-02 avant de coder, et fais-la moi valider.
```

### Critères d'acceptation

- Une table `setup_proposals` se remplit pendant les fenêtres de session.
- L'étape de blocage est renseignée pour chaque séquence qui n'aboutit pas.
- La vue de rapprochement produit les trois classes.
- Aucune métrique de performance nulle part dans le panneau.
- Aucun chemin d'exécution n'a été ajouté — vérifie qu'aucun appel d'ordre
  n'existe.
- Gates vertes, y compris `dotnet build` et `dotnet test` si le service est côté
  .NET.

### Après EA-02

Laisse tourner. Le critère de réussite de S01 demande un échantillon de séances.
Les phases suivantes se construisent pendant ce temps.

---

## EA-03 — Protocole d'exécution et machine à états

Effort 1–2 j

Des contrats et une machine à états. Aucun MQL5, aucun réseau, aucun ordre. La
partie qui décide de la robustesse de tout le reste.

### Prompt

```
Projet : C:\Dev\trading-operating-system\04_code — Trading Operating System.
Lis .claude/CLAUDE.md, context/adr/0004-contrats-de-domaine.md,
context/adr/0007-risk-engine-point-de-controle.md,
context/adr/0010-execution-agent-mt5.md, context/realtime/mt5_wire_protocol.md
et context/realtime/event_contracts.md.

Lance /outil-start EA-03.

Objectif : figer le contrat entre le Trading OS et l'agent MT5, et la machine
à états d'une commande. Rien d'autre. Pas de MQL5, pas de réseau, pas
d'exécution.

AVANT d'écrire : lis lib/execution/ et lib/contracts/ en entier, et
backend/src/TradingOs.Contracts/. Le chemin
RiskDecision → Command → ACK → Report existe déjà et son idempotence a été
validée en live. Tu l'étends, tu ne le remplaces pas. Dis-moi ce qu'il couvre
déjà avant de proposer quoi que ce soit.

À produire :

1. context/execution/protocol.md — le contrat versionné, messages OS → EA et
   EA → OS, avec pour chacun son schéma exact et ses invariants.

2. context/execution/state-machine.md — la machine à états d'une commande :
     COMMAND_CREATED → RISK_APPROVED → SENT_TO_MT5 → RECEIVED →
     VALIDATING → EXECUTING → EXECUTED → RECONCILED
   plus REJECTED, EXPIRED, FAILED, CANCELLED, UNKNOWN.
   Pour chaque transition : ce qui la déclenche, ce qui est persisté, et ce
   qui se passe si le processus meurt juste après.

3. context/execution/safety.md — les barrières locales de l'agent et leur
   raison d'être.

4. lib/contracts/execution/ en TypeScript, avec les miroirs C# dans
   backend/src/TradingOs.Contracts/. Une seule source de vérité, deux
   représentations — la convention du dépôt (ADR 0004).

Trois exigences non négociables, qui viennent de l'ADR 0010 :

- Toute commande porte un commandId unique, un accountId, une protocolVersion
  et un expiresAt. Une commande rejouée avec le même commandId retourne le
  résultat précédent ; elle ne produit JAMAIS une seconde position.

- L'état UNKNOWN est de premier ordre, pas un cas d'erreur. Si le lien meurt
  entre l'envoi et l'accusé, la commande passe en UNKNOWN et le système
  n'a le droit que de réconcilier. Un rejeu automatique depuis UNKNOWN est
  interdit par construction, pas par convention — je veux que le type rende
  la faute impossible à écrire.

- Une commande dont l'accountId ne correspond pas à celui de l'agent est
  rejetée avec ACCOUNT_MISMATCH. Jamais exécutée "au mieux".

Tests : la machine à états se teste entièrement en mémoire. Je veux voir les
transitions interdites testées comme telles — une tentative de passer de
UNKNOWN à EXECUTING doit échouer dans un test.

Écris la fiche EA-03 avant de coder. Donne-moi ton analyse d'impact sur
l'existant, puis attends ma validation.
```

### Critères d'acceptation

- Les trois documents `context/execution/` existent et sont précis au niveau du
  schéma.
- Contrats TS et miroirs C# alignés, aucune divergence.
- Les transitions interdites sont testées et échouent.
- Le rejeu d'un même `commandId` est testé et rend le résultat précédent.
- Aucun code MQL5, aucun appel réseau, aucun appel d'ordre.
- Gates vertes des deux côtés.

---

## EA-04 — Profils de compte, modèle de coût, registre de symboles

Effort 1–2 j

Ce qui rend FTMO et le compte réel différents sans un seul `if (ftmo)` dans le
code.

### Prompt

```
Projet : C:\Dev\trading-operating-system\04_code — Trading Operating System.
Lis .claude/CLAUDE.md, context/adr/0007-risk-engine-point-de-controle.md,
context/adr/0010-execution-agent-mt5.md, context/domain/risk_ftmo.md,
context/domain/symbols-broker.md (écrit en Phase 0), et
context/product/tools/S01-strategie-sweep-aligne.md section "Portes de
viabilité".

Lance /outil-start EA-04.

Objectif : faire du compte un objet de domaine de première classe, porteur de
sa politique de risque, de son modèle de coût et de son profil d'exécution.

AVANT d'écrire : lis lib/risk/policy.ts en entier. defaultRiskPolicy(accountId)
existe et est appelée à plusieurs endroits, dont le panneau de sizing T01.
Ta première tâche est de me dire où, exactement, et ce qui casse si la policy
devient multiple. Je ne veux pas de surprise en T01.

À construire, lib/accounts/ :
  Account             id, type, broker, plateforme, devise, capital initial
  AccountType         prop | real
  AccountEnvironment  terminal, instance d'agent, magic number
  RiskProfile         risque par trade, perte quotidienne, perte max,
                      risque ouvert max, trades par jour, pertes consécutives
  CostModel           spread attendu par symbole, commission par lot,
                      seuil de c
  ExecutionProfile    mode (OBSERVE | PAPER | CONFIRM), symboles autorisés,
                      volume max, positions max, spread max

Deux profils concrets, en configuration et non en code :
  - FTMO : modéliser les règles par type de challenge, pas un couple
    5 %/10 % figé. La structure doit distinguer 1-step et 2-step, et pour le
    2-step les phases Challenge et Verification. Ne devine aucun chiffre :
    laisse les valeurs en configuration et documente d'où elles doivent
    venir. Je les renseignerai depuis la source officielle.
  - Réel : ses propres valeurs, plus strictes côté perte quotidienne.

Et lib/market/symbols/ : le registre canonique ↔ broker. Le domaine ne parle
que d'EURUSD ; c'est le registre qui sait que ce terminal l'appelle
EURUSDm. Aucun nom spécifique à un broker ne doit remonter dans le domaine.

Branche ensuite le CostModel sur la porte de coût d'EA-01 : le seuil de c
cesse d'être un paramètre par défaut et devient une propriété du compte.

Contrainte de l'ADR 0007 : rien de ce que tu construis ici ne décide. Le
profil fournit des bornes au Risk Engine ; c'est lui qui refuse.

Écris la fiche EA-04 avant de coder. Analyse d'impact sur T01 en premier,
puis attends ma validation.
```

### Critères d'acceptation

- `defaultRiskPolicy` a été étendue sans casser T01 — le panneau de sizing
  fonctionne toujours.
- Les règles FTMO sont structurées par type et par phase, avec les valeurs en
  configuration et non devinées.
- Le registre de symboles isole complètement les noms broker du domaine.
- Le seuil de `c` vient du compte.
- Gates vertes.

---

## EA-05 — Agent MQL5

Effort 3–5 j

**La première fois que ce dépôt contient du code capable de passer un ordre
réel.** Le bloc est plus long que les autres exprès.

### Prompt

```
Projet : C:\Dev\trading-operating-system\04_code — Trading Operating System.
Lis .claude/CLAUDE.md, context/adr/0010-execution-agent-mt5.md EN ENTIER,
context/execution/protocol.md, context/execution/state-machine.md,
context/execution/safety.md, et tools/mt5-observer/README.md.

Lance /outil-start EA-05.

Objectif : écrire l'agent d'exécution MQL5, sous
tools/mt5-execution-agent/TradingOsAgent.mq5.

C'est la première fois que ce dépôt contient du code capable de passer un
ordre réel. Lis d'abord ces trois contraintes, elles priment sur tout le
reste du bloc.

CONTRAINTE 1 — L'agent ne décide rien.
Aucune stratégie, aucun signal, aucune analyse, aucun indicateur, aucun
paramètre de décision. Il ne sait pas pourquoi il exécute. S'il perd le
backend, il ne prend aucune initiative autre que protéger le compte. Si tu
te surprends à vouloir lui faire "attendre un meilleur prix" ou "ajuster
l'entrée", tu es en train d'écrire une stratégie dans l'agent — arrête.

CONTRAINTE 2 — Le mode est une barrière physique, pas un réglage.
L'agent lit un mode : OBSERVE, PAPER ou CONFIRM. En OBSERVE et en PAPER,
l'appel OrderSend n'est pas seulement contourné : il ne doit pas être
atteignable. Structure le code pour que le chemin d'exécution réel soit
inaccessible hors CONFIRM, et pas juste derrière un if. AUTO n'existe pas.

CONTRAINTE 3 — Jamais deux positions.
Un commandId déjà vu retourne son résultat mémorisé. Persiste cette
correspondance sur disque, pas en mémoire : l'agent redémarre, MT5 redémarre,
le terminal plante. Si tu ne peux pas garantir qu'un rejeu ne produit pas une
seconde position, l'agent ne doit pas exécuter du tout.

Responsabilités, et rien d'autre :
  connect          s'annonce, négocie la version de protocole
  heartbeat        état du compte, du terminal, du symbole
  receive          reçoit une commande
  validate         barrières locales, ci-dessous
  execute          OrderSend, uniquement en CONFIRM
  acknowledge      RECEIVED, VALIDATING, ACCEPTED, REJECTED, EXECUTED, FAILED
  report           positions, ordres, solde, equity, marge, heure serveur
  reconcile        répond aux demandes de réconciliation

Barrières locales, dernière ligne de défense (jamais une décision) :
  - whitelist stricte de symboles ;
  - volume maximum par ordre ;
  - positions simultanées maximum ;
  - stop-loss obligatoire : une commande sans SL est rejetée ;
  - spread maximum au moment de l'exécution ;
  - kill switch local, qui fonctionne même backend injoignable ;
  - accountId de la commande ≠ compte du terminal → REJECTED,
    ACCOUNT_MISMATCH ;
  - magic number propre à l'environnement, pour distinguer les positions
    gérées par le Trading OS des positions manuelles.

Contrainte FTMO à respecter dès l'écriture : l'agent doit être orienté
événement, pas tick. Ne modifie pas un stop à chaque tick. FTMO surveille
l'hyperactivité serveur. Une modification de stop se déclenche sur un
événement significatif, pas sur une variation de prix.

Livre aussi tools/mt5-execution-agent/README.md : installation, paramètres,
mode d'emploi, et la procédure de vérification en OBSERVE.

Découpe le travail en incréments testables séparément : connexion et
heartbeat d'abord, puis réception et accusés, puis validation locale, puis
exécution — l'exécution en dernier, et seulement une fois que tout le reste
est vérifié en OBSERVE contre un compte de démonstration.

Donne-moi ton découpage, puis attends ma validation. Ne passe à l'incrément
d'exécution qu'avec mon accord explicite.
```

### Critères d'acceptation

- Le chemin `OrderSend` est **structurellement** inaccessible hors CONFIRM — lis
  le code toi-même, ne te contente pas de la réponse.
- La correspondance `commandId → résultat` survit à un redémarrage de l'agent et
  du terminal. Teste-le en tuant le processus.
- `ACCOUNT_MISMATCH` testé contre un vrai second compte, pas simulé.
- Le kill switch local fonctionne backend éteint.
- Aucune modification de stop déclenchée par un tick.
- Les incréments connexion / accusés / validation ont tourné en OBSERVE contre le
  compte de démonstration avant que l'exécution ne soit écrite.
- `README.md` et `charter.md` corrigés : la phrase « aucun appel de trade n'existe
  dans ce dépôt » est devenue fausse, elle doit disparaître.

---

## EA-06 — Réconciliation

Effort 1–2 j

Ce qui distingue un vrai système d'exécution d'un EA.

### Prompt

```
Projet : C:\Dev\trading-operating-system\04_code — Trading Operating System.
Lis .claude/CLAUDE.md, context/execution/state-machine.md,
context/adr/0010-execution-agent-mt5.md, et la session du 2026-09-05 dans
context/project/session-log.md — la revue T05 qui décrit deux bugs
d'identification de position déjà rencontrés sur ce projet.

Lance /outil-start EA-06.

Objectif : résoudre l'état UNKNOWN sans jamais rejouer un ordre, et traiter
les positions qui n'ont pas été ouvertes par le Trading OS.

Lis d'abord la revue T05 du 2026-09-05. Elle documente deux pièges déjà payés
sur ce projet :
  - la clé de position : identifier (POSITION_IDENTIFIER), pas ticket. Les
    deux coïncident dans le cas courant et divergent sur les opérations de
    service côté broker ;
  - le trade ouvert-et-fermé entre deux sondages, invisible au diff.
Les deux se reposent à l'identique ici, en pire : cette fois une erreur
d'identification peut réconcilier une commande avec la mauvaise position.

À construire :

1. Résolution d'UNKNOWN. Le système interroge MT5, cherche une position ou un
   deal portant le magic number de l'environnement et la trace du commandId,
   et conclut. Trois issues seulement : trouvé et exécuté, trouvé et rejeté,
   introuvable après N tentatives — ce dernier cas remonte à l'humain et ne
   se résout pas tout seul. Aucun rejeu automatique, jamais.

2. Détection des positions externes. Une position sans le magic number de
   l'environnement est une position manuelle. Elle est marquée
   EXTERNAL_POSITION, comptée dans l'exposition et le risque, et jamais
   gérée comme une position du Trading OS. Propose-moi le comportement par
   défaut entre IGNORE, WARN et BLOCK_NEW_TRADES, avec ton raisonnement — je
   tranche.

3. Rapprochement périodique : ce que le Trading OS croit détenir contre ce
   que MT5 détient réellement. Toute divergence est journalisée et visible
   dans le cockpit. Une divergence silencieuse est un défaut, pas un cas
   limite.

Teste la mort du processus au pire moment : entre OrderSend et l'accusé.
Je veux voir ce test.

Écris la fiche EA-06 avant de coder, puis attends ma validation.
```

### Critères d'acceptation

- `identifier` est utilisé partout où une position est clé — pas `ticket`.
- Le test « mort entre `OrderSend` et l'accusé » existe et passe.
- Aucun chemin ne permet un rejeu automatique depuis `UNKNOWN`.
- Les positions manuelles sont détectées et comptées dans l'exposition.
- Une divergence de rapprochement est visible dans le cockpit.

---

## EA-07 — Mode CONFIRM

Effort 1–2 j

La dernière phase, et la seule qui soit conditionnelle.

### Prompt

```
Projet : C:\Dev\trading-operating-system\04_code — Trading Operating System.
Lis .claude/CLAUDE.md, context/adr/0010-execution-agent-mt5.md,
context/adr/0007-risk-engine-point-de-controle.md,
context/product/tools/T04-ticket-pretrade.md et
context/product/tools/T02-lockout.md.

Lance /outil-start EA-07.

Objectif : le mode CONFIRM — le Trading OS prépare un ordre complet, je le
valide explicitement, l'agent l'exécute.

AVANT d'écrire : lis comment T04 présente le ticket pré-trade et comment T02a
présente le kill switch. La validation d'un ordre doit ressembler à ce qui
existe, pas introduire un troisième vocabulaire d'interface.

À construire :

1. Le panneau de validation : une proposition S01 complète — symbole, sens,
   volume, entrée, stop, cible, risque en devise et en pourcentage, c, R:R
   après coût, et l'état des gates du Risk Engine. Deux actions : valider,
   refuser. Un refus est journalisé avec son motif.

2. La barrière : aucune commande n'atteint l'agent sans une validation
   humaine explicite et horodatée. Pas de validation par défaut, pas de
   délai qui vaut acceptation, pas de "valider tout".

3. L'échelle de modes : OBSERVE → PAPER → CONFIRM. Le changement de mode est
   une action délibérée, journalisée, et jamais persistée comme valeur par
   défaut au redémarrage — au démarrage, le système est en OBSERVE.

4. La revérification au remplissage : le spread peut s'être élargi entre la
   proposition et l'exécution. La porte de coût est réévaluée juste avant
   l'envoi ; si elle ne passe plus, la commande est annulée et je suis
   prévenu. C'est le cas courant aux ouvertures de session, pas le cas rare.

Rappel de l'ADR 0010 : AUTO n'existe pas et ne doit pas être atteignable par
configuration. Si ton implémentation de l'échelle de modes rend AUTO
exprimable, refais-la.

Écris la fiche EA-07 avant de coder, puis attends ma validation.
```

### Critères d'acceptation

- Aucune commande n'atteint l'agent sans validation humaine horodatée.
- Le système démarre en `OBSERVE`, toujours, quel que soit le mode précédent.
- `AUTO` n'est pas exprimable dans le type des modes.
- La porte de coût est réévaluée avant l'envoi, et le refus est visible.
- Un refus humain est journalisé avec son motif.

### Barrière avant d'activer CONFIRM sur un compte réel

Ne l'active pas tant que les six lignes suivantes ne sont pas vraies. Elles
viennent de l'ADR 0010 et du brief du 2026-09-11.

- 0 erreur de réconciliation sur la période d'essai.
- 0 ordre dupliqué.
- 0 `ACCOUNT_MISMATCH` non détecté.
- 0 `SYMBOL_MISMATCH` non détecté.
- 0 contournement du Risk Engine.
- 0 échec de kill switch, backend éteint compris.

Et deux conditions qui ne viennent pas de l'agent mais du projet :

- **T02a et T02b ont tourné contre un vrai terminal MT5.** Le kill switch et le
  lockout cessent d'être des aides à la discipline pour devenir de la sécurité
  d'exécution. Ils n'ont jamais été vérifiés en réel. C'est la dette de la
  Vague 1, et elle devient bloquante ici.
- **Le taux d'accord d'EA-02 est connu**, sur un échantillon de séances que tu
  as jugé suffisant. Sans lui, rien ne dit que la stratégie codée est la tienne.

---

## Gates, à chaque fin de phase

Depuis `04_code` :

```
npm run lint
npx tsc --noEmit
npm test
npm run build
cd backend && dotnet build && dotnet test
python -m unittest discover tools/mt5-observer
```

Le détail est dans `context/governance/quality_gates.md`. Une phase ne se clôt
pas avec une gate rouge.

## Convention de commit

Un commit par phase, message au format des commits existants :

```
feat(EA-0n): <ce que ça fait, en une ligne>

<pourquoi, et les décisions prises en route>

Gates verts : npm run lint, tsc --noEmit, npm test (N), npm run build,
dotnet build, dotnet test (N), python -m unittest (N).
```

## Si une session déraille

Chaque bloc est autonome. Ouvre une session neuve, recolle le bloc de la phase,
et reprends. N'essaie pas de récupérer une session qui a commencé à réécrire du
code existant ou à proposer des variantes de stratégie — c'est plus rapide de
repartir du bloc.

Le point de retour en arrière est le dernier commit de phase close. La référence
d'avant la vague EA est le dernier commit de la Vague 1,
`feat(T05): captures automatiques entrée/sortie`.
