---
auteur_chaine: "Chart Fanatics (Invité : Matteo Conti ; Animateur : Riz Iqbal / Words of Rizdom)"
url: https://www.youtube.com/watch?v=yW6c0K8uGvw
date_analyse: 2026-11-21
type: analyse-video-trading
marches:
  - Actions
  - Futures
  - ETF
  - Matières premières
instruments:
  - QQQ
  - NQ
  - ES
  - S&P 500
  - Nasdaq 100
  - Crude Oil
  - Actions individuelles US
  - Actions individuelles Europe
  - Small Caps
  - Mid Caps
horizon:
  - intraday
  - swing
  - moyen terme
style:
  - systématique
  - quantitatif
  - automatisé
  - scalping
  - day trading
  - swing
  - momentum
  - event-driven
  - anomalie saisonnière/horaire
timeframes:
  - M1
  - M30
  - D1
sessions:
  - Session US régulière (RTH)
  - Session Overnight US
  - Ouverture Europe
niveau_de_detail_de_la_video: moyen
exploitabilite: 3/5 — Le pipeline quantitatif et les 4 squelettes de règles sont exploitables comme bases de backtest, mais les paramètres fins (coûts, filtres, slippage, stop-loss exacts) restent à définir et valider.
statut: a-tester
tags:
  - trading
  - strategie
  - video-youtube
  - trading/strategie
  - trading/quantitatif
  - trading/automatisation
  - trading/backtesting
  - trading/money-management
---

# Pipeline institutionnel et 4 stratégies systématiques issues de la recherche (Matteo Conti)

> [!warning] Périmètre d'extraction
> Cette analyse repose sur l'intégralité de la transcription audio et des métadonnées de la vidéo. Les éléments purement visuels non verbalisés (schémas tracés au tableau blanc, liens ou diapositives éventuellement affichés à l'écran) n'étaient pas accessibles lors de l'analyse ; aucune donnée visuelle non énoncée n'a été supposée.

## 1. Résumé exécutif

La vidéo ne présente pas une stratégie unique discrétionnaire, mais une **méthodologie institutionnelle complète de création de systèmes de trading** (un pipeline en six étapes allant de la recherche académique ou industrielle jusqu'au déploiement automatisé) illustrée par **quatre stratégies concrètes** [Explicite]. L'invité, Matteo Conti (ancien trader bancaire revendiquant plus de **30 millions d'euros** de gains pour une banque européenne et jusqu'à **400+ stratégies** simultanées), oppose les particuliers qui « chassent des trades isolés » aux institutionnels qui construisent des **portefeuilles de stratégies validées statistiquement et décorrélées** [Explicite]. L'edge revendiqué repose sur des inefficiences documentées par des papiers publics (notamment sur [[SSRN]]) : contraintes structurelles d'ouverture de marché (**Opening Range Breakout**), algorithmes d'exécution institutionnels (**VWAP M1**), lenteur de diffusion de l'information et contraintes de liquidité (**Post-Earnings Announcement Drift**), et prime de risque ou faible liquidité nocturne (**Overnight Market Anomaly**) [Explicite]. Le système présenté est à un stade de **cadre de recherche et de prototypes de départ** plutôt que de systèmes clés en main : chaque stratégie doit être codée, backtestée et stress-testée par le trader avant toute mise en réel [Explicite].

> [!info] Ce qu'il faut retenir
> 1. **Ne pas copier les papiers tels quels :** 90 % à 95 % des idées institutionnelles viennent de papiers de recherche ([[SSRN]]), mais il faut en extraire les conclusions et le **« pourquoi »** (l'inefficience sous-jacente) pour bâtir des règles adaptées et éviter l'[[Alpha Decay]] [Explicite].
> 2. **Toute stratégie exige 3 composantes strictes :** une règle d'**entrée**, une règle de **sortie** (TP, SL et/ou sortie temporelle) et un **position sizing** (1 contrat fixe en développement, puis [[Volatility Targeting]] en live) [Explicite].
> 3. **La validation prime sur le backtest :** tout système doit passer un découpage **In-Sample / Out-of-Sample** (ex. **80 % / 20 %**) contre l'[[Overfitting]], suivi d'une [[Analyse de Monte Carlo]] (**10 000 à 20 000 simulations** en reshuffle et bootstrapping) [Explicite].
> 4. **Simplicité et décorrélation :** la complexité crée de la fragilité ; **80 %** des gains bancaires de l'auteur provenaient de stratégies extrêmement simples, et l'objectif pour un particulier est de faire tourner au moins **3 à 4 stratégies décorrélées** en parallèle [Explicite].
> 5. **L'automatisation accessible via LLM :** depuis **2023**, les grands modèles de langage permettent aux particuliers de résumer des papiers de **30 à 60 pages** et de coder leurs règles de façon itérative (ex. sur [[MultiCharts]] en EasyLanguage ou [[TradingView]] en Pine Script) [Explicite].

## 2. Fiche d'identité de la stratégie

| Caractéristique | Détail extrait de la vidéo | Source |
| :--- | :--- | :--- |
| **Nom de la stratégie** | Pipeline institutionnel quantitatif illustré par 4 stratégies : 1) **Opening Range Breakout (ORB)**, 2) **VWAP Crossover**, 3) **Post-Earnings Announcement Drift (PEAD)**, 4) **Overnight Market Anomaly** | [Explicite] |
| **Marchés et instruments** | Futures indices (**NQ**, **ES**), ETF (**QQQ**), indices actions (**S&P 500**, **Nasdaq 100**), matières premières (**Crude Oil**), actions individuelles (**small caps**, **mid caps** US et Europe ; Asie évoquée par l'animateur) | [Explicite] |
| **Style de trading** | Systématique, quantitatif, automatisé (ou semi-automatisé / aide à la confirmation manuelle) ; couvre **scalping/intraday** (VWAP M1), **day trading momentum** (ORB), **event-driven / swing** (PEAD) et **anomalie overnight** | [Explicite] |
| **Horizon** | Très court terme (**M1** intraday), **intraday** (jusqu'à **15h30 ET**), **overnight** (**16h00 à 9h30 ET**) et **moyen terme / swing** (**60 jours de bourse**, soit ~**3 mois**) | [Explicite] |
| **Timeframes utilisés** | **1 minute (M1)** pour la stratégie VWAP ; **30 minutes** (range 9h30–10h00 ET) pour l'ORB ; **Journalier (D1)** pour PEAD et Overnight | [Explicite] pour M1 et range 30 min ; [Déduit] D1 pour PEAD (entrée ouverture J+1, sortie 60 jours) et Overnight (clôture/ouverture) |
| **Sessions ciblées** | Session régulière US (**9h30 – 16h00 ET**), session overnight US (**16h00 – 9h30 ET**), ouvertures européennes (**9h00** heure locale) | [Explicite] |
| **Type d'approche** | **Quantitative / technique** (ORB, VWAP, Overnight) et **mixte fondamentale + prix** (PEAD : surprise sur [[EPS]] vs consensus analystes + réaction prix) | [Explicite] |
| **Niveau d'expérience requis selon l'auteur** | Accessible au trader particulier moyen sans compétences avancées en programmation grâce aux LLM et aux logiciels grand public, à condition de suivre rigoureusement le processus scientifique | [Explicite] |
| **Capital ou compte mentionné** | Exemples pédagogiques cités : portefeuille actions de **100 000 $**, risque fixe de **10 000 $/trade** ou drawdown de **10 000 $** (exemples illustratifs). Comptes prop firm mentionnés uniquement dans la publicité sponsorisée (**20 000 $ à 150 000 $**, jusqu'à **20 comptes**) | [Explicite] |

## 3. Philosophie et logique de l'edge

### Hypothèse de marché et origine de l'edge
* **Validité statistique vs trade isolé :** Un particulier cherche un setup ponctuel censé gagner ; un institutionnel cherche une stratégie validée dont l'espérance statistique se réalise sur un grand échantillon (ex. **70 % de win rate** sur **100 trades** ne garantit rien sur un trade unique) [Explicite].
* **L'edge vient d'une inefficience explicable (« le pourquoi ») :** Une stratégie ne mérite d'être tradée que si l'on comprend la cause structurelle, microstructurelle ou comportementale de son rendement [Explicite] :
  * **Stratégie 1 (ORB) :** Contrainte structurelle institutionnelle — de nombreux fonds (hedge funds, fonds de pension) ne peuvent ou ne veulent intervenir qu'à partir de **9h30 ET**. Les informations accumulées la nuit (news, earnings, positionnement global) créent une collision d'ordres dans les **30 premières minutes**, révélant un déséquilibre acheteurs/vendeurs trop vaste pour être absorbé immédiatement, générant un momentum intraday [Explicite].
  * **Stratégie 2 (VWAP) :** Flux d'exécution — presque tous les traders institutionnels utilisent quotidiennement des **VWAP algos** (algorithmes de participation au volume visant un prix d'exécution proche du [[VWAP]]). Ces algos envoient plus d'ordres quand le volume augmente, amplifiant les mouvements directionnels lors des croisements du VWAP [Explicite].
  * **Stratégie 3 (PEAD) :** Réfutation empirique de l'[[Hypothèse d'efficience des marchés]] (EMH) par deux mécanismes : (1) **faible couverture d'analystes** sur les small/mid caps (diffusion lente de l'information), (2) **contraintes de liquidité** obligeant les gérants de fonds à étaler leurs achats sur **10 jours** ou plusieurs semaines [Explicite].
  * **Stratégie 4 (Overnight) :** Deux théories coexistent : (1) **prime de risque overnight** (rémunération pour détenir une position marché fermé et liquidité réduite — jugée partielle car **90 %** des gains paraît élevé pour ce seul facteur), (2) **liquidité nocturne réduite** provoquant des réactions de prix plus agressives aux nouvelles nocturnes, suivies d'un retour vers la juste valeur (reversal) durant la séance régulière [Explicite].

### Principes fondamentaux et croyances de l'auteur
* **Simplicité > Complexité :** La complexité n'augmente pas la rentabilité ; elle crée de la **fragilité** en multipliant les points de rupture. L'auteur affirme que **80 %** de ses **30 millions d'euros** de gains en banque venaient de stratégies très simples [Explicite].
* **Ne jamais copier un papier mot pour mot :** Copier les règles exactes d'une étude publiée expose directement à l'[[Alpha Decay]] (ex. chute de la courbe d'équité après la date de publication d'un papier de **2018**) [Explicite].
* **Décorrélation des stratégies :** L'objectif final n'est pas une stratégie miracle mais un **portefeuille de stratégies décorrélées** (ex. combiner suivi de tendance et retour à la moyenne / [[Mean Reversion]]) afin de générer des profits mensuels plus réguliers et amortir les drawdowns [Explicite].
* **Adaptation permanente :** Les stratégies finissent par cesser de fonctionner ; le métier de trader consiste à maintenir un cycle continu de recherche, validation, surveillance et renouvellement [Explicite].

### Ce que l'auteur dit éviter ou ne jamais faire
* Passer directement d'une idée (ex. vue sur YouTube) au trading en argent réel sans codage, backtest ni validation [Explicite].
* Backtester manuellement plutôt qu'à l'aide d'un code rejouant objectivement l'historique [Explicite].
* Sur-optimiser (**overfitter / curve-fitter**) en ajoutant trop de règles ou paramètres pour embellir la courbe In-Sample [Explicite].
* Trader en live avec un nombre fixe de contrats (ex. **1 contrat**) sans ajustement à la volatilité, car les journées très volatiles finissent par dicter toute la performance [Explicite].
* Appliquer le PEAD sur des **mega caps** (ex. Tesla, Nvidia, Apple) où l'edge a disparu selon un papier de **2021** [Explicite].
* Compter sur le côté **short** du PEAD sans prudence, car les dirigeants (CEO) pré-annoncent fréquemment les mauvais résultats pour amortir le choc [Explicite].
* Traiter un LLM comme un développeur senior autonome en lui demandant tout en un seul bloc au lieu d'itérer étape par étape [Explicite].

## 4. Analyse du contexte de marché (top-down)

La méthode de l'auteur ne repose pas sur une analyse discrétionnaire top-down multi-timeframes classique (type biais macro quotidien sur graphique H4/D1 avant entrée M5), mais sur un **filtrage structurel et de régime au niveau du portefeuille et du choix d'instrument** [Déduit : l'auteur présente des règles purement systématiques sans lecture discrétionnaire préalable des tendances supérieures].

1. **Choix de l'univers et adéquation à l'inefficience :**
   * Pour **VWAP** : sélectionner des instruments liquides sur lesquels les institutionnels déploient massivement des algos VWAP (QQQ, NQ, ES, Crude Oil, actions liquides) [Explicite].
   * Pour **PEAD** : filtrer l'univers sur les **small caps et mid caps** (US ou Europe, potentiellement Asie) et exclure les **mega caps** sur-couvertes [Explicite].
   * Pour **ORB** et **Overnight** : indices actions liquides (ex. NQ, S&P 500) [Explicite].
2. **Analyse macro / fondamentale :**
   * Utilisée uniquement pour la stratégie **PEAD** via la comparaison entre le bénéfice par action publié (**EPS réel**) et le **consensus des analystes (EPS attendu)**, ainsi que la vigilance sur les pré-annonces (pre-announcements) des dirigeants [Explicite].
   * Pour **ORB** et **Overnight**, les news et earnings nocturnes expliquent théoriquement le déséquilibre ou le gap, mais aucun filtre macro spécifique n'est codifié dans les règles de départ [Explicite].
3. **Régime de marché (tendance / mean reversion / volatilité) :**
   * Plutôt que de prédire manuellement le régime du jour, l'auteur gère les régimes de marché en faisant tourner simultanément des **stratégies décorrélées** (tendance + mean reversion) et en adaptant la taille de position à la volatilité du jour via le [[Volatility Targeting]] [Explicite].
   * L'auteur indique toutefois adapter le nombre de ses systèmes personnels actifs (entre **25 et 100 systèmes**) selon les conditions de marché en cours [Explicite], sans préciser les critères chiffrés d'activation/désactivation [Flou : métriques de changement de régime non détaillées].

## 5. Processus d'analyse technique, étape par étape

La vidéo décrit deux processus séquentiels : le **pipeline global de construction d'une stratégie** (cœur de la vidéo) et la **procédure technique spécifique à chacune des 4 stratégies**.

### A. Pipeline institutionnel de création et déploiement d'une stratégie (6 étapes)

1. **Sourcing d'une idée fondée sur la recherche [Explicite] :**
   * *Action :* Rechercher des études académiques ou industrielles gratuites sur [[SSRN]].
   * *Élément observé :* Conclusions empiriques (**findings**) et mécanisme explicatif (**the why**). Utiliser un LLM pour décortiquer les papiers de **30 à 60 pages**.
   * *Critère de validation :* Présence d'une raison logique/structurelle justifiant la persistance future de l'anomalie.
   * *Erreur à éviter :* Copier les règles exactes du papier 1 pour 1 (risque d'[[Alpha Decay]]).
2. **Formalisation stricte des règles [Explicite] :**
   * *Action :* Définir sans ambiguïté trois blocs : **Entrée**, **Sortie** (TP, SL et/ou sortie temporelle) et **Position Sizing** (commencer avec **1 contrat fixe** sur futures ou un **% fixe** sur actions).
   * *Critère de validation :* Règles suffisamment précises pour être exécutées par une machine.
   * *Erreur à éviter :* Omettre le position sizing ou ajouter trop de filtres dès le départ.
3. **Encodage itératif [Explicite] :**
   * *Action :* Traduire les règles en code (ex. EasyLanguage sur MultiCharts ou Pine Script sur TradingView) avec l'aide d'un LLM (en lui fournissant éventuellement la documentation du langage).
   * *Procédure itérative :* Coder uniquement l'entrée -> vérifier son exécution sur données -> ajouter la sortie -> vérifier -> ajouter le position sizing -> vérifier.
   * *Erreur à éviter :* Demander au LLM un code complet complexe en une seule fois sans vérifier chaque brique.
4. **Backtesting automatisé [Explicite] :**
   * *Action :* Rejouer l'historique automatiquement (ex. sur **5 à 10 ans** de données).
   * *Éléments observés :* Courbe d'équité, **Net Profit**, **Win Rate**, **Average Trade Win**, **Drawdown** (sommet à vallée du P&L cumulé).
   * *Critère de validation :* Profit net positif et comportement cohérent sur les données de développement.
   * *Erreur à éviter :* Backtester manuellement.
5. **Validation statistique en deux temps [Explicite] :**
   * *Phase 5a — Split Test (In-Sample / Out-of-Sample) :* Séparer l'historique (ex. **80 % In-Sample** pour optimiser/ajouter des règles, **20 % Out-of-Sample** règles figées). *Critère :* La stratégie doit conserver de bons résultats en Out-of-Sample ; sinon il y a [[Overfitting]].
   * *Phase 5b — Simulations de Monte Carlo (**10 000 à 20 000 simulations**) :*
     * *Reshuffle* (réordonnancement des trades) : vérifier que la dispersion des courbes reste étroite autour de la moyenne et que les séries perdantes max n'explosent pas.
     * *Bootstrapping / Resampling* (rééchantillonnage avec remise) : extraire la distribution des profits attendus et les probabilités de drawdown (ex. seuil à **5 %** de probabilité de dépasser un drawdown donné après X trades) servant de seuils d'alerte en live.
6. **Déploiement automatisé et monitoring [Explicite] :**
   * *Action :* Mettre la stratégie en exécution automatique (ou l'utiliser comme signal de confirmation).
   * *Suivi :* Surveiller (1) la performance par rapport aux repères Monte Carlo et (2) le risque ; effectuer une **revue mensuelle** des stratégies actives et relancer le pipeline pour en développer de nouvelles.

### B. Lecture technique opérationnelle par stratégie

1. **Stratégie 1 — Opening Range Breakout (ORB) [Explicite] :**
   * *Timeframe :* Range défini sur les **30 premières minutes** (**9h30 – 10h00 ET**) ; timeframe des bougies d'exécution non précisé [Flou : bougie 1 min, 5 min ou 30 min non spécifiée].
   * *Action :* Tracer le **plus haut (high)** et le **plus bas (low)** du range **9h30 – 10h00 ET** -> attendre une **clôture au-dessus du high** pour entrer Long -> placer SL au low du range, TP à **1:1 ou 1:2**, et clôture temporelle à **15h30 ET**.
   * *Erreur à éviter :* Privilegier le short (moins efficace car les acheteurs absorbent le déséquilibre sous le bas du range).
2. **Stratégie 2 — VWAP Crossover [Explicite] :**
   * *Timeframe :* **1 minute (M1)**.
   * *Action :* Tracer le **VWAP ancré à l'ouverture** (**9h30 ET** US ou **9h00** Europe) -> attendre la clôture d'une bougie M1 au-dessus (Long) ou en dessous (Short) du VWAP -> clôturer lorsque le prix recroise/clôture de l'autre côté du VWAP.
   * *Point à optimiser :* Déterminer en backtest combien de minutes/heures après l'ouverture attendre pour avoir assez de volume accumulé.
3. **Stratégie 3 — Post-Earnings Announcement Drift (PEAD) [Explicite] :**
   * *Timeframe :* **Journalier (D1)** [Déduit : entrée à l'ouverture du lendemain et détention 60 jours de bourse].
   * *Action :* Sur un panier de **20 à 30 actions** (small/mid caps) publiant leurs résultats -> vérifier que **EPS réel > EPS consensus** ET que la **réaction prix est positive** (ex. gap haussier) -> acheter à l'ouverture du jour suivant -> clôturer après **60 jours de bourse** (avec SL éventuel à tester en In-Sample).
   * *Erreur à éviter :* Trader les mega caps ou ignorer les pré-annonces des dirigeants.
4. **Stratégie 4 — Overnight Market Anomaly [Explicite] :**
   * *Timeframe :* **Journalier / Horaires de session** (**16h00 ET** et **9h30 ET**).
   * *Action :* Acheter l'indice (ex. **NQ**) à **16h00 ET** -> clôturer la position à **9h30 ET** le lendemain. (Variante suggérée à explorer : appliquer une logique ORB uniquement durant la session overnight).

## 6. Outils, indicateurs et éléments d'analyse

### 6.1 Plateformes et logiciels

* **Outils recommandés ou cités par Matteo Conti dans sa méthode :**
  * **[[MultiCharts]] :** Plateforme favorite de l'auteur (précise ne pas être affilié). Utilise le langage **EasyLanguage** (jugé très intuitif), dispose d'une infrastructure de backtest solide et permet de lancer des simulations **Monte Carlo** [Explicite].
  * **[[TradingView]] :** Cité comme alternative populaire utilisant le langage **Pine Script** [Explicite].
  * **Grands Modèles de Langage ([[ChatGPT]] et autres LLM) :** Utilisés pour (1) résumer et extraire les findings/raisons de papiers académiques de 30 à 60 pages, (2) coder itérativement les stratégies en leur fournissant au besoin les manuels de programmation (ex. manuel Pine Script) [Explicite].
* **Plateformes et services sponsorisés par la chaîne Chart Fanatics (hors méthode directe de Matteo Conti) :**
  * **NinjaTrader** (sponsor officiel : charting, DOM, Market Replay, 2 semaines d'essai gratuit) [Explicite].
  * **Apex Trader Funding** (sponsor prop firm futures : comptes 20k à 150k, jusqu'à 20 comptes, plateformes compatibles mentionnées : **WealthCharts**, **Tradovate**, **Rithmic**) [Explicite].
  * **TradeZella** (sponsor journal de trading automatisé, replay tick par tick, backtest et AI co-pilot) [Explicite].
  * **Chart Academy** (plateforme éducative gratuite de la chaîne), **Deepcharts** (description uniquement) [Explicite].

### 6.2 Indicateurs et outils graphiques

| Outil / Indicateur | Rôle dans la stratégie | Paramètres exacts | Timeframe | Source |
| :--- | :--- | :--- | :--- | :--- |
| **Opening Range (High / Low)** | Définir le seuil de cassure haussière (entrée) et le niveau d'invalidation (SL) pour la Stratégie 1 (ORB) | Fenêtre fixe de **9h30 à 10h00 ET** (30 premières minutes RTH) | Plage 30 min (timeframe bougie signal non précisé) | [Explicite] |
| **[[VWAP]] (Volume Weighted Average Price)** | Signal directionnel (prix > VWAP = Long ; prix < VWAP = Short) et signal de sortie (recroisement) pour la Stratégie 2 | Prix moyen pondéré par le volume cumulé, **ancré à l'ouverture de séance** (**9h30 ET** US / **9h00** Europe) ; option alternative à tester : inclure VWAP veille | **M1 (1 minute)** | [Explicite] |
| **Mesure de volatilité (pour [[Volatility Targeting]])** | Ajuster dynamiquement le nombre de contrats pour maintenir un risque en dollars constant | Non précisé mathématiquement (ex. ATR ou écart-type non nommés ; pour l'ORB, largeur du range 9h30–10h00 ET utilisée comme proxy visuel de volatilité) | Journalier / Intraday selon stratégie | [Flou] : formule exacte de mesure de la volatilité non fournie |
| **Surprise EPS (donnée fondamentale)** | Filtre d'entrée pour la Stratégie 3 (PEAD) | **EPS réel > EPS estimé par le consensus des analystes** (écart aussi utilisable pour le sizing) | Trimestriel (publications d'earnings) | [Explicite] |
| **Outils de validation statistique (Split Test & Monte Carlo)** | Détecter l'overfitting et estimer la distribution des rendements/drawdowns | Split **80 % In-Sample / 20 % Out-of-Sample** (exemple cité) ; **10 000 à 20 000 simulations** Monte Carlo (Reshuffle + Bootstrapping) | Historique multi-annuel (ex. **5 à 10 ans**) | [Explicite] |

### 6.3 Éléments d'analyse

* **Déséquilibre acheteurs/vendeurs (Imbalance) :** Accumulation d'ordres overnight (news, earnings, positionnement global) qui se confrontent à l'ouverture de **9h30 ET** durant les 30 premières minutes et se prolongent sur la journée si le marché ne peut les absorber [Explicite].
* **[[VWAP]] (Volume Weighted Average Price) :** Défini par l'auteur comme le prix moyen de tout ce qui a été échangé jusqu'à un instant donné, pondéré par le volume [Explicite].
* **Algorithmes d'exécution VWAP (VWAP Algos) :** Algorithmes institutionnels de participation au volume envoyant plus d'ordres lors des pics de volume afin d'obtenir une exécution proche du VWAP [Explicite].
* **Gap overnight / Gap post-earnings :** Écart de prix entre la clôture de la veille et l'ouverture du jour suivant (utilisé comme révélateur de l'imbalance dans l'ORB, comme réaction positive dans le PEAD et comme source de rendement dans l'Overnight Anomaly) [Explicite].
* **Surprise de résultats (Earnings Surprise) :** Différence positive (beat) ou négative (miss) entre l'EPS publié et l'estimation du consensus des analystes [Explicite].
* **Cross-sectional trading (Trading en coupe transversale) :** Approche appliquée simultanément sur un panier d'actifs (ex. **20 à 30 actions** pour le PEAD) plutôt que sur un seul instrument [Explicite].
* **Drawdown (Peak-to-Valley) :** Défini par l'auteur comme la baisse maximale du pic au creux du P&L cumulé lors d'une mauvaise passe [Explicite].

## 7. Sources et données employées

* **[[SSRN]] (Social Science Research Network) :** Plateforme gratuite citée comme la source principale où **90 % à 95 %** des traders institutionnels trouvent leurs idées de stratégies (recherches académiques universitaires et recherches industrielles publiées par des gérants/traders) [Explicite].
* **Revues financières à comité de lecture (Peer-reviewed financial journals) :** Garantissent selon l'auteur que les résultats empiriques initiaux ont été vérifiés par des pairs [Explicite].
* **Papiers de recherche spécifiquement cités :**
  1. *Market Intraday Momentum* (**2018**, SSRN) — base de la Stratégie 1 (ORB) [Explicite].
  2. *Volatility Managed Portfolios* — base du [[Volatility Targeting]] [Explicite].
  3. *The Impact of Volatility Targeting* — base du [[Volatility Targeting]] [Explicite].
  4. *VWAP: The Holy Grail of Day Trading Systems* (papier industriel) — base de la Stratégie 2 (VWAP) [Explicite].
  5. *An Empirical Evaluation of Accounting Income Numbers* (**1968**) — fondement historique du PEAD [Explicite].
  6. *Post-Earnings-Announcement Drift: Delayed Price Response or Risk Premium?* (**1989**) — durée de **60 jours de bourse** du PEAD [Explicite].
  7. *Comparing the Post-Earnings Announcement Drift for Surprises Calculated from Analyst and Time Series Forecasts* (**2006**) — intégration du consensus des analystes (EPS) [Explicite].
  8. Étude de **2021** sur le PEAD (titre exact non précisé) — démonstration de la disparition de l'edge sur les mega caps au profit des small/mid caps [Explicite / Flou : titre et auteurs non cités].
  9. *The Return Difference Between Trading and Non-Trading Hours: Like Night and Day* (**2008**) — base de la Stratégie 4 (Overnight Anomaly) [Explicite].
* **Données de marché et fondamentales requises :**
  * Historiques de prix et volumes intraday (M1 pour VWAP, données RTH/Overnight sur **5 à 10 ans** pour backtests) [Explicite].
  * Calendrier des publications de résultats (earnings), chiffres d'[[EPS]] réels, estimations du **consensus d'analystes**, et suivi des pré-annonces des dirigeants (fournisseurs de données non précisés) [Explicite / Flou : aucune source de données concrète pour les EPS ou les données historiques de futures/actions n'est nommée].
* **Documentation logicielle :** Manuels de langages de programmation (ex. manuel Pine Script) injectés dans les LLM pour générer un code fiable [Explicite].

## 8. Règles d'entrée

### Conditions préalables (contexte requis)
* **Pour toute stratégie :** La stratégie doit avoir été codée, backtestée, validée **In-Sample / Out-of-Sample** et stress-testée via **Monte Carlo** (**10 000 à 20 000 simulations**) [Explicite].
* **Stratégie 1 (ORB) :** Ouverture de la séance régulière US ; attendre la formation complète du range **9h30 – 10h00 ET** [Explicite].
* **Stratégie 2 (VWAP) :** Instrument liquide où les institutionnels utilisent des VWAP algos ; VWAP initialisé à l'ouverture (**9h30 ET** US / **9h00** Europe) ; éventuellement respecter un délai minimal post-ouverture déterminé en backtest [Explicite].
* **Stratégie 3 (PEAD) :** Action de catégorie **small cap ou mid cap** (US ou Europe) appartenant à l'univers suivi (ex. **20 à 30 actions**) venant de publier ses résultats sans pré-annonce ayant déjà tout intégré [Explicite].
* **Stratégie 4 (Overnight) :** Indice actions liquide (ex. NQ, S&P 500) à l'approche de la clôture régulière US (**16h00 ET**) [Explicite].

### Conditions de déclenchement (signal exact)
* **Stratégie 1 (ORB — Long Only recommandé) :** Le prix **clôture au-dessus du plus haut (high) du range 9h30 – 10h00 ET** [Explicite]. *(Une version short sous le low est évoquée comme testable mais déconseillée par expérience [Explicite]. Le timeframe de la bougie de clôture n'est pas précisé [Flou]).*
* **Stratégie 2 (VWAP — Long & Short) :**
  * **Long :** Une bougie **1 minute (M1)** clôture **au-dessus du VWAP** [Explicite].
  * **Short :** Une bougie **1 minute (M1)** clôture **en dessous du VWAP** [Explicite].
* **Stratégie 3 (PEAD — Long privilégié) :** **EPS réel > EPS estimé par les analystes** ET **réaction haussière du prix** (ex. gap haussier) -> ouverture d'une position **Long à l'ouverture du jour suivant** [Explicite].
* **Stratégie 4 (Overnight — Long) :** Ouverture d'une position **Long à 16h00 ET** (clôture RTH) [Explicite].

### Types d'ordres et exécution
* **Exécution privilégiée :** **Automatisée** par ordinateur (la machine surveille le flux de données et exécute dès que la condition est remplie) ; l'exécution manuelle ou semi-automatisée est admise comme étape intermédiaire [Explicite].
* **Types d'ordres exacts (Market, Limit, Stop) :** Non précisé dans la vidéo [Flou : on déduit des ordres au marché à la clôture de bougie ou à l'ouverture/clôture de séance, mais aucun type d'ordre ni tolérance au slippage n'est spécifié].

### Checklist d'entrée (validation pré-déploiement et déclenchement)
- [ ] L'idée repose sur une inefficience identifiée (« le pourquoi ») et non sur une copie brute d'un papier.
- [ ] Les 3 blocs (Entrée, Sortie, Position Sizing) sont codés sans ambiguïté.
- [ ] La stratégie est validée en Out-of-Sample (sans effondrement de la courbe).
- [ ] La distribution Monte Carlo (10k–20k simulations) confirme un edge robuste et définit les seuils d'alerte de drawdown.
- [ ] **Si ORB :** Le range **9h30 – 10h00 ET** est clos et le prix a clôturé au-dessus du high (sens Long).
- [ ] **Si VWAP :** Le VWAP est ancré à l'ouverture et une bougie **M1** vient de clôturer au-dessus (Long) ou sous (Short) le VWAP.
- [ ] **Si PEAD :** Titre small/mid cap (pas mega cap), EPS réel > EPS consensus, réaction prix positive, absence de pré-annonce absorbant la surprise -> ordre à l'ouverture J+1.
- [ ] **Si Overnight :** Heure = **16h00 ET** sur indice actions cible -> ouverture Long.

### Cas où l'auteur recommande de NE PAS entrer
* **ORB :** Éviter les entrées **Short** sous le bas du range (les acheteurs interviennent rapidement et annulent le déséquilibre) [Explicite].
* **PEAD :** Ne pas entrer sur les **mega caps** (Tesla, Nvidia, Apple) [Explicite] ; éviter ou se méfier fortement des entrées **Short** (pré-annonces fréquentes des CEO) et des cas où le CEO a déjà pré-annoncé les bons résultats en amont [Explicite].
* **Général :** Ne jamais entrer en réel sur une stratégie non validée Out-of-Sample ou dont le drawdown live dépasse le seuil d'alerte statistique (ex. zone des **5 %** de probabilité Monte Carlo) [Explicite].

> [!example] Exemple concret de setup tel que décrit (Stratégie 1 — ORB)
> Des nouvelles et résultats d'entreprises tombent durant la nuit. Entre **9h30 et 10h00 ET**, les ordres institutionnels qui ne pouvaient être passés avant l'ouverture entrent sur le marché et dessinent un range (un plus haut et un plus bas). Par la suite, le prix clôture au-dessus du plus haut de ce range 9h30–10h00 ET : le système ouvre automatiquement une position **Long**. Le **Stop Loss** est placé exactement sur le plus bas du range 9h30–10h00 ET, le **Take Profit** à une distance correspondant à un ratio **1:1** ou **1:2**, et si aucun des deux niveaux n'est touché, la position est automatiquement clôturée à **15h30 ET**. La taille en contrats est ajustée à la largeur du range (volatilité) pour risquer exactement le montant cible défini (ex. **10 000 $** dans l'exemple illustratif) [Explicite].

## 9. Gestion du trade

| Élément de gestion | Stratégie 1 (ORB) | Stratégie 2 (VWAP) | Stratégie 3 (PEAD) | Stratégie 4 (Overnight) | Source |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Stop Loss (SL)** | Placé au **plus bas (low) du range 9h30–10h00 ET** | Sortie dynamique lorsque le prix recroise/clôture de l'autre côté du **VWAP** (pas de SL fixe mentionné) | Aucun SL dans le prototype de base ; pistes à tester en In-Sample : **-5 % sous l'ouverture du jour** ou **cours de clôture pré-earnings** (en cas de gap haussier) | Non précisé dans la vidéo | [Explicite] pour ORB, VWAP, PEAD ; [Flou] pour SL de sécurité sur VWAP/Overnight |
| **Take Profit (TP)** | Ratio R/R fixe entre **1:1 et 1:2** | Sortie dynamique au recroisement du **VWAP** | Aucun TP fixe (sortie temporelle) | Aucun TP fixe (sortie temporelle) | [Explicite] |
| **Sortie temporelle (Time Exit)** | **15h30 ET** si ni SL ni TP touché | Non précisé dans la vidéo (fin de séance non explicitée) | **60 jours de bourse** (~3 mois calendaires) | **9h30 ET** (ouverture US du lendemain) | [Explicite] (principe général de sortie temporelle aussi illustré par « après 1 heure » ou « à 15h00 ») |
| **Break-even / Trailing stop / Partiels** | Non abordé dans la vidéo | Non abordé dans la vidéo | Non abordé dans la vidéo | Non abordé dans la vidéo | [Explicite] (absent) |
| **Sortie anticipée / Invalidation du système** | Gérée au niveau de la **stratégie entière** (pas du trade individuel) : arrêter le système si le drawdown live franchit un seuil statistiquement improbable issu de Monte Carlo (ex. **< 5 %** de probabilité) [Explicite] | Idem | Idem | Idem | [Explicite] |

## 10. Money management et gestion du risque

L'auteur insiste sur le fait que le [[Money Management]] et le **position sizing** sont largement négligés par les particuliers alors qu'ils réduisent drastiquement le risque de ruine et améliorent le rendement ajusté au risque [Explicite].

* **Phase de développement / backtest initial :**
  * **Futures :** Utiliser un **montant fixe de 1 contrat** afin de garder le développement simple et évaluer l'edge brut [Explicite].
  * **Actions :** Utiliser un **pourcentage fixe du portefeuille** (ex. **10 %** sur un portefeuille de **100 000 $** pour la stratégie VWAP sur actions, ou **1 % à 2 %** par titre sur un panier de **20 à 30 actions** pour le PEAD) [Explicite].
* **Phase live / optimisation — [[Volatility Targeting]] :**
  * Inspiré des papiers *Volatility Managed Portfolios* et *The Impact of Volatility Targeting* [Explicite].
  * **Principe :** Risquer **toujours le même montant monétaire** par trade (ex. illustratif : **10 000 $/trade**) en faisant varier le nombre de contrats inversement à la volatilité de l'instrument :
    * Jour très volatil (range très large) -> **moins de contrats** (évite de risquer **30 000 $** sur un seul trade avec 1 contrat fixe) [Explicite].
    * Jour peu volatil (range étroit) -> **plus de contrats** (évite de ne risquer que **1 000 $** et de sous-exposer la stratégie) [Explicite].
  * **Variante spécifique PEAD :** Position sizing fixe en % (**1 % à 2 %**), en dollars fixes, ou **conditionnel** à l'amplitude du mouvement de prix ou à l'ampleur de l'écart (déviation) entre l'EPS réel et l'EPS estimé [Explicite].
* **Gestion du drawdown et règle d'arrêt :**
  * Utilisation des distributions **Monte Carlo** comme repères (**yardsticks**) en trading réel : ex. si les simulations montrent qu'il n'y a que **5 % de probabilité** de subir un drawdown supérieur à **10 000 $** après **10 trades**, franchir ce seuil en live constitue un drapeau rouge justifiant de **stopper la stratégie** [Explicite].
* **Diversification du risque :** Faire tourner au moins **3 à 4 stratégies décorrélées** pour les particuliers (et **25 à 100** pour l'auteur actuellement) afin que les profits d'un régime compensent les drawdowns d'un autre [Explicite].
* **Éléments non précisés :** Risque journalier/hebdomadaire maximal, nombre maximum de trades par jour, levier maximal, et règles chiffrées de gestion d'une série de gains ou de pertes (hors alerte Monte Carlo) ne sont pas précisés dans la vidéo [Explicite].

| Paramètre de risque | Valeur / Règle | Contexte | Source |
| :--- | :--- | :--- | :--- |
| Taille en développement (Futures) | **1 contrat fixe** | Backtest initial (ORB, VWAP) | [Explicite] |
| Taille en développement (Actions VWAP) | **10 % du portefeuille** (ex. sur **100 000 $**) | Test sur actions individuelles | [Explicite] |
| Taille par titre (PEAD) | **1 % à 2 % du portefeuille** (ou $ fixe / conditionnel à l'écart EPS ou au prix) | Panier cross-sectionnel de **20 à 30 actions** | [Explicite] |
| Taille en live (Futures) | **Volatility Targeting** (risque $ constant, ex. illustratif **10 000 $/trade**) | Lissage du rendement ajusté au risque | [Explicite] |
| Seuil d'arrêt de stratégie | Franchissement d'un quantile extrême Monte Carlo (ex. illustratif : **probabilité de 5 %** d'un drawdown > **10 000 $** après **10 trades**) | Monitoring du risque en live | [Explicite] |
| Risque max journalier / hebdo / nb trades max / levier | Non précisé dans la vidéo | — | [Explicite] |

## 11. Sessions et timing

| Stratégie / Usage | Créneau cité (fuseau d'origine) | Conversion UTC | Détails et fréquence | Source |
| :--- | :--- | :--- | :--- | :--- |
| **ORB — Formation du range** | **9h30 – 10h00 ET** (30 premières minutes RTH US) | **14h30 – 15h00 UTC** (EST, hiver) / **13h30 – 14h00 UTC** (EDT, été) | Période de collision des ordres accumulés overnight | [Explicite] pour ET ; [Déduit] pour conversion UTC |
| **ORB — Sortie temporelle** | **15h30 ET** | **20h30 UTC** (EST) / **19h30 UTC** (EDT) | Clôture automatique si ni SL ni TP atteint (durée max trade : ~5h30) | [Explicite] pour ET ; [Déduit] pour UTC |
| **Étude ORB originale (référence)** | Clôture **16h00 ET** à **10h00 ET** -> 30 dernières min (**15h30 – 16h00 ET**) | 16h00 ET = **21h00 UTC** (EST) / **20h00 UTC** (EDT) | Résultat du papier 2018 (non copié tel quel) | [Explicite] pour horaires ET ; [Déduit] pour 15h30-16h00 et UTC |
| **VWAP — Ancrage US** | À partir de **9h30 ET** | **14h30 UTC** (EST) / **13h30 UTC** (EDT) | Délai optimal après l'ouverture à déterminer en backtest | [Explicite] pour 9h30 ; [Déduit] ET et UTC |
| **VWAP — Ancrage Europe** | À partir de **9h00** (heure locale européenne) | **08h00 UTC** (CET, hiver) / **07h00 UTC** (CEST, été) | Mentionné pour certains marchés européens | [Explicite] pour 9h00 Europe ; [Déduit] CET/CEST et UTC |
| **Overnight — Entrée / Sortie** | Entrée **16h00 ET** -> Sortie **9h30 ET** (J+1) | **21h00 UTC -> 14h30 UTC** (EST) / **20h00 UTC -> 13h30 UTC** (EDT) | Durée fixe : **17h30** par trade, fréquence potentiellement quotidienne | [Explicite] pour ET ; [Déduit] pour durée et UTC |
| **PEAD — Entrée / Sortie** | Entrée à l'**ouverture du jour suivant** la publication -> Sortie après **60 jours de bourse** (~**3 mois**) | Ouverture US : **14h30 / 13h30 UTC** ; Europe : **08h00 / 07h00 UTC** | Fréquence dictée par les saisons de résultats sur **20 à 30 actions** | [Explicite] ; [Déduit] pour UTC |
| **Exemples génériques de sortie temporelle** | « Après **1 heure** » ou « à **15h00** » | Non convertible (fuseau non cité pour 15h00) | Exemples pédagogiques généraux | [Explicite] / [Flou] sur fuseau |

* **Jours de la semaine privilégiés ou à éviter :** Non précisé dans la vidéo [Explicite].
* **Événements économiques à éviter (news à fort impact) :** Non précisé dans la vidéo (les news/earnings sont au contraire le moteur théorique de l'ORB, du PEAD et de l'Overnight) [Explicite].

## 12. Plan de trading complet

La vidéo ne décrit pas une routine quotidienne de trader discrétionnaire devant ses écrans, mais un **plan opérationnel de trader systématique / quantitatif** centré sur la recherche, la validation et la supervision des algorithmes [Explicite].

### Avant la session / Phase de préparation (cycle de recherche et pré-déploiement)
- [ ] Explorer [[SSRN]] pour identifier des papiers académiques ou industriels pertinents.
- [ ] Utiliser un LLM pour extraire des papiers (**30 à 60 pages**) les **findings** et le **pourquoi** (l'inefficience sous-jacente).
- [ ] Formuler une adaptation propre (ne pas copier le papier 1 pour 1) comportant **Entrée**, **Sortie** (TP/SL/Time exit) et **Position Sizing**.
- [ ] Encoder la stratégie de façon itérative (entrée -> test -> sortie -> test -> sizing -> test) avec **1 contrat fixe** (ou % fixe actions).
- [ ] Réaliser le backtest historique puis la validation **In-Sample / Out-of-Sample** (ex. **80 % / 20 %**) et les **10 000 à 20 000 simulations Monte Carlo**.
- [ ] Définir les seuils d'alerte de drawdown (ex. quantile à **5 %**) et déployer en automatisation au sein d'un portefeuille d'au moins **3 à 4 stratégies décorrélées**.

### Pendant la session (exécution automatisée)
- [ ] Laisser la machine surveiller les flux de données et ouvrir/clôturer automatiquement les positions (pas besoin de rester devant les écrans ; compatible avec un emploi salarié) [Explicite].
- [ ] **Surveiller la performance** en cours des systèmes actifs [Explicite].
- [ ] **Surveiller le risque** global et comparer les drawdowns observés aux repères (**yardsticks**) issus de Monte Carlo [Explicite].
- [ ] Mettre en pause/stopper une stratégie si son drawdown franchit le seuil d'alerte statistique prédéfini [Explicite].
- [ ] Consacrer le temps libéré par l'automatisation à la recherche de nouvelles stratégies [Explicite].

### Après la session / Revue périodique
- [ ] **Revue mensuelle obligatoire :** Passer en revue une fois par mois toutes les stratégies tournant en live pour décider lesquelles conserver, ajuster ou retirer [Explicite].
- [ ] Mettre à jour l'allocation et le nombre de systèmes actifs en fonction de l'évolution des conditions de marché et de l'apparition éventuelle d'[[Alpha Decay]] [Explicite].
- [ ] *Journal de trading individuel / métriques quotidiennes :* Non abordé dans la méthode de Matteo Conti (uniquement évoqué dans le segment publicitaire TradeZella) [Explicite].

## 13. Psychologie et discipline

* **Élimination des émotions par l'automatisation :** L'un des principaux bénéfices mis en avant pour l'automatisation est que **les émotions n'interfèrent plus avec l'exécution** et que le trader gagne en liberté de temps [Explicite].
* **Confiance fondée sur les données et la compréhension du « pourquoi » :**
  * Connaître l'origine académique/structurelle d'une stratégie et l'avoir validée sur des milliers de simulations change radicalement la psychologie du trader : il ne doute pas face à un trade perdant isolé car il comprend que l'edge est probabiliste sur **100+ trades** [Explicite].
  * À l'inverse, copier une idée trouvée en ligne sans l'avoir validée soi-même empêche de développer la confiance nécessaire sur le long terme [Explicite].
* **Lutte contre l'auto-illusion (biais cognitif d'overfitting) :** Le découpage strict **In-Sample / Out-of-Sample** sert explicitement à « ne pas se mentir à soi-même » (*not fooling yourself*) en croyant avoir trouvé un edge alors qu'on a simplement ajusté une courbe sur le passé [Explicite].
* **Indépendance intellectuelle :** Maîtriser ce processus rend le trader totalement indépendant des gourous ou signaux externes [Explicite].
* **FOMO, revenge trading, overtrading, routines mentales :** Non abordés explicitement sous ces termes dans la vidéo [Explicite].

## 14. Exemples de trades présentés

Aucun trade réel exécuté avec date, prix d'entrée/sortie exacts et P&L réalisé n'est montré sur un graphique de marché ; l'auteur présente **quatre schémas conceptuels/exemples de setups** (illustrés au tableau blanc) [Explicite].

| # | Stratégie / Instrument | Contexte | Signal | Entrée | Stop Loss | Objectif / Sortie | Résultat mentionné | Enseignement mis en avant |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **ORB** (marchés US, ex. futures indices) [Explicite] | Informations nocturnes + collision d'ordres **9h30 – 10h00 ET** | Clôture au-dessus du high du range **9h30 – 10h00 ET** | Long à la cassure/clôture au-dessus du high | Low du range **9h30 – 10h00 ET** | TP **1:1 ou 1:2**, ou sortie temporelle à **15h30 ET** | Mentionné comme ayant « bien fonctionné ces 5–6 dernières années, y compris en **2022** » (aucun chiffre exact) [Flou] | Savoir *pourquoi* l'ORB marche (contrainte structurelle 9h30 ET) ; privilégier le **Long only** et le [[Volatility Targeting]] |
| 2 | **VWAP Crossover** (**QQQ**, adaptable à **NQ**, **ES**, **Crude Oil**, actions) [Explicite] | Prix évoluant autour du VWAP sur **M1** | Bougie **M1** clôturant au-dessus (Long) ou sous (Short) le VWAP | Long ou Short à la clôture M1 (un exemple de trade short perdant est schématisé) | Recroisement du VWAP | Clôture dès que prix recroise le **VWAP** | Étude citée : **~671 % sur 5 ans** sur QQQ M1 [Explicite] | Les **VWAP algos** institutionnels amplifient les cassures directionnelles ; le même code est portable sur d'autres actifs |
| 3 | **PEAD** (actions **small/mid caps** US ou Europe, panier de **20–30 titres**) [Explicite] | Publication trimestrielle d'earnings | **EPS réel > EPS consensus** + réaction prix positive (gap haussier) | Long à l'ouverture du jour suivant | Aucun au départ (pistes : **-5 %** ou clôture pré-earnings) | Sortie temporelle après **60 jours de bourse** | Aucun rendement chiffré communiqué [Flou] | Une anomalie vieille de **60 ans** reste vivante si l'on change d'angle (small/mid caps, Europe, Long only) |
| 4 | **Overnight Anomaly** (**S&P 500**, **Nasdaq / NQ**) [Explicite] | Détention hors séance régulière | Clôture RTH **16h00 ET** | Long à **16h00 ET** | Non précisé | Sortie à **9h30 ET** (J+1) | **~90 %** des rendements de l'indice sur **NQ (2015 – juin 2026)** et étude **2008**, contre **10 %** en RTH [Explicite] | Utiliser une anomalie documentée comme tremplin créatif (ex. tester un ORB uniquement en session overnight) |

## 15. Performances et preuves annoncées

* **Parcours personnel de Matteo Conti :**
  * Plus de **30 millions d'euros** de gains générés pour la banque (depuis l'obtention de ses books en **2019**), dont **80 %** issus de stratégies très simples [Explicite].
  * Volume traité : environ **15 milliards d'euros par an** au moment de son départ de la banque (l'introduction parle de « $15 billion in total volume », légère incohérence d'unité/période avec les propos de Matteo) [Explicite].
  * Nombre de systèmes : **400+ stratégies** simultanées en banque ; **25 à 100 systèmes** actuellement à titre personnel [Explicite].
* **Performances chiffrées citées pour les stratégies :**
  * **Stratégie 2 (VWAP sur QQQ M1) :** **~671 % sur 5 ans** (également arrondi oralement à « 600 % over five years ») issus du papier industriel *VWAP: The Holy Grail of Day Trading Systems* [Explicite].
  * **Stratégie 4 (Overnight sur S&P 500 / NQ) :** **~90 %** des rendements totaux de l'indice générés en overnight contre **10 %** en séance régulière (papier **2008** et affirmation de Matteo sur **NQ** de **2015 à juin 2026**) [Explicite].
  * **Stratégie 1 (ORB) :** Qualifiée de performante sur les **5 à 6 dernières années**, y compris durant l'année baissière **2022**, sans aucune métrique chiffrée (win rate, drawdown, profit factor) [Flou].
  * **Stratégie 3 (PEAD) :** Présentée comme documentée sur **60 ans** et toujours active sur small/mid caps, sans aucune statistique de performance chiffrée [Flou].
  * **Exemples pédagogiques hypothétiques (ne sont PAS des résultats réels) :** Win rate de **70 %** sur **100 trades** ; **1 000 trades** avec série perdante moyenne de **7**, gagnante moyenne de **5**, max **15** (passant à **45** ou **16** en reshuffle) [Explicite].
* **Niveau de preuve fourni dans la vidéo :** Aucun relevé de compte audité, aucun rapport de backtest MultiCharts/TradingView affiché avec statistiques complètes (Sharpe, profit factor, drawdown net de commissions/slippage), ni courbe d'équité réelle vérifiable [Explicite].

> [!warning] Avertissement sur la vérifiabilité des performances
> Aucun résultat chiffré présenté dans la vidéo n'est accompagné d'un audit indépendant, d'un journal vérifié ou d'un rapport de backtest complet détaillant les frais de courtage, le slippage, la période exacte et le drawdown maximal. Le rendement de **671 % sur 5 ans** de la stratégie VWAP provient d'une étude tierce sans précision sur les commissions, le levier, l'effet composé ou les frais sur une stratégie M1 à très haute fréquence de signaux (les coûts de transaction sur M1 peuvent détruire un edge brut). De même, les **90 %** de rendement overnight sur NQ ne précisent ni le drawdown subi ni l'effet des coûts de roulement (rollover) et marges overnight. Toute stratégie doit être intégralement backtestée par vos soins avec coûts réalistes avant toute conclusion.

## 16. Récapitulatif des paramètres clés

| Paramètre | Valeur exacte | Contexte | Source |
| :--- | :--- | :--- | :--- |
| Profit bancaire revendiqué | **> 30 millions €** | Performance globale de Matteo Conti en banque | [Explicite] |
| Part des stratégies simples dans le profit | **80 %** | Part des 30M € attribuée à des stratégies simples | [Explicite] |
| Volume annuel / total mentionné | **~15 milliards €/an** (Matteo) / **> 15 milliards $** total (intro) | Volume tradé en banque | [Explicite] |
| Année d'entrée en banque / propres books | **2018** / **2019** | Parcours de l'invité (après **5 ans** d'université, **12–14 h/jour**) | [Explicite] |
| Nombre de stratégies en banque | **400+** | Systèmes gérés simultanément | [Explicite] |
| Nombre de stratégies personnelles actuelles | **25 à 100** | Selon les conditions de marché | [Explicite] |
| Nombre de stratégies recommandé au retail | **Au moins 3 à 4** | Portefeuille de stratégies décorrélées | [Explicite] |
| Part des idées issues de papiers de recherche | **90 % à 95 %** | Sourcing institutionnel ([[SSRN]]) | [Explicite] |
| Longueur typique des papiers | **30 à 60 pages** | À analyser via LLM | [Explicite] |
| Année de démocratisation des LLM citée | **2023** | Arrivée grand public de ChatGPT pour l'encodage | [Explicite] |
| Split In-Sample / Out-of-Sample | **80 % / 20 %** | Exemple sur **10 ans** de données | [Explicite] |
| Durée d'historique backtest citée | **5 ans** à **10 ans** | Exemples d'évaluation statistique | [Explicite] |
| Nombre de simulations Monte Carlo | **10 000 à 20 000** | Reshuffle et Bootstrapping | [Explicite] |
| Exemple de seuil d'alerte drawdown | **5 % de probabilité** (> **10 000 $** après **10 trades**) | Exemple illustratif d'arrêt en live | [Explicite] |
| Fréquence de revue du portefeuille live | **1 fois par mois** | Processus personnel de l'auteur | [Explicite] |
| Taille de position en développement | **1 contrat fixe** (futures) / **10 %** sur **100 000 $** (actions VWAP) | Phase de test initiale | [Explicite] |
| Exemple Volatility Targeting | Risque fixe **10 000 $/trade** (vs **30 000 $** jour volatil / **1 000 $** jour calme en contrat fixe) | Exemple pédagogique sur ORB | [Explicite] |
| ORB — Papier de référence | **2018** (*Market Intraday Momentum*) | Base académique (alpha decay post-2018 si copié tel quel) | [Explicite] |
| ORB — Fenêtre de range | **9h30 – 10h00 ET** (**30 premières minutes**) | Définition du High et du Low | [Explicite] |
| ORB — Ratio R/R optimal | **1:1 à 1:2** | Take profit recommandé | [Explicite] |
| ORB — Sortie temporelle | **15h30 ET** | Clôture si ni SL ni TP touché | [Explicite] |
| ORB — Année baissière citée | **2022** | Preuve invoquée que le Long only ne dépend pas que du bêta | [Explicite] |
| VWAP — Timeframe et actif étude | **M1 (1 minute)** sur **QQQ** | Papier *VWAP: The Holy Grail of Day Trading Systems* | [Explicite] |
| VWAP — Rendement cité dans le papier | **~671 % sur 5 ans** (aussi dit **600 %**) | Résultat du papier industriel | [Explicite] |
| VWAP — Ancrage horaire recommandé | **9h30 ET** (US) / **9h00** (Europe) | Réinitialisation à l'ouverture | [Explicite] |
| PEAD — Années des papiers clés | **1968**, **1989**, **2006**, **2021** | **60 ans** de recherche sur l'anomalie | [Explicite] |
| PEAD — Durée de détention (Time Exit) | **60 jours de bourse** (~**3 mois**) | Issue du papier de 1989 | [Explicite] |
| PEAD — Durée d'étalement des ordres fonds | **10 jours** ou quelques semaines | Explication par contrainte de liquidité | [Explicite] |
| PEAD — Univers surveillé | **20 à 30 actions** (small caps & mid caps) | Approche cross-sectionnelle | [Explicite] |
| PEAD — Allocation par titre | **1 % à 2 % du portefeuille** | Exemple de position sizing | [Explicite] |
| PEAD — Stop loss optionnels évoqués | **-5 %** sous l'ouverture ou clôture pré-earnings (**1 %** cité comme exemple d'overfitting) | À tester en In-Sample | [Explicite] |
| Overnight — Papier de référence | **2008** (*Like Night and Day*) | Base académique | [Explicite] |
| Overnight — Horaires Entrée / Sortie | **16h00 ET** -> **9h30 ET** | Détention overnight | [Explicite] |
| Overnight — Part des rendements | **~90 %** overnight vs **10 %** RTH | S&P 500 (2008) et NQ (**2015 – juin 2026**) | [Explicite] |

## 17. Évaluation critique

### Forces de la méthode
* **Approche scientifique rigoureuse et reproductible :** Le pipeline en 6 étapes (recherche -> règles -> code -> backtest -> In-Sample/Out-of-Sample + Monte Carlo -> automatisation) correspond aux standards quantitatifs professionnels et élimine l'arbitraire discrétionnaire.
* **Insistance sur le « pourquoi » :** Exiger une explication économique ou structurelle derrière chaque stratégie réduit le risque de data-mining aveugle.
* **Mise en avant du [[Volatility Targeting]] et de la décorrélation :** Deux leviers institutionnels majeurs rarement expliqués avec autant de clarté dans les contenus grand public.
* **Pédagogie réaliste sur l'usage des LLM :** L'approche itérative (coder et vérifier brique par brique) évite les pièges classiques du code généré par IA.

### Faiblesses, risques et conditions de marché défavorables
* **Coûts de transaction et slippage totalement absents de l'exposé :** Sur la stratégie **VWAP M1**, les marchés en range autour du VWAP génèrent de très nombreux faux signaux successifs (*whipsaws*). Sans prise en compte stricte des commissions, du spread et du slippage, un backtest M1 peut afficher des gains spectaculaires en théorie et perdre de l'argent en réel.
* **Exposition au risque de gap extrême (Stratégie 4 Overnight et Stratégie 3 PEAD) :** Détenir un indice en overnight sans stop loss (ou avec un stop inopérant en cas de gap) expose à des chocs géopolitiques ou macroéconomiques violents, et le PEAD sur small caps présente un risque idiosyncratique élevé (risque de gap baissier brutal ou de faible liquidité à la sortie).
* **Conditions défavorables :**
  * **ORB :** Journées sans direction (faux breakouts / chop) ou inversion après 10h00 ET.
  * **VWAP M1 :** Marchés plats/sans tendance oscillant autour du VWAP (multiplication des whipsaws).
  * **PEAD :** Marché baissier généralisé (bêta négatif sur small caps) ou généralisation des pré-annonces.
  * **Overnight :** Marchés baissiers prolongés ou régimes de hausse des taux/crises où les gaps nocturnes sont majoritairement négatifs.

### Zones floues, règles subjectives ou discrétionnaires
* **Formule du [[Volatility Targeting]] non précisée :** Aucun indicateur mathématique (ATR sur N périodes, écart-type des rendements, largeur du range) n'est formalisé.
* **Timeframe d'exécution de l'ORB absent :** « Clôture au-dessus du high du range 9h30–10h00 » ne précise pas si la clôture s'évalue en M1, M5, M15 ou M30.
* **Délai d'attente VWAP et sortie fin de journée non fixés :** L'auteur recommande de chercher le délai optimal après l'ouverture en backtest, sans indiquer si les positions VWAP doivent être fermées avant la clôture de 16h00 ET.
* **Seuil quantitatif de surprise PEAD :** Aucun pourcentage minimum de surprise EPS ni de taille minimale de gap haussier n'est spécifié.
* **Revue mensuelle :** Les critères exacts pour désactiver ou réactiver un des **25 à 100 systèmes** personnels ne sont pas précisés.

### Incohérences ou contradictions entre ce qui est dit et ce qui est affiché/promis
* **Titre fortement trompeur par rapport au contenu réel :**
  * Le titre parle de **« 4 Institutional Scalping Strategies »**, alors que seule la stratégie **VWAP M1** relève du scalping/intraday très court terme ; le **PEAD** a un horizon de **60 jours de bourse (3 mois)** et l'**Overnight** est une stratégie de détention nocturne !
  * Le titre évoque des **« secrets gardés par les Market Makers »**, alors que Matteo insiste précisément sur le fait que les 4 idées viennent de **papiers académiques et industriels publics et gratuits sur SSRN** (dont certains datent de **1968** et **2008**).
  * Le titre mentionne **« Automate Prop Firm Trading »**, mais aucune des règles ou contraintes propres aux prop firms futures (notamment l'**interdiction fréquente de détenir des positions overnight** ou pendant les news, et l'impact d'un **intraday trailing drawdown** sur des stratégies sans stop fixe comme Overnight ou VWAP) n'est analysée ! La Stratégie 4 (Overnight) et la Stratégie 3 (PEAD actions) sont même **incompatibles** avec la plupart des comptes prop firms futures intraday (comme le sponsor Apex) [Déduit : règles standards des prop firms futures imposant la clôture avant fin de séance et limitant les instruments aux futures].
* **Divergence mineure sur le volume :** L'introduction parle de « $15 billion in total volume », tandis que Matteo précise « approximately 15 billion euro on a yearly base ».

### Biais possibles
* **Hindsight / Cherry-picking académique :** Les papiers cités mettent en avant des anomalies historiques célèbres sans présenter de backtests récents nets de frais, ni d'exemples de stratégies issues de SSRN ayant échoué en Out-of-Sample.
* **Absence de statistiques complètes :** Aucun Profit Factor, Ratio de Sharpe, Drawdown Max, ou nombre de trades n'est montré pour valider les affirmations sur l'ORB en 2022 ou sur NQ 2015–2026.

### Éléments marketing ou promotionnels
* La vidéo intègre **quatre placements commerciaux / affiliés** portés par la chaîne Chart Fanatics (et non par l'invité, qui précise ne pas être affilié à MultiCharts) : **NinjaTrader** (essai gratuit 2 semaines), **Apex Trader Funding** (code `CF` pour -90 %, jusqu'à 20 comptes), **TradeZella** (codes `CF10`/`CF20`) et **Chart Academy** (plateforme gratuite avec système de points menant à des offres partenaires, où une masterclass avec Matteo Conti est annoncée) [Explicite]. La description contient en outre des liens affiliés vers **Deepcharts**, **PropFirmTrader** et la newsletter **Market Journal** [Explicite].

## 18. Informations manquantes et questions ouvertes

> [!question] Points critiques à clarifier ou définir avant tout backtest
> 1. **Frais, spread et slippage :** Quel est l'impact réel des commissions et du slippage sur la stratégie **VWAP M1** (potentiellement des dizaines de trades par jour lors des phases de range) et sur **NQ Overnight** (frais de roulement des contrats trimestriels) ?
> 2. **Timeframe d'entrée ORB :** La clôture au-dessus du high du range **9h30 – 10h00 ET** doit-elle être vérifiée sur une bougie **M1**, **M5**, **M15** ou **M30** ? L'ordre peut-il être déclenché par un ordre Buy Stop sans attendre de clôture ?
> 3. **Nombre d'entrées par jour (ORB) :** Si le trade ORB est stoppé, une ré-entrée est-elle autorisée le même jour ou est-ce strictement **1 trade maximum par jour** ?
> 4. **Formule du Volatility Targeting :** Quelle métrique de volatilité utiliser (largeur du range 9h30–10h00, ATR 14/20 jours, volatilité réalisée sur 20 jours) et avec quel plafond d'effet de levier les jours de très faible volatilité ?
> 5. **Filtre anti-whipsaw et clôture fin de journée sur VWAP M1 :** Faut-il ajouter une bande tampon autour du VWAP (ex. ±0,25 écart-type ou ATR), un filtre horaire post-ouverture (ex. pas de trade avant 9h45 ou 10h00 ET) et une sortie forcée avant 16h00 ET ?
> 6. **Critères quantitatifs PEAD :** Quels seuils précis définissent une « small/mid cap » (capitalisation boursière), une « surprise positive » (ex. EPS > +5 % vs consensus ?), et une « réaction prix positive » (ex. gap > +2 % avec volume minimal) ? Comment filtrer automatiquement les pré-annonces dans un backtest ?
> 7. **Compatibilité Prop Firm :** Comment adapter le position sizing (Volatility Targeting) et les horaires (notamment Overnight) aux règles strictes de drawdown trailing et de clôture obligatoire de fin de journée des prop firms ?
> 8. **Fournisseurs de données historiques :** Quelles bases de données sans biais de survie (*survivorship-bias-free*, crucial pour le PEAD sur small caps) utiliser pour backtester correctement les actions et les consensus d'analystes historiques ?

## 19. Pistes d'amélioration et d'optimisation

### Rendre chaque règle objective et mesurable
* **ORB :** Fixer explicitement la bougie de déclenchement (ex. clôture **M5**), limiter à **1 trade/jour**, et définir la taille par `Contrats = arrondi_inf(Risque_Fixe_$ / ((High_OR - Low_OR) * Valeur_Point))` avec un plafond maximal de contrats pour les jours de range anormalement étroit.
* **VWAP M1 :** Remplacer le croisement brut par un filtre de confirmation (ex. délai d'initialisation de **15 ou 30 minutes** après l'ouverture, clôture obligatoire à **15h55 ET**, stop-loss de catastrophe fixe en multiple d'ATR, et filtre d'écart-type VWAP ou de pente du VWAP pour éviter le chop).
* **PEAD :** Quantifier le SUE (*Standardized Unexpected Earnings*), imposer des filtres de liquidité minimale (volume moyen quotidien en dollars) et de capitalisation (ex. 300 M$ – 10 Md$), et utiliser des données historiques *point-in-time* sans biais de survie.
* **Overnight :** Ajouter un filtre de régime de tendance long terme (ex. prix > SMA 200) ou de volatilité (ex. VIX < seuil) afin d'éviter les phases de krach nocturne, et tester un stop de protection large.

### Compléments et filtres à tester (en In-Sample uniquement)
* **ORB :** Tester un filtre de largeur de range (exclure les jours où le range 9h30–10h00 dépasse un certain multiple de l'ATR journalier, car le potentiel restant est déjà consommé) et tester l'idée de l'auteur d'un **ORB sur la session overnight**.
* **VWAP :** Comparer le VWAP ancré à 9h30 ET vs VWAP continu (globex), et tester des timeframes supérieurs (**M5**, **M15**) pour réduire drastiquement les frais de transaction et le bruit M1.
* **Portefeuille :** Mesurer la matrice de corrélation entre les 4 stratégies (ORB + VWAP + PEAD + Overnight) afin de vérifier leur complémentarité réelle.

### Protocole de backtest recommandé
* **Échantillon :** Minimum **10 ans** d'historique couvrant plusieurs régimes (marché haussier faible volatilité, choc COVID 2020, marché baissier inflationniste 2022, marché haussier 2023–2026).
* **Découpage :** **80 % In-Sample** / **20 % Out-of-Sample** (ou Walk-Forward Analysis pour plus de robustesse).
* **Hypothèses réalistes :** Inclure commissions réelles du courtier, spread bid-ask, et **1 à 2 ticks de slippage** par côté sur futures (davantage sur small caps PEAD).
* **Métriques à mesurer :** Espérance mathématique (*Expectancy*), **Profit Factor**, **Win Rate**, **R/R moyen**, **Sharpe / Sortino**, **Drawdown Maximal** (% et $), nombre total de trades, ratio Gain/Drawdown, et distribution des drawdowns sur **10 000 à 20 000 simulations Monte Carlo** (Reshuffle + Bootstrapping).

## 20. Version systématisable

### Stratégie 1 — ORB Long Only (Futures indices US)
* **Filtres :** Séance régulière US ; direction `LONG ONLY` ; max 1 position ouverte à la fois `[Subjectif / à confirmer : 1 trade max/jour]`.
* **Calcul :** `OR_High = Highest(High, 09:30 ET à 10:00 ET)` ; `OR_Low = Lowest(Low, 09:30 ET à 10:00 ET)`.
* **Entrée :** `IF` heure > `10:00 ET` `AND` heure < `15:30 ET` `AND` clôture bougie `[Subjectif : timeframe M1/M5/M15 à fixer]` > `OR_High` -> `BUY`.
* **Sortie :**
  * `Stop Loss` = `OR_Low`.
  * `Take Profit` = `Prix_Entree + k * (Prix_Entree - OR_Low)` avec `k` dans `[1.0, 2.0]` `[À fixer en In-Sample]`.
  * `Time Exit` = `IF` heure == `15:30 ET` -> `CLOSE POSITION`.
* **Gestion du risque :** `1 contrat` en développement ; en live, `Taille = Risque_$ / ((Prix_Entree - OR_Low) * Valeur_Point)` `[Subjectif : formule exacte et plafond de levier à fixer]`.

### Stratégie 2 — VWAP Crossover (QQQ / NQ / ES / Crude Oil)
* **Filtres :** Timeframe `M1` ; `VWAP` réinitialisé chaque jour à `09:30 ET` (US) ou `09:00` (Europe) ; `[Optionnel à tester : délai d'attente post-ouverture de X minutes]`.
* **Entrée :**
  * `IF` `Close(M1) > VWAP` `AND` position != LONG -> `BUY`.
  * `IF` `Close(M1) < VWAP` `AND` position != SHORT -> `SELL SHORT`.
* **Sortie :**
  * Si LONG : `IF` `Close(M1) <= VWAP` -> `CLOSE LONG` (ou inversion en SHORT selon la variante testée `[Flou : clôture simple vs stop-and-reverse à préciser]`).
  * Si SHORT : `IF` `Close(M1) >= VWAP` -> `CLOSE SHORT`.
  * `[Subjectif / manquant : heure de clôture fin de séance et SL de catastrophe à définir]`.
* **Gestion du risque :** `1 contrat` en développement (futures) ou `10 %` du capital (actions) ; passage au [[Volatility Targeting]] en live `[Formule de volatilité à préciser]`.

### Stratégie 3 — PEAD Long Only (Actions Small/Mid Caps)
* **Filtres :** Univers de **20 à 30 actions** (ou scanner systématique) `Small Cap` / `Mid Cap` `[Seuils exacts de capitalisation à définir]` ; exclure les `Mega Caps` ; exclure les titres avec pré-annonce significative `[Subjectif : difficile à automatiser sans flux news structuré]`.
* **Entrée :** `IF` publication d'earnings à J0 `AND` `EPS_Reel > EPS_Consensus` `[Seuil minimal de surprise à préciser]` `AND` réaction prix positive (`Open(J+1) > Close(J0)` ou rendement J0/J+1 > 0 `[Définition exacte à fixer]`) -> `BUY` à l'ouverture de `J+1`.
* **Sortie :**
  * Version de base : `IF` `Jours_De_Bourse_Depuis_Entree == 60` -> `CLOSE LONG`.
  * Variantes SL à tester en In-Sample : `Stop Loss = Open(J+1) * 0.95` (-5 %) `OR` `Stop Loss = Close_Pre_Earnings`.
* **Gestion du risque :** `1 % à 2 %` du portefeuille par position (ou sizing proportionnel à l'écart EPS / mouvement prix `[Formule à définir]`).

### Stratégie 4 — Overnight Market Anomaly (Futures indices US, ex. NQ)
* **Filtres :** Instrument indice actions liquide (ex. `NQ`, `ES`) ; jours de bourse ouvrés US.
* **Entrée :** `IF` heure == `16:00 ET` -> `BUY`.
* **Sortie :** `IF` heure == `09:30 ET` (jour de bourse suivant) -> `CLOSE LONG`. `[Subjectif / manquant : SL de catastrophe et gestion des week-ends/jours fériés à définir]`.
* **Gestion du risque :** [[Volatility Targeting]] (taille inversement proportionnelle à la volatilité de l'indice) `[Indicateur de volatilité et période à définir]`.

## 21. Glossaire et concepts à approfondir

* **[[SSRN]] (Social Science Research Network) :** Dépôt en ligne gratuit d'études scientifiques et financières où chercheurs académiques et praticiens publient leurs travaux.
* **[[Alpha Decay]] (Dégradation de l'alpha) :** Érosion progressive de la rentabilité d'une stratégie au fil du temps, souvent après sa publication ou son adoption massive par d'autres acteurs.
* **[[Overfitting]] (Sur-optimisation / Curve Fitting) :** Fait d'ajuster excessivement les règles et paramètres d'une stratégie aux données passées, produisant une belle courbe historique qui s'effondre sur de nouvelles données.
* **[[In-Sample]] / [[Out-of-Sample]] :** Division des données historiques en un échantillon d'entraînement (pour bâtir et ajuster les règles) et un échantillon vierge (pour tester la robustesse réelle sans modification).
* **[[Analyse de Monte Carlo]] (Reshuffle & Bootstrapping) :** Méthode statistique simulant des milliers d'historiques alternatifs (par réordonnancement ou rééchantillonnage avec remise des trades) afin d'estimer la solidité d'un edge et les probabilités de drawdown.
* **[[Volatility Targeting]] (Ciblage de volatilité) :** Méthode de dimensionnement de position ajustant dynamiquement la taille (nombre de contrats/actions) en fonction inverse de la volatilité de l'actif afin de maintenir un risque constant.
* **[[Opening Range Breakout]] (ORB) :** Stratégie consistant à trader la cassure du plus haut ou du plus bas formé durant les premières minutes d'ouverture d'un marché (ici **9h30 – 10h00 ET**).
* **[[VWAP]] (Volume Weighted Average Price) :** Prix moyen d'un actif sur une période donnée (souvent depuis l'ouverture), pondéré par le volume échangé à chaque prix.
* **[[VWAP Algos]] :** Algorithmes d'exécution institutionnels fractionnant de gros ordres en proportion du volume de marché afin d'obtenir un prix moyen proche du VWAP.
* **[[Post-Earnings Announcement Drift]] (PEAD) :** Tendance d'une action à continuer de dériver dans le sens d'une surprise de résultats pendant plusieurs semaines (~60 jours de bourse) après la publication.
* **[[Overnight Market Anomaly]] :** Phénomène empirique selon lequel une part majoritaire (~90 %) des rendements historiques des indices actions se produit entre la clôture et l'ouverture suivante.
* **[[Drawdown]] (Peak-to-Valley) :** Perte maximale enregistrée entre un plus haut historique de la courbe de capital et le creux suivant.
* **[[Cross-sectional Trading]] :** Approche consistant à sélectionner et trader simultanément plusieurs titres au sein d'un panier d'actifs selon un critère comparatif ou événementiel.

**Concepts à documenter dans le vault Obsidian :**
* [[Walk-Forward Analysis]]
* [[Standardized Unexpected Earnings (SUE)]]
* [[Biais de survie (Survivorship Bias)]]
* [[Hypothèse d'efficience des marchés]]
* [[Décorrélation de portefeuille]]
* [[EasyLanguage]]
* [[Pine Script]]

## 22. Notes liées

* **Liens internes suggérés :**
  * [[Backtesting quantitatif]]
  * [[Analyse de Monte Carlo]]
  * [[Money Management]]
  * [[Volatility Targeting]]
  * [[Opening Range Breakout]]
  * [[VWAP]]
  * [[Post-Earnings Announcement Drift]]
  * [[Overnight Market Anomaly]]
  * [[Gestion de portefeuille multi-stratégies]]
  * [[Automatisation du trading]]
  * [[Prop Firms — Règles et contraintes]]
* **Tags complémentaires :** `#trading/quantitatif` `#trading/systematique` `#trading/orb` `#trading/vwap` `#trading/pead` `#trading/overnight` `#trading/validation` `#trading/monte-carlo` `#trading/ssrn`
* **Thèmes associés pour le maillage :** Recherche académique en finance empirique, microstructure de marché et algorithmes d'exécution, construction de portefeuilles décorrélés, utilisation des LLM pour le codage de systèmes de trading.