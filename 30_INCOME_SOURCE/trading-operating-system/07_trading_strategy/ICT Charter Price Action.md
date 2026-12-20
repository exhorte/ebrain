Voici le rapport d'analyse technique exhaustif et la documentation opérationnelle de la stratégie de trading extraite de la vidéo "ICT Charter Price Action Model 2 | Amplified Lecture".

  

# PARTIE 1 — PRÉSENTATION GÉNÉRALE DE LA STRATÉGIE

- **Nom de la stratégie** : ICT Charter Price Action Model 2 (Short-Term Trading) – incluant le sous-modèle "Reversal Market Profile".
    
      
    
- **Philosophie et logique fondamentale** : La stratégie repose sur la capture de l'expansion de la plage hebdomadaire (_Weekly Range Expansion_). L'objectif est de trader "à l'intérieur" de la bougie hebdomadaire en prédisant sa direction, sans chercher à attraper les sommets ou creux absolus, mais en capturant la majorité du mouvement directionnel central (la "part du lion").
    
      
    
- **Problématique de marché exploitée** : Le modèle résout le problème du day trading chronophage en proposant une approche structurée par le temps. Il exploite les algorithmes de livraison des prix interbancaires (IPDA) qui manipulent le prix à des heures précises avant de délivrer la véritable direction hebdomadaire.
    
      
    
- **Principe fondamental et avantage (Edge)** : L'avantage réside dans l'utilisation de filtres horaires stricts (4:00 EST et 6:00 EST) couplés au concept du "Power of 3" (Accumulation, Manipulation, Distribution). Le trader attend la manipulation (le faux mouvement ou _Judas Swing_) pour entrer dans le sens du biais hebdomadaire.
    
      
    
- **Type de trading** : Short-term trading (Swing intra-hebdomadaire). Les positions sont conservées de 1 à 3 jours.
    
      
    
- **Marchés et instruments tradés** : Forex principalement (les exemples portent sur USD/CAD, EUR/USD, GBP/USD).
    
      
    
- **Timeframes utilisés** :
    
      
    - Weekly (Hebdomadaire) pour le biais directionnel (la scène).
        
          
        
    - Daily (Journalier) pour les zones de liquidité.
        
          
        
    - 1 Heure et 15 Minutes pour l'exécution et l'affinement.
        
          
        
- **Niveau d'expérience requis** : Avancé (nécessite la maîtrise des concepts fondamentaux de la "Core Content" d'ICT).
    
      
    
- **Conditions de marché favorables** : Un biais hebdomadaire clair ou une réaction évidente sur un niveau de support/résistance majeur (Premium/Discount array).
    
      
    

# PARTIE 2 — CONCEPTS ET FONDAMENTAUX THÉORIQUES

- **Stage, Setup, Pattern** : L'approche structurée d'ICT. Le _Stage_ (scène) est la direction hebdomadaire, le _Setup_ (configuration) est l'expansion de la plage, le _Pattern_ (modèle) est l'interaction avec un _PD Array_ opposé à des heures précises.
    
      
    
- **Power of 3 (PO3)** : Cycle de formation d'une bougie (Ouverture, Mèche de manipulation, Corps directionnel, Clôture). Si la semaine est haussière, le prix ouvrira, baissera pour manipuler les vendeurs (Judas Swing), puis montera fortement.
    
      
    
- **Judas Swing** : Le faux mouvement directionnel qui se produit après le prix d'ouverture, destiné à piéger les traders impatients ou "breakout traders" avant la véritable expansion.
    
      
    
- **PD Array Matrix (Premium & Discount Arrays)** : Niveaux institutionnels. _Premium_ = zones de vente au-dessus du marché (vieux sommets, FVG baissier, Order Block baissier). _Discount_ = zones d'achat sous le marché (vieux creux, FVG haussier, Order Block haussier).
    
      
    
- **Fair Value Gap (FVG)** : Un déséquilibre de prix créé par une impulsion forte où seul un côté du marché a été offert (ex: _sell-side imbalance, buy-side inefficiency_). Agit comme un aimant à prix pour être "rééquilibré".
    
      
    
- **Draw on Liquidity (Objectif de liquidité)** : La zone vers laquelle le prix est inexorablement attiré (les pools de liquidité au-dessus des anciens sommets ou en dessous des anciens creux, ou les FVG).
    
      
    
- **Market Structure Break (MSB / Shift)** : Un changement de tendance confirmé par la cassure d'un ancien plus bas (pour passer baissier) ou plus haut (pour passer haussier). ICT précise qu'une simple mèche traversant le niveau (_wicks through_) suffit ; une clôture de bougie n'est pas requise.
    
      
    
- **Balanced Price Range** : Une zone où le prix a effectué un fort mouvement de hausse puis un fort mouvement de baisse (ou inversement). Si le prix quitte cette zone, ce niveau devient une forte résistance ou un fort support.
    
      
    
- **Consequent Encroachment (CE)** : Le niveau exact des 50 % d'une inefficience (FVG) ou d'une zone. C'est souvent le point de rejet maximum dans un marché fortement directionnel. Le marché n'a pas besoin de combler le gap à 100 %.
    
      
    
- **Asian Range & Standard Deviations** : La zone de consolidation asiatique. ICT utilise les extensions de Fibonacci (déviations standards) de cette boîte pour projeter jusqu'où le Judas Swing pourrait s'étendre.
    
      
    

# PARTIE 3 — ENVIRONNEMENT DE TRADING ET OUTILS

- **Plateforme** : TradingView.
    
      
    
- **Le secret du Temps (Timezone)** : La configuration la plus cruciale de la stratégie. Le trader DOIT utiliser l'heure **EST (Eastern Standard Time / UTC-5)** toute l'année. Il est strictement interdit d'ajuster les graphiques à l'heure d'été (Daylight Saving Time - DST). Les algorithmes bancaires se calent sur l'heure standard absolu selon ICT.
    
      
    
- **Outil de Fibonacci** : Utilisé de façon détournée pour calculer les déviations standards de l'Asian Range (Niveaux -1, -2, -3) et projeter des sous-niveaux à 50% entre ces déviations pour identifier des points d'entrée "cachés".
    
      
    
- **Lignes horizontales et boîtes (Rectangles)** : Utilisées pour dessiner l'Asian Range et l'étirer (touche Shift + Drag) vers la droite du graphique pour créer un niveau de déclenchement d'ordre de vente/achat.
    
      
    
- **Calendrier des Tendances Saisonnières (Seasonal Tendencies)** : Outil externe implicite mentionné pour confirmer les biais macro (ex: faiblesse saisonnière historique du dollar en février profitant à l'EUR et au GBP).
    
      
    
- **Type de compte** : ICT exige l'usage exclusif d'un compte de démonstration pour pratiquer, assumant la volatilité et les erreurs d'interprétation. Il recommande un broker permettant de trader en "mini lots" (0.10) ou "micro lots" (0.01) pour ajuster finement le risque monétaire.
    
      
    

# PARTIE 4 — ANALYSE TOP-DOWN ET PROCESSUS D'ANALYSE TECHNIQUE

1. **Macro / Biais Hebdomadaire (Weekly)** :
    
      
    - Déterminer si la semaine sera une bougie haussière ou baissière.
        
          
        
    - Identifier le _Draw on Liquidity_ (Où le prix veut-il aller ce mois/cette semaine ?).
        
          
        
    - En cas d'arrivée sur un gros niveau institutionnel (Premium/Discount array), anticiper un _Reversal Market Profile_ (profil de retournement).
        
          
        
2. **Affinement des niveaux (Daily / 4H)** :
    
      
    - Tracer les niveaux d'intérêt (anciens plus hauts/bas, FVG, blocs de commandes).
        
          
        
    - **Règle institutionnelle des "0 et 5"** : Calibrer les prix exacts (Pipettes ignorées). Si le prix chute vers un objectif à 1.3468, arrondir à 1.3465 (le chiffre rond de 5 ou 0 le plus proche).
        
          
        
    - _Nuance de l'arrondi_ : Si l'objectif est d'aller chercher la liquidité des Stop Loss sous un plus bas à 1.3275, l'objectif doit viser _en dessous_ (ex: 1.3270) pour s'assurer d'activer la prise de liquidité.
        
          
        
3. **Analyse de la Structure (1H)** :
    
      
    - Observer si le Lundi crée une cassure de structure de marché (MSB), validant l'hypothèse (surtout lors d'un retournement).
        
          
        
4. **Timeframe d'exécution (15m)** :
    
      
    - Tracer l'Asian Range.
        
          
        
    - Tracer la ligne verticale du prix d'ouverture pertinent (soit 4:00 EST pour la tendance, soit 6:00 EST pour un retournement).
        
          
        
    - Mesurer les extensions (Standard Deviations) de l'Asian Range pour prévoir la profondeur du _Judas Swing_.
        
          
        

# PARTIE 5 — SESSION DE TRADING ET CONDITIONS TEMPORELLES

- **Lundi (No-trade day)** : Interdiction absolue de trader le lundi. Ce jour sert uniquement à révéler l'intention du marché.
    
      
    
- **Mardi et Mercredi** : Ce sont les jours où le plus haut ou le plus bas de la semaine a la plus forte probabilité de se former. Ce sont les jours exclusifs d'entrée en position.
    
      
    
- **4:00 AM EST (Midnight NY Time en Standard Time)** : Le prix d'ouverture de référence utilisé dans le modèle normal de continuation de tendance.
    
      
    
- **6:00 AM EST (European Open)** : Le filtre d'ouverture spécifique utilisé **uniquement** lors d'un scénario de _Reversal_ (Retournement de marché sur un niveau majeur).
    
      
    
- **Jeudi New York Open** : Moment précis de la clôture des trades (Take Profit temporel). ICT précise qu'on garde le trade sans condition jusqu'à l'ouverture de New York le jeudi.
    
      
    

# PARTIE 6 — CONDITIONS DE FORMATION DU SETUP

La stratégie est scindée en deux conditions de formation (Continuation vs Retournement).

  

**Setup A : Tendance de Continuation (Model 2 Standard)**

  

- Le prix n'a PAS encore atteint son objectif majeur (Draw on Liquidity).
    
      
    
- Biais clair (ex: Haussier).
    
      
    
- Attendre l'ouverture de 4:00 AM EST le mardi ou mercredi.
    
      
    
- Le marché doit manipuler sous ce prix d'ouverture (Judas Swing baissier).
    
      
    

**Setup B : Reversal Market Profile (Modèle mis en avant dans la vidéo)**

  

- Le prix A ATTEINT son grand objectif (Target touchée la semaine passée ou le lundi).
    
      
    
- Cassure de la structure de marché (MSB) visible en M15 / H1.
    
      
    
- Changement de référence temporel : ignorer 4:00 AM et utiliser le filtre de l'ouverture de **6:00 AM EST (European Open)**.
    
      
    
- Le marché doit manipuler au-dessus (si biais baissier) ou au-dessous (si biais haussier) de ce prix d'ouverture de 6h00.
    
      
    

# PARTIE 7 — STRATÉGIE D'ENTRÉE ET DÉCLENCHEURS

La vidéo explicite particulièrement le _Reversal Market Profile_ baissier, avec deux méthodologies d'entrée (Agressive vs Lazy).

  

**Approche 1 : Entrée Anticipée (Agressive)**

  

- **Biais** : Baissier (Retournement).
    
      
    
- **Déclencheur** : Après 6:00 AM EST le mardi.
    
      
    
- **Mécanique** : Le prix entame une hausse au-dessus du prix d'ouverture de 6h (Judas Swing).
    
      
    
- **Entrée** : Ordre Limit de Vente (Sell Limit) placé sur un ancien plus haut, un FVG, ou une zone ciblée via les déviations de l'Asian Range.
    
      
    

**Approche 2 : Le "Lazy Man's Approach" (Entrée Conservatrice au momentum)**

_Conçue pour le trader qui a peur de se tromper sur le sommet précis du Judas Swing._

  

- **Biais** : Baissier (Retournement).
    
      
    
- **Mécanique** :
    
      
    1. Identifier la boîte de l'Asian Range.
        
          
        
    2. Étirer la borne basse de l'Asian Range vers la droite (dans le futur).
        
          
        
    3. Le marché commence à monter (Judas Swing). Ne rien faire.
        
          
        
    4. Placer un ordre **Sell Stop** (Ordre à seuil de déclenchement) exactement sous le bas de l'Asian Range.
        
          
        
- **Condition de validation** : Cette cassure par le bas de l'Asian Range DOIT se produire **après** l'heure de 6:00 AM EST.
    
      
    
- **Note** : Si le setup ne se déclenche pas le mardi, on reporte la même mécanique au mercredi.
    
      
    

# PARTIE 8 — STOP LOSS, TAKE PROFIT ET GESTION DE POSITION

**Placement du Stop Loss (SL)**

  

- _Pour l'approche classique (Agressive)_ : 50 pips fixes au-dessus/en-dessous du point d'entrée. ICT utilise ce chiffre rond pour filtrer le bruit intra-hebdomadaire.
    
      
    
- _Pour l'approche "Lazy"_ : Dès que le marché casse l'Asian Range et déclenche le Sell Stop, placer le Stop Loss techniquement au-dessus du plus haut absolu créé le jour même (le pic du Judas Swing). Au fur et à mesure que le Judas Swing montait avant la cassure, la distance d'invalidation théorique augmentait (ce qui requiert un ajustement de lot, voir Partie 9).
    
      
    

**Take Profit et Objectifs (TP)**

  

- **Objectif minimum** : 50 à 100 pips.
    
      
    
- **Prises de profits partielles (Scaling out)** : Clôturer une partie de la position à +50 pips, puis à +100 pips.
    
      
    
- **Filtre Temporel de Sortie Absolue** : "Thursday's New York Open" (L'ouverture de NY le Jeudi). Quel que soit le gain, la perte latente, ou l'analyse, la règle stipule de fermer (collapse) intégralement le trade à ce moment précis.
    
      
    
- ICT précise : "Je me fiche de ce qui se passe, de ce que disent les autres, ou de ce que j'ai pu tweeter, vous coupez le trade. Laissez le modèle faire son travail."
    
      
    

# PARTIE 9 — MONEY MANAGEMENT ET GESTION DU RISQUE

- **Position sizing et Stop dynamique** : Pour l'entrée "Lazy", le point d'entrée est fixe (bas de l'Asian Range), mais le Stop Loss (le pic du Judas Swing) se déplace tant que la bougie monte. Si le SL initial prévoyait 2 lots standards, mais que le Judas Swing s'étend plus haut que prévu avant de redescendre et de déclencher l'ordre, le trader _doit_ recalculer son risque et réduire sa taille de position (ex: passer à 1 lot standard et 5 mini-lots).
    
      
    
- Il est impératif d'utiliser un broker offrant une granularité fine sur les lots pour maintenir un risque financier en pourcentage strict.
    
      
    
- La vidéo ne donne pas de pourcentage précis de risque par trade, mais met l'accent sur l'ajustement mathématique strict du lot par rapport à l'élargissement du Stop Loss pour préserver le capital.
    
      
    

# PARTIE 10 — PSYCHOLOGIE ET DISCIPLINE DU TRADER

- **Le Détachement** : "Vous ne vous souciez pas de ce que disent les autres, pas même de moi." La stratégie prime sur les biais psychologiques externes.
    
      
    
- **Patience** : Accepter de ne strictement rien faire le Lundi.
    
      
    
- **Responsabilité** : ICT fustige le comportement des traders qui cherchent des coupables (Twitter, le marché, le formateur) pour leurs pertes. L'utilisation forcée d'un compte de démo sert à endosser la pleine responsabilité de la mécanique d'apprentissage sans ruine émotionnelle.
    
      
    
- **Acceptation de l'incertitude** : Ne pas avoir peur de rater un trade. Si le mardi ne donne rien, le mercredi offrira potentiellement une chance.
    
      
    

# PARTIE 11 — ROUTINE ET PLAN DE TRADING QUOTIDIEN

**A. Pré-Semaine (Le Week-end)**

  

- Déterminer le biais directionnel hebdomadaire.
    
      
    
- Identifier le contexte (Sommes-nous en pleine tendance ou sur un point de retournement majeur ?).
    
      
    

**B. Lundi (Observation)**

  

- Ne pas trader.
    
      
    
- Vérifier si le lundi casse la structure du marché (MSB), validant une inversion.
    
      
    

**C. Mardi Matin (Préparation)**

  

- Calibrer les objectifs Daily avec la règle des 0 et 5.
    
      
    
- Délimiter la zone de l'Asian Range.
    
      
    
- Tracer le prix d'ouverture pertinent (4:00 EST en tendance, 6:00 EST en retournement).
    
      
    

**D. Session de Trading (Mardi et Mercredi)**

  

- Attendre l'heure cible (6:00 EST pour un Reversal).
    
      
    
- Laisser le marché créer un mouvement contraire (Judas Swing).
    
      
    
- Placer l'ordre limite sur zone, ou placer l'ordre Stop d'entrée sous l'Asian Range.
    
      
    

**E. Gestion**

  

- Une fois en position, placer le Stop Loss (50 pips ou sommet du Judas Swing).
    
      
    
- Prendre des profits partiels à 50 et 100 pips.
    
      
    

**F. Fin de trade (Jeudi)**

  

- À l'ouverture de New York le jeudi, fermer manuellement toutes les positions restantes sans émotion.
    
      
    

# PARTIE 12 — EXEMPLES DE TRADES ET ÉTUDES DE CAS

**Cas : USDCAD - Vente (Short) suite à un retournement**

  

- **Situation de départ** : Biais baissier sur l'USDCAD. Le prix a tapé un niveau clé journalier la semaine précédente à 1.3468 (arrondi institutionnel : 1.3465).
    
      
    
- **Signal préliminaire** : Le vendredi précédent, le marché a cassé la structure (MSB baissier).
    
      
    
- **Lundi** : Petite consolidation, rejet de la résistance. Pas de trade.
    
      
    
- **Mardi** : Ouverture de 6:00 AM EST (European Open). Le prix entame une hausse au-dessus de l'open (Judas Swing).
    
      
    
- **Hypothèse d'entrée Agressive** : Utilisation d'un FVG / Balanced Price range précédent. ICT montre que le prix bloque exactement sur les 50% de ce gap (Consequent Encroachment).
    
      
    
- **Hypothèse d'entrée Lazy** : Extension de la ligne basse de l'Asian Range vers la droite. Cassure franche vers le bas après 6:00 EST. Sell stop déclenché.
    
      
    
- **Objectifs (Draw on liquidity)** : Un "Order Block" (bougie baissière avant la hausse) ciblé à 1.3250 et un pool de liquidité sous des plus bas égaux à 1.3275. (Règle d'arrondi : comme on cherche la liquidité des stops sous 1.3275, on vise 1.3270).
    
      
    

# PARTIE 13 — SYNTHÈSE OPÉRATIONNELLE : PLAYBOOK DE TRADING

**Checklist de Qualification du Biais**

  

- [ ] Le biais hebdo est-il défini ?
    
      
    
- [ ] Le prix a-t-il atteint un niveau fort (Premium/Discount array) justifiant un _Reversal_, ou est-il en chemin ?
    
      
    
- [ ] Si Reversal, y a-t-il eu un MSB le vendredi ou le lundi ?
    
      
    

**Checklist d'Entrée "Lazy" (Setup Vente Reversal)**

  

- [ ] Sommes-nous Mardi ou Mercredi ?
    
      
    
- [ ] Le graphique est-il en UTC-5 (EST) strict (Standard Time) ?
    
      
    
- [ ] La boîte Asian Range est-elle tracée ?
    
      
    
- [ ] L'heure de 6:00 AM EST est-elle passée ?
    
      
    
- [ ] Le marché a-t-il fait un pic au-dessus du prix d'ouverture de 6:00 (Judas Swing) ?
    
      
    
- [ ] Ordre Sell Stop placé sous l'Asian Range ?
    
      
    
- [ ] Le Stop Loss est-il défini au-dessus du plus haut du Judas Swing ?
    
      
    
- [ ] La taille du lot est-elle adaptée à l'écart Entrée/SL ?
    
      
    

**Checklist de Sortie**

  

- [ ] Retrait partiel effectué à +50 pips ?
    
      
    
- [ ] Sommes-nous Jeudi à l'ouverture de New York ? -> Si OUI, "Collapse the trade" (Tout fermer).
    
      
    

# PARTIE 14 — FORMALISATION LOGIQUE ET ARBRE DE DÉCISION

Plaintext

```
SI Jour = Mardi OU Mercredi
ET Que Timezone = EST (Standard Time)

ALORS Évaluer le Contexte :
    SI Le Prix A ATTEINT une Target Majeure (Premium/Discount Array)
    ET Qu'une cassure de structure (MSB) a eu lieu récemment
        ALORS Mode = REVERSAL MARKET PROFILE
        - Règle Temporelle : Utiliser l'Ouverture de 6:00 AM EST.
        - Entrée (Biais Baissier) : Vendre au-dessus de l'Open de 6h (Agressif) OU Vendre sur cassure par le bas de l'Asian Range après 6h (Lazy).
        - Stop Loss : Au-dessus du plus haut du jour.
    
    SINON SI Le Prix N'A PAS atteint sa cible (Tendance claire)
        ALORS Mode = TREND CONTINUATION (Standard Model 2)
        - Règle Temporelle : Utiliser l'Ouverture de 4:00 AM EST.
        - Entrée (Biais Haussier) : Acheter sous l'Open de 4h (Agressif) OU acheter sur cassure par le haut de l'Asian Range (Lazy).
        - Stop Loss : 50 pips fixes.

    GOTO GESTION DU TRADE :
        SI Profit latent atteint +50 pips ALORS Prendre des profits partiels.
        SI Jour = Jeudi ET Heure = Ouverture de New York ALORS Fermer toutes les positions.
```

# PARTIE 15 — ÉLÉMENTS À APPROFONDIR ET ZONES D'INCERTITUDE

1. **Horaires de l'Asian Range** : Dans cette vidéo spécifique, ICT ne redonne pas les heures exactes de la formation de l'Asian Range (généralement 20:00 à 00:00 EST dans sa méthodologie globale, mais cette donnée est absente de la vidéo).
    
      
    
2. **Heure exacte du "Thursday New York Open"** : L'heure de sortie n'est pas chiffrée (est-ce 8:30 EST avec les news, ou 9:30 EST avec la cloche du NYSE ?). Dans le contexte du Forex d'ICT, cela cible souvent 7:00 ou 8:00 EST. Cela requiert l'application de la théorie générale d'ICT non couverte ici.
    
      
    
3. **Les fuseaux horaires** : La consigne de ne jamais utiliser l'heure d'été (DST) est claire, mais implique que le trader décale lui-même son fuseau horaire sur sa plateforme deux fois par an pour rester sur le temps solaire EST originel, ce qui peut créer d'importantes erreurs d'exécution pour les traders non aguerris.
    
      
    

# PARTIE 16 — POTENTIEL DE QUANTIFICATION ET D'AUTOMATISATION

**Éléments facilement codables (Algorithmiques)** :

  

- Filtres temporels stricts : Ne trader que le mardi et mercredi.
    
      
    
- Filtre de prix : Sauvegarder en variable le prix d'ouverture précis à 4:00 ou 6:00 EST.
    
      
    
- Entry Logic (Lazy approach) : Un bot peut facilement calculer le plus haut/plus bas de la session asiatique et placer des ordres Stop de part et d'autre, activables uniquement après 6:00.
    
      
    
- TP & SL temporels : Sortie forcée à +50 pips et clôture intégrale le jeudi à une heure X.
    
      
    

**Éléments complexes et limites pour un EA** :

  

- **Biais directionnel** : L'algorithme aurait du mal à interpréter avec finesse les "Seasonal Tendencies" macroéconomiques.
    
      
    
- **Market Structure Break (MSB)** : ICT insiste sur le fait qu'une simple mèche (wick) traversant le niveau est suffisante. Les algorithmes peinent souvent à distinguer une prise de liquidité (Stop Hunt) d'un véritable MSB structurel basé uniquement sur des mèches.
    
      
    
- **Règle institutionnelle des "0 et 5"** : Coder l'arrondi sémantique (arrondir au-dessus ou au-dessous selon qu'on cible des stops ou un order block) demande une logique conditionnelle lourde.
    
      
    

# PARTIE 17 — GLOSSAIRE TECHNIQUE COMPLET

- **Asian Range** : Période de consolidation durant la session asiatique, utilisée comme base de mesure pour projeter la volatilité du jour.
    
      
    
- **Balanced Price Range** : Zone où un fort mouvement directionnel a été immédiatement suivi par un mouvement inverse de force égale, annulant l'inefficience.
    
      
    
- **Consequent Encroachment (CE)** : Le seuil de 50 % d'une zone d'inefficacité ou d'un gap, souvent utilisé comme support ou résistance maximal.
    
      
    
- **Draw on Liquidity** : La cible magnétique vers laquelle le prix va inexorablement se diriger (des stops ou un FVG).
    
      
    
- **Flout** : Terme d'ICT mesurant la plage totale de liquidité pour projeter des sous-niveaux.
    
      
    
- **Judas Swing** : Le faux mouvement manipulatoire qui se produit juste après l'ouverture de la session pour induire les traders en erreur avant de prendre la vraie direction.
    
      
    
- **PD Array (Premium/Discount Array)** : Terme générique désignant un niveau clé institutionnel (Order blocks, Breakers, FVG, anciens hauts/bas).
    
      
    
- **Reversal Market Profile** : Contexte où la tendance hebdomadaire précédente s'arrête net sur un niveau majeur, impliquant un changement des règles d'entrée (passage de l'Open 4:00 à l'Open 6:00).
    

# PARTIE 18 — FICHE SYNTHÉTIQUE FINALE DE LA STRATÉGIE

|**Caractéristique**|**Détail opérationnel**|
|---|---|
|**Nom**|ICT Price Action Model 2 (Reversal Amplified)|
|**Marchés**|Paires Forex Majeures (EUR/USD, GBP/USD, USD/CAD)|
|**Timeframes**|Weekly (Biais), Daily (Objectifs), 1H/15m (Exécution)|
|**Biais / Contexte**|Réaction sur PD Array Hebdo/Daily + MSB validé le lundi ou vendredi précédent.|
|**Horaires (EST Strict)**|4:00 (Standard) ou 6:00 (Reversal). PAS DE DAYLIGHT SAVING TIME.|
|**Setup Principal**|Création du "Judas Swing" par-delà l'ouverture de 6h, puis inversion.|
|**Entrée (Lazy)**|Sell Stop / Buy Stop à la cassure de la borne de l'Asian Range, après 6:00.|
|**Stop Loss**|50 pips (Fixe) ou positionné sur la pointe extrême du Judas Swing.|
|**Take Profit**|Partiel à 50 et 100 pips.|
|**Sortie Temporelle**|Fermeture TOTALE et inconditionnelle le Jeudi à l'ouverture de New York.|
|**Gestion du Risque**|Risque en % fixe : réduire la taille du lot si le Judas Swing s'étend trop.|
|**Abstention**|Ne jamais trader le lundi avec cette approche.|