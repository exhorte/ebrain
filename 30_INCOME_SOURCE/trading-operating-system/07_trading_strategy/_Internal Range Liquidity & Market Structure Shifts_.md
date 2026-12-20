
# PARTIE 1 — PRÉSENTATION GÉNÉRALE DE LA STRATÉGIE

- **Nom de la stratégie** : _Internal Range Liquidity & Market Structure Shifts_ (issue du ICT Mentorship 2022).
    
      
    
- **Philosophie et logique fondamentale** : La stratégie est fondée sur la conviction absolue que les marchés ne sont pas dirigés par la pression acheteuse ou vendeuse (volume de détail), mais par des algorithmes à haute fréquence (HFT) programmés pour délivrer le prix vers des zones spécifiques appelées "pools de liquidité". L'objectif est d'attendre que l'algorithme "chasse" les stops des traders particuliers (Stop Hunt), puis de rentrer dans le mouvement de retournement institutionnel qui s'ensuit.
    
      
    
- **Problématique de marché exploitée** : Les traders particuliers ("retail") achètent des supports et vendent des résistances en y plaçant leurs Stop Loss. L'algorithme vient systématiquement percer ces niveaux pour absorber ces ordres avant d'inverser la direction. La stratégie exploite ce piège.
    
      
    
- **Principe fondamental et avantage (Edge)** : L'avantage réside dans l'attente obligatoire d'une prise de liquidité (_Liquidity Sweep_) **avant** de chercher un signal. Le signal lui-même est un changement de structure de marché (MSS) couplé à une inefficience (FVG).
    
      
    
- **Type de trading** : Day trading et Scalping intraday (opérations ouvertes et fermées dans la même session).
    
      
    
- **Marchés et instruments tradés** : Le modèle est universel, mais l'auteur le démontre sur les contrats à terme (Futures) des indices américains : E-mini Nasdaq 100 et E-mini S&P 500. Le Forex est explicitement mentionné comme étant compatible.
    
      
    
- **Timeframes utilisés** :
    
      
    - 15 minutes (M15) pour repérer les pools de liquidité.
        
          
        
    - 3 minutes, 2 minutes et 1 minute pour repérer l'entrée précise.
        
          
        
- **Niveau d'expérience requis** : Intermédiaire à Avancé. Exige un "Study Journal" (journal d'étude) et un backtesting manuel rigoureux pour habituer l'œil à reconnaître la signature algorithmique.
    
      
    
- **Conditions de marché favorables** : Marchés volatiles avec des hauts/bas bien définis (Equal Highs/Lows) et des heures de forte liquidité (sessions boursières de New York).
    
      
    

# PARTIE 2 — CONCEPTS ET FONDAMENTAUX THÉORIQUES

- **Internal Range Liquidity (Liquidité de plage interne)** : Un plus haut ou un plus bas à court terme (swing) contenant des stops, ou une inefficience (FVG), situé _à l'intérieur_ de la jambe de prix (price leg) que le marché est en train de retracer.
    
      
    
- **Market Structure Shift (MSS) vs Market Structure Break (MSB)** :
    
      
    - _MSS_ : Un changement de structure intraday indiquant simplement vers où le prix est attiré (draw on liquidity) pour la journée. C'est le terme privilégié dans cette stratégie.
        
          
        
    - _MSB_ : Un terme réservé aux cassures majeures qui entraînent des mouvements prolongés sur plusieurs jours.
        
          
        
- **Buy-side Liquidity / Sell-side Liquidity** :
    
      
    - _Buy-side_ : Ordres d'achat (Buy Stops) situés au-dessus des anciens sommets ou des sommets égaux (_Equal Highs_).
        
          
        
    - _Sell-side_ : Ordres de vente (Sell Stops) situés en dessous des anciens creux ou des creux égaux (_Equal Lows_).
        
          
        
- **Equal Highs / Equal Lows** : Sommets ou creux relatifs au même niveau. Très attractifs pour l'algorithme car le grand public les considère à tort comme des résistances/supports solides.
    
      
    
- **Stop Hunt (Prise de liquidité / Liquidity Sweep)** : L'action par laquelle le marché franchit un ancien sommet/creux pour déclencher les stops, fournissant ainsi la liquidité nécessaire à la "Smart Money" pour inverser sa position.
    
      
    
- **Fair Value Gap (FVG / Imbalance)** : Inefficience créée par un mouvement brusque. C'est une formation de trois bougies où il y a un vide (gap) entre le plus haut de la bougie 1 et le plus bas de la bougie 3 (en cas de hausse).
    
      
    
- **Order Block (OB)** : _Définition ICT stricte_ : C'est un "changement dans l'état de livraison du prix" (Change in the state of delivery). Un _Bearish Order Block_ n'est pas n'importe quelle bougie haussière, c'est la série de bougies haussières (ou la bougie d'ouverture de cette série) qui a précédé une baisse cassant la structure. Son prix d'ouverture est le niveau clé mémorisé par l'algorithme.
    
      
    
- **Premium / Discount / Equilibrium** : Le niveau d'équilibre (Equilibrium) est le point des 50 % exacts entre un sommet et un creux. Le marché passe d'un état Premium (suracheté) à un état Discount (survendu).
    
      
    

# PARTIE 3 — ENVIRONNEMENT DE TRADING ET OUTILS

- **Plateformes** :
    
      
    - _TradingView_ pour l'analyse graphique (épuré, sans aucun indicateur).
        
          
        
    - _TD Ameritrade (Thinkorswim)_ utilisée dans la vidéo uniquement pour l'exécution des ordres.
        
          
        
- **Indicateurs techniques** : **AUCUN**. L'auteur fustige vigoureusement l'utilisation d'indicateurs, de vagues d'Elliott, ou de zones d'offre/demande, les qualifiant de "bruit" ignoré par l'algorithme.
    
      
    
- **Outils de dessin** :
    
      
    - Rectangles pour marquer les pools de liquidité (Buy/Sell stops) et les FVG.
        
          
        
    - Lignes horizontales pour le prix d'ouverture des Order Blocks.
        
          
        
    - Outil Fibonacci configuré uniquement pour afficher le niveau des 50 % (Equilibrium) d'une impulsion.
        
          
        
- **Configuration du graphique** :
    
      
    - Graphique en chandeliers "nu" (Naked Chart).
        
          
        
    - Le fuseau horaire DOIT être impérativement réglé sur l'heure locale de New York (New York Local Time).
        
          
        

# PARTIE 4 — ANALYSE TOP-DOWN ET PROCESSUS D'ANALYSE TECHNIQUE

Le processus d'analyse est mécanique et se déroule du macro au micro pour la session intraday :

  

1. **Cartographie de la Liquidité (M15)** : Identifier les anciens plus hauts et plus bas majeurs, en ciblant particulièrement les _Equal Highs/Lows_. Annoter ces zones comme des viviers de _Buy Stops_ et _Sell Stops_.
    
      
    
2. **Attente du Stop Hunt (M15 / M3)** : Patienter (ne rien faire) jusqu'à ce que le prix pénètre violemment dans l'une de ces zones pour "nettoyer" les ordres des particuliers.
    
      
    
3. **Descente temporelle (M3, M2, M1)** : Une fois la liquidité absorbée, chercher le dernier "Swing High" (plus haut à court terme) ou "Swing Low" qui a précédé ce nettoyage.
    
      
    
4. **Validation du Shift (MSS)** : Observer la cassure de ce Swing High/Low. **Condition absolue** : Cette cassure (Market Structure Shift) n'a de valeur QUE si, et seulement si, une prise de liquidité a eu lieu juste avant. Une clôture de bougie au-delà du swing n'est pas requise, le simple fait de le traverser suffit.
    
      
    
5. **Identification de l'inefficience (FVG / OB)** : Immédiatement après le MSS, repérer la création d'un Fair Value Gap ou identifier le prix d'ouverture de l'Order Block responsable de cette impulsion.
    
      
    
6. **Détermination de la Cible (Draw on Liquidity)** : Cibler la liquidité opposée (si on a pris les Sell Stops, on vise les Buy Stops) ou le point d'équilibre des 50 % du mouvement global.
    
      
    

# PARTIE 5 — SESSION DE TRADING ET CONDITIONS TEMPORELLES

Le temps est la composante clé de l'algorithme, réglé sur l'heure locale de New York.

  

- **Heures de surveillance de la liquidité (Sessions de référence)** :
    
      
    - _Londres_ : De 2:00 AM à 5:00 AM (Marquer les plus hauts/bas de cette fenêtre).
        
          
        
    - _New York (Matin)_ : De 7:00 AM à 10:00 AM.
        
          
        
    - _Asie_ : De 7:00 PM à 9:00 PM.
        
          
        
- **Fenêtre d'exécution principale (Killzone actions)** : Entre **8:30 AM et 11:00 AM** (Autour de l'ouverture des actions US à 9:30 AM). C'est là que le Stop Hunt et le MSS sont traqués.
    
      
    
- **Heures à éviter strictement** : De **Midi (12:00 PM) à 1:00 PM**. L'auteur précise que cette fenêtre est erratique et problématique.
    
      
    
- **Fenêtre de l'après-midi** : De 1:30 PM à 4:00 PM (Un setup se forme généralement entre 2:00 PM et 3:00 PM, bien que l'auteur indique que c'est en dehors du focus principal de cette leçon).
    
      
    

# PARTIE 6 — CONDITIONS DE FORMATION DU SETUP

Pour qu'une opportunité d'achat (setup long) soit valide, les conditions _obligatoires_ suivantes doivent être réunies dans l'ordre exact :

  

1. **Contexte préalable** : Le marché doit chuter sous un ancien plus bas (_Old Low_) ou des creux égaux sur le M15. (Le marché absorbe les _Sell Stops_).
    
      
    
2. **Le déclencheur structurel** : Sur le M1, M2 ou M3, le marché doit remonter et casser le dernier "Swing High" à court terme. (C'est le _Market Structure Shift_ haussier).
    
      
    
3. **La signature algorithmique** : Cette impulsion haussière DOIT laisser derrière elle un _Fair Value Gap_ (FVG) net.
    
      
    
4. **Filtre temporel** : L'action doit se dérouler dans la fenêtre 8:30 AM - 11:00 AM._(Pour une vente, inverser la logique : prise de Buy Stops -> cassure d'un Swing Low -> FVG baissier)._
    
      
    

# PARTIE 7 — STRATÉGIE D'ENTRÉE ET DÉCLENCHEURS

**Mécanique d'entrée (Buy Setup) :**

  

- **Déclencheur** : Après la formation du FVG, on attend le retracement. Le prix doit revenir tester la zone du FVG ou le prix d'ouverture de l'Order Block (OB) haussier.
    
      
    
- **Type d'ordre** : L'auteur utilise soit un _Buy Limit_ placé au niveau d'ouverture de l'OB / du haut du FVG (en ajoutant +3 pips ou ticks pour compenser le spread/slippage), soit une exécution au marché (_Market Order_) en observant l'action du prix.
    
      
    
- **Gestion des doubles FVG** : Si l'impulsion (MSS) crée DEUX Fair Value Gaps superposés, l'idéal est de viser le plus bas (le plus profond). _Cependant_, l'auteur explique qu'il entre souvent sur le premier FVG (le plus haut) pour ne pas rater le trade, acceptant un "drawdown" (perte latente) si le prix va finalement chercher le second FVG plus bas, tant que la structure globale n'est pas invalidée.
    
      
    
- **Invalidation pré-entrée** : Si le marché monte directement toucher l'objectif (Take Profit théorique) AVANT de retracer dans le FVG, le setup est annulé (Nix the trade).
    
      
    

# PARTIE 8 — STOP LOSS, TAKE PROFIT ET GESTION DE POSITION

**Stop Loss (SL)**

  

- Le Stop Loss est placé structurellement en dessous de la mèche la plus basse créée lors du _Stop Hunt_ initial.
    
      
    
- **Invalidation dynamique** : Si le prix redescend, rentre dans le FVG, et que les corps des bougies _recouvrent intégralement_ l'espace du gap pour clôturer en dessous, le trade est conceptuellement invalidé. L'auteur recommande alors de fermer le trade manuellement sans attendre que le Stop Loss complet soit touché ("Save your stop").
    
      
    

**Take Profit (TP)**

  

- **Objectif ("Low Hanging Fruit")** : Ne pas chercher la perfection. L'objectif principal est la bordure la plus proche du FVG opposé, les 50 % de l'impulsion globale, ou les prochains stops opposés à court terme.
    
      
    
- L'auteur utilise le bouton "Flatten" (Tout fermer) de sa plateforme dès que le prix effleure l'entrée de la zone de Take Profit (le bas de la boîte cible).
    
      
    

**Gestion de la position**

  

- Une fois entré, il faut détacher ses émotions du P&L (Profits & Pertes) qui fluctue.
    
      
    
- Laisser le marché travailler. Tolérer les mèches qui s'enfoncent dans le FVG inférieur, car l'algorithme y accumule souvent de nouveaux ordres avant de partir ("Accumulation", et non pression vendeuse).
    
      
    

# PARTIE 9 — MONEY MANAGEMENT ET GESTION DU RISQUE

_(Note : les chiffres exacts proviennent de la démonstration du compte réel dans la vidéo)_

  

- **Taille de position (Instrument)** :
    
      
    - _Micro E-mini Nasdaq_ : 2 $ par point (Handle), soit 0,50 $ par tick.
        
          
        
    - _E-mini Nasdaq 100_ : 20 $ par point, soit 5 $ par tick (4 ticks par point).
        
          
        
- **Risque maximum par trade** :
    
      
    - Limite absolue compétitive fixée à **4,5 %** par trade.
        
          
        
    - Cible de risque habituelle ("Good trade") : **3 % à 3,5 %**.
        
          
        
- **Gestion du drawdown (perte latente)** : Lors de son exemple en direct, l'auteur a supporté une perte latente d'environ 455 $ sur un capital de 27 000 $ (soit environ 1,6 %), ce qui était largement inférieur à son seuil d'invalidation de 3 %. Il a gardé son calme car le graphique ne montrait pas d'invalidation structurelle.
    
      
    
- **Résultat de l'exemple** : Gain de +1 190 $ sur la position, portant le solde de 26 725 $ à 27 915 $.
    
      
    

# PARTIE 10 — PSYCHOLOGIE ET DISCIPLINE DU TRADER

- **Le piège du P&L** : Regarder les chiffres clignoter (profits et pertes latents) est "la pire chose à faire". Le trader doit uniquement regarder le graphique ("Does the chart continuously keep giving me feedback?").
    
      
    
- **Désensibilisation** : Il faut s'attendre à l'avance au pire scénario permis par le setup (ex: le prix ira tester le 2e FVG plus profond). En acceptant cette éventualité à l'avance, on désamorce la peur pendant le trade.
    
      
    
- **Contre l'ego de la prédiction** : Ne pas anticiper le _Market Structure Shift_. Il faut attendre de _voir_ la cassure validée. Ne pas essayer d'entrer avant l'algorithme.
    
      
    
- **Effort et responsabilité (Le "Study Journal")** : L'auteur insiste lourdement : sans aller dans ses propres graphiques, sans annoter les configurations a posteriori (backtesting) pour entraîner son cerveau (comme un chasseur apprend à repérer des traces de cerf), le succès est impossible.
    
      
    

# PARTIE 11 — ROUTINE ET PLAN DE TRADING QUOTIDIEN

**1. Pré-Session (Avant 8:30 AM NY)**

  

- Délimiter les plus hauts et bas des sessions de Londres, d'Asie, et du matin NY.
    
      
    
- Identifier les _Equal Highs/Lows_ sur M15.
    
      
    
- Laisser le graphique complètement épuré, n'utiliser que des lignes et rectangles.
    
      
    

**2. Attente de la Killzone (8:30 AM - 11:00 AM)**

  

- Attendre qu'un _Stop Hunt_ se produise (le prix passe sous un vieux bas ou sur un vieux haut).
    
      
    

**3. Zoom et Confirmation (M3, M2, M1)**

  

- Dès la liquidité balayée, surveiller le dernier sommet/creux (Swing).
    
      
    
- Attendre que le prix casse ce Swing, validant le _Market Structure Shift_.
    
      
    
- Attendre la clôture de la bougie pour confirmer la présence du _Fair Value Gap_.
    
      
    

**4. Exécution**

  

- Placer l'ordre Limit ou exécuter au marché lors du retour dans le FVG.
    
      
    
- Placer le Stop Loss sous la mèche du Stop Hunt.
    
      
    
- Déterminer le "Low hanging fruit" (objectif facile) : les 50 % d'équilibre ou le FVG opposé.
    
      
    

**5. Gestion et Sortie**

  

- Ignorer le P&L.
    
      
    
- Cliquer sur "Flatten" (fermeture totale) dès que l'objectif minimum est effleuré.
    
      
    
- Annoter le graphique (Backtest) et l'ajouter au _Study Journal_.
    
      
    

# PARTIE 12 — EXEMPLES DE TRADES ET ÉTUDES DE CAS

**Exemple : Achat (Long) sur Nasdaq E-mini (Live Execution)**

  

- **Situation initiale** : Le marché (Nasdaq) a plongé en début de matinée, franchissant des _Sell Stops_ sur des unités de temps plus courtes.
    
      
    
- **Événements observés** : Sur le M1, l'auteur identifie un _Market Structure Shift_ haussier suivi de la formation de DEUX _Fair Value Gaps_ (un en haut, un plus bas).
    
      
    
- **Hypothèse** : Le marché a changé d'état de livraison (Order Block haussier), l'algorithme va maintenant chercher la liquidité acheteuse (_Buy-side liquidity_) située plus haut. L'objectif est un gros FVG baissier (Premium array) situé au-dessus.
    
      
    
- **Signal d'entrée** : Le marché retrace. L'auteur place un achat au marché (Market order) lorsque le prix entre dans le FVG supérieur (boîte verte sur sa vidéo).
    
      
    
- **Gestion du trade (Drawdown)** : Le marché continue de baisser, formant des mèches dans le FVG inférieur (plus bas que son point d'entrée). Le drawdown atteint -455 $. L'auteur reste patient car les corps des bougies respectent l'inefficience (ils ne clôturent pas en dessous du FVG complet).
    
      
    
- **Résultat** : Le prix se retourne et file vers l'objectif. Dès qu'il effleure la bordure basse de la boîte cible rose (le "low hanging fruit"), il utilise le bouton _Flatten_.
    
      
    
- **Gain** : + 1 190 $.
    
      
    
- **Enseignement** : Accepter le drawdown tant que la structure technique (le bas des FVGs/OB) n'est pas structurellement violée en clôture.
    
      
    

# PARTIE 13 — SYNTHÈSE OPÉRATIONNELLE : PLAYBOOK DE TRADING

**Critères pour NE PAS trader :**

  

- [ ] Il est entre Midi et 13h00 (Heure de New York).
    
      
    
- [ ] Aucune liquidité externe (pool M15) n'a été balayée.
    
      
    
- [ ] Le graphique est pollué d'indicateurs (MACD, RSI, etc.).
    
      
    

**Checklist du Setup Parfait (Achat) :**

  

- [ ] Fuseau horaire = New York (EST/EDT).
    
      
    
- [ ] Heure = Entre 8:30 AM et 11:00 AM.
    
      
    
- [ ] M15 : Des _Equal Lows_ ou un _Old Low_ ont été franchis (Sell Stops pris).
    
      
    
- [ ] M1/M2/M3 : Le prix fait une impulsion haussière forte.
    
      
    
- [ ] Le dernier "Swing High" (plus haut précédent le plus bas absolu) est cassé (MSS).
    
      
    
- [ ] Cette impulsion laisse un FVG ouvert.
    
      
    
- [ ] Placement d'un Buy Limit sur l'ouverture de l'Order Block / bordure du FVG, avec SL sous le plus bas absolu.
    
      
    

# PARTIE 14 — FORMALISATION LOGIQUE ET ARBRE DE DÉCISION

Plaintext

```
SI (Heure NY >= 08:30 ET Heure NY <= 11:00)
    SI (Prix croise et dépasse un ancien Swing M15 = Stop Hunt)
        ALORS Descendre sur M1/M2/M3.
        ATTENDRE (Cassure du dernier Swing opposé = MSS).
        
        SI (Le MSS génère un Fair Value Gap)
            ALORS Évaluer le Ratio Risque/Récompense jusqu'au "Low Hanging Fruit".
            SI (Risque < 3.5% du capital)
                ALORS Placer Ordre Limite sur FVG ou Ouverture de l'Order Block.
                Fixer SL sous le point extrême du Stop Hunt.
                
                SI (Le prix atteint directement l'objectif AVANT de retracer)
                    ALORS Annuler l'ordre (Nix the trade).
                
                SI (Ordre exécuté ET Corps de bougies clôturent au-delà du FVG (Invalide))
                    ALORS Fermer manuellement (Save the stop).
                
                SI (Le prix touche la bordure de l'objectif)
                    ALORS Tout fermer (Flatten).
        SINON 
            Ne rien faire.
SINON 
    Ne pas trader.
```

# PARTIE 15 — ÉLÉMENTS À APPROFONDIR ET ZONES D'INCERTITUDE

1. **La frontière entre MSS et MSB** : Bien que la vidéo sépare la sémantique (Intraday vs Macro), elle ne définit pas mathématiquement ce qui différencie visuellement un _Market Structure Shift_ valide d'un "faux" mouvement intraday si la liquidité supérieure a aussi été balayée.
    
      
    
2. **Le choix de l'entrée (OB vs FVG)** : ICT parle d'entrer sur le prix d'ouverture de l'Order Block, mais dans son exemple live, il entre au marché dans le FVG supérieur. La règle de préséance entre FVG et OB reste à la discrétion du trader en fonction du momentum.
    
      
    
3. **Le Stop Loss en pips** : Le placement du Stop Loss est toujours structurel (sous le creux/sommet). La vidéo ne donne pas de distance en pips / ticks recommandée pour absorber le bruit (slippage).
    
      
    

# PARTIE 16 — POTENTIEL DE QUANTIFICATION ET D'AUTOMATISATION

**Éléments directement codables (Algorithmiques) :**

  

- Filtres horaires stricts (8:30 - 11:00 NY).
    
      
    
- Repérage des Fractals (Swing High/Low) sur M15 pour définir les zones de liquidité.
    
      
    
- Validation algorithmique du FVG (Ex : `High de Bougie[i-2] < Low de Bougie[i]`).
    
      
    
- Détection du MSS (Close ou High actuel > Fractal High précédent).
    
      
    

**Défis d'automatisation (Éléments discrétionnaires) :**

  

- **Hiérarchisation de la liquidité** : L'algorithme aura du mal à "voir" quels _Equal Highs_ sont les plus pertinents à l'œil nu. L'humain sélectionne les pools les plus évidents, un bot risque de réagir au moindre micro-fractal.
    
      
    
- **Gestion des Doubles FVG** : Décider de prendre le premier FVG ou le second dépend de la dynamique du prix, ce qui est difficile à scripter sans risque de _drawdown_ excessif.
    
      
    
- **Fermeture manuelle "Save the stop"** : Évaluer si "le corps des bougies s'attarde trop" dans la zone d'invalidation est hautement subjectif.
    
      
    

# PARTIE 17 — GLOSSAIRE TECHNIQUE COMPLET

- **Algorithmic Price Delivery (IPDA)** : Théorie selon laquelle le prix n'est pas dicté par l'offre et la demande des traders, mais livré par un algorithme central cherchant la liquidité.
    
      
    
- **Change in the State of Delivery** : La véritable définition d'un _Order Block_ selon ICT ; le moment exact où l'algorithme passe de la vente (offrir des prix plus bas) à l'achat (chercher des prix plus hauts).
    
      
    
- **Equal Highs/Lows** : Sommets/creux situés sur une même ligne horizontale. Aimant majeur pour les _Stop Hunts_.
    
      
    
- **Fair Value Gap (FVG)** : Inefficience visible sur 3 bougies où l'action du prix a été unidirectionnelle sans retracement.
    
      
    
- **Internal Range Liquidity** : Liquidité située dans les micro-swings ou inefficiences d'une jambe de prix, utilisée comme cibles intraday.
    
      
    
- **Market Structure Shift (MSS)** : Cassure d'un niveau clé court terme, indiquant une rotation intraday de la direction de l'algorithme, valide uniquement s'il succède à une prise de liquidité.
    
      
    
- **Stop Hunt** : Manipulation du prix au-delà d'un niveau technique évident pour déclencher les stops avant de retourner le marché.
    

# PARTIE 18 — FICHE SYNTHÉTIQUE FINALE DE LA STRATÉGIE

|**Caractéristique**|**Détail opérationnel**|
|---|---|
|**Nom de la stratégie**|ICT Internal Range Liquidity & MSS|
|**Marchés**|Futures (Nasdaq, S&P500), Forex|
|**Timeframes**|M15 (Liquidité), M3/M2/M1 (Exécution)|
|**Session / Heure**|8:30 AM - 11:00 AM (Heure Locale NY Strict)|
|**Pré-requis absolu**|Le prix DOIT balayer un pool de liquidité (Stop Hunt) avant tout.|
|**Déclencheur (Trigger)**|Cassure du précédent Swing (MSS) + création d'un FVG.|
|**Entrée**|Retour du prix dans le FVG ou sur l'ouverture de l'Order Block.|
|**Stop Loss**|Sous l'extrême du mouvement de manipulation (Stop Hunt).|
|**Take Profit**|"Low hanging fruit" : bordure de l'imbalance opposée ou niveau 50 %.|
|**Risque par trade**|Cible 3 % à 3,5 %. Maximum absolu 4,5 %.|
|**Conditions d'invalidation**|Si le marché atteint le TP avant l'entrée (Annuler). Si les corps des bougies recouvrent et clôturent le FVG dans le mauvais sens (Fermer).|
|**Discipline**|N'avoir aucun indicateur sur le graphique. Tolérer le drawdown si la structure tient. Entraîner son cerveau via le _Study Journal_.|