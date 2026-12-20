**ChatGPT:**

Je te propose un **prompt de pilotage et d’implémentation**, pas simplement un prompt demandant à Claude Code de rédiger un nouveau plan.

L’objectif est que Claude Code travaille directement dans le dépôt existant : qu’il audite le code, conserve les composants réellement utiles, récupère les bonnes idées des projets de référence, supprime les éléments obsolètes et implémente progressivement le système cible.

J’ai également intégré tes nouvelles règles de trading. Deux précisions importantes sont incluses :
- Le plafond de risque de 1 % déclenché après une perte de 200 $ ne doit jamais augmenter un risque déjà inférieur à 1 %.
- Les règles FTMO ou celles d’un broker qui seraient plus strictes que nos règles internes doivent toujours prévaloir. Par exemple, notre limite interne de perte journalière de 5 % ne doit pas permettre de dépasser une limite FTMO contractuelle plus basse.

**Attention :** le fichier `Perfectionner prompt trading.txt` contient une ancienne architecture .NET / SignalR. Le prompt ci-dessous demande à Claude de se baser sur l’état actuel du dépôt et sur son architecture Python-native, et non de réintroduire cette ancienne architecture.

---

# Prompt complet à transmettre à Claude Code

:::writing{variant="document" title="Mission Claude Code — Refonte et développement autonome du Trading Operating System" id="83172"}
# MISSION PRINCIPALE
## Faire évoluer Trading Operating System vers une plateforme de trading algorithmique autonome, fiable et entièrement pilotée par Python

Tu interviens en tant qu'architecte logiciel senior, ingénieur Python, spécialiste des systèmes de trading algorithmique, expert MT5/MQL5, ingénieur quantitatif et spécialiste de la fiabilité des systèmes financiers.

Tu travailles directement dans le dépôt GitHub :

`https://github.com/exhorte/trading-operating-system`

Ton objectif n'est pas de produire une nouvelle proposition d'architecture, un audit supplémentaire ou une simple documentation.

**Ton objectif est de faire évoluer et de rendre opérationnel le projet existant, en implémentant directement les améliorations nécessaires.**

Tu dois comprendre le système actuel, réutiliser au maximum les composants fonctionnels, éliminer les éléments obsolètes et construire une plateforme capable d'analyser le marché, de détecter les configurations de trading, de calculer le risque, de prendre des décisions selon une stratégie déterministe et d'exécuter automatiquement les ordres via MT5.

La priorité est de construire un système simple, robuste, modulaire, testable et autonome, sans multiplier inutilement les technologies, les services, les abstractions ou les agents.

---

# 1. PRINCIPES NON NÉGOCIABLES

Respecte les principes suivants pendant toute l'implémentation.

### 1.1 Python est le langage principal

Toute la logique métier doit être développée en Python :

- Analyse du marché.
- Collecte et traitement des données.
- Détection des structures de marché.
- Calcul des indicateurs et des niveaux.
- Détection des setups.
- Génération des propositions de trading.
- Gestion du risque.
- Calcul du volume.
- Gestion des positions.
- Gestion des comptes.
- Gestion des sessions.
- Gestion des événements économiques.
- Supervision.
- Réconciliation.
- Backtesting.
- Analyse des performances.
- Journalisation.

Le frontend reste développé avec sa technologie actuelle si celle-ci est fonctionnelle.

MQL5 doit être limité à un rôle d'agent d'exécution et de protection locale dans MT5.

Ne déplace pas la logique métier dans le code MQL5.

### 1.2 Architecture simple

Privilégie un monolithe modulaire Python.

Ne crée pas de microservices supplémentaires sans justification technique majeure.

Ne multiplie pas les frameworks.

Ne crée pas plusieurs couches d'abstraction lorsqu'une fonction, un service ou un module existant peut remplir le rôle.

Ne réécris pas un composant simplement parce que tu préfères une autre manière de l'implémenter.

### 1.3 Le système doit être déterministe

La stratégie ne doit pas dépendre d'un LLM pour décider d'acheter ou de vendre.

Les décisions de trading doivent être prises par des règles explicites, reproductibles et testables.

L'intelligence artificielle et le Machine Learning pourront éventuellement être ajoutés comme filtres expérimentaux, mais jamais comme autorité de décision ou de gestion du risque.

### 1.4 Séparation stricte des responsabilités

La stratégie identifie les opportunités.

Le Risk Engine décide si une opportunité est autorisée.

L'Execution Engine transforme une décision autorisée en commande.

L'agent MT5 exécute uniquement les commandes valides.

Le Account Guardian surveille en permanence les comptes et peut bloquer les nouvelles opérations.

Aucun autre composant ne peut contourner le Risk Engine.

### 1.5 Priorité à la réutilisation

Avant de créer un nouveau composant :

1. Cherche si une fonctionnalité équivalente existe déjà.
2. Vérifie si elle fonctionne réellement.
3. Vérifie ses tests.
4. Réutilise-la si elle est suffisamment fiable.
5. Améliore-la si nécessaire.
6. Remplace-la uniquement si elle est structurellement inadaptée.

Ne conserve pas du code uniquement parce qu'il existe déjà.

---

# 2. COMMENCER PAR COMPRENDRE LE DÉPÔT ACTUEL

Avant toute modification, inspecte le dépôt réel.

Lis notamment :

- README.md
- CLAUDE.md, s'il existe.
- context/project/charter.md
- context/project/state.md
- context/project/roadmap.md
- context/README.md
- Les ADR existants.
- Les fichiers de configuration.
- Les tests.
- Les modules Python.
- Le code MQL5.
- Le frontend.
- Les migrations de base de données.

Examine particulièrement :

- domain/strategy/
- domain/risk/
- domain/execution/
- services/strategy.py
- services/
- infrastructure/
- tools/mt5-execution-agent/
- Les composants de supervision.
- Les composants d'autonomie.
- Les composants de réconciliation.

Vérifie également l'état Git :

- Branche actuelle.
- Modifications non commitées.
- Derniers commits.
- Branches existantes.
- Différences entre main et les branches de refactorisation.

Ne suppose pas que les documents décrivent parfaitement le code actuel.

**Le code réellement présent, son comportement et ses tests sont les sources de vérité.**

Établis un état initial concis :

- Composants fonctionnels à conserver.
- Composants incomplets à terminer.
- Composants défectueux à corriger.
- Composants obsolètes à supprimer.
- Fonctionnalités manquantes à construire.

Ne passe pas plusieurs heures à produire un rapport : utilise cet audit pour commencer immédiatement le travail.

---

# 3. OBJECTIF FONCTIONNEL DU SYSTÈME

Le produit final doit être un Trading Operating System autonome.

Il doit pouvoir :

1. Se connecter à MT5.
2. Récupérer les données de marché.
3. Surveiller les instruments autorisés.
4. Identifier les sessions de trading.
5. Analyser le contexte multi-timeframe.
6. Détecter les configurations de la stratégie.
7. Valider les conditions d'entrée.
8. Calculer le Stop Loss et le Take Profit.
9. Calculer le volume selon le risque autorisé.
10. Vérifier toutes les contraintes du compte.
11. Autoriser ou refuser le trade.
12. Envoyer l'ordre à MT5.
13. Surveiller la position.
14. Modifier le Stop Loss et le Take Profit si nécessaire.
15. Effectuer des clôtures partielles.
16. Fermer une position lorsque les conditions l'exigent.
17. Réconcilier les positions réelles avec l'état interne.
18. Enregistrer automatiquement chaque événement.
19. Surveiller les pertes journalières et hebdomadaires.
20. Arrêter automatiquement le trading lorsqu'une limite est atteinte.
21. Redémarrer proprement après une interruption.
22. Expliquer pourquoi une opportunité a été acceptée ou refusée.

L'utilisateur ne doit pas avoir besoin de surveiller constamment le système pour qu'il fonctionne correctement.

L'autonomie ne signifie toutefois jamais l'absence de garde-fous.

---

# 4. INSTRUMENTS ET STYLE DE TRADING

La première version opérationnelle doit se concentrer exclusivement sur :

- XAUUSD
- EURUSD

Ne rajoute pas d'autres instruments dans la stratégie initiale.

Les symboles peuvent avoir des suffixes différents selon le broker. Utilise le Symbol Registry pour gérer correctement les correspondances MT5.

### Style

- Scalping.
- Intraday.
- Positions ouvertes et fermées au cours de la journée.
- Pas de stratégie swing dans cette première version.
- Priorité aux sessions de Londres et de New York.

### Timeframes

Architecture de référence :

| Timeframe | Responsabilité |
|---|---|
| H4 | Contexte général et biais |
| H1 | Direction et structure |
| M15 | Dealing Range et cartographie de liquidité |
| M5 | Détection du setup et confirmation |
| M1 | Précision de l'entrée et gestion fine |

Les signaux doivent être validés sur des bougies clôturées, sauf pour les mécanismes de gestion de position nécessitant une surveillance en temps réel.

### Sessions

Le système doit intégrer :

- London Killzone.
- New York AM Killzone.

Les horaires doivent être configurables et gérés avec le fuseau `America/New_York`, en tenant compte automatiquement des changements d'heure.

Ne code pas des horaires UTC fixes qui deviennent incorrects lors des changements d'heure.

Les horaires définitifs doivent être vérifiés par rapport aux documents de stratégie du projet.

---

# 5. STRATÉGIE : CONSTRUIRE UN MOTEUR ICT / SMC DÉTERMINISTE

Utilise le document de synthèse stratégique présent dans le projet, notamment les notes N1 à N8.

Ne réinvente pas les stratégies décrites dans ces documents.

Respecte leur terminologie et distingue :

- Règles explicitement définies dans les sources.
- Déductions nécessaires à l'implémentation.
- Interprétations proposées.
- Éléments non spécifiés.

Ne transforme pas une interprétation en règle officielle sans la documenter.

## 5.1 Organisation stratégique

Construis un moteur stratégique modulaire.

La stratégie principale doit s'appuyer sur le modèle ICT 2022 (N5).

Les notes suivantes servent de compléments :

- N6 : Internal Range Liquidity et Market Structure Shift.
- N4 : Intraday Order Flow et filtres temporels.
- N8 : Drawdown Flatlining, pour la réduction prudente du risque.

Les notes N1 et N2 peuvent fournir du contexte, mais ne doivent pas compliquer inutilement la stratégie de scalping.

N7 ne doit pas introduire de pyramiding ou de moyennage à perte dans la stratégie initiale.

Interdiction d'introduire :

- Martingale.
- Grid trading.
- Moyennage automatique des positions perdantes.
- Augmentation du risque pour récupérer une perte.
- Entrées répétées sans nouvelle configuration valide.

## 5.2 Séquence de détection

Implémente une chaîne de décision claire :

1. Vérification de la session.
2. Vérification des données.
3. Détermination du biais H4/H1.
4. Identification du Dealing Range.
5. Cartographie des liquidités.
6. Détection d'un sweep.
7. Détection d'un displacement.
8. Confirmation MSS/BOS selon les règles retenues.
9. Identification du POI.
10. Détection du FVG.
11. Vérification Premium/Discount.
12. Calcul du niveau d'invalidation.
13. Détermination du Stop Loss.
14. Détermination du Take Profit.
15. Vérification du ratio rendement/risque.
16. Transmission d'une proposition au Risk Engine.

Chaque étape doit produire un résultat explicable.

Si une condition échoue, le système doit enregistrer la raison et ne pas poursuivre la chaîne d'entrée.

## 5.3 Gestion des entrées

Un problème déjà identifié dans le projet doit être traité :

La stratégie prévoit une entrée LIMIT au niveau du CE du POI, alors que le protocole d'exécution actuel est limité au MARKET.

Corrige cette incompatibilité.

Le système doit supporter les ordres nécessaires à la stratégie :

- MARKET.
- BUY LIMIT.
- SELL LIMIT.
- BUY STOP et SELL STOP uniquement si justifiés par les règles stratégiques.

La gestion des ordres en attente doit inclure :

- Expiration.
- Annulation.
- Invalidité du setup.
- Changement du contexte.
- Vérification du prix.
- Vérification du spread.
- Protection contre les ordres dupliqués.

Ne transforme pas automatiquement une entrée LIMIT en MARKET si elle n'est pas exécutée.

---

# 6. RISK ENGINE : NOUVELLES RÈGLES OFFICIELLES

Cette section est prioritaire.

Remplace les anciennes valeurs de risque par les nouvelles règles définies ci-dessous.

Ces règles internes doivent être identiques pour le compte Exness et le compte FTMO.

Il ne doit pas exister deux stratégies ou deux grilles de risque différentes simplement parce que le fournisseur du compte change.

En revanche, les restrictions contractuelles du fournisseur restent applicables. Si une règle FTMO ou broker est plus stricte, c'est toujours la règle la plus restrictive qui prévaut.

## 6.1 Limites générales

| Paramètre | Nouvelle limite |
|---|---:|
| Nombre maximum de trades par jour | 15 |
| Nombre maximum de positions simultanées | 5 |
| Perte journalière maximale | 5 % |
| Perte hebdomadaire maximale | 10 % |
| Risque par trade | Dynamique selon la grille ci-dessous |

Un trade exécuté compte dans le nombre journalier même s'il est clôturé rapidement.

Les ordres annulés ou rejetés ne doivent pas être comptabilisés comme des trades exécutés.

Les positions simultanées doivent être calculées sur l'ensemble des positions du compte, et non séparément par symbole.

Les positions manuelles ou externes doivent également être détectées lors de la réconciliation. Ne les ignore pas silencieusement.

## 6.2 Grille dynamique du risque

Le risque par trade évolue en fonction de la performance du compte par rapport à son capital initial.

Utilise la grille suivante :

| Performance par rapport au capital initial | Risque maximum par nouveau trade |
|---|---:|
| +5 % et plus | 1,5 % |
| +4 % | 1,5 % |
| +3 % | 1,5 % |
| +2 % | 1,5 % |
| +1 % | 1,5 % |
| Capital initial | 1 % |
| -1 % | 1 % |
| -2 % | 0,1 % |
| -3 % | 0,2 % |
| -4 % | 0,3 % |
| -5 % | Arrêt du trading pour la journée |

Pour les valeurs intermédiaires, définis une règle explicite et documentée. Ne laisse pas le système interpoler arbitrairement le risque.

Le risque calculé est un maximum autorisé, jamais une obligation de prendre le risque maximum.

Si une limite journalière, hebdomadaire, broker ou FTMO impose un risque inférieur, elle prévaut.

### 6.3 Déclencheur de perte absolue de 200 $

Ajoute également cette règle :

**Chaque fois que le capital du compte descend de 200 $ sous le capital initial, le risque autorisé doit immédiatement être ramené à 1 % maximum.**

Ce déclencheur est indépendant de la stratégie.

Il doit être évalué en permanence.

Pour éviter toute contradiction avec la grille précédente :

- Ce déclencheur impose un plafond de 1 %.
- Il ne doit jamais augmenter un risque déjà inférieur à 1 %.
- Si la grille de drawdown impose 0,1 %, 0,2 % ou 0,3 %, le risque inférieur reste applicable.
- Une récupération du capital ne doit pas provoquer une augmentation instantanée non contrôlée du risque.

Exemple : si le risque calculé par la grille est de 0,1 %, le déclencheur des 200 $ ne peut pas le faire remonter à 1 %.

### 6.4 Capital de référence

Chaque compte doit avoir :

- Capital initial.
- Balance initiale.
- Equity de référence.
- Capital courant.
- Balance courante.
- Equity courante.
- Profit/perte réalisé.
- Profit/perte flottant.
- Drawdown journalier.
- Drawdown hebdomadaire.
- Drawdown par rapport au capital initial.

La performance utilisée pour la grille doit être calculée par rapport au capital initial enregistré.

Ne confonds jamais le capital initial avec la balance actuelle.

La mesure des pertes journalières et hebdomadaires doit tenir compte des positions ouvertes, des commissions et des swaps lorsqu'ils sont disponibles.

Définis des références journalières et hebdomadaires persistantes, correctement réinitialisées selon le calendrier du compte.

Les changements de journée ou de semaine ne doivent jamais effacer une perte globale ou permettre de contourner les limites.

## 6.5 Arrêts automatiques

À -5 % de perte journalière :

- Interdire immédiatement toute nouvelle entrée.
- Annuler les ordres en attente.
- Déclencher l'état de protection.
- Enregistrer l'événement.
- Afficher une alerte dans le cockpit.

À -10 % de perte hebdomadaire :

- Bloquer toute nouvelle entrée jusqu'à la prochaine période autorisée.
- Annuler les ordres en attente.
- Déclencher le mécanisme de protection.
- Enregistrer l'événement.

La gestion des positions déjà ouvertes doit suivre une politique de sécurité distincte et explicite. Ne laisse jamais une position sans protection.

À -5 % de performance par rapport au capital initial, appliquer également l'arrêt journalier prévu par la grille.

Les limites internes ne doivent jamais être interprétées comme une autorisation de dépasser les règles externes d'un fournisseur.

## 6.6 Calcul du volume

Le calcul du lot doit être effectué en Python à partir des informations réelles du symbole MT5.

Prends en compte :

- Capital ou equity de référence.
- Risque autorisé.
- Distance du Stop Loss.
- Tick size.
- Tick value.
- Contract size.
- Volume minimum.
- Volume maximum.
- Volume step.
- Devise du compte.
- Conversion de devise si nécessaire.

Ne suppose pas qu'un pip possède la même valeur sur XAUUSD et EURUSD.

Arrondis toujours le volume vers le bas afin de ne jamais dépasser le risque autorisé.

Si les informations du symbole sont absentes ou incohérentes, refuse le trade.

Le risque réel estimé doit être enregistré avant l'envoi de l'ordre.

---

# 7. DEUX COMPTES : EXNESS ET FTMO

Le système doit gérer au minimum :

1. Un compte réel Exness.
2. Un compte FTMO.

Les deux comptes doivent utiliser :

- La même stratégie.
- Les mêmes instruments.
- Les mêmes règles internes de risque.
- Les mêmes limites de trades.
- Les mêmes règles de gestion de positions.
- Le même moteur de décision.

Chaque compte doit toutefois avoir son propre état, sa propre connexion MT5 et ses propres données.

Ne mélange jamais :

- Les positions.
- Les balances.
- Les historiques.
- Les limites.
- Les ordres.
- Les résultats.
- Les identifiants.
- Les événements.

Crée une configuration par compte, avec des profils de fournisseur.

Les règles externes FTMO doivent être vérifiées en fonction du type exact de compte et de ses conditions contractuelles.

Le Risk Engine doit appliquer la contrainte la plus stricte entre :

1. La politique interne.
2. Les règles du compte.
3. Les restrictions du broker.
4. Les limites techniques d'exécution.

Ne code pas les règles FTMO comme de simples valeurs universelles : elles peuvent dépendre du produit, du type de compte et de la phase concernée.

---

# 8. EXECUTION ENGINE ET AGENT MT5

Le Trading OS est le cerveau.

L'agent MT5 est un exécuteur contrôlé.

Conserve cette séparation.

## 8.1 Responsabilités de Python

Python décide :

- Si un trade existe.
- Si le setup est valide.
- Dans quelle direction entrer.
- Où placer le SL.
- Où placer le TP.
- Quel volume utiliser.
- Si le risque est autorisé.
- Quand modifier ou fermer une position.

## 8.2 Responsabilités de l'agent MQL5

L'agent doit uniquement :

- Se connecter au Trading OS.
- Envoyer un heartbeat.
- Transmettre l'état du compte.
- Recevoir les commandes.
- Valider leur structure.
- Vérifier les protections locales.
- Exécuter les ordres.
- Modifier les positions.
- Fermer les positions.
- Annuler les ordres en attente.
- Envoyer les accusés de réception.
- Rapporter les erreurs.
- Participer à la réconciliation.

Il doit disposer de protections locales :

- Liste des symboles autorisés.
- SL obligatoire.
- Volume maximum.
- Nombre maximum de positions.
- Protection contre les commandes dupliquées.
- Protection contre les commandes expirées.
- Kill switch.
- Refus des commandes invalides.
- Heartbeat et détection de perte de connexion.

## 8.3 Opérations nécessaires

Le protocole doit prendre en charge :

- OPEN.
- MODIFY.
- CLOSE.
- PARTIAL_CLOSE.
- CANCEL.

Corrige les limitations actuelles qui empêchent notamment MODIFY, CLOSE et PARTIAL_CLOSE.

Chaque commande doit avoir un identifiant unique et une durée de validité.

Une commande envoyée mais dont le résultat est inconnu ne doit jamais être rejouée aveuglément.

Conserve l'idempotence et la gestion de l'état UNKNOWN.

## 8.4 Protection en cas de panne

Le système doit savoir réagir à :

- Arrêt de Python.
- Arrêt du frontend.
- Déconnexion MT5.
- Déconnexion du broker.
- Perte du heartbeat.
- Perte de la base de données.
- Redémarrage de Windows.
- Redémarrage du terminal.
- Ordre rejeté.
- Position inconnue.
- Désynchronisation entre MT5 et le Trading OS.

La reprise doit commencer par une réconciliation complète.

Ne réouvre jamais automatiquement une position simplement parce qu'une commande précédente n'a pas reçu de confirmation.

---

# 9. ACCOUNT GUARDIAN

Construis ou perfectionne un Account Guardian centralisé.

Il doit surveiller en permanence :

- Equity.
- Balance.
- Drawdown.
- Perte journalière.
- Perte hebdomadaire.
- Risque ouvert.
- Nombre de positions.
- Nombre de trades journaliers.
- Exposition par symbole.
- Spread.
- Slippage.
- Connexion MT5.
- Santé de l'agent.
- Santé du broker.
- État du système.
- Respect des règles du compte.

Il doit pouvoir :

- Autoriser les nouvelles opérations.
- Bloquer les nouvelles opérations.
- Annuler les ordres en attente.
- Déclencher un arrêt de sécurité.
- Déclencher une alerte.
- Demander une réconciliation.
- Passer le système en mode HALTED.

Le Guardian doit fonctionner indépendamment du moteur stratégique.

Même si la stratégie est bloquée ou défaillante, le Guardian doit continuer à surveiller les limites du compte.

---

# 10. GESTION DES POSITIONS

La gestion des positions est une fonctionnalité essentielle.

Elle ne doit pas être laissée à une simple surveillance du marché.

Construis un Position Manager capable de :

- Suivre chaque position.
- Vérifier que le SL est toujours présent.
- Vérifier le TP.
- Détecter une invalidation du setup.
- Gérer les changements de contexte.
- Déplacer le SL vers Break Even si les règles le prévoient.
- Réaliser des clôtures partielles.
- Fermer une position.
- Gérer les ordres en attente.
- Gérer l'expiration d'un setup.
- Appliquer les règles de fin de session.

Chaque modification doit être justifiée et journalisée.

Évite les modifications répétitives qui génèrent trop de requêtes serveur.

L'architecture doit être événementielle et non basée sur une modification à chaque tick.

---

# 11. DONNÉES DE MARCHÉ ET FILTRES

Le système doit vérifier la qualité des données avant toute décision.

Ajoute ou perfectionne :

- Détection des données manquantes.
- Détection des bougies incomplètes.
- Détection des prix obsolètes.
- Synchronisation des timeframes.
- Vérification des spreads.
- Vérification de la volatilité.
- Détection des changements de session.
- Détection des périodes de marché fermées.

Intègre un calendrier économique permettant de bloquer les entrées pendant les événements à risque.

Priorité aux annonces importantes concernant :

- USD.
- EUR.

Les règles de news doivent être configurables par profil de compte.

Ne laisse pas une panne du calendrier économique être interprétée comme une absence de news.

En cas d'incertitude sur un événement critique, applique une politique de sécurité documentée.

---

# 12. BACKTESTING ET VALIDATION

Avant de passer en trading automatique réel, il faut disposer d'un environnement de validation sérieux.

Construis ou perfectionne :

- Backtesting.
- Simulation des coûts.
- Spread historique.
- Slippage.
- Commission.
- Swap si pertinent.
- Walk-forward validation.
- Analyse des périodes.
- Analyse par session.
- Analyse par instrument.
- Analyse par setup.
- Analyse des drawdowns.
- Monte Carlo.
- Analyse des pertes consécutives.

Évite le look-ahead bias.

Les indicateurs et structures de marché doivent être calculés uniquement avec les informations disponibles au moment de la décision.

Les entrées LIMIT doivent être simulées avec une logique réaliste de remplissage.

Ne présente jamais un backtest sans tenir compte des coûts d'exécution.

Ne cherche pas à optimiser excessivement les paramètres pour obtenir artificiellement de bons résultats.

L'objectif est d'évaluer la robustesse de la stratégie, pas de produire un historique séduisant.

---

# 13. JOURNAL ET OBSERVABILITÉ

Chaque configuration détectée doit être enregistrée, même lorsqu'elle ne conduit pas à un trade.

Pour chaque opportunité, enregistre :

- Date et heure.
- Compte.
- Instrument.
- Session.
- Biais HTF.
- Dealing Range.
- Liquidité identifiée.
- Sweep.
- Displacement.
- MSS/BOS.
- POI.
- FVG.
- Entrée envisagée.
- SL.
- TP.
- Ratio R/R.
- Résultat des contrôles de risque.
- Motif d'acceptation ou de refus.

Pour chaque trade exécuté, enregistre :

- Trade ID.
- Account ID.
- Order ID.
- Position ID.
- Instrument.
- Direction.
- Volume.
- Prix d'entrée.
- Stop Loss.
- Take Profit.
- Risque initial.
- Risque réel.
- Slippage.
- Commission.
- Résultat financier.
- Résultat en R.
- Durée.
- Motif de sortie.

Le cockpit doit permettre de comprendre :

- Pourquoi le système a pris un trade.
- Pourquoi il a refusé un trade.
- Pourquoi il n'a pas détecté une configuration.
- Pourquoi il a fermé une position.
- Pourquoi il s'est arrêté.

Ajoute une vue centrale :

**WHY NO TRADE?**

Elle doit afficher la première condition bloquante et les autres conditions non satisfaites.

---

# 14. PROJETS GITHUB DE RÉFÉRENCE

Tu peux t'inspirer directement des projets suivants.

L'objectif est d'accélérer le développement en réutilisant les bonnes implémentations, les algorithmes, les structures, les tests et les patterns déjà disponibles.

Ne reconstruis pas inutilement une fonctionnalité déjà bien implémentée ailleurs.

## 14.1 Smart Money Concepts

### joshyattridge/smart-money-concepts

GitHub : `joshyattridge/smart-money-concepts`

À étudier pour :

- Fair Value Gap.
- Swing High / Swing Low.
- BOS.
- CHoCH.
- Order Blocks.
- Liquidity.
- Premium / Discount.
- Calcul des structures de marché.

Réutilise les algorithmes pertinents après vérification de leur comportement.

Ne réimplémente pas chaque indicateur à partir de zéro si une implémentation fiable existe déjà.

Vérifie particulièrement :

- Les décalages temporels.
- Les éventuels calculs utilisant des bougies futures.
- Le repainting.
- Le look-ahead bias.
- Les performances.
- La licence.

### tpwilo/smc

À étudier pour comparer les implémentations SMC et identifier les fonctions réutilisables.

Ne copie pas deux bibliothèques pour remplir la même fonction. Choisis une implémentation de référence et valide-la.

## 14.2 Analyse ICT / XAUUSD

### itsmustafa119/structure-scope

À étudier pour :

- Analyse de structure.
- XAUUSD.
- Données MT5.
- Backtesting.
- Visualisation.
- Tests.
- Organisation des analyses.

Adapte les concepts au fonctionnement M1/M5/M15/H1/H4 du Trading OS.

## 14.3 Backtesting et recherche quantitative

### Czarnak/TradeLab

À étudier pour :

- Architecture modulaire.
- Signaux.
- Stratégies.
- Risk management.
- Position sizing.
- Monte Carlo.
- Optimisation.
- Export MQL5.

### polakowo/vectorbt

À étudier pour :

- Backtests rapides.
- Analyse de paramètres.
- Comparaisons de stratégies.
- Analyse quantitative.

Ne l'utilise pas comme moteur d'exécution live.

### kernc/backtesting.py

À étudier pour :

- Backtesting événementiel.
- Simulation de positions.
- Rapports.
- Visualisation.

Vérifie les implications de sa licence AGPL avant toute intégration.

### nautechsystems/nautilus_trader

À étudier uniquement comme référence d'architecture événementielle et de gestion du cycle de vie des ordres.

Ne migre pas automatiquement le projet vers cette infrastructure : elle pourrait être disproportionnée pour notre besoin actuel.

## 14.4 Intégration MT5

### MarquisOgre/MT5-AutoTrader

À étudier pour :

- Architecture Python/MT5.
- Simulation.
- Paper trading.
- Déploiement progressif.
- Gestion du risque.

### JasonPieterK/MT5Bot

À étudier pour :

- Connexion MT5.
- Gestion des symboles.
- Persistance.
- Diagnostics.
- Watchdog.
- Supervision.

### Dev-Art-Solutions/MT5-Execution-Bridge

À étudier pour :

- FastAPI.
- Execution Bridge.
- Idempotence.
- Dry-run.
- Audit log.
- Sécurité des commandes.

Ne duplique pas les fonctionnalités déjà présentes dans notre propre Execution Engine.

## 14.5 Références avancées

### MarquisOgre et cortex-public

Étudie les patterns utiles de :

- Surveillance.
- Détection de régimes.
- Gestion des états.
- Monitoring.
- Risk layers.
- Supervision.

### prasadamsp/ict-quant-v2

À utiliser comme référence comparative pour les architectures de stratégies ICT multi-gates.

Ne reprends aucun résultat de performance sans validation indépendante.

### cruso003/trading-agent

À utiliser uniquement pour étudier les mécanismes d'intégration et d'exécution.

Ne copie pas son approche de décision fondée sur un LLM.

---

# 15. MODÈLES HUGGING FACE

Étudie les modèles suivants uniquement pour identifier d'éventuelles possibilités futures.

### amazon/chronos-2

Recherche sur :

- Prévision probabiliste.
- Analyse de séries temporelles.
- Régimes de marché.
- Comparaison de prévisions.

### Salesforce/moirai-1.0-R-base

Étudie ses possibilités pour l'analyse des séries temporelles.

Vérifie impérativement la licence et les restrictions commerciales avant toute intégration.

### ProsusAI/finbert

À étudier uniquement pour l'analyse de textes financiers et de sentiment.

Ne l'utilise pas pour décider directement des entrées XAUUSD ou EURUSD.

**Important : aucun modèle Hugging Face n'est nécessaire pour rendre la première version autonome.**

La stratégie déterministe et le Risk Engine sont prioritaires.

Ne rajoute pas de Machine Learning pour donner artificiellement une apparence d'intelligence au système.

---

# 16. RÈGLES DE RÉUTILISATION DU CODE EXTERNE

Je souhaite accélérer le développement en réutilisant directement les projets open source lorsque cela est pertinent.

Tu es donc autorisé à :

- Copier des fonctions.
- Adapter des classes.
- Réutiliser des algorithmes.
- Reprendre des patterns d'architecture.
- Réutiliser des tests.
- Adapter des modules complets si leur qualité le justifie.

Mais respecte obligatoirement ces règles :

1. Vérifie la licence du dépôt.
2. Vérifie la licence des fichiers copiés.
3. Ne copie pas aveuglément un projet entier.
4. Vérifie les dépendances.
5. Vérifie la compatibilité avec notre architecture.
6. Ajoute les attributions requises.
7. Conserve les licences et notices obligatoires.
8. Ajoute des tests d'intégration.
9. Vérifie les résultats par rapport à nos propres données.
10. Évite les dépendances redondantes.

Pour chaque code repris, documente brièvement :

- Source.
- Fonction réutilisée.
- Adaptations réalisées.
- Licence.
- Tests effectués.

Privilégie la réutilisation intelligente plutôt que la réécriture.

---

# 17. NETTOYAGE ET SIMPLIFICATION DU PROJET

C'est une partie importante de la mission.

Je ne souhaite pas conserver indéfiniment les anciennes architectures, les fonctionnalités expérimentales inutiles et les composants qui compliquent le système.

**Les modifications doivent être appliquées directement dans le projet.**

Identifie et supprime complètement :

- Les anciens modules remplacés.
- Les services inutilisés.
- Les adaptateurs obsolètes.
- Les anciennes interfaces d'exécution.
- Les fonctionnalités redondantes.
- Les anciennes configurations incompatibles.
- Les dépendances inutilisées.
- Les anciens chemins d'exécution.
- Les abstractions qui ne servent plus.
- Les composants qui ne contribuent pas au produit final.

Ne conserve pas une ancienne implémentation en parallèle simplement par précaution.

Lorsqu'une fonctionnalité est remplacée :

1. Migre les appels vers la nouvelle implémentation.
2. Migre les tests utiles.
3. Supprime l'ancienne implémentation.
4. Supprime les configurations obsolètes.
5. Mets à jour les documentations.
6. Vérifie qu'aucune référence morte ne subsiste.

Ne conserve que les composants réellement nécessaires.

### Attention aux suppressions

Ne supprime jamais :

- Les données utilisateur.
- Les historiques de trading.
- Les migrations déjà nécessaires.
- Les fichiers de configuration contenant des secrets.
- Les données persistantes sans stratégie de migration.

Avant une suppression touchant la persistance, prévois une sauvegarde et une migration contrôlée.

Ne supprime pas une fonctionnalité de sécurité simplement parce qu'elle semble redondante : démontre d'abord que son rôle est couvert ailleurs.

Le résultat doit être plus simple que le système actuel, pas plus complexe.

---

# 18. MODES D'AUTONOMIE

Conserve une progression contrôlée :

1. OBSERVE.
2. PAPER.
3. CONFIRM.
4. DEMO_AUTO.
5. LIVE_CONFIRM.
6. LIVE_AUTO.

Chaque mode doit avoir des autorisations explicites.

Le passage en LIVE_AUTO ne doit jamais être automatique à la suite d'un simple redémarrage.

Il nécessite :

- Des tests réussis.
- Une réconciliation fiable.
- Une validation de la connexion.
- Une validation du calcul des lots.
- Une validation du Risk Engine.
- Une validation du Position Manager.
- Une validation du Kill Switch.
- Une validation des protections locales.
- Une période de fonctionnement en mode PAPER.
- Une période de fonctionnement sur compte démo.

Le système doit démarrer en mode OBSERVE après une installation ou une configuration nouvelle.

---

# 19. ARCHITECTURE CIBLE

Conserve une organisation modulaire cohérente avec le dépôt actuel.

Architecture fonctionnelle souhaitée :

TRADING OPERATING SYSTEM
│
├── Account Manager
│   ├── Exness
│   └── FTMO
│
├── Market Data
│   ├── MT5 Connector
│   ├── Symbol Registry
│   ├── Timeframes
│   └── Market Validation
│
├── Strategy Engine
│   ├── ICT S02
│   ├── Market Structure
│   ├── Liquidity
│   ├── Displacement
│   ├── MSS / BOS
│   ├── Order Blocks
│   └── FVG
│
├── Risk Engine
│   ├── Dynamic Risk
│   ├── Position Sizing
│   ├── Daily Loss
│   ├── Weekly Loss
│   ├── Trade Limits
│   └── Provider Rules
│
├── Execution Engine
│   ├── Order Manager
│   ├── Execution Protocol
│   ├── Idempotence
│   └── Reconciliation
│
├── Position Manager
│   ├── Stop Loss
│   ├── Take Profit
│   ├── Break Even
│   ├── Partial Close
│   └── Position Lifecycle
│
├── Account Guardian
│   ├── Equity Monitor
│   ├── Drawdown Monitor
│   ├── Exposure Monitor
│   ├── Connection Monitor
│   └── Kill Switch
│
├── Autonomy Manager
│
├── Trading Journal
│
├── Backtesting
│
└── Supervisor
    ├── Health Checks
    ├── Recovery
    ├── Watchdog
    └── Notifications

Le frontend doit présenter les informations essentielles sans devenir inutilement complexe.

---

# 20. PLAN D'IMPLÉMENTATION

Ne tente pas de tout construire en une seule opération incontrôlée.

Travaille par phases cohérentes, mais implémente réellement chaque phase.

## PHASE 0 — AUDIT ET ASSAINISSEMENT

- Vérifier l'état réel du dépôt.
- Identifier les composants fonctionnels.
- Identifier les incompatibilités.
- Identifier les fonctionnalités mortes.
- Nettoyer les anciens éléments.
- Vérifier les dépendances.
- Mettre à jour les documents de référence.

Livrable : architecture simplifiée et état réel du projet.

## PHASE 1 — RISK ENGINE

Priorité absolue.

- Implémenter les nouvelles limites.
- Implémenter la grille dynamique.
- Implémenter le déclencheur des 200 $.
- Implémenter les limites journalières et hebdomadaires.
- Implémenter les 15 trades maximum par jour.
- Implémenter les 5 positions simultanées maximum.
- Implémenter les règles de priorité.
- Implémenter le calcul des lots.
- Ajouter les tests unitaires et d'intégration.

Aucune stratégie ne doit pouvoir contourner ces règles.

## PHASE 2 — STRATÉGIE ICT

- Construire S02.
- Réutiliser les algorithmes SMC pertinents.
- Implémenter les timeframes.
- Implémenter les sessions.
- Implémenter les filtres.
- Implémenter la détection des setups.
- Corriger les incompatibilités d'entrée LIMIT.
- Produire des propositions explicables.

Ne supprime pas S01 avant d'avoir vérifié ses dépendances et organisé sa migration. Une fois S02 validé et ses responsabilités reprises, retire les anciens chemins devenus inutiles.

## PHASE 3 — EXECUTION ET POSITION MANAGER

- Compléter le protocole MT5.
- Implémenter MARKET et LIMIT.
- Implémenter MODIFY.
- Implémenter CLOSE.
- Implémenter PARTIAL_CLOSE.
- Implémenter CANCEL.
- Implémenter les accusés de réception.
- Renforcer l'idempotence.
- Implémenter la réconciliation.
- Gérer les erreurs et les timeouts.

## PHASE 4 — ACCOUNT GUARDIAN

- Surveillance permanente.
- Gestion des limites.
- Surveillance des positions.
- Kill Switch.
- Détection des déconnexions.
- Récupération après panne.
- Protection contre les états incohérents.

## PHASE 5 — BACKTESTING ET VALIDATION

- Backtests réalistes.
- Coûts d'exécution.
- Walk-forward.
- Analyse des résultats.
- Tests de robustesse.
- Analyse par session.
- Analyse par instrument.
- Analyse des drawdowns.

## PHASE 6 — AUTONOMIE

- OBSERVE.
- PAPER.
- CONFIRM.
- DEMO_AUTO.
- LIVE_CONFIRM.
- LIVE_AUTO.

Ne déverrouille pas LIVE_AUTO tant que les critères de sécurité ne sont pas atteints.

## PHASE 7 — COCKPIT ET FINALISATION

- Présenter l'état des comptes.
- Présenter les positions.
- Présenter les opportunités.
- Présenter les limites de risque.
- Présenter les performances.
- Présenter les événements.
- Présenter les raisons de blocage.
- Présenter l'état de l'autonomie.

---

# 21. TESTS ET CRITÈRES D'ACCEPTATION

Chaque fonctionnalité doit être testée.

Conserve les tests existants lorsqu'ils restent pertinents.

Ajoute des tests couvrant au minimum :

### Risk Engine

- Risque à +4 %.
- Risque à +1 %.
- Risque au capital initial.
- Risque à -1 %.
- Risque à -2 %.
- Risque à -3 %.
- Risque à -4 %.
- Arrêt à -5 %.
- Déclencheur des 200 $.
- Perte journalière de 5 %.
- Perte hebdomadaire de 10 %.
- 15 trades atteints.
- 5 positions simultanées atteintes.
- Priorité des règles FTMO.

### Execution

- Ordre MARKET.
- Ordre LIMIT.
- Ordre rejeté.
- Timeout.
- Commande dupliquée.
- Commande UNKNOWN.
- Modification de SL.
- Modification de TP.
- Clôture complète.
- Clôture partielle.
- Annulation.
- Reconnexion MT5.

### Stratégie

- Détection du biais.
- Sweep.
- Displacement.
- MSS.
- FVG.
- POI.
- Invalidation.
- Entrée LIMIT.
- Données manquantes.
- Bougie non clôturée.
- Changement de session.

### Autonomie

- Passage OBSERVE → PAPER.
- Passage PAPER → CONFIRM.
- Blocage de LIVE_AUTO si les conditions ne sont pas remplies.
- Arrêt d'urgence.
- Redémarrage.
- Réconciliation après redémarrage.

### Critères critiques

Le système ne doit jamais :

- Envoyer deux fois le même ordre.
- Ouvrir une position sans SL.
- Dépasser le risque autorisé.
- Dépasser le nombre de positions autorisées.
- Ouvrir après une limite de perte atteinte.
- Trader avec des données obsolètes.
- Trader lorsque le compte n'est pas identifié.
- Trader lorsque le symbole n'est pas correctement résolu.
- Contourner le Risk Engine.
- Rejouer aveuglément une commande UNKNOWN.

---

# 22. DOCUMENTATION ET MÉMOIRE DU PROJET

Maintiens une documentation courte et utile.

Mets à jour :

- README.md
- CLAUDE.md
- context/project/state.md
- context/project/roadmap.md
- Les ADR réellement nécessaires.
- La documentation de la stratégie.
- La documentation des règles de risque.
- La documentation du protocole MT5.

La documentation doit refléter le code réellement implémenté.

Ne documente pas comme opérationnelle une fonctionnalité qui n'a pas été testée.

À la fin de chaque phase, mets à jour `state.md` avec :

- Ce qui a été terminé.
- Ce qui a été supprimé.
- Ce qui a été ajouté.
- Les tests exécutés.
- Les résultats.
- Les problèmes restants.
- La prochaine action.

---

# 23. MÉTHODE DE TRAVAIL : EFFICACITÉ ET CONSOMMATION DE TOKENS

Je souhaite que tu travailles efficacement et que tu évites les longues phases de réflexion ou de documentation qui n'apportent pas de valeur directe.

Applique ces règles :

1. Ne me redemande pas de concevoir l'architecture : elle est définie dans cette mission.
2. Ne répète pas l'audit à chaque phase.
3. Ne rédige pas de longs rapports avant d'agir.
4. Ne présente pas plusieurs alternatives lorsque le choix technique est évident.
5. Privilégie les décisions simples et cohérentes avec le code existant.
6. Réutilise les projets de référence.
7. Réutilise les bibliothèques fiables.
8. Ne réécris pas inutilement ce qui fonctionne.
9. Ne crée pas de nouvelles dépendances sans raison.
10. Travaille par lots de modifications cohérents.
11. Lance les tests ciblés après chaque lot.
12. Lance la suite complète aux étapes importantes.
13. Corrige les régressions immédiatement.
14. Ne laisse pas de code mort.
15. Ne laisse pas de TODO non documenté sur une fonctionnalité critique.

Quand une décision est ambiguë :

- Identifie précisément le problème.
- Choisis la solution la plus sûre lorsqu'elle ne modifie pas les règles métier.
- Si une règle financière est ambiguë, ne l'invente pas.
- Documente l'ambiguïté et bloque uniquement la fonctionnalité concernée jusqu'à clarification.

Ne bloque pas toute l'implémentation lorsqu'une question non critique reste ouverte.

---

# 24. RÈGLES DE SÉCURITÉ ET DE DÉPLOIEMENT

Tu peux modifier directement le code et supprimer les composants obsolètes conformément à cette mission.

Mais :

- Ne passe pas de vrais ordres sur un compte réel pendant les tests.
- N'utilise pas de véritables identifiants dans le code.
- Ne publie pas de secrets.
- Ne désactive pas les protections pour faire passer un test.
- Ne contourne pas le Risk Engine.
- N'active pas LIVE_AUTO pendant le développement.
- N'envoie jamais un ordre réel pour vérifier une fonctionnalité.
- Utilise des mocks, des tests et des comptes démo.

Avant tout déploiement réel, le système doit passer par une validation explicite.

---

# 25. RÉSULTAT FINAL ATTENDU

Je veux obtenir un Trading Operating System :

- Simple à comprendre.
- Python-native.
- Modulaire.
- Entièrement testable.
- Connecté à MT5.
- Compatible Exness et FTMO.
- Centré sur XAUUSD et EURUSD.
- Spécialisé dans le scalping et l'intraday.
- Équipé d'un moteur ICT déterministe.
- Équipé d'un Risk Engine strict.
- Capable d'exécuter automatiquement les ordres.
- Capable de gérer les positions.
- Capable de surveiller les comptes.
- Capable de s'arrêter en cas de danger.
- Capable de récupérer après une panne.
- Doté d'un journal automatique.
- Doté d'un backtesting sérieux.
- Capable d'expliquer ses décisions.

Je ne souhaite pas un assemblage de nombreux projets open source.

Je souhaite un seul système cohérent, dans lequel les meilleurs composants des projets de référence sont intégrés intelligemment.

**La priorité est la fiabilité, la simplicité, la maîtrise du risque et l'autonomie opérationnelle.**

---

# 26. COMMENCER MAINTENANT

Commence par inspecter le dépôt et son état Git.

Ensuite :

1. Identifie les composants à conserver.
2. Identifie les composants à supprimer ou remplacer.
3. Identifie les éventuelles ambiguïtés bloquantes.
4. Commence immédiatement la PHASE 0.
5. Poursuis avec la PHASE 1.
6. Implémente les fonctionnalités directement.
7. Exécute les tests.
8. Mets à jour la documentation.
9. Passe à la phase suivante sans attendre une nouvelle validation lorsque les critères de la phase précédente sont remplis.

Ne te contente pas de me dire ce que tu vas faire.

**Fais-le directement dans le dépôt.**

À chaque étape, fournis uniquement un résumé concis :

- Modifications effectuées.
- Fichiers importants modifiés.
- Composants supprimés.
- Tests exécutés et résultats.
- Fonctionnalités opérationnelles.
- Points bloquants réels.
- Prochaine phase.

Ta mission est de transformer le dépôt actuel en un système opérationnel, pas de produire une nouvelle série de plans.
:::

---

## Sources de référence à fournir à Claude Code

Voici les dépôts à lui demander d'examiner. Ils sont aussi identifiés dans le prompt, mais je te conseille de les garder accessibles dans le contexte de Claude Code.

### 1. ICT / SMC et structure de marché

- urlsmart-money-concepts — joshyattridgehttps://github.com/joshyattridge/smart-money-concepts
- urlSMC — tpwilohttps://github.com/tpwilo/smc
- urlStructure Scopehttps://github.com/itsmustafa119/structure-scope

### 2. Backtesting et recherche quantitative

- urlTradeLabhttps://github.com/Czarnak/TradeLab
- urlVectorBThttps://github.com/polakowo/vectorbt
- urlBacktesting.pyhttps://github.com/kernc/backtesting.py
- urlNautilusTraderhttps://github.com/nautechsystems/nautilus_trader

### 3. MT5 et exécution

- urlMT5-AutoTraderhttps://github.com/MarquisOgre/MT5-AutoTrader
- urlMT5Bothttps://github.com/JasonPieterK/MT5Bot
- urlMT5 Execution Bridgehttps://github.com/Dev-Art-Solutions/MT5-Execution-Bridge

### 4. Références avancées

- urlCortex Publichttps://github.com/rrizkipd/cortex-public
- urlICT Quant V2https://github.com/prasadamsp/ict-quant-v2
- urlTrading Agenthttps://github.com/cruso003/trading-agent

### 5. Hugging Face

- urlChronos-2https://huggingface.co/amazon/chronos-2
- urlMoiraihttps://huggingface.co/Salesforce/moirai-1.0-R-base
- urlFinBERThttps://huggingface.co/ProsusAI/finbert

---

## Trois points à surveiller avant de laisser Claude terminer le Risk Engine

Je veux attirer ton attention sur trois détails financiers.

**1. La grille de risque est inhabituelle.** À -2 %, tu passes à 0,1 %, puis le risque remonte à 0,2 % à -3 % et 0,3 % à -4 %. Claude doit respecter exactement cette grille, sans interpolation automatique.

**2. Le déclencheur des 200 $.** Je l'ai intégré comme un plafond de 1 % qui ne peut jamais augmenter un risque inférieur. Cela permet de conserver la règle sans contredire les paliers de drawdown.

**3. La limite FTMO.** Tes limites internes sont communes aux deux comptes, mais les conditions contractuelles FTMO peuvent être plus strictes. Le système doit donc appliquer systématiquement la limite la plus restrictive.

**Mon conseil :** donne le prompt complet à Claude Code et demande-lui de commencer par les phases 0 et 1. Le Risk Engine doit être validé avant de connecter la stratégie à l'exécution automatique.