# Règles de spread, risque et drawdown déduites de SCALP et de Liquidity Trap

Date : 2026-09-26. Demande de l'utilisateur, mot pour mot : « analyse ces
strategy [The SCALP Trading System, Liquidity Trap Strategy (Marco Trades)]
puis deduis les regle de spread, risk, drawdown, .... ». En cours de route :
« peutit changement ne pas definir de regle de lmite de spread laisser et
s'adapter au regle du broker ».

Rien ici n'est décidé à la place de l'utilisateur. Chaque règle porte son
origine :

- **[SOURCE]** : écrit dans la fiche de la stratégie
  (`C:\Ebrain\06_ENTREPRISES\Trading\03_Idees\01_strategy\Inducement\`) ;
- **[MESURE]** : mesuré le 2026-09-26 sur le terminal MT5, en lecture seule ;
- **[DÉDUCTION]** : calcul ou conséquence logique des deux précédents ;
- **[PROPOSITION]** : suggestion de Claude, à accepter ou non ;
- **[NON SPÉCIFIÉ]** : ni la source ni S01 ne le disent.

Les calculs de drawdown portent sur les chiffres **annoncés** par les
auteurs. Ce n'est pas un backtest : aucune donnée de marché, aucune recherche
de paramètres (ADR 0002). Ils disent ce que ferait l'équité si ces chiffres
étaient vrais, et ce qu'elle ferait si la stratégie n'avait aucun avantage.
Aucun ne dit que S01 est rentable.

## 1. Les deux stratégies : ce qui est règle, ce qui est promesse

### The SCALP Trading System (Waqar Asim)

**Règles utilisables [SOURCE]** : biais et range externe en 1H ; achat
seulement sous 50 % de l'impulsion, vente seulement au-dessus ; POI extrême ou
décisionnel raffiné en 5M ; sweep d'Asia High/Low ou PDH/PDL dans la fenêtre
de session ; déclencheur en 1M ; stop derrière le swing local, 3 à 7 pips ;
cible 1:3 fixe ; break-even dès un BOS interne ; 1 % par trade ; EURUSD et
GBPUSD seulement ; stratégie qualifiée sur 50 trades minimum ; l'ouverture de
Francfort peut être un piège.

**Chiffres annoncés, jamais vérifiés [SOURCE]** : win rate ~50 %, 1 à 4
trades par semaine, ~13 minutes par trade, 2 à 4 % par mois.

**Ces chiffres ne tiennent pas ensemble [DÉDUCTION].** À 50 % de réussite en
1:3, chaque trade rapporte +1 R en moyenne ; à 1 % par trade, cela fait :

| Fréquence | Trades par mois | Rendement impliqué | Win rate impliqué par « 2 à 4 % par mois » |
|---|---|---|---|
| 1 par semaine | 4,3 | +4,3 % | 37 à 48 % |
| 4 par semaine | 17,3 | +17,3 % | 28 à 31 % |

À 4 trades par semaine, le rendement annoncé par l'auteur lui-même correspond
à un win rate au niveau de l'équilibre après coûts (§ 3.1). **Le 50 % est le
chiffre le plus fragile de la fiche : rien ne doit être dimensionné dessus.**

### Liquidity Trap Strategy (Marco Trades)

**Règles [SOURCE]** : jamais d'entrée avant la prise de liquidité ; sweep =
dépassement du niveau puis clôture à l'intérieur ; entrée après confirmation
en LTF ; stop derrière l'extrême de la mèche du sweep, plus un buffer de
spread ; partiels uniquement sur de la liquidité interne, jamais sur un ratio
fixe ; cible finale = liquidité externe opposée ; pas de break-even avant un
partiel et une nouvelle structure ; entrées seulement en killzone ; tout fermé
à 11:55 NY (NY Lunch) ; pas de trade sans liquidité nette, ni après un fort
mouvement directionnel.

**[NON SPÉCIFIÉ]** : pourcentage de risque, win rate, fréquence, drawdown,
plafond de stop. Seule la formule de taille est donnée
(`équité × % / (stop × valeur du tick)`). Contexte : comptes prop firm copiés.

Les sections 5.1 à 5.4 de la fiche (OTE, PO3, SMT, BPR…) sont un glossaire
ICT générique ajouté à la fiche, pas l'enseignement de Marco : aucune règle
n'en est tirée ici. La 5.5 et la section 6 reprennent bien sa gestion.

### Ce que S01 a déjà tranché (fiche S01, 2026-09-11)

| Point | SCALP | Marco | S01 |
|---|---|---|---|
| Stop | 3 à 7 pips derrière le swing local | derrière la mèche du sweep + buffer | mèche + buffer ; plafond « calibré », jamais posé |
| Sortie | 1:3 fixe | partiels sur liquidité interne, cible externe | 50 % au premier de (1:3, liquidité interne), reste vers l'externe |
| Break-even | dès un BOS interne | jamais avant un partiel | après le partiel seulement |
| Fenêtres | 30 min avant l'ouverture jusqu'à +1 h | killzones | killzones |
| Risque | 1 % | non donné | 1 %, 0,5 % en ré-entrée ; **0,1 % sur le compte réel** (utilisateur, 2026-09-26) |

## 2. Mesures du 2026-09-26

### Correction : le relevé du 2026-09-12 ne mesurait pas une séance

`tools/mt5-observer/spread_log.jsonl` contient 3 684 relevés pris le samedi
2026-09-12, de 01:14 à 10:00 UTC, avec **une seule** cotation bid/ask par
symbole : marché fermé, cotation figée du vendredi soir. Le « EURUSDm 2,0 pips
sans variation sur 9 h, killzone de Londres comprise » (session-log,
2026-09-26) et le « GBPUSDm 3,8 pips » ne sont pas des spreads de séance.

### Spreads de séance, depuis l'historique de ticks du courtier [MESURE]

Démo Exness-MT5Trial9 (seul compte ouvert dans le terminal), du 2026-08-31 au
2026-09-25, 20 jours ouvrés, un relevé par minute :
`tools/mt5-observer/spread_history.py` (lecture seule).

| Fenêtre (heure de New York) | EURUSDm | GBPUSDm | XAUUSDm |
|---|---|---|---|
| Killzone Londres 02:00–05:00 | 0,8 pip dans 100 % des minutes | 1,0 pip | 0,26 $ (pics 0,34 à 0,48 $) |
| 05:00–07:00 | 0,8 | 1,0 | 0,26 $ |
| Killzone NY AM 07:00–10:00 | 0,8 | 1,0 (un pic à 2,8 à 08:30) | 0,26 $ (un pic à 2,00 $ à 08:30) |
| 10:00–12:00 | 0,8 | 1,0 | 0,26 $ (pic 0,58 $) |
| Rollover 16:55–18:00 | médiane 3,8 pips, max 12,4 | médiane 5,5, max 16,9 | pause de cotation |

Les autres données du courtier, lues au même moment : commission 0 sur les 22
deals du compte (12 EURUSDm, 10 XAUUSDm), donc un modèle Standard ; exécution
au marché (`MARKET`) ; stops level 0, freeze level 0 ; lot minimum 0,01, pas
0,01.

**Limite de la mesure.** Un flux de démo à spread fixe ne dit rien des
variations d'un compte réel. La même commande, lancée une fois MT5 ouvert sur
le compte réel, donne sa mesure (§ 5, point 8).

**Trouvé en chemin.** `resolve_broker_symbol("XAUUSD")` de `log_spread.py`
retient `XAUUSD247m`, le contrat coté 24 h sur 24 (2,90 $ de spread le
week-end), et non `XAUUSDm` : c'est l'ambiguïté que `symbols-broker.md`
laissait ouverte. `spread_history.py` exige donc le nom exact et liste les
candidats sinon.

## 3. Règles déduites

### 3.1 Spread

**Décision de l'utilisateur** : pas de plafond fixe par symbole ; s'adapter
aux conditions du courtier.

**Lecture de Claude, à confirmer** : la seule règle liée au spread reste la
porte de coût de S01, qui s'adapte déjà d'elle-même :
`c = (spread lu en direct + commission) / distance du stop ≤ 0,25`,
évaluée à la décision **et au remplissage** (S01, étape 8). Aucun nombre fixe,
seulement un rapport au stop. La retirer changerait S01.

Ce qu'elle donne avec le spread mesuré (0,8 pip, commission 0) [DÉDUCTION] :

| Stop (pips) | c | R réel d'un 1:3 | Win rate d'équilibre |
|---|---|---|---|
| 3,0 | 0,267 — refusé | 2,16 | 31,7 % |
| 3,2 | 0,250 | 2,20 | 31,2 % |
| 5,0 | 0,160 | 2,45 | 29,0 % |
| 7,0 | 0,114 | 2,59 | 27,9 % |

- **Plancher de stop** = (spread + commission) / 0,25 : 3,2 pips aujourd'hui.
  Les stops de 3 pips du SCALP sont refusés. À 1,2 pip de spread, le plancher
  passerait à 4,8 pips : c'est ainsi que la règle « s'adapte au courtier ».
- **Ce qui remplace le plafond fixe dans les cas extrêmes** : le rollover
  (jusqu'à 12 pips sur EURUSD) tombe hors des fenêtres, et S01 est à plat
  avant 12:00 NY ; les pics d'annonce (08:30 NY) sont couverts par le blackout de T03
  (30 min sur le profil réel) ; au-delà, la porte refuse seule — à 2 pips de
  spread, un stop de 7 pips donne c = 0,29.
- **Buffer du stop** : un stop de vente se déclenche sur l'ask, donc il doit
  se tenir au-dessus de la mèche (tracée en bid) d'au moins le spread
  courant. Le buffer fixe d'1 pip de `scripts/run-setup-detection.ts:52`
  couvre 0,8 pip ; sur un spread variable, il doit valoir
  max(1 pip, spread lu). [DÉDUCTION]
- **L'agent actuel (I1) refuse tout ordre sur un symbole sans valeur**
  (`SPREAD_LIMIT_MISSING`). En attendant son remplacement par le contrôle
  relatif, une valeur large qui ne bride rien suffit pour les étapes 2 à 6 du
  README, par exemple `EURUSDm=0.01,XAUUSDm=10` : sans effet sur le trading
  tant que `g_mode` est figé à OBSERVE. À retirer quand le contrôle relatif
  arrive. [PROPOSITION]

### 3.2 Risque par trade

[SOURCE] SCALP 1 % ; Marco, formule seulement ; S01 1 % et 0,5 % en
ré-entrée. Utilisateur : 0,1 % sur le compte réel. (Les valeurs du code,
`lib/accounts/real.ts` — 1 %, 6 trades —, ne sont pas encore les siennes :
I7.)

- **Taille coût compris** [DÉDUCTION] :
  `lots = 0,001 × solde / ((stop + spread + commission) × valeur du pip par lot)`.
  Sans cela, la perte réelle vaut 0,1 % × (1 + c), jusqu'à 0,125 %.
- **Ré-entrée** : 0,05 %, le rapport de S01. [DÉDUCTION]
- **Arrondi vers le bas** au pas de 0,01 ; sous 0,01 lot, refus — jamais
  vers le haut. Capital minimum pour trader à 0,1 % [DÉDUCTION] :

  | Symbole, stop | Perte pour 0,01 lot | Capital minimum |
  |---|---|---|
  | EURUSD, 3,2 pips + 0,8 | 0,40 $ | 400 $ |
  | EURUSD, 7 pips + 0,8 | 0,78 $ | 780 $ |
  | XAUUSD, 1 $ + 0,26 | 1,26 $ | 1 260 $ |
  | XAUUSD, 5 $ + 0,26 | 5,26 $ | 5 260 $ |

  Avec un petit capital, l'arrondi réduit le risque réel : à 1 000 $, un stop
  de 5 pips (5,8 avec le spread) donne 0,017 lot, arrondi à 0,01, soit 0,058 %.
- **Volume maximal par ordre, dérivé du capital** [PROPOSITION] : 0,1 % sur
  le plus petit stop admis (4 pips coût compris) donne `capital / 40 000` lot
  sur EURUSD — 0,25 lot pour 10 000 $. La barrière de l'agent
  (`InpMaxVolumePerOrder = 1.0`) correspond à un capital de 40 000 $ : sur un
  compte plus petit, elle laisse passer une taille plusieurs fois trop grande.
  C'est la seule limite qui arrête un ordre démesuré **avant** qu'il parte ;
  les pertes du jour et totale n'agissent qu'après. Tant que
  `lib/risk/sizing.ts` surdimensionne d'environ 1000 fois hors XAUUSD (à
  corriger en I6), elle compte plus que toutes les autres.

### 3.3 Perte maximale du jour

[SOURCE] SCALP et Marco : rien (contexte prop firm : 5 % chez FTMO).
Utilisateur : 5 %.

- **Pire journée légitime** [DÉDUCTION] : pertes × 0,1 %. À 4 trades (ce que
  S01 produit au plus en marche normale, § 3.6) : 0,4 % ; à 7 : 0,7 % (0,88 %
  si le coût n'est pas dans la taille). **5 % ne peut être atteint que par un
  dysfonctionnement** (taille fausse, stop absent, gap) : c'est un filet, pas
  une limite de stratégie. Toute valeur au-dessus de 0,7 % joue ce même rôle ;
  la valeur choisie fixe seulement ce qu'un dysfonctionnement peut coûter
  avant d'être arrêté. Environ 1 % s'il doit mordre plus tôt ; 5 % reste
  cohérent comme filet. [PROPOSITION]
- **Conflit à trancher** [DÉDUCTION] : l'ADR 0015 écrit que la perte du jour
  suspend l'autonomie « jusqu'au jour de trading suivant, sans clic » ;
  T02c (2026-09-17, `lib/risk/lockout.ts:100`) exige un accusé pour lever
  tout verrou non chronométré — perte du jour, nombre de trades, kill switch.
  À 0,1 % par trade, atteindre la limite signale un dysfonctionnement ; se
  relancer seul le lendemain le laisserait recommencer. [PROPOSITION] Ce qui
  arrive en marche normale se lève seul (pause sur pertes consécutives, fin de
  séance) ; ce qui ne peut venir que d'un dysfonctionnement (perte du jour,
  perte totale, 7 trades atteints) attend l'accusé de l'utilisateur avant de
  relancer l'autonomie. Cela amende le « sans clic » de l'ADR 0015.

### 3.4 Perte maximale totale et drawdown

Utilisateur : 10 % du capital de référence — **encore vide dans Settings** :
sans lui, le plancher des 10 % glisse avec le solde au démarrage.

**À 0,1 % par trade, 10 % = 100 R.** Drawdown maximal en R, 200 000 tirages,
perte = −1 R, gain = 2,45 R (stop de 5 pips à 0,8 pip de spread, équilibre à
29 %) [DÉDUCTION] :

| Trades | Win rate | Médiane | p95 | p99 | P(≥ 20 R) | P(≥ 50 R) |
|---|---|---|---|---|---|---|
| 50 | 50 % (annoncé) | 5,0 R | 9,0 R | 11,7 R | 0,0 % | 0 % |
| 50 | 29 % (équilibre) | 11,2 R | 22,4 R | 27,8 R | 9,2 % | 0 % |
| 200 | 50 % | 7,0 R | 11,7 R | 14,6 R | 0,0 % | 0 % |
| 200 | 40 % | 10,8 R | 18,7 R | 23,8 R | 3,3 % | 0 % |
| 200 | 29 % | 24,0 R | 47,2 R | 58,9 R | 66,1 % | 3,5 % |

Même sans aucun avantage, 200 trades n'atteignent presque jamais 100 R. Comme
la perte du jour, les 10 % ne détectent pas une stratégie qui ne marche pas :
ils protègent d'un dysfonctionnement.

- **Arrêt de stratégie exprimé en R** [PROPOSITION] : suspendre l'autonomie,
  accusé requis, si le drawdown depuis le plus haut atteint 20 R (2 % du
  capital à 0,1 %). Si les chiffres du SCALP étaient vrais, cela n'arriverait
  presque jamais sur 200 trades (0 % à 50 %, 3 % à 40 %) ; sans avantage,
  deux fois sur trois.
- **Revue à 50 trades autonomes**, l'échantillon du SCALP [PROPOSITION] :
  moins de 20 gagnants sur 50, et l'autonomie reste coupée jusqu'à la décision
  de l'utilisateur. Ce seuil sépare un win rate de 50 % de l'équilibre à 29 %
  avec environ 6 % d'erreur dans chaque sens. C'est aussi le moment où S01
  prévoit de recaler le seuil de `c`.

Ni l'un ni l'autre ne choisit un paramètre d'après des résultats
(ADR 0002) : ils arrêtent, ils n'optimisent rien.

### 3.5 Pertes consécutives

[SOURCE] Aucune valeur chiffrée ; SCALP : ni FOMO ni revenge trading ; Marco :
« s'asseoir sur ses mains ». Code actuel : au seuil de la politique (3 dans
`real.ts`), pause de 30 min qui se lève seule (T02b).

Probabilité d'au moins une série de k pertes [DÉDUCTION] :

| Trades | P(perte) | k = 6 | k = 8 | k = 10 |
|---|---|---|---|---|
| 50 | 0,50 (SCALP annoncé) | 31,5 % | 8,4 % | 2,0 % |
| 50 | 0,71 (équilibre) | 91,0 % | 63,7 % | 36,4 % |
| 200 | 0,50 | 80,1 % | 32,0 % | 9,0 % |

Une série de 6 pertes arrive une fois sur trois en 50 trades, même si le
SCALP dit vrai. Une règle de pertes consécutives qui couperait l'autonomie
plus d'une journée se déclencherait en marche normale. [PROPOSITION] Garder
la pause de T02b, et compter par jour : 2 pertes de suite dans la journée,
fin de journée.

### 3.6 Nombre de trades et de positions

Utilisateur : 7 trades par jour et 7 positions (lecture de Claude, à
confirmer).

- [SOURCE] SCALP : 1 à 4 trades par **semaine**. Marco : l'inactivité est la
  compétence clé. S01 : une direction par jour, EURUSD seul, deux killzones.
- [DÉDUCTION] En marche normale : au plus 4 trades par jour (2 killzones ×
  1 setup + 1 ré-entrée), au plus 2 positions (un reste de Londres encore
  ouvert quand NY AM commence). 7 et 7 ne brident jamais S01 : ce sont des
  bornes contre l'emballement. Plus serrées (4 et 2), elles arrêtent un ordre
  dupliqué au 3e au lieu du 8e.
- [DÉDUCTION] **Incohérence** : la barrière locale de l'agent,
  `InpMaxOpenPositions = 3`, compte toutes les positions du terminal,
  manuelles comprises. Aujourd'hui la limite effective est 3, pas 7.
- [PROPOSITION] Alerte de dérive : plus de 8 trades dans une semaine — le
  double du haut de fourchette du SCALP — veut dire que la machine prend plus
  que la méthode ne produit.

### 3.7 Horaires

- **Entrées** : killzone de Londres 02:00–05:00 et killzone NY AM
  07:00–10:00, heure de New York. [SOURCE Marco ; S01 ; utilisateur]
- **SCALP, plus étroit, non repris par S01** [SOURCE] : de 30 min avant
  l'ouverture à +1 h (Londres ≈ 02:30–04:00 NY) ; l'ouverture de Francfort
  (02:00–03:00 NY) est décrite comme un piège. À décider : exclure ou non la
  première demi-heure de la killzone de Londres.
- **Sortie** : tout fermé à 11:55 NY [SOURCE Marco ; S01 dit « avant
  12:00 »]. Conséquence : à plat chaque jour bien avant le rollover
  (17:00 NY) — jamais de swap, jamais ses spreads.
- **Annonces** : blackout de T03 ; les seuls pics mesurés en killzone
  tombent à 08:30 NY, l'heure des publications américaines.
- **[NON SPÉCIFIÉ]** Durée de vie d'un ordre limite en attente (S01 : « délai
  de retest dépassé → ordre purgé », sans valeur). Les 13 minutes du SCALP
  sont une durée de trade, pas un délai d'ordre.

### 3.8 Stop, cible, sortie

- **Stop** : au-delà de la mèche du sweep, buffer ≥ spread lu. [SOURCE ×2,
  DÉDUCTION]
- **Plancher** : (spread + commission) / 0,25 — 3,2 pips aujourd'hui.
  [DÉDUCTION]
- **Plafond** : SCALP 7 pips ; Marco aucun ; S01 « calibré », jamais posé
  (`maxStopDistance` n'est pas passé par `run-setup-detection.ts`). Sans
  plafond, c'est la porte R:R qui borne (cible à 3 stops nets au moins). À
  décider.
- **Cible et sorties** : R net ≥ 3 vers la liquidité externe ; régime hybride
  de S01 inchangé.
- **Glissement** [DÉDUCTION] : sur un stop de 3,2 à 7 pips, 1 pip de
  glissement alourdit la perte de 14 à 31 %. En exécution au marché — le mode
  de ce courtier —, la documentation MQL5 indique que l'écart toléré
  (`deviation`, `InpMaxSlippagePoints` de l'agent) n'est pas appliqué ;
  non vérifié ici, aucun ordre n'ayant encore tourné. Il n'y a donc pas de
  borne : il faut mesurer. [PROPOSITION] Journaliser le glissement de chaque
  sortie sur stop et l'ajouter au coût de `c` à la revue des 50 trades.

## 4. Récapitulatif

| Règle | Sources | Déduction | Valeur de l'utilisateur | État |
|---|---|---|---|---|
| Spread | SCALP : sensibilité ; Marco : buffer | pas de plafond fixe ; porte de coût c ≤ 0,25 à la décision et au remplissage ; plancher de stop 3,2 pips | « s'adapter au broker » | lecture à confirmer |
| Risque par trade | SCALP 1 % ; S01 1 % | 0,1 % coût compris ; ré-entrée 0,05 % ; refus sous 0,01 lot | 0,1 % | cohérent |
| Volume par ordre | — | capital / 40 000 lot (EURUSD) | agent : 1,0 lot | à aligner sur le capital |
| Perte du jour | — (FTMO 5 %) | pire jour légitime 0,4 à 0,7 % : filet | 5 % | cohérent comme filet ; conflit ADR 0015 / T02c |
| Perte totale | — | 100 R : filet ; arrêt de stratégie à 20 R proposé | 10 % | capital de référence manquant |
| Pertes consécutives | psychologie seulement | séries de 6 à 8 normales ; 2 dans la journée = fin de journée proposé | — | à décider |
| Trades par jour | SCALP 1 à 4 par semaine | ≤ 4 | 7 | borne large |
| Positions | — | ≤ 2 | 7 (agent : 3) | à aligner |
| Fenêtres | Marco : killzones ; SCALP plus étroit | killzones ; Francfort à décider | killzones | cohérent |
| Sortie forcée | Marco 11:55 NY | 11:55 NY | — | cohérent |
| Plafond de stop | SCALP 7 pips | à poser ou non | — | à décider |
| Revue | SCALP 50 trades | < 20 gagnants sur 50 : arrêt, proposé | — | à décider |

## 5. Décisions demandées à l'utilisateur

**Validé le 2026-09-26**, mot pour mot : « je valide tes decisions ».
Lecture de Claude : là où l'analyse proposait une valeur, c'est elle qui
est retenue ; là où elle posait seulement la question, rien n'est décidé.

| Point | État |
|---|---|
| 1. Spread | validé : porte de coût de S01 seule, à la décision et au remplissage |
| 2. Capital de référence | **en attente** : valeur de l'utilisateur |
| 3. Positions et trades | validé : 2 positions, 4 trades par jour ; `InpMaxOpenPositions=2` dans `ea1.set` |
| 4. Perte du jour | validé : levée par accusé ; 5 % gardé (l'analyse ne tranchait pas le pourcentage) |
| 5. Arrêts de stratégie | validé : 20 R, revue à 50 trades |
| 6. Plafond de stop 7 pips | **ouvert** : l'analyse ne tranchait pas |
| 7. Demi-heure de Francfort | **ouvert** : l'analyse ne tranchait pas |
| 8. Spread du compte réel | **en attente** : mesure à faire sur le compte réel |

Les autres propositions sont retenues avec elles : taille coût compris,
ré-entrée à 0,05 %, refus sous 0,01 lot, buffer du stop = max(1 pip,
spread), 2 pertes de suite dans la journée = fin de journée, alerte au-delà
de 8 trades par semaine, glissement journalisé. ADR 0015 amendé en
conséquence.

Les questions, telles qu'elles avaient été posées :

1. Spread : confirmer la lecture (porte de coût de S01 seule, à la décision
   et au remplissage).
2. Capital de référence du compte réel (Settings).
3. Positions : 7 (et relever la barrière de l'agent) ou 2 à 3 ; trades par
   jour : 7 ou 4.
4. Perte du jour : 5 % ou environ 1 % ; levée automatique le lendemain
   (ADR 0015) ou après accusé (T02c).
5. Arrêt de stratégie à 20 R et revue à 50 trades : oui ou non.
6. Plafond de stop EURUSD à 7 pips : oui ou non.
7. Première demi-heure de la killzone de Londres (Francfort) : exclue ou non.
8. Spread du compte réel : ouvrir MT5 sur le compte réel, puis, depuis
   `04_code` :
   `python tools\mt5-observer\spread_history.py --symbols EURUSDm XAUUSDm --start 2026-08-31 --end 2026-09-26`
   (lecture seule ; n'affiche ni login ni nom ; si les suffixes diffèrent sur
   ce compte, le script liste les candidats).

## 6. Ce que cela change dans le code — rien n'est fait

- ADR 0015 : ligne « spread maximal par symbole » ; « sans clic » selon la
  décision 4.
- Agent (I6/I7) : `SPREAD_LIMIT_MISSING` remplacé par le contrôle relatif
  `c ≤ seuil`, calculé depuis le stop de la commande ; `InpMaxVolumePerOrder`
  et `InpMaxOpenPositions` alignés sur les décisions 2 et 3.
- Risk Engine côté serveur (I6) : taille coût compris, refus sous le lot
  minimum, correction du ×1000, gate de spread relative à la place du plafond
  de 40 points, pertes consécutives comptées par jour.
- `scripts/run-setup-detection.ts` : buffer du stop = max(1 pip, spread lu) ;
  `maxStopDistance` selon la décision 6.
