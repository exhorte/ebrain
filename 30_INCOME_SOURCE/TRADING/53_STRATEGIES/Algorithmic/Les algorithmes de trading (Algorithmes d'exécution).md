---
auteur_chaine: Xavier Delmas / Zonebourse
url: http://www.youtube.com/watch?v=JbyD0gCQQ90
date_analyse: 2026-11-22
type: analyse-video-trading
marches:
  - actions
  - options
  - futures
  - forex
instruments:
  - actions
  - petites capitalisations
  - actifs liquides
  - actifs illiquides
horizon:
  - intraday
  - court terme
style:
  - execution algorithmique
  - trading institutionnel
  - trading quantitatif
timeframes:
  - 5 minutes
  - 1 heure
  - journalier
sessions:
  - ouverture
  - intraday
  - fixing de cloture
niveau_de_detail_de_la_video: moyen
exploitabilite: 2/5 - Excellent cadre conceptuel d'exécution institutionnelle, mais aucune stratégie directionnelle complète ni paramétrage opérationnel autonome.
statut: a-tester
tags:
  - trading
  - strategie
  - video-youtube
  - trading/execution
  - trading/algorithmes
  - trading/microstructure
---

# Les algorithmes de trading (Algorithmes d'exécution)

## 1. Résumé exécutif
Cette vidéo pédagogique de **Xavier Delmas** (chaîne **Zonebourse**) ne présente pas une stratégie directionnelle génératrice de signaux d'achat ou de vente, mais une taxonomie structurée des **[[Algorithmes d'exécution]]** utilisés par les traders institutionnels, gérants de fonds et desks bancaires [Explicite]. L'idée centrale est que l'exécution d'ordres de taille importante (**centaines de milliers à plusieurs dizaines de millions d'euros**) provoque un **[[Impact de marché]]** et du **[[Slippage]]** capables de transformer une stratégie gagnante en stratégie perdante, en particulier en **[[Trading quantitatif]]** à fort turnover [Explicite]. L'auteur détaille huit familles d'algorithmes d'exécution (**[[VWAP]]**, **[[TWAP]]**, **[[POV]]**, **[[Target Close]]**, **[[Steps]]**, **[[Momentum]] / [[Value]]**, **[[Hunt]]** et **[[Implementation Shortfall]]**), ainsi que le routage vers les **[[Dark Pools]]**, en illustrant l'arbitrage permanent entre **prix obtenu** et **vitesse / probabilité d'exécution** [Explicite]. Le système présenté relève d'une culture de **[[Microstructure de marché]]** et d'optimisation d'exécution de niveau institutionnel plutôt que d'une méthode clé en main directement réplicable telle quelle par un particulier [Déduit : l'auteur souligne que les ordres particuliers n'ont pas d'impact dans 99,9 % des cas et que les modèles propriétaires appartiennent aux grandes banques].

> [!info] Ce qu'il faut retenir
> - **La grande majorité des robots visibles dans un [[Carnet d'ordres]] sont des [[Algorithmes d'exécution]]** mandatés par un gérant ou un broker, et non des programmes conçus pour traquer les stops des particuliers [Explicite].
> - **Tout passage d'ordre impose un arbitrage fondamental** entre la maîtrise du prix ([[Ordre à cours limité]], risque d'exécution partielle) et la certitude / rapidité d'exécution ([[Ordre au marché]], risque de [[Slippage]]) [Explicite].
> - **Le [[Slippage]] est le coût caché déterminant** (écart entre le prix au moment de la décision et le prix moyen d'exécution) : un achat trop agressif crée un **[[Impact de marché]] temporaire** puis un **impact permanent** après assèchement des vendeurs [Explicite].
> - **Les algorithmes se répartissent entre approches basées sur le volume/temps** (**[[VWAP]]**, **[[TWAP]]**, **[[POV]]**, **[[Target Close]]**) et **approches intégrant le prix, la direction ou la discrétion** (**[[Steps]]**, **[[Momentum]] / [[Value]]**, **[[Hunt]]**, **[[Implementation Shortfall]]**) [Explicite].
> - **Le trio le plus utilisé par les professionnels**, par ordre d'importance, est : **1. [[Implementation Shortfall]]**, **2. [[VWAP]]**, **3. [[POV]] (Participate)** [Explicite].

---

## 2. Fiche d'identité de la stratégie

| Caractéristique | Détail extrait de la vidéo | Source |
| :--- | :--- | :--- |
| **Nom de la stratégie** | Algorithmes d'exécution institutionnels (8 modèles : VWAP, TWAP, POV/Participate, Target Close, Steps, Momentum/Value, Hunt, Implementation Shortfall) | [Explicite] |
| **Marchés et instruments** | Principalement **actions** (grandes et **[[Small Caps]]** / petites capitalisations, actifs liquides et illiquides) ; visuellement mentionnés sur la page Credit Suisse AES : **equities, options, futures, foreign exchange** | [Explicite] |
| **Style de trading** | **[[Exécution algorithmique]]** (complément opérationnel à la gestion de fonds, au trading actif et au **[[Trading quantitatif]]**) | [Explicite] |
| **Horizon** | **Intraday** (1 heure, 2 heures, 1 journée) à **court terme** (**plusieurs jours**, ex. 4 jours sur petites capitalisations) | [Explicite] |
| **Timeframes utilisés** | Découpage par tranches horaires (ex. **5 minutes** : 8h, 8h05, 8h10 pour le VWAP ; **1 heure** pour le TWAP) et volume moyen **journalier** | [Explicite] |
| **Sessions ciblées** | **Ouverture de marché**, **séance continue intraday** et **[[Fixing de clôture]]** (sans précision de place boursière ou de fuseau horaire) | [Flou : aucune bourse ni fuseau horaire précis ne sont spécifiés] |
| **Type d'approche** | **[[Microstructure de marché]]** et **[[Flux d'ordres]]** (volumes historiques, volumes temps réel, carnet d'ordres, prix et confidentialité) | [Explicite] |
| **Niveau d'expérience requis** | Conçu pour les **professionnels** (gérants de fonds, brokers, desks bancaires), mais jugé **important à comprendre pour les particuliers** passionnés des marchés | [Explicite] |
| **Capital ou compte mentionné** | Ordres professionnels de **centaines de milliers d'euros**, **quelques millions d'euros** (ex. **5 millions d'euros**) à **plusieurs dizaines de millions d'euros** sur une seule valeur ; comptes particuliers de petite taille sans impact dans **99,9 %** des cas | [Explicite] |

---

## 3. Philosophie et logique de l'edge
- **Hypothèse de marché et nature de l'edge** : L'edge présenté n'est pas un edge de prédiction directionnelle, mais un **edge de réduction des coûts de transaction** [Déduit : aucun signal directionnel n'est évoqué ; toute la démonstration porte sur la minimisation du slippage et de l'impact de marché]. Selon l'auteur, la maîtrise du **[[Slippage]]** peut faire la différence entre une stratégie gagnante et une stratégie perdante, surtout dans les stratégies quantitatives ou actives à fort **turnover** [Explicite].
- **Mécanique de l'[[Impact de marché]]** : Lorsqu'un intervenant achète trop agressivement (« arracher le carnet d'ordres » en tapant tous les ordres vendeurs), le prix grimpe fortement (**impact de marché temporaire**). À l'arrêt des achats, le prix retombe mais pas jusqu'au niveau initial car une grande partie des vendeurs a été asséchée, laissant un **impact de marché permanent** [Explicite].
- **Dilemme prix contre exécution** : Tout ordre confronte l'opérateur à un arbitrage entre le **prix souhaité** et la **rapidité / probabilité d'exécution**. Un **[[Ordre à cours limité]]** maîtrise le prix mais expose à une non-exécution ou une exécution partielle ; un **[[Ordre au marché]]** (« ordre à tout prix ») garantit l'exécution mais sans maîtrise du prix [Explicite].
- **Asymétrie d'information dans le carnet** : Sur des valeurs peu liquides, laisser un gros ordre visible dans le carnet révèle l'intention de l'acteur et peut être interprété par d'autres traders comme un support, ce qui nuit à la qualité d'exécution [Explicite].
- **Démystification des robots de marché** : L'auteur cherche à casser le mythe selon lequel les algorithmes passent leur temps à traquer les stops des particuliers pour leur faire perdre de l'argent. Bien qu'il reconnaisse l'existence d'algorithmes surveillant le carnet pour en tirer profit (ex. **[[Trading Haute Fréquence]]**), il affirme que la grande majorité des ordres algorithmiques sur les marchés relèvent de la simple exécution d'ordres institutionnels [Explicite].
- **Ce que l'auteur recommande d'éviter** :
  - **Acheter ou vendre trop agressivement** sur un gros montant sans tenir compte de la **[[Liquidité]]**, au risque d'arracher le carnet d'ordres et de subir un fort **[[Slippage]]** [Explicite].
  - **Être trop prudent** avec un gros ordre limite passif posé au bid, ce qui empêche le titre de baisser et conduit à une exécution très partielle [Explicite].
  - **Afficher de gros ordres limites dans un carnet illiquide** loin du cours actuel (information offerte aux autres participants) [Explicite].
  - **Envoyer un gros ordre brut directement au [[Fixing de clôture]]** sans préparation préalable pour limiter l'impact sur le cours de clôture [Explicite].

---

## 4. Analyse du contexte de marché (top-down)
L'analyse top-down directionnelle (macroéconomie, tendances multi-timeframes, biais acheteur/vendeur) est **Non abordé dans la vidéo** [Explicite]. En revanche, un **diagnostic préalable du contexte d'exécution** ressort de la présentation avant de choisir un algorithme [Déduit : structuré à partir des critères « À utiliser quand » affichés sur les diapositives et commentés à l'oral] :

1. **Évaluation de la taille de l'ordre par rapport à la [[Liquidité]]** : Comparer le nombre de titres à traiter au volume moyen journalier du titre (ex. **200 000 titres** face à **1 million de titres** quotidiens) et identifier s'il s'agit d'un actif liquide ou d'une petite capitalisation peu liquide [Explicite].
2. **Évaluation du régime d'urgence et de volatilité événementielle** : Distinguer un **marché calme** (exécution aisée) d'une situation de contrainte forte, telle que la sortie urgente d'une position suite à une **mauvaise nouvelle** [Explicite].
3. **Prévisibilité du profil de volume** : Vérifier si le **volume est stable et prévisible** (courbe historique fiable) ou **difficilement prévisible** [Explicite].
4. **Priorité stratégique de l'opérateur** : Déterminer l'objectif dominant entre : être exécuté **entièrement**, être exécuté **rapidement proche du prix actuel**, **améliorer le prix d'exécution**, viser le **cours de clôture**, **rester invisible** dans le carnet, ou **minimiser le slippage global** [Explicite].
5. **Observation de la dynamique directionnelle** (pour Momentum / Value uniquement) : Déterminer si l'on souhaite exploiter une **tendance** en cours ou un **retour à la moyenne** [Explicite].

---

## 5. Processus d'analyse technique, étape par étape
Le processus d'analyse technique classique (lecture de chandeliers, figures chartistes, niveaux techniques) est **Non abordé dans la vidéo** [Explicite]. La procédure opérationnelle couverte par la vidéo correspond au **processus de sélection et de paramétrage d'un algorithme d'exécution** une fois la décision d'achat ou de vente prise [Déduit : formalisation séquentielle de la logique d'arbitrage exposée par l'auteur] :

1. **Quantifier le poids de l'ordre sur le marché**
   - **Action précise** : Calculer le ratio entre la quantité à exécuter et le volume moyen journalier du titre [Explicite].
   - **Élément observé** : Volume moyen journalier (ex. **1 million de titres**) vs taille d'ordre (ex. **200 000 titres**) [Explicite].
   - **Critère de validation** : Si la participation sur une journée est trop élevée (ex. **20 %**), envisager un étalement sur **plusieurs jours** (ex. **4 jours** à **50 000 titres/jour** pour ramener la participation autour de **5 %**) [Explicite].
   - **Timeframe concerné** : Journalier [Explicite].
   - **Erreur à éviter** : Tenter de rentrer ou sortir toute une ligne de petite capitalisation en une seule journée [Explicite].

2. **Qualifier la [[Liquidité]] et le risque de visibilité**
   - **Action précise** : Inspecter la profondeur et l'activité du **[[Carnet d'ordres]]** [Déduit : l'auteur évoque des carnets « assez figés avec pas beaucoup de liquidités dedans »].
   - **Élément observé** : Épaisseur du carnet et vitesse d'évolution des cotations [Explicite].
   - **Critère de validation** : Si le marché est **illiquide** et que l'on souhaite éviter de signaler un support/résistance, privilégier l'algorithme **[[Hunt]]** (ou le routage en **[[Dark Pools]]**) [Explicite].
   - **Timeframe concerné** : Temps réel (carnet d'ordres) [Déduit : surveillance continue du cours par l'algorithme].
   - **Erreur à éviter** : Poser un gros ordre limité loin du prix dans un carnet figé [Explicite].

3. **Arbitrer entre urgence, exécution complète et prix cible**
   - **Action précise** : Choisir la famille d'algorithme selon la contrainte dominante [Explicite].
   - **Élément observé** : Besoin de rapidité, stabilité du volume, objectif de clôture ou sensibilité au prix [Explicite].
   - **Critère de validation** :
     - Volume stable + exécution complète + faible impact -> **[[VWAP]]** [Explicite].
     - Volume difficilement prévisible + actif liquide + exécution complète -> **[[TWAP]]** [Explicite].
     - Besoin d'exécution rapide proche du prix actuel + contrôle de l'impact -> **[[POV]] / Participate** [Explicite].
     - Objectif de cours de clôture (en acceptant le risque d'exécution partielle) -> **[[Target Close]]** [Explicite].
     - Amélioration du prix sans urgence -> **[[Steps]]** ou **[[Momentum]] / [[Value]]** [Explicite].
     - Compromis optimal entre impact de marché et vitesse (slippage minimal) -> **[[Implementation Shortfall]]** [Explicite].
   - **Timeframe concerné** : Intraday (1 heure à 1 journée) ou multi-jours [Explicite].
   - **Erreur à éviter** : Utiliser un **[[Target Close]]** si une exécution complète est absolument impérative [Explicite].

4. **Définir les paramètres d'exécution de l'algorithme**
   - **Action précise** : Configurer la durée, le taux de participation maximal, les zones de prix ou le seuil de déclenchement [Explicite].
   - **Élément observé** : Courbe historique de volume (tranches ex. **5 minutes**), volume temps réel, fourchettes de prix définies (ex. **< 24 €**, **24-25 €**, **> 25 €**, stop **> 26 €**) [Explicite].
   - **Critère de validation** : Paramètres saisis par le gérant ou transmis au broker / desk d'exécution [Explicite].
   - **Timeframe concerné** : Tranches intraday (ex. **5 minutes**, **1 heure**) ou temps réel [Explicite].
   - **Erreur à éviter** : Non précisé dans la vidéo pour le calibrage fin des paramètres [Flou : les niveaux de pourcentages donnés sont des exemples illustratifs, pas des seuils universels].

5. **Déléguer l'exécution et le nettoyage des ordres à la machine**
   - **Action précise** : Laisser l'algorithme envoyer, ajuster ou supprimer les ordres automatiquement selon les conditions de marché [Explicite].
   - **Élément observé** : Flux de volumes réels, proximité du cours cible, carnet d'ordres avant fixing [Explicite].
   - **Critère de validation** : Exécution complète de la quantité cible, atteinte de l'échéance horaire, ou franchissement d'une limite de prix d'arrêt [Explicite].
   - **Timeframe concerné** : Temps réel [Explicite].
   - **Erreur à éviter** : Laisser des ordres ouverts dans un carnet illiquide quand le prix s'éloigne (pour **[[Hunt]]**) [Explicite].

---

## 6. Outils, indicateurs et éléments d'analyse

### 6.1 Plateformes et logiciels
- **Desks d'exécution algorithmique bancaires** : L'auteur cite explicitement les grandes banques disposant d'importants desks d'exécution algorithmique et de modèles propriétaires : **Credit Suisse**, **Morgan Stanley**, **Goldman Sachs** (« Goldman »), **Citi**, **BNP Paribas** (« BNP ») [Explicite].
- **Credit Suisse AES (Advanced Execution Services)** : Page web montrée à l'écran présentant une suite d'algorithmes d'exécution et d'outils d'analyse couvrant **equities, options, futures et foreign exchange**, incluant des **algorithmic trading strategies** et du **Direct Market Access (DMA)** sur les régions Americas, EMEA et Asia [Explicite].
- **[[Dark Pools]]** : Plates-formes alternatives d'exécution mentionnées pour l'optimisation du prix, de la liquidité et de la confidentialité [Explicite].
- **Brokers** : Mentionnés de façon générique comme intermédiaires saisissant ou routant les algorithmes pour le compte des gérants [Explicite].
- **Plateformes graphiques particuliers, scanners, outils de journalisation, logiciels de backtesting** : Non précisé dans la vidéo [Explicite].

### 6.2 Indicateurs et outils graphiques
La vidéo ne présente aucun indicateur d'analyse technique classique ; le tableau ci-dessous recense les **outils algorithmiques d'exécution** et le **[[Carnet d'ordres]]** détaillés :

| Outil | Rôle dans la stratégie | Paramètres exacts | Timeframe | Source |
| :--- | :--- | :--- | :--- | :--- |
| **[[VWAP]]** (Volume Weighted Average Price) | Obtenir un prix moyen proche du prix moyen pondéré par les volumes en suivant la courbe des volumes historiques | Tranches horaires historiques (ex. **8h, 8h05, 8h10** = **5 min**) ; durée **1 heure**, **2 heures**, **1 journée** ou **plusieurs jours** (ex. **4 jours**) ; exemples de participation **20 %** ou **5 %** | Intraday (tranches de 5 min) à multi-jours | [Explicite] |
| **[[TWAP]]** (Time Weighted Average Price) | Obtenir un prix moyen proche du prix moyen pondéré par le temps en lissant l'ordre en quantités égales | Découpage de la journée en tranches régulières (ex. **chaque heure**, plutôt que chaque minute) | Intraday (tranches horaires) | [Explicite] |
| **[[POV]] / Participate** (Percentage of Volume) | Maintenir un niveau de participation constant sur le volume actuel (temps réel) pour exécuter vite sans trop d'impact | Pourcentage maximal du volume actuel (exemple cité : **10 %**) | Temps réel / intraday (inférieur à la journée) | [Explicite] |
| **[[Target Close]]** | Se rapprocher du cours de clôture tout en limitant l'impact sur le **[[Fixing de clôture]]** | Démarrage « un peu avant le fixing » et ajustement dynamique selon les ordres présents ; pas de paramètre chiffré | Pré-clôture et fixing de clôture | [Flou : le délai exact avant le fixing n'est pas précisé] |
| **[[Steps]]** | Participer plus activement dans des zones de prix favorables et ralentir/stopper si le prix se dégrade | Paliers d'exemple (réf. **25 €**) : **< 24 €** = **30 %** vol. ; **24-25 €** = **20 %** vol. ; **> 25 €** = **5 %** vol. ; **> 26 €** = **0 %** (arrêt) | Intraday / temps réel | [Explicite] |
| **[[Momentum]] / [[Value]]** | Accélérer l'exécution selon le sens du marché : dans la tendance (Momentum) ou à contre-courant / retour à la moyenne (Value) | Aucun seuil directionnel ou taux de participation chiffré | Intraday / temps réel | [Flou : la méthode de mesure du « sens du marché » n'est pas définie] |
| **[[Hunt]]** | Dissimuler les ordres dans les marchés illiquides en n'envoyant des ordres limites que lorsque le prix approche la cible | Exemple : cours **25 €**, cible **24 €**, envoi d'ordres à partir de **24,10 €**, suppression dès que le prix s'éloigne | Temps réel (carnet d'ordres) | [Explicite] |
| **[[Implementation Shortfall]] (IS)** | Trouver le compromis optimal entre impact de marché et vitesse d'exécution pour minimiser le slippage | Modèles propriétaires (« algos maison ») combinant volume et prix ; paramètres internes non divulgués | Temps réel / intraday | [Flou : l'auteur indique ne pas pouvoir détailler ces modèles propriétaires] |
| **[[Carnet d'ordres]]** | Visualiser les ordres au bid/ask, la liquidité disponible et la présence d'algorithmes | Non précisé dans la vidéo | Temps réel | [Explicite] |

### 6.3 Éléments d'analyse
- **[[Slippage]]** : Défini par l'auteur comme la différence entre le prix au moment où la décision d'achat (ou de vente) est prise et le prix moyen réellement obtenu à la fin de l'exécution [Explicite].
- **[[Impact de marché]] temporaire vs permanent** : Sur le schéma présenté, l'impact temporaire correspond à l'écart maximal entre le prix initial et le pic provoqué par une série d'achats agressifs ; l'impact permanent correspond à l'écart résiduel qui subsiste après le repli partiel du cours une fois les achats terminés [Explicite].
- **Fourchette du carnet d'ordres ([[Spread]])** : Mentionnée comme coût de base pour un particulier, largement dépassé par l'impact de marché pour un institutionnel [Explicite].
- **Courbe intraday des volumes historiques** : Profil typique en U évoqué par l'auteur — volumes plus forts à l'ouverture, accalmie en milieu de séance, puis réaugmentation jusqu'à la clôture [Explicite].
- **Volume temps réel (actuel)** : Flux de titres échangés en direct, servant de base dynamique au calcul de cadence de l'algorithme **[[POV]]** [Explicite].
- **[[Fixing de clôture]]** : Enchère de clôture utilisée comme référence cible par l'algorithme **[[Target Close]]** [Explicite].
- **[[Ordres Iceberg]]** : Cités uniquement par opposition pour préciser que **[[Hunt]]** ne repose pas sur le principe des ordres iceberg (qui masquent une partie de la taille dans le carnet), mais sur l'absence totale d'ordre en carnet tant que le prix est éloigné [Explicite].
- **[[Dark Pools]]** : Bassins de liquidité opaques entre lesquels certains algorithmes optimisent le routage pour le prix, la liquidité et la confidentialité [Explicite].

---

## 7. Sources et données employées
- **Historiques de volumes intraday par titre** : Utilisés par l'algorithme **[[VWAP]]** pour répartir les tranches d'exécution selon la courbe historique par intervalle horaire (ex. tranches de 5 minutes) [Explicite].
- **Données de flux de volumes en temps réel** : Utilisées par **[[POV]] / Participate** (et combinées au prix dans **[[Implementation Shortfall]]** et **[[Steps]]**) pour adapter la vitesse d'exécution en direct [Explicite].
- **État du [[Carnet d'ordres]] en temps réel** : Utilisé pour évaluer la liquidité disponible, déclencher ou supprimer les ordres sur **[[Hunt]]**, et ajuster les quantités au fixing sur **[[Target Close]]** [Explicite].
- **Actualités d'entreprise (« mauvaise nouvelle »)** : Mentionnées de façon générique comme événement pouvant forcer un gérant à liquider rapidement une position, compliquant l'exécution [Explicite].
- **Ressource complémentaire citée par l'auteur** : Autre vidéo de Xavier Delmas / Zonebourse sur le **[[Trading Haute Fréquence]]** et les robots de marché (`https://youtu.be/B48AGAobtGQ`) [Explicite].
- **Calendrier économique, rapports COT, banques centrales, bilans, screeners, sites d'actualités externes** : Non précisé dans la vidéo (lien générique vers `zonebourse.com` présent uniquement en description promotionnelle) [Explicite].

---

## 8. Règles d'entrée
Les règles d'entrée directionnelles (pourquoi acheter ou vendre un actif à un instant donné) sont **Non abordé dans la vidéo** [Explicite]. En revanche, la vidéo définit les **règles de déclenchement et d'exécution d'un ordre** une fois la décision directionnelle prise :

- **Conditions préalables (contexte requis)** :
  - Disposer d'une décision d'achat ou de vente préalable émanant d'un gérant ou d'une stratégie (discrétionnaire ou quantitative) [Explicite].
  - Avoir évalué le poids de l'ordre par rapport au volume du titre et la liquidité du carnet [Explicite].
- **Conditions de déclenchement (signal exact d'exécution)** :
  - **[[VWAP]]** : Envoi automatique par tranches alignées sur la courbe historique de volume sur la période choisie (**1h, 2h, journée, ou plusieurs jours**) [Explicite].
  - **[[TWAP]]** : Envoi automatique d'un nombre identique de titres à chaque intervalle de temps (ex. **chaque heure**) [Explicite].
  - **[[POV]]** : Exécution continue tant que la part achetée/vendue reste inférieure ou égale au plafond défini (ex. **10 %** du volume actuel) [Explicite].
  - **[[Target Close]]** : Démarrage automatique un peu avant le **[[Fixing de clôture]]**, puis ajustement de la quantité envoyée au fixing en fonction des autres ordres présents [Explicite].
  - **[[Steps]]** : Modulation automatique de la participation selon la zone de prix atteinte, avec arrêt total au-delà du prix limite supérieur (ex. **> 26 €**) [Explicite].
  - **[[Momentum]] / [[Value]]** : Accélération des achats quand le marché monte (**Momentum**) ou quand le marché baisse (**Value**) [Explicite].
  - **[[Hunt]]** : Déclenchement de l'envoi d'ordres limites uniquement lorsque le cours approche le prix cible (ex. arrivée à **24,10 €** pour une cible à **24 €**) [Explicite].
- **Types d'ordres et exécution** :
  - **[[Ordre à cours limité]]** : Maîtrise du prix, incertitude d'exécution (utilisé notamment par **[[Hunt]]** au moment du déclenchement) [Explicite].
  - **[[Ordre au marché]]** (« à tout prix ») : Certitude d'exécution, prix inconnu [Explicite].
  - **Ordres algorithmiques** : Saisis par le gérant lui-même ou transmis au broker / desk bancaire qui exécute via la machine [Explicite].

- **Checklist de mise en exécution d'un ordre institutionnel** [Déduit : synthétisée à partir des critères exposés par l'auteur] :
  - [ ] Taille de l'ordre comparée au volume moyen journalier du titre.
  - [ ] Liquidité du carnet vérifiée (actif liquide vs petite capitalisation illiquide).
  - [ ] Arbitrage tranché entre rapidité d'exécution, exécution intégrale et qualité de prix.
  - [ ] Algorithme adapté sélectionné (IS, VWAP, TWAP, POV, Target Close, Steps, Momentum/Value ou Hunt).
  - [ ] Plafond de participation au volume (ex. **5 %**, **10 %**, **20 %**) et/ou bornes de prix configurés.
  - [ ] Horizon d'exécution fixé (fenêtre intraday ou fractionnement multi-jours).

- **Cas où l'auteur recommande de NE PAS entrer / NE PAS afficher d'ordre** :
  - **Ne pas envoyer d'ordre au marché massif** d'un bloc sur un titre incapable d'absorber la taille sans fort slippage [Explicite].
  - **Ne pas placer de gros ordre limité passif au bid** loin ou sur le prix si le risque de blocage du cours et d'exécution partielle compromet la construction de position [Explicite].
  - **Ne pas laisser d'ordres limites visibles en carnet** sur une valeur illiquide lorsque le cours est éloigné du prix cible (règle de **[[Hunt]]**) [Explicite].
  - **Ne plus acheter au-dessus du plafond de prix** configuré dans **[[Steps]]** (ex. au-dessus de **26 €**) [Explicite].

> [!example] Exemples concrets de paramétrage d'exécution tels que décrits
> - **Setup [[Steps]] (achat autour d'un cours de référence de 25 €)** [Explicite] :
>   - Cours **< 24 €** : participation jusqu'à **30 %** du volume (exécution complète possible en **1 heure** si le prix y reste).
>   - Cours entre **24 € et 25 €** : participation ramenée à **20 %** du volume.
>   - Cours **> 25 €** (jusqu'à **26 €**) : participation réduite à **5 %** du volume pour laisser au cours l'opportunité de rebaisser sous **24 €**.
>   - Cours **> 26 €** : **arrêt total** des achats (**0 %**).
> - **Setup [[Hunt]] (achat discret sur titre illiquide)** [Explicite] :
>   - L'action cote **25 €** ; le cours cible d'achat est **24 €**.
>   - Aucun ordre n'est affiché dans le carnet à **24 €** (pour éviter de créer un signal de support visible).
>   - L'algorithme surveille le cours et commence à envoyer des ordres limites uniquement si le titre baisse à **24,10 €** ; si le cours repart à la hausse et s'éloigne, tous les ordres sont immédiatement supprimés.

---

## 9. Gestion du trade
Les règles classiques de gestion d'une position directionnelle (**stop loss**, **take profit**, **ratio R/R**, **break-even**, **trailing stop**, **prises de profits partielles**) sont **Non abordé dans la vidéo** [Explicite]. La vidéo aborde uniquement la **gestion de l'exécution d'un ordre en cours** :

- **Limitation de prix (équivalent de plafond d'invalidation d'exécution)** : Dans **[[Steps]]**, l'algorithme stoppe totalement les achats si le cours dépasse un seuil maximal défini (ex. **26 €**) [Explicite].
- **Modulation dynamique de la cadence** : Dans **[[POV]]**, l'algorithme accélère automatiquement si les volumes gonflent et ralentit si les volumes diminuent afin de respecter le pourcentage cible (ex. **10 %**) [Explicite]. Dans **[[Steps]]**, la cadence est réduite à **5 %** au-dessus du prix de référence afin de laisser une chance au prix de corriger [Explicite].
- **Suppression dynamique des ordres** : Dans **[[Hunt]]**, tous les ordres placés en carnet sont supprimés dès que le cours s'éloigne de la zone de prix cible afin de ne laisser aucune information au marché [Explicite].
- **Ajustement de quantité au fixing** : Dans **[[Target Close]]**, l'algorithme ajuste la taille envoyée lors du fixing de clôture en fonction des autres ordres détectés, avec un **risque explicite d'exécution partielle** [Explicite].
- **Fractionnement multi-jours à l'entrée et à la sortie** : Sur les petites capitalisations, un gérant met **plusieurs jours** pour construire sa ligne et **plusieurs jours** également pour en sortir afin de limiter l'impact sur le prix [Explicite].

---

## 10. Money management et gestion du risque
Les paramètres classiques de **[[Money Management]]** de portefeuille (risque % par trade, calcul de taille de position selon le stop, perte journalière/hebdomadaire maximale, nombre maximal de trades, drawdown toléré, gestion des séries de gains/pertes, levier) sont **Non abordé dans la vidéo** [Explicite]. Seule la **gestion du risque d'exécution (risque d'impact de marché et de non-exécution)** est quantifiée :

| Paramètre de risque d'exécution | Valeur citée | Usage / signification | Source |
| :--- | :--- | :--- | :--- |
| **Seuil d'impact de marché** | Dès **quelques centaines de milliers d'euros** (et de **quelques millions** à **plusieurs dizaines de millions d'euros**) | Montants à partir desquels un ordre peut faire décaler une valeur et générer un slippage important | [Explicite] |
| **Participation quotidienne VWAP (agressive vs prudente)** | **20 %** (sur 1 jour) vs **5 %** (étalé sur 4 jours) | Fractionnement d'un ordre de **200 000 titres** face à un volume moyen d'**1 million de titres** | [Explicite] |
| **Participation POV standard** | **10 %** du volume temps réel | Limite de participation permettant une exécution rapide tout en contenant l'impact | [Explicite] |
| **Paliers de participation Steps** | **30 %** / **20 %** / **5 %** / **0 %** | Modulation du risque d'impact selon l'attractivité du prix (< 24 €, 24-25 €, 25-26 €, > 26 €) | [Explicite] |
| **Taux d'exécution partielle illustré (ordre limité trop passif)** | **5 %** exécuté (**10 000** sur **200 000** titres) | Risque d'opportunité / sous-exécution d'un gros ordre limite posé au bid | [Déduit : calcul 10 000 / 200 000 à partir des chiffres explicites] |

---

## 11. Sessions et timing
- **Profil horaire de liquidité intraday** : L'auteur décrit une courbe classique de volumes plus élevés à **l'ouverture**, plus calmes en **milieu de journée**, puis en hausse jusqu'à la **clôture** [Explicite].
- **Tranches horaires citées** : Exemples de tranches de **5 minutes** (**8h**, **8h05**, **8h10**) pour le **[[VWAP]]**, et tranches d'**1 heure** pour le **[[TWAP]]** [Explicite]. **Attention** : aucun fuseau horaire ni place boursière n'est précisé, rendant la conversion en UTC impossible sans supposition [Flou : 8h correspond vraisemblablement à Londres ou une pré-ouverture/ouverture européenne, mais rien n'est indiqué].
- **Créneau de clôture** : Le **[[Target Close]]** démarre « un peu avant le **[[Fixing de clôture]]** » pour lisser l'impact avant l'enchère finale [Flou : durée exacte avant le fixing non chiffrée].
- **Durée typique d'exécution d'un ordre** :
  - **Rapide** : de l'ordre d'**1 heure** (exemple **[[Steps]]** si le prix reste sous 24 €, ou **[[POV]]** pour ne pas étaler sur toute la journée) [Explicite].
  - **Intraday** : **1 heure**, **2 heures**, ou **toute la journée** (typique du **[[VWAP]]** et du **[[TWAP]]**) [Explicite].
  - **Multi-jours** : **plusieurs jours** (exemple **4 jours** sur un gros ordre ou sur des **[[Small Caps]]**, à l'achat comme à la vente) [Explicite].
- **Événements à fort impact** : Une **mauvaise nouvelle** obligeant à liquider une position rend l'exécution beaucoup plus difficile et accroît fortement le risque d'impact de marché [Explicite].
- **Jours de la semaine privilégiés / à éviter et fréquence de trading** : Non précisé dans la vidéo [Explicite].

---

## 12. Plan de trading complet
Un plan de trading quotidien structuré (routines pré/pendant/post-session, objectifs financiers, journalisation) est **Non abordé dans la vidéo** [Explicite]. Le workflow d'exécution ci-dessous est reconstruit strictement à partir des éléments fournis pour servir de base exploitable [Déduit : structuration en trois phases des décisions d'exécution mentionnées] :

### Phase 1 : Avant l'exécution (préparation)
- [ ] Vérifier le volume moyen journalier du titre et le comparer à la taille de l'ordre à passer [Explicite].
- [ ] Évaluer la liquidité du carnet d'ordres (marché liquide vs illiquide / petite capitalisation) [Explicite].
- [ ] Identifier le régime de marché (calme vs urgence suite à une mauvaise nouvelle) [Explicite].
- [ ] Sélectionner l'algorithme adapté à la priorité (coût minimal = **[[Implementation Shortfall]]**, suivi volume = **[[VWAP]]**, volume imprévisible = **[[TWAP]]**, rapidité maîtrisée = **[[POV]]**, clôture = **[[Target Close]]**, prix = **[[Steps]]**, direction = **[[Momentum]] / [[Value]]**, discrétion = **[[Hunt]]**) [Explicite].
- [ ] Fixer les paramètres : horizon (intraday ou multi-jours), pourcentage maximal de volume, bornes de prix ou prix limite d'arrêt [Explicite].

### Phase 2 : Pendant l'exécution
- [ ] Transmettre l'ordre paramétré au broker ou le saisir dans le moteur d'exécution algorithmique [Explicite].
- [ ] Laisser la machine gérer l'envoi des tranches, la modulation de cadence et la suppression d'ordres (sans surveillance manuelle permanente sur **[[Hunt]]**) [Explicite].
- [ ] Respecter le plafond d'arrêt de prix si le marché s'éloigne au-delà du seuil acceptable (ex. **> 26 €** sur **[[Steps]]**) [Explicite].

### Phase 3 : Après l'exécution (revue et métriques)
- [ ] Comparer le **prix moyen d'exécution** au **prix de décision initial** pour mesurer le **[[Slippage]]** [Déduit : découle directement de la définition du slippage donnée par l'auteur].
- [ ] Vérifier le **taux d'exécution** (quantité exécutée vs quantité voulue, notamment sur **[[Target Close]]** ou ordres limites) [Déduit : découle des risques d'exécution partielle soulignés].
- [ ] Journalisation détaillée, métriques statistiques post-session et revue périodique : **Non précisé dans la vidéo** [Explicite].

---

## 13. Psychologie et discipline
Les thèmes classiques de **[[Psychologie du trading]]** (FOMO, revenge trading, overtrading, routines mentales, confiance en soi) sont **Non abordé dans la vidéo** [Explicite]. L'auteur aborde néanmoins trois dimensions psychologiques et comportementales liées à l'exécution :

- **Biais de persécution face aux robots (« stop hunting »)** : De nombreux particuliers se plaignent que leurs stops ont été touchés par des algorithmes censés les traquer pour leur faire perdre de l'argent. L'auteur invite à adopter une lecture rationnelle du **[[Carnet d'ordres]]** : la grande majorité des mouvements mécaniques provient simplement d'algorithmes d'exécution institutionnels suivant des règles basiques de volume ou de temps [Explicite].
- **Équilibre comportemental entre agressivité et prudence excessive** : Acheter ou vendre avec précipitation (notamment sous stress après une mauvaise nouvelle) détruit la performance via le **[[Slippage]]**, tandis qu'une prudence excessive (poser un ordre limite trop passif) empêche de bâtir la position voulue [Explicite].
- **Réduction de la charge mentale par l'automatisation** : L'usage d'un algorithme comme **[[Hunt]]** permet de ne pas avoir à surveiller l'écran toute la journée tout en restant discipliné sur le prix cible [Explicite].

---

## 14. Exemples de trades présentés
La vidéo ne présente aucun trade réel historique avec graphique de prix ; elle s'appuie exclusivement sur des **exemples chiffrés pédagogiques et hypothétiques** illustrant l'exécution d'ordres sur une action générique autour de **25 €** [Explicite] :

| # | Instrument | Contexte | Signal / Algorithme | Entrée / Exécution | Stop / Plafond | Objectif | Résultat illustré | Enseignement clé |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Action générique [Explicite] | Gérant voulant monter une grosse position (plusieurs M€) sans gérer la liquidité | Achat agressif au marché (« arracher le carnet ») | Prix de décision : **25 €** | Non précisé | Exécution immédiate | Prix moyen d'achat : **26 €** (**1 €** / **+4 %** de slippage [Déduit]) ; impact temporaire puis impact permanent | Une exécution trop agressive assèche les vendeurs et génère un **[[Slippage]]** coûteux [Explicite] |
| 2 | Action générique [Explicite] | Gérant trop prudent voulant acheter **200 000 titres** (**5 M€**) | Ordre à cours limité posé au bid | Cours limite : **25 €** | Non précisé | Acheter **200 000 titres** à **25 €** | Seulement **10 000 titres** exécutés (**5 %** [Déduit]) à **25 €** ; **0 €** de slippage | Un gros ordre passif bloque la baisse et entraîne une exécution partielle insatisfaisante [Explicite] |
| 3 | Action générique [Explicite] | Ordre d'achat de **200 000 titres** sur une valeur à volume moyen d'**1 M de titres/jour** | **[[VWAP]]** (option 1 jour vs option 4 jours) | Suivi de la courbe historique de volume | Non précisé | Limiter l'impact et exécuter **100 %** | Option 1 jour : **20 %** du volume ; Option 4 jours (**50 000 titres/j**) : **5 %** du volume | L'étalement multi-jours réduit fortement la part de marché et l'impact, surtout sur petites capitalisations [Explicite] |
| 4 | Action générique [Explicite] | Opérateur satisfait du cours actuel, pressé mais voulant contenir l'impact | **[[POV]] / Participate** | Exécution continue limitée à **10 %** du volume actuel | Non précisé | Exécution rapide proche du cours actuel | Cadence accélérée si les volumes gonflent, ralentie s'ils baissent | Compromis efficace entre rapidité et discrétion d'impact sans étaler sur toute la journée [Explicite] |
| 5 | Action générique [Explicite] | Achat autour de **25 €** sans urgence d'exécution | **[[Steps]]** | **< 24 €** : **30 %** vol. ; **24-25 €** : **20 %** vol. ; **> 25 €** : **5 %** vol. | Arrêt total **> 26 €** | Améliorer le prix moyen d'exécution | Exécution totale possible en **1 heure** si cours **< 24 €** ; ralentissement fort au-dessus de **25 €** | Permet d'acheter agressivement sur repli et de lever le pied quand le prix devient cher [Explicite] |
| 6 | Petite valeur illiquide [Explicite] | Carnet d'ordres figé et peu liquide, cours actuel à **25 €** | **[[Hunt]]** | Envoi d'ordres limites uniquement dès que le cours baisse à **24,10 €** | Suppression des ordres dès que le cours s'éloigne | Acheter vers la cible de **24 €** sans être visible | Aucune trace laissée dans le carnet avant l'approche de la cible | Évite de dévoiler un gros bid interprétable comme un support par les autres traders [Explicite] |

---

## 15. Performances et preuves annoncées
Aucune performance de trading (win rate, R/R moyen, rendement, nombre de trades réels, période de test ou relevé de compte) n'est revendiquée ni montrée dans la vidéo (**Non abordé dans la vidéo**) [Explicite].

- Les seules affirmations chiffrées à portée statistique sont :
  - **99,9 %** des cas où un ordre passé par un particulier s'exécute sans impact de marché [Flou : ordre de grandeur empirique avancé à l'oral sans source statistique].
  - Classement des **3 algorithmes les plus utilisés** par les professionnels (**1. Implementation Shortfall**, **2. VWAP**, **3. POV**) [Flou : affirmation issue de l'expérience de l'auteur sans étude de marché ou pourcentage d'utilisation cité].

> [!warning] Absence de preuves empiriques et de mesures TCA
> La vidéo est strictement pédagogique et ne fournit **aucune donnée empirique**, aucun graphique de marché réel, aucun backtest, ni aucune analyse de coûts de transaction (**Transaction Cost Analysis / TCA**) comparant réellement le slippage moyen obtenu entre **[[VWAP]]**, **[[TWAP]]**, **[[POV]]** et **[[Implementation Shortfall]]** sur un échantillon mesuré. Toutes les affirmations d'efficacité relative reposent sur la crédibilité professionnelle de l'auteur (ancien trader et manager en banques d'investissement et banques privées).

---

## 16. Récapitulatif des paramètres clés

| Paramètre | Valeur | Contexte | Source |
| :--- | :--- | :--- | :--- |
| Taux d'ordres particuliers sans impact de marché | **99,9 %** | Ordres retail de petite taille | [Flou : ordre de grandeur non sourcé] |
| Seuil de taille causant un impact de marché | **Centaines de milliers d'euros** | Taille minimale citée pouvant faire décaler une valeur | [Explicite] |
| Taille typique d'ordres institutionnels | **Quelques millions** à **plusieurs dizaines de millions d'euros** | Ordres de gérants professionnels sur une seule valeur | [Explicite] |
| Exemple de slippage agressif | **25 €** -> **26 €** (**+1 €** / **+4 %**) | Différence entre prix de décision et prix moyen d'achat | [Explicite] / [Déduit : +4 %] |
| Exemple d'ordre limité passif (taille cible) | **200 000 titres** à **25 €** (**5 millions d'euros**) | Demande d'achat posée au bid | [Explicite] |
| Exemple d'exécution partielle (ordre limité passif) | **10 000 titres** à **25 €** (**5 %** de l'ordre) | Exécution obtenue sans slippage mais quantité insuffisante | [Explicite] / [Déduit : 5 %] |
| Tranches horaires historiques VWAP | **8h, 8h05, 8h10** (pas de **5 minutes**) | Exemple de découpage de la courbe de volume historique | [Explicite] / [Flou : fuseau horaire absent] |
| Durées d'exécution VWAP | **1 heure**, **2 heures**, **1 journée**, **plusieurs jours** | Fenêtre adaptée au volume de l'ordre | [Explicite] |
| Exemple VWAP 1 jour | **200 000 titres** / **1 million** vol. moyen = **20 %** | Participation estimée sur une journée entière | [Explicite] |
| Exemple VWAP multi-jours | **4 jours** x **50 000 titres/jour** = **5 %** | Réduction de la participation sur le volume quotidien | [Explicite] |
| Intervalle de découpage TWAP | **1 heure** (plutôt que chaque minute) | Exemple de tranche temporelle à quantité égale | [Explicite] |
| Participation POV / Participate | **10 %** du volume actuel | Exemple de plafond dynamique sur volume temps réel | [Explicite] |
| Paliers de prix Steps (réf. **25 €**) | **< 24 €** (**30 %**), **24-25 €** (**20 %**), **> 25 €** (**5 %**), **> 26 €** (**0 %**) | Modulation de participation par zone de prix | [Explicite] |
| Durée d'exécution rapide Steps | **1 heure** | Temps potentiel d'exécution totale si le cours reste **< 24 €** | [Explicite] |
| Seuil de déclenchement Hunt | Cours **25 €**, cible **24 €**, déclenchement **24,10 €** | Envoi d'ordres limites uniquement à proximité de la cible | [Explicite] |
| Classement d'usage institutionnel (Top 3) | **1. Implementation Shortfall**, **2. VWAP**, **3. POV** | Algorithmes les plus utilisés par les professionnels | [Explicite] |

---

## 17. Évaluation critique

### Forces de la méthode (du contenu présenté)
- **Clarté taxonomique remarquable** : Distinction nette entre algorithmes axés sur la neutralité d'impact (VWAP, TWAP, POV, Target Close) et algorithmes opportunistes ou furtifs (Steps, Momentum/Value, Hunt, Implementation Shortfall).
- **Exemples chiffrés intuitifs** : L'usage d'un fil conducteur unique autour d'une action à **25 €** et d'un ordre de **200 000 titres** rend immédiatement compréhensibles le slippage, l'exécution partielle et la participation au volume.
- **Déconstruction utile des mythes retail** : Remet en perspective le fonctionnement réel du carnet d'ordres sans tomber dans le complotisme sur la « chasse aux stops ».

### Faiblesses, risques et conditions de marché défavorables
- **Aucune génération d'alpha** : Un algorithme d'exécution ne transforme pas une mauvaise idée directionnelle en trade gagnant ; il limite seulement l'érosion de performance.
- **Risque d'empreinte détectable (gaming / predatory trading)** : La vidéo ne traite pas le risque que des algorithmes prédateurs (HFT) détectent des schémas trop réguliers (comme un **[[TWAP]]** à intervalles fixes ou un **[[VWAP]]** prévisible) pour faire du front-running.
- **Risque d'évolution défavorable du prix (timing risk)** : En ralentissant l'exécution (**[[VWAP]]** sur 4 jours, **[[Steps]]** à 5 % au-dessus de 25 €), l'opérateur s'expose à ce que le titre s'envole loin de son prix de décision (coût d'opportunité non quantifié).
- **Accessibilité limitée pour un particulier** : Les algorithmes propriétaires d'**[[Implementation Shortfall]]** des grandes banques d'investissement ne sont pas accessibles à un investisseur particulier standard (bien que certains brokers comme Interactive Brokers proposent des équivalents génériques, point non abordé ici).

### Zones floues, règles subjectives ou discrétionnaires
- **Boîte noire d'[[Implementation Shortfall]]** : Présenté comme le n°1 institutionnel, mais aucun principe mathématique (ex. compromis variance/impact de type Almgren-Chriss) n'est expliqué.
- **Absence de définition quantitative des régimes** : Qu'est-ce qu'un actif « liquide » vs « illiquide », un volume « stable » vs « difficilement prévisible », ou un marché « haussier/baissier » pour **[[Momentum]] / [[Value]]** ?
- **Paramètres de timing imprécis** : Fuseau horaire absent pour les tranches de **8h / 8h05**, et délai « un peu avant le fixing » non chiffré pour **[[Target Close]]**.

### Incohérences ou contradictions internes
- **Classification du [[TWAP]]** : Après avoir présenté VWAP, TWAP, POV et Target Close, l'auteur affirme à l'oral avoir parlé de « quatre algorithmes d'exécution qui sont purement basés sur les volumes ». Or, par définition explicite sur la diapositive précédente, le **[[TWAP]]** est pondéré par le **temps** et s'utilise précisément lorsque le **volume est difficilement prévisible** [Explicite].
- **Anomalie visuelle mineure** : Lorsque l'auteur renvoie vers sa vidéo précédente sur le trading haute fréquence (dont il indique que le titre contient le mot « robot »), l'incrustation visuelle affichée à l'écran pointe vers une miniature intitulée « LES ALGORITHMES DE TRADING » (titre identique à la vidéo actuelle) plutôt qu'une miniature mentionnant les robots [Explicite].

### Biais possibles
- **Biais de perspective institutionnelle actions** : Le raisonnement est presque entièrement centré sur les carnets d'ordres d'actions européennes/internationales (fixing de clôture, petites capitalisations), alors que la capture Credit Suisse mentionne aussi options, futures et forex, dont la microstructure (marché de gré à gré pour le forex, absence de fixing centralisé identique) diffère sensiblement.
- **Absence de statistiques vérifiées** : Affirmations d'expérience (« 99,9 % », classement du top 3) sans référence à des études académiques ou rapports de marché.

### Éléments marketing ou promotionnels
- **Contenu éditorial sobre** : Aucun appel commercial agressif, aucun broker affilié et aucune promesse de gain dans le corps de la vidéo.
- **Promotion de l'écosystème Zonebourse** : Habillage visuel de la chaîne, renvoi vers une autre vidéo Zonebourse sur le HFT, et lien tracké (`utm_content=all++youtube+en_savoir_plus+formation`) vers le site `zonebourse.com` dans la description [Explicite].

---

## 18. Informations manquantes et questions ouvertes

> [!question] Questions à clarifier pour passer à la pratique
> 1. **Accessibilité retail** : Quels courtiers accessibles aux particuliers proposent des algorithmes natifs comparables (**VWAP**, **TWAP**, **Adaptive / Implementation Shortfall**, **Accumulate/Distribute**) et à partir de quelle taille d'ordre ou sur quels marchés (ex. petites capitalisations, crypto-actifs peu liquides) deviennent-ils pertinents ?
> 2. **Seuils objectifs de liquidité** : À partir de quel pourcentage du volume moyen journalier (ADV) un ordre particulier ou semi-professionnel commence-t-il réellement à subir un **[[Impact de marché]]** significatif (1 % ADV ? 2 % ? 5 %) ?
> 3. **Randomisation anti-détection** : Comment randomiser la taille et l'espacement temporel des tranches **[[TWAP]]** ou **[[VWAP]]** pour éviter d'être détecté par les algorithmes de **[[Trading Haute Fréquence]]** ?
> 4. **Bornes de prix sur les algos de volume** : Doit-on systématiquement associer un prix limite plafond/plancher à un **[[VWAP]]**, un **[[TWAP]]** ou un **[[POV]]** pour éviter d'acheter au plus haut en cas de nouvelle soudaine ?
> 5. **Définition exacte de [[Momentum]] et [[Value]]** : Sur quelle unité de temps et quel indicateur de variation (rendement intraday, écart au VWAP, déséquilibre du carnet) l'algorithme mesure-t-il que « le marché monte » ou « le marché baisse » ?
> 6. **Gestion des frais et du spread** : Comment l'envoi fractionné de nombreux petits ordres (slicing) interagit-il avec les commissions minimales par ordre, les frais maker/taker et la sélection adverse (être exécuté uniquement quand le marché part contre soi) ?
> 7. **Mesure de la qualité d'exécution** : Comment mettre en place un tableau de bord TCA simple (comparaison du prix moyen d'exécution vs prix d'arrivée et vs VWAP de la période) ?

---

## 19. Pistes d'amélioration et d'optimisation

> [!tip] Comment rendre ce cadre exploitable pour un trader actif ou quantitatif
> Même avec un capital inférieur aux seuils institutionnels, la logique d'exécution s'applique directement dès que l'on opère sur des **[[Small Caps]]**, des **options peu liquides** ou des **altcoins / marchés à carnet fin**, ainsi que pour concevoir des hypothèses réalistes de **[[Slippage]]** en backtest.

- **Objectiver chaque règle de sélection** :
  - Définir des seuils chiffrés de liquidité : ex. si `Taille_Ordre / ADV_20j < 0,5 %`, exécution standard ; si entre `0,5 % et 5 %`, **[[POV]]** ou **[[VWAP]]** intraday ; si `> 5 %`, fractionnement multi-jours.
  - Associer systématiquement un **filtre de spread** (suspendre l'exécution agressive si le spread dépasse $k \times \text{spread médian}$) et un **prix limite dur** (hard cap).
  - Définir mathématiquement les règles **[[Momentum]]** et **[[Value]]** (ex. variation du prix sur les 15 dernières minutes ou distance par rapport au **[[VWAP]]** intraday).
- **Compléments à intégrer** :
  - Ajout d'une couche **passive vs agressive** (poster en limite au bid/ask pour capturer le spread vs traverser le spread en cas de retard sur le calendrier cible).
  - Ajout d'un **filtre de volatilité / news** : basculer d'un algorithme patient (**[[Steps]]**, **[[VWAP]]**) vers un contrôle strict ou une pause lors d'annonces majeures.
- **Protocole de backtest et de simulation d'exécution (TCA)** :
  - **Hypothèses à tester** : Comparer sur données historiques tick-by-tick ou 1 minute (avec carnet L1/L2 si disponible) les coûts d'exécution de : (A) ordre au marché unique, (B) ordre limite passif, (C) **[[TWAP]]**, (D) **[[VWAP]]**, (E) **[[POV]]** à 5 % et 10 %, et (F) **[[Steps]]**.
  - **Métriques à mesurer** : **Implementation Shortfall moyen (en bps)** par rapport au prix d'arrivée, écart par rapport au **[[VWAP]]** de session, **taux de complétion (%)**, **coût d'opportunité** des ordres non exécutés, impact sur le **Profit Factor** et l'**Expectancy** nette d'une stratégie quantitative existante.
  - **Échantillon à couvrir** : Au moins 200 exécutions simulées réparties entre titres très liquides (large caps), titres peu liquides (small caps), séances calmes et séances à fort choc de volatilité (publications de résultats / mauvaises nouvelles).

---

## 20. Version systématisable
Les règles ci-dessous formalisent l'arbre de décision d'exécution en pseudo-code logique, en signalant les paramètres restant à définir objectivement :

### Filtres préalables et sélection d'algorithme
```text
VARIABLES D'ENTRÉE :
  Q = Quantité totale à acheter/vendre
  ADV = Volume moyen journalier du titre
  P_ref = Prix au moment de la décision (Arrival Price)
  P_cible = Prix cible souhaité [Subjectif — à définir]
  P_max = Prix maximal acceptable (pour un achat) [Subjectif — à définir]

ARBRE DE SÉLECTION (IF / AND) :
1. IF (Q / ADV) est négligeable (ordre retail standard sans impact) :
     -> Exécution directe (Ordre au marché ou Ordre limité simple).

2. IF Marché = ILLIQUIDE [Subjectif — seuil ADV/profondeur carnet à définir]
   AND Priorité = Confidentialité (éviter de signaler un niveau) :
     -> Sélectionner ALGO = HUNT
     -> NE PAS placer d'ordre en carnet tant que |Prix_actuel - P_cible| > Seuil_proximité [Subjectif — ex. 0,10 €]
     -> IF |Prix_actuel - P_cible| <= Seuil_proximité : envoyer Ordre_Limité à P_cible
     -> IF |Prix_actuel - P_cible| > Seuil_proximité : ANNULER tous les ordres ouverts.

3. IF Priorité = Cours de clôture (et exécution partielle acceptée) :
     -> Sélectionner ALGO = TARGET_CLOSE
     -> Démarrer l'exécution T_pre avant le fixing [Subjectif — à définir]
     -> Ajuster la quantité au fixing selon le carnet d'ordres présent.

4. IF Priorité = Slippage minimal global (compromis impact / vitesse) :
     -> Sélectionner ALGO = IMPLEMENTATION_SHORTFALL (modèle propriétaire combinant volume et prix [Boîte noire]).

5. IF Priorité = Exécution rapide proche de P_ref AND Contrôle d'impact :
     -> Sélectionner ALGO = POV (Participate)
     -> Exécuter tant que Volume_exécuté_fenêtre <= X % * Volume_marché_temps_réel (ex. X = 10 %).

6. IF Priorité = Exécution complète AND Impact minimal :
     -> IF Volume historique = STABLE [Subjectif — à définir] :
          -> Sélectionner ALGO = VWAP
          -> Si (Q / ADV) > Seuil_participation_jour [Subjectif — ex. 10-20 %] :
               Fractionner sur N jours (ex. N = 4 jours pour viser ~5 % ADV/jour)
          -> Répartir les tranches selon la courbe historique de volume (ex. tranches de 5 min).
     -> ELSE (Volume imprévisible AND Actif liquide) :
          -> Sélectionner ALGO = TWAP
          -> Diviser Q en K tranches égales réparties uniformément sur la durée (ex. 1 tranche / heure).

7. IF Priorité = Amélioration du prix AND Rapidité non importante :
     -> Option A (par paliers de prix) : Sélectionner ALGO = STEPS
          -> IF Prix < Zone_1 (ex. 24 €) : Participation <= 30 %
          -> IF Zone_1 <= Prix <= Zone_2 (ex. 24-25 €) : Participation <= 20 %
          -> IF Zone_2 < Prix <= P_max (ex. 25-26 €) : Participation <= 5 %
          -> IF Prix > P_max (ex. 26 €) : STOP exécution (0 %).
     -> Option B (par direction) : Sélectionner ALGO = MOMENTUM ou VALUE
          -> MOMENTUM (achat) : Accélérer si Sens_marché = HAUSSIER [Subjectif — à définir]
          -> VALUE (achat) : Accélérer si Sens_marché = BAISSIER [Subjectif — à définir].
```

### Conditions de sortie de l'algorithme et gestion du risque d'exécution
- **Fin normale** : `Quantité_exécutée == Q` OU atteinte de la fin de la fenêtre horaire définie (clôture / échéance) [Explicite].
- **Arrêt de protection prix** : `Prix_actuel > P_max` (pour un achat, explicite sur **[[Steps]]** ; recommandé en garde-fou sur tous les algorithmes) [Explicite pour Steps / Déduit pour les autres].
- **Gestion du risque directionnel** : Stop loss, take profit et taille de position globale **Non précisé dans la vidéo** (à coupler avec une stratégie directionnelle externe) [Explicite].

---

## 21. Glossaire et concepts à approfondir

- **[[Algorithmes d'exécution]]** : Programmes chargés d'exécuter un ordre d'achat ou de vente déjà décidé par un humain ou un système, en optimisant le prix, la vitesse, l'impact de marché ou la confidentialité [Explicite].
- **[[Slippage]]** : Écart entre le prix observé au moment de la décision de trading et le prix moyen effectivement obtenu à la fin de l'exécution [Explicite].
- **[[Impact de marché]]** : Décalage du prix d'un actif provoqué par la taille d'un ordre ; il se décompose en **impact temporaire** (pic lié à l'absorption immédiate du carnet) et **impact permanent** (nouveau niveau d'équilibre après assèchement d'une partie de la contrepartie) [Explicite].
- **[[VWAP]] (Volume Weighted Average Price)** : Prix moyen pondéré par les volumes ; en exécution, algorithme répartissant un ordre selon la courbe des volumes historiques intraday [Explicite].
- **[[TWAP]] (Time Weighted Average Price)** : Prix moyen pondéré par le temps ; algorithme exécutant des quantités égales à intervalles temporels réguliers [Explicite].
- **[[POV]] (Percentage of Volume / Participate)** : Algorithme exécutant un pourcentage fixe du volume échangé en temps réel sur le marché [Explicite].
- **[[Target Close]]** : Algorithme visant à obtenir un prix proche du cours de clôture en préparant et ajustant sa participation au **[[Fixing de clôture]]** [Explicite].
- **[[Steps]]** : Algorithme modulant son taux de participation par paliers de prix prédéfinis, avec possibilité d'arrêt au-delà d'une limite [Explicite].
- **[[Momentum]] / [[Value]] (exécution)** : Algorithmes accélérant la cadence d'exécution respectivement dans le sens du mouvement de marché (tendance) ou à contre-sens (retour à la moyenne) [Explicite].
- **[[Hunt]]** : Algorithme furtif destiné aux marchés illiquides qui n'affiche des ordres limites dans le carnet que lorsque le cours s'approche du prix cible, puis les supprime si le prix s'éloigne [Explicite].
- **[[Implementation Shortfall]] (IS)** : Algorithme d'optimisation (souvent propriétaire aux banques) combinant prix et volume pour trouver le meilleur compromis entre vitesse d'exécution et impact de marché, afin de minimiser le slippage [Explicite].
- **[[Dark Pools]]** : Marchés ou carnets d'ordres non publics permettant d'exécuter de gros blocs de titres en préservant la confidentialité et en limitant l'impact de marché [Explicite].
- **[[Ordres Iceberg]]** : Ordres limites dont seule une petite fraction de la quantité totale est visible dans le carnet d'ordres (cités par contraste avec l'algorithme Hunt) [Explicite].
- **[[Direct Market Access]] (DMA)** : Accès direct au carnet d'ordres électronique d'une bourse (visible sur l'offre Credit Suisse AES) [Explicite].

**Concepts à documenter dans le vault Obsidian** :
- [[Microstructure de marché]]
- [[Transaction Cost Analysis]]
- [[Modèle Almgren-Chriss]]
- [[Carnet d'ordres]]
- [[Fixing de clôture]]
- [[Trading Haute Fréquence]]
- [[Dark Pools]]
- [[Sélection adverse]]

---

## 22. Notes liées
- **Notes internes suggérées** :
  - [[Algorithmes d'exécution]]
  - [[Microstructure de marché]]
  - [[Slippage]] et [[Impact de marché]]
  - [[VWAP]] / [[TWAP]] / [[Implementation Shortfall]]
  - [[Carnet d'ordres]] et [[Liquidité]]
  - [[Trading quantitatif]]
  - [[Trading Haute Fréquence]] (vidéo complémentaire citée : `https://youtu.be/B48AGAobtGQ`)
  - [[Ordre à cours limité]] vs [[Ordre au marché]]
- **Tags complémentaires** :
  - `#trading/execution` `#trading/microstructure` `#trading/algorithmes` `#trading/institutionnel` `#trading/carnet-ordres` `#trading/slippage` `#trading/quantitatif` `#source/zonebourse` `#auteur/xavier-delmas`
- **Thèmes associés pour le maillage** :
  - Modélisation réaliste des coûts de transaction dans les backtests.
  - Exécution d'ordres sur actifs à faible liquidité ([[Small Caps]], options, crypto).
  - Psychologie et démystification des acteurs institutionnels dans le [[Carnet d'ordres]].