---
type: research
status: in-progress
domain: trading
question: "Que décrit chaque note du dossier 07_trading_strategy, classé par domaine et sans redondance ?"
source: "8 notes d'analyse de vidéos (dossier 07_trading_strategy)"
project: "[[20_PROJECTS/ACTIVE/trading-operating-system/HANDOFF|Trading Operating System]]"
origin: ai
agent: claude-code
verified: false
created: "2026-11-01"
updated: "2026-11-01"
---

# 🔬 Synthèse des stratégies — dossier `07_trading_strategy`

> **Statut : connaissance, pas spécification.** Ce document condense 8 notes qui sont elles-mêmes des **rapports d'analyse de vidéos** (d'après leur propre formulation), pas les vidéos. Aucune des stratégies n'est validée statistiquement (§4.4). Rien ici n'autorise de coder ou de trader quoi que ce soit : voir « Ce que ça change pour moi ».

## Question

Que décrit chaque note, quelles stratégies et quels cadres s'en dégagent, et comment les organiser **par domaine** sans répéter ce qui est commun ?

## Méthode

- Lecture intégrale des 8 notes, extraction par domaine, puis dédoublonnage.
- Chaque concept partagé est défini **une seule fois** (§2). Les fiches (§3) ne gardent que ce qui est **propre** à chaque note et renvoient au §2.
- Les écarts entre notes sont **signalés** (§4), pas arbitrés. Rien n'a été ajouté : aucune règle ni valeur absente des notes.
- Convention : **(déduit)** = inférence de l'analyste auteur de la note, pas un propos de l'auteur de la vidéo. **[N#]** = note source.

## Sources

| ID | Fichier | Sujet en une ligne |
|---|---|---|
| N1 | `Trading Plan Development 1.md` | Plan de trading piloté par la macro (rendements, COT, saisonnalité) et gestion de position en deux moitiés |
| N2 | `ICT Charter Price Action.md` | Modèle 2 : expansion de la plage hebdomadaire, Forex, 1 à 3 jours |
| N3 | `2022 ICT Mentorship Episode 12.md` | Structure par ITH/ITL, Order Block redéfini, entrées agressive et classique |
| N4 | `Intraday Order Flow & Daily Range Framework.md` | Profil horaire de la journée, stop hunt → displacement → FVG, indices futures |
| N5 | `_2022 ICT Mentorship Mode.md` | Modèle 2022 : sweep → cassure de structure → FVG en Premium, cible sous 50 % |
| N6 | `_Internal Range Liquidity & Market Structure Shifts_.md` | Liquidité de plage interne, MSS validé par un sweep, FVG / Order Block |
| N7 | `ICT Turtle Soup.md` | Turtle Soup Short : pyramidage dans le piège, iFVG et quadrants |
| N8 | `Money management 01.md` | Drawdown Flatlining : dimensionnement dynamique du risque |

---

## 1. Cartographie

### 1.1 Classement par famille

| Famille | Rôle | Notes |
|---|---|---|
| **A — Cadre macro** | Définir le biais par les taux, le COT, la saisonnalité | N1 |
| **B — Swing hebdomadaire (Forex)** | Capter l'expansion de la bougie hebdomadaire par des filtres horaires | N2 |
| **C — Day trading, indices futures** | Lire la structure et exécuter après une prise de liquidité | N3 (structure) · N4 (temps) · N5 (modèle de base) · N6 (MSS) · N7 (Turtle Soup) |
| **D — Gestion du capital** | Dimensionner le risque, indépendamment de toute entrée | N8 |

### 1.2 Tableau de bord des paramètres

| Note | Instruments | Horizon | Unités de temps | Fenêtre | Stop | Objectif | Risque indiqué |
|---|---|---|---|---|---|---|---|
| N1 | Forex majeures + marchés corrélés | swing / day | M, W, D, 4H, 1H | mar–jeu ; pas de news immédiate | 20–30 pips | TP1 +30 pips, puis ≈100 pips (ADR) | ≤ 2 % (1–1,5 % conseillé) |
| N2 | Forex (USDCAD, EURUSD, GBPUSD) | 1 à 3 jours | W, D, 1H, 15m | mar–mer ; ouverture 4:00 ou 6:00 EST | 50 pips, ou sommet du Judas Swing | +50 et +100 pips ; sortie jeudi ouverture NY | non chiffré |
| N3 | NASDAQ futures | intraday à 5 jours | D, H1, M15/M5/M4 (M1) | non précisée | au-dessus du FVG ou de l'OB | Fibonacci −1,5 ; anciens bas | non chiffré |
| N4 | ES, NQ, Dow (Russell possible) | intraday, 1–2 trades/jour | M15, M5, M1 | 8:30–11:00 et 13:30–16:00 NY ; pas 12–13 | extrême du stop hunt (déduit) | liquidité opposée ; tenue jusqu'à la clôture l'après-midi | non chiffré (levier modéré) |
| N5 | NQ (ES, YM), micros | intraday | W, D, 1H/15m, 5–1m | 8:30–11:00 NY | au-dessus du sweep ou de la bougie du FVG | sous 50 % du range | non chiffré (micro-contrats) |
| N6 | NQ, ES (Forex possible) | intraday, scalp | M15 ; M3/M2/M1 | 8:30–11:00 NY ; pas 12–13 | sous la mèche du stop hunt | bord du FVG opposé, 50 %, stops proches | 3–3,5 % (max 4,5 %) |
| N7 | NQ | intraday, scalp | non nommées (M1–M3 déduit) | après 8:30 NY | au-dessus de la mèche de manipulation | creux de 8:30, puis swing intermédiaire | non chiffré (grandes tailles) |
| N8 | Forex (logique générique) | tous styles | — | — | R:R 3:1 (10/30 ou 20/60 pips) | — | 1–2 % max, par paliers |

### 1.3 Couverture du pipeline

● défini · ◐ partiel ou discrétionnaire · ○ absent

| Note | Biais | Cible | Zone | Déclencheur / entrée | Stop | Sortie / gestion | Dimensionnement |
|---|---|---|---|---|---|---|---|
| N1 | ● macro | ◐ ADR | ◐ S/R HTF | ○ discrétionnaire | ● | ● TP1 + BE + runner | ● 2 % en 2 moitiés |
| N2 | ● hebdo | ● | ◐ PD arrays | ● ouverture + Judas | ● | ● partiels + sortie horaire | ◐ lot recalculé |
| N3 | ◐ Daily | ● | ● OB H1 + micro-FVG | ● | ● | ◐ invalidation seule | ○ |
| N4 | ◐ Daily non détaillé | ● | ● FVG | ● sweep + displacement | ◐ déduit | ● sorties horaires | ◐ qualitatif |
| N5 | ● hebdo/daily | ● | ● FVG en Premium | ● sweep + cassure | ● | ● | ◐ micros |
| N6 | ◐ carte M15 | ● | ● FVG / OB | ● sweep + MSS | ● | ● flatten, « save the stop » | ● 3–4,5 % |
| N7 | ◐ « buy-side safe » | ● | ● RB, VI, CE, iFVG | ● pyramidage | ● | ● BE + ordres limites | ○ |
| N8 | ○ | ○ | ○ | ○ | ◐ R:R | ◐ | ● |

---

## 2. Socle commun (défini une seule fois)

### 2.1 Postulat de marché

- Le prix serait **livré par un algorithme** (IPDA / algorithme central), non produit par la pression acheteuse-vendeuse. [N2, N3, N4, N5, N6, N7]
- Deux attracteurs seulement : la **liquidité** (ordres stop) et le **rééquilibrage des inefficiences** (FVG). [N3, N5, N6]
- Les particuliers sont piégés sur les supports/résistances évidents : l'algorithme les perce pour prendre leurs stops, puis inverse. [N4, N5, N6, N7]
- Le marché ne réagit pas aux supports/résistances classiques, lignes de tendance ou figures harmoniques [N3], ni aux indicateurs, vagues d'Elliott ou zones d'offre/demande [N6].
- Exception de cadre : N1 repose sur la macro (taux d'intérêt, rendements) et non sur ce postulat algorithmique ; N8 est indépendante de tout postulat de marché.

### 2.2 Liquidité

- **Buy-side liquidity** : stops d'achat au-dessus des anciens sommets et des sommets égaux. **Sell-side liquidity** : stops de vente sous les anciens creux et creux égaux. [N5, N6, N7]
- **Equal Highs / Equal Lows (relatifs)** : niveaux vus comme des S/R solides par les particuliers ; ce sont des réservoirs de liquidité construits pour être pris. [N5, N6, N4]
- **Stop hunt / liquidity sweep / run on liquidity** : percée d'un sommet ou d'un creux pour déclencher les stops, avant retournement. [N4, N5, N6, N7]
- **Draw on Liquidity** : objectif magnétique du prix (stops ou imbalances). [N2, N3, N5, N7]
- **Turtle Soup** : faux dépassement d'un ancien haut/bas suivi d'un retournement violent ; version propre à l'auteur, distincte de celles de Raschke et des Turtle Traders. [N7]
- **Sucker play / inducement** : mouvement initial trompeur (ex. cassure d'un range vers le bas) avant la vraie chasse aux stops. [N5]
- **Judas Swing** : faux mouvement juste après l'ouverture, avant la vraie direction. [N1, N2]
- **Power of 3** : cycle ouverture → mèche de manipulation → corps directionnel → clôture. [N2]
- **Internal Range Liquidity** : swing court terme ou FVG situé *à l'intérieur* de la jambe de prix en cours de retracement. [N6]

### 2.3 Inefficiences et zones

- **Fair Value Gap (FVG) / Imbalance** : vide sur 3 bougies entre la mèche de la bougie 1 et celle de la bougie 3 (la bougie 2 est impulsive) ; le prix tend à y revenir. Détection haussière : `High[N−1] < Low[N+1]`. [N2, N4, N5, N6]
  - Variantes de vocabulaire : sell-side imbalance / buy-side inefficiency [N2] ; SIBI (et « BISI » dans le cas d'étude) [N7].
- **Micro-FVG** : déséquilibre d'une bougie, vu en M15/M5 à l'intérieur de l'OB H1. [N3]
- **Volume Imbalance** : écart entre la clôture d'une bougie et l'ouverture de la suivante, les corps ne se chevauchant pas ; PD array le plus faible et le plus souple. [N7]
- **Inversion FVG (iFVG)** : ancien FVG traversé qui change de polarité. Découpé en quadrants 0 / 25 / 50 / 75 / 100 % par un outil Fibonacci ; on regarde le quadrant supérieur et le CE. Ce n'est **pas** la « Quarters Theory », jugée invalide par l'auteur. [N7]
- **Balanced Price Range** : fort mouvement suivi d'un mouvement inverse de force égale ; si le prix en sort, le niveau devient support/résistance fort. [N2]
- **Consequent Encroachment (CE)** : 50 % d'une inefficience, d'une zone ou d'une mèche ; le marché n'a pas besoin de combler 100 %. [N2, N7]
- **Rejection Block** : niveau de clôture de la dernière grande bougie haussière avant un retournement baissier (la mèche au-dessus est la manipulation). [N7]
- **Order Block (OB)** — trois usages qui ne se recouvrent pas tout à fait :

| Note | Définition |
|---|---|
| N3 | Série de bougies contraires avant l'impulsion qui crée un FVG, pas seulement la dernière bougie. Zone où chercher un micro-FVG d'entrée. |
| N6 | « Changement dans l'état de livraison du prix » : série de bougies contraires (ou la première de la série) avant un mouvement qui casse la structure ; son prix d'ouverture est le niveau clé. |
| N2 | Utilisé comme **objectif** (bougie baissière avant la hausse, cible à 1.3250). |

- **PD Array** (Premium/Discount Array) : niveau institutionnel de référence (OB, breakers, FVG, anciens hauts/bas, volume imbalances). [N2, N7]
- **Premium / Discount / Equilibrium** : deux usages. Dans N2, les arrays Premium sont des zones de vente au-dessus du marché et les Discount des zones d'achat en dessous. Dans N5 et N6, Premium = moitié haute du range, Discount = moitié basse, Equilibrium = 50 % (`(High + Low) / 2`).
- **Low Hanging Fruit** : objectif le plus évident et le plus proche, plutôt que l'extrême absolu. [N5, N6]

### 2.4 Structure

- **Swing high / low** : une bougie flanquée de bougies plus basses (haut) ou plus hautes (bas) de chaque côté. [N4, N3] Fractales de 3 ou 5 bougies pour la définition codable. [N5]
- **Hiérarchie LTH/LTL, ITH/ITL, STH/STL** : sommets et creux à long, moyen et court terme. [N3] N1 limite l'analyse aux swings de moyen terme sur D/4H/1H.
- **Cassure de structure** : MSS (intraday, indique où le prix est attiré pour la journée), MSB (cassure majeure sur plusieurs jours), BMS (même idée, vocabulaire de N5). Une simple mèche qui traverse suffit, la clôture n'est pas requise. [N2, N6] Un MSS n'a de valeur que s'il suit une prise de liquidité. [N6]
- **Displacement** : impulsion très énergique après un stop hunt (« éléphant dans une piscine pour enfants »). [N4]
- **Institutional Order Flow** : en tendance baissière, les bougies haussières (corps ou haut) font office de résistance (« speed bumps ») et le prix ne doit pas clôturer au-dessus ; l'inverse en tendance haussière. [N3]
- **Heaviness** : le prix paraît « lourd » : les bougies contraires ne dépassent plus les corps précédents. [N7]
- **Three Drives** : trois sommets (ou creux) successifs contre un ancien niveau de liquidité ; pas un signal d'entrée, signe de construction du piège. [N4]

### 2.5 Temps et instruments partagés

- **Fuseau** : heure locale de New York (EST/EDT) pour N4, N5, N6, N7. Seule exception : N2, EST strict (UTC−5) toute l'année (voir §4.2).
- **Fenêtre 08:30–11:00 NY** : zone d'exécution principale de N4, N5, N6 ; N7 opère après 08:30. 08:30 est l'heure des annonces économiques [N4].
- **12:00–13:00 NY (« New York Lunch »)** : abstention stricte, mouvements erratiques. [N4, N6]
- **Contrats** : NQ = 20 $ par point (« handle »), soit 5 $ par tick, 4 ticks par point, marge d'environ 17 000 $ ; MNQ = 2 $ par point, 0,50 $ par tick. [N5, N6] N4 cite 20 $ par point pour les E-mini.
- **Échéances** : trimestrielles (H, M, U, Z) ; trader le contrat à l'Open Interest le plus élevé, en général la semaine précédant le 3ᵉ vendredi du mois d'expiration (vérification sur Barchart). [N4]
- **Plateformes** : TradingView pour l'analyse (avec Replay pour le backtest manuel [N5]) ; ThinkorSwim / TD Ameritrade pour l'exécution [N4, N5, N6].

### 2.6 Principes transversaux

- **Graphique nu**, sans indicateur ; N3 les qualifie de « rouge à lèvres », N6 rejette aussi Elliott et les zones d'offre/demande. [N3, N4, N5, N6, N7]
- **Pratique avant le réel** : démo exclusive [N2], semaines ou mois de replay et de paper trading [N5], « Study Journal » et backtest manuel [N6], séries de pertes vécues en démo [N8].
- **Sélectivité** : ne pas trader chaque jour ni chaque session. [N2, N4, N5]
- **Pas de revanche** : jamais réentrer pour se refaire. [N3, N5, N8]
- **Détachement du P&L et de l'argent** : regarder le graphique ou le processus, pas les chiffres qui clignotent. [N1, N6, N8]
- **Journalisation** : documenter chaque trade. [N1, N4, N5, N6, N8]

---

## 3. Fiches stratégie

> Chaque fiche liste le **spécifique** de la note. Le lexique est au §2, les principes communs au §2.6. Un domaine non traité par la note est dit tel quel.

### N1 — Plan de trading piloté par la macro (famille A)

#### a. Identité
- ICT Core Price Action Concepts / Macro-Driven Trading Plan. Module de fondations (macro et risque), pas un tutoriel d'entrées : « l'entrée est la partie la moins importante du trading ».
- Swing et day trading directionnel sur les mouvements intermédiaires. Forex majeures : GBPUSD (« Cable »), EURUSD (« Fiber »), USDCHF. Niveau intermédiaire.
- Unités de temps : mensuel, hebdo, journalier, 4H, 1H. **Jamais d'analyse du biais sous 1H.**

#### b. Logique
- Aucun mouvement significatif sans trace sur les unités de temps supérieures ; le marché est piloté par la recherche de rendement.
- Avantage revendiqué : alignement de la macro (taux, rendements), de l'activité institutionnelle (COT, Open Interest), de la saisonnalité et des niveaux HTF.
- Problème visé : les particuliers se concentrent sur 1–5 minutes sans plan, réagissent au bruit.

#### c. Concepts propres
- **Taux et rendements** : une hausse des taux d'un pays renforce sa monnaie, une baisse l'affaiblit.
- **Inversion prix/rendement** : quand le prix d'un future obligataire monte, son rendement baisse ; l'auteur analyse les graphiques de rendement.
- **Risk-On** : rendements, actions, matières premières et devises étrangères montent, le dollar (USDX) baisse. **Risk-Off** : l'inverse, avec fuite vers les obligations dont le prix monte.
- **SMT Divergence sur les rendements** : un rendement américain à 5 ans fait un plus haut, le rendement allemand à 5 ans n'y parvient pas : retournement annoncé.
- **Saisonnalité** (historique sur 15 ou 25 ans) : le GBP fait souvent ses creux majeurs en février-mars et ses sommets en avril-mai ; les rendements changent de polarité tous les 3 à 4 mois.
- **COT** : positions nettes des « Commerciaux » (hedgers, assimilés à la Smart Money) ; une accumulation nette longue donne un biais long terme haussier.
- **Open Interest et primes** : −20 % d'OI pendant une consolidation = couverture de ventes à découvert, biais fortement haussier ; +20 % = vente agressive, biais fortement baissier.

#### d. Outils
- NetDania (via dailyfx.com) pour l'USDX en cash et futures ; pricecharts.com pour CRB, OI et COT, **imprimés et annotés à la main**.
- À surveiller chaque jour : T-Notes US 2/5/10/30 ans, bons du Trésor allemands et britanniques 5/10 ans, indice CRB ; pétrole et or comme baromètres, non tradés.
- Calendriers : BabyPips, ForexFactory, Econoday. Ressource recommandée : webinaire « Inside the Banks » (Chris Lori).

#### e. Analyse top-down : 5 étapes immuables
1. **Anticipatory** : hebdo et journalier, taux, COT, saisonnalité, cohérence inter-marchés (le CRB confirme-t-il l'USDX ?). Résultat : biais Risk-On ou Risk-Off.
2. **Execution** : en Risk-On, chercher des achats de devises étrangères confirmés par actions en hausse et dollar en baisse ; niveaux S/R HTF ; attendre la divergence SMT.
3. **Management** : objectifs partiels, stop, suivi.
4. **Reactionary** : surveiller imprévus et annonces ; avorter si la prémisse macro tombe.
5. **Documentation** : raisons d'entrée, outils, émotions, résultats.

#### f. Temps
- Mardi, mercredi, jeudi : meilleurs jours. Niveaux HTF clés : plus hauts/bas du mois, de la semaine, de la veille, de la session asiatique.
- Ne **jamais** trader la sortie immédiate d'une news ; le NFP est évité totalement. Les annonces sont des « injections de volatilité » : attendre la réaction, souvent suivie d'un Judas Swing, puis chercher le setup.

#### g. Conditions du setup (confluence, du macro au micro)
1. Saisonnalité favorable. 2. Confirmation inter-marchés (actions, or, CRB dans le même sens du risque que la paire). 3. Divergence de rendement US/UK/DE. 4. Prix sur un niveau W/D/4H : on attend le prix, on ne le poursuit pas.

#### h. Entrée
- Sur rejet d'un niveau HTF après manipulation intraday, **à contre-courant du troupeau**. Unité d'exécution non précisée (l'analyse descend jusqu'à 1H au minimum). Le déclencheur exact n'est **pas** donné.

#### i. Stop et sorties
- Position **scindée en deux moitiés égales** (risque 2 % = deux positions à 1 %). Stop initial **20 à 30 pips max**.
- **TP1 obligatoire à +30 pips** (R:R initial 1,5:1). Dès TP1, stop de la seconde moitié au **point d'entrée**.
- **Runner** : laissé pour capturer l'ADR, objectif théorique de 100 pips, ou plusieurs jours. Raison donnée : prendre un gain rapide supprime la pression ; au pire la seconde moitié sort à BE.

#### j. Risque et objectifs de croissance
- Risque max 2 % par trade (souvent 1–1,5 %).
- Quotas hebdomadaires nets : **niveau 1** 25 pips (≈ +6 %/mois à 2 % de risque) ; **niveau 2** 50 pips (≈ +10 %/mois à 1,5 %) ; **niveau 3** 75 pips (≈ +10 %/mois à 1 %). La note rapporte que sur 2 500 $, 25 pips par semaine doublent le compte en un an. Chiffres donnés par l'auteur, non vérifiés.
- En drawdown, le risque par trade baisse proportionnellement à la perte de capital.

#### k. Psychologie (spécifique)
- Le sentiment d'invincibilité après l'acquisition des outils invite l'émotion, qui détruit le capital. Chaque perte est une occasion d'apprendre.
- Les professionnels entrent **lentement** et préservent le capital **vite**.
- Quota non atteint : ne pas forcer ; le marché paie sur la moyenne mensuelle ou trimestrielle.

#### l. Routine
- A. Pré-session : calendrier, Risk-On/Off, rendements (SMT), saisonnalité, biais. B. Graphiques : S/R W/D/4H, extrêmes de la veille et de l'Asie. C. Exécution : attendre le niveau, 1–2 % en deux lots, stop ≤ 30, TP1 +30, BE, sortie sur liquidité opposée ou ADR. D. Journal.

#### m. Cas étudiés
- **Divergence de rendements, printemps 2012** : les rendements des T-Notes US à 5 ans font un plus haut, ceux de l'Allemagne (et du Royaume-Uni) à 5 ans n'y parviennent pas ; rendements attendus en baisse, donc Risk-Off, dollar en hausse, EUR et GBP en baisse : programme de ventes.
- **Franc suisse, juillet 2010** : tendance haussière puis consolidation sur support (118) ; OI en chute de plus de 20 % et contrat voisin en prime : couverture de ventes ; hausse de plus de 2 300 points en moins de deux mois. Cas choisi par l'auteur.

#### n. Abstention et invalidation
- Pas de trade si une annonce type NFP est imminente ; marché illisible : rester en cash (« cash is a position »).
- Arrêt immédiat : événement géopolitique imprévu ; dollar et CRB qui montent ensemble et violemment ; erreur d'analyse reconnue (couper, l'ego n'a pas sa place).

#### o. Automatisation
- Codable : sizing 2 %, division du lot, TP1 30 pips, BE automatique, filtres horaires et de news.
- Lourd : SMT sur rendements (EA multi-actifs Forex + futures + obligations), quantification du Risk-On/Off.
- Non codable : lecture du COT, jugement sur une news. Conclusion de la note : stratégie fondamentalement **discrétionnaire** ; un outil d'aide à l'exécution et à la gestion une fois le biais donné serait plus réaliste qu'un robot autonome (risque de sur-optimisation).

#### p. Incertitudes
- Aucun déclencheur d'entrée ; liquidité buy-side/sell-side peu traitée ; accès aux données multi-pays difficile gratuitement.

### N2 — Modèle hebdomadaire Forex (famille B)

#### a. Identité
- ICT Charter Price Action Model 2 (short-term), avec le sous-modèle **Reversal Market Profile**. Swing intra-hebdomadaire, positions de 1 à 3 jours. Forex : USDCAD, EURUSD, GBPUSD. Niveau avancé.
- Unités de temps : hebdo (biais, « la scène »), journalier (zones de liquidité), 1H et 15m (exécution).
- Favorable : biais hebdo clair ou réaction évidente sur un niveau majeur.

#### b. Logique
- Capter l'**expansion de la plage hebdomadaire** en tradant à l'intérieur de la bougie hebdomadaire, sans viser les extrêmes absolus mais « la part du lion ». Réponse déclarée au day trading chronophage.
- Avantage revendiqué : filtres horaires stricts (4:00 et 6:00 EST) + Power of 3 : on attend la manipulation (Judas Swing) pour entrer dans le sens du biais hebdomadaire.

#### c. Concepts propres
- **Stage / Setup / Pattern** : le Stage est la direction hebdomadaire, le Setup l'expansion de plage, le Pattern l'interaction avec un PD array opposé à des heures précises.
- **Standard deviations de l'Asian Range** : extensions Fibonacci −1, −2, −3 de la boîte asiatique, plus sous-niveaux à 50 % entre elles, pour projeter la profondeur du Judas Swing.
- **Règle des « 0 et 5 »** : arrondir les prix à 0 ou 5 (1.3468 → 1.3465). Nuance : pour prendre des stops sous un bas à 1.3275, viser en dessous (1.3270) afin de les activer.
- **Reversal Market Profile** : la tendance précédente s'arrête sur un niveau majeur ; la référence horaire passe de 4:00 à 6:00 EST.

#### d. Outils
- TradingView. **Heure EST (UTC−5) toute l'année, jamais d'heure d'été** : les algorithmes se caleraient sur l'heure standard.
- Fibonacci détourné (déviations de l'Asian Range) ; rectangles et lignes étirés vers la droite (Shift + glisser) pour matérialiser le niveau de déclenchement ; calendrier de saisonnalité (ex. faiblesse saisonnière du dollar en février).
- Compte démo exclusivement pour s'entraîner ; courtier permettant mini-lots (0,10) et micro-lots (0,01).

#### e. Analyse top-down
1. **Hebdo** : la semaine sera-t-elle haussière ou baissière ? Quel Draw on Liquidity ? Niveau institutionnel atteint : anticiper un Reversal Market Profile.
2. **Journalier / 4H** : niveaux d'intérêt, règle des 0 et 5.
3. **1H** : le lundi casse-t-il la structure (MSB) ? Valide surtout un retournement.
4. **15m** : tracer l'Asian Range et la ligne verticale de l'ouverture pertinente (4:00 tendance, 6:00 retournement) ; mesurer les extensions.

#### f. Temps
- **Lundi : jour sans trade**, il révèle l'intention. **Mardi et mercredi** : jours d'entrée (le haut ou le bas de la semaine s'y forme le plus souvent).
- 4:00 EST = ouverture de référence en continuation ; 6:00 EST (ouverture européenne) = référence **uniquement** en retournement.
- **Sortie : ouverture de New York du jeudi.**

#### g. Conditions du setup
- **A. Continuation (Model 2 standard)** : l'objectif majeur n'est pas encore atteint, biais clair ; attendre l'ouverture de 4:00 mardi ou mercredi ; le marché manipule sous cette ouverture (biais haussier).
- **B. Reversal Market Profile** : l'objectif majeur a été atteint (semaine précédente ou lundi), MSB visible en M15/H1 ; on ignore 4:00 et on utilise 6:00 ; le marché manipule au-dessus (biais baissier) ou en dessous (biais haussier) de l'ouverture de 6:00.

#### h. Entrée (illustrée en vente de retournement)
- **Agressive** : après 6:00 EST le mardi, le prix monte au-dessus de l'ouverture de 6:00 (Judas) ; Sell Limit sur un ancien sommet, un FVG ou une zone issue des déviations de l'Asian Range.
- **« Lazy Man's Approach »** : étirer vers la droite la borne basse de l'Asian Range ; le marché monte (Judas), ne rien faire ; **Sell Stop** juste sous le bas de l'Asian Range. La cassure doit survenir **après 6:00 EST**. Sans déclenchement mardi, même mécanique mercredi.

#### i. Stop et sorties
- **Stop** : 50 pips fixes pour l'approche agressive (chiffre rond pour filtrer le bruit hebdomadaire) ; pour l'approche Lazy, au-dessus du plus haut du jour (pic du Judas Swing). Plus le Judas monte avant la cassure, plus la distance d'invalidation s'élargit.
- **Objectif minimum** 50 à 100 pips ; partiels à +50 et +100 pips.
- **Sortie temporelle absolue** : à l'ouverture de New York le jeudi, fermer tout, quelle que soit la situation (« vous coupez le trade, laissez le modèle faire son travail »).

#### j. Risque
- Aucun pourcentage. Si le stop s'élargit, **réduire le lot** (exemple : de 2 lots standards à 1 lot et 5 mini-lots). Granularité fine des lots exigée.

#### k. Psychologie (spécifique)
- Détachement : on ne tient compte ni de ce que disent les autres ni de ce que l'auteur a pu publier. Responsabilité assumée via le compte démo. Si mardi ne donne rien, mercredi peut offrir sa chance.

#### l. Routine
- Week-end : biais hebdo et contexte (tendance ou retournement majeur). Lundi : observer, chercher un MSB. Mardi matin : règle 0/5, Asian Range, ligne d'ouverture. Mardi–mercredi : attendre l'heure cible, laisser le Judas se faire, placer limite ou stop. Gestion : stop, partiels à 50 et 100. Jeudi ouverture NY : tout fermer.

#### m. Cas étudié : USDCAD vente après retournement
- Biais baissier ; le prix a touché un niveau journalier clé la semaine précédente à 1.3468 (arrondi 1.3465) ; vendredi précédent, MSB baissier ; lundi : consolidation, rejet de la résistance, pas de trade ; mardi : ouverture de 6:00, hausse au-dessus de l'ouverture.
- Hypothèse agressive : le prix bloque exactement aux 50 % d'un FVG / Balanced Price Range précédent (CE). Hypothèse Lazy : cassure franche sous le bas de l'Asian Range après 6:00, Sell Stop déclenché.
- Objectifs : Order Block à 1.3250 ; liquidité sous des creux égaux à 1.3275 (visée 1.3270). Aucun résultat chiffré.

#### n. Abstention et invalidation
- Jamais le lundi ; pas de trade si le fuseau n'est pas en EST strict ; la cassure Lazy doit être postérieure à 6:00 ; fermeture jeudi, sans condition.

#### o. Automatisation
- Facile : filtre mardi/mercredi, mémorisation du prix d'ouverture 4:00 ou 6:00, bornes de l'Asian Range et ordres stop de part et d'autre activables après 6:00, sorties à +50 pips et clôture horaire.
- Difficile : biais et saisonnalité ; MSB sur simple mèche (distinguer un stop hunt d'une vraie cassure) ; arrondi sémantique 0/5.

#### p. Incertitudes
- Heures de l'Asian Range non redonnées dans la vidéo (la note avance 20:00–00:00 EST d'après la méthode générale de l'auteur : information de l'analyste). Heure exacte de l'« ouverture NY du jeudi » non chiffrée (la note évoque 7:00, 8:00, 8:30 ou 9:30 EST sans trancher). Gérer le décalage manuel du fuseau deux fois par an peut créer des erreurs.

### N3 — Structure ITH/ITL et Order Block (famille C)

#### a. Identité
- Vidéo « 2022 ICT Mentorship Episode 12 » (25 février 2022, 1 h 13 min 59). Contrat NASDAQ de mars 2022, transposable au Forex, actions et obligations. Day et swing (intraday à 5 jours).
- Source de la note : audio et transcription. Sans accès visuel, les éléments montrés sans être nommés (réglages Fibonacci, couleurs des bougies de l'OB) sont indisponibles.

#### b. Logique
- Le marché cherche uniquement la liquidité et le rééquilibrage des FVG. On trade dans le sens du biais journalier qu'ils définissent, puis on affine en H1 et en 15m/5m via la hiérarchie de structure.
- Avantage revendiqué : précision extrême de l'entrée (stop à quelques ticks d'une bougie clé) pour un R:R très asymétrique. Lecture très discrétionnaire, invalidation stricte.

#### c. Concepts propres
- **ITH / ITL** (moyen terme) — le concept clé :
  - Formation A : sommet court terme flanqué de sommets court terme plus bas de chaque côté.
  - Formation B (majeure) : tout sommet formé **immédiatement après le comblement d'une inefficience (FVG)**.
  - En tendance baissière, un ITH ne doit **absolument pas** être cassé à la hausse ; s'il l'est, l'analyse est fausse.
- **Neutralité** : si le prix repasse au-dessus d'un plus bas après l'avoir cassé, le contexte devient neutre.
- **Institutional Order Flow** et **OB version 2022** : voir §2.3 et §2.4.

#### d. Outils
- Bougies OHLC uniquement ; aucun indicateur. Fibonacci facultatif (valeurs −1,5, −2 ; réglages exacts non verbalisés). L'ITH est marqué mentalement pour ne pas surcharger le graphique.

#### e. Analyse top-down
1. **Journalier** : le prix va-t-il vers un pool de liquidité ou revient-il combler un FVG ?
2. **H1** : attendre une zone clé (ex. haut d'un FVG journalier) ; le sommet formé au contact devient l'ITH.
3. Repérer l'**OB revisité** : le groupe de bougies haussières H1 contenant un déséquilibre.
4. **M15 / M5** : chercher dans le « carré » de l'OB un micro-FVG.
5. Ordre limite sur le micro-FVG, sachant que le flux institutionnel (bougies haussières H1) doit empêcher le prix de monter.
6. **Cibles** : Fibonacci tiré de l'ITH vers le plus bas long terme (LTL), extensions négatives.

#### f. Temps
- Journalier = biais sur 1 à 5 jours ; H1 = cadrage ; M15/M5/M4 (jusqu'à M1) = exécution. Sessions et heures : non précisées.

#### g. Conditions du setup
- Le prix vient de combler un FVG supérieur et a entamé un repli (ITH acté). Zone de recherche : FVG mineur (M15/M5) à l'intérieur de l'OB horaire.

#### h. Entrée : deux fiches
- **Vente agressive** : vendre à l'intérieur d'un OB HTF **avant** que la structure court terme soit cassée. Déclencheur : retour exact du prix (au tick près) sur le haut de la bougie délimitant le micro-FVG. Stop : juste au-dessus du plus haut de la bougie qui valide le micro-FVG, ou au-dessus de l'OB.
- **Entrée classique (High Confirmation Short)** : le prix casse d'abord un plus bas court terme (MSS), puis remonte dans le FVG créé par cette cassure. Stop : au-dessus du plus haut de la bougie entourant ce FVG.

#### i. Sorties
- Objectifs : extension Fibonacci −1,5 ou anciens plus bas (sell-side liquidity). Pas de règle mécanique de BE ni de trailing : « tenir son trade » tant que l'Institutional Order Flow est respecté.
- **Sortie sur invalidation** : l'ITH est franchi, perte de gestion du risque normale, couper.

#### j. Risque
- Risque limité à « une seule bougie » pour un gain « plusieurs fois supérieur ». Pourcentage non précisé. Après invalidation : interdit de réentrer en force ; attendre un nouvel alignement structurel.

#### k. Psychologie (spécifique)
- Gratification différée (« il m'a fallu 6 ans »). Refus de la fausse simplicité (lignes obliques, figures harmoniques). Face à un contexte neutralisé, accepter de dire « je ne sais pas » et ne rien faire.

#### m. Cas étudié
- NASDAQ mars 2022 : remontée dans un FVG journalier, comblement d'un déséquilibre en H1 créant l'ITH, vente agressive expliquée en 15m puis 4m sur le bas d'un FVG mineur niché dans deux bougies haussières H1. L'auteur affirme une chute de « 14 500 points » dans les jours suivants. **Dissection a posteriori**, pas d'exécution montrée.

#### n. Abstention et invalidation
- Biais journalier confus ; ITH cassé en cours de route.

#### o. Automatisation (pistes de la note)
- Quantifier la formation de l'ITH (ex. clôture H1 après pénétration de X % d'un FVG) et le nombre de bougies d'un OB valide ; ajouter une règle de BE (ex. au premier contact avec un STL). Reproductibilité : la note relève qu'il faut jongler mentalement entre D, H1 et M5, sans tracés permanents.

#### p. Incertitudes
- Paramètres Fibonacci ; début et fin de la « série » de bougies de l'OB (subjectif) ; mécanique de BE/trailing ; pourcentage de risque.

### N4 — Profil journalier et flux d'ordres intraday (famille C)

#### a. Identité
- « Intraday Order Flow & Daily Range Framework » ; le corps de la note l'attribue à l'épisode 5 du Mentorship 2022. Day trading, **1 à 2 trades par jour maximum**. Futures indices US : ES, NQ, Dow (Russell 2000 possible) ; Forex mentionné mais le modèle est taillé pour les indices.
- Unités de temps : M15 (contexte, niveaux), M5 et M1 (exécution). Niveau intermédiaire. Favorable : marchés directionnels ou très volatils ; **juillet-août déconseillés**.

#### b. Logique
- L'algorithme organise le prix par cycles temporels (Time & Price) ; on cartographie les fenêtres horaires, on attend un stop hunt puis un déplacement agressif, et on rejoint le mouvement principal.
- Avantage revendiqué : le **filtre temporel strict**. On vise l'expansion de la Daily Range, pas le bruit.

#### c. Concepts propres
- **Daily Range** : amplitude de la journée, entre « Morning trend » et « Afternoon trend ».
- **Profils horaires (NY)** : matin 08:30–12:00 ; **Lunch 12:00–13:00 (interdit)** ; après-midi 13:30–16:00.
- **Macro algorithm de 13:30** : détermine le mouvement de l'après-midi ; l'auteur précise que ses rouages sont hors du périmètre du cours (à accepter comme repère temporel).
- **MOC (Market On Close)** : ordres qui accélèrent le prix entre 15:40 et 16:00 (marques à 15:40 et 15:50), dans le sens de la tendance.
- **Three Drives** : voir §2.4.

#### d. Outils
- TradingView + TD Ameritrade ; lignes verticales à 08:30, 12:00, 13:00 ; lignes horizontales sur les swings ; rectangles pour FVG et consolidations. **Fuseau New York impératif**, sinon toute la méthode est invalide. Barchart.com pour l'Open Interest.

#### e. Analyse top-down
1. Vérifier le contrat (OI le plus élevé). 2. Biais journalier (mentionné, non détaillé : promis pour « la semaine prochaine »). 3. M15, avant 08:30 : marquer le swing high et le swing low les plus récents et pertinents (inutile de remonter de plusieurs jours). 4. M5/M1 : observer le prix autour de 08:30 ou 13:30, attendre le franchissement de la liquidité repérée, observer displacement et FVG. 5. Validation : displacement clair + FVG. Réaction « anémique » : s'abstenir.

#### f. Temps
- Matin : à partir de 08:30 ; période idéale 08:30–11:00 ; **pas d'entrée après 11:00**. Après-midi : la macro s'enclenche à 13:30, on y cherche les nouveaux swings. Fin de journée : accélération MOC. Un trade gagnant le matin : ne pas trader l'après-midi, ou seulement en démo.

#### g. Conditions du setup
- Biais établi + liquidité adverse identifiée (ex. sell stops sous un swing low ou des Equal Lows) ; cassure de cette liquidité entre 08:30–11:00 ou après 13:30 ; mouvement inverse puissant (displacement) ; FVG laissé derrière.

#### h. Entrée
- Séquence d'achat : le prix casse un creux après 08:30 ou 13:30 → explose à la hausse → FVG en 1 ou 5 min → **entrée au retour dans le FVG** (marché ou limite).
- Variante : sans stop hunt net, un déplacement explosif depuis une consolidation, laissant un gros FVG, rend l'entrée sur retour dans le FVG valide.
- Philosophie : une position proportionnée au compte en début de cycle (matin ou après-midi), tenue sur le mouvement, et non 5 ticks avec 20 contrats.

#### i. Stop et sorties
- Stop (déduit, l'auteur ne l'a pas montré) : sous le point le plus bas créé par le stop hunt (au-dessus du plus haut pour une vente).
- Objectif : liquidité opposée (ex. anciens sommets du matin ou de jours précédents pour un achat).
- Trade du matin : clôture idéale avant midi. Trade de l'après-midi : conserver jusqu'à la clôture pour profiter des MOC.

#### j. Risque
- Critique la « saveur du mois » : trader 10 ou 20 contrats pour quelques ticks. Levier modéré ; le levier bon marché des courtiers futures peut « massacrer » un compte. L'auteur trade des E-mini (20 $ le point) et déconseille de viser des jours à 20 000 $ avec un compte sous-capitalisé. Aucun pourcentage.

#### k. Psychologie (spécifique)
- Réduire la fréquence : « vous n'essayez pas de faire 25 ou 30 trades, ni de micro-scalper ». Les patterns peuvent échouer (news imprévue, algorithme qui passe outre la zone) : stop ferme et bon money management. Si la volatilité devient « sale » après une annonce, se retirer « un jour ou une semaine ».

#### l. Routine
- Semaine d'expiration : Barchart. Avant 08:30 : tendance Daily, swings M15. 08:30–11:00 : attendre stop hunt, displacement et FVG en M5/M1, exécuter, sortir avant midi. 12:00–13:00 : repos complet. 13:30–16:00 : si pas de trade le matin, nouveaux swings, même séquence, conserver jusqu'à MOC. Après séance : annoter le Morning Trend et l'Afternoon Trend (mesured move ou retournement).

#### m. Cas étudié : achat NQ à 13:30 (exécution en direct par l'auteur)
- Marché haussier depuis plusieurs jours, beaucoup de particuliers cherchent à vendre. À 13:30 le NQ forme un creux puis plonge sous ce creux et sous les creux égaux de midi : l'algorithme absorbe les sell stops (« buy the sell stops »). Rebond violent, FVG, achat au retour dans le FVG ; consolidation brève puis forte hausse sans retour sous le FVG, vers les buy stops au-dessus des hauts du matin et du midi. « Plusieurs dizaines de points » capturés jusqu'à la clôture ; pas de P&L chiffré.

#### n. Abstention
- 12:00–13:00 ; displacement anémique ou sans FVG ; hors fenêtres ; compréhension insuffisante du mouvement.

#### o. Automatisation
- Codable : fenêtres horaires, fractales M15, FVG sur 3 bougies. Clôtures temporelles à 11:50 et 15:55 : suggestion de l'analyste, pas de l'auteur.
- Difficile : distinguer displacement et fausse impulsion (filtre ATR ou volume par tick) ; biais sans règles Daily.

#### p. Incertitudes
- Règles du biais Daily ; distance de stop, R:R, BE non formulés ; mécanique du macro de 13:30 non expliquée.

### N5 — Modèle 2022 : sweep, cassure de structure, FVG en Premium (famille C)

#### a. Identité
- « 2022 ICT Mentorship Model ». Day trading intraday, larges extensions plutôt que micro-scalping. **NASDAQ e-mini (NQ H22)**, aussi ES et YM ; **micro-contrats (MNQ, MES) fortement recommandés**.
- Unités de temps : hebdo (biais), journalier (liquidité globale), 1H/15m (contexte, manipulation), 5/3/2/1m (exécution). Niveau intermédiaire, avec étude intensive, backtest et paper trading. Favorable : marchés directionnels avec catalyseurs (inflation, Fed, résultats).

#### b. Logique
- Algorithme central qui manipule pour générer de la liquidité et permettre aux institutionnels d'exécuter de gros ordres. Ce que le classique lit comme cassure est une manipulation.
- Avantage revendiqué : attendre la chasse à la liquidité à contre-courant du biais, la rupture (MSS) qui prouve le changement de direction, puis entrer sur le FVG.

#### c. Concepts propres
- Sucker play (§2.2), Premium/Discount/Equilibrium mesurés sur le range de la journée par un Fibonacci réglé sur 50 % (§2.3), Low Hanging Fruit (§2.3).

#### d. Outils
- TradingView (analyse, Replay, paper trading), ThinkorSwim pour l'exécution réelle. Graphique nu ; segments horizontaux sur les niveaux de liquidité ; Fibonacci **uniquement** pour le 50 %. Refuse moyennes mobiles, oscillateurs, boîtes noires.

#### e. Analyse top-down
1. **Week-end, hebdo** : la prochaine bougie hebdomadaire a-t-elle plus de chances de s'étendre à la hausse ou à la baisse ? (on ne prédit pas la clôture) ; aide : saisonnalité, macro (taux, résultats).
2. **Journalier** : Draw on Liquidity dans le sens du biais (anciens bas journaliers = sell stops, anciens hauts = buy stops, gros imbalances non comblés).
3. **1H / 15m** : transposer ces niveaux, observer la consolidation de la veille ou de la nuit, repérer les Equal Highs/Lows.
4. **15m** : attendre le sucker play puis la purge des stops du côté opposé au biais.
5. **5/3/2/1m** : après la purge, repérer la cassure de structure qui génère le FVG ; c'est ici qu'on exécute.

#### f. Temps
- **08:30–11:00 NY** (« sweet spot »). Ne pas chercher à trader chaque session : l'objectif est l'expansion de la bougie hebdomadaire ; si elle se produit tôt dans la semaine avec le setup attendu, le travail est fait. Les sessions asiatique et nocturne créent les consolidations qui deviennent la liquidité prise à l'ouverture US.

#### g. Conditions du setup (vente ; inverser pour l'achat)
1. Hebdo et journalier baissiers. 2. Appât : Relative Equal Highs en 15m. 3. Inducement : léger break vers le bas qui piège les vendeurs précoces. 4. **Run** : propulsion au-dessus des Relative Equal Highs (buy stops). 5. **Cassure de structure** : retournement immédiat et cassure d'un Short-term Swing Low en 1, 2 ou 3 minutes. 6. **FVG** laissé par cette cassure, qui doit se trouver en **Premium** (au-dessus de 50 % du range).

#### h. Entrée
- Quand la bougie suivante retrace dans la zone du FVG : Sell Limit au bord du FVG ou exécution au marché à l'entrée dans le vide.
- Alternative moins bonne : Sell Stop sous la bougie du FVG (slippage, R:R dégradé, risque plus large).
- **Ne pas attendre de confirmation supplémentaire** (bougie baissière de clôture) : cela détruit l'avantage. Il faut accepter de vendre alors que les bougies courtes sont vertes et montent vers le FVG.

#### i. Stop et sorties
- Stop conservateur : au-dessus du swing high absolu qui a pris la liquidité. Stop agressif : juste au-dessus de la bougie qui encadre le haut du FVG (selon le risque admis par le compte).
- Objectif : Fibonacci sur le bas et le haut de la journée pour obtenir 50 % ; **le TP d'une vente doit être sous cette ligne** (Discount), sur le « Low Hanging Fruit » : ancien bas (sell stops) ou ancien imbalance haussier à combler.
- Sortie manuelle quand le prix touche la liquidité visée ou comble l'imbalance. L'auteur reconnaît qu'on regrette souvent de ne pas avoir laissé un petit contrat courir (runner).

#### j. Risque
- Micro-contrats : le NQ standard exige environ 17 000 $ de marge et vaut 20 $ le handle, le MNQ 2 $ (risque ÷ 10). Dénonce les courtiers à faible marge pour ouvrir 15 à 25 contrats complets. Pas de pourcentage ; le risque tient à la distance du stop (du FVG au-dessus du High) et à l'usage exclusif de micros. Ne pas chasser 3 à 5 handles.

#### k. Psychologie (spécifique)
- Indépendance : rejeter systèmes automatiques et signaux payants. Accepter l'imperfection (sortir trop tôt, entrer trop tard). **Loser cycle** : attendre d'être rentable chaque jour mène à la panique et à la revanche ; antidote : un excellent setup par semaine. Paradoxe de l'entrée : terrifiant mais indispensable. Aucun raccourci : l'envie d'aller en réel juste après la vidéo est « problématique ».

#### l. Routine
- Week-end : hebdo. Pré-session : objectif Daily, segments sur anciens hauts/bas, Equal H/L. 08:30–11:00 : surveiller le 15m (sucker play ? purge ?). Zoom 1–3m : swing low, cassure avec force. Exécution : FVG en Premium, ordre et stop au retracement. Gestion : outil 50 %, Low Hanging Fruit, clôture à la cible. Journal : compter les handles du mouvement pour s'habituer à l'amplitude.

#### m. Cas étudié : NASDAQ mars, trade du vendredi
- Semaine baissière (Fed, résultats) ; objectif terminal : un ancien bas journalier. Jeudi : grosse chute, puis consolidation nocturne et Relative Equal Highs. À l'ouverture : chute brève (sucker play), puis squeeze qui prend les Equal Highs. Sur le 2m : retournement et cassure d'un plus bas court terme, FVG d'une bougie ; la bougie suivante retrace dans l'imbalance (déclencheur, vers 14 800).
- Stop au-dessus du High de la structure (ou de la bougie du FVG). TP : 50 % du range ; sous la ligne, un petit imbalance haussier et des sell stops. Clôture vers 14 675, soit **environ +125 handles**. Un seul exemple.

#### n. Abstention
- Pas d'entrée sans run on liquidity préalable ; pas de vente d'un FVG situé en Discount ; arrêt si l'expansion majeure de la semaine est déjà capturée.

#### o. Automatisation
- Codable : fenêtre horaire, FVG (`High[N−1] < Low[N+1]`), equilibrium `(High + Low) / 2`, hauts/bas de la session précédente.
- Formalisation requise : BMS (fractale de 3 ou 5 bougies), Relative Equal Highs (tolérance en ticks).
- Non automatisable : biais hebdomadaire et fondamentaux ; le « feeling » de la vitesse et de l'ampleur de l'attaque des stops.

#### p. Incertitudes
- Pondération des facteurs macro ; « liquidity matrix » annoncée mais réduite ici au 50 % ; choix du stop laissé au trader ; aucun critère objectif pour distinguer un sucker play d'un vrai départ.

### N6 — Liquidité de plage interne et MSS (famille C)

#### a. Identité
- « Internal Range Liquidity & Market Structure Shifts » (Mentorship 2022). Day trading et scalping intraday, ouverts et fermés dans la séance. E-mini Nasdaq 100 et S&P 500 ; Forex compatible.
- Unités de temps : M15 (pools de liquidité) ; M3, M2, M1 (entrée). Niveau intermédiaire à avancé, avec « Study Journal » et backtest manuel rigoureux.

#### b. Logique
- Algorithmes HFT qui livrent le prix vers des pools de liquidité. Avantage revendiqué : **la prise de liquidité est un prérequis obligatoire avant même de chercher un signal** ; le signal est un MSS couplé à un FVG.

#### c. Concepts propres
- Internal Range Liquidity, MSS contre MSB, définition ICT stricte de l'OB (§2.2, §2.3, §2.4). Rejette Elliott et zones d'offre/demande.

#### d. Outils
- TradingView épuré, Thinkorswim pour l'exécution ; rectangles pour pools et FVG ; horizontales pour l'ouverture des OB ; Fibonacci sur 50 % ; **heure locale de New York**.

#### e. Analyse top-down
1. M15 : carte de la liquidité (anciens hauts/bas, Equal H/L) = réservoirs de buy/sell stops. 2. Attendre le stop hunt (« ne rien faire »). 3. M3/M2/M1 : repérer le dernier swing high/low précédant le nettoyage. 4. **Valider le MSS** : cassure de ce swing, valide **seulement** si une prise de liquidité a eu lieu juste avant ; la traversée suffit, pas de clôture exigée. 5. FVG ou ouverture de l'OB de l'impulsion. 6. Cible : liquidité opposée ou 50 % du mouvement global.

#### f. Temps
- Sessions de repérage (NY) : Londres 02:00–05:00 (marquer hauts et bas), matin NY 07:00–10:00, Asie 19:00–21:00.
- Exécution : **08:30–11:00** (autour de l'ouverture des actions à 09:30). À éviter : 12:00–13:00. Après-midi 13:30–16:00 : setup habituel entre 14:00 et 15:00, hors du propos de la leçon.

#### g. Conditions du setup (achat, dans l'ordre)
1. M15 : le marché passe sous un ancien bas ou des creux égaux (sell stops pris). 2. M1–M3 : il remonte et casse le dernier swing high court terme (MSS haussier). 3. L'impulsion laisse un FVG net. 4. Action dans 08:30–11:00. Inverser pour la vente.

#### h. Entrée
- Attendre le retracement : retour dans le FVG ou sur le prix d'ouverture de l'OB haussier. **Buy Limit** au niveau d'ouverture de l'OB ou haut du FVG (+3 pips/ticks pour spread et slippage), ou ordre au marché en lisant le prix.
- **Double FVG** : l'idéal est le plus profond ; l'auteur entre souvent sur le premier (le plus haut) pour ne pas rater le trade, en acceptant un drawdown tant que la structure globale n'est pas invalidée.
- **Invalidation avant entrée** : si le marché atteint l'objectif avant de retracer dans le FVG, annuler (« nix the trade »).

#### i. Stop et sorties
- Stop structurel sous la mèche la plus basse du stop hunt initial.
- **Invalidation dynamique** : le prix redescend dans le FVG et les **corps** de bougies le recouvrent entièrement en clôturant en dessous : fermer à la main sans attendre le stop (« save your stop »).
- Objectif « Low Hanging Fruit » : bord du FVG opposé, 50 % de l'impulsion, ou prochains stops opposés. Bouton **Flatten** dès que le prix effleure l'entrée de la zone cible (bas de la boîte).
- Tolérer les mèches qui s'enfoncent dans le FVG inférieur : accumulation, pas pression vendeuse.

#### j. Risque
- Micro E-mini Nasdaq : 2 $ par point (0,50 $ par tick) ; E-mini : 20 $ par point (5 $ par tick).
- **Limite absolue « compétitive » 4,5 % par trade ; cible habituelle d'un bon trade 3 à 3,5 %.** Chiffres tirés de la démonstration présentée comme un compte réel.
- Exemple en direct : perte latente d'environ 455 $ sur 27 000 $ (≈ 1,6 %), sous le seuil d'invalidation de 3 %.

#### k. Psychologie (spécifique)
- **Piège du P&L** : le regarder est « la pire chose à faire » ; ne regarder que le graphique (« le graphique continue-t-il de me donner du feedback ? »).
- Désensibilisation : anticiper à l'avance le pire scénario permis par le setup (test du 2ᵉ FVG).
- Ne pas anticiper le MSS : attendre de le **voir**.
- « Study Journal » : annoter les setups a posteriori pour entraîner l'œil, comme un chasseur apprend à lire des traces.

#### l. Routine
- Avant 08:30 : hauts/bas de Londres, Asie et matin NY, Equal H/L en M15, graphique nu. Killzone : attendre le stop hunt. M3/M2/M1 : surveiller le swing, attendre sa cassure (MSS), attendre la clôture de la bougie pour confirmer le FVG. Exécution : limit ou marché au retour dans le FVG, stop sous la mèche, définir le Low Hanging Fruit. Sortie : ignorer le P&L, Flatten, annoter dans le Study Journal.

#### m. Cas étudié : achat Nasdaq en direct
- Plongeon en début de matinée, passage de sell stops sur les petites échelles. En M1 : MSS haussier suivi de **deux FVG** (un haut, un plus bas). Hypothèse : changement d'état de livraison (OB haussier), recherche de la buy-side liquidity plus haut ; objectif : un gros FVG baissier (Premium) au-dessus.
- Achat au marché à l'entrée dans le FVG supérieur. Le marché baisse, mèches dans le FVG inférieur, perte latente de 455 $ ; les corps respectent l'inefficience. Retournement vers l'objectif ; Flatten au contact du bas de la boîte cible.
- **+1 190 $** (solde de 26 725 $ à 27 915 $). Un seul trade.

#### n. Abstention et invalidation
- 12:00–13:00 ; aucun pool M15 balayé ; graphique pollué d'indicateurs ; objectif atteint avant l'entrée ; corps qui recouvrent le FVG en sens contraire.

#### o. Automatisation
- Codable : fenêtres horaires, fractales M15, FVG (`High[i−2] < Low[i]`), MSS (clôture ou haut > fractale précédente).
- Difficile : hiérarchiser les Equal H/L pertinents (un robot réagirait au moindre micro-fractal), choisir entre double FVG, juger si les corps « s'attardent » (save the stop).

#### p. Incertitudes
- Frontière entre MSS valide et faux mouvement non définie mathématiquement ; préséance OB contre FVG (théorie : ouverture de l'OB ; en direct : marché dans le FVG supérieur) ; distance du stop en pips non donnée.

### N7 — Turtle Soup Short (famille C)

#### a. Identité
- « ICT Turtle Soup Short » : version propre à l'auteur. Day trading et scalping intraday de haute précision. **NASDAQ (NQ) uniquement**. Unités de temps non nommées (probablement 1 à 3 minutes, déduit). Niveau avancé à expert. Favorable : ouverture de New York, forte expansion vers une liquidité évidente.

#### b. Logique
- Les algorithmes manipulent au-dessus des anciens sommets ou sous les anciens creux ; on entre au moment où le piège se referme, pour accompagner le prix vers la vraie cible opposée.
- Avantage revendiqué : un biais directionnel fort (un côté du marché est « protégé ») + des entrées précises sur des PD arrays (Rejection Block, iFVG, Volume Imbalance).

#### c. Concepts propres
- Rejection Block, Volume Imbalance, iFVG et quadrants, CE appliqué à la mèche d'une bougie précise (3 bougies en arrière), Heaviness : §2.3 et §2.4. Turtle Soup : §2.2.

#### d. Outils
- TradingView (déduit de l'interface) ; Fibonacci utilisé **exclusivement** pour mesurer les quadrants des iFVG (0, 0,25, 0,50, 0,75, 1) ; rectangles orange dégradé pour les iFVG, lignes noires pour les cibles ; heure de New York ; aucun indicateur.

#### e. Analyse top-down
1. **Biais** : décider quel côté de la liquidité est « safe » (ici la buy-side : l'algorithme ne cherchera pas de nouveaux hauts, donc biais baissier).
2. **Draw on Liquidity** (sell-side) : cible court terme (creux formé à 08:30) et cible moyen terme (swing intermédiaire vers 760).
3. **Zones d'intervention** (Premium arrays) entre le prix et la cible : Rejection Block de l'ancien sommet, Volume Imbalances.
4. **Validation par le prix** : dernier sursaut haussier (Turtle Soup) dans ces zones pour initier et accumuler les shorts, puis formation d'un iFVG confirmant que l'algorithme « déroule » vers le bas.

#### f. Temps
- Matinée de New York ; autour de l'ouverture et des statistiques de 08:30. Les liquidités de 08:00 et 08:30 (ou 08:20) forment des creux qui servent d'aimants.

#### g. Conditions du setup
- Biais clair avec liquidité opposée hors d'atteinte ; creux intact et évident sous le prix ; mouvement haussier trompeur dans une inefficience baissière ; réaction sur un PD array en Premium (Rejection Block, Volume Imbalance ou CE d'une mèche passée) ; le prix « tourne sur une pièce de monnaie » et imprime des bougies baissières imposantes, « lourdes ».

#### h. Entrée : pyramidage dans le piège
- **E1, amorçage** : short dès l'entrée dans l'inefficience baissière, avec la conviction que la buy-side ne sera pas violée.
- **E2, Rejection Block** : si le prix « pique » encore, ajouter exactement sur la clôture de la dernière grosse bougie verte.
- **E3, Volume Imbalance et CE de mèche** : si le prix continue, ajouter encore ; l'auteur dit n'avoir « aucune peur » d'ajouter, par confiance dans sa matrice.
- **Confirmation a posteriori** : une fois la baisse engagée, le vide buy-side traversé devient un iFVG ; le prix peut le retester mais ne doit pas **clôturer au-dessus de son quadrant supérieur (75 %)** ; alors le setup est pleinement validé.

#### i. Stop et sorties
- Stop initial juste au-dessus du point le plus haut de la structure (sommet de la mèche de manipulation).
- **BE** dès que la chute valide les iFVG par de fortes bougies baissières (« covers costs »).
- **TP1** : ordre limite de rachat partiel (ex. 15 contrats) **juste sous** le creux de 08:30 — on veut qu'il soit percé par l'accélération, pas touché de justesse. **TP2** : juste au-dessus du swing intermédiaire (au-dessus de 760).
- Règle : toujours placer le TP un peu avant le niveau réel pour garantir l'exécution et ne pas « babysitter » le trade. Une bougie qui clôture sous un PD array en fait un plafond.

#### j. Risque
- Tailles importantes (15 contrats déchargés au TP1). Le risque total est plafonné par le stop dur au-dessus du plus haut absolu, mais il **augmente à chaque ajout**. Pourcentage et drawdown maximal non précisés.

#### k. Psychologie (spécifique)
- Confiance absolue, qualifiée sur le ton du sarcasme de « Voodoo » et d'« acte de précision aléatoire ». Patience : « asseyez-vous et attendez, c'est inévitable ». Discipline de lecture : ce qui compte est **où la bougie clôture** par rapport aux quadrants. Indifférent au bruit extérieur ; refuse toute hybridation avec d'autres théories.

#### l. Routine
- 08:00–08:30 : observer la création de liquidité. Après 08:30 : définir le biais. Tracer les cibles (lignes noires sur les bas de 08:00/08:30), puis la zone d'entrée. Exécuter le pyramidage. Surveiller : Fibonacci sur les iFVG, aucune clôture au-dessus du 75 %. BE. Ordres limites de TP partiel et total. Laisser l'algorithme dérouler.

#### m. Cas étudié : short NQ après 08:30
- Le Nasdaq monte et forme une inefficience baissière ; creux net vers 08:30 ; « la buy-side a l'air safe ». Hypothèse : dernière percée haussière avant l'effondrement vers les bas de 08:30 (cible 1) et 760 (cible 2).
- Entrées E1, E2, E3 comme ci-dessus ; stop au-dessus de la mèche ; iFVG et lourdeur ; BE ; limites de rachat de 15 contrats sous le bas de 08:30, solde juste au-dessus du swing intermédiaire. La vidéo se coupe pendant l'accélération vers le TP1 : **aucun résultat final**.

#### n. Abstention et invalidation
- Une bougie clôture au-dessus du quadrant 75 % de l'iFVG : narratif rompu, sortie anticipée ou stop encaissé. Pas de trade sans Draw on Liquidity clair ou si le côté opposé n'est pas « non protégé ».

#### o. Automatisation
- Codable : filtre après 08:30 ; Rejection Block (clôture de la bougie haussière au plus grand corps sur X bougies) ; Volume Imbalance (écart entre clôture [n] et ouverture [n+1]) ; iFVG et quadrants (range × 0,75, etc.) ; lourdeur `Close[0] < BodyHigh[1]`.
- Discrétionnaire : le biais « buy-side safe » (un robot risque de vendre une vraie cassure) ; ajouter à contre-sens exige un paramétrage de risque extrêmement précis pour éviter la ruine en cas de forte tendance non anticipée.

#### p. Incertitudes
- Comment l'auteur conclut que la buy-side est « safe » (analyse top-down non montrée) ; sa théorie du Turtle Soup annoncée pour une leçon future ; unité de temps ; risque et drawdown maximal. Acronymes SIBI et « BISI » employés pour le même objet.

### N8 — Drawdown Flatlining : dimensionnement dynamique (famille D)

#### a. Identité
- « ICT Drawdown Flatlining » / Dynamic Position Sizing. S'applique à tous les styles ; l'auteur le dit surtout adapté au day trading et au scalping, où l'on peut chercher du 3:1 presque chaque jour, ou au moins deux fois par semaine. Forex, logique générique. Niveau avancé : discipline de fer pour réduire la taille au moment où l'on gagne le plus.
- **Non traités par la note** : analyse, sessions, setup, déclencheur d'entrée. Elle renvoie aux autres Mentorships.

#### b. Logique
- La précision (win rate) n'est pas le facteur décisif : une stratégie peu précise peut être très profitable si les pertes sont contrôlées. Le danger est la **série de pertes inévitable**, que les particuliers ne survivent pas à 5 ou 10 de suite.
- Avantage revendiqué : un ajustement dynamique et asymétrique du levier, qui réduit drastiquement la taille quand la majorité devient euphorique. Cadre théorique cité : théorie des jeux, principe de Kelly, Ralph Vince, Ryan Jones, joueurs de poker.

#### c. Concepts propres
- **Drawdown** (sommet → creux) et **Starting Equity Drawdown** (solde sous le capital initial, psychologiquement dévastateur).
- **Drawdown Flatlining** : structurer la taille pour que la courbe de capital stagne en plateau pendant une série de pertes.
- **Leverage Unit** : fraction du risque maximal, en paliers (ex. 0,50 $, 1 $, 1,50 $ par pip, ou 25 k, 50 k de volume).
- **Win Set Cycle** : 5 gains consécutifs ; selon l'auteur, la probabilité d'une série de pertes grimpe ensuite.
- **Soft Start** : jamais de risque maximal au démarrage d'une session ou d'un compte ; commencer par la plus petite unité.

#### d. Outils
- Un **tableur** pour la courbe d'équité et le calcul de la taille du trade suivant. La courbe de compte en direct est « le pire indicateur » (les baisses poussent à l'overtrading, les hausses à l'excès de confiance) : désactiver son affichage en temps réel.

#### i. Stop et sorties (structure mathématique)
- R:R idéal **3:1**. Exemples Forex : day trading stop 20 pips / objectif 60 ; scalping stop 10 / objectif 30. Un R:R inversé (gagner 20 pips, perdre 40) détruit un compte même avec un taux de réussite raisonnable.

#### j. Risque : le cœur de la stratégie
1. **Risque de base** : 1 à 2 % max par trade (3 % exceptionnellement ; 5 à 7 % seulement sur des comptes « kamikazes » de test, déconseillé).
2. **Soft Start (option 1, la plus sûre)** : départ à la plus petite unité (ex. 25 k ou 0,50 $/pip). Passage au palier supérieur **seulement si** le trade précédent est gagnant **et** l'équité actuelle est supérieure à l'équité de départ.
3. **Perte** : dès **une seule** perte, retour immédiat à la plus petite unité, maintenue tant qu'un trade gagnant n'est pas validé.
4. **Win Set Cycle** : après **5 gains consécutifs**, le 6ᵉ trade est à l'unité minimale (le compte est sur un sommet d'équité ; la série de pertes est statistiquement attendue). Le compteur repart à zéro.
5. **Effet** : la courbe monte en escalier pendant les séries de gains et reste plate pendant 5 à 10 pertes.
- Plafond : la taille ne dépasse jamais 2 % du solde actuel.

#### k. Psychologie (spécifique)
- Vivre une série de 5 à 10 pertes en démo. **Martingale interdite** : face à une perte, un simple « suivant ». **Euphorie** : au moment où l'on a envie de poster sa courbe et de pousser à 2 %, c'est là qu'il faut freiner. Analogie : les joueurs de poker gagnent par la gestion de la mise, pas par leurs cartes.

#### l. Routine post-trade
1. Clôture (TP ou SL). 2. Saisie immédiate dans le tableur. 3. Taille suivante : perte → minimum ; 5ᵉ gain consécutif → minimum ; gain avec solde supérieur au dépôt initial → un palier de plus, sans dépasser 2 %. Capital sous le capital de départ → minimum.

#### m. Cas étudiés (échantillon de 20 trades, capital 5 000 $)
- **A, novice** : R:R inversé (risque 40 pips pour 20), 2 % fixe : drawdown destructeur sous 5 000 $.
- **B, classique** : R:R 1:1, 2 % fixe : la courbe monte puis passe sous 5 000 $ pendant la série de pertes.
- **C, flatlining classique** : R:R 1:1, passage à 1 $/pip à chaque perte et remontée à chaque gain : jamais sous 5 000 $.
- **D, « méthode ICT optimisée »** : R:R 3:1 et Soft Start ; 5 gains avec des lots de 0,50 → 1,00 → 1,50 → 2,00 → 2,50 $/pip, puis perte au lot minimum de 0,50 $/pip et deuxième perte au minimum : croissance exponentielle suivie de plateaux indolores.
- La note annonce « 5 études de cas » mais n'en décrit que 4 (voir §4.3).

#### n. Invalidation
- Si le système d'entrée sous-jacent a un taux de réussite catastrophique et ne produit jamais de séries de gains, le compte reste bloqué à l'unité minimale : à l'abri de la ruine, mais sans croissance.

#### o. Automatisation
- **Immédiate et intégrale** : « anti-Martingale modifiée », indépendante de l'entrée. Variables globales pour la série de gains, le solde de départ, le dernier résultat ; arbre de décision (perte → min ; série = 5 → min et remise à zéro ; solde < départ → min ; sinon +1 palier, plafonné à 2 %).

#### p. Incertitudes
- Aucun système d'entrée. La formule des paliers n'est pas donnée : elle dépend du « confort » de chacun (0,50 $ en 0,50 $, 25 k en 25 k).

---

## 4. Analyse croisée

### 4.1 Invariants (reviennent dans plusieurs notes)

| Règle | Notes |
|---|---|
| Graphique nu, aucun indicateur | N3, N4, N5, N6, N7 |
| Heure de New York obligatoire | N2, N4, N5, N6, N7 |
| Une prise de liquidité précède tout signal | N2 (Judas), N4, N5, N6, N7 |
| Le FVG est la zone d'entrée au retracement | N3, N4, N5, N6 |
| Cible = liquidité opposée ou premier objectif logique | N2, N3, N4, N5, N6, N7 |
| Fenêtre 08:30–11:00 NY | N4, N5, N6 (N7 : après 08:30) |
| Abstention 12:00–13:00 NY | N4, N6 |
| Ne pas trader chaque jour ou chaque session | N2, N4, N5 |
| Biais descendant des grandes unités de temps vers les petites | N1, N2, N3, N4, N5 |
| Pas de revanche, pas de martingale | N3, N5, N8 |
| Pratique en démo, replay ou journal avant le réel | N2, N5, N6, N8 |

### 4.2 Divergences entre notes

| Sujet | Écart |
|---|---|
| **Fuseau** | N2 : EST strict UTC−5 toute l'année, sans heure d'été. N4–N7 : heure locale de New York (EST/EDT). Les contextes diffèrent (Forex hebdomadaire contre futures intraday), la note ne le tranche pas. |
| **Order Block** | N3 série de bougies avec FVG ; N6 « changement d'état de livraison » avec ouverture comme niveau clé ; N7 n'utilise pas l'OB mais le Rejection Block. |
| **Stop** | Structurel (N3–N7) contre distance fixe en pips : 50 (N2), 20–30 (N1), exemples 10 ou 20 (N8). |
| **Risque par trade** | N1 ≤ 2 % (1–1,5 % conseillé) ; N8 1–2 % (3 % exceptionnel, 5–7 % sur comptes de test) ; N6 3–3,5 % usuel, 4,5 % max ; N2, N3, N4, N5, N7 : non chiffré. |
| **Moment de l'entrée** | N3 : agressive avant le MSS ou classique après. N5 : après le MSS, sans bougie de confirmation en plus. N6 : attendre de voir le MSS, ne pas l'anticiper. N7 : pyramidage avant toute confirmation. |
| **Ordre stop ou limite** | N2 utilise un Sell Stop (approche Lazy) ; N5 juge le Sell Stop sous le FVG moins bon (slippage). Marchés et logiques différents. |
| **Sortie** | Horaire (N2, jeudi ; N4, avant midi ou clôture), sur cible proche (N5, N6, flatten), par ordres limites (N7), partiels + BE + runner (N1), extension Fibonacci (N3). |
| **Position qui va contre soi** | N3 : couper si l'ITH est cassé. N6 : tolérer le drawdown tant que les corps respectent le FVG. N7 : ajouter. N8 : réduire la taille du trade suivant après une perte. |
| **Clôture ou mèche** | La mèche suffit pour une cassure (N2, N6) ; la clôture compte pour valider une zone (N7 : quadrant 75 % ; N6 : corps recouvrant le FVG). |
| **Fréquence** | N4 : jusqu'à deux trades par jour, un seul si le matin gagne. N5 : « un excellent setup par semaine ». N2 : mardi et mercredi seulement. |

### 4.3 Incohérences internes aux notes

- **N2** : « 4:00 AM EST » est glosé « Midnight NY Time en Standard Time », ce qui ne colle pas ; le stop de 50 pips est attaché à l'entrée agressive (Partie 8) mais l'arbre de décision l'associe au mode continuation et le « plus haut du jour » au mode retournement ; le glossaire contient un terme « Flout » non éclairci.
- **N7** : SIBI dans les concepts, « BISI » dans le cas d'étude.
- **N8** : « 5 études de cas » annoncées, 4 décrites ; la note affirme que les simulations « prouvent mathématiquement » l'avantage, alors que ce sont des illustrations sur 20 trades.
- **N4** : l'après-midi est donnée de 13:30 à 16:00 (Partie 2), puis comme débutant « techniquement » à 13:00 avec une macro à 13:30 (Partie 5).

### 4.4 Niveau de preuve

Aucune note ne donne un taux de réussite, une espérance, une taille d'échantillon ou un relevé de courtier.

| Note | Élément avancé | Nature |
|---|---|---|
| N1 | Franc suisse 2010 (> 2 300 points), rendements 2012 | Deux cas choisis par l'auteur |
| N2 | USDCAD | Analyse de scénario, aucun résultat |
| N3 | Baisse de « 14 500 points » | A posteriori, appel antérieur déclaré, pas d'exécution montrée |
| N4 | Achat NQ à 13:30 | Un trade en direct, sans P&L chiffré |
| N5 | ≈ +125 handles | Un seul exemple |
| N6 | +1 190 $ | Un seul trade, présenté comme un compte réel |
| N7 | — | Vidéo coupée avant le résultat |
| N8 | Croissance du compte | Simulation illustrative sur 20 trades, 4 cas |

Plusieurs éléments sont des **inférences de l'analyste** et non des propos de l'auteur : stop de N4, unités de temps de N7, heures de l'Asian Range de N2, clôtures à 11:50 et 15:55 de N4.

### 4.5 Lacunes communes

- Aucune règle objective de **biais journalier ou hebdomadaire** dans N3, N4, N5, N7 (renvoyée à plus tard) ; N1 et N2 en donnent une méthode.
- **BE et trailing** : mécaniques seulement dans N1 (BE après TP1) et N7 (BE après confirmation par l'iFVG).
- **Pourcentage de risque** absent de N2, N3, N4, N5, N7.
- **Paramètres manquants** : réglages Fibonacci (N3), heures de l'Asian Range et de la sortie du jeudi (N2), unité d'exécution (N7), taille des paliers (N8).
- **Subjectivité** : OB, ITH, « heaviness », « displacement », « côté safe » ne sont pas définis par des seuils.

---

## Ce que ça change pour moi

À titre d'information, en lien avec les règles du projet `trading-operating-system` (`04_code/.claude/CLAUDE.md`, `04_code/context/project/state.md`) :

- **Statut.** Ce matériel est de la connaissance. La recherche d'edge est close (ADR 0002) et toute règle de trading passe par une gate du Risk Engine (ADR 0007) : rien de ceci ne devient du code sans décision et ADR.
- **Écart de risque.** Les notes parlent de 1 à 4,5 % par trade. Les limites du compte réel écrites par l'utilisateur dans le projet sont de 0,1 % par trade, 5 % par jour, 10 % au total. Les chiffres des notes ne sont pas à importer.
- **N7.** Le pyramidage contre le mouvement ajoute à une position perdante : c'est une moyenne à la baisse, que `.claude/CLAUDE.md` interdit (« pas de martingale, pas de grille, pas de moyenne à la baisse »).
- **N8.** Seule brique indépendante de toute entrée. Son volet « réduire après une perte » va dans le sens d'un verrou de risque ; son volet « monter d'un palier après un gain » augmenterait le risque et serait une décision à prendre explicitement.
- **Non fait.** Aucune comparaison avec la fiche de la stratégie S01 du projet n'a été faite ici.

## Questions ouvertes

- Ces notes doivent-elles alimenter S01 ou rester de la connaissance de référence ?
- Quelles informations manquantes (§4.5) faut-il aller chercher dans les vidéos elles-mêmes ?
- Fuseau : EST strict (N2) ou heure locale de New York (N4–N7) ? À quel marché chaque règle s'applique-t-elle ?
- Comment définir objectivement un biais journalier, puisque N3, N4, N5 et N7 ne le font pas ?

## Liens

- Projet : [[20_PROJECTS/ACTIVE/trading-operating-system/HANDOFF|HANDOFF du projet]]
- Notes sources : les 8 fichiers du dossier `07_trading_strategy`
