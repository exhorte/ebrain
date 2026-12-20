---
title: "From Chaos to Choreography : Patterns d'orchestration multi-agents en production"
aliases:
  - "From Chaos to Choreography"
  - "Orchestration Multi-Agents Sandipan Bhaumik"
  - "Patterns Systèmes Distribués Multi-Agents"
type: analyse-video
source: https://youtu.be/2czYyrTzILg?si=pQ7iqllLhSuueTnJ
auteur: "Sandipan Bhaumik (Data & AI Tech Lead, Databricks) — chaîne AI Engineer"
date_analyse: 2026-12-12
tags:
  - ia/multi-agents
  - architecture/systemes-distribues
  - orchestration
  - choregraphie
  - langgraph
  - databricks
  - claude-code
  - devteam-ia
outils:
  - LangGraph
  - Databricks Mosaic AI Agent Framework
  - Agent Bricks
  - Unity Catalog
  - Delta Lake
  - MLflow
  - Databricks Model Serving
  - AI Gateway
  - Claude Code
niveau: avancé
statut: à-tester
fiabilite: 7.5/10
---

> [!info] Mode d'accès à la vidéo
> **Accès complet : image + audio (+ transcription intégrale).** Tous les schémas, matrices, slides et blocs de code Python affichés à l'écran ainsi que l'intégralité du discours audio ont été analysés.

---

## 1. En bref

> [!summary] Synthèse exécutive
> - **Sujet :** Application des patterns d'ingénierie des systèmes distribués (chorégraphie vs orchestration, état immuable versionné, contrats de données, *circuit breaker*, compensation *Saga*) pour fiabiliser les systèmes multi-agents IA en production.
> - **Résultat obtenu :** Un cadre architectural conceptuel et une architecture de référence complète sur Databricks (LangGraph + Unity Catalog + Delta Lake + MLflow + Model Serving), illustrés par un retour d'expérience bancaire et trois extraits de pseudo-code Python. Aucune démonstration live exécutée ni dépôt GitHub fonctionnel n'est livré.
> - **Public visé :** Ingénieurs IA, architectes data/plateforme et développeurs construisant des systèmes multi-agents dépassant le stade du prototype mono-agent.
> - **5 idées à retenir :**
>   1. **Un agent est une fonctionnalité ; cinq agents forment un système distribué.** La majorité des pannes en production viennent de l'architecture (conditions de course, cache périmé, pannes en cascade) et non du LLM ou des prompts.
>   2. **L'état mutable partagé est le principal anti-pattern.** Il faut le remplacer par des *snapshots* d'état immuables, versionnés et stockés en mode *append-only*.
>   3. **Les contrats de données (*data contracts*) bloquent les erreurs à la frontière.** Un agent ne doit jamais transmettre des données arbitraires ; chaque *handoff* doit valider schéma et seuils de qualité (ex. confiance, sources).
>   4. **Concevoir pour la panne est obligatoire.** Chaque appel d'agent doit être protégé par un *circuit breaker* (échec rapide, dégradation gracieuse) et chaque workflow critique doté d'une compensation (*Saga pattern*) pour annuler les effets partiels.
>   5. **L'orchestration centralisée bat la chorégraphie dès que le débogage et le *rollback* priment.** Ne choisir la chorégraphie événementielle qu'avec une observabilité irréprochable.
> - **Verdict (vaut-il la peine de reproduire ?) :** **Oui pour les patterns d'architecture, non pour la stack Databricks telle quelle dans ton contexte.** Les 5 patterns fondamentaux sont directement transposables à une DevTeam IA locale sous **Claude Code (Windows)** pour éviter le chaos entre sous-agents. En revanche, la vidéo ne fournit ni prompts systèmes, ni code exécutable complet, ni implémentation d'une DevTeam logicielle : il faudra reconstruire la couche d'implémentation (voir [[#8. Fichiers, prompts et commandes]] et [[#9. Roadmap de reproduction]]).

---

## 2. Résumé détaillé

### 2.1. Le constat : de la démo mono-agent au chaos multi-agents

Un agent unique (LLM + prompts + éventuellement RAG et *tool calls*) fonctionne très bien en démonstration et en production simple : il n'a zéro problème de coordination. Les problèmes explosent lorsque le produit demande de passer à cinq agents (ou plus) :
- L'agent A produit des données dont l'agent B dépend.
- L'agent C attend simultanément A et B.
- L'agent D modifie un état partagé pendant que B le lit.
- L'agent E plante et fait tomber l'ensemble du workflow.

L'auteur insiste sur la courbe de complexité : 1 agent = 0 connexion de coordination ; 2 agents = au moins 1 connexion ; 5 agents = au moins 10 connexions potentielles (et l'auteur affiche « 5 agents = 25x complex » sur la slide). Chaque connexion est un point de défaillance, un risque de *race condition* et un problème de synchronisation d'état.

### 2.2. Retour d'expérience en production (*War Story* : système de décision de crédit)

Dans une institution de services financiers, l'équipe déploie d'abord un seul agent (*Credit Score Calculation*) qui tourne deux semaines en production sans incident. Quatre agents sont ensuite ajoutés : *Income Verification*, *Risk Assessment*, *Fraud Detection* et *Final Approval*.

En trois jours, le système produit des approbations aberrantes : **20 % des décisions comportent des notations de risque erronées**, approuvant des clients qui auraient dû être signalés. L'équipe passe deux jours à investiguer (les slides mentionnent « Week 3 - 5 : Firefighting »).

**Cause racine identifiée :**
1. À `T = 0 ms`, l'agent *Credit Score Calculation* calcule un score de `750` et l'écrit dans PostgreSQL.
2. Une couche de cache intermédiaire existe pour les dossiers clients, mais l'invalidation du cache échoue / n'est pas coordonnée entre agents.
3. À `T = 500 ms`, l'agent *Risk Assessment* lit le dossier client via le cache et récupère une valeur périmée (`680`), conduisant à une mauvaise décision.

**Leçon clé :** le défaut ne venait ni du modèle ni des prompts, mais de la construction d'un système distribué sans pensée « systèmes distribués ».

### 2.3. Coordination : Chorégraphie vs Orchestration vs Hybride

L'auteur oppose deux grands paradigmes de coordination distribuée et propose une matrice de décision selon deux axes : **complexité du workflow** (Simple → Complexe) et **besoin d'autonomie** (Faible → Élevé).

| Pattern | Principe | Cas d'usage recommandés | Cas à éviter |
| :--- | :--- | :--- | :--- |
| **Chorégraphie** | Décentralisé, piloté par événements via un *Message Bus* (ex. `Research Agent` publie `research_completed`, `Analysis Agent` s'abonne et publie `analysis_ready`, `Report Agent` consomme). | Workflows naturellement événementiels, couplage faible, forte autonomie, ajout fréquent de nouveaux agents, **observabilité robuste déjà en place**. | Dépendances complexes, besoin de *rollback* centralisé, observabilité faible, débogage critique. |
| **Orchestration simple / complète** | Centralisé : un orchestrateur appelle chaque agent directement (séquentiel ou parallèle), gère les *retries*, l'état et les logs. Les agents sont « stupides » (*dumb*) et ne s'appellent jamais entre eux. | Dépendances complexes, besoin de *rollback*/compensation, tableau de bord unifié, workflows stables (ex. services financiers, conformité). | Forte autonomie exigée, intolérance au goulot d'étranglement central, workflows en changement permanent, besoin de scaling distribué pur. |
| **Hybride** | Chorégraphie combinée au **pattern Saga** pour la compensation des transactions distribuées. | Workflows à la fois **complexes** et nécessitant une **forte autonomie** des agents. | Workflows linéaires simples (sur-ingénierie). |

### 2.4. Gestion d'état : de l'état mutable partagé aux *snapshots* immuables

- **Anti-pattern (Shared Mutable State) :** plusieurs agents lisent et écrivent dans le même enregistrement en base en parallèle. Exemple : A et B lisent `680`, A écrit `750`, B écrit `720` → *last write wins* → la mise à jour de A est perdue (*lost update*). Bien que les SGBD modernes proposent des verrous (`SELECT ... FOR UPDATE`), des transactions explicites et l'isolation *serializable*, beaucoup d'équipes conservent les niveaux d'isolation par défaut et livrent des *race conditions* en production.
- **Pattern recommandé (Immutable State Snapshots with Versioning) :** chaque agent consomme un état figé (`state v1`) et produit un **nouvel objet d'état immuable** (`state v2`, version `n + 1`, auteur `created_by`), inséré dans un journal *append-only* (opérations `INSERT` uniquement, jamais d'`UPDATE` en place). Les *snapshots* peuvent être archivés en stockage *append-only* pour audit et *replay*, mais ne sont jamais partagés en lecture/écriture concurrente.
- **Bénéfices :** suppression des *race conditions* et lectures périmées, lignage clair (*lineage*), capacité de *rollback* vers `v(n-1)` et possibilité de faire une recherche dichotomique (*binary search*) dans l'historique des versions pour localiser l'agent fautif.

### 2.5. Contrats de données (*Data Contracts*) aux frontières

Un agent ne doit pas transmettre un payload arbitraire au suivant. Au point de passation (*handoff*), un validateur applique un contrat strict :
- Exemple montré : `Research Agent` promet `{findings, confidence, sources}` (l'audio mentionne aussi `timestamp`).
- Avant d'entrer dans `Analysis Agent`, les règles suivantes sont vérifiées : `confidence > 0.7`, `sources.length > 0`, `schema matches`.
- Si une règle échoue, le *handoff* est rejeté immédiatement à la frontière, évitant de propager des données médiocres trois agents plus loin. Sur Databricks, ces schémas d'entrée/sortie sont enregistrés et versionnés dans **Unity Catalog**.

### 2.6. Résilience : *Circuit Breaker* et *Compensation (Saga)*

Les pannes étant inévitables (*timeouts* LLM, *rate limits* API, crash en milieu de workflow), deux mécanismes sont détaillés :

1. **Circuit Breaker (échec rapide et reprise contrôlée) :**
   - **CLOSED (fonctionnement normal) :** les appels passent et les erreurs sont comptées. Après un seuil d'échecs consécutifs (ex. `5`), passage à **OPEN**.
   - **OPEN (échec rapide) :** tous les appels échouent immédiatement sans solliciter l'agent défaillant, protégeant le système contre la surcharge et les pannes en cascade. Permet une dégradation gracieuse (sauter l'agent, utiliser un cache, alerter un humain).
   - **HALF-OPEN (test de reprise) :** après un délai d'attente (ex. `60 secondes`), un nombre limité de requêtes de test est envoyé. Succès → retour à **CLOSED** et réinitialisation du compteur ; échec → retour à **OPEN** et réinitialisation du minuteur.
2. **Compensation / Saga Pattern (rollback distribué) :**
   - Chaque agent implémente deux méthodes obligatoires : `execute(state)` (action normale) et `compensate(state)` (annulation inverse).
   - L'orchestrateur enregistre dans une liste l'ordre des agents ayant réussi. Si un agent échoue en cours de route (ex. `Execution Agent` échoue à passer un ordre de trading), l'orchestrateur parcourt la liste **en ordre inverse** : `Execution Agent` (rien à annuler) → `Analysis Agent` (supprime le brouillon de recommandation) → `Research Agent` (vide les données de recherche mises en cache). On obtient ainsi une sémantique transactionnelle sans état partiel corrompu.

### 2.7. Architecture de production de référence (générique et Databricks)

L'architecture finale combine tous les patterns autour d'un orchestrateur central (« source unique de vérité ») :
- **Orchestrateur :** LangGraph connecté à **Databricks Mosaic AI Agent Framework** (gère le graphe DAG, le parallélisme, les *retries* et la logique de compensation Saga). L'auteur mentionne aussi **Agent Bricks** comme abstraction haut niveau packagée par Databricks.
- **Couche d'exposition et résilience :** **Databricks Model Serving** / Function Serving avec **AI Gateway** pour appliquer *circuit breakers*, *retries*, *timeouts* et *rate limits*.
- **Exécution des agents :** chaque agent est enregistré comme une fonction **Unity Catalog** (Python ou SQL) ou un modèle versionné, rendant les agents découvrables et gouvernés centralement.
- **Stockage d'état et données :** **Delta Lake** stocke les *snapshots* d'état immuables (chaque version est une nouvelle ligne dans une table Delta, jamais mise à jour en place) ainsi que les données métier.
- **Gouvernance & Observabilité :** **Unity Catalog** (contrats de données, contrôle d'accès, lignage, piste d'audit) et **MLflow** (traçage par agent, latence, entrées/sorties, consommation de tokens, transitions d'état du *circuit breaker*, évaluation via *LLM-as-a-judge*).

---

## 3. Concepts clés

- **[[Agent IA]]** : Unité autonome encapsulant un LLM, des prompts, éventuellement du RAG et des appels d'outils, transformant une entrée en sortie. En mode orchestré, l'auteur recommande de garder l'agent *dumb* sur la coordination (il reçoit un état immuable, fait son travail, renvoie un résultat).
- **[[Sous-agent]]** : Non nommé explicitement « sub-agent » dans la vidéo (l'auteur parle d'agents A, B, C, D appelés par un orchestrateur ou des fonctions Unity Catalog). *➕ Complément : dans [[Claude Code]], un sous-agent est une instance isolée définie dans `.claude/agents/*.md` avec sa propre fenêtre de contexte, son modèle et ses outils restreints, invoquée par l'agent principal (orchestrateur).*
- **[[Orchestrateur]]** vs **[[Chorégraphie]]** :
  - L'**Orchestrateur** est un coordinateur central (souvent basé sur un [[DAG]] comme [[LangGraph]]) qui détient la source de vérité, contrôle l'ordre d'exécution, le parallélisme, les *retries* et les *rollbacks*.
  - La **Chorégraphie** supprime le coordinateur central : les agents réagissent de manière décentralisée à des événements publiés sur un [[Message Bus]].
  - *Différence clé :* l'orchestration optimise la **contrôlabilité et le débogage** ; la chorégraphie optimise le **découplage et l'extensibilité** (au prix d'une observabilité très exigeante).
- **[[État immuable versionné]] (*Immutable State Snapshot*)** vs **[[Mémoire]] / [[Contexte]]** :
  - L'état immuable est un instantané figé (`v0`, `v1`, `v2`…) échangé entre agents via un stockage *append-only* (ex. table [[Delta Lake]]).
  - *➕ Complément : à distinguer du **contexte** (fenêtre de tokens éphémère d'un appel LLM) et de la **mémoire long terme** (connaissances persistantes cross-sessions). L'état versionné sert au **contrôle de workflow et à l'audit** d'une exécution donnée.*
- **[[Data Contract]] (Contrat de données)** : Spécification stricte (schéma typé + invariants métier, ex. `confidence > 0.7`) validée à la frontière de chaque *handoff* entre deux agents.
- **[[Circuit Breaker]]** : Disjoncteur logiciel à 3 états (`CLOSED`, `OPEN`, `HALF_OPEN`) protégeant un workflow contre les pannes répétées ou *timeouts* d'un agent aval, afin d'éviter les défaillances en cascade.
- **[[Saga Pattern]] (Compensation)** : Mécanisme de transaction distribuée où chaque étape réussie possède une opération inverse (`compensate`) déclenchée en ordre inverse si une étape ultérieure échoue.
- **[[Observabilité]] & [[Lignage]] (*Lineage*)** : Capacité à tracer chaque appel d'agent (entrées, sorties, latence, tokens, version d'état) et à remonter la chaîne causale d'une décision (ex. via [[MLflow]] et [[Unity Catalog]]).
- **[[Skill]] / [[MCP]] / [[Hooks]]** : Non abordé dans la vidéo. *➕ Complément : pour ta DevTeam sous [[Claude Code]], les **Skills** encapsulent des procédures réutilisables, les serveurs **[[MCP]]** standardisent l'accès aux outils externes (GitHub, bases, docs), et les **[[Hooks]]** (`PreToolUse`, `PostToolUse`, `Stop`) sont le mécanisme idéal sur Windows pour implémenter localement les **Data Contracts** (validation de schéma), le **Circuit Breaker** (compteur d'échecs) et la journalisation **append-only** sans faire confiance au seul prompt du LLM.*

---

## 4. Architecture de la DevTeam

### 4.1. Architecture de production présentée dans la vidéo (modèle de référence)

La vidéo ne présente pas une DevTeam de développement logiciel mais une **architecture multi-agents orchestrée de production** (générique puis déclinée sur Databricks).

```mermaid
flowchart LR
    subgraph ORCH["Orchestrateur Central (Source unique de vérité)"]
        WF["Workflow Engine (DAG / LangGraph)"]
        SS["State Store Append-Only (v0, v1, v2... / Delta Lake)"]
        OBS["Observabilité & Évaluation (MLflow + Unity Catalog)"]
    end

    CB1{"Circuit Breaker / Model Serving + AI Gateway"}
    CB2{"Circuit Breaker / Model Serving + AI Gateway"}
    CB3{"Circuit Breaker / Model Serving + AI Gateway"}
    CB4{"Circuit Breaker / Model Serving + AI Gateway"}

    DC1["Data Contract Validation"]
    DC2["Data Contract Validation"]

    A["Agent A (UC Function)"]
    B["Agent B (UC Function)"]
    C["Agent C (UC Function)"]
    D["Agent D (UC Function)"]

    WF -->|"Étape 1 + state v0"| CB1 --> A
    A -->|"return state v1"| DC1 --> SS
    SS -->|"Étape 2 parallèle + state v1"| CB2 --> B
    SS -->|"Étape 2 parallèle + state v1"| CB3 --> C
    B -->|"return state v2"| DC2
    C -->|"return state v3"| DC2
    DC2 --> SS
    SS -->|"Étape 3 + résultats combinés"| CB4 --> D
    D -.->|"Si échec : Saga compensate()"| WF
    WF -.-> OBS
```

### 4.2. Type d'orchestration et justification

- **Type retenu dans la vidéo :** **Orchestration centralisée hybride séquentielle + parallèle** pilotée par un **DAG** (Étape 1 séquentielle `A`, Étape 2 parallèle `B` et `C` lisant toutes deux l'état immuable `v1`, Étape 3 séquentielle `D` agrégeant les résultats), complétée par une boucle arrière **Saga** en cas d'échec.
- **Pourquoi ce choix :**
  - Les agents ne se parlent jamais directement : l'orchestrateur gère les dépendances, le parallélisme, les *retries* et l'état.
  - Garantit une **traçabilité complète** (quel agent a pris quelle décision, dans quel ordre, avec quelle version exacte des données).
  - Rend possibles le **débogage déterministe** (*binary search* sur les versions d'état) et le **rollback transactionnel** (indispensable dans les environnements exigeants comme la finance ou la santé).

### 4.3. ➕ Complément : Transposition pour ta DevTeam IA sous Claude Code (Windows)

Pour une DevTeam IA (spécification → architecture → implémentation → tests/sécurité → revue), le quadrant de la matrice de décision correspond à **Full Orchestration** (workflow complexe, besoin élevé de contrôle, de *rollback* Git et de reproductibilité).

```mermaid
flowchart TB
    USER["Demande utilisateur (Issue / Feature)"] --> ORCH["Orchestrateur Claude Code (Agent Principal / Lead)"]

    subgraph INFRA["Couche Infrastructure Locale (Windows)"]
        STATE[".devteam/state/vN.json (Append-Only immuable)"]
        HOOKS["Claude Code Hooks (PreToolUse / PostToolUse + Pydantic)"]
        CB[".devteam/circuit_breaker.json (Compteur échecs / Timeout)"]
        GIT["Git Worktrees / Branches (Support Saga Rollback)"]
        TRACE["MLflow Local / logs JSONL (Observabilité)"]
    end

    ORCH -->|"v0 -> Contrat Spec"| SPEC["Sous-agent Architect / Spec"]
    SPEC -->|"v1 validé"| HOOKS
    HOOKS --> STATE

    STATE -->|"v1 (parallèle)"| DEV["Sous-agent Dev (Backend/Frontend)"]
    STATE -->|"v1 (parallèle)"| TEST_WRITER["Sous-agent QA / Test Author"]

    DEV -->|"v2 + diff git"| HOOKS
    TEST_WRITER -->|"v3 + suite de tests"| HOOKS

    STATE -->|"v2 + v3"| REV["Sous-agent Security & Code Reviewer"]
    REV -->|"PASS"| MERGE["Validation Humaine & Merge"]
    REV -->|"FAIL"| CB
    CB -->|"CLOSED : retry borné"| DEV
    CB -->|"OPEN : fail fast + Saga"| GIT
    GIT -->|"git reset / worktree cleanup"| ORCH
    HOOKS -.-> TRACE
```

---

## 5. Fiches des agents

> [!note] Périmètre exact de la vidéo
> La vidéo utilise trois ensembles d'agents **à titre d'exemples illustratifs** (crédit bancaire, pipeline recherche/analyse/rapport ou trading, et agents génériques A/B/C/D). Elle **ne fournit aucun prompt système, aucun nom de modèle LLM, ni aucune définition fine d'outils ou de permissions**. Ces éléments sont marqués « Non abordé dans la vidéo » puis complétés en **➕ Complément** pour ta DevTeam IA.

### 5.1. Tableau récapitulatif des agents mentionnés dans la vidéo

| Agent (Vidéo) | Contexte / Scénario | Rôle montré ou dit | Modèle / Prompt système |
| :--- | :--- | :--- | :--- |
| **Credit Score Calculation** | War story (crédit) | Calcule le score de crédit (ex. `750`) et écrit en base PostgreSQL | Non abordé dans la vidéo |
| **Income Verification** | War story (crédit) | Vérifie les revenus du demandeur | Non abordé dans la vidéo |
| **Risk Assessment** | War story (crédit) | Lit le score client et évalue le risque (a lu `680` depuis le cache périmé) | Non abordé dans la vidéo |
| **Fraud Detection** | War story (crédit) | Détecte les signaux de fraude | Non abordé dans la vidéo |
| **Final Approval** | War story (crédit) | Prend la décision finale d'approbation | Non abordé dans la vidéo |
| **Research Agent** | Chorégraphie, Contrats, Saga | Collecte des données de marché sur le web ; produit `findings`, `confidence`, `sources` ; publie `research_completed` ; compense en vidant son cache | Non abordé dans la vidéo |
| **Analysis Agent** | Chorégraphie, Contrats, Saga | Consomme la sortie recherche si contrat valide ; rédige une recommandation d'investissement ; publie `analysis_ready` ; compense en supprimant le brouillon | Non abordé dans la vidéo |
| **Report Agent** | Chorégraphie | Consomme `analysis_ready` et génère le rapport final | Non abordé dans la vidéo |
| **Execution Agent** | Saga / Compensation | Passe l'ordre de trading (*places trade order*) ; si échec, rien à annuler et déclenche la compensation amont | Non abordé dans la vidéo |
| **Agents A, B, C, D** | Architecture Production | Fonctions **Unity Catalog** (SQL/Python) ou modèles enregistrés, appelés par LangGraph via Model Serving | Non abordé dans la vidéo |

### 5.2. Fiches détaillées des agents du scénario complet de la vidéo (Research → Analysis → Execution)

#### Agent 1 : Research Agent
- **Mission :** Collecter des données de marché sur le web et structurer les résultats de recherche.
- **Responsabilités :** Exécuter la recherche, évaluer un score de confiance, lister les sources, et savoir nettoyer ses données en cache lors d'un *rollback* (`compensate`).
- **Entrées :** État initial (`state v0`) fourni par l'orchestrateur (ou requête initiale en chorégraphie).
- **Sorties :** État immuable versionné contenant `findings`, `confidence`, `sources` (et `timestamp` mentionné à l'oral) ; ou événement `research_completed` en chorégraphie.
- **Outils et permissions :** Accès web (*Gathers market data from web*) et cache local. Permissions détaillées : Non abordé dans la vidéo (gouvernance mentionnée via Unity Catalog dans l'architecture Databricks).
- **Modèle :** Non abordé dans la vidéo.
- **Prompt système :** Non abordé dans la vidéo.
- **Quand l'appeler :** Étape 1 du workflow (avant toute analyse).
- **Critère de fin :** Validation du *Data Contract* (`confidence > 0.7`, `sources.length > 0`, conformité du schéma).

#### Agent 2 : Analysis Agent
- **Mission :** Analyser les données de recherche validées et rédiger une recommandation d'investissement.
- **Responsabilités :** Vérifier le contrat d'entrée, produire la recommandation en brouillon, et supprimer ce brouillon si une étape aval échoue (`compensate`).
- **Entrées :** `Research Agent Output` encapsulé dans un `AgentState` immuable validé.
- **Sorties :** Recommandation d'investissement (brouillon en système) + nouvel `AgentState` (`version + 1`) ; ou événement `analysis_ready` en chorégraphie.
- **Outils et permissions :** Accès en écriture/suppression au stockage des brouillons de recommandations. Détails : Non abordé dans la vidéo.
- **Modèle :** Non abordé dans la vidéo.
- **Prompt système :** Non abordé dans la vidéo.
- **Quand l'appeler :** Dès que l'état de `Research Agent` passe la validation du contrat de données.
- **Critère de fin :** Recommandation rédigée et nouvel état immuable persisté.

#### Agent 3 : Execution Agent (ou Report Agent en variante chorégraphiée)
- **Mission :** Exécuter l'action finale à fort impact (*Places trade order*) ou générer le rapport final (*Report Agent*).
- **Responsabilités :** Appliquer la recommandation validée ; en cas d'échec, lever `AgentFailure` pour déclencher la compensation en cascade sans laisser de transaction partielle.
- **Entrées :** État validé issu d'`Analysis Agent`.
- **Sorties :** Confirmation d'ordre exécuté (ou rapport généré) + état final versionné.
- **Outils et permissions :** API d'exécution d'ordres (ou générateur de rapport). Détails : Non abordé dans la vidéo.
- **Modèle :** Non abordé dans la vidéo.
- **Prompt système :** Non abordé dans la vidéo.
- **Quand l'appeler :** Dernière étape du DAG après validation des étapes amont.
- **Critère de fin :** Ordre confirmé (ou échec proprement signalé avec *rollback* complet).

---

### 5.3. ➕ Complément : Fiches des agents transposées pour ta DevTeam IA (Claude Code)

| Agent / Sous-agent | Mission clé | Modèle conseillé | Permissions Claude Code | Action Saga (`compensate`) |
| :--- | :--- | :--- | :--- | :--- |
| **Orchestrateur (Lead)** | Décomposer la tâche, piloter le DAG, vérifier contrats & *circuit breaker* | Claude Opus / Sonnet | Complet (supervisé) | Restaurer branche Git de départ, archiver trace |
| **Architect / Spec** | Transformer la demande en contrat technique typé + critères d'acceptation | Claude Opus / Sonnet | Lecture seule (`Read`, `Glob`, `Grep`) | Supprimer fichier spec brouillon |
| **Developer** | Implémenter le code dans un *git worktree* isolé selon la spec `v1` | Claude Sonnet | Lecture/Écriture/Bash borné (`Edit`, `Write`, `Bash`) | `git reset --hard` / suppression du *worktree* |
| **QA / Test Engineer** | Écrire et exécuter les tests unitaires/intégration en parallèle ou post-dev | Claude Sonnet / Haiku | Lecture/Écriture tests + exécution tests | Supprimer fichiers de tests temporaires / artefacts |
| **Reviewer / Security** | Auditer diff, contrats, failles et qualité ; émettre verdict `PASS`/`FAIL` | Claude Opus / Sonnet | Lecture seule (`Read`, `Grep`, `Bash` read-only) | Aucune (lecture seule) |

> [!example]- ➕ Complément : Modèles de fiches & prompts systèmes prêts pour `.claude/agents/`
> #### Sous-agent `architect`
> - **Mission :** Produire une spécification exécutable et vérifiable avant toute ligne de code.
> - **Entrées :** `state_v0.json` (demande brute + contexte repo).
> - **Sorties :** `state_v1.json` (fichiers impactés, interfaces/contrats, plan de tests, risques).
> - **Outils / Permissions :** `Read, Glob, Grep` (aucune écriture de code source).
> - **Critère de fin :** Validation JSON Schema de `state_v1.json` (`acceptance_criteria.length > 0`, `files_to_modify.length > 0`, `confidence >= 0.8`).
>
> #### Sous-agent `developer`
> - **Mission :** Implémenter strictement `state_v1.json` dans un *git worktree* dédié.
> - **Entrées :** `state_v1.json` (immuable).
> - **Sorties :** `state_v2.json` (liste des fichiers modifiés, hash du commit, résultat lint/typecheck).
> - **Outils / Permissions :** `Read, Edit, Write, Bash` (restreint au dossier du *worktree*, commandes destructives bloquées par hook `PreToolUse`).
> - **Critère de fin :** Build/lint vert + diff non vide + contrat `state_v2.json` valide.
>
> #### Sous-agent `reviewer`
> - **Mission :** Contrôler la conformité à `state_v1.json`, la sécurité et les résultats QA.
> - **Entrées :** `state_v1.json`, `state_v2.json`, `state_v3.json` (rapport QA).
> - **Sorties :** `state_v4.json` (`verdict: "PASS" | "FAIL"`, `blocking_issues: []`, `confidence`).
> - **Outils / Permissions :** `Read, Grep, Glob` + `git diff` uniquement.
> - **Critère de fin :** Verdict structuré motivé et validé par le schéma.

---

## 6. Workflow et collaboration

### 6.1. Parcours d'une tâche dans l'architecture de la vidéo

1. **Initialisation (`state v0`) :** L'orchestrateur crée l'état initial immuable `v0` et l'enregistre dans le *State Store* (table Delta Lake en mode *append-only*).
2. **Délégation protégée (Étape 1) :** L'orchestrateur appelle `Agent A` en passant par le **Circuit Breaker** (Model Serving / AI Gateway). `Agent A` ne communique avec aucun autre agent.
3. **Validation de contrat et versionnement (`state v1`) :** À réception du résultat de `Agent A`, la fonction de *handoff* valide le **Data Contract** (schéma + règles métier, ex. `confidence > 0.7`, `sources.length > 0`). Si valide, l'orchestrateur incrémente la version (`v1`), tague `created_by`, et insère une nouvelle ligne immuable dans Delta Lake.
4. **Exécution parallèle sans conflit (Étape 2) :** L'orchestrateur appelle `Agent B` et `Agent C` en parallèle, chacun protégé par son propre *Circuit Breaker* et recevant la même copie immuable `v1`. Ils produisent respectivement `v2` et `v3` (aucune écriture concurrente sur une même ligne).
5. **Agrégation et exécution finale (Étape 3) :** L'orchestrateur combine les résultats de `v2` et `v3` et appelle `Agent D`.
6. **Traçage continu :** Chaque appel, latence, entrée, sortie, usage de tokens et transition du *circuit breaker* est journalisé dans **MLflow**, avec lien vers la version d'état exacte et lignage dans **Unity Catalog**.
7. **Boucles de correction, pannes et *rollback* :**
   - Si un appel échoue temporairement : *retries* gérés par l'orchestrateur ou la couche serving.
   - Si les échecs dépassent le seuil (ex. 5 fois) : le *Circuit Breaker* passe en `OPEN` (échec rapide → dégradation gracieuse : sauter l'agent, utiliser un résultat en cache, ou **alerter un humain**).
   - Si une étape critique échoue en milieu de workflow : l'orchestrateur déclenche le **Saga Pattern** et appelle `compensate()` en ordre inverse sur tous les agents déjà exécutés.
8. **Revues, tests automatisés et validations humaines :**
   - **Évaluation :** mentionnée via MLflow avec *LLM-as-a-judge* et métriques par appel.
   - **Validation humaine (*Human-in-the-loop*) :** évoquée brièvement uniquement comme option de dégradation gracieuse quand un *circuit breaker* s'ouvre (« *maybe you alert a human* »). Les workflows d'approbation humaine formels ne sont pas détaillés dans la vidéo.
   - **Tests unitaires / d'intégration entre agents :** Non abordé dans la vidéo.

### 6.2. ➕ Complément : Collaboration adaptée à ta DevTeam IA

- **Passage de contexte zéro-pollution :** ne jamais passer l'historique brut de conversation d'un sous-agent à l'autre. Passer uniquement le chemin vers le fichier immuable `.devteam/state/run-<id>/v<N>.json`.
- **Fichiers partagés :** strictement en lecture seule pour l'état (`v<N>.json`), et isolation physique des modifications de code via `git worktree` par sous-agent travaillant en parallèle.
- **Boucle de correction bornée :** si `Reviewer` retourne `FAIL`, l'orchestrateur relance `Developer` avec `v(N)` + liste des `blocking_issues`, sous contrôle d'un **budget maximal d'itérations** (ex. `max_retries = 3`) couplé au *Circuit Breaker* pour stopper toute boucle infinie.
- **Validation humaine :** point d'arrêt obligatoire avant tout `git push`, `merge` sur `main`, migration DB ou déploiement.

---

## 7. Stack, prérequis et coûts

> [!note] Vérification web (décembre 2026)
> Les licences, statuts produits et tarifs ci-dessous ont été vérifiés par recherche web afin de compléter la vidéo (qui n'aborde aucun prix ni prérequis d'installation).

### 7.1. Tableau comparatif de la stack

| Outil | Rôle | Gratuit ou payant | Alternative (adaptée Windows / DevTeam locale) |
| :--- | :--- | :--- | :--- |
| **LangGraph** | Orchestrateur DAG / machine à états multi-agents | Bibliothèque core **gratuite (open source MIT)**. *LangGraph Platform* managé : **payant** (à partir de ~$39/siège LangSmith Plus + ~$0.001/nœud exécuté + temps d'activité, soit ~$295/mois dès un prototype toujours actif) | **➕ Complément :** Orchestrateur léger Python + `Claude Code` subagents, Temporal, Prefect, CrewAI |
| **Databricks Mosaic AI Agent Framework / Agent Bricks** | Plateforme managée d'orchestration, déploiement et packaging de patterns multi-agents | **Payant à l'usage (DBUs)** facturé à la seconde, sans coût par siège (IA à partir de ~$0.07/DBU, essai gratuit disponible) | **➕ Complément :** `Claude Code` + scripts Python locaux / Docker sur Windows |
| **Unity Catalog** | Gouvernance, contrôle d'accès, lignage, registre des fonctions/modèles et *data contracts* | **Open source gratuit (Apache 2.0)** en version OSS auto-hébergée ; managé dans Databricks (**payant via DBUs**) | **➕ Complément :** **Pydantic v2** / JSON Schema versionnés dans Git + règles RBAC / hooks Claude Code |
| **Delta Lake** | Stockage transactionnel ACID *append-only* des *snapshots* d'état et données métier | **Gratuit (open source Apache 2.0)**, utilisable localement en Python sans Spark via `deltalake` (`delta-rs`) | **➕ Complément :** Fichiers JSON immuables + **SQLite (mode WAL, table append-only)** ou PostgreSQL |
| **MLflow** | Traçage par agent (latence, I/O, tokens), suivi *circuit breaker*, évaluation *LLM-as-a-judge* | **Gratuit (open source Apache 2.0)** en auto-hébergement local (`mlflow server`), aucune limite de sièges | **➕ Complément :** Langfuse (MIT self-hosted), Arize Phoenix (ELv2), Opik (Apache 2.0), logs JSONL locaux |
| **Databricks Model Serving / AI Gateway** | Exposition des agents, *circuit breakers*, *retries*, *timeouts*, *rate limits* | **Payant à l'usage (DBUs)** sur Databricks | **➕ Complément :** **LiteLLM Proxy**, `tenacity` + `pybreaker` (Python), hooks `PreToolUse` / `PostToolUse` |
| **PostgreSQL** | Base relationnelle citée dans la *war story* (avec couche cache non nommée) | **Gratuit (open source)** | SQLite / DuckDB en local |
| **➕ Complément : Claude Code** | Exécution de la DevTeam (agent orchestrateur + sous-agents + hooks + MCP) | **Payant** via abonnement Claude Pro ($20/mois ou $17/mois annuel), Max ($100 ou $200/mois) ou API à la consommation | Gemini CLI, Codex CLI, OpenCode, Aider |

*Sources vérifiées : [Databricks Pricing](https://www.databricks.com/product/pricing), [Agentic Index — Databricks Agent Bricks](https://agenticindex.io/vendors/mosaic), [Sim — Databricks Agent Bricks (déc. 2026)](https://www.sim.ai/library/databricks-agent-bricks), [Activepieces — LangGraph Platform Pricing 2026](https://www.activepieces.com/blog/langgraph-platform-pricing-plans-and-costs-in-2026), [MLflow Pricing & Tracing 2026](https://mlflow.org/articles/best-open-source-llm-tracing-tools-2026/), [Delta Lake](https://delta.io/), [Unity Catalog OSS](https://unitycatalog.io/), [Claude Pricing](https://claude.com/pricing).*

### 7.2. Prérequis et estimation des coûts

- **Dans la vidéo :** Coûts et prérequis matériels/logiciels **Non abordés dans la vidéo**.
- **➕ Complément — Prérequis Windows pour ta DevTeam locale :**
  - Windows 10/11 avec **Git for Windows** (indispensable : les hooks de commande Claude Code sur Windows nécessitent Git Bash, source : [Claude Code Hooks Docs](https://code.claude.com/docs/en/hooks)), **Python 3.11+**, **PowerShell 7+**, et **Claude Code** installé.
  - Optionnel mais recommandé : `uv` (gestionnaire Python rapide), `pydantic`, `mlflow` (serveur local sur `http://127.0.0.1:5000`), `langgraph` (si tu veux un orchestrateur programmatique hors CLI).
- **➕ Complément — Estimation des coûts :**
  - **Reproduire la stack Databricks de la vidéo :** rentable uniquement si tu as déjà un workspace Databricks d'entreprise ; sinon surcoût cloud/DBUs + complexité opérationnelle inutile pour une DevTeam individuelle.
  - **Reproduire les patterns en local avec Claude Code + Python + MLflow OSS :** **$0 d'infrastructure** (MLflow, SQLite/Delta-rs, Pydantic et LangGraph core sont gratuits) + ton abonnement **Claude Pro ($20/mois)** ou **Max ($100/mois)**, ou facturation API Anthropic à l'usage (⚠️ À vérifier selon ton volume réel de tâches : une boucle de 5 sous-agents sur une grosse feature consomme typiquement 3 à 8× plus de tokens qu'un appel mono-agent).

---

## 8. Fichiers, prompts et commandes

### 8.1. Arborescence du projet

- **Dans la vidéo :** **Non abordé dans la vidéo** (aucune structure de dépôt ni fichier de configuration complet n'est montré).
- **➕ Complément — Arborescence recommandée pour reproduire les patterns sous Claude Code (Windows) :**

```text
mon-projet-devteam/
├── CLAUDE.md                          # Règles globales de l'orchestrateur (DAG, contrats, Saga)
├── .claude/
│   ├── settings.json                  # Hooks (validation contrats, circuit breaker, audit)
│   └── agents/
│       ├── architect.md               # Sous-agent Spec (lecture seule)
│       ├── developer.md               # Sous-agent Implémentation (worktree isolé)
│       ├── qa-tester.md               # Sous-agent Tests unitaires & intégration
│       └── reviewer.md                # Sous-agent Revue & Sécurité (lecture seule)
├── .devteam/
│   ├── schemas/
│   │   ├── state_v1_spec.schema.json  # Data Contract sortie Architect
│   │   ├── state_v2_dev.schema.json   # Data Contract sortie Developer
│   │   └── state_v4_rev.schema.json   # Data Contract sortie Reviewer
│   ├── scripts/
│   │   ├── validate_handoff.py        # Validation Pydantic + création snapshot immuable
│   │   ├── circuit_breaker.py         # Disjoncteur persistant par sous-agent
│   │   └── saga_rollback.py           # Annulation en ordre inverse (git worktree / fichiers)
│   ├── state/                         # Snapshots append-only (run_<id>/v0.json, v1.json...)
│   └── circuit_breaker_state.json     # Compteurs d'échecs et états CLOSED/OPEN/HALF_OPEN
└── src/                               # Code source du projet cible
```

### 8.2. Code montré dans la vidéo (recopié à l'identique)

> [!warning] Qualité du code affiché dans la vidéo
> Les 3 blocs ci-dessous sont recopiés **à l'identique** depuis les slides. Ce sont des **extraits conceptuels non exécutables en l'état** (variables non passées en paramètre, méthodes privées non implémentées, attributs non stockés dans `__init__`). Les lacunes sont signalées en `⚠️ À vérifier`.

#### 1. State Handoff (état immuable et versionné)

```python
@dataclass(frozen=True)  # = Immutable
class AgentState:
    version: int
    data: Dict
    created_by: str

def handoff(state: AgentState) -> AgentState:
    validated = validate_schema(state)  # = Contract

    next_state = AgentState(
        version=state.version + 1,  # = Versioned
        data=validated.data,
        created_by=next_agent.name
    )

    return next_agent.execute(next_state)
```

> ⚠️ À vérifier : Dans cet extrait de slide, `dataclass` et `Dict` ne sont pas importés, `next_agent` est utilisé sans être passé en paramètre à `handoff()`, `validate_schema()` n'est pas défini, et `created_by` devrait logiquement porter le nom de l'agent qui a produit les données plutôt que celui qui va les consommer (ou créer la version *après* l'exécution de `next_agent`).

#### 2. Circuit Breaker (implémentation)

```python
class CircuitBreaker:
    def __init__(self, failure_threshold=5, timeout=60):
        self.failure_count = 0
        self.state = "CLOSED"  # CLOSED | OPEN | HALF_OPEN

    def call(self, agent_fn):
        if self.state == "OPEN":
            if self._should_test():
                self.state = "HALF_OPEN"
            else:
                raise CircuitOpenError()

        try:
            result = agent_fn()
            self._on_success()  # Reset to CLOSED
            return result
        except Exception:
            self._on_failure()  # Increment, maybe OPEN
            raise
```

> ⚠️ À vérifier : Dans cet extrait, `self.failure_threshold`, `self.timeout` et `self.last_failure_time` ne sont pas assignés dans `__init__`, et `_should_test()`, `_on_success()`, `_on_failure()` ainsi que `CircuitOpenError` sont omis.

#### 3. Compensation / Saga Pattern (implémentation)

```python
class CompensatingAgent:
    def execute(self, state):
        # Normal operation
        return result

    def compensate(self, state):
        # Undo the operation
        return rollback_result

# Orchestrator tracks what executed
executed_agents = []

try:
    for agent in workflow:
        result = agent.execute(state)
        executed_agents.append((agent, result))
except AgentFailure:
    # Compensate in reverse order
    for agent, result in reversed(executed_agents):
        agent.compensate(result)
```

> ⚠️ À vérifier : Dans la boucle `for`, la variable `state` n'est pas mise à jour avec `result` entre deux agents ; de plus, la slide titre le pattern avec une faute de frappe (`COMPESATION`) et ne montre pas comment gérer un échec survenant *pendant* `compensate()` (qui exige des compensations idempotentes + *retry*).

### 8.3. ➕ Complément : Implémentation propre et exécutable (Python + Claude Code sur Windows)

> [!example]- ➕ Complément : `validate_handoff.py` (State immuable Pydantic + append-only JSON)
> ```python
> from __future__ import annotations
> from datetime import datetime, timezone
> from pathlib import Path
> from typing import Any
> import json
> from pydantic import BaseModel, ConfigDict, Field, field_validator
>
>
> class ResearchPayload(BaseModel):
>     model_config = ConfigDict(frozen=True)
>     findings: list[str] = Field(min_length=1)
>     confidence: float = Field(ge=0.0, le=1.0)
>     sources: list[str] = Field(min_length=1)
>
>     @field_validator("confidence")
>     @classmethod
>     def check_min_confidence(cls, v: float) -> float:
>         if v <= 0.7:
>             raise ValueError(f"Contrat rejeté : confidence={v} doit être > 0.7")
>         return v
>
>
> class AgentState(BaseModel):
>     model_config = ConfigDict(frozen=True)
>     run_id: str
>     version: int = Field(ge=0)
>     created_by: str
>     created_at: str = Field(
>         default_factory=lambda: datetime.now(timezone.utc).isoformat()
>     )
>     data: dict[str, Any]
>
>
> def save_immutable_snapshot(state: AgentState, base_dir: Path) -> Path:
>     run_dir = base_dir / state.run_id
>     run_dir.mkdir(parents=True, exist_ok=True)
>     target = run_dir / f"v{state.version}.json"
>     if target.exists():
>         raise FileExistsError(
>             f"Violation d'immutabilité : {target} existe déjà (append-only strict)."
>         )
>     target.write_text(state.model_dump_json(indent=2), encoding="utf-8")
>     return target
> ```

> [!example]- ➕ Complément : `circuit_breaker.py` (Complet avec persistance disque Windows)
> ```python
> from __future__ import annotations
> import json
> import time
> from pathlib import Path
> from typing import Callable, TypeVar
>
> T = TypeVar("T")
>
>
> class CircuitOpenError(RuntimeError):
>     pass
>
>
> class PersistentCircuitBreaker:
>     def __init__(
>         self,
>         name: str,
>         store_path: Path,
>         failure_threshold: int = 5,
>         timeout_sec: int = 60,
>     ) -> None:
>         self.name = name
>         self.store_path = store_path
>         self.failure_threshold = failure_threshold
>         self.timeout_sec = timeout_sec
>         self._load()
>
>     def _load(self) -> None:
>         if self.store_path.exists():
>             all_data = json.loads(self.store_path.read_text(encoding="utf-8"))
>             entry = all_data.get(self.name, {})
>         else:
>             entry = {}
>         self.state: str = entry.get("state", "CLOSED")
>         self.failure_count: int = entry.get("failure_count", 0)
>         self.opened_at: float | None = entry.get("opened_at")
>
>     def _save(self) -> None:
>         all_data = {}
>         if self.store_path.exists():
>             all_data = json.loads(self.store_path.read_text(encoding="utf-8"))
>         all_data[self.name] = {
>             "state": self.state,
>             "failure_count": self.failure_count,
>             "opened_at": self.opened_at,
>         }
>         self.store_path.parent.mkdir(parents=True, exist_ok=True)
>         self.store_path.write_text(json.dumps(all_data, indent=2), encoding="utf-8")
>
>     def _should_test(self) -> bool:
>         return self.opened_at is not None and (time.time() - self.opened_at) >= self.timeout_sec
>
>     def call(self, agent_fn: Callable[[], T]) -> T:
>         if self.state == "OPEN":
>             if self._should_test():
>                 self.state = "HALF_OPEN"
>                 self._save()
>             else:
>                 raise CircuitOpenError(f"Circuit OPEN pour {self.name} : fail fast.")
>         try:
>             result = agent_fn()
>             self.failure_count = 0
>             self.state = "CLOSED"
>             self.opened_at = None
>             self._save()
>             return result
>         except Exception:
>             self.failure_count += 1
>             if self.state == "HALF_OPEN" or self.failure_count >= self.failure_threshold:
>                 self.state = "OPEN"
>                 self.opened_at = time.time()
>             self._save()
>             raise
> ```

> [!example]- ➕ Complément : Prompt système orchestrateur (`CLAUDE.md`) et sous-agent (`.claude/agents/architect.md`)
> **Extrait pour `CLAUDE.md` (orchestrateur central) :**
> ```markdown
> # Règles d'orchestration de la DevTeam
> 1. Tu es l'ORCHESTRATEUR UNIQUE. Les sous-agents ne s'appellent jamais entre eux.
> 2. Toute passation d'état passe par un fichier immuable `.devteam/state/<run_id>/v<N>.json` (append-only, interdiction absolue d'écraser une version existante).
> 3. Avant de déléguer à l'étape suivante, exécute `.devteam/scripts/validate_handoff.py` pour valider le Data Contract. Rejette immédiatement tout handoff invalide.
> 4. Toute écriture de code par `developer` s'effectue dans un `git worktree` dédié.
> 5. En cas d'échec irrécupérable ou d'ouverture du Circuit Breaker (3 échecs consécutifs), déclenche `.devteam/scripts/saga_rollback.py` en ordre inverse et alerte l'humain.
> ```
>
> **Exemple de sous-agent `.claude/agents/architect.md` :**
> ```markdown
> ---
> name: architect
> description: Produit une spécification technique typée (state v1) avant tout développement.
> tools: Read, Grep, Glob
> model: sonnet
> ---
> Tu es un agent spécialisé (sans rôle de coordination).
> Entrée : lis uniquement le fichier d'état immuable fourni par l'orchestrateur.
> Sortie : retourne EXCLUSIVEMENT un objet JSON conforme à `.devteam/schemas/state_v1_spec.schema.json` incluant `files_to_modify`, `interfaces`, `acceptance_criteria`, `confidence` (> 0.7) et `sources` (fichiers lus).
> N'édite aucun fichier du dépôt.
> ```

### 8.4. Commandes utiles

- **Dans la vidéo :** **Non abordé dans la vidéo** (aucune commande CLI ou terminal n'est montrée).
- **➕ Complément — Commandes PowerShell (Windows) pour démarrer la stack locale :**

```powershell
# 1. Créer l'environnement Python isolé (Windows PowerShell)
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install pydantic langgraph mlflow deltalake pytest

# 2. Lancer le serveur d'observabilité MLflow en local
mlflow server --host 127.0.0.1 --port 5000

# 3. Créer un git worktree isolé pour un sous-agent développeur (support Saga)
git worktree add ../wt-feat-001 -b agent/feat-001

# 4. Compensation Saga : nettoyer proprement un worktree après échec
git worktree remove --force ../wt-feat-001
git branch -D agent/feat-001
```

---

## 9. Roadmap de reproduction

> [!note] Adaptation au contexte
> La vidéo ne fournit pas de guide pas-à-pas. La roadmap ci-dessous (**➕ Complément**) traduit rigoureusement les 5 patterns de la vidéo en une **DevTeam IA opérationnelle avec Claude Code sur Windows** (niveau avancé).

### Phase 1 : Préparation et socle d'observabilité
- **Objectif :** Mettre en place l'environnement Windows, les schémas de contrats, le stockage *append-only* et le traçage local avant de créer le moindre agent.
- **Prérequis :** Windows 10/11, Git for Windows (Git Bash disponible dans le `PATH`), Python 3.11+, Claude Code fonctionnel.
- **Étapes :**
  - [ ] Initialiser le dépôt Git et l'arborescence `.claude/agents/`, `.devteam/schemas/`, `.devteam/scripts/`, `.devteam/state/`.
  - [ ] Vérifier que Git Bash est détecté par Claude Code (critique pour les hooks sur Windows).
  - [ ] Définir les 3 schémas de *Data Contracts* (Spec `v1`, Dev `v2`, Review `v4`) avec Pydantic v2.
  - [ ] Écrire et tester unitairement `validate_handoff.py` (refus d'écrasement d'un fichier `v<N>.json` existant).
  - [ ] Démarrer un serveur **MLflow** local (ou logger JSONL structuré) pour capturer les traces dès le jour 1.
- **Livrable :** Dépôt initialisé + scripts de contrat/immutabilité couverts par `pytest` + serveur MLflow accessible.
- **Critère de validation :** Tenter d'écrire deux fois `v1.json` lève `FileExistsError` ; un payload avec `confidence <= 0.7` ou `sources = []` est rejeté avec code retour non nul.
- **Pièges :** Oublier d'installer Git Bash sur Windows (provoque l'échec silencieux ou bloquant des hooks de commande Claude Code) ; mélanger les fichiers d'état `.devteam/state/` dans le code versionné sans `.gitignore` clair.
- **Durée estimée :** 2 à 3 heures.

### Phase 2 : Un seul agent robuste (baseline mono-agent)
- **Objectif :** Valider le socle sur un seul agent (`architect` ou `developer`) afin d'avoir une référence fiable avant toute multiplication d'agents.
- **Prérequis :** Phase 1 validée.
- **Étapes :**
  - [ ] Créer `.claude/agents/architect.md` avec outils restreints (`Read, Grep, Glob`).
  - [ ] Exécuter une tâche simple de spécification produisant `state/run-001/v1.json`.
  - [ ] Valider automatiquement `v1.json` via `validate_handoff.py` et enregistrer latence + tokens dans MLflow.
  - [ ] Tester un cas d'échec volontaire (prompt incomplet provoquant `confidence < 0.7`) pour vérifier le rejet à la frontière.
- **Livrable :** Premier sous-agent opérationnel produisant un *snapshot* immuable validé par contrat.
- **Critère de validation :** 5 exécutions consécutives conformes au schéma JSON + 100 % des rejets capturés avant la suite.
- **Pièges :** Donner trop d'outils au premier agent (ex. `Bash` ou `Write` à un agent d'analyse) ; oublier de mesurer les tokens dès cette étape.
- **Durée estimée :** 1 à 2 heures.

### Phase 3 : Ajout des sous-agents spécialisés (isolation et parallélisme)
- **Objectif :** Construire les autres rôles (`developer`, `qa-tester`, `reviewer`) en garantissant qu'ils restent *dumb* sur la coordination et isolés sur l'état.
- **Prérequis :** Phase 2 validée.
- **Étapes :**
  - [ ] Créer `.claude/agents/developer.md` (écriture limitée à un `git worktree` dédié).
  - [ ] Créer `.claude/agents/qa-tester.md` (écriture de tests dans un second *worktree* ou répertoire dédié à partir de `v1.json`).
  - [ ] Créer `.claude/agents/reviewer.md` (lecture seule stricte, sortie structurée `PASS`/`FAIL`).
  - [ ] Associer à chaque sous-agent un contrat de sortie dédié et une fonction de compensation (`compensate`) explicite.
- **Livrable :** 4 sous-agents indépendants, testables isolément avec des *snapshots* de test fixes (`v1.json` mocké).
- **Critère de validation :** `developer` et `qa-tester` peuvent tourner en parallèle à partir du même `v1.json` sans aucun conflit d'écriture sur disque ou Git.
- **Pièges :** Laisser deux sous-agents modifier le même répertoire de travail en parallèle (reproduit exactement l'anti-pattern *Shared Mutable State* de la vidéo).
- **Durée estimée :** 3 à 4 heures.

### Phase 4 : Orchestration centralisée (DAG + Circuit Breaker + Saga)
- **Objectif :** Connecter tous les sous-agents sous un orchestrateur unique (via `CLAUDE.md` + hooks Claude Code, ou via un script **LangGraph** invoquant Claude Code en mode headless/SDK).
- **Prérequis :** Phase 3 validée.
- **Étapes :**
  - [ ] Configurer l'orchestrateur (`CLAUDE.md` ou graphe `LangGraph`) avec la topologie DAG : `architect (v1)` → parallèle `developer (v2)` & `qa-tester (v3)` → `reviewer (v4)`.
  - [ ] Brancher `circuit_breaker.py` dans un hook Claude Code (`PreToolUse` / `PostToolUse`) ou dans le wrapper Python autour de chaque nœud du graphe.
  - [ ] Implémenter `saga_rollback.py` : en cas d'échec irrécupérable à l'étape N, nettoyer les *worktrees*, supprimer les branches temporaires et marquer l'exécution `ROLLED_BACK` dans un snapshot final `v_rollback.json`.
  - [ ] Ajouter une porte de validation humaine avant le merge final.
- **Livrable :** Pipeline multi-agents complet de bout en bout avec *rollback* automatique et disjoncteur.
- **Critère de validation :** Sur une panne simulée de `qa-tester` (5 échecs), le circuit passe en `OPEN`, l'appel échoue instantanément sans relancer le LLM, et `saga_rollback.py` laisse le dépôt Git dans un état parfaitement propre.
- **Pièges :** Permettre aux sous-agents de se relancer mutuellement ; implémenter le *Circuit Breaker* uniquement en mémoire vive alors que les hooks CLI sont des processus éphémères (d'où la persistance JSON sur disque).
- **Durée estimée :** 4 à 6 heures.

### Phase 5 : Tests, chaos engineering et qualité
- **Objectif :** Prouver la résilience du système en injectant volontairement des pannes (exactement comme en systèmes distribués).
- **Prérequis :** Phase 4 validée.
- **Étapes :**
  - [ ] Simuler une donnée corrompue / faible confiance en sortie d'`architect` → vérifier blocage immédiat.
  - [ ] Simuler un *timeout* / erreur API répétée sur `reviewer` → vérifier transitions `CLOSED` → `OPEN` → `HALF_OPEN` → `CLOSED`.
  - [ ] Simuler un échec en fin de chaîne → vérifier que `compensate()` nettoie intégralement les *worktrees* et artefacts intermédiaires.
  - [ ] Vérifier la capacité de *binary search* dans `.devteam/state/<run_id>/` pour identifier en moins de 2 minutes quel agent a introduit un bug.
  - [ ] Ajouter un évaluateur automatique (tests unitaires + *LLM-as-a-judge* via MLflow sur un jeu de 5 tâches de référence).
- **Livrable :** Suite de tests de résilience + tableau de bord MLflow des métriques (taux de succès, latence, coût/run, ouvertures de circuit).
- **Critère de validation :** 0 état résiduel corrompu après 3 scénarios de crash injectés ; lignage complet visible dans MLflow.
- **Pièges :** Tester uniquement le *happy path* (« syndrome de la démo » dénoncé par l'auteur).
- **Durée estimée :** 3 à 4 heures.

### Phase 6 : Optimisation (coûts, latence, parallélisme)
- **Objectif :** Réduire la consommation de tokens et la latence sans sacrifier la fiabilité.
- **Prérequis :** Phase 5 validée et au moins 10 exécutions tracées dans MLflow.
- **Étapes :**
  - [ ] Analyser les traces MLflow pour repérer les goulots d'étranglement et les agents sur-dimensionnés.
  - [ ] Optimiser le routage de modèles (ex. Haiku pour les vérifications/formatages simples, Sonnet pour le code, Opus réservé à l'architecture complexe et la revue critique).
  - [ ] Compacter les *snapshots* passés en entrée (références de fichiers + diff ciblé plutôt que dump intégral).
  - [ ] Ajuster les seuils du *Circuit Breaker* (`failure_threshold`, `timeout`) et le plafond de *retries* selon les métriques observées.
- **Livrable :** DevTeam calibrée avec coût moyen par feature maîtrisé et SLA interne documenté.
- **Critère de validation :** Réduction mesurable de la latence ou des tokens (ex. -25 % à -40 %) à taux de réussite égal ou supérieur sur le jeu d'évaluation.
- **Pièges :** Optimiser trop tôt avant d'avoir des traces objectives ; sacrifier les contrats de validation pour gagner quelques millisecondes.
- **Durée estimée :** 2 à 3 heures (puis itératif).

---

## 10. Bonnes pratiques

> [!tip] Traiter tout système multi-agents comme un système distribué
> - **Pourquoi :** Dès 5 agents, la complexité de coordination explose et les pannes dominantes (conditions de course, lectures périmées, cascades) sont d'ordre architectural, pas liées au LLM.
> - **Comment l'appliquer :** Concevoir la topologie, l'état, la gestion des erreurs et l'observabilité *avant* d'optimiser les prompts.
> - **Exemple :** Dans le système de crédit bancaire de la vidéo, remplacer le cache partagé non coordonné par un passage d'état versionné élimine immédiatement les 20 % d'erreurs de notation de risque.

> [!tip] Imposer des *snapshots* d'état immuables en mode *append-only*
> - **Pourquoi :** Supprime les *race conditions* et les *lost updates*, tout en offrant un historique complet pour rejouer (*replay*) ou faire une recherche dichotomique (*binary search*) lors d'un incident.
> - **Comment l'appliquer :** Utiliser des objets figés (`@dataclass(frozen=True)` ou Pydantic `frozen=True`), incrémenter `version` à chaque étape, et écrire uniquement via `INSERT` (Delta Lake) ou création de nouveaux fichiers `v<N>.json` sans jamais modifier les précédents.
> - **Exemple :** Si `v7` produit un code cassé, on inspecte `v6` puis `v5` pour isoler instantanément l'agent ayant introduit la dérive.

> [!tip] Appliquer des *Data Contracts* stricts à chaque *handoff*
> - **Pourquoi :** Intercepte les sorties médiocres ou mal formées à la frontière immédiate plutôt que de gaspiller des tokens et produire des résultats absurdes trois agents plus loin.
> - **Comment l'appliquer :** Valider le typage (schéma) ET des invariants de qualité métier (ex. `confidence > 0.7`, `sources.length > 0`) dans le code de l'orchestrateur ou un hook.
> - **Exemple :** Enregistrer les schémas I/O dans Unity Catalog (vidéo) ou valider `state_v1.json` via un script Pydantic en hook `PostToolUse` (➕ Complément).

> [!tip] Garder les agents « stupides » (*dumb*) en mode orchestré
> - **Pourquoi :** Lorsque chaque agent se contente de transformer une entrée en sortie sans appeler d'autres agents, le graphe d'exécution reste lisible, testable isolément et contrôlable depuis un point unique.
> - **Comment l'appliquer :** Interdire les appels directs agent-à-agent ; centraliser le routage, le parallélisme et les *retries* dans l'orchestrateur.
> - **Exemple :** L'orchestrateur LangGraph appelle `Agent B` et `Agent C` en parallèle avec `v1`, collecte `v2` et `v3`, puis invoque `Agent D`.

> [!tip] Envelopper chaque appel d'agent d'un *Circuit Breaker* et prévoir la compensation (*Saga*)
> - **Pourquoi :** Un agent qui *timeout* ou échoue ne doit jamais bloquer ni corrompre tout le workflow ; la dégradation doit être gracieuse et les opérations partielles réversibles.
> - **Comment l'appliquer :** Configurer un disjoncteur (`CLOSED` / `OPEN` / `HALF_OPEN`) au niveau de la couche d'appel (Model Serving / AI Gateway ou wrapper Python) et définir une paire `execute()` / `compensate()` pour toute action à effet de bord.
> - **Exemple :** Si `Execution Agent` échoue à passer un ordre, l'orchestrateur appelle `AnalysisAgent.compensate()` (suppression du brouillon) puis `ResearchAgent.compensate()` (nettoyage du cache).

---

## 11. Mauvaises pratiques et anti-patterns

> [!danger] État mutable partagé (*Shared Mutable State*)
> - **Erreur :** Laisser plusieurs agents lire et modifier simultanément les mêmes enregistrements en base de données (ou les mêmes fichiers source sur disque) sans synchronisation explicite.
> - **Symptôme :** Mises à jour qui disparaissent mystérieusement (*lost updates*), résultats non reproductibles selon l'ordre d'arrivée.
> - **Conséquence :** L'agent A écrit `750`, l'agent B écrit `720` en écrasant A (*last write wins*) ; corruption silencieuse des décisions.
> - **Correction :** Passer à des *snapshots* immuables versionnés en stockage *append-only* (et isoler les modifications de code via `git worktree` en ➕ Complément).

> [!danger] Cache partagé sans invalidation coordonnée
> - **Erreur :** Placer une couche de cache entre plusieurs agents et la base de données sans coordination stricte d'invalidation lors des écritures.
> - **Symptôme :** Un agent aval lit d'anciennes valeurs quelques centaines de millisecondes après qu'un agent amont a écrit la nouvelle valeur.
> - **Conséquence :** 20 % de notations de risque fausses en production dans la *war story* bancaire, clients à risque approuvés, semaines de *firefighting*.
> - **Correction :** Supprimer le partage d'état via cache mutable ; transmettre explicitement la version d'état produite par l'orchestrateur.

> [!danger] Choisir la chorégraphie par effet de mode (« plus agentique ») sans observabilité
> - **Erreur :** Déployer des agents décentralisés communicant par événements sur un *Message Bus* sans traçage distribué ni garanties de livraison.
> - **Symptôme :** Impossible de savoir quel agent a échoué à publier, si un événement a été perdu ou consommé deux fois.
> - **Conséquence :** Des mois passés à jouer au détective en production et incapacité à effectuer un *rollback* propre.
> - **Correction :** Utiliser la matrice de décision : privilégier l'**orchestration centralisée** par défaut, et n'adopter la chorégraphie que si le workflow est naturellement événementiel ET doté d'une observabilité distribuée robuste.

> [!danger] Croire que le SGBD gère seul la concurrence par défaut
> - **Erreur :** Compter sur les verrous et niveaux d'isolation par défaut de la base de données sans transactions explicites (`SERIALIZABLE`, `SELECT ... FOR UPDATE`).
> - **Symptôme :** Tout fonctionne en démo mono-utilisateur, puis des *race conditions* apparaissent sous charge multi-agents.
> - **Conséquence :** Bugs intermittents très coûteux à diagnostiquer en production.
> - **Correction :** Soit gérer explicitement les transactions/verrous dans le code, soit — solution préférée de l'auteur — éliminer les mises à jour concurrentes grâce au design immuable *append-only*.

> [!danger] Transmettre des payloads arbitraires sans *Data Contract*
> - **Erreur :** Laisser un agent passer sa sortie brute au suivant « en espérant que ça marche ».
> - **Symptôme :** Hallucinations ou données de faible qualité amplifiées silencieusement d'agent en agent.
> - **Conséquence :** Production d'un livrable final inutilisable (*garbage*) détecté trop tard en bout de chaîne.
> - **Correction :** Valider schéma et seuils de qualité à chaque frontière et rejeter immédiatement tout *handoff* non conforme.

---

## 12. Sécurité, limites et dépannage

### 12.1. Couverture dans la vidéo vs lacunes à couvrir

- **Permissions & Gouvernance :** Abordé dans la vidéo via **Unity Catalog** (contrôle d'accès centralisé, lignage, piste d'audit sur les données et les fonctions/modèles d'agents). *➕ Complément : dans Claude Code, appliquer le principe du moindre privilège dans le frontmatter `tools:` et `permissionMode` de chaque sous-agent.*
- **Secrets :** **Non abordé dans la vidéo.** *➕ Complément : ne jamais placer de clés API ou tokens dans `.devteam/state/*.json` ni dans les prompts ; utiliser les variables d'environnement système Windows / `.env` ignoré par Git et filtrer les secrets dans le script de validation avant écriture du snapshot.*
- **Actions destructives :** Partiellement abordé via le **Saga Pattern** (annulation d'un brouillon ou d'un cache). *Limitation critique (➕ Complément) : certaines actions du monde réel ne sont **pas** réellement réversibles (envoi d'email, ordre financier déjà exécuté, `git push --force`, `DROP TABLE`). Elles doivent être placées **en toute fin de pipeline** derrière une validation humaine ou un dry-run.*
- **Boucles infinies & explosion des coûts :** Non abordé explicitement pour les boucles agentiques (seule la protection contre le bombardement d'un agent en panne via *Circuit Breaker* et le suivi de tokens via MLflow sont mentionnés). *➕ Complément : imposer un `max_iterations` strict dans l'orchestrateur, un plafond de coût/tokens par run, et un `timeout` par sous-agent.*
- **Hallucinations :** Abordé indirectement via les *Data Contracts* (`confidence > 0.7`, `sources.length > 0`) et les *LLM-as-a-judge* dans MLflow. *Limitation (➕ Complément) : un LLM peut halluciner un score `confidence: 0.95` ! Toujours compléter par des vérifications **déterministes** (tests unitaires, linter, compilateur, vérification réelle de l'existence des fichiers cités dans `sources`).*

### 12.2. Tableau de dépannage

| Problème | Cause probable | Solution |
| :--- | :--- | :--- |
| Décisions incohérentes ou basées sur d'anciennes données | Cache partagé non invalidé ou état mutable partagé entre agents (vidéo) | Supprimer les mutations en place ; passer des *snapshots* immuables versionnés via l'orchestrateur |
| Perte silencieuse de travail d'un agent parallèle | *Lost update* : deux agents écrivent sur le même enregistrement ou les mêmes fichiers (vidéo + ➕ Complément) | Mode *append-only* (`v2`, `v3` distincts) + `git worktree` séparé par sous-agent codeur |
| Panne d'un agent bloquant tout le workflow en cascade | Absence de *Circuit Breaker* ou *timeouts* mal configurés (vidéo) | Envelopper chaque appel d'un *Circuit Breaker* (`OPEN` après N échecs, *fail fast* + dégradation gracieuse) |
| Données corrompues ou partielles laissées après un crash | Absence de logique de compensation en cas d'échec mi-workflow (vidéo) | Implémenter le *Saga Pattern* (`execute` + `compensate` idempotents exécutés en ordre inverse) |
| Impossible de savoir quel agent a causé un mauvais résultat | Chorégraphie sans traçage distribué ou absence de versionnement d'état (vidéo) | Centraliser l'orchestration, tracer chaque appel dans MLflow, et faire une *binary search* sur `v1..vN` |
| Sortie finale de mauvaise qualité malgré des agents fonctionnels | Absence de *Data Contract* entre agents (vidéo) | Valider schéma + invariants déterministes (tests, sources réelles, types) à chaque *handoff* |
| ➕ Complément : Hooks Claude Code échouent sur Windows | Git Bash absent ou non résolu dans le shell par défaut | Installer Git for Windows, vérifier `bash` dans le `PATH` et invoquer explicitement `python` avec chemins normalisés |
| ➕ Complément : Boucle de correction infinie Dev ↔ Reviewer | Aucun plafond d'itérations ni critère de sortie strict | Borner à `max_retries = 3`, incrémenter le *Circuit Breaker* et escalader vers l'humain si non résolu |

---

## 13. Analyse critique

### Forces
- **Recadrage fondamental juste et rare :** rappeler que le multi-agent à l'échelle est avant tout un problème de **systèmes distribués** (état, concurrence, résilience, contrats) et non de *prompt engineering* apporte une valeur architecturale immédiate.
- **Clarté pédagogique :** la progression *War story → Courbe de complexité → 5 patterns → Architecture consolidée* est très fluide et directement mémorisable (notamment la matrice de décision 2×2).
- **Agnosticisme des concepts :** bien que déclinés sur Databricks à la fin, les 5 patterns (Orchestration DAG, *Immutable State*, *Data Contracts*, *Circuit Breaker*, *Saga*) sont universels et applicables à toute stack.

### Faiblesses
- **Promesse non tenue dans la description YouTube :** la description annonce *« live multi-agent workflow with proper observability »*, mais la vidéo ne contient **aucune démonstration live** — uniquement des slides statiques et des schémas.
- **Pseudo-code incomplet et légèrement bogué :** les 3 extraits Python ne tournent pas tels quels (`next_agent` manquant dans `handoff`, paramètres ignorés dans `CircuitBreaker.__init__`, `state` non mis à jour dans la boucle Saga, coquilles visibles sur slides : `COMPESATION`, `Reject handoff is rules don't satisfy`, `Access success or failure`).
- **Imprécisions mathématiques/visuelles :**
  - Le discours qualifie la croissance de la complexité d'« exponentielle », donne `n(n-1)/2 = 10` connexions pour 5 agents, puis affiche `25x` ($n^2$, quadratique, pas exponentielle).
  - La slide « FIVE AGENTS ARE CHAOS » dessine 6 nœuds (`A` à `F`).
  - Sur le graphique *Complexity Curve*, les axes sont inversés par rapport à la convention (nombre d'agents en ordonnée, complexité en abscisse).
- **Biais éditorial / positionnement Databricks :** l'auteur étant *Tech Lead* chez Databricks, la partie implémentation oriente naturellement vers l'écosystème maison (Mosaic AI, Agent Bricks, Unity Catalog, Delta Lake, Model Serving), sans comparer objectivement les coûts ni montrer d'alternative open source légère.

### Angles morts
- **Spécificités non-déterministes des LLM :** la vidéo transpose des patterns distribués classiques mais ignore les défis propres aux agents LLM : coût/latence cumulés des tokens, dérive de prompt, auto-évaluation peu fiable (`confidence > 0.7` auto-déclaré par un LLM est facilement biaisé), et gestion des boucles cycliques de réflexion (qui contredisent l'hypothèse d'un **DAG** strictement acyclique !).
- **Compensation des actions non réversibles :** le *Saga Pattern* suppose « *every operation must be reversible* », ce qui est faux pour de nombreux effets de bord (API tierces, paiements, déploiements, notifications). L'idempotence des compensations et le cas d'échec *d'une compensation* ne sont pas traités.
- **Détails d'implémentation absents :** aucun prompt, aucun schéma réel d'intégration LangGraph, aucune stratégie de *checkpointing* ou de gestion de la concurrence sur des états parallèles qui doivent fusionner (`v2` + `v3` → `v4` : comment gérer les conflits sémantiques lors de la fusion ?).

### Affirmations à vérifier
- **⚠️ À vérifier :** *« This runs 24x7 across billions of transactions »* — affirmation très générale non étayée par un cas d'étude public chiffré, un benchmark ou des métriques d'architecture dans la vidéo (il s'agit vraisemblablement d'une généralisation des capacités de l'infrastructure distribuée sous-jacente plutôt que d'un workflow multi-agents LLM traitant des milliards d'appels LLM).
- **⚠️ À vérifier (évolution produit 2026) :** L'auteur mentionne **Agent Bricks** comme couche packagée pour les patterns d'orchestration courants. D'après la veille web fin 2026 ([Agentic Index](https://agenticindex.io/vendors/mosaic), [Sim](https://www.sim.ai/library/databricks-agent-bricks)), Databricks a passé en statut *legacy* les anciens assistants guidés (*Knowledge Assistant* et *Supervisor Agent*) en octobre 2026 pour recentrer Agent Bricks sur une plateforme *code-first* (CLI/SDK) — la terminologie évolue vite.

### Améliorations et alternatives
- **➕ Complément — Remplacer les seuils auto-déclarés par des oracles déterministes :** pour une DevTeam IA, ne jamais se fier au champ `confidence` généré par le LLM seul ; conditionner le *Data Contract* à des preuves vérifiables (`pytest` vert, `ruff`/`tsc` sans erreur, existence des fichiers cités).
- **➕ Complément — Support des cycles bornés (au-delà du DAG pur) :** une DevTeam nécessite des boucles (Dev → Test → Fix). LangGraph gère nativement les graphes **cycliques** avec *checkpointing* — il faut donc des cycles **explicitement bornés** (`max_retries`) plutôt qu'un DAG strict.
- **➕ Complément — Alternatives à la stack Databricks :**
  - *DevTeam locale légère (ton contexte) :* **Claude Code** (sous-agents + hooks + MCP) + **Pydantic** + **Git Worktrees** + **MLflow local**.
  - *Orchestration durable de production :* **Temporal** ou **Prefect** (excellente gestion native des *retries*, *timeouts* et *Sagas*) couplés à **LangGraph** ou au SDK Anthropic.

---

## 14. Passer à l'action

### 3 premières actions concrètes (à faire dès aujourd'hui)
1. **Créer ton contrat d'état immuable (`validate_handoff.py`) :** implémente les classes `AgentState(frozen=True)` et les schémas Pydantic pour `Spec`, `Dev` et `Review` dans un dossier `.devteam/`, avec interdiction absolue d'écraser une version `v<N>.json`.
2. **Mettre en place le *Circuit Breaker* persistant + un hook `PreToolUse`/`PostToolUse` sous Claude Code (Windows) :** vérifie d'abord la présence de Git Bash, puis connecte `circuit_breaker.py` pour qu'un sous-agent en échec répété bascule proprement en `OPEN` au lieu de boucler.
3. **Démarrer MLflow en local (`mlflow server --port 5000`) :** instrumente dès le premier test la durée, le statut du *handoff* et les transitions du *circuit breaker* afin d'avoir une observabilité réelle avant d'ajouter ton 2e et 3e sous-agent.

### Mini-projet test (validation bout en bout des 5 patterns)
**Sujet :** Construire un micro-service CLI Python (ex. un parseur/validateur de relevés CSV de trading ou un calculateur de métriques de performance) en utilisant ta DevTeam de **4 sous-agents Claude Code** :
- `architect` produit `v1.json` (contrat d'API + cas limites) en lecture seule.
- En parallèle sur deux *git worktrees* : `developer` implémente le module (`v2.json`) pendant que `qa-tester` écrit la suite `pytest` depuis `v1.json` (`v3.json`).
- `reviewer` fusionne la lecture de `v2` + `v3`, exécute `pytest`, et émet `v4.json` (`PASS`/`FAIL`).
- **Tests de chaos obligatoires à valider :**
  1. Injecter un `v1.json` sans `acceptance_criteria` → le contrat doit bloquer avant d'appeler `developer`.
  2. Casser volontairement l'outil de test 3 fois → le *Circuit Breaker* doit passer en `OPEN` et déclencher `saga_rollback.py` qui supprime proprement les deux *worktrees*.

### Questions ouvertes
- Pour ta DevTeam IA, préfères-tu piloter l'orchestration **directement depuis Claude Code** (`CLAUDE.md` + sous-agents `.claude/agents/` + hooks) ou via un **script orchestrateur externe en Python/LangGraph** qui invoque Claude Code en mode CLI pour garantir un contrôle 100 % déterministe du graphe ?
- Quels critères **déterministes** (au-delà du score de confiance LLM) veux-tu rendre obligatoires dans chaque *Data Contract* de ta DevTeam (couverture de tests minimale, zéro erreur de typage, analyse statique de sécurité) ?
- Comment gérer les fusions sémantiques lorsque deux sous-agents travaillent en parallèle sur des fichiers proches (stratégie de verrouillage par domaine de fichiers dans `v1.json` vs rebase automatisé) ?

### Notes liées
- [[Architecture Systèmes Multi-Agents]]
- [[Orchestration vs Chorégraphie]]
- [[Patterns Systèmes Distribués - Circuit Breaker et Saga]]
- [[Data Contracts et Validation Pydantic]]
- [[Claude Code - Sous-agents, Hooks et Worktrees sur Windows]]
- [[LangGraph - Graphes d'État et Checkpointing]]
- [[MLflow - Tracing et Évaluation LLM]]
- [[DevTeam IA - Roadmap et Benchmarks]]