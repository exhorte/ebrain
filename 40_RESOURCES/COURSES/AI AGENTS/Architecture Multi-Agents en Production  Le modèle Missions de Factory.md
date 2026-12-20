title: "Architecture Multi-Agents en Production : Le modèle Missions de Factory" type: note-video source: "[http://www.youtube.com/watch?v=ow1we5PzK-o](http://www.youtube.com/watch?v=ow1we5PzK-o)" auteur_video: "Luke Alvoeiro (Factory) — AI Engineer" themes: [agents-ia, multi-agents, ai-engineering, software-engineering, methode, validation] tags: [ia/agents, dev/ia, methode, architecture, veille, a-exploiter] statut: à-exploiter niveau: intermédiaire fiabilite: moyenne date_creation: 2026-12-05

_Profil par défaut appliqué (variables non renseignées) : développeur intermédiaire, projet logiciel solo, objectif d'automatisation._

  

> [!abstract] TL;DR
> 
> Le goulot d'étranglement du développement logiciel n'est plus l'intelligence des modèles, mais l'attention humaine disponible pour superviser les tâches `🟩 [VIDÉO]`. Pour faire tourner des agents de façon autonome sur plusieurs jours sans dérive, l'architecture **Missions** de Factory combine trois rôles séparés (**Orchestrator**, **Workers**, **Validators**), un **contrat de validation** rédigé avant tout code, des **handoffs structurés**, une **exécution sérielle** (parallélisme réservé aux lectures) et un choix de modèle adapté à chaque rôle `🟩 [VIDÉO]`. L'idée la plus actionnable immédiatement consiste à séparer strictement l'agent qui code de l'agent qui vérifie en s'appuyant sur des assertions comportementales définies avant l'implémentation `🟨 [INFÉRENCE]`. Principal avertissement : paralléliser naïvement des agents qui écrivent du code génère conflits, incohérences architecturales et gaspillage de tokens ; et des tests écrits après le code ne trouvent pas les bugs, ils confirment les décisions de l'agent `🟩 [VIDÉO]`.
> 
>   

## 🧭 1. Carte d'identité de la vidéo

|**Champ**|**Contenu**|
|---|---|
|🎬 Sujet réel|Architecture multi-agents de production (**Missions**) conçue pour exécuter des tâches logicielles complexes de manière autonome sur plusieurs jours `🟩 [VIDÉO]`|
|🗣️ Type de contenu|Conférence technique et retour d'expérience produit (présentation d'architecture + métriques de production internes) `🟩 [VIDÉO]`|
|🎯 Public visé|Ingénieurs logiciels, AI engineers et architectes concevant ou utilisant des systèmes d'agents de code `🟨 [INFÉRENCE]`|
|💡 Thèse centrale|Des équipes d'agents composées autour de contrats de validation amont, d'un contexte propre par tâche, d'une exécution sérielle et d'une logique d'orchestration pilotée par prompts permettent de passer d'une exécution supervisée à une autonomie fiable sur plusieurs jours `🟩 [VIDÉO]`|
|🧱 Solidité|**Argumenté** (retour de production avec métriques sur un clone de Slack et un run de 16 jours, mais sans démonstration live détaillée du code ni benchmark indépendant reproductible) `🟨 [INFÉRENCE]`|
|⚙️ Outils cités|**Factory**, **Droid**, **Missions**, **Mission Control**, **Goose** (Agentic AI Foundation), **Git**, **Computer use**, **`AGENTS.md`**, **Skills**, **Prompt caching**, modèles _open-weight_ (non nommés) `🟩 [VIDÉO]`|
|⚠️ Biais / angle|Présentation par le responsable du _core agent harness_ de Factory (éditeur commercial de Droid/Missions) ; contexte fortement orienté entreprise et valorisation de leur plateforme `🟨 [INFÉRENCE]`|

## 🎯 2. Objectifs

### 2.1 Objectifs poursuivis par l'auteur

- Clarifier le paysage fragmenté du multi-agent via une taxonomie simple en cinq patterns fondamentaux `🟩 [VIDÉO]`.
    
- Montrer comment composer quatre de ces patterns en une architecture cohérente capable de livrer du code réel sur plusieurs jours sans dérive `🟩 [VIDÉO]`.
    
- Convaincre de renoncer au parallélisme massif d'écriture et aux tests post-implémentation au profit d'une exécution sérielle et d'une validation adversariale par contrat `🟩 [VIDÉO]`.
    
- Promouvoir une conception _model-agnostic_ et compatible avec le _Bitter Lesson_ (logique dans les prompts/skills, couche déterministe minimale) `🟩 [VIDÉO]`.
    
- Inciter les ingénieurs à tester **Missions** dans **Droid** et à développer l'intuition de composition de modèles (_droid whispering_) `🟩 [VIDÉO]`.
    

### 2.2 Ce que la vidéo permet de résoudre

|**🔴 Problème rencontré**|**🟢 Ce que la vidéo apporte**|**🟩/🟨**|
|---|---|---|
|Saturation de l'attention humaine (revue de chaque commit, supervision constante de quelques tâches sur un backlog de 50)|Bascule vers une exécution asynchrone pilotée par plan approuvé + tableau de bord **Mission Control**|`🟩 [VIDÉO]`|
|Dérive qualitative et tests complaisants écrits par l'agent qui vient de coder (biais de coûts irrécupérables / _sunk cost bias_)|**Contrat de validation** rédigé avant le code + **Validators** frais, indépendants et adversariaux|`🟩 [VIDÉO]`|
|Perte de contexte et dégradation de l'attention sur des tâches longues|Contexte vierge par worker + commits Git intermédiaires + **handoffs structurés** obligatoires|`🟩 [VIDÉO]`|
|Conflits, code dupliqué, décisions contradictoires et surcoût de coordination en multi-agent parallèle|**Exécution sérielle** entre features, avec parallélisation ciblée uniquement sur les opérations _read-only_|`🟩 [VIDÉO]`|
|Verrouillage sur les faiblesses d'un seul fournisseur de LLM|Architecture **model-agnostic** assignant un modèle (voire un fournisseur) différent par rôle|`🟩 [VIDÉO]`|
|Obsolescence rapide d'un orchestrateur rigide à chaque nouvelle génération de modèles|Orchestration exprimée en prompts/skills (~700 lignes de texte) + fine couche déterministe de _bookkeeping_|`🟩 [VIDÉO]`|

### 2.3 Objectifs pour moi (lecteur)

- [ ] Choisir les bons patterns de communication multi-agents et éviter la communication directe non coordonnée sur un projet logiciel.
    
- [ ] Concevoir un **contrat de validation** comportemental avant de laisser un agent écrire la moindre ligne de code.
    
- [ ] Mettre en place une séparation stricte entre agent implémenteur et agent vérificateur (contexte vierge).
    
- [ ] Standardiser un format de **handoff structuré** entre sessions d'agents pour maintenir la continuité sans saturer la fenêtre de contexte.
    
- [ ] Assigner des modèles distincts selon la nature cognitive du rôle (planification, implémentation, validation).
    
- [ ] Garder l'orchestration dans des fichiers déclaratifs (`AGENTS.md`, skills, prompts) avec des garde-fous déterministes minimaux.
    

## 🧩 3. Concepts clés & modèle mental

### Définitions utiles

- **Taxonomie des 5 patterns multi-agents** : classification des modes d'interaction entre agents (`Delegation`, `Creator-Verifier`, `Direct Communication`, `Negotiation`, `Broadcast`) `🟩 [VIDÉO]` → `[[Patterns Multi-Agents]]`.
    
- **Missions** : écosystème d'agents de Factory combinant quatre patterns (sans `Direct Communication`) autour d'un état partagé et de handoffs structurés pour exécuter des projets sur plusieurs heures ou jours `🟩 [VIDÉO]` → `[[Architecture Missions]]`.
    
- **Contrat de validation (_Validation Contract_)** : ensemble d'assertions (pouvant atteindre des centaines sur un projet complexe) rédigées lors de la planification avant tout code pour définir objectivement l'état « terminé » `🟩 [VIDÉO]` → `[[Validation Contract]]`.
    
- **Handoff structuré (_Structured Handoff_)** : rapport standardisé rempli par chaque worker en fin de tâche (réalisé, non réalisé, commandes exécutées et codes de sortie, anomalies découvertes, respect des procédures) `🟩 [VIDÉO]` → `[[Structured Handoff]]`.
    
- **Validation adversariale (_Adversarial Verification_)** : vérification confiée à des agents n'ayant jamais vu le code ni participé à son écriture, éliminant l'attachement à l'implémentation `🟩 [VIDÉO]` → `[[Validation Adversariale]]`.
    
- **Scrutiny Validator** : validateur automatisé exécutant tests, typage, lint et lançant en parallèle des agents dédiés de revue de code par feature `🟩 [VIDÉO]` → `[[Scrutiny Validator]]`.
    
- **User Testing Validator** : validateur jouant le rôle d'un ingénieur QA en lançant l'application réelle et en l'utilisant via _computer use_ (formulaires, clics, rendu, parcours bout-en-bout) `🟩 [VIDÉO]` → `[[User Testing Validator]]`.
    
- **Droid Whispering** : compétence consistant à modéliser mentalement le comportement des différents LLM, leurs modes d'échec cumulatifs et leur affectation optimale par rôle `🟩 [VIDÉO]` → `[[Droid Whispering]]`.
    
- **Bitter Lesson (appliqué aux agents)** : principe de conception où le harness reste léger et piloté par le texte (prompts/skills) afin que le système s'améliore automatiquement à chaque progrès des modèles au lieu de devenir obsolète `🟩 [VIDÉO]` → `[[Bitter Lesson]]`.
    

### Modèle mental

L'auteur compare le système à une **organisation d'ingénierie logicielle disciplinée** où l'humain définit le _quoi_ (rôle produit/architecture, voire chef de projet asynchrone via Mission Control), tandis que l'écosystème d'agents gère le _comment_ à travers des rôles spécialisés : un **Orchestrator** qui sert de partenaire de cadrage (_sounding board_), des **Workers** isolés qui livrent sur un dépôt Git propre, et des **Validators** agissant comme des relecteurs indépendants et un **ingénieur QA** testant l'application en conditions réelles `🟩 [VIDÉO]`. La discipline vient du système (garde-fous déterministes), l'intelligence vient des modèles `🟩 [VIDÉO]`.

  

> [!info] Distinctions structurantes de la vidéo
> 
>   
> 
> - **Session d'agent unique vs Mission** : une mission n'est pas une longue conversation unique qui s'essouffle, mais un écosystème d'agents éphémères à contexte propre reliés par un état partagé et des handoffs `🟩 [VIDÉO]`.
>     
> - **Tests post-code vs Contrat de validation** : les tests écrits après coup confirment les décisions de l'agent ; le contrat écrit avant le code vérifie l'intention réelle indépendamment de l'implémentation `🟩 [VIDÉO]`.
>     
> - **Vérification statique vs Validation comportementale** : demander « le code a-t-il l'air correct ? » (lint/types/review) ne suffit pas ; il faut vérifier « l'application fonctionne-t-elle de bout en bout ? » `🟩 [VIDÉO]`.
>     
> - **Parallélisme global vs Parallélisme read-only ciblé** : on sérialise les écritures entre features pour éviter les conflits, et on parallélise uniquement les lectures (recherche codebase, recherche API, revues de code) `🟩 [VIDÉO]`.
>     
> - **Logique en dur vs Prompts/Skills** : une machine à états codée en dur vieillit mal ; ~700 lignes de texte + skills évoluent avec les modèles, tandis que le code déterministe se limite au _bookkeeping_ bloquant `🟩 [VIDÉO]`.
>     

Extrait de code

```
mindmap
  root((Architecture Missions))
    Taxonomie 5 Patterns
      Delegation
      Creator-Verifier
      Broadcast
      Negotiation
      Direct Communication exclu
    Trois Roles
      Orchestrator planification
      Workers implementation propre
      Validators verification adversariale
    Mecanismes Cles
      Contrat de validation amont
      Handoffs structures
      Execution serielle et read-only parallele
      Mission Control asynchrone
    Modeles et Evolution
      Droid Whispering par role
      Architecture model-agnostic
      Bitter Lesson prompts et skills
```

## 🏗️ 4. Méthode & étapes de conception

### Étape 1 — Cadrage conversationnel et planification stratégique

|**Élément**|**Contenu**|
|---|---|
|🎯 But|Clarifier le problème, lever les ambiguïtés et produire un plan exécutable avant d'écrire la moindre ligne de code `🟩 [VIDÉO]`|
|📥 Entrées nécessaires|Description de l'objectif par l'humain et accès au contexte du dépôt / problème `🟩 [VIDÉO]`|
|🛠️ Actions concrètes|Dialoguer avec l'Orchestrator (qui joue le rôle de _sounding board_, pose des questions stratégiques et challenge les exigences floues) jusqu'à approbation du plan `🟩 [VIDÉO]`|
|📤 Livrable / sortie|Plan validé comprenant : liste de **features**, découpage en **milestones**, **contrat de validation** (assertions mappées aux features) et **skills** spécifiques à la mission `🟩 [VIDÉO]`|
|✅ Critère de validation|Approbation explicite par l'humain et couverture complète : la somme des features couvre 100 % des assertions du contrat `🟩 [VIDÉO]`|
|⚠️ Erreur fréquente|Accepter un cadrage vague sans « débattre » (_argue_) avec l'Orchestrator sur le périmètre ou repousser la définition du « terminé » après le code `🟩 [VIDÉO]`|
|🟩/🟨|`🟩 [VIDÉO]`|

### Étape 2 — Affectation des modèles par rôle (_Droid Whispering_)

|**Élément**|**Contenu**|
|---|---|
|🎯 But|Exploiter les forces cognitives distinctes de plusieurs LLM et éviter les biais partagés `🟩 [VIDÉO]`|
|📥 Entrées nécessaires|Modèles disponibles (multi-fournisseurs ou _open-weight_) et connaissance empirique de leurs points forts/faibles `🟩 [VIDÉO]`|
|🛠️ Actions concrètes|Configurer un modèle lent/réflexif pour l'Orchestrator, un modèle fluide/rapide/créatif pour les Workers, et un modèle rigoureux dans le suivi d'instructions (idéalement d'un autre fournisseur) pour les Validators `🟩 [VIDÉO]`|
|📤 Livrable / sortie|Configuration _model-agnostic_ assignant un modèle à chaque siège (ou personnalisation des valeurs par défaut) `🟩 [VIDÉO]`|
|✅ Critère de validation|Absence de dépendance à un fournisseur unique dont le maillon faible briderait un rôle critique `🟩 [VIDÉO]`|
|⚠️ Erreur fréquente|Utiliser le même modèle pour coder et valider, héritant ainsi des mêmes biais issus des données d'entraînement `🟩 [VIDÉO]`|
|🟩/🟨|`🟩 [VIDÉO]`|

### Étape 3 — Implémentation sérielle des features par des Workers isolés

|**Élément**|**Contenu**|
|---|---|
|🎯 But|Implémenter les features d'un milestone une par une sans conflit d'état ni pollution contextuelle `🟩 [VIDÉO]`|
|📥 Entrées nécessaires|Spécification de la feature, assertions assignées, skills de la mission, état partagé (_broadcast_) et dépôt Git propre issu du worker précédent `🟩 [VIDÉO]`|
|🛠️ Actions concrètes|Lancer un seul Worker à la fois dans un contexte vierge ; autoriser des sous-agents en parallèle uniquement en lecture (recherche codebase, recherche API) ; coder, exécuter les commandes nécessaires, commiter sur Git et rédiger le **handoff structuré** `🟩 [VIDÉO]`|
|📤 Livrable / sortie|Commit Git fonctionnel + rapport de handoff (fait, non fait, commandes et codes de sortie, problèmes rencontrés, conformité aux procédures) `🟩 [VIDÉO]`|
|✅ Critère de validation|Code commité proprement sur Git et handoff structuré complet vérifiable par la couche de _bookkeeping_ `🟩 [VIDÉO]`|
|⚠️ Erreur fréquente|Lancer plusieurs Workers en parallèle sur le même dépôt (écrasements, doublons, incohérences) ou accepter un simple « c'est terminé » sans journal des commandes/erreurs `🟩 [VIDÉO]`|
|🟩/🟨|`🟩 [VIDÉO]`|

### Étape 4 — Validation adversariale à la frontière de chaque milestone

|**Élément**|**Contenu**|
|---|---|
|🎯 But|Détecter les défauts techniques et comportementaux de bout en bout sans biais de confirmation `🟩 [VIDÉO]`|
|📥 Entrées nécessaires|État du dépôt Git en fin de milestone, contrat de validation et application exécutable `🟩 [VIDÉO]`|
|🛠️ Actions concrètes|Exécuter séquentiellement deux validateurs vierges : (1) **Scrutiny Validator** (suite de tests, type checking, lint + agents de revue de code en parallèle par feature) ; (2) **User Testing Validator** (démarrage de l'app réelle, interactions via _computer use_ : formulaires, boutons, rendu, parcours complets) `🟩 [VIDÉO]`|
|📤 Livrable / sortie|Verdicts sur les assertions du contrat, rapports de revue et constats de bugs fonctionnels réels `🟩 [VIDÉO]`|
|✅ Critère de validation|Toutes les assertions du milestone vérifiées en conditions réelles, ou anomalies documentées avec précision `🟩 [VIDÉO]`|
|⚠️ Erreur fréquente|Se limiter au lint/tests unitaires écrits par le worker, ou partager l'historique de session du worker avec le validateur `🟩 [VIDÉO]`|
|🟩/🟨|`🟩 [VIDÉO]`|

### Étape 5 — Auto-correction (_Self-Healing_), négociation de scope et supervision asynchrone

|**Élément**|**Contenu**|
|---|---|
|🎯 But|Corriger les écarts détectés aux frontières de milestone et maintenir la trajectoire sur plusieurs jours `🟩 [VIDÉO]`|
|📥 Entrées nécessaires|Handoffs structurés des workers et rapports des validateurs `🟩 [VIDÉO]`|
|🛠️ Actions concrètes|Bloquer mécaniquement la progression si des anomalies de handoff ne sont pas résolues ; faire évaluer par l'Orchestrator les constats (_negotiation_), créer des features correctives (_follow-up features_), ajuster le scope et diffuser l'état mis à jour (_broadcast_) ; superviser l'avancement et le budget dans **Mission Control** `🟩 [VIDÉO]`|
|📤 Livrable / sortie|Backlog de correction exécuté jusqu'à validation complète, puis codebase finale livrée (plus propre qu'au départ, dotée de tests unitaires, E2E et skills) `🟩 [VIDÉO]`|
|✅ Critère de validation|100 % des assertions du contrat de validation satisfaites, aucun problème de handoff non traité, budget maîtrisé `🟩 [VIDÉO]`|
|⚠️ Erreur fréquente|Supposer que la validation passe du premier coup (en production, elle échoue presque toujours initialement) ou tenter de superviser un run multi-jours via une interface de chat classique `🟩 [VIDÉO]`|
|🟩/🟨|`🟩 [VIDÉO]`|

Extrait de code

```
flowchart TD
    A["Intention humaine / Besoin"] --> B["Orchestrator : Cadrage conversationnel"]
    B --> C["Plan + Features + Milestones + Contrat de validation + Skills"]
    C --> D{"Approbation humaine"}
    D -->|Ajustement| B
    D -->|Approuve| E["Worker isolé : Contexte vierge + Lecture parallele"]
    E --> F["Implementation + Commit Git + Handoff structure"]
    F --> G{"Fin de Milestone ?"}
    G -->|Non, feature suivante en serie| E
    G -->|Oui| H["Scrutiny Validator : Tests, Lint, Types, Reviews paralleles"]
    H --> I["User Testing Validator : App live + Computer Use E2E"]
    I --> J{"Contrat satisfait et Handoffs propres ?"}
    J -->|KO : Blocage deterministe| K["Orchestrator : Features correctives / Rescope / Broadcast"]
    K --> E
    J -->|OK| L{"Autres Milestones ?"}
    L -->|Oui| E
    L -->|Non| M["Livraison finale : Codebase propre + Tests + Skills"]
```

## 📊 5. Matrice d'extraction de la valeur (cœur de la note)

|**#**|**💡 Unité de valeur**|**🔴 Problème résolu**|**⚙️ Mécanisme proposé**|**📋 Prérequis**|**💰 Effort**|**⚠️ Risque**|**🎯 Applicabilité**|**🟩/🟨**|
|---|---|---|---|---|---|---|---|---|
|1|**Contrat de validation avant code**|Tests post-implémentation qui confirment le code au lieu de détecter les bugs (dérive)|Rédiger durant la planification des assertions (jusqu'à des centaines) mappées aux features avant toute écriture de code|Phase de spécification rigoureuse|moyen|Assertions mal spécifiées bloquant ou laissant passer des défauts|forte|`🟩 [VIDÉO]`|
|2|**Séparation stricte Creator-Verifier (contexte vierge)**|Biais de coûts irrécupérables (_sunk cost bias_) de l'agent qui veut que son code passe|Lancer des validateurs indépendants n'ayant jamais vu le code ni l'historique d'implémentation|Orchestration capable de spawn des sessions isolées|faible|Surcoût en tokens pour relire le contexte du code|forte|`🟩 [VIDÉO]`|
|3|**Validation comportementale E2E (_User Testing Validator_)**|Code syntaxiquement valide et testé unitairement mais cassé en usage réel|Agent QA lançant l'application réelle et testant formulaires, boutons et rendu via _computer use_|Environnement exécutable + outil de _computer use_ / automation UI|élevé|Latence élevée (temps réel dominant la durée murale) et fragilité d'exécution live|moyenne|`🟩 [VIDÉO]`|
|4|**Contexte propre par feature + commits Git**|Dégradation de l'attention et accumulation de bruit dans les longues sessions|Un worker vierge par feature, commit Git systématique à la fin pour passer un état propre au suivant|Dépôt Git + découpage granulaire en features|faible|Mauvais découpage rendant une feature trop grosse pour une session|forte|`🟩 [VIDÉO]`|
|5|**Handoffs structurés obligatoires**|Perte de mémoire entre agents sur des runs de plusieurs jours (jusqu'à 16 jours observés)|Imposer un rapport structuré : fait, non fait, commandes + exit codes, anomalies, respect des procédures|Schéma de handoff + contrôle bloquant|faible|Rapports superficiels si le contrôle de conformité est trop laxiste|forte|`🟩 [VIDÉO]`|
|6|**Exécution sérielle + parallélisme read-only**|Conflits d'écriture, doublons, incohérences architecturales et gaspillage de tokens en multi-agent parallèle|Un seul worker/validateur actif en écriture ; sous-agents parallèles uniquement pour recherche codebase, recherche API et revues de code|Orchestrateur distinguant tâches _read-only_ et _write_|faible|Temps d'exécution perçu comme plus lent sur le papier|forte|`🟩 [VIDÉO]`|
|7|**Exclusion de la communication directe (_Direct Communication_)**|Fragmentation d'état et perte de source unique de vérité quand les agents s'écrivent directement|Centraliser la coordination via état partagé (_broadcast_) et frontières de milestone (_orchestrator_)|État de mission centralisé|faible|Goulot potentiel si l'état partagé devient mal structuré|forte|`🟩 [VIDÉO]`|
|8|**Spécialisation des modèles par rôle (_Droid Whispering_)**|Aucun modèle/fournisseur n'excelle à la fois en raisonnement, fluidité de code et suivi strict d'instructions|Orchestrator = raisonnement lent ; Worker = rapidité/fluidité code ; Validator = suivi strict d'instructions (+ autre fournisseur pour éviter le biais d'entraînement partagé)|Architecture _model-agnostic_ multi-fournisseurs|moyen|Complexité de calibration et de suivi des évolutions de modèles|forte|`🟩 [VIDÉO]`|
|9|**Compensation de modèles non-frontier par le harness**|Coût ou dépendance aux modèles propriétaires de pointe|Utiliser contrats de validation et checkpoints de milestone pour faire tourner efficacement des modèles _open-weight_|Harness robuste avec validation stricte|moyen|Plus d'itérations correctives nécessaires si le modèle de base est faible|moyenne|`🟩 [VIDÉO]`|
|10|**Architecture compatible _Bitter Lesson_**|Obsolescence d'un orchestrateur codé en dur à chaque sortie de nouveau modèle|Mettre la logique d'orchestration dans ~700 lignes de prompts + skills (`AGENTS.md`), ne garder en dur que le _bookkeeping_ bloquant|Discipline d'ingénierie de prompts et de skills|moyen|Comportement non déterministe si le _bookkeeping_ est trop faible|forte|`🟩 [VIDÉO]`|
|11|**Boucle d'auto-correction (_Self-Healing_) par features de suivi**|Échec quasi systématique de la première passe de validation|Bloquer l'avancement en fin de milestone et faire créer par l'Orchestrator des _follow-up features_ ciblées|Validation structurée + budget d'itérations|moyen|Boucles infinies ou dérive de coût sans plafond budgétaire|forte|`🟩 [VIDÉO]`|
|12|**Supervision asynchrone dédiée (_Mission Control_)**|Interface de chat inadaptée aux runs multi-jours|Vue dédiée affichant avancement, budget consommé vs initial, worker actif et résumés de handoff|Persistance des métriques et journaux d'exécution|élevé|Effort de construction/maintenance d'une interface dédiée|moyenne|`🟩 [VIDÉO]`|
|13|**Utilisation intensive du _Prompt Caching_**|Explosion du coût en tokens sur des missions longues|Exploiter massivement le _prompt caching_ sur les préfixes/contextes récurrents de la mission|Fournisseur/API supportant le _prompt caching_|faible|Efficacité réduite si le prompt système change trop souvent|forte|`🟩 [VIDÉO]`|
|14|**Codebase auto-améliorante en sortie**|Dette technique habituelle générée par du code IA non encadré|Livrer systématiquement tests unitaires, tests E2E (50 % des lignes, 90 % de couverture sur le clone Slack) et skills réutilisables|Contrats exigeant couverture et qualité|moyen|Surcharge de maintenance des tests si mal ciblés|forte|`🟩 [VIDÉO]`|

### Les 3 unités de valeur à plus fort ratio impact/effort

1. **Contrat de validation rédigé avant le code (#1)** `🟩 [VIDÉO]` Définir les critères de succès sous forme d'assertions comportementales avant toute implémentation casse net le cercle vicieux des tests complaisants. Chaque feature sait exactement quelles assertions satisfaire, et la vérification finale juge l'intention réelle plutôt que la rationalisation a posteriori de l'agent. C'est le levier principal qui empêche la dérive sur la durée.
    
    > [!tip] Application directe Avant de lancer un agent de code, rédige (ou fais générer et valide manuellement) un fichier `VALIDATION_CONTRACT.md` listant des assertions observables numérotées, puis mappe chaque tâche à ses IDs d'assertions.
    
2. **Exécution sérielle + contexte vierge par tâche + handoffs structurés (#4, #5, #6)** `🟩 [VIDÉO]` Exécuter une seule tâche d'écriture à la fois dans une session propre, commiter sur Git et exiger un rapport standardisé (fait, restant, commandes + codes de sortie, anomalies) élimine à la fois les conflits Git multi-agents et la dégradation de contexte. Le taux d'erreur chute drastiquement et la fiabilité se cumule tâche après tâche.
    
    > [!tip] Application directe Résiste à la tentation des _worktrees_ parallèles pour des features couplées : enchaîne tes tâches une à une avec un reset de contexte entre chaque commit, en imposant un template de handoff écrit dans un fichier de suivi.
    
3. **Séparation Creator-Verifier avec spécialisation des modèles (#2, #8)** `🟩 [VIDÉO]` Confier la revue et la validation à un agent neuf — idéalement propulsé par un autre fournisseur de LLM — neutralise le biais de confirmation et les angles morts communs d'entraînement. L'implémenteur reste rapide et créatif, tandis que le vérificateur reste strict et impartial.
    
    > [!tip] Application directe Ne demande jamais à la session qui vient de coder de s'auto-valider : ouvre une session vierge avec un autre modèle dédié à la vérification contre ton contrat de validation et le `git diff`.
    

## ✅ 6. Pratiques recommandées

### 🟢 Pratique — Rédiger un contrat de validation comportemental avant de coder

- **Ce que dit la vidéo** `🟩 [VIDÉO]` : L'Orchestrator produit durant la planification un _validation contract_ (jusqu'à des centaines d'assertions sur des projets complexes) où chaque feature reçoit une ou plusieurs assertions ; la somme des features couvre toutes les assertions.
    
- **Le raisonnement sous-jacent** : Les tests écrits après le code sont façonnés par le code produit ; ils confirment les décisions au lieu de trouver les bugs, ce qui provoque une dérive silencieuse sur les tâches longues `🟩 [VIDÉO]`.
    
- **Mise en œuvre concrète** :
    
    1. Décrire le besoin et répondre aux questions de cadrage pour lever les zones d'ombre.
        
    2. Lister des assertions comportementales mesurables indépendantes de l'implémentation.
        
    3. Attacher chaque assertion à une feature précise avant d'autoriser le premier commit.
        
- **Quand ça ne s'applique pas** : Exploration jetable ultra-rapide ou prototype exploratoire où les critères de succès ne sont pas encore connaissables `🟨 [INFÉRENCE]`.
    

### 🟢 Pratique — Séparer l'implémentation et la validation dans des sessions adversariale à contexte vierge

- **Ce que dit la vidéo** `🟩 [VIDÉO]` : Ni le _Scrutiny Validator_ ni le _User Testing Validator_ n'ont vu le code ou participé à son écriture ; la validation est adversariale par conception.
    
- **Le raisonnement sous-jacent** : L'agent qui a écrit le code souffre de _sunk cost bias_ (il veut que sa solution marche). Un agent frais au contexte vierge repère beaucoup mieux les failles, comme en revue de code humaine `🟩 [VIDÉO]`.
    
- **Mise en œuvre concrète** :
    
    1. Clôturer la session du Worker après le commit Git.
        
    2. Lancer une nouvelle session de vérification (lint, types, tests, agents de revue de code dédiés par feature).
        
    3. Lancer un second validateur interagissant avec l'application exécutée de bout en bout.
        
- **Quand ça ne s'applique pas** : Micro-modifications triviales (renommage, typo) où le coût d'une double passe complète dépasse le risque `🟨 [INFÉRENCE]`.
    

### 🟢 Pratique — Exécuter les features en série et paralléliser uniquement le _read-only_

- **Ce que dit la vidéo** `🟩 [VIDÉO]` : Un seul Worker ou Validator s'exécute à la fois ; la parallélisation est réservée aux opérations de lecture (recherche dans la codebase, recherche d'API, revues de code parallèles par feature).
    
- **Le raisonnement sous-jacent** : En écriture parallèle, les agents se marchent dessus, dupliquent le travail et prennent des décisions architecturales incompatibles ; la coordination annule les gains de vitesse tout en brûlant des tokens. En série, la justesse se cumule (`correctness compounds`) `🟩 [VIDÉO]`.
    
- **Mise en œuvre concrète** :
    
    1. Ordonner les features en file séquentielle avec commit Git entre chaque unité.
        
    2. Déléguer en parallèle les sous-agents exploratoires (lecture de fichiers, docs API) et les revues de code indépendantes.
        
- **Quand ça ne s'applique pas** : Projets strictement partitionnés sans aucune surface partagée (et même là, l'auteur présente la parallélisation plus poussée des missions comme une question encore ouverte) `🟩 [VIDÉO]`.
    

### 🟢 Pratique — Imposer un handoff structuré et un blocage déterministe aux jalons

- **Ce que dit la vidéo** `🟩 [VIDÉO]` : Un worker ne peut pas simplement répondre « terminé » ; il remplit un handoff (fait, non fait, commandes et exit codes, problèmes découverts, respect des procédures). La couche déterministe bloque l'avancement si des anomalies de handoff restent non traitées.
    
- **Le raisonnement sous-jacent** : On ne peut pas espérer que des agents « se souviennent » sur plusieurs jours ; les forcer à écrire les faits observables et bloquer la suite permet l'auto-réparation (_self-healing_) aux frontières de milestone `🟩 [VIDÉO]`.
    
- **Mise en œuvre concrète** :
    
    1. Définir un format de sortie obligatoire en fin de worker (statut, commandes exécutées, codes de retour, écarts).
        
    2. Vérifier ce handoff par un script/contrôle déterministe avant de débloquer la feature ou le milestone suivant.
        
    3. Créer des _follow-up features_ dès qu'un écart est relevé.
        
- **Quand ça ne s'applique pas** : Tâche ponctuelle réalisable dans une seule session courte sans passage de relais `🟨 [INFÉRENCE]`.
    

### 🟢 Pratique — Choisir le modèle par rôle et garder l'orchestration dans des prompts/skills

- **Ce que dit la vidéo** `🟩 [VIDÉO]` : Raisonnement lent pour planifier, fluidité rapide pour coder, suivi strict d'instructions (+ fournisseur différent) pour valider ; logique d'orchestration dans ~700 lignes de texte et des skills (`AGENTS.md`), pas dans une machine à états codée en dur.
    
- **Le raisonnement sous-jacent** : Évite d'être limité par le point faible d'un seul fournisseur et permet à tout le système de progresser automatiquement à chaque nouvelle génération de LLM (_Bitter Lesson_) `🟩 [VIDÉO]`.
    
- **Mise en œuvre concrète** :
    
    1. Configurer une table de routage `rôle -> modèle/fournisseur` modifiable par projet.
        
    2. Écrire les règles de décomposition, de reprise sur échec et de travail dans des fichiers texte/skills versionnés.
        
    3. Limiter le code du harness au strict _bookkeeping_ (lancement des validateurs, verrouillage sur erreurs non résolues).
        
- **Quand ça ne s'applique pas** : Contrainte réglementaire ou contractuelle imposant un fournisseur unique et un workflow entièrement déterministe auditable `🟨 [INFÉRENCE]`.
    

### 🟢 Pratique — Activer massivement le _Prompt Caching_ et monitorer le budget

- **Ce que dit la vidéo** `🟩 [VIDÉO]` : Factory exploite fortement le _prompt caching_ pour compenser le coût des runs longs et suit dans _Mission Control_ le pourcentage d'avancement face au budget initial consommé.
    
- **Le raisonnement sous-jacent** : Des boucles multi-jours avec validation et _follow-up features_ consomment de nombreux tokens ; sans cache ni suivi budgétaire, l'économie du système dérape `🟩 [VIDÉO]`.
    
- **Mise en œuvre concrète** :
    
    1. Stabiliser les préfixes système (instructions d'orchestration, skills, contrat) pour maximiser les hits de cache.
        
    2. Suivre les tokens consommés et fixer une limite budgétaire explicite avant de lancer une boucle longue.
        
- **Quand ça ne s'applique pas** : Modèles locaux ou API ne facturant pas au token / ne supportant pas le caching `🟨 [INFÉRENCE]`.
    

> [!success] Top 3 des pratiques à adopter immédiatement
> 
>   
> 
> 1. **Contrat de validation amont** : définir les assertions attendues avant d'autoriser l'agent à coder `🟩 [VIDÉO]`.
>     
> 2. **Validation adversariale dans un contexte vierge** (et idéalement avec un autre modèle) plutôt que l'auto-vérification par l'agent codeur `🟩 [VIDÉO]`.
>     
> 3. **Exécution sérielle avec reset de contexte + commit Git + handoff structuré** entre chaque feature `🟩 [VIDÉO]`.
>     

## 🚫 7. Pratiques déconseillées / anti-patterns

| **❌ Anti-pattern**                                                                                     | **Pourquoi c'est dangereux**                                                                                                                  | **🎯 Ce qu'il faut faire à la place**                                                                               | **Gravité** |
| ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------- |
| **Paralléliser 10 agents d'écriture sur la même codebase** `🟩 [VIDÉO]`                                | Conflits d'édition, écrasement mutuel, travail dupliqué, incohérences architecturales, surcoût de coordination et gaspillage massif de tokens | Exécuter les features en série (un worker à la fois) et paralléliser uniquement les opérations _read-only_          | 🔴 critique |
| **Se fier aux tests écrits par l'agent après l'implémentation** `🟩 [VIDÉO]`                           | Biais de confirmation / _sunk cost bias_ : les tests valident ce qui a été codé au lieu de ce qui était voulu, masquant la dérive             | Rédiger un contrat de validation avant le code et faire vérifier par des agents indépendants                        | 🔴 critique |
| **Laisser les agents communiquer directement sans coordinateur (_Direct Communication_)** `🟩 [VIDÉO]` | L'état se fragmente dans des conversations séparées et le système perd sa source unique de vérité                                             | Passer par un état partagé central (_broadcast_), des handoffs structurés et un orchestrateur                       | 🔴 critique |
| **Coder l'orchestration en machine à états rigide en dur** `🟩 [VIDÉO]`                                | Architecture fragilisée et rendue obsolète à chaque nouvelle génération de LLM (violation du _Bitter Lesson_)                                 | Placer la logique de décomposition et gestion d'erreurs dans des prompts/skills et limiter le code au _bookkeeping_ | 🟠 moyen    |
| **Tout faire tourner dans une seule session de chat longue** `🟩 [VIDÉO]`                              | Dégradation de l'attention, bagage contextuel accumulé, impossibilité de superviser l'avancement et le budget sur plusieurs jours             | Découper en workers éphémères à contexte propre + vue de contrôle dédiée (avancement, budget, handoffs)             | 🟠 moyen    |
| **Se verrouiller sur un seul modèle / un seul fournisseur** `🟩 [VIDÉO]`                               | Le système est bridé par la plus faible capacité de cette famille de modèles et cumule les mêmes biais d'entraînement entre code et revue     | Spécialiser les modèles par rôle et diversifier le fournisseur entre implémentation et validation                   | 🟠 moyen    |
| **Accepter un « c'est fait » déclaratif sans traces d'exécution** `🟩 [VIDÉO]`                         | Impossible de détecter les commandes ignorées, échecs silencieux ou écarts de procédure ; l'auto-réparation échoue                            | Exiger un handoff structuré (commandes, codes de sortie, tâches restantes, anomalies) avec blocage en cas d'oubli   | 🟠 moyen    |
| **Se limiter à la vérification statique (lint / typecheck / review)** `🟩 [VIDÉO]`                     | Un code propre en apparence peut échouer sur les parcours utilisateurs réels                                                                  | Ajouter une validation comportementale bout-en-bout sur l'application lancée                                        | 🟡 mineur   |

> [!warning] Anti-pattern critique #1 — Le piège des tests post-implémentation
> 
> Quand un agent code une feature puis écrit ses tests dans la foulée, une couverture élevée donne une fausse sécurité : « les tests écrits après l'implémentation ne trouvent pas les bugs, ils confirment des décisions » `🟩 [VIDÉO]`. Sans contrat de validation défini _avant_ l'écriture et sans validateur vierge, la dérive est garantie sur les projets longs `🟩 [VIDÉO]`.
> 
>   

> [!warning] Anti-pattern critique #2 — Le faux gain de vitesse du parallélisme d'écriture
> 
> Lancer dix agents simultanément promet sur le papier un débit x10, mais en génie logiciel les conflits et décisions divergentes détruisent ce gain tout en brûlant les tokens `🟩 [VIDÉO]`. Sur des durées longues, la sérialisation propre bat la parallélisation chaotique car la fiabilité s'accumule au lieu des erreurs `🟩 [VIDÉO]`.
> 
>   

> [!warning] Anti-pattern critique #3 — La communication peer-to-peer non coordonnée
> 
> Permettre aux agents de s'envoyer des messages directs sans coordinateur central fragmente l'état du projet entre plusieurs fils et détruit toute source unique de vérité `🟩 [VIDÉO]`.
> 
>   

Extrait de code

```
quadrantChart
    title Arbitrage Effort vs Impact des pratiques de la video
    x-axis Faible effort --> Fort effort
    y-axis Faible impact --> Fort impact
    quadrant-1 A planifier
    quadrant-2 Quick wins
    quadrant-3 A ignorer
    quadrant-4 A deleguer ou reporter
    Contrat validation amont: [0.35, 0.92]
    Handoffs structures: [0.25, 0.85]
    Execution serielle Git: [0.20, 0.88]
    Creator Verifier isole: [0.30, 0.90]
    Prompt caching: [0.20, 0.72]
    Routage modeles par role: [0.45, 0.80]
    User Testing Computer Use: [0.85, 0.86]
    Dashboard Mission Control: [0.80, 0.65]
    Orchestration prompts skills: [0.50, 0.78]
```

## 🛠️ 8. Application à mon projet

_(Adapté au profil par défaut : développeur intermédiaire, projet logiciel solo, objectif d'automatisation.)_

  

### Ce qui s'applique directement

- **Cadrage + contrat de validation avant code** : rédiger un plan en milestones et un fichier d'assertions numérotées avant d'exécuter les agents `🟩 [VIDÉO]` `🟨 [INFÉRENCE]`.
    
- **Exécution sérielle avec contexte vierge et commits Git** : une session d'agent propre par feature, un commit vérifié entre chaque étape `🟩 [VIDÉO]`.
    
- **Handoffs structurés sur disque** : forcer chaque session d'agent à écrire un bilan standardisé (fait, non fait, commandes + exit codes, anomalies) `🟩 [VIDÉO]`.
    
- **Séparation Creator-Verifier + multi-modèles** : faire implémenter par un modèle rapide et relire/valider dans une nouvelle session par un modèle orienté suivi d'instructions (idéalement d'un autre fournisseur) `🟩 [VIDÉO]`.
    
- **Logique dans `AGENTS.md` et des skills** plutôt qu'un gros script d'orchestration rigide `🟩 [VIDÉO]`.
    
- **Activation du _prompt caching_** pour contenir les coûts en solo `🟩 [VIDÉO]`.
    

### Ce qui demande une adaptation

- **Mission Control** : construire un tableau de bord web dédié est disproportionné au début pour un projet solo ; adapter sous forme d'un fichier d'état versionné (`MISSION_STATE.md` / JSON) + un petit script CLI récapitulant l'avancement, les handoffs et la dépense tokens `🟨 [INFÉRENCE]`.
    
- **User Testing Validator via _computer use_** : coûteux en latence et en configuration initiale en solo ; adapter en commençant par une validation comportementale automatisée légère sur l'app locale (scénarios E2E exécutés sur l'application démarrée) avant d'introduire un agent _computer use_ complet `🟨 [INFÉRENCE]`.
    
- **Durée des runs (16–30 jours)** : en solo, cibler d'abord des cycles de quelques heures (ex. une nuit / un milestone de 3–5 features) avec plafond budgétaire strict avant d'envisager plusieurs jours `🟨 [INFÉRENCE]`.
    

### Ce qui ne s'applique pas (et pourquoi)

- **Passage à l'échelle d'une équipe de 5 ingénieurs sur 30 flux simultanés** : hors périmètre d'un projet solo (l'objectif ici est plutôt de multiplier la capacité d'un seul développeur sur 1 à 3 chantiers propres sans surcharge cognitive) `🟨 [INFÉRENCE]`.
    
- **Négociation complexe multi-équipes sur des ressources partagées à grande échelle** : en solo avec exécution sérielle stricte, la négociation se réduit à l'arbitrage de l'Orchestrator aux frontières de milestone (création de features correctives / rescoping) `🟨 [INFÉRENCE]`.
    

### Architecture cible (projet solo)

Extrait de code

```
flowchart TB
    Dev["Developpeur Solo : Objectif + Approbation + Budget"] --> Orch["Orchestrator : Modele Raisonnement"]
    Orch --> State["Etat partage : PLAN.md + VALIDATION_CONTRACT.md + AGENTS.md + Skills"]
    State --> Loop["Boucle deterministe legere : Bookkeeping + Blocage"]
    Loop --> Worker["Worker isole : Modele Code Fluide + Sous-agents Read-Only"]
    Worker --> Git["Commit Git propre + Handoff structure"]
    Git --> Gate{"Fin de Milestone ?"}
    Gate -->|Non| Loop
    Gate -->|Oui| Scrut["Scrutiny Validator : Autre fournisseur + Lint/Types/Tests/Review"]
    Scrut --> QA["User Testing Validator : App live + Verification E2E"]
    QA --> Check{"Assertions OK et Handoffs resolus ?"}
    Check -->|Non| Orch
    Check -->|Oui| Release["Milestone validee / Livraison"]
```

### Tableau d'écart

|**Dimension**|**Aujourd'hui (setup solo typique)**|**Cible (selon la vidéo)**|**Écart**|**Action**|
|---|---|---|---|---|
|**Contexte fourni à l'IA**|Session longue unique accumulant historique, essais et bruit `🟨 [INFÉRENCE]`|Contexte vierge par worker + état partagé (`AGENTS.md`, skills, contrat) + handoffs structurés `🟩 [VIDÉO]`|Fort|Passer à une session neuve par feature alimentée par des fichiers d'état compacts|
|**Boucle de validation**|L'agent code et écrit ses tests dans la même session ; revue rapide manuelle `🟨 [INFÉRENCE]`|Contrat rédigé avant code + _Scrutiny Validator_ + _User Testing Validator_ en contexte vierge `🟩 [VIDÉO]`|Très fort|Créer un contrat d'assertions amont et une étape de validation adversariale distincte|
|**Découpage des tâches**|Prompts ad hoc ou tentatives de parallélisme génératrices de conflits `🟨 [INFÉRENCE]`|Features sérielles regroupées en milestones, avec parallélisme limité aux lectures `🟩 [VIDÉO]`|Moyen|Découper en petites features séquentielles commitées sur Git|
|**Gestion des erreurs**|Correction manuelle en chat au fil de l'eau `🟨 [INFÉRENCE]`|Blocage déterministe sur anomalies de handoff + génération automatique de _follow-up features_ `🟩 [VIDÉO]`|Fort|Ajouter un contrôle automatique des handoffs et une boucle de remédiation par milestone|
|**Sécurité / permissions**|Peu de séparation entre lecture, écriture et budget consommé `🟨 [INFÉRENCE]`|Sous-agents en lecture seule, exécution encadrée par skills/procédures et suivi du budget initial `🟩 [VIDÉO]`|Moyen|Restreindre les sous-agents exploratoires au _read-only_ et plafonner le budget par mission|

## 🔁 9. Comment reproduire (protocole pas à pas)

1. - [ ] **Prérequis**
        
    - Un dépôt Git propre avec une suite de commandes vérifiables (build, lint, typecheck, tests) `🟩 [VIDÉO]`.
        
    - Accès à un CLI/harness agentique capable de lancer des sessions isolées (ex. Droid/Missions ou équivalent multi-modèles) `🟩 [VIDÉO]` `🟨 [INFÉRENCE]`.
        
    - Au moins deux modèles distincts (idéalement de deux fournisseurs différents) : un pour planifier, un rapide pour coder, un rigoureux pour valider `🟩 [VIDÉO]`.
        
    - Le _prompt caching_ activé côté API et un plafond budgétaire défini `🟩 [VIDÉO]`.
        
2. - [ ] **Setup minimal (preuve de concept sur 1 milestone de 2–3 features)**
        
    - Créer un fichier `AGENTS.md` (conventions, commandes de test/build) et un dossier `skills/` décrivant la procédure d'un worker et le format exact du handoff `🟩 [VIDÉO]`.
        
    - Lancer une session **Orchestrator** : exposer le besoin, répondre aux questions de cadrage et « débattre » le périmètre jusqu'à obtenir un plan + un `VALIDATION_CONTRACT.md` (assertions numérotées mappées à chaque feature) `🟩 [VIDÉO]`.
        
    - Lancer un seul **Worker** en contexte vierge sur la Feature 1, exiger un commit Git propre et un fichier `handoffs/feature-1.md` (fait, non fait, commandes + exit codes, anomalies, conformité procédure) `🟩 [VIDÉO]`.
        
    - Lancer un **Scrutiny Validator** en contexte vierge (autre modèle) sur le diff + les commandes de vérification + les assertions de la Feature 1 `🟩 [VIDÉO]`.
        
3. - [ ] **Montée en complexité progressive**
        
    - Enchaîner toutes les features d'un milestone en **série** (1 worker à la fois), en autorisant des sous-agents _read-only_ pour la recherche codebase/API `🟩 [VIDÉO]`.
        
    - Ajouter le **User Testing Validator** en fin de milestone pour démarrer l'application réelle et tester les parcours bout-en-bout `🟩 [VIDÉO]`.
        
    - Brancher la couche déterministe de _bookkeeping_ : bloquer le passage au milestone suivant tant que les anomalies de handoff ou les échecs d'assertions n'ont pas produit et validé des _follow-up features_ `🟩 [VIDÉO]`.
        
    - Mettre en place une vue de suivi asynchrone (avancement, budget brûlé, derniers handoffs) pour lancer des runs sans supervision continue `🟩 [VIDÉO]`.
        
4. - [ ] **Points de contrôle (vérification à chaque étape)**
        
    - _Fin de planification_ : chaque assertion du contrat est rattachée à au moins une feature, et aucun prérequis flou ne subsiste `🟩 [VIDÉO]`.
        
    - _Fin de chaque worker_ : le dépôt Git est propre avec un commit isolé ; le handoff contient les commandes réellement lancées et leurs codes de sortie exacts `🟩 [VIDÉO]`.
        
    - _Fin de chaque milestone_ : les deux validateurs (Scrutiny + User Testing) ont tourné dans un contexte vierge ; tout échec a généré une feature corrective `🟩 [VIDÉO]`.
        
5. - [ ] **Critères de succès mesurables**
        
    - **Couverture & tests** : part importante de tests et couverture élevée en fin de mission (ordre de grandeur observé dans la vidéo sur le clone Slack : ~50 % des lignes de code en tests et ~90 % de couverture) `🟩 [VIDÉO]`.
        
    - **Auto-réparation effective** : les défauts détectés lors de la première passe de validation (qui échoue quasi systématiquement) sont corrigés via _follow-up features_ sans intervention humaine `🟩 [VIDÉO]`.
        
    - **Maîtrise du coût** : dépense dans le budget initial avec ratio d'implémentation/tokens suivi (dans l'exemple Slack : ~60 % du temps et ~60 % des tokens pour l'implémentation) et _prompt caching_ actif `🟩 [VIDÉO]`.
        
    - **Autonomie** : capacité à lancer un milestone complet de façon asynchrone et revenir à un dépôt plus propre qu'au départ `🟩 [VIDÉO]`.
        

> [!example] Cas d'usage jouet de bout en bout — Ajout d'un module de gestion de tâches (CRUD + filtre)
> 
>   
> 
> - **Entrée** : Demande humaine : « Ajouter une page de gestion de tâches avec création, marquage terminé et filtre par statut. »
>     
> - **Planification (Orchestrator)** : Questions sur la persistance et la validation de formulaire → production de 1 milestone, 3 features (`F1` modèle/API, `F2` interface CRUD, `F3` filtres) et d'un contrat de validation (`A1` création persistée, `A2` titre vide rejeté, `A3` bascule terminé visible après rechargement, `A4` filtre affiche uniquement le statut choisi).
>     
> - **Traitement (Workers en série)** : `Worker 1` (contexte vierge) implémente `F1`, lance les tests API, commite et écrit son handoff (exit code 0). `Worker 2` repart sur ce commit propre pour `F2`, puis `Worker 3` pour `F3`.
>     
> - **Validation (Milestone)** : Le _Scrutiny Validator_ (autre modèle, contexte vierge) vérifie lint, types, tests et passe en revue les 3 features en parallèle. Le _User Testing Validator_ démarre l'application, soumet un formulaire vide (`A2`), crée une tâche (`A1`), recharge la page (`A3`) et clique les filtres (`A4`). Il découvre que `A3` échoue après rechargement.
>     
> - **Auto-correction & sortie attendue** : Le système bloque la clôture, l'Orchestrator crée une _follow-up feature_ `F4` pour corriger la synchronisation d'état, `Worker 4` corrige et commite, les validateurs repassent au vert → module livré, couvert par tests unitaires et E2E, sans supervision manuelle en cours de route `🟨 [INFÉRENCE]`.
>     

## 🗺️ 10. Roadmap

|**Horizon**|**Objectif**|**Actions clés**|**Livrable**|**Critère de fin**|
|---|---|---|---|---|
|🟢 Semaine 1 — Fondations|Poser la discipline de planification, contrat amont, exécution sérielle et validation isolée|Rédiger `AGENTS.md` + skills de worker/handoff ; créer le premier `VALIDATION_CONTRACT.md` ; tester le binôme Worker / Scrutiny Validator (2 modèles) sur 1 milestone court|1 milestone complet livré avec handoffs structurés et validation adversariale|100 % des assertions du milestone validées sans auto-validation par le worker ; 0 conflit Git|
|🟡 Mois 1 — Automatisation|Automatiser la boucle de _self-healing_, la validation comportementale et le suivi budgétaire|Ajouter le blocage déterministe sur handoffs incomplets ; intégrer le _User Testing Validator_ sur l'app live ; activer le _prompt caching_ ; créer un suivi synthétique d'avancement et de budget|Pipeline autonome multi-milestones capable de générer et exécuter ses _follow-up features_|3 milestones consécutifs terminés en asynchrone (ex. sur une nuit) dans le budget fixé, avec hausse mesurable de couverture de tests|
|🔵 Trimestre — Industrialisation|Fiabiliser des missions longues, optimiser le _droid whispering_ et capitaliser les skills|Calibrer la matrice `rôle -> modèle` (y compris test de modèles _open-weight_ encadrés par le contrat) ; enrichir la bibliothèque de skills réutilisables ; mesurer taux d'échec 1re passe vs coût total|Système d'exécution autonome réutilisable sur plusieurs projets/migrations avec métriques de coût et qualité|Capacité à exécuter des refactors ou prototypes complets sur plusieurs jours avec codebase finale plus propre et coût/feature maîtrisé|

Extrait de code

```
gantt
    title Roadmap de mise en oeuvre (durees relatives en jours)
    dateFormat  X
    axisFormat %s
    section Fondations
    AGENTS.md et skills de handoff         :a1, 0, 2
    Premier contrat et boucle serielle     :a2, after a1, 3
    Validation adversariale multi-modeles  :a3, after a2, 2
    section Automatisation
    Blocage deterministe et self-healing   :b1, after a3, 7
    User Testing Validator E2E live        :b2, after b1, 8
    Prompt caching et suivi budget         :b3, after b2, 5
    section Industrialisation
    Calibration Droid Whispering           :c1, after b3, 15
    Missions longues et refactors          :c2, after c1, 20
    Capitalisation skills et metriques     :c3, after c2, 15
```

## 📋 11. Checklists de mise en œuvre

**Avant de commencer**

  

- [ ] J'ai clarifié l'objectif avec l'Orchestrator et résolu les exigences ambiguës `🟩 [VIDÉO]`.
    
- [ ] Le plan est découpé en features atomiques regroupées en milestones `🟩 [VIDÉO]`.
    
- [ ] Un **contrat de validation** comportemental est écrit _avant_ la première ligne de code et chaque assertion est mappée à au moins une feature `🟩 [VIDÉO]`.
    
- [ ] Les modèles sont assignés par rôle (raisonnement / code / validation, idéalement multi-fournisseurs) `🟩 [VIDÉO]`.
    
- [ ] `AGENTS.md`, les skills de mission et le format de handoff structuré sont en place `🟩 [VIDÉO]`.
    
- [ ] Le budget cible et le _prompt caching_ sont configurés `🟩 [VIDÉO]`.
    

**Pendant l'exécution**

  

- [ ] Un seul Worker ou Validator modifie la codebase à un instant T (exécution sérielle) `🟩 [VIDÉO]`.
    
- [ ] Chaque Worker démarre dans un contexte vierge et commite un état propre sur Git `🟩 [VIDÉO]`.
    
- [ ] Seules les tâches _read-only_ (recherche codebase, API, revues) sont parallélisées `🟩 [VIDÉO]`.
    
- [ ] Chaque Worker produit un handoff complet (fait, non fait, commandes + codes de sortie, problèmes, respect des procédures) `🟩 [VIDÉO]`.
    
- [ ] La progression est suivie de manière asynchrone (avancement, budget consommé, résumés de handoff) sans micro-management en chat `🟩 [VIDÉO]`.
    

**Avant de considérer que c'est terminé**

  

- [ ] Le _Scrutiny Validator_ (contexte vierge) a validé tests, typecheck, lint et revues de code par feature `🟩 [VIDÉO]`.
    
- [ ] Le _User Testing Validator_ (contexte vierge) a vérifié les parcours bout-en-bout sur l'application en fonctionnement `🟩 [VIDÉO]`.
    
- [ ] Toutes les anomalies de handoff et tous les échecs de première passe ont donné lieu à des _follow-up features_ validées `🟩 [VIDÉO]`.
    
- [ ] 100 % des assertions du contrat de validation sont satisfaites `🟩 [VIDÉO]`.
    
- [ ] La codebase finale (tests unitaires, E2E, skills) est plus propre et plus exploitable qu'au démarrage `🟩 [VIDÉO]`.
    

## 🧪 12. Limites, angles morts & points à vérifier

### Ce que la vidéo ne dit pas

- **Coût financier absolu et volume de tokens exacts** : les pourcentages sont donnés pour le clone de Slack (60 % implémentation, 50 % tests, 90 % couverture), mais ni le coût en dollars, ni le nombre exact de tokens, ni le taux de _cache hit_ ne sont énoncés oralement `🟩 [VIDÉO]` `🟨 [INFÉRENCE]`.
    
- **Noms précis des modèles par défaut** : l'orateur mentionne que Theo a établi des modèles par défaut et recommande de personnaliser par rôle, sans nommer les modèles exacts utilisés pour l'Orchestrator, les Workers et les Validators `🟩 [VIDÉO]`.
    
- **Contenu exact des ~700 lignes d'orchestration et des schémas de handoff** : la structure est décrite conceptuellement, mais les prompts et schémas exacts ne sont pas partagés dans la présentation `🟩 [VIDÉO]`.
    
- **Gestion des échecs non convergents** : que se passe-t-il si une _follow-up feature_ échoue en boucle ou si le contrat de validation lui-même contient une assertion contradictoire ou impossible ? Non abordé `🟨 [INFÉRENCE]`.
    
- **Sécurité / sandboxing d'exécution** : comment isoler les commandes arbitraires exécutées par les workers et les actions _computer use_ sur des environnements sensibles ou des données de production ? Non abordé `🟨 [INFÉRENCE]`.
    
- **Limites du _User Testing Validator_ hors UI web/desktop** : l'exemple décrit formulaires, boutons et rendu de pages ; l'adaptation à des systèmes purement backend, distribués, temps réel ou embarqués n'est pas détaillée `🟨 [INFÉRENCE]`.
    

### Hypothèses implicites de l'auteur

- L'application cible peut être démarrée localement/en environnement isolé de façon fiable pour le _User Testing Validator_ `🟨 [INFÉRENCE]`.
    
- L'humain est capable, dès la phase de cadrage, de valider un plan et un contrat d'assertions suffisamment fidèles au besoin réel (sans découverte produit majeure en cours de route) `🟨 [INFÉRENCE]`.
    
- Le temps mur (_wall-clock time_) allongé par la sérialisation et le _computer use_ est acceptable par rapport au gain de qualité et à l'économie d'attention humaine `🟩 [VIDÉO]` `🟨 [INFÉRENCE]`.
    

### Points à vérifier et tensions relevées

> [!question] Tension interne sur la répartition du temps (_wall-clock time_)
> 
> L'orateur affirme d'abord que la majeure partie du temps mur d'une mission est passée dans le _User Testing Validator_ à attendre l'exécution réelle de l'application, puis indique sur l'exemple du clone de Slack que **60 % du temps** (et 60 % des tokens) ont été consacrés à l'implémentation `🟩 [VIDÉO]`. Il faut vérifier si la part du _User Testing Validator_ varie fortement selon le type d'application ou si les 60 % d'implémentation sur Slack représentent un cas particulier.
> 
>   

> [!question] Efficacité réelle des modèles _open-weight_ sous contrat de validation
> 
> L'auteur affirme que la structure (contrats + checkpoints) permet de faire tourner des missions « très efficacement » même avec des modèles _open-weight_ `🟩 [VIDÉO]`, sans présenter de données comparatives (taux de réussite, nombre de _follow-up features_, coût total). À tester empiriquement avant de parier dessus.
> 
>   

> [!question] Seuil de complexité des 700 lignes de prompts
> 
> L'auteur souligne que modifier 4 phrases dans ~700 lignes d'orchestration peut changer radicalement la stratégie d'exécution `🟩 [VIDÉO]`. Ce levier puissant implique aussi une forte sensibilité aux modifications : comment tester la non-régression de ces prompts eux-mêmes ?
> 
>   

### Cas où la méthode casse

- **Spécifications mouvantes ou découverte produit exploratoire** : un contrat figé en amont devient contre-productif si le besoin change toutes les heures `🟨 [INFÉRENCE]`.
    
- **Codebases legacy non testables / dépendances externes impossibles à instancier** : sans exécution reproductible ni commandes de vérification fiables, les deux validateurs perdent leur levier `🟨 [INFÉRENCE]`.
    
- **Contraintes de latence très courtes** : pour un correctif urgent en production, la sérialisation + validation E2E lente par _computer use_ est trop lente `🟨 [INFÉRENCE]`.
    
- **Budgets très serrés sans _prompt caching_ ni plafond strict** : les boucles répétées de validation (qui échoue presque toujours au premier passage) + _follow-up features_ peuvent multiplier les coûts `🟩 [VIDÉO]` `🟨 [INFÉRENCE]`.
    

## 📚 13. Glossaire & liens

|**Terme**|**Définition**|**Lien**|
|---|---|---|
|**Delegation**|Pattern où un agent parent instancie un sous-agent pour une sous-tâche précise et récupère sa réponse `🟩 [VIDÉO]`|`[[Patterns Multi-Agents]]`|
|**Creator-Verifier**|Pattern séparant l'agent qui produit le code de l'agent frais qui le contrôle pour éliminer le biais de confirmation `🟩 [VIDÉO]`|`[[Validation Adversariale]]`|
|**Direct Communication**|Échange direct entre agents sans coordinateur central ; exclu par Factory car il fragmente l'état `🟩 [VIDÉO]`|`[[Patterns Multi-Agents]]`|
|**Negotiation**|Interaction entre agents autour d'une ressource partagée ou d'un arbitrage de scope (idéalement à somme positive) `🟩 [VIDÉO]`|`[[Patterns Multi-Agents]]`|
|**Broadcast**|Diffusion d'état, de contexte ou de contraintes partagées d'une source vers tous les agents de la mission `🟩 [VIDÉO]`|`[[Patterns Multi-Agents]]`|
|**Missions**|Architecture multi-agents de Factory combinant Orchestrator, Workers et Validators sur plusieurs jours `🟩 [VIDÉO]`|`[[Architecture Missions]]`|
|**Validation Contract**|Liste d'assertions comportementales rédigées avant tout code pour définir objectivement l'état « terminé » `🟩 [VIDÉO]`|`[[Validation Contract]]`|
|**Scrutiny Validator**|Validateur vérifiant tests, typage, lint et lançant des agents de revue de code dédiés par feature `🟩 [VIDÉO]`|`[[Scrutiny Validator]]`|
|**User Testing Validator**|Validateur QA exécutant l'application réelle et testant les parcours E2E via _computer use_ `🟩 [VIDÉO]`|`[[User Testing Validator]]`|
|**Structured Handoff**|Compte-rendu normalisé de fin de worker (fait, restant, commandes, codes de sortie, anomalies, procédures) `🟩 [VIDÉO]`|`[[Structured Handoff]]`|
|**Mission Control**|Interface asynchrone de suivi d'avancement, de budget, de worker actif et de résumés de handoff `🟩 [VIDÉO]`|`[[Mission Control]]`|
|**Droid Whispering**|Capacité à modéliser les forces/faiblesses des LLM et à affecter le bon modèle à chaque rôle d'un système multi-agents `🟩 [VIDÉO]`|`[[Droid Whispering]]`|
|**Bitter Lesson**|Principe de conception privilégiant prompts/skills légers sur la logique codée en dur pour bénéficier de chaque progrès des LLM `🟩 [VIDÉO]`|`[[Bitter Lesson]]`|
|**Prompt Caching**|Mécanisme de mise en cache des préfixes de prompt pour réduire le coût des exécutions longues `🟩 [VIDÉO]`|`[[Prompt Caching]]`|

### Wikilinks connexes à créer / relier dans le vault

- `[[Agents IA]]`
    
- `[[Architecture Multi-Agents]]`
    
- `[[AI Engineering]]`
    
- `[[Validation Contract]]`
    
- `[[AGENTS.md et Skills]]`
    
- `[[Gestion du Contexte LLM]]`
    
- `[[Evaluation des Agents de Code]]`
    
- `[[Goose Coding Agent]]`
    

## 🔎 14. Pour aller plus loin

1. **Mesurer le différentiel sériel vs parallèle sur mon propre dépôt** : sur un lot de 4 features liées, quel est l'écart réel en taux d'échec, conflits Git, temps total et coût en tokens entre 1 worker sériel et 2–3 workers parallèles ? `🟨 [INFÉRENCE]`
    
2. **Tester le cross-provider Creator-Verifier** : en utilisant un fournisseur pour l'implémentation et un autre pour le _Scrutiny Validator_, combien de bugs supplémentaires sont détectés par rapport à un même modèle en contexte vierge ? `🟩 [VIDÉO]` `🟨 [INFÉRENCE]`
    
3. **Évaluer la granularité optimale d'un contrat de validation** : à partir de quel nombre d'assertions par feature le contrat améliore-t-il la fiabilité sans sur-spécifier ni bloquer inutilement les workers ? `🟨 [INFÉRENCE]`
    
4. **Benchmarker un modèle _open-weight_ dans ce harness** : un modèle _open-weight_ encadré par un contrat de validation + handoffs structurés atteint-il un coût total inférieur (en comptant les _follow-up features_) à un modèle _frontier_ ? `🟩 [VIDÉO]` `🟨 [INFÉRENCE]`
    
5. **Parallélisation sûre à plus grande échelle** : comme le demande l'auteur en conclusion, comment partitionner des sous-modules ou orchestrer plusieurs Missions entre elles sans retomber dans les conflits d'état ? `🟩 [VIDÉO]`
    
6. **Automatiser la couche de _bookkeeping_ minimale** : quel est le plus petit script déterministe (ex. vérification JSON/Markdown du handoff + codes de sortie non nuls) qui bloque efficacement la dérive sans recréer une machine à états rigide ? `🟨 [INFÉRENCE]`
    
7. **Comparer _User Testing Validator_ par _computer use_ vs tests E2E scriptés** : pour quel type de bug visuel ou fonctionnel le _computer use_ apporte-t-il un gain réel qui justifie sa latence ? `🟨 [INFÉRENCE]`
    

## 🟦 15. Apports extérieurs (hors vidéo)

- `🟦 [AJOUT IA]` **Lien avec TDD / BDD / Acceptance Test-Driven Development (ATDD)** : le _Validation Contract_ formalise pour les agents une pratique éprouvée du génie logiciel (ATDD/BDD) où les critères d'acceptation exécutables précèdent l'implémentation pour empêcher le biais de confirmation. _(Justification : relie le concept à une littérature mature et directement outillable.)_
    
- `🟦 [AJOUT IA]` **Garde-fous d'arrêt (Circuit Breaker)** : dans toute boucle de _self-healing_ automatisée, ajouter un nombre maximal de _follow-up features_ par assertion (ex. 2–3 tentatives) et un plafond de coût dur (_hard budget cap_) avec escalade humaine évite les boucles infinies coûteuses. _(Justification : comble l'angle mort de la non-convergence non traité dans la vidéo.)_
    
- `🟦 [AJOUT IA]` **Sandboxing strict (conteneurs / permissions minimales)** : exécuter les workers et le _User Testing Validator_ dans un environnement isolé (conteneur Docker, réseau restreint, secrets absents ou factices) est indispensable dès qu'un agent lance des commandes shell ou contrôle un navigateur de façon autonome. _(Justification : couvre le risque sécurité absent de la présentation.)_
    
- `🟦 [AJOUT IA]` **Alternatives légères au _computer use_ pur pour le _User Testing Validator_** : en projet solo, combiner Playwright / Cypress (plus rapides, déterministes et peu coûteux en tokens) pour les parcours critiques avec une passe ponctuelle _browser/computer use_ pour les vérifications visuelles/exploratoires offre un meilleur compromis latence/coût. _(Justification : rend la validation comportementale praticable immédiatement à petite échelle.)_
    
- `🟦 [AJOUT IA]` **Versionnage et tests de régression sur les prompts d'orchestration** : puisque 4 phrases dans ~700 lignes changent fortement le comportement, versionner ces prompts dans Git avec un petit jeu de tâches de référence (_evals_ de régression) permet de mesurer l'impact réel de chaque retouche. _(Justification : adresse la fragilité des systèmes pilotés par prompts.)_
    

## ⭐ 16. Évaluation de la valeur de la vidéo

|**Critère**|**Note /5**|**Justification courte**|
|---|---|---|
|Densité informationnelle|4,5 / 5|Très peu de remplissage : taxonomie claire, architecture complète, contre-intuitions argumentées et chiffres de production sur 18 minutes.|
|Applicabilité immédiate|4,0 / 5|Les principes (contrat amont, contexte vierge, exécution sérielle, handoffs, multi-modèles) sont transposables dès aujourd'hui même hors Factory.|
|Originalité|4,0 / 5|Prises de position nettes et à contre-courant sur le sériel vs parallèle, le _Bitter Lesson_ en prompts et la validation comportementale adversariale.|
|Rigueur / preuves|3,0 / 5|Retour d'expérience crédible (Slack clone, run de 16 jours), mais chiffres partiels (coût/modèles absents), tension sur la répartition du temps et absence de démo/benchmark indépendant.|
|Clarté pédagogique|4,5 / 5|Progression logique limpide du problème (attention humaine) vers la taxonomie, l'architecture, les données de production et les principes pérennes.|

**Verdict :** Cette conférence est particulièrement utile aux développeurs et AI engineers qui veulent passer du « chat avec un agent de code » à des workflows autonomes fiables, et l'essentiel à en retenir en priorité est que la fiabilité multi-agents vient moins du parallélisme ou de la complexité du code d'orchestration que de la combinaison **contrat de validation avant code + exécution sérielle en contexte vierge + validation adversariale indépendante**.