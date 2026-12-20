title: "Building a Team of AI Agents : Rôles, Boucles de Feedback et Collaboration Multi-Agents"

source: "[http://www.youtube.com/watch?v=kqj22mWIdjU](http://www.youtube.com/watch?v=kqj22mWIdjU)"

source_short: "[https://youtu.be/kqj22mWIdjU?si=g1OJkv5LxPWLv5WR](https://youtu.be/kqj22mWIdjU?si=g1OJkv5LxPWLv5WR)"

channel: "IBM Technology"

speaker: "Lauren McHugh Olende"

published: "2026-04-21"

type: "video-analysis"

domain:

  

- AI Engineering
    
- Software Engineering
    
- Multi-Agent Systems tags:
    
- youtube-analysis
    
- ai-agents
    
- multi-agent-systems
    
- react-pattern
    
- prompt-engineering
    
- context-engineering
    
- fine-tuning
    
- agent-architecture status: "evergreen" created: "2026-12-05"
    

# 🧠 Building a Team of AI Agents : Rôles, Boucles de Feedback et Collaboration Multi-Agents

> [!abstract] Vue d'ensemble
> 
> Cette note de référence déconstruit l'architecture conceptuelle des équipes d'agents IA présentée par **Lauren McHugh Olende** sur la chaîne **IBM Technology** (`[http://www.youtube.com/watch?v=kqj22mWIdjU](http://www.youtube.com/watch?v=kqj22mWIdjU)`). Elle formalise la taxonomie des **7 rôles de sous-agents**, la correspondance avec le **pattern ReAct**, les **4 leviers d'optimisation** d'un rôle et la stratégie de montée en charge incrémentale inspirée des startups, tout en fournissant des architectures reproductibles et une analyse critique d'ingénierie.
> 
>   

> [!info] Note de transparence et méthodologie
> 
>   
> 
> - **Couverture de la source :** Cette analyse repose sur la transcription intégrale et les métadonnées officielles de la vidéo `[SOURCE]`. Les schémas éventuellement dessinés au tableau lumineux par l'intervenante n'ont pas fait l'objet d'une inspection visuelle image par image ; les diagrammes Mermaid ci-dessous sont des reconstructions architecturales fidèles aux explications verbales `[ANALYSE]`.
>     
> - **Nature du contenu source :** La vidéo est une présentation architecturale et conceptuelle sans démonstration de code ni commandes terminal `[SOURCE]`. Tous les extraits de code, schémas JSON et guides d'implémentation Python de la Phase 5 sont explicitement signalés comme compléments techniques `[RECOMMANDATION]` destinés à rendre la méthode directement exécutable.
>     
> - **Légende de traçabilité :** `[SOURCE]` (présent dans la vidéo) · `[ANALYSE]` (déconstruction technique) · `[RECOMMANDATION]` (ajout opérationnel) · `[À VÉRIFIER]` (point non détaillé ou à valider expérimentalement).
>     

**Liens internes :** [[AI Engineering]] · [[AI Agents]] · [[Multi-Agent Systems]] · [[ReAct Pattern]] · [[RAG]] · [[Context Engineering]] · [[Prompt Engineering]] · [[Fine-Tuning]] · [[Software Architecture]]

  

## 1. 🔍 Analyse approfondie de la vidéo

### 📌 Identification structurelle

|**Dimension**|**Analyse**|
|---|---|
|**Sujet central**|Conception, composition et optimisation d'une équipe de sous-agents IA spécialisés pour résoudre des tâches complexes `[SOURCE]`|
|**Problème résolu**|Les limites d'un LLM autonome (limité à ses connaissances pré-entraînées et incapable de gérer de bout en bout une tâche complexe multi-étapes avec fiabilité) `[SOURCE]`|
|**Objectifs poursuivis**|Fournir un cadre mental clair pour (1) choisir les bons rôles au sein d'un système agentique et (2) rendre chaque rôle performant dans sa responsabilité `[SOURCE]`|
|**Méthode globale**|Analogie organisationnelle avec les équipes humaines (juniors, planificateurs, chercheurs, critiques, superviseurs, présentateurs) + stratégie de croissance incrémentale de type startup `[SOURCE]`|
|**Fil conducteur concret**|Un système multi-agents chargé de concevoir, coder, tester, publier et présenter une application mobile à partir d'un prompt utilisateur `[SOURCE]`|
|**Prérequis techniques**|Compréhension de base des LLM, du prompting, du [[RAG]], des appels d'outils (Tool Calling / Function Calling) et de l'architecture logicielle modulaire `[ANALYSE]`|
|**Résultats recherchés**|Des sorties plus cohérentes, mieux planifiées, auto-vérifiées par des boucles de feedback internes et capables de passer à l'échelle sur des tâches variées `[SOURCE]`|

### 🧠 Les deux questions fondamentales du design multi-agents

L'ensemble de la présentation s'articule autour de deux axes de décision architecturale `[SOURCE]` :

  

1. **Axe structurel (Team Topology) :** _Quels rôles (sous-agents) sont nécessaires au sein de l'agent pour couvrir le cycle complet de la tâche ?_
    
2. **Axe d'optimisation (Role Specialization) :** _Comment rendre chacun de ces rôles particulièrement efficace dans son périmètre précis ?_
    

### 🎯 Enseignements majeurs et relations entre les idées

- **Spécialisation plutôt que monolithe `[SOURCE]` :** Plutôt que de demander à un seul appel LLM de tout faire (analyser, rechercher, architecturer, coder, tester, résumer), on sépare les préoccupations (_Separation of Concerns_) en sous-agents dédiés `[ANALYSE]`.
    
- **Composition fractale des rôles `[SOURCE]` :** Certains rôles (comme le _Tool Operator_ ou le _Learner_) sont déjà, à eux seuls, des agents autonomes combinant plusieurs appels LLM, des embeddings, de la récupération de données ou des appels d'API.
    
- **Unification avec les patterns existants `[SOURCE]` :** Les architectures populaires comme **ReAct** ne sont pas opposées au multi-agents ; elles représentent simplement une équipe minimale composée de quatre rôles fondamentaux (_Planner_, _Tool Operator_, _Critic_, _Presenter_).
    
- **Évolution progressive `[SOURCE]` :** Il est contre-productif de sur-architecturer dès le premier jour. On démarre avec un noyau minimal (modèle « startup ») puis on ajoute des rôles spécialisés pour combler les faiblesses, corriger les bugs et fiabiliser les sorties.
    

## 2. 🧠 Extraction exhaustive des connaissances

### 2.1 Architecture d'équipe d'agents (Agent Team Design)

**Définition :**

Approche consistant à structurer un système d'IA autour de plusieurs sous-agents spécialisés (rôles distincts) collaborant pour produire un livrable unique, à l'image d'une équipe humaine multidisciplinaire `[SOURCE]`.

  

**Problème résolu :**

Un LLM seul échoue sur les tâches longues, ambiguës ou multi-étapes car il s'appuie uniquement sur ses connaissances pré-entraînées et souffre de surcharge cognitive lorsque les responsabilités sont mélangées `[SOURCE]` `[ANALYSE]`.

  

**Pourquoi est-ce important ?**

En [[AI Engineering]], la séparation des rôles améliore la précision, rend le système débogable (on identifie quel rôle a échoué) et permet d'assigner des modèles et des contextes différents à chaque étape `[ANALYSE]`.

  

**Fonctionnement :**

  

1. Le problème complexe est reçu sous forme de prompt initial `[SOURCE]`.
    
2. Des rôles spécialisés prennent en charge la décomposition, la collecte d'information, l'exécution, l'appel d'outils, la critique et la supervision `[SOURCE]`.
    
3. Les contributions intermédiaires convergent vers un rôle final qui synthétise la réponse pour l'utilisateur `[SOURCE]`.
    

**Mise en pratique :**

Cartographier le flux de travail humain nécessaire pour accomplir la tâche visée, puis traduire chaque responsabilité critique en un sous-agent dédié doté de son propre prompt, modèle et contexte `[SOURCE]` `[ANALYSE]`.

  

**Outils et technologies :**

LLM génératifs, orchestrateurs de graphes ou de workflows multi-agents, systèmes d'appels d'outils et pipelines [[RAG]] `[ANALYSE]`.

  

**Exemple concret :**

Agent de développement d'application mobile : réception du prompt → définition des besoins utilisateurs → conception de l'architecture → génération de code → tests QA → publication → présentation finale `[SOURCE]`.

  

**Bonnes pratiques :**

  

- Commencer par un nombre restreint de rôles essentiels avant d'étendre l'équipe `[SOURCE]`.
    
- Définir des contrats d'entrée/sortie clairs entre chaque sous-agent `[RECOMMANDATION]`.
    

**Limites et pièges :**

  

- Multiplier inutilement les rôles augmente la latence, le coût en tokens et la complexité de coordination `[ANALYSE]`.
    
- Des frontières de responsabilité floues créent des redondances ou des boucles infinies `[ANALYSE]`.
    

**À retenir :**

Un système multi-agents performant ne se définit pas par le nombre d'agents, mais par la complémentarité des rôles et la clarté des boucles de feedback `[SOURCE]` `[ANALYSE]`.

  

### 2.2 Rôle 1 : Le Doer (Exécutant)

**Définition :**

Sous-agent opérationnel présent dans quasiment tout système agentique, chargé d'accomplir des tâches unitaires concrètes telles que la rédaction ou la génération de code `[SOURCE]`.

  

**Problème résolu :**

Exécuter efficacement des unités de travail atomiques sans avoir à porter la charge mentale de l'architecture globale du projet `[SOURCE]` `[ANALYSE]`.

  

**Pourquoi est-ce important ?**

Comme un développeur junior dans une équipe logicielle, le _Doer_ produit un travail fiable lorsqu'on lui fournit un périmètre borné et des spécifications précises `[SOURCE]`.

  

**Fonctionnement :**

  

1. Reçoit une sous-tâche précise issue du _Planner_ et éventuellement enrichie par le _Learner_ `[SOURCE]`.
    
2. Exécute la production (code source, texte, artefact structuré) `[SOURCE]`.
    
3. Transmet le livrable au _Critic_ ou au _Supervisor_ pour validation `[SOURCE]` `[ANALYSE]`.
    

**Mise en pratique :**

Isoler les tâches de génération (ex. : écrire un composant UI, une fonction métier ou un document) dans des appels dédiés recevant uniquement la spécification de l'étape en cours `[ANALYSE]`.

  

**Outils et technologies :**

LLM spécialisés en génération de code ou de texte (modèles rapides ou spécialisés code) `[SOURCE]` `[ANALYSE]`.

  

**Exemple concret :**

Dans l'agent d'application mobile, le _Doer_ écrit le code d'un écran ou d'un module spécifique après que les besoins et l'architecture ont été planifiés `[SOURCE]`.

  

**Bonnes pratiques :**

  

- Lui fournir des sous-tâches granulaires et vérifiables `[RECOMMANDATION]`.
    
- Ne jamais lui demander de concevoir l'architecture en même temps qu'il code `[ANALYSE]`.
    

**Limites et pièges :**

  

- Incapable de mener seul un projet complexe de bout en bout sans vision d'ensemble fournie par un _Planner_ `[SOURCE]`.
    

**À retenir :**

Le _Doer_ est la force de frappe d'exécution ; son efficacité dépend directement de la qualité du découpage amont `[SOURCE]` `[ANALYSE]`.

  

### 2.3 Rôle 2 : Le Planner (Planificateur)

**Définition :**

Sous-agent stratégique qui analyse la demande utilisateur, décompose un problème complexe en étapes plus petites, identifie les compétences/connaissances requises et produit un plan documenté — et _uniquement_ le plan `[SOURCE]`.

  

**Problème résolu :**

Empêcher le système de se lancer prématurément dans l'exécution (coding/génération) sans vision structurée, ce qui mène à des solutions incohérentes ou incomplètes `[SOURCE]` `[ANALYSE]`.

  

**Pourquoi est-ce important ?**

La planification multi-niveaux (besoins puis architecture) est le facteur le plus déterminant pour la cohérence d'un livrable logiciel complexe `[SOURCE]` `[ANALYSE]`.

  

**Fonctionnement :**

  

1. Ingère le prompt utilisateur et le contexte pertinent (éventuellement issu du _Learner_) `[SOURCE]`.
    
2. Décompose le problème en sous-problèmes séquencés `[SOURCE]`.
    
3. Identifie les compétences, outils et connaissances nécessaires à chaque étape `[SOURCE]`.
    
4. Produit un artefact de plan structuré sans exécuter les tâches `[SOURCE]`.
    

**Mise en pratique :**

Séparer explicitement la phase de planification de la phase d'exécution, voire utiliser plusieurs passes de planification successives (ex. : spécifications fonctionnelles puis architecture technique) `[SOURCE]`.

  

**Outils et technologies :**

Modèles de raisonnement (_thinking / reasoning models_) à forte capacité d'abstraction `[SOURCE]` `[ANALYSE]`.

  

**Exemple concret :**

Pour l'application mobile, le _Planner_ exécute deux plans distincts avant la première ligne de code : (1) un plan des exigences utilisateurs (_user requirements_), puis (2) un plan d'architecture applicative `[SOURCE]`.

  

**Bonnes pratiques :**

  

- Contraindre le _Planner_ à sortir un format structuré (JSON, checklist, graphe de dépendances) exploitable par l'orchestrateur `[RECOMMANDATION]`.
    
- Interdire au _Planner_ de commencer à coder dans sa réponse `[SOURCE]` `[ANALYSE]`.
    

**Limites et pièges :**

  

- Sur-planification rigide : si une étape échoue ou révèle une contrainte imprévue, un plan statique sans mécanisme de replanification bloque le workflow `[ANALYSE]`.
    

**À retenir :**

Le _Planner_ sépare la réflexion de l'action : il ne produit que la feuille de route et les prérequis de chaque étape `[SOURCE]`.

  

### 2.4 Rôle 3 : Le Tool Operator (Opérateur d'outils)

**Définition :**

Sous-agent dédié à l'interaction avec l'environnement externe via des outils (API, scripts Python discrets, services web), chargé de formuler des appels structurés avec les arguments requis et de renvoyer les résultats `[SOURCE]`.

  

**Problème résolu :**

Combler l'incapacité intrinsèque des LLM à exécuter du code déterministe, interroger des services temps réel ou agir sur des systèmes externes `[SOURCE]` `[ANALYSE]`.

  

**Pourquoi est-ce important ?**

C'est l'interface entre le raisonnement probabiliste du LLM et l'exécution déterministe du monde réel (bases de données, API, compilateurs, déploiement) `[ANALYSE]`.

  

**Fonctionnement :**

  

1. Reçoit une intention d'action nécessitant un outil externe `[SOURCE]` `[ANALYSE]`.
    
2. Sélectionne l'outil approprié et génère un appel structuré (_tool call_) contenant les arguments valides `[SOURCE]`.
    
3. Exécute l'appel auprès de l'API, du script Python ou du service web `[SOURCE]`.
    
4. Retourne les résultats structurés au reste de l'équipe `[SOURCE]`.
    

**Mise en pratique :**

Exposer des fonctions strictement typées (schémas JSON / Pydantic) et confier leur invocation à un sous-agent spécialisé dans le _function calling_ `[RECOMMANDATION]`.

  

**Outils et technologies :**

API REST/GraphQL, scripts Python isolés, services web, protocoles de tool calling (ex. : Function Calling natif, MCP) `[SOURCE]` `[RECOMMANDATION]`.

  

**Exemple concret :**

Exécuter un script Python de build/test ou appeler une API de store mobile pour publier l'application générée `[SOURCE]` `[ANALYSE]`.

  

**Bonnes pratiques :**

  

- Valider systématiquement les schémas d'arguments avant exécution `[RECOMMANDATION]`.
    
- Isoler l'exécution de code (sandbox/conteneur) pour éviter les effets de bord destructeurs `[RECOMMANDATION]`.
    

**Limites et pièges :**

  

- Un _Tool Operator_ peut lui-même nécessiter plusieurs appels LLM internes (c'est parfois un sous-agent autonome à part entière) `[SOURCE]`.
    
- Hallucination de paramètres ou échecs réseau non gérés `[ANALYSE]`.
    

**À retenir :**

Le _Tool Operator_ transforme des intentions abstraites en appels d'outils structurés et fiables, puis réinjecte leurs résultats dans le système `[SOURCE]`.

  

### 2.5 Rôle 4 : Le Learner (Apprenant / Chercheur)

**Définition :**

Sous-agent chargé de collecter des informations depuis le monde extérieur, d'en évaluer la pertinence et de les injecter dans les étapes de planification ou d'exécution `[SOURCE]`.

  

**Problème résolu :**

Dépasser les connaissances figées du pré-entraînement du LLM en intégrant des données fraîches, des tendances marché ou des bases documentaires privées `[SOURCE]` `[ANALYSE]`.

  

**Pourquoi est-ce important ?**

Un plan ou du code généré sans connaissance du contexte actuel (concurrence, attentes utilisateurs, documentation à jour) produit des solutions obsolètes ou hors sujet `[SOURCE]` `[ANALYSE]`.

  

**Fonctionnement :**

  

1. Interroge des sources externes (bases vectorielles, web, blogs, réseaux sociaux, bases de données) `[SOURCE]`.
    
2. Récupère des informations via un flux [[RAG]] (embeddings + recherche) **ou** via un mécanisme déterministe basé sur des règles (_rules-based retrieval_) `[SOURCE]`.
    
3. Filtre ce qui est réellement pertinent pour la tâche `[SOURCE]`.
    
4. Alimente le _Planner_ ou le _Doer_ avec ces éléments distillés `[SOURCE]`.
    

**Mise en pratique :**

Ne pas imposer de l'IA partout : utiliser un [[RAG]] lorsque la recherche est sémantique/non structurée, mais privilégier une récupération basée sur des règles (requête SQL, filtre API) lorsque la source est structurée `[SOURCE]` `[ANALYSE]`.

  

**Outils et technologies :**

Pipelines [[RAG]], modèles d'embeddings, bases vectorielles, connecteurs de données ou scripts de récupération basés sur des règles `[SOURCE]` `[ANALYSE]`.

  

**Exemple concret :**

Dans le projet d'application mobile, le _Learner_ analyse les applications concurrentes ainsi que les retours utilisateurs sur les blogs et réseaux sociaux pour déduire les fonctionnalités attendues `[SOURCE]`.

  

**Bonnes pratiques :**

  

- Distiller et filtrer les données avant de les transmettre aux autres agents pour éviter la pollution de contexte `[SOURCE]` `[ANALYSE]`.
    
- Privilégier la récupération par règles déterministes quand un LLM n'apporte aucune valeur ajoutée `[SOURCE]`.
    

**Limites et pièges :**

  

- Comme le _Tool Operator_, le _Learner_ peut constituer un agent autonome complexe (multiples appels LLM + embeddings + retrieval) `[SOURCE]`.
    
- Risque d'injection de bruit ou de données non fiables issues du web (prompt injection indirecte) `[ANALYSE]`.
    

**À retenir :**

Le _Learner_ est les yeux et les oreilles de l'équipe : il collecte, filtre la pertinence et alimente la planification comme l'exécution — en RAG ou par règles déterministes `[SOURCE]`.

  

### 2.6 Rôle 5 : Le Feedback / Critic (Critique / Évaluateur)

**Définition :**

Sous-agent d'évaluation franche chargé de vérifier la qualité des sorties, détecter les erreurs, exécuter des tests ou arbitrer entre plusieurs propositions concurrentes `[SOURCE]`.

  

**Problème résolu :**

Éliminer les hallucinations, les bugs silencieux et les réponses médiocres avant qu'ils ne se propagent en aval ou n'atteignent l'utilisateur `[SOURCE]` `[ANALYSE]`.

  

**Pourquoi est-ce important ?**

Les boucles de feedback internes sont le principal levier qui différencie un script fragile d'un système agentique robuste capable d'auto-correction `[SOURCE]` `[ANALYSE]`.

  

**Fonctionnement :**

Trois modes opératoires explicites `[SOURCE]` :

  

1. **Audit de véracité :** Relire les réponses générées pour détecter les hallucinations `[SOURCE]`.
    
2. **Assurance qualité (QA) :** Écrire et exécuter des tests QA sur le code produit par le _Doer_ `[SOURCE]`.
    
3. **Compétition saine (_Best-of-N_) :** Noter plusieurs sorties produites en parallèle par différents agents/tentatives et sélectionner la meilleure `[SOURCE]`.
    

**Mise en pratique :**

Brancher un _Critic_ en sortie du _Doer_ avec un seuil d'acceptation clair (ex. : tous les tests passent, score supérieur à un seuil) et une boucle de retour vers le _Doer_ en cas d'échec `[ANALYSE]` `[RECOMMANDATION]`.

  

**Outils et technologies :**

LLM-as-a-Judge, frameworks de tests automatisés (pytest, Jest, etc.) pilotés par un _Tool Operator_, grilles de scoring structurées `[ANALYSE]` `[RECOMMANDATION]`.

  

**Exemple concret :**

Le _Critic_ génère et lance des tests QA sur le code de l'application mobile, ou note trois architectures proposées pour retenir la plus solide `[SOURCE]`.

  

**Bonnes pratiques :**

  

- Combiner critique déterministe (tests unitaires, linters, compilateur) et critique sémantique (LLM-as-a-Judge) `[RECOMMANDATION]`.
    
- Imposer un nombre maximal d'itérations pour éviter les boucles de correction infinies `[RECOMMANDATION]`.
    

**Limites et pièges :**

  

- Un _Critic_ utilisant le même modèle et le même biais que le _Doer_ peut valider ses propres hallucinations `[ANALYSE]`.
    
- La compétition multi-candidats multiplie directement les coûts d'inférence `[ANALYSE]`.
    

**À retenir :**

Le _Critic_ transforme une génération unique en processus itératif orienté qualité via vérification d'hallucinations, tests QA et sélection compétitive `[SOURCE]`.

  

### 2.7 Rôle 6 : Le Supervisor (Superviseur)

**Définition :**

Sous-agent de contrôle opérationnel qui suit l'avancement des tâches et du projet global pour empêcher les blocages et diagnostiquer précisément les points de défaillance `[SOURCE]`.

  

**Problème résolu :**

Éviter qu'un sous-agent ne reste bloqué dans une boucle stérile ou qu'un échec intermédiaire ne fasse échouer silencieusement tout le workflow `[SOURCE]` `[ANALYSE]`.

  

**Pourquoi est-ce important ?**

Dans un système multi-étapes, la fiabilité globale chute exponentiellement si personne ne surveille l'état d'avancement et ne sait localiser les défaillances `[ANALYSE]`.

  

**Fonctionnement :**

Opère à deux niveaux de granularité `[SOURCE]` :

  

1. **Niveau tâche (_Task-level_) :** Intégré au sein de chaque rôle pour vérifier la progression locale de l'étape `[SOURCE]`.
    
2. **Niveau projet (_Project-level_) :** Vision macroscopique vérifiant qu'aucun rôle ne s'enlise et identifiant exactement quelle étape du pipeline a échoué `[SOURCE]`.
    

**Mise en pratique :**

Implémenter un état partagé (machine à états / graphe) où un superviseur contrôle le routage, les compteurs de tentatives (_retries_), les timeouts et les transitions d'erreur `[RECOMMANDATION]`.

  

**Outils et technologies :**

Orchestrateurs à états (ex. : LangGraph, machines à états déterministes, supervision par LLM routeur) et outils de tracing/observabilité `[RECOMMANDATION]`.

  

**Exemple concret :**

Si le _Doer_ échoue de façon répétée à corriger un bug remonté par le _Critic_, le _Supervisor_ détecte le blocage, identifie l'étape fautive (ex. : architecture incomplète) et réoriente vers le _Planner_ ou escalade l'erreur `[SOURCE]` `[ANALYSE]`.

  

**Bonnes pratiques :**

  

- Confier autant que possible les garde-fous durs (timeouts, budget max de tokens, nombre max de retries) à du code déterministe plutôt qu'au seul jugement d'un LLM `[RECOMMANDATION]`.
    

**Limites et pièges :**

  

- Un _Supervisor_ mal conçu devient un goulot d'étranglement central (_single point of failure_) et ajoute une surcharge d'appels LLM à chaque transition `[ANALYSE]`.
    

**À retenir :**

Le _Supervisor_ garantit la résilience du pipeline : il veille à la progression locale et globale, débloque les impasses et localise les pannes `[SOURCE]`.

  

### 2.8 Rôle 7 : Le Presenter (Présentateur)

**Définition :**

Sous-agent final chargé d'assembler les résultats produits par les différents membres de l'équipe et de les communiquer de manière claire et intelligible à l'utilisateur `[SOURCE]`.

  

**Problème résolu :**

Éviter de renvoyer à l'utilisateur des artefacts techniques bruts, fragmentés ou incompréhensibles issus des échanges internes entre sous-agents `[SOURCE]` `[ANALYSE]`.

  

**Pourquoi est-ce important ?**

La valeur perçue d'un système multi-agents dépend de sa capacité à restituer un livrable cohérent, transparent et actionnable `[ANALYSE]`.

  

**Fonctionnement :**

  

1. Collecte les sorties validées des autres rôles (exigences, code, résultats de tests) `[SOURCE]`.
    
2. Synthétise et structure le discours en fonction du public utilisateur `[SOURCE]` `[ANALYSE]`.
    
3. Restitue la réponse finale claire et complète `[SOURCE]`.
    

**Mise en pratique :**

Dédier un appel final avec un prompt axé sur la pédagogie, le formatage et la fidélité aux artefacts réellement produits `[RECOMMANDATION]`.

  

**Outils et technologies :**

Modèles excellant en synthèse, mise en forme structurée et communication naturelle `[ANALYSE]`.

  

**Exemple concret :**

Dans l'exemple mobile, le _Presenter_ résume les besoins utilisateurs établis, explique la base de code générée et son fonctionnement, et rend compte de l'application effectivement construite `[SOURCE]`.

  

**Bonnes pratiques :**

  

- Interdire au _Presenter_ d'inventer des fonctionnalités qui ne figurent pas dans les artefacts validés par le _Critic_ `[RECOMMANDATION]`.
    

**Limites et pièges :**

  

- Risque d'« enjolivement » : un _Presenter_ trop bavard peut masquer des échecs partiels ou des compromis techniques réels `[ANALYSE]`.
    

**À retenir :**

Le _Presenter_ est l'interface utilisateur de l'équipe : il unifie les contributions internes en un compte-rendu cohérent et exploitable `[SOURCE]`.

  

### 2.9 Le Pattern ReAct comme équipe minimale d'agents

**Définition :**

Modèle architectural combinant raisonnement et action en boucle (_Reasoning + Acting_), que l'intervenante déconstruit comme une combinaison spécifique de quatre rôles fondamentaux `[SOURCE]`.

  

**Problème résolu :**

Permettre à un agent de résoudre des problèmes nécessitant des interactions externes itératives sans construire immédiatement une architecture multi-agents lourde `[SOURCE]` `[ANALYSE]`.

  

**Pourquoi est-ce important ?**

Il constitue le point de départ standard (_starter pattern_) avant de passer à une équipe plus spécialisée lorsque la complexité et les exigences de fiabilité augmentent `[SOURCE]`.

  

**Fonctionnement :**

Correspondance directe établie dans la vidéo `[SOURCE]` :

  

1. **Reasoning** → rôle de **Planner** (réfléchir à la prochaine étape).
    
2. **Action** → rôle de **Tool Operator** (appeler un outil externe).
    
3. **Observe** → rôle de **Feedback / Critic** (observer et évaluer le retour de l'outil).
    
4. **Answer** → rôle de **Presenter** (formuler la réponse finale à l'utilisateur).
    

**Mise en pratique :**

Implémenter une boucle `Reason -> Act -> Observe` jusqu'à obtention des informations suffisantes, puis déclencher l'étape `Answer` `[SOURCE]` `[ANALYSE]`.

  

**Outils et technologies :**

Tout LLM supportant le tool calling + une boucle d'orchestration simple `[ANALYSE]`.

  

**Exemple concret :**

Un agent répondant à une question technique qui planifie une recherche (_Reasoning_), interroge une API de documentation (_Action_), vérifie si l'extrait répond à la question (_Observe_), puis rédige la réponse finale (_Answer_) `[ANALYSE]`.

  

**Bonnes pratiques :**

  

- Utiliser ReAct comme MVP pour valider le cas d'usage avant d'éclater les rôles en sous-agents distincts `[SOURCE]` `[RECOMMANDATION]`.
    

**Limites et pièges :**

  

- Lorsque le périmètre s'élargit et exige plus de cohérence sur des tâches variées, une simple boucle ReAct montre ses limites (planification trop superficielle, manque de spécialisation d'exécution et boucles de feedback insuffisantes) `[SOURCE]`.
    

**À retenir :**

ReAct est déjà une mini-équipe de 4 rôles ; c'est la rampe de lancement idéale avant d'étendre l'équipe pour gagner en qualité et en constance `[SOURCE]`.

  

### 2.10 Les 4 leviers d'optimisation d'un rôle

#### Levier 1 : Prompting (Instructions de rôle)

**Définition :**

Formulation d'instructions explicites transmises à un sous-agent pour guider son comportement, sa méthode de travail et sa réaction face aux obstacles `[SOURCE]`.

  

**Problème résolu :**

Compenser le manque d'autonomie ou d'initiative d'un modèle face aux cas limites et aux erreurs d'exécution `[SOURCE]` `[ANALYSE]`.

  

**Pourquoi est-ce important ?**

C'est le levier le plus rapide, le moins coûteux et le premier à actionner pour spécialiser un sous-agent `[ANALYSE]`.

  

**Fonctionnement :**

Injection d'un prompt système détaillant le rôle, les règles d'exécution et les stratégies de récupération d'erreur (ex. : _« si tu es bloqué, réessaie d'une autre manière »_) `[SOURCE]`.

  

**Mise en pratique :**

Rédiger un prompt système spécifique par rôle avec mission, contraintes, format de sortie attendu et politique de reprise sur erreur `[RECOMMANDATION]`.

  

**Outils et technologies :**

Templates de prompts versionnés, prompts système structurés `[RECOMMANDATION]`.

  

**Exemple concret :**

Indiquer explicitement dans le prompt d'un sous-agent : _« Si tu rencontres un blocage, réessaie et tente à nouveau »_ — exactement comme on coache un membre junior d'une équipe humaine `[SOURCE]`.

  

**Bonnes pratiques :**

  

- Versionner chaque prompt de rôle comme du code source et tester chaque modification sur un jeu d'évaluation `[RECOMMANDATION]`.
    

**Limites et pièges :**

  

- Un prompt seul ne peut pas compenser un modèle inadapté ou l'absence des bonnes données dans le contexte `[ANALYSE]`.
    

**À retenir :**

Le prompting est le briefing opérationnel de chaque équipier : clair, directif et incluant la gestion des blocages `[SOURCE]`.

  

#### Levier 2 : Model Selection (Sélection du modèle adapté)

**Définition :**

Choix délibéré d'un modèle d'IA distinct pour chaque rôle en fonction de ses caractéristiques intrinsèques, à l'image du recrutement du bon profil pour un poste `[SOURCE]`.

  

**Problème résolu :**

Éviter le gaspillage (utiliser un modèle lent/coûteux pour une tâche triviale) ou l'échec qualitatif (utiliser un modèle trop faible pour un raisonnement complexe) `[ANALYSE]`.

  

**Pourquoi est-ce important ?**

Tous les rôles n'ont pas les mêmes besoins cognitifs : planifier une architecture ne demande pas les mêmes capacités que formater une synthèse ou appeler une API `[SOURCE]` `[ANALYSE]`.

  

**Fonctionnement :**

Évaluation du modèle selon **5 critères explicites** `[SOURCE]` :

  

1. **Spécialisation du modèle** (code, appel d'outils, langage, etc.).
    
2. **Taille du modèle** (petit/rapide vs grand/puissant).
    
3. **Capacité de raisonnement** (modèle _thinking / reasoning_ ou standard).
    
4. **Persona** du modèle.
    
5. **Caractère** (_character_) du modèle.
    

**Mise en pratique :**

Assigner un modèle de raisonnement au _Planner_ et au _Critic_, un modèle spécialisé code au _Doer_, et un modèle rapide/précis en JSON au _Tool Operator_ `[RECOMMANDATION]`.

  

**Outils et technologies :**

Routeurs multi-modèles, catalogues de modèles (modèles reasoning, modèles légers/rapides, modèles spécialisés code) `[RECOMMANDATION]`.

  

**Exemple concret :**

Utiliser un modèle _thinking_ pour concevoir l'architecture de l'application mobile (_Planner_) et un modèle léger pour extraire et structurer les paramètres d'un appel d'API (_Tool Operator_) `[ANALYSE]` `[RECOMMANDATION]`.

  

**Bonnes pratiques :**

  

- Benchmarker plusieurs modèles par rôle sur des cas réels avant de figer le choix `[RECOMMANDATION]`.
    

**Limites et pièges :**

  

- Gérer plusieurs fournisseurs/modèles complexifie la gestion des clés API, des quotas, des formats de tool calling et de la facturation `[ANALYSE]`.
    

**À retenir :**

On ne « recrute » pas le même modèle pour tous les postes : spécialisation, taille, capacité de raisonnement, persona et caractère guident l'affectation `[SOURCE]`.

  

#### Levier 3 : Model Tuning (Fine-Tuning)

**Définition :**

Réentraînement partiel ou ajustement des poids d'un modèle à l'aide d'exemples positifs et négatifs illustrant ce à quoi ressemble la réussite sur une tâche donnée `[SOURCE]`.

  

**Problème résolu :**

Aligner durablement un modèle sur un comportement métier très spécifique lorsque le prompting et la sélection de modèle ne suffisent plus `[ANALYSE]`.

  

**Pourquoi est-ce important ?**

Il permet d'ancrer des standards de qualité ou des formats complexes directement dans les poids du modèle, réduisant potentiellement la taille des prompts et améliorant la constance `[ANALYSE]`.

  

**Fonctionnement :**

  

1. Constitution par des humains d'un jeu de données de vérité terrain (_ground-truth dataset_) contenant de nombreux exemples de **bonnes et mauvaises** réalisations `[SOURCE]`.
    
2. Allocation de ressources de calcul pour réentraîner/fine-tuner le modèle et modifier ses poids vers le comportement cible `[SOURCE]`.
    

**Mise en pratique :**

Collecter les traces de production validées/rejetées par le _Critic_ et des experts humains, puis lancer un fine-tuning (SFT / DPO) sur un modèle plus petit dédié à ce rôle précis `[RECOMMANDATION]`.

  

**Outils et technologies :**

Pipelines de fine-tuning supervisé (SFT) ou d'alignement par préférences (DPO — exploitant précisément les bons et mauvais exemples), infrastructure GPU `[ANALYSE]` `[RECOMMANDATION]`.

  

**Exemple concret :**

Fine-tuner un modèle de _Critic_ ou de _Tool Operator_ sur des centaines d'exemples annotés de bons et mauvais appels d'outils ou d'audits QA `[SOURCE]` `[ANALYSE]`.

  

**Bonnes pratiques :**

  

- N'y recourir qu'après avoir épuisé Prompting, Context Engineering et Model Selection `[RECOMMANDATION]`.
    

**Limites et pièges :**

  

- **Très gourmand en ressources** sur deux plans simultanés : ressources **humaines** (création d'un dataset ground-truth volumineux) et ressources **computationnelles** (entraînement des poids) `[SOURCE]`.
    
- Risque de dette de maintenance lorsque les modèles de base évoluent rapidement `[ANALYSE]`.
    

**À retenir :**

Le _Model Tuning_ est l'arme lourde de spécialisation : puissant grâce aux bons et mauvais exemples, mais coûteux en temps humain et en calcul `[SOURCE]`.

  

#### Levier 4 : Context Engineering (Gestion du contexte)

**Définition :**

Sélection rigoureuse des systèmes, fichiers, bases de données et sources d'information fournis à chaque sous-agent, à l'image de l'onboarding ciblé d'un nouvel employé `[SOURCE]`.

  

**Problème résolu :**

Éviter deux écueils symétriques : priver un agent des informations indispensables à sa tâche, ou le noyer sous des données superflues qui le distraient et dégradent ses performances `[SOURCE]`.

  

**Pourquoi est-ce important ?**

Même avec de grandes fenêtres de contexte, le bruit informationnel provoque des distractions, des incohérences et une hausse inutile des coûts `[SOURCE]` `[ANALYSE]`.

  

**Fonctionnement :**

  

1. Identifier pour chaque rôle les accès strictement nécessaires (fichiers, bases de données, outils, abonnements/flux) `[SOURCE]`.
    
2. Exclure activement tout ce qui relève de la distraction pour ce rôle spécifique `[SOURCE]`.
    
3. Injecter dynamiquement uniquement le sous-ensemble pertinent à chaque étape `[ANALYSE]`.
    

**Mise en pratique :**

Donner au _Doer_ uniquement la spécification de son module et les interfaces des fichiers dépendants, jamais l'historique complet des recherches marketing du _Learner_ `[RECOMMANDATION]`.

  

**Outils et technologies :**

Isolation d'état par sous-agent, gestionnaires de mémoire/contexte, filtres [[RAG]], résumeurs intermédiaires `[RECOMMANDATION]`.

  

**Exemple concret :**

Lors de l'onboarding du _Doer_ mobile, lui donner accès au schéma d'architecture validé et au dépôt cible, sans le surcharger avec les fils bruts des réseaux sociaux collectés par le _Learner_ `[SOURCE]` `[ANALYSE]`.

  

**Bonnes pratiques :**

  

- Appliquer le principe du **moindre contexte nécessaire** (_least-context principle_) à chaque rôle `[RECOMMANDATION]`.
    

**Limites et pièges :**

  

- Un contexte trop agressivement tronqué fait perdre des contraintes critiques (ex. : exigences de sécurité ou dépendances inter-modules) `[ANALYSE]`.
    

**À retenir :**

Le contexte est l'onboarding de l'agent : choisir ce qu'on _exclut_ comme distraction est aussi important que ce qu'on inclut `[SOURCE]`.

  

### 2.11 Stratégie de montée en charge incrémentale (Analogie Startup)

**Définition :**

Méthode de construction évolutive consistant à démarrer avec une équipe minimale de quelques rôles clés pour livrer rapidement une solution fonctionnelle, puis à recruter progressivement des rôles spécialisés `[SOURCE]`.

  

**Problème résolu :**

Éviter la paralysie par sur-ingénierie au démarrage tout en gardant une architecture capable de gagner en qualité et en fiabilité à grande échelle `[SOURCE]` `[ANALYSE]`.

  

**Pourquoi est-ce important ?**

Les besoins réels en spécialisation (là où le système échoue ou manque de précision) n'apparaissent clairement qu'une fois une première version confrontée à des cas réels `[ANALYSE]`.

  

**Fonctionnement :**

  

1. **Phase MVP (Startup naissante) :** Assembler 2 à 4 rôles clés (ex. : pattern ReAct) pour résoudre un problème simple et obtenir vite un résultat qui marche `[SOURCE]`.
    
2. **Observation des faiblesses :** Repérer les bugs récurrents, angles morts et manques de finition `[SOURCE]`.
    
3. **Phase Scale-up :** Ajouter des rôles dédiés (_Learner_, _Critic_, _Supervisor_, double _Planner_) pour combler chaque faiblesse identifiée `[SOURCE]`.
    

**Mise en pratique :**

Commencer par un agent unique avec outils, puis extraire un _Planner_ quand les tâches deviennent multi-étapes, puis ajouter un _Critic_ dès que les erreurs de qualité apparaissent `[RECOMMANDATION]`.

  

**Outils et technologies :**

Architecture modulaire à agents découplés + évaluation continue `[RECOMMANDATION]`.

  

**Exemple concret :**

Passer d'une simple boucle ReAct à l'équipe complète de 7 rôles pour générer une application mobile fiable et testée `[SOURCE]`.

  

**Bonnes pratiques :**

  

- Ne créer un nouveau sous-agent que lorsqu'une défaillance mesurable justifie sa séparation `[RECOMMANDATION]`.
    

**Limites et pièges :**

  

- Si le MVP initial est codé de manière trop monolithique, le découpage ultérieur en sous-agents exige un refactoring coûteux `[ANALYSE]`.
    

**À retenir :**

Lancez petit comme une startup, mesurez les faiblesses, puis spécialisez l'équipe d'agents là où la qualité l'exige `[SOURCE]`.

  

## 3. ⚙️ Déconstruction des techniques et workflows

### 3.1 Workflow 1 : Pipeline Multi-Agents de Développement d'Application Mobile

1. **Objectif du workflow :** Transformer un prompt utilisateur de haut niveau en une application mobile spécifiée, architecturée, codée, testée, publiée et expliquée à l'utilisateur `[SOURCE]`.
    
2. **Architecture générale :** Pipeline séquentiel augmenté de boucles de rétroaction (feedback loop _Doer ↔ Critic_) et d'une couche transverse de supervision (_Supervisor_) `[SOURCE]` `[ANALYSE]`.
    
3. **Composants nécessaires :** `Learner`, `Planner` (en 2 phases), `Doer`, `Tool Operator`, `Critic`, `Supervisor`, `Presenter` `[SOURCE]`.
    
4. **Rôle de chaque composant :**
    
    - `Learner` : veille concurrentielle et extraction des besoins utilisateurs (blogs, réseaux sociaux) `[SOURCE]`.
        
    - `Planner` : rédaction des spécifications utilisateurs puis conception de l'architecture applicative `[SOURCE]`.
        
    - `Doer` : génération du code source par étapes unitaires `[SOURCE]`.
        
    - `Tool Operator` : exécution des outils externes (build, lancement des tests, API de publication) `[SOURCE]` `[ANALYSE]`.
        
    - `Critic` : détection d'hallucinations, écriture/exécution de tests QA, sélection compétitive de la meilleure implémentation `[SOURCE]`.
        
    - `Supervisor` : suivi de progression au niveau tâche et projet, détection des blocages et localisation des pannes `[SOURCE]`.
        
    - `Presenter` : synthèse des exigences, explication du code produit et rapport final à l'utilisateur `[SOURCE]`.
        
5. **Interactions entre les composants :** Le `Learner` alimente le `Planner` ; le `Planner` distribue les tâches au `Doer` ; le `Doer` soumet son code au `Critic` (qui s'appuie sur le `Tool Operator` pour exécuter les tests) ; en cas d'échec, le `Critic` renvoie un feedback au `Doer` ; le `Supervisor` surveille chaque transition et arbitre les blocages ; enfin, le `Tool Operator` publie et le `Presenter` synthétise `[SOURCE]` `[ANALYSE]`.
    
6. **Données échangées :** Prompt utilisateur → Rapport d'insights marché → Document d'exigences → Plan d'architecture → Code source → Rapport QA/scores → Statut de publication → Rapport final utilisateur `[SOURCE]` `[ANALYSE]`.
    
7. **Outils utilisés :** Sources externes/RAG ou rules-based retrieval, environnement d'exécution Python/build/QA, API de publication `[SOURCE]` `[ANALYSE]`.
    
8. **Instructions / prompts nécessaires :** Un prompt système dédié par rôle + consignes de résilience (_« si bloqué, réessaie »_) + critères d'acceptation pour le `Critic` `[SOURCE]` `[RECOMMANDATION]`.
    
9. **Ordre logique des opérations :**
    
    1. Réception du prompt utilisateur par le système.
        
    2. Collecte de contexte externe par le `Learner` (concurrence, attentes utilisateurs).
        
    3. **Planification Phase A (`Planner`) :** génération du cahier des exigences utilisateurs.
        
    4. **Planification Phase B (`Planner`) :** conception de l'architecture technique de l'app.
        
    5. **Exécution itérative (`Doer`) :** génération du code module par module selon le plan.
        
    6. **Contrôle qualité (`Critic` + `Tool Operator`) :** revue d'hallucinations, écriture et exécution des tests QA (ou scoring de variantes concurrentes).
        
    7. **Boucle de correction :** si les tests échouent, renvoi au `Doer` avec le diagnostic ; contrôle par le `Supervisor` pour éviter les blocages infinis.
        
    8. **Publication (`Tool Operator`) :** appel des API/scripts de déploiement.
        
    9. **Restitution (`Presenter`) :** résumé des besoins, explication du code et présentation de l'app livrée.
        
10. **Conditions de réussite :** Séparation stricte planification/exécution, contexte filtré par rôle, tests QA exécutables, détection précoce des blocages par le `Supervisor` `[SOURCE]` `[ANALYSE]`.
    
11. **Problèmes potentiels :** Boucle infinie `Doer ↔ Critic`, dérive par rapport aux exigences initiales, échec silencieux d'un outil externe, explosion du coût en tokens `[ANALYSE]`.
    
12. **Possibilités d'amélioration :** Validation humaine (_Human-in-the-Loop_) entre le plan d'architecture et le codage, parallélisation de plusieurs `Doers` sur des modules indépendants, cache sémantique des recherches du `Learner` `[RECOMMANDATION]`.
    

Extrait de code

```
flowchart TD
    U["Utilisateur (Prompt initial)"] --> L["Learner (RAG / Rules-based : concurrence & besoins)"]
    L --> P1["Planner - Phase 1 (Exigences utilisateurs)"]
    P1 --> P2["Planner - Phase 2 (Architecture de l'application)"]
    P2 --> D["Doer (Generation de code par etapes)"]
    D --> C["Critic (Revue hallucinations, Tests QA, Scoring)"]
    C -->|"Execution tests"| TO1["Tool Operator (Execution Python / QA)"]
    TO1 -->|"Resultats tests"| C
    C -->|"Echec QA / Feedback"| D
    C -->|"Validation OK"| TO2["Tool Operator (API de publication)"]
    TO2 --> PR["Presenter (Synthese besoins, code et app livree)"]
    PR --> U

    SUP["Supervisor (Suivi tache & projet, detection blocages)"] -.->|"Supervise"| P1
    SUP -.->|"Supervise"| D
    SUP -.->|"Supervise"| C
    SUP -.->|"Replanification si blocage"| P2
```

Extrait de code

```
sequenceDiagram
    participant User as Utilisateur
    participant Learner as Learner
    participant Planner as Planner
    participant Doer as Doer
    participant Critic as Critic
    participant Tool as Tool Operator
    participant Sup as Supervisor
    participant Pres as Presenter

    User->>Learner: Prompt d'application mobile
    Learner->>Planner: Insights concurrents & besoins filtres
    Planner->>Planner: Etape 1 : Exigences -> Etape 2 : Architecture
    Planner->>Doer: Plan d'architecture & taches unitaires

    loop Boucle Qualite (controle par Supervisor)
        Doer->>Critic: Code genere
        Critic->>Tool: Executer suite de tests QA
        Tool-->>Critic: Resultats execution
        alt Echec tests ou hallucination
            Critic-->>Doer: Feedback cible
            Sup-->>Sup: Verifier compteur & absence de blocage
        else Succes QA
            Critic->>Tool: Lancer publication
        end
    end

    Tool-->>Pres: Confirmation & artefacts finaux
    Pres-->>User: Resume exigences + explication codebase + app livree
```

### 3.2 Workflow 2 : Le Pattern ReAct déconstruit en équipe minimale

1. **Objectif du workflow :** Résoudre une tâche nécessitant réflexion et accès à des outils externes à l'aide d'une équipe minimale de 4 rôles `[SOURCE]`.
    
2. **Architecture générale :** Boucle fermée `Planner (Reason) -> Tool Operator (Act) -> Critic (Observe)` suivie d'une sortie `Presenter (Answer)` `[SOURCE]`.
    
3. **Composants nécessaires :** `Planner`, `Tool Operator`, `Critic`, `Presenter` `[SOURCE]`.
    
4. **Rôle de chaque composant :** Voir correspondance exacte en Section 2.9 `[SOURCE]`.
    
5. **Interactions entre les composants :** Le raisonnement décide quelle action appeler ; l'action exécute l'outil ; l'observation critique le résultat pour décider soit de boucler vers un nouveau raisonnement, soit de passer à la réponse finale `[SOURCE]` `[ANALYSE]`.
    
6. **Données échangées :** État de raisonnement (Thought) → Appel structuré (Action/Arguments) → Sortie d'outil analysée (Observation) → Réponse utilisateur (Answer) `[SOURCE]` `[ANALYSE]`.
    
7. **Outils utilisés :** Un ou plusieurs outils externes (API, recherche, code Python) `[SOURCE]`.
    
8. **Instructions / prompts nécessaires :** Prompt ReAct structurant la boucle Pensée / Action / Observation + critère d'arrêt `[ANALYSE]`.
    
9. **Ordre logique des opérations :**
    
    1. Réception de la requête utilisateur.
        
    2. **Reasoning (`Planner`) :** analyser ce qui manque et planifier le prochain appel d'outil.
        
    3. **Action (`Tool Operator`) :** formuler et exécuter l'appel d'outil structuré.
        
    4. **Observe (`Critic`) :** examiner le retour de l'outil, détecter erreurs ou manques ; si incomplet, retour à l'étape 2.
        
    5. **Answer (`Presenter`) :** synthétiser toutes les observations validées en réponse finale.
        
10. **Conditions de réussite :** Outils aux schémas clairs, bonne gestion des erreurs d'outils dans l'étape _Observe_, limite stricte d'itérations `[RECOMMANDATION]`.
    
11. **Problèmes potentiels :** Dérive du raisonnement sur des tâches trop longues, absence de plan global multi-étapes robuste, saturation progressive de la fenêtre de contexte par les observations accumulées `[SOURCE]` `[ANALYSE]`.
    
12. **Possibilités d'amélioration :** Compresser l'historique d'observations à chaque tour, ajouter un `Supervisor` pour interrompre les boucles stériles, ou éclater en équipe complète dès que la variété des tâches augmente `[SOURCE]` `[RECOMMANDATION]`.
    

Extrait de code

```
flowchart LR
    Q["Requete Utilisateur"] --> R["Reasoning (Role : Planner)"]
    R --> A["Action (Role : Tool Operator)"]
    A --> O["Observe (Role : Feedback / Critic)"]
    O -->|"Information incomplete ou erreur"| R
    O -->|"Resultat suffisant et valide"| P["Answer (Role : Presenter)"]
    P --> OUT["Reponse Finale"]
```

### 3.3 Workflow 3 : Escalade d'optimisation d'un sous-agent (4 leviers)

1. **Objectif du workflow :** Rendre un sous-agent individuel progressivement plus fiable tout en maîtrisant les coûts humains et computationnels `[SOURCE]` `[ANALYSE]`.
    
2. **Architecture générale :** Stratégie d'optimisation par paliers de complexité croissante `[ANALYSE]` `[RECOMMANDATION]`.
    
3. **Composants nécessaires :** Prompt système, gestionnaire de contexte, registre de modèles, pipeline de fine-tuning `[SOURCE]` `[ANALYSE]`.
    
4. **Rôle de chaque composant :** Le Prompting cadre la tâche ; le Context Engineering élimine le bruit et fournit les bons accès ; la Model Selection aligne la capacité cognitive ; le Model Tuning ancre le comportement dans les poids `[SOURCE]`.
    
5. **Interactions entre les composants :** Chaque levier est testé et mesuré avant de passer au levier suivant plus coûteux `[RECOMMANDATION]`.
    
6. **Données échangées :** Métriques de qualité du rôle (taux de succès, erreurs de format, hallucinations) + datasets d'exemples bons/mauvais `[SOURCE]` `[RECOMMANDATION]`.
    
7. **Outils utilisés :** Banc d'évaluation, gestionnaire de prompts, API multi-modèles, pipeline de fine-tuning `[RECOMMANDATION]`.
    
8. **Instructions / prompts nécessaires :** Consignes claires incluant la gestion des blocages (_retry_) `[SOURCE]`.
    
9. **Ordre logique des opérations :**
    
    1. **Palier 1 — Prompting :** affiner les instructions du rôle et les règles de reprise sur erreur `[SOURCE]`.
        
    2. **Palier 2 — Context Engineering :** auditer les accès (fichiers, BDD, outils) pour fournir le strict nécessaire et supprimer les distractions `[SOURCE]`.
        
    3. **Palier 3 — Model Selection :** tester un modèle mieux aligné sur la spécialisation, la taille, la capacité _thinking/reasoning_, la persona et le caractère requis `[SOURCE]`.
        
    4. **Palier 4 — Model Tuning :** uniquement si les paliers 1 à 3 plafonnent, bâtir un dataset _ground-truth_ (bons et mauvais exemples) et fine-tuner les poids du modèle `[SOURCE]` `[RECOMMANDATION]`.
        
10. **Conditions de réussite :** Disposer de critères d'évaluation mesurables à chaque palier pour prouver que le changement améliore réellement le rôle `[RECOMMANDATION]`.
    
11. **Problèmes potentiels :** Passer trop tôt au fine-tuning (investissement massif inutile) alors qu'un nettoyage de contexte ou un changement de modèle aurait suffi `[SOURCE]` `[ANALYSE]`.
    
12. **Possibilités d'amélioration :** Automatiser la collecte des bons et mauvais exemples à partir des logs du `Critic` en production pour préparer le terrain si un fine-tuning devient nécessaire `[RECOMMANDATION]`.
    

Extrait de code

```
flowchart TD
    START["Sous-agent sous-performant"] --> L1["1. Prompting (Instructions claires + gestion des blocages)"]
    L1 --> E1{"Performance suffisante ?"}
    E1 -->|"Oui"| DONE["Deployer en production"]
    E1 -->|"Non"| L2["2. Context Engineering (Bons fichiers/BDD, retirer distractions)"]
    L2 --> E2{"Performance suffisante ?"}
    E2 -->|"Oui"| DONE
    E2 -->|"Non"| L3["3. Model Selection (Specialisation, taille, reasoning, persona)"]
    L3 --> E3{"Performance suffisante ?"}
    E3 -->|"Oui"| DONE
    E3 -->|"Non"| L4["4. Model Tuning (Dataset ground-truth bons/mauvais exemples + GPU)"]
    L4 --> DONE
```

## 4. 🛠️ Extraction technique et ressources

### Outils et plateformes

- **IBM watsonx (mentionné en description de la vidéo)** `[SOURCE]` : Écosystème IA d'IBM cité dans le cadre de la certification _watsonx AI Assistant Engineer_. Utile en contexte entreprise IBM ; les concepts de la vidéo restent totalement agnostiques des fournisseurs `[ANALYSE]`.
    
- **Services web, API externes, bases de données et systèmes de fichiers** `[SOURCE]` : Cités de façon générique comme cibles du _Tool Operator_ et du _Context Engineering_.
    

### Technologies et frameworks

- **RAG (Retrieval-Augmented Generation) & Embeddings** `[SOURCE]` : Mentionnés comme implémentation typique du rôle _Learner_ pour récupérer des connaissances externes pertinentes.
    
- **Rules-based Information Retrieval** `[SOURCE]` : Alternative non-IA au RAG pour le _Learner_, à privilégier lorsque des règles déterministes suffisent.
    
- **Scripts Python discrets** `[SOURCE]` : Mentionnés comme exemples d'outils exécutables par le _Tool Operator_.
    
- **Pattern ReAct** `[SOURCE]` : Architecture de référence combinant _Reasoning_, _Action_, _Observe_ et _Answer_.
    
- **Frameworks d'orchestration non cités dans la vidéo** `[À VÉRIFIER]` / `[RECOMMANDATION]` : La vidéo ne cite aucun framework spécifique (ex. : LangGraph, CrewAI, AutoGen, OpenAI Agents SDK, Google ADK). Les concepts s'appliquent directement dans n'importe lequel d'entre eux.
    

### Agents IA et modèles

- **LLM autonomes (Standalone LLMs)** `[SOURCE]` : Limités à leur pré-entraînement pour les tâches complexes.
    
- **Modèles de raisonnement (_Thinking / Reasoning Models_) vs modèles standards** `[SOURCE]` : Distinction explicite pour la sélection par rôle (ex. : _Planner_ vs tâches d'exécution simples).
    
- **Critères de sélection multi-modèles** `[SOURCE]` : Spécialisation, taille, capacité de raisonnement, persona, caractère.
    
- **Modèles fine-tunés** `[SOURCE]` : Modèles dont les poids sont modifiés à partir d'un dataset _ground-truth_ (exemples positifs et négatifs).
    

### Commandes et configurations

> [!warning] Transparence source
> 
> Aucune commande terminal, fichier de configuration ou script CLI n'est montré dans la vidéo `[SOURCE]`. Des configurations concrètes sont proposées en Section 5 sous forme de compléments reproductibles `[RECOMMANDATION]`.
> 
>   

### Prompts et instructions

- **Pattern de résilience explicite `[SOURCE]` :**
    
    - _Principe cité :_ Instruire explicitement un sous-agent à réessayer en cas de blocage (_« if you get stuck, retry and try again »_).
        
    - _Objectif :_ Éviter l'abandon prématuré face à une erreur d'outil ou une impasse logique `[ANALYSE]`.
        
- **Prompts de rôle structurés `[RECOMMANDATION]` :** Voir Section 5 pour des modèles complets prêts à l'emploi pour chaque archétype.
    

### Code et implémentation

> [!warning] Transparence source
> 
> Aucun extrait de code n'est affiché dans la vidéo `[SOURCE]`. L'architecture logicielle complète et exécutable permettant de reproduire fidèlement les 7 rôles et les boucles de feedback est construite dans la Section 5 `[RECOMMANDATION]`.
> 
>   

### Ressources externes

|**Ressource**|**Lien**|**Statut**|**Utilité et cas d'usage**|
|---|---|---|---|
|**Vidéo originale (IBM Technology)**|`[http://www.youtube.com/watch?v=kqj22mWIdjU](http://www.youtube.com/watch?v=kqj22mWIdjU)`|`[SOURCE]`|Présentation complète des 7 rôles, du mapping ReAct et des 4 leviers d'optimisation.|
|**Guide IBM : How To Build an AI Agent**|`[https://ibm.biz/BdpZBD](https://ibm.biz/BdpZBD)`|`[SOURCE]`|Approfondissement éditorial officiel d'IBM sur la construction d'un agent IA (contenu exact de la page `[À VÉRIFIER]`).|
|**Certification watsonx AI Assistant Engineer**|`[https://ibm.biz/BdpZBd](https://ibm.biz/BdpZBd)`|`[SOURCE]`|Parcours de certification IBM (code promotionnel `IBMTechYT20` pour -20 % mentionné en description, validité `[À VÉRIFIER]`).|
|**Newsletter mensuelle IBM AI**|`[https://ibm.biz/BdpZBR](https://ibm.biz/BdpZBR)`|`[SOURCE]`|Veille mensuelle sur les actualités IA d'IBM.|

## 5. 🛠️ Guide de reproduction pratique

> [!info] Distinction Source vs Complément technique
> 
> Les **rôles**, leurs **responsabilités**, la **boucle Critic/Supervisor** et la **séparation des contextes** proviennent directement de la vidéo `[SOURCE]`. L'implémentation Python concrète, les dataclasses et la structure de fichiers ci-dessous sont des **compléments techniques** `[RECOMMANDATION]` conçus pour rendre la stratégie immédiatement reproductible sans dépendance propriétaire lourde.
> 
>   

### 🎯 Objectif

Construire en Python un orchestrateur multi-agents modulaire et exécutable qui implémente fidèlement l'équipe complète (7 rôles : `Learner`, `Planner`, `Doer`, `Tool Operator`, `Critic`, `Supervisor`, `Presenter`) avec configuration par rôle (prompt, modèle, contexte isolé) sur une version miniature et testable du cas d'usage : générer, tester et livrer un module Python (ex. : calculateur de budget / mini-service backend).

  

### 📋 Prérequis

- **Connaissances :** Python 3.11+, typage (`dataclasses`), JSON, appels d'API LLM (format OpenAI, Gemini ou Anthropic).
    
- **Logiciels :** Python 3.11+, `venv` ou `uv`, un terminal.
    
- **Dépendances :** `pydantic` (validation de schémas) et le SDK LLM de votre choix (ex. : `google-genai`, `anthropic` ou `openai`).
    
- **Accès :** Une clé API LLM (idéalement accès à un modèle _reasoning_ pour le `Planner`/`Critic` et un modèle rapide pour le `Doer`/`Tool Operator`).
    

### 🏗️ Architecture

Plaintext

```
agent-team-lab/
├── config/
│   └── roles.py          # Levier 1 (Prompts) + Levier 2 (Model Selection) + Levier 4 (Context policy)
├── core/
│   ├── state.py          # État partagé et artefacts typés (isolation du contexte)
│   ├── llm_client.py     # Adaptateur multi-modèles unifié
│   └── tools.py          # Outils déterministes sécurisés (Tool Operator)
├── agents/
│   ├── learner.py        # Récupération rules-based / RAG
│   ├── planner.py        # Double planification (exigences -> architecture)
│   ├── doer.py           # Exécution unitaire (génération de code)
│   ├── critic.py         # Revue + exécution QA + scoring
│   ├── supervisor.py     # Contrôle task-level & project-level (retries, blocages)
│   └── presenter.py      # Synthèse finale utilisateur
└── main.py               # Point d'entrée orchestré
```

### 📝 Étapes d'implémentation

#### Étape 1 — Initialiser l'environnement et définir l'état partagé isolé `[RECOMMANDATION]`

- **Objectif :** Créer la structure de données qui transporte uniquement le contexte utile à chaque rôle (Levier 4 : Context Engineering `[SOURCE]`).
    
- **Actions :** Initialiser le dossier projet, créer un environnement virtuel et créer `core/state.py`.
    
- **Commandes :**
    

Bash

```
mkdir agent-team-lab && cd agent-team-lab
python -m venv .venv
# Linux/macOS : source .venv/bin/activate
# Windows PowerShell : .\.venv\Scripts\Activate.ps1
pip install pydantic pytest
```

- **Fichier à créer (`core/state.py`) :**
    

Python

```
from dataclasses import dataclass, field
from typing import Any

@dataclass
class AgentTeamState:
    user_prompt: str
    research_notes: list[str] = field(default_factory=list)
    requirements_plan: str = ""
    architecture_plan: str = ""
    generated_code: str = ""
    generated_tests: str = ""
    qa_passed: bool = False
    critic_feedback: list[str] = field(default_factory=list)
    attempts: int = 0
    max_attempts: int = 3
    failed_step: str | None = None
    final_presentation: str = ""

    def context_for(self, role: str) -> dict[str, Any]:
        """Levier 4 (Context Engineering) : fournit uniquement le contexte utile au rôle."""
        policies = {
            "learner": {"user_prompt": self.user_prompt},
            "planner_req": {
                "user_prompt": self.user_prompt,
                "research_notes": self.research_notes,
            },
            "planner_arch": {"requirements_plan": self.requirements_plan},
            "doer": {
                "architecture_plan": self.architecture_plan,
                "latest_feedback": self.critic_feedback[-1] if self.critic_feedback else "",
            },
            "critic": {
                "requirements_plan": self.requirements_plan,
                "generated_code": self.generated_code,
            },
            "presenter": {
                "requirements_plan": self.requirements_plan,
                "generated_code": self.generated_code,
                "qa_passed": self.qa_passed,
            },
        }
        return policies[role]
```

- **Résultat attendu :** Un objet d'état qui empêche la pollution de contexte entre sous-agents.
    
- **Vérification :** Vérifier que `state.context_for("doer")` ne contient jamais `research_notes` (les données brutes du `Learner`).
    

#### Étape 2 — Configurer la matrice Rôles / Modèles / Prompts `[RECOMMANDATION]`

- **Objectif :** Appliquer les Leviers 1 (_Prompting_) et 2 (_Model Selection_) `[SOURCE]` de façon déclarative.
    
- **Fichier à créer (`config/roles.py`) :**
    

Python

```
from dataclasses import dataclass

@dataclass(frozen=True)
class RoleConfig:
    name: str
    model: str
    system_prompt: str
    temperature: float = 0.2

ROLE_CONFIGS = {
    "planner": RoleConfig(
        name="Planner",
        model="reasoning-model",  # Remplacer par votre modèle reasoning (ex: gemini-2.5-pro / claude-sonnet)
        system_prompt=(
            "Tu es le Planner. Décompose le problème en étapes claires et documentées. "
            "Produis UNIQUEMENT le plan structuré. Ne génère aucun code."
        ),
        temperature=0.2,
    ),
    "doer": RoleConfig(
        name="Doer",
        model="coding-fast-model",  # Modèle spécialisé code / rapide
        system_prompt=(
            "Tu es le Doer. Implémente strictement le module demandé à partir du plan "
            "d'architecture et du dernier feedback QA. Si une contrainte te bloque, "
            "réessaie une approche plus simple respectant les exigences."
        ),
        temperature=0.1,
    ),
    "critic": RoleConfig(
        name="Critic",
        model="reasoning-model",
        system_prompt=(
            "Tu es le Critic. Sois direct et rigoureux : détecte toute hallucination ou "
            "écart aux exigences, écris des tests pytest pertinents et retourne un verdict "
            "structuré PASS ou FAIL avec des correctifs actionnables."
        ),
        temperature=0.0,
    ),
    "presenter": RoleConfig(
        name="Presenter",
        model="general-fast-model",
        system_prompt=(
            "Tu es le Presenter. Synthétise les exigences réalisées, explique la structure "
            "du code produit et résume le résultat des tests de manière claire pour l'utilisateur."
        ),
        temperature=0.3,
    ),
}
```

- **Résultat attendu :** Chaque rôle dispose d'une configuration indépendante et facilement testable.
    
- **Vérification :** Importer `ROLE_CONFIGS` dans Python et confirmer qu'aucune erreur de syntaxe n'est levée.
    

#### Étape 3 — Implémenter le Tool Operator déterministe `[RECOMMANDATION]`

- **Objectif :** Isoler l'exécution de code / tests dans un outil structuré avec gestion d'erreurs et timeout (rôle _Tool Operator_ `[SOURCE]`).
    
- **Fichier à créer (`core/tools.py`) :**
    

Python

```
import subprocess
import tempfile
from pathlib import Path

def run_pytest_tool(source_code: str, test_code: str, timeout_sec: int = 10) -> dict:
    """Outil discret Python exécutant le code généré contre les tests QA du Critic."""
    with tempfile.TemporaryDirectory() as tmpdir:
        tmp = Path(tmpdir)
        (tmp / "app_module.py").write_text(source_code, encoding="utf-8")
        (tmp / "test_app.py").write_text(test_code, encoding="utf-8")

        try:
            proc = subprocess.run(
                ["pytest", "-q"],
                cwd=tmp,
                capture_output=True,
                text=True,
                timeout=timeout_sec,
            )
            return {
                "passed": proc.returncode == 0,
                "stdout": proc.stdout,
                "stderr": proc.stderr,
            }
        except subprocess.TimeoutExpired:
            return {"passed": False, "stdout": "", "stderr": "Timeout dépassé lors des tests."}
```

- **Résultat attendu :** Une exécution reproductible et bornée dans le temps qui renvoie un dictionnaire structuré au `Critic`.
    
- **Vérification :** Appeler `run_pytest_tool("def add(a,b): return a+b", "from app_module import add\ndef test_add(): assert add(1,2)==3")` et vérifier `passed == True`.
    

#### Étape 4 — Implémenter l'orchestration avec boucle Critic + Supervisor `[RECOMMANDATION]`

- **Objectif :** Connecter les 7 rôles avec un `Supervisor` empêchant les boucles infinies et localisant l'étape fautive `[SOURCE]`.
    
- **Fichier à créer (`main.py` — logique d'orchestration synthétisée) :**
    

Python

```
from core.state import AgentTeamState
from core.tools import run_pytest_tool

def run_agent_team(user_prompt: str, llm_call) -> AgentTeamState:
    state = AgentTeamState(user_prompt=user_prompt)

    # 1. Learner (exemple rules-based : contraintes internes connues)
    state.research_notes = [
        "Privilégier la bibliothèque standard Python sans dépendances superflues.",
        "Gérer explicitement les entrées invalides avec ValueError.",
    ]

    # 2. Planner - Phase 1 : Exigences utilisateurs
    state.requirements_plan = llm_call("planner", state.context_for("planner_req"))

    # 3. Planner - Phase 2 : Architecture technique
    state.architecture_plan = llm_call("planner", state.context_for("planner_arch"))

    # 4. Boucle Doer <-> Critic contrôlée par Supervisor
    while state.attempts < state.max_attempts and not state.qa_passed:
        state.attempts += 1

        # Doer : génère le module Python
        state.generated_code = llm_call("doer", state.context_for("doer"))

        # Critic : génère la suite pytest correspondant aux exigences
        state.generated_tests = llm_call("critic", state.context_for("critic"))

        # Tool Operator : exécute réellement les tests
        qa_result = run_pytest_tool(state.generated_code, state.generated_tests)

        if qa_result["passed"]:
            state.qa_passed = True
        else:
            feedback = f"Échec tentative {state.attempts}:\n{qa_result['stdout']}\n{qa_result['stderr']}"
            state.critic_feedback.append(feedback)

    # 5. Supervisor (Project-level) : diagnostic en cas d'impasse
    if not state.qa_passed:
        state.failed_step = "doer_critic_qa_loop"

    # 6. Presenter : restitution claire à l'utilisateur
    state.final_presentation = llm_call("presenter", state.context_for("presenter"))
    return state
```

- **Résultat attendu :** Un pipeline complet où un échec de test renvoie automatiquement un diagnostic précis au `Doer`, jusqu'à validation ou arrêt contrôlé par le `Supervisor`.
    
- **Vérification :** Injecter volontairement un bug au premier tour dans un mock `llm_call` et vérifier que `state.attempts == 2` et `state.qa_passed == True`.
    

### 🧪 Exemple pratique

En exécutant `run_agent_team("Créer un module de conversion de devises avec historique des taux", llm_call)` :

  

1. Le `Learner` fournit les standards de qualité attendus.
    
2. Le `Planner` définit les cas limites (taux négatifs, devise inconnue) puis l'interface des fonctions.
    
3. Le `Doer` écrit `app_module.py`.
    
4. Le `Critic` rédige `test_app.py` et le `Tool Operator` lance `pytest`.
    
5. Si un cas limite échoue, la trace `pytest` revient au `Doer` qui corrige uniquement l'anomalie.
    
6. Le `Presenter` livre un résumé structuré des exigences couvertes et de l'API générée.
    

### ✅ Validation

- [ ] **Test d'isolation du contexte :** vérifier par logs que chaque rôle reçoit exclusivement les clés définies dans `context_for()`.
    
- [ ] **Test de la boucle de feedback :** simuler une erreur volontaire du `Doer` et confirmer la correction automatique au tour suivant.
    
- [ ] **Test du garde-fou `Supervisor` :** simuler 3 échecs consécutifs et vérifier que le pipeline s'arrête proprement avec `failed_step == "doer_critic_qa_loop"`.
    
- [ ] **Test d'honnêteté du `Presenter` :** vérifier que si `qa_passed == False`, le rapport final mentionne explicitement l'échec au lieu de prétendre que tout fonctionne.
    

### 🔧 Dépannage

|**Erreur probable**|**Cause racine**|**Solution**|
|---|---|---|
|Le `Doer` renvoie du Markdown (` ```python ... ``` `) qui fait échouer `pytest`|Sortie non structurée|Utiliser des _Structured Outputs_ (JSON/Pydantic) ou nettoyer les balises de code dans le `Tool Operator`|
|Boucle infinie entre `Doer` et `Critic`|Le `Critic` écrit un test lui-même bogué|Limiter `max_attempts`, distinguer erreur de syntaxe dans les tests vs échec du code, ou utiliser un modèle différent pour le `Critic`|
|Le `Planner` commence à écrire du code au lieu du plan|Prompt insuffisamment contraignant|Imposer un schéma JSON strict de tâches (`steps: list[Step]`)|
|Risque de sécurité lors de l'exécution du code généré|`subprocess.run` s'exécute directement sur l'hôte|Exécuter le `Tool Operator` dans un conteneur Docker éphémère sans réseau (`--network none`)|

## 6. 🔍 Analyse critique et optimisation

### ✅ Points forts de la stratégie présentée `[ANALYSE]`

- **Clarté mentale exceptionnelle :** L'analogie organisationnelle (Doer, Planner, Critic, Supervisor, Presenter) rend immédiatement intuitive la séparation des responsabilités.
    
- **Pragmatisme anti-dogmatique :** L'intervenante souligne explicitement que le _Learner_ peut être _rules-based_ (pas besoin d'IA partout) `[SOURCE]` et que le _Model Tuning_ est coûteux et non systématique `[SOURCE]`.
    
- **Pont pédagogique avec ReAct :** Relier ReAct aux 4 rôles évite de traiter les patterns existants comme des silos indépendants `[SOURCE]`.
    
- **Approche évolutive (Startup) :** Encourage à livrer un noyau simple avant de complexifier, ce qui protège contre la sur-ingénierie `[SOURCE]`.
    

### ⚠️ Faiblesses, angles morts et compromis techniques `[ANALYSE]`

|**Dimension critique**|**Limite ou angle mort de la vidéo**|**Impact en production**|
|---|---|---|
|**Coûts & Latence**|La vidéo n'aborde pas la multiplication des appels LLM (en particulier la « compétition saine » entre plusieurs sous-agents qui multiplie les tokens par $N$)|Temps de réponse élevé et facture API imprévisible sans budget par requête|
|**Mémoire & État partagé**|Aucun détail sur la persistance d'état, le format des contrats entre agents ou la gestion des artefacts volumineux|Perte d'information entre agents ou saturation progressive du contexte|
|**Sécurité des outils**|Le _Tool Operator_ exécute du code Python et des API (y compris publication d'app) sans mention de sandboxing, de moindre privilège ni d'approbation humaine|Risque d'exécution de code malveillant, d'exfiltration ou de déploiement non autorisé|
|**Prompt Injection indirecte**|Le _Learner_ récupère du contenu depuis des blogs et réseaux sociaux puis l'injecte dans le _Planner_|Vecteur classique d'injection de prompts cachés dans des pages web tierces|
|**Observabilité & Évaluation**|Le _Supervisor_ détecte les pannes en temps réel, mais aucun mécanisme de tracing distribué ni de benchmark offline n'est évoqué|Difficulté à diagnostiquer pourquoi la qualité se dégrade après un changement de prompt ou de modèle|
|**Biais d'auto-validation**|Si le _Critic_ partage les mêmes biais que le _Doer_, il peut valider des hallucinations plausibles|Faux sentiment de sécurité|

### ⚖️ Quand utiliser — ou NE PAS utiliser — une équipe multi-agents `[RECOMMANDATION]`

- **Pertinent quand :**
    
    - La tâche combine des compétences hétérogènes (recherche externe + planification + génération de code + tests QA).
        
    - La qualité exige des boucles de vérification déterministes ou critiques.
        
    - Différentes étapes nécessitent des modèles aux compromis coût/raisonnement très différents.
        
- **À éviter quand :**
    
    - Un workflow déterministe ou un seul appel LLM bien structuré avec 1 ou 2 outils résout déjà le problème avec plus de 95 % de fiabilité.
        
    - Les contraintes de latence temps réel (moins de 2 secondes) rendent les appels séquentiels multiples impraticables.
        

### 🚀 Améliorations concrètes et bonnes pratiques d'ingénierie `[RECOMMANDATION]`

1. **Orchestration hybride (Code déterministe + Agents) :** Remplacer les transitions prévisibles (ex. : `Planner Phase 1 -> Planner Phase 2`, compteurs de retries du `Supervisor`) par un graphe déterministe en code plutôt que par des appels LLM de routage.
    
2. **Human-in-the-Loop (HITL) sur les actions irréversibles :** Insérer une validation humaine obligatoire avant toute action critique du _Tool Operator_ (publication d'app, écriture en base de production, envoi d'email).
    
3. **Contrats typés stricts :** Imposer des schémas JSON/Pydantic entre chaque rôle afin que le passage de relais ne dépende jamais d'un parsing fragile de texte libre.
    
4. **Sandboxing systématique :** Exécuter tout code généré par le _Doer_ ou le _Critic_ dans un environnement isolé (Docker sans accès réseau, limites CPU/RAM).
    
5. **Observabilité native :** Tracer chaque appel de sous-agent (entrée, sortie, latence, tokens, modèle, verdict du _Critic_) avec un outil dédié (OpenTelemetry, Langfuse, Phoenix, etc.).
    
6. **Décorréler le _Critic_ du _Doer_ :** Utiliser des vérifications déterministes (compilateur, linter, suite de tests) avant toute critique LLM, et idéalement une famille de modèles différente pour le jugement sémantique.
    

## 7. 🗺️ Roadmap progressive de maîtrise

> Progression basée sur la maîtrise réelle des compétences (sans durée arbitraire). Les phases suivent un ordre de dépendance strict.
> 
>   

### Phase 1 — Compréhension et préparation _(Priorité 1 — Prérequis : aucun)_

- **🎯 Objectif pédagogique :** Assimiler la taxonomie des 7 rôles, le mapping ReAct et les 4 leviers d'optimisation.
    
- **Compétences à acquérir :** Décomposition d'un problème métier en rôles agentiques ; distinction tâches déterministes vs tâches IA.
    
- **Ressources nécessaires :** Cette note de référence, la vidéo source, le guide IBM (`[https://ibm.biz/BdpZBD](https://ibm.biz/BdpZBD)`).
    
- **Actions concrètes :** Choisir un processus complexe de votre quotidien de développeur et dessiner sur papier quels rôles humains seraient nécessaires, puis les mapper aux 7 archétypes.
    
- **Exercice pratique :** Cartographier en Mermaid une équipe d'agents pour un cas concret (ex. : revue de Pull Request automatisée).
    
- **Livrable attendu :** Un schéma d'architecture documenté précisant les entrées/sorties et le contexte exact de chaque rôle.
    
- **✅ Critère de validation :** Chaque rôle a une responsabilité unique, non redondante, et une politique de contexte clairement justifiée.
    
- **Résultat final :** Capacité à concevoir une architecture multi-agents cohérente avant d'écrire la première ligne de code.
    

### Phase 2 — Apprentissage des fondamentaux _(Priorité 2 — Dépend de : Phase 1)_

- **🎯 Objectif pédagogique :** Maîtriser les briques élémentaires isolées (Tool Calling, Structured Outputs, RAG vs Rules-based Retrieval, Prompting de rôle).
    
- **Compétences à acquérir :** Définition de schémas d'outils typés, gestion d'erreurs d'outils, filtrage de contexte.
    
- **Ressources nécessaires :** Documentation officielle du SDK LLM choisi, `pydantic`, `pytest`.
    
- **Actions concrètes :** Implémenter séparément un `Tool Operator` minimal (appel de 2 outils Python) et un `Learner` hybride (1 source par règles + 1 source RAG).
    
- **Exercice pratique :** Écrire un prompt système pour un `Planner` qui refuse systématiquement d'écrire du code et renvoie un plan JSON validé par Pydantic.
    
- **Livrable attendu :** Trois modules autonomes testés unitairement (`planner`, `tool_operator`, `learner`).
    
- **✅ Critère de validation :** 100 % des sorties respectent les schémas attendus sans parsing manuel fragile.
    
- **Résultat final :** Maîtrise technique des briques de base composant tout sous-agent.
    

### Phase 3 — Première implémentation (Noyau ReAct / MVP Startup) _(Priorité 3 — Dépend de : Phase 2)_

- **🎯 Objectif pédagogique :** Construire l'équipe minimale de 4 rôles selon le pattern ReAct (_Planner_, _Tool Operator_, _Critic_, _Presenter_).
    
- **Compétences à acquérir :** Boucle d'itération contrôlée, analyse d'observations d'outils, critère d'arrêt.
    
- **Ressources nécessaires :** Les modules de la Phase 2.
    
- **Actions concrètes :** Assembler une boucle `Reason -> Act -> Observe -> Answer` résolvant une tâche multi-étapes (ex. : diagnostiquer une erreur dans un dépôt local en lisant les fichiers et lançant les tests).
    
- **Exercice pratique :** Ajouter la consigne de reprise sur blocage (_retry_) dans le prompt et mesurer la réduction du taux d'échec.
    
- **Livrable attendu :** Un agent ReAct fonctionnel exécutable en ligne de commande.
    
- **✅ Critère de validation :** L'agent enchaîne au moins 2 appels d'outils successifs, se corrige après une erreur d'outil et produit une synthèse exacte.
    
- **Résultat final :** Un MVP fonctionnel validant la logique « startup ».
    

### Phase 4 — Implémentation avancée (Équipe complète & Feedback Loops) _(Priorité 4 — Dépend de : Phase 3)_

- **🎯 Objectif pédagogique :** Étendre le MVP aux 7 rôles complets avec double planification, boucle `Doer ↔ Critic` et `Supervisor`.
    
- **Compétences à acquérir :** Isolation de contexte par rôle (`context_for`), routage multi-modèles, gestion des états d'échec, mode compétitif (_Best-of-N_).
    
- **Ressources nécessaires :** Guide de la Section 5, au moins deux modèles différents (un _reasoning_, un _fast/coding_).
    
- **Actions concrètes :** Implémenter le pipeline complet de la Section 5 ; assigner un modèle distinct par rôle ; ajouter le mode compétitif où le `Critic` note 2 propositions du `Doer`.
    
- **Exercice pratique :** Comparer sur 5 tâches de codage le taux de réussite d'un agent unique vs votre équipe multi-agents avec boucle QA.
    
- **Livrable attendu :** Orchestrateur multi-agents complet avec logs structurés et tableau comparatif de résultats.
    
- **✅ Critère de validation :** L'équipe multi-agents corrige automatiquement au moins un bug détecté par le `Critic` et le `Supervisor` stoppe proprement un cas volontairement impossible.
    
- **Résultat final :** Maîtrise opérationnelle des boucles de feedback et de la supervision multi-agents.
    

### Phase 5 — Optimisation, sécurité et fiabilisation _(Priorité 5 — Dépend de : Phase 4)_

- **🎯 Objectif pédagogique :** Rendre le système prêt pour des conditions réelles (coût, latence, sécurité, observabilité, évaluation).
    
- **Compétences à acquérir :** Sandboxing Docker, tracing des appels, évaluation systématique par rôle, stratégie de collecte de données pour fine-tuning éventuel.
    
- **Ressources nécessaires :** Docker, outil de tracing (ex. : Langfuse ou logs JSON structurés), jeu de tests d'évaluation (10 à 20 cas variés).
    
- **Actions concrètes :**
    
    1. Isoler le `Tool Operator` dans Docker sans accès réseau.
        
    2. Instrumenter latence, tokens et taux d'échec par rôle.
        
    3. Appliquer l'escalade des 4 leviers (Prompting → Context → Model Selection → préparation dataset bons/mauvais exemples).
        
- **Exercice pratique :** Réduire la consommation de tokens de 30 % par nettoyage du contexte (_Context Engineering_) sans faire baisser le taux de réussite QA.
    
- **Livrable attendu :** Suite d'évaluation automatisée + rapport coût/qualité avant/après optimisation.
    
- **✅ Critère de validation :** Exécution sécurisée en sandbox, coût par run mesuré et reproductibilité vérifiée sur le jeu d'évaluation.
    
- **Résultat final :** Un système multi-agents observable, sécurisé et économiquement maîtrisé.
    

### Phase 6 — Projet pratique de synthèse _(Priorité 6 — Dépend de : Phase 5)_

- **🎯 Objectif pédagogique :** Concevoir et déployer un système multi-agents utile résolvant un vrai problème d'ingénierie.
    
- **Compétences à acquérir :** Architecture end-to-end, arbitrage humain-machine (HITL), documentation et déploiement.
    
- **Actions concrètes :** Construire un générateur/auditeur automatisé (voir idées en Section 8) intégrant les 7 rôles, validation humaine avant action critique et tableau de bord de traces.
    
- **Livrable attendu :** Dépôt Git documenté (README, diagrammes Mermaid, suite de tests, résultats de benchmarks).
    
- **✅ Critère de validation :** Le système accomplit sa mission de bout en bout sur 3 cas réels distincts avec un taux de fiabilité mesuré et une supervision claire.
    
- **Résultat final :** Une pièce maîtresse de portfolio en [[AI Engineering]] démontrant la maîtrise concrète des systèmes multi-agents.
    

## 8. 💎 Capitalisation des connaissances

### 📌 Principes fondamentaux à retenir

1. **Un LLM seul ne suffit pas pour la complexité multi-étapes :** la spécialisation par rôles surpasse le prompt monolithique `[SOURCE]`.
    
2. **Séparer la planification de l'exécution :** un _Planner_ ne produit que le plan ; un _Doer_ exécute des étapes bornées `[SOURCE]`.
    
3. **La qualité naît des boucles de feedback :** vérification d'hallucinations, tests QA et compétition saine via le _Critic_ `[SOURCE]`.
    
4. **Le contexte est un filtre, pas un fourre-tout :** éliminer les distractions est aussi vital que fournir les bons accès `[SOURCE]`.
    
5. **Démarrer lean, spécialiser selon les faiblesses réelles :** philosophie startup appliquée au design d'agents `[SOURCE]`.
    

### 🧩 Tableau récapitulatif des 7 rôles (Aide-mémoire permanent)

|**Rôle**|**Analogie humaine**|**Responsabilité cœur**|**Implémentation typique**|
|---|---|---|---|
|**Doer**|Collaborateur junior|Exécuter une tâche unitaire (code, texte)|LLM rapide / spécialisé code|
|**Planner**|Chef de projet / Architecte|Décomposer le problème, produire le plan uniquement|Modèle _thinking / reasoning_|
|**Tool Operator**|Technicien outillé|Construire l'appel d'outil structuré et renvoyer le résultat|LLM + Function Calling + API / Python|
|**Learner**|Analyste / Veilleur|Collecter, filtrer la pertinence, alimenter plan & exécution|Pipeline [[RAG]] ou récupération _rules-based_|
|**Critic**|Relecteur franc / QA|Détecter hallucinations, exécuter QA, noter et choisir le meilleur|LLM-as-a-Judge + tests automatisés|
|**Supervisor**|Manager opérationnel|Suivre l'avancement (tâche & projet), éviter blocages, localiser pannes|Machine à états / graphe + routeur|
|**Presenter**|Porte-parole d'équipe|Assembler les résultats et communiquer clairement à l'utilisateur|LLM orienté synthèse et pédagogie|

### 💡 Knowledge Nuggets (Pépites à forte valeur ajoutée)

> [!tip] Nugget 1 — Double planification avant la première ligne de code `[SOURCE]`
> 
> Dans un workflow logiciel, ne confondez pas le _quoi_ et le _comment_ : faites exécuter au _Planner_ un premier plan sur les **exigences utilisateurs**, puis un second plan sur l'**architecture technique**, avant tout appel au _Doer_.
> 
>   

> [!tip] Nugget 2 — Le Learner n'a pas besoin d'être 100 % IA `[SOURCE]`
> 
> Un _Learner_ est souvent un pipeline RAG, mais une récupération **basée sur des règles déterministes** est parfois plus propre, plus rapide et plus fiable. N'utilisez pas un LLM là où une requête déterministe suffit.
> 
>   

> [!tip] Nugget 3 — La « compétition saine » comme mécanisme de qualité `[SOURCE]`
> 
> Le _Critic_ ne sert pas uniquement à dire oui/non : il peut jouer le rôle d'arbitre en notant plusieurs propositions générées en parallèle (_Best-of-N_) pour ne conserver que la meilleure.
> 
>   

> [!tip] Nugget 4 — Les 5 dimensions réelles du choix de modèle `[SOURCE]`
> 
> Au-delà du nom du fournisseur, sélectionnez le modèle de chaque rôle selon : (1) spécialisation, (2) taille, (3) capacité _thinking/reasoning_, (4) persona et (5) caractère.
> 
>   

> [!tip] Nugget 5 — Le double coût caché du Fine-Tuning `[SOURCE]`
> 
> Le _Model Tuning_ ne coûte pas seulement du calcul GPU : son goulot d'étranglement majeur est le **temps humain** requis pour constituer un jeu de données _ground-truth_ riche en bons et mauvais exemples.
> 
>   

> [!tip] Nugget 6 — ReAct est une équipe de 4 agents qui s'ignore `[SOURCE]`
> 
> `Reasoning = Planner`, `Action = Tool Operator`, `Observe = Critic`, `Answer = Presenter`. Comprendre ce mapping permet de faire évoluer naturellement un prototype ReAct vers une architecture multi-agents complète.

### ❌ Erreurs à éviter

- ❌ Construire les 7 rôles dès le jour 1 sans avoir validé un noyau minimal `[SOURCE]` `[ANALYSE]`.
    
- ❌ Donner tout l'historique et tous les fichiers à chaque sous-agent (pollution de contexte) `[SOURCE]`.
    
- ❌ Laisser le _Planner_ générer du code en même temps qu'il conçoit le plan `[SOURCE]`.
    
- ❌ Lancer un fine-tuning avant d'avoir optimisé le prompting, le contexte et la sélection de modèle `[ANALYSE]` `[RECOMMANDATION]`.
    
- ❌ Exécuter du code généré par un _Doer_ sans sandboxing ni limite d'itérations du _Supervisor_ `[RECOMMANDATION]`.
    

### 🚀 Idées de projets pratiques à réaliser

1. **Équipe d'agents « Spec-to-API » :** Transforme un besoin métier en spécification OpenAPI (_Planner_), implémentation FastAPI/TypeScript (_Doer_), tests d'intégration exécutés (_Critic_ + _Tool Operator_) et documentation finale (_Presenter_).
    
2. **Agent de veille & benchmark technique :** Un _Learner_ (sources officielles + règles) collecte les nouveautés, un _Critic_ vérifie les sources contre les hallucinations et un _Presenter_ produit une note Obsidian prête à archiver.
    
3. **Auditeur de Pull Requests multi-agents :** Séparation entre un _Learner_ (diff Git + conventions du dépôt), un _Critic_ sécurité, un _Critic_ performance, un _Supervisor_ arbitrant les conflits et un _Presenter_ publiant la revue synthétique.
    

### ❓ Questions à approfondir

1. Quels mécanismes précis de **mémoire à long terme** et de partage d'artefacts fonctionnent le mieux quand une équipe dépasse 5 sous-agents ?
    
2. Comment mesurer objectivement le seuil à partir duquel ajouter un sous-agent dégrade le ratio qualité / (coût + latence) ?
    
3. Comment sécuriser efficacement un _Learner_ connecté au web contre les attaques par **prompt injection indirecte** avant que ses sorties n'atteignent le _Planner_ ?
    
4. Dans quels cas précis un _Critic_ basé sur un modèle différent surpasse-t-il significativement un _Critic_ utilisant le même modèle que le _Doer_ ?
    
5. Comment transformer automatiquement les traces de rejet du _Critic_ en un dataset de préférences (DPO) exploitable pour le _Model Tuning_ à faible coût humain ?
    

## 9. 📊 Synthèse exécutive

1. **Quelle est la véritable valeur de cette vidéo ?** Elle fournit une grille de conception claire, agnostique de tout framework, pour structurer des systèmes multi-agents fiables en combinant **architecture par rôles** (7 archétypes) et **optimisation ciblée par rôle** (4 leviers), tout en reliant naturellement ReAct aux architectures avancées `[SOURCE]` `[ANALYSE]`.
    
2. **Quelles sont les connaissances les plus importantes ?**
    
    - Un LLM seul plafonne sur les tâches complexes ; la spécialisation en équipe d'agents permet de franchir ce cap.
        
    - Les **7 rôles fondamentaux** : _Doer_, _Planner_, _Tool Operator_, _Learner_, _Critic_, _Supervisor_ et _Presenter_.
        
    - La **double planification** (exigences puis architecture) avant toute exécution de code.
        
    - Le _Learner_ peut être basé sur du **RAG** ou sur des **règles déterministes**.
        
    - Le _Critic_ assure trois fonctions : anti-hallucination, tests QA et **compétition saine** (sélection de la meilleure sortie).
        
    - Le _Supervisor_ agit à deux échelles : **tâche** (local) et **projet** (global, détection de blocages et localisation des pannes).
        
    - **ReAct** correspond exactement à la mini-équipe `Planner + Tool Operator + Critic + Presenter`.
        
    - Les **4 leviers d'optimisation** : _Prompting_, _Model Selection_ (5 critères), _Model Tuning_ (coûteux en humain et calcul) et _Context Engineering_ (onboarding sans distractions).
        
    - La **stratégie startup** : démarrer avec un noyau minimal, puis étendre l'équipe pour combler les faiblesses observées.
        
3. **Quelles techniques méritent d'être reproduites en priorité ?** En priorité absolue : (1) la séparation stricte **Planner / Doer / Critic**, (2) l'**isolation du contexte** par rôle (_Context Engineering_), et (3) la **boucle de feedback QA déterministe** supervisée avec limite de tentatives.
    
4. **Quels outils dois-je apprendre à maîtriser ?** Un SDK LLM avec _Structured Outputs_ et _Tool Calling_, `pydantic` pour les contrats entre agents, `pytest` + Docker pour un _Tool Operator_ QA sécurisé, et un orchestrateur à états (ou graphe Python natif) accompagné d'un outil de tracing.
    
5. **Quelles compétences dois-je développer ?** Le découpage architectural orienté rôles, le _Context Engineering_ (donner le juste contexte sans bruit), l'évaluation multi-modèles par rôle et la conception de garde-fous déterministes (_Supervisor_ + tests QA).
    
6. **Quelle stratégie concrète puis-je appliquer ?** Appliquer systématiquement deux progressions : **démarrer simple** (MVP ReAct avant équipe complète) et **optimiser dans l'ordre du coût** (`Prompting -> Context Engineering -> Model Selection -> Model Tuning`).
    
7. **Quel premier projet pratique puis-je construire ?** L'orchestrateur « Spec-to-Module Python » de la Section 5 : un pipeline CLI complet prenant une spécification courte, planifiant besoins et architecture, générant le module et ses tests, exécutant `pytest` en boucle sous supervision et produisant un compte-rendu final.
    
8. **Quelles sont les prochaines actions à réaliser ?** Valider l'architecture sur papier, coder le noyau `AgentTeamState` avec politiques de contexte isolées, implémenter le MVP ReAct, puis étendre à la boucle `Doer ↔ Critic` et benchmarker les gains réels.
    

## 🎯 Mon plan d'action

### 🔥 Priorité 1 — Fondations et conception

- [ ] Relire la matrice des 7 rôles et le mapping ReAct pour fixer le vocabulaire d'architecture.
    
- [ ] Choisir un cas d'usage concret de développement logiciel (ex. : générateur de module testé ou auditeur de PR).
    
- [ ] Dessiner le diagramme de flux et définir pour chaque rôle : entrée exacte, sortie typée et contexte autorisé/exclu.
    

### 🛠️ Priorité 2 — Implémentation progressive (Méthode Startup)

- [ ] Créer le dépôt `agent-team-lab` et implémenter `core/state.py` avec `context_for(role)`.
    
- [ ] Implémenter une première version MVP en pattern ReAct (4 rôles : `Planner`, `Tool Operator`, `Critic`, `Presenter`).
    
- [ ] Ajouter la double planification (`requirements` → `architecture`) et le `Doer` dédié.
    
- [ ] Brancher le `Tool Operator` `pytest` et la boucle de feedback `Doer ↔ Critic` contrôlée par un `Supervisor` (`max_attempts` + `failed_step`).
    

### 🚀 Priorité 3 — Optimisation et mise à niveau production

- [ ] Configurer la sélection multi-modèles dans `config/roles.py` (modèle _reasoning_ pour `Planner`/`Critic`, modèle rapide/code pour `Doer`/`Presenter`).
    
- [ ] Expérimenter le mode compétitif du `Critic` (scoring de 2 variantes du `Doer`) et comparer le ratio qualité/coût.
    
- [ ] Isoler l'exécution du `Tool Operator` dans un conteneur Docker sans accès réseau.
    
- [ ] Mettre en place un jeu de 10 cas de test pour mesurer latence, consommation de tokens et taux de succès QA avant/après nettoyage de contexte.
    
- [ ] Consulter le guide complémentaire IBM (`[https://ibm.biz/BdpZBD](https://ibm.biz/BdpZBD)`) et enrichir les notes Obsidian liées ([[AI Agents]], [[Context Engineering]], [[ReAct Pattern]]).