
###PARTIE 1 — PRÉSENTATION GÉNÉRALE DE LA STRATÉGIE

- **Nom de la stratégie** : _Drawdown Flatlining_ (Aplatissement du Drawdown) / _Dynamic Position Sizing_.
    
      
    
- **Philosophie et logique fondamentale** : La précision du système de trading (_win rate_ ou _accuracy_) n'est pas le facteur déterminant pour être rentable. Une stratégie avec un faible taux de réussite peut être extrêmement profitable si les pertes sont contrôlées. Le danger absolu n'est pas le marché, mais la série de pertes inévitable qui érode le capital et détruit la psychologie du trader.
    
      
    
- **Problématique cherchée à exploiter** : L'incapacité psychologique et mathématique des traders particuliers à survivre à une série de 5 à 10 pertes consécutives (le _drawdown_ profond).
    
      
    
- **Principe fondamental (Edge)** : L'avantage réside dans l'ajustement dynamique (asymétrique) de l'effet de levier. Le trader anticipe mathématiquement l'arrivée des séries de pertes et réduit drastiquement sa taille de position aux moments où la majorité des traders deviennent euphoriques.
    
      
    
- **Type de trading** : S'applique à tous les styles, mais le créateur mentionne expressément que ce modèle excelle pour le Day Trading et le Scalping (où l'on peut chercher des ratios de 3:1 presque tous les jours).
    
      
    
- **Marchés et instruments** : Forex (bien que la logique mathématique s'applique à tout actif).
    
      
    
- **Niveau d'expérience requis** : Avancé (requiert une discipline de fer pour réduire sa taille de position au moment précis où l'on gagne le plus d'argent).
    
      
    

### PARTIE 2 — CONCEPTS ET FONDAMENTAUX THÉORIQUES

Dans cette vidéo, le créateur s'appuie sur la théorie des jeux (_Gaming Theory_), le principe de Kelly et le travail de mathématiciens (Ralph Vince, Ryan Jones), concepts utilisés par les joueurs de poker professionnels.

  

- **Drawdown** : La baisse du capital depuis un sommet (_peak_) jusqu'à un creux (_trough_). Le créateur distingue particulièrement le _Starting Equity Drawdown_, qui est le fait de voir son solde tomber en dessous du capital initial (une situation psychologiquement dévastatrice à éviter).
    
      
    
- **Drawdown Flatlining** : Concept central. Il s'agit de structurer la taille des positions de telle sorte que lors d'une série de pertes, la courbe de capital stagne (forme un plateau horizontal) plutôt que de s'effondrer.
    
      
    
- **Leverage Unit (Unité de levier)** : Une fraction du risque maximal autorisé. Plutôt que de risquer 2% à chaque trade, le risque est divisé en "paliers" (ex: 50 cents par pip, 1$par pip, 1,50$ par pip).
    
      
    
- **Win Set Cycle** : Un cycle de cinq trades gagnants consécutifs. Le créateur considère statistiquement qu'après 5 gains d'affilée, la probabilité de subir une série de pertes augmente drastiquement.
    
      
    
- **Soft Start (Démarrage doux)** : Le fait de ne jamais commencer une session ou un compte avec son risque maximal (ex: 2%), mais avec la plus petite unité de levier possible, pour "tester les eaux" de l'incertitude du marché.
    
      
    

### PARTIE 3 — ENVIRONNEMENT DE TRADING ET OUTILS

- **Outils utilisés** : Un simple tableur (type Excel) utilisé pour suivre la courbe d'équité (Equity Curve) et calculer dynamiquement la taille du prochain trade.
    
      
    
- **Le "Pire Indicateur" (The Equity Curve)** : Le créateur insiste sur le fait que regarder sa propre courbe de capital en direct est l'indicateur le plus destructeur psychologiquement. Les baisses poussent à l'overtrading, et les hausses poussent à l'excès de confiance. La gestion de la taille de lot doit être mécanique (via le tableur) pour se déconnecter de cette émotion.
    
      
    

### PARTIE 4 — ANALYSE TOP-DOWN ET PROCESSUS D'ANALYSE TECHNIQUE

_Non abordé dans cette vidéo. Le créateur présuppose que le trader dispose déjà de sa propre méthode d'analyse pour trouver ses entrées._

  

### PARTIE 5 — SESSION DE TRADING ET CONDITIONS TEMPORELLES

_Non abordé spécifiquement dans cette vidéo._ (Le créateur mentionne simplement que le Day Trader peut trouver des opportunités offrant un ratio de 3:1 de façon journalière ou a minima 2 fois par semaine).

  

### PARTIE 6 — CONDITIONS DE FORMATION DU SETUP

_Non abordé. L'entrée en position n'est pas le sujet de ce contenu._

  

### PARTIE 7 — STRATÉGIE D'ENTRÉE ET DÉCLENCHEURS

_Non abordé. Le focus est sur ce qui se passe APRÈS l'entrée et la clôture du trade._

  

### PARTIE 8 — STOP LOSS, TAKE PROFIT ET GESTION DE POSITION

Bien que l'analyse graphique ne soit pas montrée, le créateur définit des structures mathématiques strictes de Take Profit (TP) et Stop Loss (SL) :

  

- **Ratio Risk/Reward (R:R) idéal** : **3:1**. Le trader doit viser des mouvements qui rapportent 3 fois le risque initial.
    
      
    
- **Exemples de distances (Forex)** :
    
      
    - Day Trading : Stop de 20 pips, Objectif de 60 pips.
        
          
        
    - Scalping : Stop de 10 pips, Objectif de 30 pips.
        
          
        
- **Invalidation mathématique** : Le créateur démontre que l'utilisation d'un R:R inversé (ex: prendre 20 pips de gain mais laisser courir les pertes jusqu'à 40 pips) détruit inévitablement un compte, même avec un taux de réussite raisonnable.
    
      
    

### PARTIE 9 — MONEY MANAGEMENT ET GESTION DU RISQUE

**C'est le cœur de la stratégie. Voici les règles exactes de dimensionnement (Position Sizing) :**

  

1. **Risque de base** : L'appétit du risque standard est de **1% à 2% maximum** par trade (Exceptionnellement, le créateur a poussé à 3%, et jusqu'à 5-7% uniquement sur des comptes "kamikazes" pour des tests extrêmes de croissance accélérée, ce qui est déconseillé).
    
      
    
2. **Le système "Soft Start" (Option 1 - Le plus sécuritaire)** :
    
      
    - Au démarrage, on utilise la **plus petite unité de levier** (ex: 25k ou 50 cents par pip).
        
          
        
    - On ne peut augmenter ce levier au palier supérieur (ex: 50k ou 1$ par pip) QUE SI deux conditions sont réunies : 1) Le trade précédent était gagnant, ET 2) L'équité actuelle est supérieure à l'équité de départ (ex: > 5000$).
        
          
        
3. **La gestion de la Perte** :
    
      
    - À l'instant où une **seule perte** survient, le levier est IMMÉDIATEMENT réduit à **la plus petite unité de levier possible** (ex: retour à 25k ou 50 cents par pip).
        
          
        
    - Le levier restera bloqué à ce minimum pour tous les trades suivants, tant qu'un trade gagnant n'aura pas été validé.
        
          
        
4. **Le coupe-circuit du "Win Set Cycle"** :
    
      
    - La règle la plus anti-intuitive : après **5 trades gagnants consécutifs**, le trader a l'obligation de **réduire son levier à l'unité minimale** pour le 6ème trade.
        
          
        
    - _Justification_ : Après 5 victoires, le compte est sur un sommet (Equity High). C'est mathématiquement et statistiquement là que la série de pertes va frapper. En réduisant drastiquement le lot, la première perte de la série n'érodera presque rien des gains accumulés.
        
          
        
5. **Aplatissement du Drawdown** : En combinant la règle de la perte et la règle des 5 victoires, la courbe de capital monte en escalier lors des séries de gains (car le levier augmente d'un palier à chaque victoire jusqu'à la 5ème), mais reste parfaitement plate (flatline) lors des séries de 5 à 10 pertes (car le risque monétaire engagé est revenu à une fraction infime).
    
      
    

### PARTIE 10 — PSYCHOLOGIE ET DISCIPLINE DU TRADER

- **Acceptation de l'incertitude et de la perte** : Aucun trader ne peut contrôler le prix une fois l'ordre placé. Il est vital de vivre et d'accepter une série de 5 à 10 pertes consécutives en compte démo pour forger son mental.
    
      
    
- **Le syndrome du "Je me refais" (Revenge Trading)** : Le créateur interdit formellement la mentalité de la Martingale (doubler après une perte). Le dialogue interne correct face à une perte doit être un simple "Suivant" (_Next_), sans émotion.
    
      
    
- **Gestion de l'euphorie** : La pire erreur se produit lorsque le trader gagne. Quand la courbe monte, le trader a envie de capturer son écran pour le poster sur Twitter/Facebook et de "pousser son avantage" (toujours miser 2% ou plus). C'est précisément à ce moment d'euphorie qu'il faut enclencher le frein d'urgence (règle des 5 gains).
    
      
    
- **S'inspirer des joueurs de poker pro** : Ils ne gagnent pas grâce à leurs cartes, mais parce qu'ils savent exactement comment gérer la taille du pot (savoir quand miser fort, et quand réduire la mise à rien).
    
      
    

### PARTIE 11 — ROUTINE ET PLAN DE TRADING QUOTIDIEN

La routine se concentre ici sur l'action post-trade :

  

1. **Exécution** : Le trade est clôturé (TP ou SL touché).
    
      
    
2. **Journalisation immédiate** : Saisie du résultat (Gain ou Perte) dans le tableur d'Equity.
    
      
    
3. **Checklist de calcul du lot pour le prochain trade** :
    
      
    - _Le trade était-il perdant ?_ -> Oui = Le prochain lot est réglé au minimum syndical (Lowest leverage unit).
        
          
        
    - _Le trade était-il gagnant, mais fait-il suite à 4 autres gains ? (5 gains consécutifs)_ -> Oui = Le prochain lot est réglé au minimum syndical.
        
          
        
    - _Le trade était-il gagnant, et le solde est-il supérieur au dépôt initial ?_ -> Oui = Augmenter le lot d'un cran (sans dépasser 2%).
        
          
        

### PARTIE 12 — EXEMPLES DE TRADES ET ÉTUDES DE CAS

Le créateur illustre sa méthode via 5 études de cas sur un échantillon aléatoire de 20 trades (Capital initial = 5000$). Ces simulations prouvent mathématiquement l'avantage du système :

  

- **Cas A (Le trader novice / Le joueur) :** Utilise un ratio Risk/Reward inversé (Risque 40 pips pour en gagner 20) avec 2% de risque fixe. Résultat : Le compte subit un drawdown destructeur et passe bien en dessous des 5000$ initiaux.
    
      
    
- **Cas B (Le trader classique) :** Utilise un R:R de 1:1, risque de 2% fixe à chaque trade. Résultat : La courbe monte, puis chute drastiquement sous les 5000$ lors de la série de pertes.
    
      
    
- **Cas C (Drawdown Flatlining classique) :** R:R de 1:1. À chaque perte, le trader descend son levier à 1$/pip. À chaque gain, il remonte. Résultat : Malgré la même série de pertes que le Cas B, le compte ne passe jamais en dessous des 5000$ initiaux. Le drawdown est une ligne plate.
    
      
    
- **Cas D (La méthode ICT optimisée) :** Modèle avec R:R de 3:1 et "Soft Start" progressif.
    
      
    - Trade 1 : Gain (Lot: 0.50$/pip).
        
          
        
    - Trade 2 : Gain (Lot monté à 1.00$/pip).
        
          
        
    - Trade 3 : Gain (Lot monté à 1.50$/pip).
        
          
        
    - Trade 4 : Gain (Lot monté à 2.00$/pip).
        
          
        
    - Trade 5 : Gain (Lot monté à 2.50$/pip).
        
          
        
    - _Règle des 5 gains atteinte._
        
          
        
    - Trade 6 : Perte (Mais le lot avait été drastiquement baissé à 0.50$/pip !).
        
          
        
    - Trade 7 : Perte (Lot maintenu au minimum à 0.50$/pip).
        
          
        
    - Résultat : Une courbe d'équité "magnifique", avec une forte croissance exponentielle suivie de plateaux indolores lors des drawdowns.
        
          
        

### PARTIE 13 — SYNTHÈSE OPÉRATIONNELLE : PLAYBOOK DE TRADING

**Checklist de dimensionnement (À afficher près de l'écran) :**

  

- [ ] Mon ratio Risk/Reward sur ce setup est-il d'au moins 3:1 ? (Si non : on ne trade pas, ou on vise 1:1 avec les règles ajustées).
    
      
    
- [ ] Ai-je subi une perte au trade précédent ? -> _Lot au minimum_.
    
      
    
- [ ] Suis-je sur une série de 5 victoires d'affilée ? -> _Lot au minimum_.
    
      
    
- [ ] Mon capital actuel est-il inférieur à mon capital de départ ? -> _Lot au minimum_.
    
      
    
- [ ] Si aucune de ces conditions de restriction n'est remplie -> _Augmenter le risque d'un palier, jusqu'à un maximum absolu de 2%_.
    
      
    

### PARTIE 14 — FORMALISATION LOGIQUE ET ARBRE DE DÉCISION

**Algorithme de Money Management (Sizing) :**

  

`SI [Trade_N-1 == PERTE]``---> ALORS [Lot_Trade_N = Unité_Minimale]`

  

`SINON SI [Série_Gains_Consécutifs == 5]``---> ALORS [Lot_Trade_N = Unité_Minimale] ET [Série_Gains_Consécutifs = 0]`

  

`SINON SI [Solde_Actuel < Solde_Initial]``---> ALORS [Lot_Trade_N = Unité_Minimale]`

  

`SINON [Trade_N-1 == GAIN] ET [Série_Gains_Consécutifs < 5] ET [Solde_Actuel > Solde_Initial]``---> ALORS [Lot_Trade_N = Lot_Trade_N-1 + 1_Palier_Unitaire]``---> CONDITION LIMITE : [Lot_Trade_N ne doit pas dépasser 2% du Solde_Actuel]`

  

### PARTIE 15 — ÉLÉMENTS À APPROFONDIR ET ZONES D'INCERTITUDE

- **Le système d'entrée** : Absolument rien n'est dit sur la manière d'analyser le marché, d'obtenir le biais ou de déclencher un trade à haute probabilité. Le créateur renvoie explicitement à ses autres "Mentorships" et au "Core Content" pour la partie analyse technique.
    
      
    
- **Les Paliers ("Leverage units")** : Le créateur ne donne pas de formule stricte pour diviser les paliers entre l'unité minimale et le seuil de 2%. Il mentionne que cela dépend du "confort et de l'appétit au risque" de chacun (ex: progresser de 0.50$en 0.50$, ou de 25k en 25k de volume). Il appartient au trader de structurer ses propres incréments.
    
      
    

### PARTIE 16 — POTENTIEL DE QUANTIFICATION ET D'AUTOMATISATION

Ce système de gestion de lot est **immédiatement, parfaitement et intégralement automatisable**.

  

- **Avantages algorithmiques** : Il s'agit d'un pur algorithme de gestion de position asymétrique ("Anti-Martingale modifiée"). Il est indépendant de la stratégie d'entrée.
    
      
    
- **Application dans un EA / Bot** : N'importe quel Expert Advisor peut intégrer cette logique via des variables globales pistant le résultat du `OrderSelect` précédent (calcul de la série de gains, lecture du solde de départ vs solde actuel, et ajustement dynamique du `LotSize` via un `Switch/Case` ou des conditions `If/Else` correspondant à l'arbre de décision de la Partie 14).
    
      
    
- **Limites** : Si le système d'entrée sous-jacent à l'algorithme a un win-rate catastrophique et ne fait jamais de séries de gains, le compte restera perpétuellement bloqué sur l'unité de lot minimale, rendant la croissance impossible (bien que le compte soit mathématiquement protégé de la ruine).
    
      
    

### PARTIE 17 — GLOSSAIRE TECHNIQUE COMPLET

- **Drawdown** : Perte de capital subie par un compte depuis son sommet le plus haut.
    
      
    
- **Equity Curve** : Courbe graphique représentant l'évolution du solde du trader. Selon ICT, c'est l'indicateur le plus dangereux psychologiquement.
    
      
    
- **Drawdown Flatlining** : Action mathématique consistant à lisser (aplatir) les baisses de la courbe d'équité en réduisant drastiquement l'effet de levier en prévision d'une série de pertes.
    
      
    
- **Leverage Unit (Unité de levier)** : Fraction du risque maximal, utilisée pour augmenter ou diminuer progressivement l'exposition du capital.
    
      
    
- **Risk to Reward (R:R)** : Ratio entre la perte potentielle (Stop Loss) et le gain potentiel (Take Profit). Le modèle optimal présenté est de 1 pour 3 (1:3 ou 3:1 selon la notation).
    
      
    
- **Soft Start** : Démarrage d'une session de trading avec une fraction minime de son risque habituel, en guise de test des conditions de marché.
    
      
    
- **Win Set Cycle** : Le seuil psychologique et statistique de 5 trades gagnants consécutifs, après lequel un retour à l'unité de levier minimale est obligatoire.
    
      
    

### PARTIE 18 — FICHE SYNTHÉTIQUE FINALE DE LA STRATÉGIE

- **Nom** : ICT Drawdown Flatlining (Dynamic Money Management).
    
      
    
- **Marchés** : Universel (Utilisé par ICT sur le Forex).
    
      
    
- **Timeframes et Sessions** : Non pertinents (Logique applicable après exécution).
    
      
    
- **Setup principal & Déclencheur** : Non abordés (Requiert une stratégie externe).
    
      
    
- **Stop Loss / Take Profit** : Strictement basés sur un objectif de ratio R:R de 3:1 (ex: Stop 10, Objectif 30 pips).
    
      
    
- **Risque maximal par trade** : 2% (absolu).
    
      
    
- **Risque minimal (Unité de base)** : Fraction du risque maximal définie par le trader (ex: 0,1% ou 0,2%).
    
      
    
- **Règles de réduction du risque** :
    
      
    1. Retourner au risque minimal immédiat après chaque perte.
        
          
        
    2. Retourner au risque minimal immédiat après 5 trades gagnants consécutifs.
        
          
        
    3. Maintenir le risque au minimum tant que le capital est inférieur au solde de départ.
        
          
        
- **Principales règles psychologiques** : Ne jamais doubler pour se refaire. Anticiper le drawdown au moment précis où l'on se sent invincible (après une série de victoires).
    
      
    
- **Principaux outils** : Tableur de gestion d'équité. Désactivation absolue de l'affichage de la courbe de compte en temps réel pour préserver le mental.