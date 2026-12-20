# Prompt Claude Code — Vague 1

Écrit le 2026-09-05, après le pivot du 2026-09-04. Couvre la session de travail qui commence : **Étape 0** (vérification post-pivot) puis **T01 → T05**. Environ 6 à 9 jours de travail effectif.

Répertoire de travail : `C:\Dev\trading-operating-system\04_code`.

---

## Mode d'emploi

Ce fichier contient deux choses, à utiliser selon le moment.

**Le prompt de lancement** (section suivante) se colle une fois, au début de la session. Il fait le cadrage : il dit à Claude Code ce qu'est le projet, ce qu'il ne doit pas faire, et dans quel ordre avancer. Après ça, la conversation continue normalement.

**Les blocs par étape** (Étape 0, T01 à T05) se collent au fur et à mesure, un par outil. Chaque bloc est autonome : il peut être collé dans une session neuve sans le prompt de lancement. C'est la manière recommandée de travailler — on valide entre chaque outil, et une session qui déraille ne coûte qu'un outil.

Sous chaque bloc, hors du prompt, se trouvent les **critères d'acceptation** : ce que tu vérifies toi-même avant de passer au suivant. Ils ne sont pas dans le prompt exprès — c'est ton contrôle, pas le sien.

---

## Prompt de lancement de session

À coller une fois, au démarrage.

```
Tu reprends le projet Trading Operating System, dans C:\Dev\trading-operating-system\04_code.

Avant toute chose, lis dans cet ordre :
1. .claude/CLAUDE.md
2. context/project/charter.md
3. context/project/state.md
4. context/adr/ en entier (7 ADR courts)
5. context/project/roadmap.md
6. context/product/tools/README.md

Ce projet vient de pivoter le 2026-09-04. Il n'est plus une recherche d'edge
algorithmique : c'est un poste de travail personnel qui automatise, mesure et
fait respecter le process d'un trader intraday. Aucun module ne dit quoi
trader, quand, ni dans quel sens. Le KPI est le taux de conformité au plan,
pas le P&L.

Interdits, sans discussion :
- proposer un backtester, un optimiseur, un générateur de signaux, ou de
  "juste tester rapidement une idée de stratégie" — la recherche d'edge est
  close (ADR 0002) ;
- implémenter une règle de trading dans l'interface plutôt que dans une gate
  du Risk Engine (ADR 0007) ;
- faire produire à un composant IA autre chose qu'une lecture (ADR 0005) ;
- ajouter un appel de trade, où que ce soit. Le mode observe / SIMULATED est
  le seul chemin implémenté.

Piège principal de ce dépôt : réécrire du code qui existe déjà. lib/risk/,
lib/analysis/, lib/domain/, lib/contracts/ et toute la chaîne temps réel sont
écrits, testés et validés en live contre un compte de démonstration réel.
Chaque fiche d'outil nomme les fichiers d'ancrage : lis-les avant de créer
quoi que ce soit.

Plan de la session, dans l'ordre :
- Étape 0 : vérifier que le dépôt compile après les suppressions du pivot.
- T01 : calculateur de taille one-click.
- T04 : ticket pré-trade.
- T02 : lockout comportemental.
- T03 : gate calendrier économique.
- T05 : captures automatiques entrée/sortie.

Cet ordre n'est pas celui des numéros : T04 avant T02 parce que le ticket
alimente les compteurs dont le lockout a besoin.

Méthode pour chaque outil : /outil-start Tnn, tu lis le code d'ancrage, tu
proposes une analyse d'impact et un découpage en incréments, tu attends ma
validation, tu implémentes, tu vérifies avec les gates de
context/governance/quality_gates.md, puis /outil-close Tnn.

Commence par l'Étape 0 et ne va pas plus loin sans mon accord.
```

---

## Ordre de travail, et pourquoi

```
Étape 0  vérifier que le dépôt compile après le pivot        1 j
   ↓
T01      calculateur de taille                          0,5–1 j
   ↓
T04      ticket pré-trade                                    1 j
   ↓
T02      lockout comportemental                            1–2 j
   ↓
T03      gate calendrier économique                        1–2 j
   ↓
T05      captures automatiques                             1–2 j
```

L'ordre n'est pas celui des numéros, et ce n'est pas un détail.

**T01 en premier** parce que c'est le meilleur ratio du catalogue et qu'il ne dépend de rien : la fonction de dimensionnement est déjà écrite et testée, il ne manque que l'interface. Un outil utilisable dès le premier jour change le rapport au projet.

**T04 avant T02** parce que le ticket produit les compteurs de séance dont le lockout a besoin — nombre de trades, séquence de résultats. Construire T02 d'abord obligerait à inventer une source de comptage qu'il faudrait remplacer une semaine plus tard.

**T05 en dernier** parce que c'est le seul qui porte une vraie décision d'architecture à trancher, et qu'elle se tranche mieux une fois que le reste de la vague a montré comment le cockpit est réellement utilisé.

Chaque bloc ci-dessous est autonome : il ouvre par sa propre liste de lecture et peut être collé dans une session neuve, sans le prompt de lancement.

---

## Étape 0 — Vérifier le dépôt après le pivot

Le pivot du 2026-09-04 a supprimé `lib/backtest/`, `lib/strategy/`, les scripts de backtest, la page `/backtests`, `BacktestRepository` et les tables `backtest_*` / `holdout_*` du schéma — **sans que les gates aient pu être exécutées** (le poste où la suppression a été faite n'avait ni `dotnet`, ni `docker`, ni `node_modules`). La vérification statique était propre : 176 imports internes résolus, zéro orphelin, zéro référence `Backtest` côté C#. Mais rien n'a été compilé.

### Prompt

```
Projet : C:\Dev\trading-operating-system\04_code — Trading Operating System.
Lis d'abord .claude/CLAUDE.md, context/project/charter.md et
context/project/state.md.

Le 2026-09-04, une restructuration a supprimé du code sans pouvoir exécuter
les gates. Ta tâche est de vérifier que le dépôt est sain, et de réparer ce
qui ne l'est pas — rien d'autre.

1. Exécute, dans l'ordre, en me montrant la sortie de chacune :
     npm install
     npm run lint
     npx tsc --noEmit
     npm test
     npm run build
     cd backend && dotnet build && dotnet test

2. Pour chaque échec : diagnostique, montre-moi la cause avant de corriger,
   puis corrige au plus près. Ne refactore rien au passage.

3. Attendu : le nombre de tests Vitest a mécaniquement baissé (les tests de
   lib/backtest et lib/strategy sont partis avec le code). Ce n'est pas une
   régression. Dis-moi le nombre obtenu.

4. Vérifie que ces trois éléments ont bien disparu et qu'aucune référence ne
   subsiste : la route /backtests, l'endpoint /api/backtests dans
   backend/src/TradingOs.Host/Program.cs, et les tables backtest_* /
   holdout_* dans backend/src/TradingOs.Persistence/schema.sql.

5. Démarre l'environnement en suivant context/infrastructure/runbook.md
   (docker compose up -d, puis le backend, puis npm run dev avec
   NEXT_PUBLIC_REALTIME_SOURCE=mock). Confirme que /health répond et que le
   cockpit se charge sans erreur console.

6. Fais-moi un compte rendu court : ce qui est vert, ce qui a été corrigé,
   ce qui reste ouvert. Ne commence aucun outil.

Si quelque chose est cassé au point de nécessiter un retour en arrière, la
référence d'avant-pivot est le tag archive/pre-pivot-2026-09-04.
```

### Critères d'acceptation

- Les six commandes passent.
- Le cockpit se charge en mode `mock` sans erreur console.
- `/health` répond `200` avec `db: "ok"`.
- Rien n'a été refactoré au passage — vérifie le diff.

### Après l'étape 0

C'est le bon moment pour supprimer les tables de l'ancienne recherche, qui existent encore dans la base locale :

```sql
DROP TABLE IF EXISTS holdout_attempts, holdout_verdicts,
                     backtest_rejections, backtest_trades, backtest_runs;
```

Sans risque : plus aucun code ne les lit.

---

## T01 — Calculateur de taille one-click

Effort 0,5–1 j · Fiche : `context/product/tools/T01-calculateur-taille.md`

Le meilleur ratio du catalogue. La fonction de dimensionnement existe déjà, est pure et testée. Il ne manque que l'interface.

### Prompt

```
Projet : C:\Dev\trading-operating-system\04_code — Trading Operating System.
Lis d'abord .claude/CLAUDE.md, context/project/charter.md,
context/adr/0001-le-process-est-le-produit.md,
context/adr/0007-risk-engine-point-de-controle.md, puis la fiche
context/product/tools/T01-calculateur-taille.md.

Lance /outil-start T01.

Objectif : un panneau permanent du cockpit qui dimensionne une position à
partir d'un prix d'entrée et d'un stop, visible sans navigation.

AVANT d'écrire une ligne, lis ces fichiers et dis-moi ce que tu y trouves :
  lib/risk/sizing.ts        — evaluateSignalRisk(input: SignalRiskInput): RiskDecision
  lib/risk/sizing.test.ts
  lib/risk/policy.ts        — defaultRiskPolicy(accountId), WARNING_THRESHOLD
  lib/risk/evaluate.ts      — evaluateRiskState(input: RiskEvaluationInput): RiskState
  lib/domain/risk.ts        — RiskPolicy, RiskState, RiskGateResult, RiskDecision
  components/shell/cockpit-shell.tsx
  components/ui/card.tsx, status-pill.tsx

Ne réécris pas evaluateSignalRisk. Le composant l'appelle.

Entrées du panneau : prix d'entrée, prix de stop, compte. Prix de take-profit
optionnel.

Sorties, recalculées à chaque frappe :
  - volume en lots ;
  - risque en devise du compte, et en pourcentage du solde ;
  - distance au stop, en points et en pips ;
  - R cible si un TP est saisi ;
  - part du drawdown quotidien autorisé que ce trade consomme s'il part au
    stop — c'est le chiffre qui manque partout ailleurs, ne le saute pas ;
  - état des gates qui refuseraient ce trade maintenant, en lecture seule.

Deux pièges que j'ai repérés dans sizing.ts et que le panneau doit rendre
visibles plutôt que masquer :

1. Le calcul contient un facteur XAUUSD codé en dur — le commentaire dit
   "1.00 price move on 1.0 lot ≈ 100 USD", et le code fait
   rawVolume = riskUsd / (stopDistance * 100). Appliqué à un autre symbole,
   il donne un résultat faux sans le dire. Le panneau doit soit se limiter
   explicitement à XAUUSD, soit afficher un avertissement franc pour tout
   autre symbole. Choisis, justifie, et note la décision dans la fiche.

2. Le volume est plancher à 0.01 lot :
   approvedVolume = Math.max(0.01, Math.floor(rawVolume * 100) / 100).
   Quand le plancher s'applique, le risque réel DÉPASSE le budget demandé.
   Le panneau doit le signaler explicitement, en affichant le risque réel
   à côté du risque visé. Ne corrige pas sizing.ts pour ça — c'est un
   comportement volontaire de la fonction ; c'est l'affichage qui doit être
   honnête.

Aucun ordre n'est envoyé depuis ce panneau. Il montre les gates, il ne les
contourne pas.

Si evaluateSignalRisk demande des champs qu'un calcul manuel n'a pas
(signalId notamment), écris un adaptateur mince côté composant plutôt que
d'assouplir la fonction pure.

Donne-moi ton analyse d'impact et ton découpage en incréments, puis attends
ma validation.
```

### Critères d'acceptation

- Le panneau est visible depuis n'importe quelle page du cockpit.
- Saisir entrée + stop suffit à obtenir un volume ; rien d'autre n'est obligatoire.
- Le cas « plancher 0.01 lot » est affiché, pas caché.
- Le comportement hors XAUUSD est explicite.
- `lib/risk/sizing.ts` **n'a pas été modifié**.
- Test manuel : une séance sans ouvrir la calculatrice de MT5.

---

## T04 — Ticket pré-trade

Effort 1 j · Fiche : `context/product/tools/T04-ticket-pretrade.md`

Placé en deuxième et non en quatrième : le ticket produit les données dont T02 a besoin pour compter, et il rend T06 presque gratuit plus tard.

### Prompt

```
Projet : C:\Dev\trading-operating-system\04_code — Trading Operating System.
Lis .claude/CLAUDE.md, context/project/charter.md et la fiche
context/product/tools/T04-ticket-pretrade.md.

Lance /outil-start T04.

Objectif : avant l'envoi d'un ordre, un formulaire de quatre champs qui
enregistre POURQUOI le trade est pris, au moment où on le prend.

AVANT d'écrire : lis lib/execution/command-builder.ts,
lib/domain/execution.ts, lib/domain/strategy.ts, lib/domain/primitives.ts et
backend/src/TradingOs.Persistence/schema.sql (tables strategy_signals,
risk_decisions, execution_commands).

Les quatre champs, TOUS en boutons, aucun texte libre obligatoire :
  - setup : liste fermée (fvg, order_block, liquidity_sweep, retest, autre) ;
  - biais : long / short / contre-tendance ;
  - invalidation : le prix qui prouve l'erreur — pré-rempli depuis le stop,
    modifiable ;
  - confiance : 1 à 5.

Contrainte dure : quinze secondes de saisie maximum. Si ta proposition
demande plus, elle sera contournée et l'outil ne sert à rien. Conçois pour
ça, pas pour l'exhaustivité.

Le vocabulaire des setups appartient au domaine : pose-le dans lib/domain/,
pas dans le composant.

Persistance : le ticket doit être rattachable au trade sans intervention.
buildPlaceOrderCommand construit commandId = `cmd-${signal.signalId}` ; la
table execution_commands porte déjà cet identifiant. Propose-moi le schéma
de la table de tickets et la clé de rattachement AVANT de l'implémenter, et
dis-moi ce qui se passe quand un ticket est rempli mais qu'aucun ordre n'est
finalement envoyé — ce cas doit être enregistré, pas perdu.

Ne modifie pas buildPlaceOrderCommand pour y insérer le ticket : le ticket
est en amont, le builder reste pur et dérive uniquement de la RiskDecision.

Donne-moi ton analyse d'impact et ton découpage, puis attends ma validation.
```

### Critères d'acceptation

- Quatre clics et c'est fini. Chronomètre-le vraiment.
- Un ticket rempli sans ordre envoyé est conservé.
- `lib/execution/command-builder.ts` **n'a pas été modifié**.
- Le vocabulaire des setups est dans `lib/domain/`.
- Après 30 trades, l'expectancy par niveau de confiance doit être calculable — vérifie que les données stockées le permettent.

---

## T02 — Lockout comportemental

Effort 1–2 j · Fiche : `context/product/tools/T02-lockout.md`

L'outil qui change le plus une carrière d'intraday. Les gates existent déjà ; ce qui manque, ce sont les compteurs réels, l'horloge et la persistance.

### Prompt

```
Projet : C:\Dev\trading-operating-system\04_code — Trading Operating System.
Lis .claude/CLAUDE.md, context/adr/0007-risk-engine-point-de-controle.md et
la fiche context/product/tools/T02-lockout.md.

Lance /outil-start T02.

Objectif : des verrous durs, configurés à froid, appliqués à chaud, que
l'utilisateur ne peut pas contourner d'un clic en séance.

AVANT d'écrire : lis lib/risk/gates.ts, lib/risk/evaluate.ts,
lib/risk/policy.ts, lib/risk/types.ts, lib/domain/risk.ts et
lib/risk/evaluate.test.ts.

Ce qui existe déjà et qu'il ne faut PAS réécrire : maxTradesGate,
consecutiveLossGate, sessionGate, dailyLossGate, maxDrawdownGate,
openRiskGate, spreadGate, et evaluateRiskState qui dérive
normal / warning / locked.

Ce qui manque vraiment, et c'est tout le travail :

1. Les compteurs réels. Dans RiskEvaluationInput, tradesToday et
   consecutiveLosses sont `number | null`, et valent null en mode observe —
   null veut dire "inconnu", jamais "zéro". Il faut les alimenter pour de
   vrai, depuis les tables d'exécution ou depuis les tickets de T04.
   Propose-moi la source AVANT de l'implémenter, et dis-moi comment tu
   distingues "aucun trade aujourd'hui" de "je ne sais pas".

2. L'horloge de pause. RiskState.lockoutUntil existe dans le domaine et
   evaluate.ts le renvoie toujours à null. C'est exactement le champ à
   remplir : deux pertes consécutives déclenchent une pause de 30 minutes,
   avec un chrono affiché dans le cockpit.

3. La persistance de l'état verrouillé. Recharger la page ne doit rien
   déverrouiller. Propose le mécanisme et sa table AVANT de l'implémenter.

4. Le kill switch manuel : coupe tout, ferme les positions, verrouille.
   Attention : "ferme les positions" est la seule action de cet outil qui
   toucherait au broker. Le dépôt ne contient aucun appel de trade et ne doit
   pas en gagner un ici. Implémente le verrouillage et l'intention de
   fermeture sur le chemin observe / SIMULATED existant, et dis-moi
   explicitement ce qui reste manuel côté MT5.

Règle non négociable (ADR 0007) : un refus est une RiskDecision refusée avec
un motif lisible, sur le chemin RiskDecision → Command → ACK → Report.
Jamais un `disabled` sur un bouton React.

Chaque nouvelle gate est une fonction pure testée en unitaire avant d'être
branchée, comme les sept qui existent.

Limite à ne pas dépasser : tant que MT5 est ouvert à côté, ce verrou est un
ralentisseur, pas un mur. C'est assumé et suffisant. Ne construis pas de
version "mur" avec déverrouillage différé — c'est hors périmètre.

Donne-moi ton analyse d'impact et ton découpage, puis attends ma validation.
```

### Critères d'acceptation

- Un rechargement de page ne déverrouille rien.
- `null` (inconnu) et `0` (aucun trade) sont distingués partout.
- Chaque refus porte un motif lisible et est tracé.
- Aucun appel de trade n'a été ajouté au dépôt — vérifie le diff.
- Chaque nouvelle gate a son test unitaire.

---

## T03 — Gate calendrier économique

Effort 1–2 j · Fiche : `context/product/tools/T03-gate-news.md`

Le stub existe déjà dans `gates.ts` et le champ de configuration existe déjà dans la policy. C'est un remplissage, pas une construction.

### Prompt

```
Projet : C:\Dev\trading-operating-system\04_code — Trading Operating System.
Lis .claude/CLAUDE.md, context/adr/0007-risk-engine-point-de-controle.md et
la fiche context/product/tools/T03-gate-news.md.

Lance /outil-start T03.

Objectif : ne plus jamais se faire sortir par une publication économique
qu'on avait oubliée.

AVANT d'écrire : lis lib/risk/gates.ts, lib/risk/policy.ts,
lib/domain/risk.ts et .env.example.

Deux choses existent déjà et fixent la forme de la solution :
  - newsGate() dans gates.ts est un stub qui ne prend aucun argument. C'est
    le point d'insertion. Change sa signature, ne crée pas une gate parallèle.
  - RiskPolicy.newsBlackoutMinutes vaut 15 dans defaultRiskPolicy. La valeur
    voulue est 30. Modifie le défaut, ne code pas 30 en dur dans la gate.

Source de données : l'API FRED de la Fed de Saint-Louis.
  - endpoint fred/releases/dates ;
  - include_release_dates_with_no_data=true pour obtenir les dates FUTURES ;
  - clé API gratuite, à mettre dans .env.local, jamais dans un commit ;
  - ajoute l'entrée correspondante à .env.example.

Liste blanche de release IDs à figer : CPI, Employment Situation (NFP), PCE,
retail sales, ISM, FOMC. Cette liste EST la classification d'impact — ne va
pas chercher un champ "impact" ailleurs, et n'ajoute pas de source
commerciale. Les scrapers ForexFactory sont écartés explicitement : fragiles
et juridiquement exposés.

Comportement en cas de données absentes — API injoignable, clé invalide,
cache vide : LA GATE REFUSE. Une absence de données ne doit jamais ouvrir le
blackout par défaut. C'est le point le plus important de cet outil ; écris un
test unitaire dédié.

Le cache doit survivre à une coupure réseau. Propose-moi son mécanisme
(fichier local ou table) AVANT de l'implémenter.

Affichage dans le cockpit : "prochaine publication : CPI US dans 1 h 47 —
blackout à 14:00". Permanent, pas dans un onglet.

Ce que FRED ne donne pas : le consensus des analystes. Il ne sert pas à
décider de ne pas trader, donc il est hors périmètre. N'en fais pas une
tâche annexe.

Rappel ADR 0007 : c'est une gate du Risk Engine, pas une règle de stratégie
ni un filtre d'interface.

Donne-moi ton analyse d'impact et ton découpage, puis attends ma validation.
```

### Critères d'acceptation

- Un test unitaire prouve que l'absence de données **refuse**.
- La clé API n'est pas dans le dépôt ; `.env.example` documente son nom.
- `newsBlackoutMinutes` est lu depuis la policy, jamais codé en dur.
- La prochaine publication est visible en permanence dans le cockpit.
- Test réel : lance-le un jour de CPI et vérifie que le blackout tombe à l'heure.

---

## T05 — Captures automatiques entrée / sortie

Effort 1–2 j · Fiche : `context/product/tools/T05-captures-auto.md`

Dernier de la vague, parce que c'est le seul qui ait une vraie décision d'architecture à trancher.

### Prompt

```
Projet : C:\Dev\trading-operating-system\04_code — Trading Operating System.
Lis .claude/CLAUDE.md et la fiche context/product/tools/T05-captures-auto.md.

Lance /outil-start T05.

Objectif : plus une seule capture d'écran prise à la main.

AVANT d'écrire : lis tools/mt5-observer/mt5_observer.py,
tools/mt5-observer/README.md, backend/src/TradingOs.Persistence/schema.sql
(table candles), lib/analysis/sessions.ts, atr.ts, liquidity.ts,
pd-arrays.ts.

Décision à trancher en premier, avant tout code. Deux options :

  A. Rendu maison — le cockpit reconstruit le graphique depuis la table
     candles (les bougies y sont déjà), et l'exporte en image : fenêtre
     centrée sur l'entrée, niveaux de lib/analysis/ superposés, marqueurs
     entrée / stop / TP.

  B. Capture de la fenêtre MT5 — plus fidèle à ce qui était réellement
     affiché, mais dépend de la fenêtre au premier plan, du terminal ouvert
     et de la résolution.

Ma position par défaut est A, pour cette raison : la fidélité au pixel près
n'a aucune valeur, la reproductibilité en a. A fonctionne aussi en rejeu et
reste versionnable. Argumente pour ou contre, tranche avec moi, et écris la
décision dans la fiche avant d'implémenter.

Déclencheurs : événement de fill (entrée) et événement de clôture (sortie).
mt5_observer.py émet déjà ces événements — trouve-les et montre-les-moi
avant de brancher quoi que ce soit.

Rappel : l'observer est en lecture seule et ne contient aucun appel de trade.
N'y ajoute rien qui puisse écrire vers le broker.

Stockage des images : décide entre système de fichiers local et colonne
binaire. En usage strictement personnel, le système de fichiers est
probablement suffisant et plus simple à sauvegarder. Propose, justifie.

Contrainte de non-anticipation (ADR 0004) : l'image ne doit montrer que ce
qui était connu à l'instant capturé. Une capture d'entrée qui laisse voir
des bougies postérieures rend le journal inutilisable pour la revue.

Donne-moi ton analyse d'impact et ton découpage, puis attends ma validation.
```

### Critères d'acceptation

- La décision A ou B est écrite et argumentée dans la fiche.
- Une capture d'entrée ne montre aucune bougie postérieure à l'entrée.
- L'observer n'a gagné aucune capacité d'écriture vers le broker.
- Zéro capture manuelle sur une séance complète.

---

## Clôture de la Vague 1

À coller une fois les cinq outils livrés.

### Prompt

```
Projet : C:\Dev\trading-operating-system\04_code — Trading Operating System.

Les cinq outils de la Vague 1 sont livrés. Clôture la vague :

1. Vérifie que les cinq fiches de context/product/tools/ sont au statut
   "livré", journal complété, avec les décisions réellement prises et les
   alternatives écartées. Une fiche dont le critère de réussite n'est pas
   atteint reste "en cours" — dis-le franchement plutôt que de la clore.

2. Mets à jour context/product/tools/README.md (tableau des statuts).

3. Mets à jour context/project/state.md : ce qui existe désormais, ce qui
   bloque encore, et la prochaine action (T06 — journal auto-alimenté, sauf
   si un deuxième compte prop firm a été ouvert entre-temps, auquel cas T11
   et T12 remontent en tête).

4. Si des décisions d'architecture ont été prises pendant la vague, écris-les
   en ADR dans context/adr/ — ne les laisse pas enterrées dans le journal
   d'une fiche.

5. Relance toutes les gates de context/governance/quality_gates.md et
   montre-moi le résultat.

6. Propose-moi une série de commits cohérents, un par outil, avec des
   messages qui disent ce qui change réellement.

Ne démarre pas T06.
```

### Critère de sortie de vague

Une séance complète tradée en n'utilisant que le cockpit pour dimensionner, armer et journaliser : zéro calculatrice MT5, zéro capture manuelle, zéro ligne de journal écrite à la main.

Tant que cette séance n'a pas eu lieu, la vague n'est pas finie — quel que soit l'état des cases à cocher.

---

## Rappels

### Les gates, à chaque clôture d'outil

```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
cd backend && dotnet build && dotnet test
python -m py_compile tools/mt5-observer/*.py
```

Note : `mt5_observer.py` utilise `except*` (PEP 654), qui demande **Python 3.11 ou plus**. Sur une version antérieure, `py_compile` échoue sur une erreur de syntaxe qui n'en est pas une.

### Environnement

```
docker compose up -d
  → dotnet run --project backend/src/TradingOs.Host        (localhost:5080)
    → python tools/mt5-observer/mt5_observer.py             (Windows, MT5 ouvert)
      → npm run dev  avec NEXT_PUBLIC_REALTIME_SOURCE=backend
```

TimescaleDB écoute sur le port hôte **5433**. Runbook complet : `04_code/context/infrastructure/runbook.md`.

### Pièges de ce dépôt

**Réécrire ce qui existe.** C'est le piège numéro un et il s'est déjà produit. `lib/risk/`, `lib/analysis/`, `lib/domain/`, `lib/contracts/` et toute la chaîne temps réel sont écrits, testés, et validés en live contre un compte réel. Chaque prompt ci-dessus nomme les fichiers à lire en premier — cette liste n'est pas décorative.

**Ressusciter la recherche d'edge.** Une session qui propose « on pourrait vite tester si ce filtre améliore les résultats » a oublié l'ADR 0002. La réponse est non, sans discussion et sans exception.

**Mettre une règle dans l'interface.** Un bouton grisé n'est pas une règle : c'est une suggestion qu'on contourne en rechargeant la page. Toute règle passe par une gate testée du Risk Engine (ADR 0007).

**Confondre `null` et `0`.** Dans tout ce dépôt, `null` veut dire « inconnu » et jamais « zéro ». C'est une convention explicite du moteur de risque, et l'enfreindre produit des verrous qui s'ouvrent silencieusement.

**Les fins de ligne.** Le clone local est en CRLF, l'index git en LF. C'est réglé par `core.autocrlf=true` dans la config locale. Si un `git status` affiche soudain tout le dépôt comme modifié, c'est ce réglage qu'il faut vérifier — **surtout ne pas commiter la différence**.

### Filet de sécurité

Le tag `archive/pre-pivot-2026-09-04` pointe sur `5f23ec6`, l'état exact d'avant le pivot. Tout ce qui a été supprimé y reste lisible.
