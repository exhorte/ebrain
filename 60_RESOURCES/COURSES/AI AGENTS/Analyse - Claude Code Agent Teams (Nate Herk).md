---
title: "Analyse - Claude Code Agent Teams (Nate Herk)"
aliases:
  - "Claude Agent Teams - Nate Herk"
  - "Architecture DevTeam Claude Code"
type: analyse-video
source: "https://www.youtube.com/watch?v=vDVSGVpB2vc"
auteur: "Nate Herk | AI Automation"
date_analyse: 2026-12-12
tags:
  - ia/multi-agents
  - claude-code
  - agent-teams
  - devteam-ia
  - orchestration
  - analyse-video
outils:
  - Claude Code
  - VS Code
  - tmux
  - Node.js / Express.js
niveau: avancé
statut: à-tester
fiabilite: "7/10"
---
> [!info] Mode d'accès à la vidéo
> **Accès complet : image + audio (avec transcription intégrale).** Les schémas, l'interface VS Code, le terminal `tmux`, les fichiers générés, les appels d'outils (`TeamCreate`, `SendMessage`) et les prompts affichés à l'écran ont tous été inspectés visuellement.

## 1. En bref

> [!summary] Synthèse exécutive
> - **Sujet :** Activation, prompting, orchestration et bonnes pratiques de la fonctionnalité expérimentale **Agent Teams** dans [[Claude Code]] pour faire collaborer plusieurs instances autonomes d'agents en parallèle (avec messagerie pair-à-pair et liste de tâches partagée).
> - **Résultat obtenu :** Deux démonstrations fonctionnelles — (1) création d'une landing page + API Express.js (« NeuralFlow ») avec boucle de correction QA ayant détecté et corrigé 3 bugs critiques ; (2) audit documentaire collaboratif par une équipe de 3 agents (`Researcher`, `Strategist`, `Critic`) produisant un guide de patterns et identifiant 11 lacunes dans la documentation — plus un aperçu visuel en split-pane via `tmux`.
> - **Public visé :** Développeurs, builders IA et utilisateurs de [[Claude Code]] cherchant à dépasser les limites d'une session unique ou des [[Subagents|sub-agents]] classiques.
> - **5 idées à retenir :**
>   1. Contrairement aux [[Subagents|sub-agents]] qui rapportent uniquement à l'agent principal, les membres d'une **Agent Team** partagent une liste de tâches et communiquent directement entre eux (`SendMessage`).
>   2. Les coéquipiers démarrent **sans l'historique de conversation** du [[Team Lead]] : ils n'héritent que du prompt de lancement, des permissions, du fichier `CLAUDE.md`, des serveurs [[MCP]] et des [[Skills]].
>   3. La règle d'or pour éviter la corruption de code est la **propriété stricte des fichiers** (*file ownership*) : un fichier = un seul agent propriétaire.
>   4. Le coût en tokens augmente fortement avec la taille de l'équipe : l'auteur recommande de rester entre **2 et 5 agents maximum**, de privilégier les [[Subagents|sub-agents]] pour les tâches séquentielles, et d'éteindre proprement l'équipe (`shutdown_request`).
>   5. L'extension VS Code masque le raisonnement interne des coéquipiers ; l'exécution en terminal via `tmux` (mode split-pane) offre l'observabilité en temps réel et l'intervention humaine directe sur chaque agent.
> - **Verdict — Vaut-il la peine de reproduire ?** **Oui, comme brique de base**, mais **en l'améliorant nettement**. La vidéo offre une excellente porte d'entrée opérationnelle sur le mécanisme natif d'Agent Teams, mais elle reste au niveau « prompt ad hoc » sans isolation Git (`worktree`), sans hooks de qualité démontrés en direct, et survole la configuration Windows (`tmux` via WSL).

---

## 2. Résumé détaillé

### A. Nature et promesse des Agent Teams
- **Quoi :** Une fonctionnalité expérimentale native de [[Claude Code]] permettant à une session principale (le [[Team Lead]]) de créer et coordonner plusieurs instances indépendantes de Claude Code (les *teammates*) travaillant simultanément sur un même projet.
- **Pourquoi :** Une session unique sature son contexte sur les tâches multi-domaines ; les [[Subagents|sub-agents]] classiques travaillent en silo sans pouvoir se synchroniser ni se challenger mutuellement. Les Agent Teams débloquent la collaboration horizontale, notamment les boucles de revue/QA où un agent rejette le travail d'un autre.
- **Comment :** Via l'invocation interne d'outils dédiés (`TeamCreate`, `SendMessage`, gestionnaire de tâches partagé) déclenchés en langage naturel depuis le prompt envoyé au Team Lead.

### B. Activation et préparation de l'environnement (Bootstrap)
- **Activation :** La fonctionnalité étant désactivée par défaut, l'auteur ajoute la variable d'environnement `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS` à `"1"` dans le fichier local du projet `.claude/settings.local.json`. Il confie directement la création de ce fichier à Claude Code en lui collant le JSON issu de la documentation officielle.
- **« Entraînement » du projet sur la doc officielle :** Avant de lancer une équipe, l'auteur demande à Claude Code de lire l'URL de la documentation officielle Agent Teams (`Web Fetch`) et d'en générer un guide local de référence (`docs/agent-teams-reference.md`).
  - *Pourquoi :* Évite à Claude Code de deviner la syntaxe ou de relire le web à chaque session ; ancre les règles (hooks, modes d'affichage, permissions, limites) directement dans le dépôt local.

### C. Ingénierie de prompt pour équipes d'agents
- **Structure recommandée en 4 blocs :**
  1. **Goal (Objectif global) :** Indispensable car les coéquipiers naissent amnésiques vis-à-vis du chat principal ; ils ont besoin de comprendre la finalité globale et le rôle de leurs pairs.
  2. **Déclaration d'équipe et de modèle :** Nom de l'équipe, nombre d'agents (3 à 5 max) et modèle choisi (`Haiku`, `Sonnet` ou `Opus`).
  3. **Rôles numérotés :** Pour chaque agent : mission précise, fichiers/dossiers détenus, dépendances, destinataires nommés pour les messages (`When done, message QA...`).
  4. **Final deliverables (Livrables attendus) :** Liste explicite des artefacts finaux (application qui tourne sur `localhost:3000`, rapport `tests/report.md`, documentation `docs/build-summary.md`).

### D. Démonstrations réalisées
1. **Démo 1 — App « NeuralFlow » (VS Code) :**
   - Équipe de 3 agents sous `Sonnet` (`Frontend Dev`, `Backend Dev`, `QA`) pour créer une landing page (utilisant une skill `frontend-design`) + une API Express.js + un plan/rapport de tests.
   - Premier passage : le `Frontend Dev` et le `Backend Dev` codent en parallèle, puis notifient `QA`. `QA` détecte **3 problèmes critiques** : le frontend ne fait aucun vrai appel API (données en dur et formulaire simulé), incohérence de structure de données entre front et back, et absence de service de fichiers statiques sur `localhost:3000`.
   - Boucle de correction : le Team Lead relaie les correctifs aux 3 coéquipiers (`SendMessage`). Au second passage, `QA` valide (`PASS`) : appels `fetch()` réels, CORS, validation email, handler 404 et échappement HTML anti-XSS ajoutés.
2. **Démo 2 — Équipe de recherche/audit (VS Code) :**
   - Équipe `research-team` de 3 agents `Sonnet` (`Researcher`, `Strategist`, `Critic`) chargée d'auditer `docs/agent-teams-reference.md` et de produire `docs/agent-teams-patterns.md`.
   - Illustre un comportement réel d'orchestration : le Team Lead remarque que le `Researcher` a bien écrit au `Critic` mais vérifie par `SendMessage` que le `Strategist` a aussi reçu l'inventaire.
   - Produit un document synthétique complet avec 17 catégories de configuration, 6 patterns de cas d'usage (enrichis de 5 à 6 suite aux critiques du `Critic`) et 11 lacunes confirmées dans la doc officielle.
3. **Démo 3 — Observabilité temps réel avec `tmux` (Terminal Linux/WSL) :**
   - Relance du prompt « NeuralFlow » en mode *split panes* dans un terminal `tmux` avec Claude Code v2.1.71 (Lead sous `Opus 4.6`, coéquipiers sous `Sonnet`).
   - Affiche 4 volets simultanés colorés (Lead à gauche, `frontend-dev` en bleu, `qa` en jaune, `backend-dev` en vert). Permet de voir les raisonnements en direct et de cliquer dans un volet pour parler directement à un coéquipier spécifique.

### E. Modes de contrôle, coûts et cycle de vie
- **Héritage de contexte :** Pas d'historique de chat, mais héritage automatique des permissions (`bypass permissions`, autorisations Bash/Edit/Write), de `CLAUDE.md`, des serveurs [[MCP]] et des [[Skills]].
- **Plan Approval Mode :** Force les coéquipiers à démarrer en lecture seule (*read-only research*), à soumettre un plan au Team Lead (ou à l'humain, ou à un agent reviewer dédié) et à attendre l'approbation avant d'éditer le moindre fichier.
- **Maîtrise des coûts :** Multiplier les sessions multiplie la consommation de tokens. Il faut limiter le nombre d'agents (2 à 5), préférer les [[Subagents|sub-agents]] pour les pipelines séquentiels, et stopper tôt une équipe qui dévie.
- **Clean Shutdown :** Plutôt que de fermer brutalement le terminal (*force kill*, source de fichiers corrompus et de configs orphelines), le Lead envoie un `shutdown_request` à chaque agent afin qu'il confirme avoir sauvegardé son travail avant nettoyage de `~/.claude/teams/`.

---

## 3. Concepts clés

- **[[Agent]] (Teammate) :** Instance complète et autonome de [[Claude Code]] dotée de sa propre fenêtre de contexte, capable de lire le projet, exécuter des outils, réclamer des tâches et communiquer avec ses pairs.
- **[[Subagents|Sous-agent (Subagent)]] :** Agent temporaire lancé dans la session principale pour une tâche ciblée. **Différence clé avec une Agent Team :** un sous-agent ne peut rapporter qu'à l'agent appelant (communication verticale uniquement), coûte moins cher en tokens (résultat résumé) et convient aux tâches indépendantes ou séquentielles. Un *teammate* d'Agent Team communique en pair-à-pair (*peer-to-peer*) et partage une liste de tâches dynamique.
- **[[Orchestrateur]] (Team Lead) :** La session principale de [[Claude Code]] avec laquelle l'utilisateur dialogue. Il instancie l'équipe (`TeamCreate`), crée et suit la liste de tâches partagée, vérifie la coordination, approuve les plans (en *Plan Approval Mode*), synthétise les livrables finaux et orchestre l'arrêt propre (`shutdown_request`).
- **[[Shared Task List]] :** Liste de tâches partagée entre le Lead et les coéquipiers, avec gestion des dépendances (tâches bloquées débloquées automatiquement à la fin des prérequis). *➕ Complément (vérifié via [GitHub / docs communautaires](https://github.com/cobusgreyling/claude-agent-teams)) :* stockée localement dans `~/.claude/tasks/{team-name}/` avec verrouillage de fichiers (*file locking*) pour éviter les conditions de concurrence lors de la réclamation d'une tâche.
- **[[Messagerie Inter-Agents]] (`SendMessage`) :** Mécanisme de boîte de réception (*inbox*) permettant d'envoyer des messages directs entre coéquipiers ou entre le Lead et un coéquipier (`type: "message"` ou `type: "shutdown_request"`).
- **[[Contexte]] vs [[Mémoire]] :**
  - Le **contexte conversationnel** du Lead n'est **pas** transmis aux coéquipiers (fenêtre vierge à l'initialisation).
  - Le **contexte projet** (`CLAUDE.md`, arborescence, fichiers docs) est automatiquement accessible à tous.
  - La **mémoire persistante** (observée brièvement à l'écran via la lecture de `.../memory/MEMORY.md` lors du *Web Fetch*, et les fichiers temporaires recommandés par l'auteur) sert à éviter la perte d'état entre agents ou en cas d'interruption.
- **[[Skills]] :** Paquets d'instructions/capacités réutilisables (ex. : la skill `frontend-design` invoquée dans le prompt de la Démo 1) automatiquement hérités par tous les coéquipiers.
- **[[MCP]] (Model Context Protocol) :** Serveurs d'outils externes configurés dans Claude Code. Tous les coéquipiers héritent de l'accès aux serveurs MCP de la session principale.
- **[[Hooks]] :** Mentionnés dans la documentation générée à l'écran (`TeammateIdle` et `TaskCompleted`), mais **non démontrés en direct** dans la vidéo. *➕ Complément (vérifié dans la doc officielle / retours 2026) :* ces hooks exécutent un script shell lorsqu'un coéquipier passe inactif ou marque une tâche terminée ; un code de sortie `exit 2` bloque l'action et renvoie `stderr` comme feedback automatique à l'agent (idéal pour forcer un linter ou une suite de tests).
- **[[Modes d'affichage]] (`teammateMode`) :**
  - `in-process` (par défaut, seul mode dans VS Code) : tout tourne dans le terminal/panneau principal (`Shift+Down` pour naviguer entre coéquipiers, `Enter` pour inspecter, `Escape` pour interrompre, `Ctrl+T` pour afficher la task list).
  - `tmux` / *split panes* : un volet visuel dédié par coéquipier (nécessite `tmux` ou iTerm2 avec `it2` CLI).
- **[[Plan Approval Mode]] :** Garde-fou forçant chaque coéquipier à rester en lecture seule jusqu'à validation explicite de son plan d'implémentation.

---

## 4. Architecture de la DevTeam

```mermaid
flowchart TD
    User["Utilisateur Humain (Prompt + Validations)"] --> Lead["Team Lead / Orchestrateur (Session principale Claude Code)"]

    subgraph SharedState["Ressources & État Partagés"]
        TaskList["Shared Task List (~/.claude/tasks/)"]
        TeamCfg["Team Config (~/.claude/teams/{team}/config.json)"]
        ProjectCtx["Contexte Projet (CLAUDE.md, docs/, Skills, MCP)"]
        Codebase["Fichiers Projet (Propriété isolée par dossier)"]
    end

    Lead -->|"TeamCreate"| TeamCfg
    Lead -->|"Assigne / Suit"| TaskList
    Lead -->|"Spawn + Prompt initial"| FE["Agent: Frontend Dev (src/index.html, src/styles.css)"]
    Lead -->|"Spawn + Prompt initial"| BE["Agent: Backend Dev (src/server.js, README.md)"]
    Lead -->|"Spawn + Prompt initial"| QA["Agent: QA (tests/test-plan.md, tests/report.md)"]

    FE -.->|"Lit"| ProjectCtx
    BE -.->|"Lit"| ProjectCtx
    QA -.->|"Lit"| ProjectCtx

    FE <-->|"Réclame / Complète"| TaskList
    BE <-->|"Réclame / Complète"| TaskList
    QA <-->|"Réclame / Complète"| TaskList

    FE -->|"SendMessage: frontend complete"| QA
    BE -->|"SendMessage: backend complete + endpoints"| QA
    BE -.->|"SendMessage: API contract (pattern recommandé)"| FE
    QA -->|"SendMessage: Résumé & Issues critiques"| Lead
    Lead -->|"SendMessage: Boucle de correction / shutdown_request"| FE
    Lead -->|"SendMessage: Boucle de correction / shutdown_request"| BE
    Lead -->|"SendMessage: Re-review / shutdown_request"| QA

    FE -->|"Écrit uniquement ses fichiers"| Codebase
    BE -->|"Écrit uniquement ses fichiers"| Codebase
    QA -->|"Lit tout / Écrit dans tests/"| Codebase
```

### Type d'orchestration et justification
- **Type :** **Orchestration hybride hiérarchique + pair-à-pair (*Hub-and-Spoke* + *Peer-to-Peer Mesh*) avec exécution parallèle.**
- **Pourquoi ce choix :**
  - La couche **hiérarchique** (Team Lead) garantit la cohérence de l'objectif global, le suivi d'avancement, l'arbitrage des boucles de correction, la synthèse finale et la fermeture propre (`shutdown_request`).
  - La couche **pair-à-pair** (`SendMessage` direct entre coéquipiers) supprime le goulot d'étranglement du Lead : le `Backend Dev` peut transmettre un contrat d'API au `Frontend Dev` ou au `QA` sans saturer la fenêtre de contexte du Lead.
  - L'exécution **parallèle** dès le démarrage (ex. : `QA` rédige son `test-plan.md` pendant que `Frontend` et `Backend` codent) rentabilise le surcoût en tokens par un gain de temps et une couverture qualité immédiate.

---

## 5. Fiches des agents

### Tableau récapitulatif

| Équipe / Contexte | Agent | Rôle principal | Modèle (vidéo) | Fichiers possédés | Mode d'exécution |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Transverse | **Team Lead** | Orchestration, synthèse, arrêt propre | `Opus 4.6` (démo `tmux`) / ⚠️ non visible (VS Code) | Synthèse finale (`docs/agent-teams-patterns.md`, etc.) | Session principale |
| Démo 1 (`neuralflow`) | **Frontend Dev** | Landing page + intégration API | `Sonnet` | `src/index.html`, `src/styles.css` | Parallèle |
| Démo 1 (`neuralflow`) | **Backend Dev** | API Express.js + serveur statique | `Sonnet` | `src/server.js`, `package.json`, `README.md` | Parallèle |
| Démo 1 (`neuralflow`) | **QA** | Plan de test, revue de code, rapport | `Sonnet` | `tests/test-plan.md`, `tests/report.md` | Parallèle puis bloqué sur messages |
| Démo 2 (`research-team`) | **Researcher** | Inventaire exhaustif de la doc | `Sonnet` | Lecture seule (`docs/agent-teams-reference.md`) | Parallèle (étape 1) |
| Démo 2 (`research-team`) | **Strategist** | 5–6 cas d'usage réels & patterns | `Sonnet` | Lecture seule | Dépendant du `Researcher` |
| Démo 2 (`research-team`) | **Critic** | Audit des lacunes & challenge critique | `Sonnet` | Lecture seule | Dépendant de `Researcher` + `Strategist` |

---

### Fiche 1 — Team Lead (Orchestrateur)
- **Mission :** Traduire le besoin humain en équipe structurée, coordonner le cycle de vie, garantir la qualité finale et fermer proprement les sessions.
- **Responsabilités :** Appeler `TeamCreate`, spawner les coéquipiers avec leur prompt initial, maintenir la *todo/task list*, relancer un agent si une communication manque, relayer les corrections QA, rédiger la synthèse finale, envoyer `shutdown_request`.
- **Entrées :** Prompt utilisateur structuré (Goal, équipe, rôles, livrables), messages de retour des coéquipiers.
- **Sorties :** État d'avancement en direct, livrables consolidés, confirmation d'arrêt propre.
- **Outils et permissions :** Tous les outils Claude Code (`TeamCreate`, `Agent`, `SendMessage`, `Bash`, `Read`, `Write`, `Web Fetch`, `Update Todos`). En démo : `Ask before edits` (démo 1) puis `Bypass permissions` (démo 2 et `tmux`).
- **Modèle :** `Claude Opus 4.6` (`claude-opus-4-6`) dans la démo `tmux` ; non affiché explicitement dans la démo VS Code.
- **Prompt système :** Natif à Claude Code (non personnalisé dans la vidéo).
- **Quand l'appeler :** Point d'entrée unique de l'utilisateur.
- **Critère de fin :** Tous les livrables sont validés (ex. `PASS` QA), les 3 rapports sont synthétisés et tous les coéquipiers ont confirmé leur arrêt propre.

### Fiche 2 — Frontend Dev (`neuralflow`)
- **Mission :** Construire une landing page soignée pour la startup fictive NeuralFlow et la raccorder à l'API backend.
- **Responsabilités :** Créer le HTML sémantique (hero, grille de 3 fonctionnalités, tableau de prix 3 niveaux, formulaire de contact), le CSS dark theme, puis (passe 2) brancher les appels `fetch()` réels et sécuriser contre le XSS.
- **Entrées :** Prompt de spawn du Lead, puis directives de correction après retour QA.
- **Sorties :** `src/index.html`, `src/styles.css`, message `frontend complete` avec liste des fichiers vers `QA`.
- **Outils et permissions :** Hérités du Lead (`Read`, `Write`, `Edit`, `Bash`) + skill `frontend-design`.
- **Modèle :** `Sonnet` (version exacte non précisée par le prompt ; `claude-sonnet-4-6` visible dans la commande de spawn en mode `tmux`).
- **Prompt système (spawn) :** « You are the Frontend Dev on team "neuralflow". Your job: Build a landing page for a fictional AI startup called "NeuralFlow" using the frontend-design skill... »
- **Quand l'appeler :** Au lancement de l'équipe (immédiatement en parallèle) et lors des passes correctives.
- **Critère de fin :** Fichiers créés/corrigés, `QA` notifié et validation `PASS` obtenue.

### Fiche 3 — Backend Dev (`neuralflow`)
- **Mission :** Construire l'API REST Express.js et servir l'application localement.
- **Responsabilités :** Initialiser npm et installer `express`, exposer `GET /api/features`, `GET /api/pricing`, `POST /api/contact`, documenter le lancement dans `README.md`, puis (passe 2) ajouter le service de fichiers statiques, CORS, validation d'email et handler 404.
- **Entrées :** Prompt de spawn du Lead, puis directives de correction après retour QA.
- **Sorties :** `package.json`, `src/server.js`, `README.md`, message `backend complete` + liste des endpoints vers `QA`.
- **Outils et permissions :** Hérités du Lead (`Bash` pour `npm init -y && npm install express`, `Read`, `Write`, `Edit`).
- **Modèle :** `Sonnet` (`claude-sonnet-4-6`).
- **Prompt système (spawn) :** « You are the Backend Dev on team "neuralflow". Your job: Build a simple Express.js API for NeuralFlow... »
- **Quand l'appeler :** Immédiatement en parallèle au lancement, puis lors des passes correctives.
- **Critère de fin :** Endpoints opérationnels, `README.md` rédigé, `QA` notifié et validation `PASS`.

### Fiche 4 — QA (`neuralflow`)
- **Mission :** Préparer le plan de test, auditer l'intégration frontend/backend et certifier la conformité avant livraison.
- **Responsabilités :** Rédiger `tests/test-plan.md` sans attendre, puis vérifier cohérence des endpoints, routage, bugs fonctionnels et de sécurité, produire `tests/report.md` avec statuts `pass/fail`, et remonter un résumé au Team Lead.
- **Entrées :** Prompt de spawn, messages de complétion de `Frontend Dev` et `Backend Dev`, code source complet.
- **Sorties :** `tests/test-plan.md`, `tests/report.md`, verdict au Team Lead (`3 critical issues` puis `PASS`).
- **Outils et permissions :** Hérités du Lead (`Read`, `Write`, `Bash` si tests exécutés).
- **Modèle :** `Sonnet` (`claude-sonnet-4-6`).
- **Prompt système (spawn) :** « You are the QA engineer on team "neuralflow". **Phase 1 - While waiting for teammates:** ... »
- **Quand l'appeler :** Dès le lancement (Phase 1 autonome) puis déclenché par les messages des devs (Phase 2).
- **Critère de fin :** Zéro anomalie critique restante et rapport final écrit dans `tests/report.md`.

### Fiche 5 — Researcher (`research-team`)
- **Mission :** Dresser un inventaire exhaustif et structuré de toute la documentation locale Agent Teams.
- **Responsabilités :** Lire intégralement `docs/agent-teams-reference.md` et scanner le codebase ; recenser toutes les options de configuration, flags CLI, hooks, modes d'affichage, permissions, stockage et gestion des tâches avec références de lignes.
- **Entrées :** Prompt de spawn, dépôt local (`docs/agent-teams-reference.md`).
- **Sorties :** Inventaire structuré en 17 catégories envoyé via `SendMessage` séparément à `Strategist` et `Critic`.
- **Outils et permissions :** Hérités du Lead (`Read`, recherche codebase, `SendMessage`).
- **Modèle :** `Sonnet`.
- **Prompt système (spawn) :** Visible en section 8 (recopié depuis l'écran).
- **Quand l'appeler :** Étape 1 dès le démarrage.
- **Critère de fin :** Inventaire complet confirmé reçu par `Strategist` et `Critic`.

### Fiche 6 — Strategist (`research-team`)
- **Mission :** Concevoir des cas d'usage concrets à forte valeur ajoutée pour les Agent Teams.
- **Responsabilités :** Attendre l'inventaire du `Researcher`, relire `docs/agent-teams-reference.md`, proposer 5 cas d'usage (élargis à 6 après critique) en détaillant scénario, supériorité face aux alternatives, structure d'équipe et workflow attendu.
- **Entrées :** Message d'inventaire du `Researcher`, documentation locale, puis retours du `Critic`.
- **Sorties :** Propositions de patterns envoyées au `Critic` via `SendMessage`, puis version révisée envoyée au Team Lead.
- **Outils et permissions :** Hérités du Lead (`Read`, `SendMessage`).
- **Modèle :** `Sonnet`.
- **Prompt système (spawn) :** Visible en section 8.
- **Quand l'appeler :** Lancé en parallèle, actif dès réception du message du `Researcher`.
- **Critère de fin :** Cas d'usage révisés transmis au `Critic` et au Team Lead.

### Fiche 7 — Critic (`research-team`)
- **Mission :** Jouer le rôle d'avocat du diable pour détecter les angles morts documentaires et les failles des cas d'usage.
- **Responsabilités :** Attendre les envois du `Researcher` et du `Strategist`, identifier les options non documentées, les pièges cachés (coûts, crash recovery, comportement Windows) et renvoyer sa critique aux deux coéquipiers.
- **Entrées :** Inventaire du `Researcher` + cas d'usage du `Strategist`.
- **Sorties :** 11 lacunes confirmées + 17–18 recommandations actionnables envoyées aux coéquipiers et remontées au Lead.
- **Outils et permissions :** Hérités du Lead (`Read`, `SendMessage`).
- **Modèle :** `Sonnet`.
- **Prompt système (spawn) :** « You are the Critic on the research-team. Your job: 1. Wait for messages from both the Researcher (structured inventory) and the Strategist (use cases)... »
- **Quand l'appeler :** Lancé en parallèle, actif dès réception des deux entrées.
- **Critère de fin :** Critique envoyée aux deux pairs et consolidée par le Team Lead.

---

## 6. Workflow et collaboration

1. **Initialisation et délégation :**
   - L'utilisateur soumet un prompt contenant l'objectif, la composition de l'équipe, le modèle et les livrables.
   - Le Team Lead exécute `TeamCreate` (créant `~/.claude/teams/{team-name}/config.json`), initialise la liste de tâches/dépendances et lance les coéquipiers en parallèle via l'outil interne `Agent`.
2. **Passage de contexte :**
   - Aucun historique de chat n'est transféré. Chaque coéquipier reçoit un prompt d'initialisation ciblé généré par le Lead + accès automatique au système de fichiers, à `CLAUDE.md`, aux [[Skills]] et aux serveurs [[MCP]].
3. **Travail parallèle et propriété des fichiers :**
   - Chaque agent modifie exclusivement son périmètre (`src/index.html` vs `src/server.js` vs `tests/`).
   - Les agents dépendants peuvent démarrer un travail préparatoire (ex. `QA` crée `test-plan.md`) avant de passer en état `idle` en attente d'un message.
4. **Communication horizontale et supervision :**
   - Les échanges directs transitent par `SendMessage` (boîte de réception par agent).
   - Le Team Lead reçoit des mises à jour d'état et intervient si un routage échoue (comme dans la Démo 2 où il demande au `Researcher` de confirmer l'envoi au `Strategist`).
5. **Revue, tests et boucle de correction :**
   - L'agent `QA` (ou `Critic`) audite le code/les propositions et produit un rapport structuré (`tests/report.md`).
   - En cas d'échec critique, le Team Lead sollicite (ou déclenche) une seconde passe en envoyant des ordres de correction ciblés (`matching orders`) à chaque agent, suivie d'une contre-vérification `QA`.
6. **Validations humaines (Human-in-the-loop) :**
   - Par défaut, validation lors des demandes de permissions d'outils ou entre deux phases (ex. le Lead demande : *« Would you like me to have the team fix these issues? »*).
   - En *Plan Approval Mode*, validation du plan par le Lead, un reviewer dédié ou l'utilisateur avant toute écriture.
   - En mode `tmux`, l'humain peut intervenir directement dans le volet de n'importe quel coéquipier en temps réel.
7. **Mémoire et clôture propre (*Clean Shutdown*) :**
   - En fin de mission, le Lead rédige le livrable final consolidé, puis envoie `SendMessage` (`type: "shutdown_request"`) à chaque coéquipier.
   - Chaque agent peut refuser s'il lui reste du travail à sauvegarder, ou accepter pour permettre le nettoyage propre de `~/.claude/teams/` avant fermeture de la session.

---

## 7. Stack, prérequis et coûts

| Outil | Rôle | Gratuit ou payant | Alternative |
| :--- | :--- | :--- | :--- |
| **[[Claude Code]]** (CLI + extension VS Code) | Moteur d'agents, orchestration Agent Teams (`TeamCreate`, `SendMessage`) | Payant (via abonnement Claude Pro/Max/Ultra/Team ou clé API Anthropic) | OpenCode, Aider, Cursor Agents, Codex CLI, CrewAI / LangGraph (orchestration par code) |
| **Modèles Anthropic (`Sonnet`, `Opus`, `Haiku`)** | Raisonnement du Lead (`Opus`) et exécution des coéquipiers (`Sonnet` / `Haiku`) | Payant (inclus dans quotas abonnements ou facturé au token via API) | Modèles locaux (Ollama) ou API tierces via routeurs / frameworks multi-agents |
| **VS Code** | IDE hôte pour l'extension Claude Code (mode `in-process`) | Gratuit | Terminal natif, JetBrains / IntelliJ + terminal, Cursor |
| **`tmux`** | Multiplexeur de terminal pour le mode *split panes* temps réel | Gratuit (Open Source) | `iTerm2` + `it2` CLI (macOS), **WSL2 + `tmux`** (Windows), `psmux` (➕ Complément Windows expérimental), `Pane` / `tmux-ide` |
| **Node.js & Express.js** | Stack de la démo NeuralFlow (API + serveur statique) | Gratuit (Open Source) | Python / FastAPI, Go, Next.js, Laravel, Spring Boot (selon ta stack projet) |

### Estimation des coûts et tarification (➕ Complément vérifié en décembre 2026)
- **Ce que dit la vidéo :** L'auteur avertit que les Agent Teams sont plus chères et plus lentes, en simplifiant le calcul à « 3 agents = 3× le coût, 5 agents = 5× le coût ».
- **Nuance visible à l'écran dans `docs/agent-teams-patterns.md` :** L'équipe elle-même estime le multiplicateur réel à **2–3× en lecture seule/audit** et **7–8× pour une équipe d'implémentation** (car chaque agent recharge le contexte projet, lit les fichiers des autres et échange plusieurs tours de messages/QA).
- **Tarifs Anthropic vérifiés (sources : [Claude Pricing](https://claude.com/pricing), [Claude Platform Docs](https://platform.claude.com/docs/en/about-claude/pricing)) :**
  - **Abonnements individuels (incluant Claude Code) :**
    - **Pro :** 20 $/mois (ou 200 $/an soit ~17 $/mois) — quotas sur fenêtre de 5 h et hebdomadaire ; **vite saturé** avec des Agent Teams.
    - **Max :** 100 $/mois (5× les quotas Pro + 100 $/mois de crédits API).
    - **Ultra :** 200 $/mois (10× les quotas hebdomadaires Pro, sans limite 5 h sur comptes vérifiés + 200 $/mois de crédits API).
  - **API à l'usage (Input / Output par million de tokens, avant prompt caching -90 %) :**
    - `Claude Haiku 4.5` : 1 $ / 5 $ (`Haiku 5.5` : 0,10 $ / 0,50 $ jusqu'à 100k tokens).
    - `Claude Sonnet 4.6` : 3 $ / 15 $ (`Sonnet 5.5` : 2 $ / 10 $).
    - `Claude Opus 4.6` : 5 $ / 25 $ (`Opus 5.5` : 4 $ / 20 $).
  - *Ordre de grandeur pratique (➕ Complément) :* Une session de build à 3 coéquipiers `Sonnet` + 1 Lead `Opus` avec boucle QA consomme facilement entre **0,50 $ et 3,00 $** en API (avec prompt caching), ou entame rapidement une large fraction d'une fenêtre 5 h sur un plan Pro.

---

## 8. Fichiers, prompts et commandes

### Arborescence observée (Démo 1 — NeuralFlow)
```text
AGENT TEAMS/
├── .claude/
│   └── settings.local.json
├── docs/
│   └── agent-teams-reference.md    # (créé dans le tuto de setup)
├── node_modules/
├── src/
│   ├── index.html
│   ├── styles.css
│   └── server.js
├── tests/
│   ├── test-plan.md
│   └── report.md
├── CLAUDE.md                       # (présent en Démo 1, contenu non montré)
├── package.json
├── package-lock.json
└── README.md
```

### Fichier de configuration locale (`.claude/settings.local.json`)
```json
{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}
```

### Configuration complète avec mode d'affichage (➕ Complément vérifié via doc officielle)
```json
{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  },
  "teammateMode": "auto"
}
```
> Valeurs possibles pour `teammateMode` : `"in-process"` (défaut), `"tmux"`, `"auto"` (split panes si lancé dans `tmux`, sinon `in-process`).

### Commandes CLI et raccourcis (observés à l'écran + ➕ Complément Windows)
```bash
# Forcer le mode in-process pour une seule session (montré dans docs/agent-teams-patterns.md)
claude --teammate-mode in-process

# Lancer Claude Code en mode split-pane sous WSL2 (Windows) (➕ Complément)
tmux new -s devteam
export CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1
claude

# Alternative native Windows sans WSL (⚠️ À vérifier : selon version Claude Code, bug isTTY #26244)
# Installer psmux ou utiliser le mode in-process dans PowerShell :
$env:CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS="1"
claude
```

- **Raccourcis en mode `in-process` (lus dans `docs/agent-teams-patterns.md` à l'écran) :**
  - `Shift+Down` : basculer entre les coéquipiers
  - `Enter` : afficher la session d'un coéquipier
  - `Escape` : interrompre le tour d'un coéquipier
  - `Ctrl+T` : afficher/masquer la liste de tâches partagée

### Prompt de création du guide de référence local (recopié à l'identique)
> [!example]- Prompt — Bootstrap de la documentation locale
> ```text
> Create a master reference guide for agent teams in a folder called docs. This will be used to help you build better and more effective agent teams in the future.
>
> [https://code.claude.com/docs/en/agent-teams#enable-agent-teams](https://code.claude.com/docs/en/agent-teams#enable-agent-teams)
> ```

### Prompt Démo 1 — Équipe Dev « NeuralFlow » (recopié à l'identique depuis VS Code)
> [!example]- Prompt — Démo 1 (NeuralFlow, 3 agents Sonnet)
> ```text
> Create a team called "neuralflow" of 3 teammates using Sonnet:
>
> 1. Frontend Dev -- Build a landing page for a fictional AI startup called "NeuralFlow" using the frontend design skill. Create src/index.html with a hero section, features grid (3 features), pricing table (3 tiers), and a contact form. Create src/styles.css with modern dark theme styling. Make it look polished. When done, message QA saying "frontend complete" and list the files you created.
>
> 2. Backend Dev -- Build a simple Express.js API for NeuralFlow. Run npm init -y and install express. Create src/server.js with these endpoints: GET /api/features (returns 3 AI features), GET /api/pricing (returns 3 tier objects), POST /api/contact (accepts name, email, message and logs it). Create a README.md explaining how to run the server. When done, message QA saying "backend complete" and list your endpoints.
>
> 3. QA -- While waiting for teammates, create a test plan in tests/test-plan.md outlining what you'll check for both frontend and backend. Once you get messages from both Frontend Dev and Backend Dev, review their code. Check: does the HTML reference correct API endpoints? Does the server handle all routes? Are there any bugs? Write your full test report to tests/report.md with pass/fail for each check. Message the team lead with a summary when done.
> ```

### Modèle de prompt full-stack (slide « Example Prompt », recopié à l'identique)
> [!example]- Prompt — Template structuré (Goal + Team + Deliverables)
> ```text
> Goal: Build a working full-stack app with a REST API and React frontend. The end result should be a running app I can view at http://localhost:3000 with users and posts functionality, plus a QA test report confirming everything works.
>
> Create a team of 3 teammates using Sonnet:
>
> 1. **Backend Dev** -- Build the REST API in src/api/. Create routes for users and posts. When done, message Frontend Dev with the API endpoints.
>
> 2. **Frontend Dev** -- Build the React UI in src/components/. Wait for Backend Dev's message with the API contract, then wire up the fetch calls.
>
> 3. **QA** -- Write tests in tests/. Start with unit test scaffolding, then add integration tests once Backend and Frontend are done.
>
> Final deliverables:
> - A running app at http://localhost:3000
> - tests/report.md -- pass/fail test results
> - docs/build-summary.md -- what was built, key decisions, and how to run it
> ```

### Prompt Démo 2 — Équipe d'audit « research-team » (recopié à l'identique)
> [!example]- Prompt — Démo 2 (Researcher, Strategist, Critic)
> ```text
> Goal: Help me clean up this workspace and make sure that all the documents in here are accurate and they don't have any holes in them.
>
> Create an agent team called "research-team" with 3 teammates. Use Sonnet for each teammate:
>
> 1. **Researcher** -- Search the codebase and read docs/agent-teams-reference.md thoroughly. Identify ALL configuration options, settings, CLI flags, hooks, display modes, permissions behavior, storage locations, and task management features. Produce a structured inventory. Message your findings to Strategist and Critic when done.
>
> 2. **Strategist** -- Once you receive the Researcher's findings, come up with 5 creative real-world use cases where agent teams would shine compared to subagents or a single session. For each, explain the scenario, why agent teams beat alternatives, recommended team structure (roles/count), and expected workflow. Message your use cases to Critic when done.
>
> 3. **Critic** -- Review findings from both Researcher and Strategist. Challenge gaps: What configuration options are undocumented? Which use cases have hidden pitfalls? What's missing from our reference docs? Message your critique back to both teammates.
>
> After all three have exchanged messages, synthesize everything into a final summary document at docs/agent-teams-patterns.md with sections:
> - Configuration Reference (from Researcher)
> - Use Case Patterns (from Strategist)
> - Gaps & Recommendations (from Critic)
>
> Wait for all teammates to finish before writing the summary.
> ```

### Payloads d'outils internes observés à l'écran
```json
// Appel TeamCreate (Démo 1)
{
  "team_name": "neuralflow",
  "description": "Build a landing page and Express API for the fictional AI startup NeuralFlow..."
}

// Appel SendMessage de supervision (Démo 2)
{
  "type": "message",
  "recipient": "Researcher",
  "content": "Did you send your structured inventory to both Strategist and Critic? Please make sure Strategist also received it -- you were asked to message both teammates.",
  "summary": "Confirm inventory sent to both teammates"
}

// Appel SendMessage d'arrêt propre (Démo 2)
{
  "type": "shutdown_request",
  "recipient": "Researcher"
}
```

### Configuration de Hooks qualité (⚠️ À vérifier — aperçu partiel à l'écran dans `docs/agent-teams-patterns.md` + ➕ Complément)
```json
{
  "hooks": {
    "TeammateIdle": [
      {
        "hooks": [
          { "type": "command", "command": "./check-teammate-idle.sh" }
        ]
      }
    ],
    "TaskCompleted": [
      {
        "hooks": [
          { "type": "command", "command": "./check-quality.sh" }
        ]
      }
    ]
  }
}
```

---

## 9. Roadmap de reproduction (adaptée : niveau avancé, Claude Code, Windows)

### Phase 1 : Préparation & Environnement Windows + WSL2
- **Objectif :** Disposer d'une installation Claude Code propre, capable d'exécuter des Agent Teams en mode `in-process` (Windows natif) **et** en mode `split-panes` (WSL2 + `tmux`).
- **Prérequis :** Windows 10/11 avec WSL2 (Ubuntu recommandé), Node.js / Git, abonnement Claude Pro/Max ou clé API Anthropic, Claude Code installé via l'installateur natif (`claude install`).
- **Étapes :**
  - [ ] Installer ou mettre à jour Claude Code dans WSL2 (`curl -fsSL https://claude.ai/install.sh | bash` ou `claude install`) et vérifier `claude --version`.
  - [ ] Installer `tmux` dans WSL2 (`sudo apt update && sudo apt install -y tmux`) et vérifier le fonctionnement des volets (`Ctrl+B %`, `Ctrl+B "`).
  - [ ] Créer un dépôt Git dédié (ex. `~/projects/devteam-lab`) dans le système de fichiers Linux de WSL2 (éviter `/mnt/c/` pour les performances I/O).
  - [ ] Créer `.claude/settings.local.json` avec `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS: "1"` et `teammateMode: "auto"`.
  - [ ] Ajouter `.claude/settings.local.json` au `.gitignore` et créer un `CLAUDE.md` racine décrivant conventions de code, stack et commandes de test.
  - [ ] Générer `docs/agent-teams-reference.md` depuis la documentation officielle Anthropic.
- **Livrable :** Dépôt initialisé avec `CLAUDE.md`, `.claude/settings.local.json` et `docs/agent-teams-reference.md`.
- **Critère de validation :** Claude Code démarre dans `tmux` sans erreur et reconnaît l'activation d'Agent Teams.
- **Pièges :** Lancer `tmux` dans Windows Terminal natif sans WSL échoue (retombe silencieusement en `in-process`). Travailler sur `/mnt/c/...` depuis WSL ralentit drastiquement les accès disque et casse certains verrous de fichiers.
- **Durée estimée :** 45 min à 1 h.

### Phase 2 : Maîtrise d'un seul agent (Baseline & Plan Mode)
- **Objectif :** Établir une référence de qualité, de vitesse et de coût avec un seul agent avant de paralléliser.
- **Prérequis :** Phase 1 validée.
- **Étapes :**
  - [ ] Structurer `CLAUDE.md` avec règles strictes (architecture des dossiers, conventions de nommage, commandes de lint/test).
  - [ ] Configurer les permissions pré-approuvées dans `.claude/settings.local.json` (whitelist de commandes `npm test`, `pytest`, `git status`, etc.) plutôt que d'abuser de `bypass permissions`.
  - [ ] Exécuter une feature complète en solo en commençant systématiquement en **Plan Mode**.
  - [ ] Mesurer le temps et la consommation (`/cost` ou suivi quota) comme point de comparaison.
- **Livrable :** Feature fonctionnelle + mesure de référence (coût/temps).
- **Critère de validation :** L'agent produit du code testé sans interrompre toutes les 10 secondes pour des demandes de permissions bénignes.
- **Pièges :** Passer trop vite au multi-agent alors qu'un mauvais `CLAUDE.md` amplifiera les erreurs par 3× à 7×.
- **Durée estimée :** 1 h.

### Phase 3 : Sous-agents spécialisés (`.claude/agents/`)
- **Objectif :** Créer des rôles réutilisables et versionnés dans Git avant d'activer la messagerie pair-à-pair.
- **Prérequis :** Phase 2 validée.
- **Étapes :**
  - [ ] Créer `.claude/agents/backend-dev.md`, `.claude/agents/frontend-dev.md` et `.claude/agents/qa-reviewer.md` avec prompts système, outils autorisés et critères d'acceptation (➕ Complément : format durable recommandé).
  - [ ] Tester l'invocation séquentielle via des [[Subagents|sub-agents]] classiques sur une tâche simple (ex. implémentation puis revue de code).
  - [ ] Vérifier que chaque sous-agent reste dans son périmètre de fichiers et retourne un résumé concis au Lead.
- **Livrable :** Dossier `.claude/agents/` versionné avec 3 définitions testées.
- **Critère de validation :** Les sous-agents produisent des résultats reproductibles sans déborder de leur rôle.
- **Pièges :** Confondre sous-agent (tâche séquentielle/isolée) et Agent Team (collaboration parallèle continue).
- **Durée estimée :** 1 h 30.

### Phase 4 : Orchestration Agent Teams (Du binôme à la DevTeam)
- **Objectif :** Passer en orchestration parallèle pair-à-pair dans `tmux`, en commençant petit (pattern binôme) puis à 3 agents.
- **Prérequis :** Phase 3 validée.
- **Étapes :**
  - [ ] Lancer un premier test minimal à **2 coéquipiers** (`Implementer` + `Reviewer`, le pattern le plus économique identifié dans la Démo 2) dans `tmux`.
  - [ ] Valider l'affichage split-pane, observer le `SendMessage` direct et tester l'envoi d'un message humain dans le volet d'un coéquipier.
  - [ ] Passer à une équipe de **3 coéquipiers** (`Backend Dev`, `Frontend Dev`, `QA`) avec contrat d'API explicite (ex. `docs/api-contract.json` écrit par Backend avant le câblage Frontend).
  - [ ] Activer le **Plan Approval Mode** pour les modifications critiques d'architecture.
  - [ ] Pratiquer le *Clean Shutdown* systématique en fin de session et vérifier le nettoyage de `~/.claude/teams/`.
- **Livrable :** Une DevTeam de 3 agents qui se synchronise en direct dans `tmux` et boucle sur les retours QA.
- **Critère de validation :** Zéro conflit d'écrasement de fichier, au moins un cycle détection-correction QA réussi, et arrêt propre confirmé.
- **Pièges :** Oublier de nommer explicitement les destinataires dans le prompt, ou laisser le `Frontend Dev` coder en aveugle avant de recevoir le contrat API (exactement ce qui a causé les 3 bugs de la Démo 1).
- **Durée estimée :** 2 à 3 h.

### Phase 5 : Tests, qualité et garde-fous automatisés
- **Objectif :** Remplacer les vérifications purement « déclaratives » par des contrôles déterministes (hooks, tests exécutés, isolation Git).
- **Prérequis :** Phase 4 validée.
- **Étapes :**
  - [ ] Écrire un script de hook `TaskCompleted` exécutant automatiquement linter + tests unitaires/d'intégration (retourne `exit 2` avec les erreurs sur `stderr` en cas d'échec).
  - [ ] Tester l'isolation par branches ou `git worktree` (➕ Complément) lorsque deux agents doivent toucher des modules proches.
  - [ ] Exiger de l'agent `QA` qu'il **exécute réellement** le serveur et des requêtes (`curl` / Playwright / Vitest / Pytest) au lieu de se contenter d'une revue statique de code.
- **Livrable :** Pipeline multi-agents protégé par des *quality gates* déterministes.
- **Critère de validation :** Une tâche cassée est automatiquement rejetée par le hook `TaskCompleted` et corrigée par le coéquipier avant validation.
- **Pièges :** Boucle infinie si le script de hook échoue à cause d'une erreur d'environnement (ex. port déjà occupé) plutôt que du code de l'agent.
- **Durée estimée :** 2 h.

### Phase 6 : Optimisation coûts, templates et industrialisation
- **Objectif :** Stabiliser une DevTeam rentable et réutilisable au quotidien.
- **Prérequis :** Phase 5 validée.
- **Étapes :**
  - [ ] Appliquer le routage de modèles : `Opus` pour le Lead (architecture/arbitrage), `Sonnet` pour les développeurs et `QA`, `Haiku` pour la recherche documentaire ou tâches répétitives (➕ Complément).
  - [ ] Créer des templates de prompts (slash commands ou scripts de lancement dans `.claude/commands/`) pour tes workflows récurrents (`build-feature`, `pr-review`, `bug-hunt`).
  - [ ] Ajouter un protocole de reprise sur crash dans tes prompts (chaque agent écrit son avancement dans un fichier temporaire `tmp/{agent}-state.md` car `/resume` ne restaure pas les teammates).
- **Livrable :** Bibliothèque de commandes prêtes à l'emploi et budget maîtrisé.
- **Critère de validation :** Temps de lancement d'une équipe inférieur à 30 secondes et coût prévisible par type de mission.
- **Pièges :** Lancer une Agent Team par réflexe sur des tâches simples qu'un agent solo exécuterait 5× moins cher et plus vite.
- **Durée estimée :** 2 h (puis itération continue).

---

## 10. Bonnes pratiques

> [!tip] 1. Propriété exclusive des fichiers (*Own Your Territory*)
> - **Pourquoi :** Deux agents écrivant dans le même fichier s'écrasent mutuellement et produisent des livrables incohérents.
> - **Comment l'appliquer :** Attribuer explicitement un dossier ou une liste de fichiers à chaque rôle dès le prompt initial.
> - **Exemple :** `Backend Dev` possède `src/api/`, `Frontend Dev` possède `src/components/`, `QA` possède `tests/`.

> [!tip] 2. Structurer chaque prompt en 4 blocs (Goal + Team/Model + Rôles/Routage + Deliverables)
> - **Pourquoi :** Les coéquipiers démarrent sans historique de conversation ; un prompt flou génère des agents inactifs ou des livrables incomplets.
> - **Comment l'appliquer :** Toujours fournir le *Goal* global, nommer les destinataires exacts de chaque message et lister les chemins exacts des livrables attendus.
> - **Exemple :** « When done, message Frontend Dev with the API endpoints » + « Final deliverables: `tests/report.md`, `docs/build-summary.md` ».

> [!tip] 3. Bootstrapper la documentation locale (`docs/`) avant d'orchestrer
> - **Pourquoi :** Évite les hallucinations sur des options expérimentales récentes ou des serveurs [[MCP]] complexes.
> - **Comment l'appliquer :** Faire lire la doc officielle une fois par Claude Code et la sauver en Markdown local dans `docs/`.
> - **Exemple :** `docs/agent-teams-reference.md` généré au début du projet et relu par l'équipe d'audit.

> [!tip] 4. Utiliser le *Plan Approval Mode* sur les tâches risquées
> - **Pourquoi :** Empêche 3 agents de modifier 20 fichiers dans la mauvaise direction avant que tu ne t'en rendes compte.
> - **Comment l'appliquer :** Exiger que les coéquipiers travaillent d'abord en lecture seule, soumettent un plan au Lead (ou à toi) et attendent l'approbation.
> - **Exemple :** Obligatoire avant toute migration de base de données, refonte d'authentification ou changement d'infrastructure.

> [!tip] 5. Appliquer le *Clean Shutdown* systématique
> - **Pourquoi :** Tuer le processus brutalement laisse des fichiers à moitié écrits, des configurations orphelines dans `~/.claude/teams/` et un état inconnu.
> - **Comment l'appliquer :** Laisser le Lead envoyer `shutdown_request` à chaque coéquipier et attendre leur confirmation avant de fermer la session.
> - **Exemple :** Demander au Lead : « Shut down all teammates cleanly and summarize remaining tasks before exit ».

> [!tip] 6. Combiner `tmux` + contrat d'interface avant le codage parallèle (➕ Complément)
> - **Pourquoi :** `tmux` permet de repérer en 10 secondes un agent qui part dans le mur ; un contrat d'API partagé évite les désalignements front/back observés dans la Démo 1.
> - **Comment l'appliquer :** Faire publier un schéma JSON/OpenAPI par le Backend (ou le Lead) avant que le Frontend ne branche ses `fetch()`, tout en gardant un œil sur les volets `tmux`.
> - **Exemple :** Le `Backend Dev` crée `docs/api-contract.json` en tâche #1 ; `Frontend Dev` et `QA` s'y réfèrent comme source de vérité unique.

---

## 11. Mauvaises pratiques et anti-patterns

> [!danger] 1. Partager les mêmes fichiers entre plusieurs coéquipiers
> - **Symptôme :** Des fonctionnalités disparaissent mystérieusement ou des erreurs de syntaxe apparaissent après le passage d'un second agent.
> - **Conséquence :** Perte de travail, boucles de correction coûteuses et livrable non cohérent.
> - **Correction :** Cloisonner strictement par dossiers/fichiers (ou isoler par `git worktree` + merge supervisé par le Lead).

> [!danger] 2. Lancer un essaim de 10+ agents (« Agent Swarm » excessif)
> - **Symptôme :** Explosion immédiate des coûts (et des limites 5 h), agents qui se marchent dessus, Lead submergé par les messages.
> - **Conséquence :** Facture multipliée par 10×+ et qualité souvent inférieure à celle d'une petite équipe focalisée.
> - **Correction :** Se limiter à **2 à 5 coéquipiers maximum** avec des rôles orthogonaux (commencer par le binôme `Implementer` + `Reviewer`).

> [!danger] 3. Utiliser une Agent Team pour une tâche séquentielle ou simple
> - **Symptôme :** Deux agents attendent en état `idle` pendant qu'un seul travaille, ou les agents passent plus de temps à s'envoyer des messages qu'à coder.
> - **Conséquence :** Surcoût massif en tokens et latence supérieure à une session classique.
> - **Correction :** Utiliser une session unique ou des [[Subagents|sub-agents]] classiques dès que le flux est strictement `1 → 2 → 3` sans besoin de dialogue croisé.

> [!danger] 4. Activer `bypass permissions` aveuglément sur toute l'équipe
> - **Symptôme :** Tous les coéquipiers héritent automatiquement du mode bypass (comme montré dans les démos 2 et `tmux`).
> - **Conséquence :** Un seul coéquipier qui hallucine une commande destructive (`rm -rf`, `git reset --hard`, migration destructrice) l'exécute sans aucune barrière.
> - **Correction :** Pré-approuver finement une liste blanche d'outils/commandes sûres dans `.claude/settings.local.json` plutôt que d'ouvrir un blanc-seing global.

> [!danger] 5. Fermer brutalement la session (*Force Kill*) sans sauvegarder d'état intermédiaire
> - **Symptôme :** Fichiers tronqués, perte de découvertes non écrites sur disque, impossibilité de restaurer les teammates via `/resume`.
> - **Conséquence :** Travail perdu et tokens gaspillés.
> - **Correction :** Demander aux agents d'écrire leurs résultats intermédiaires dans des fichiers temporaires (`tmp/`) et toujours passer par le `shutdown_request` du Lead.

---

## 12. Sécurité, limites et dépannage

### Points de vigilance critiques
- **Permissions héritées :** Les coéquipiers héritent exactement des droits du Team Lead (Bash, Edit, Write, Bypass). **Ne jamais** lancer une équipe en `bypass permissions` dans un dépôt contenant des clés de production ou des accès cloud non sandboxés.
- **Secrets et variables d'environnement :** Non abordé dans la vidéo. *➕ Complément :* Les agents ayant accès à `Read` et `Bash` peuvent lire `.env` et l'envoyer dans le contexte/messages. Utiliser des fichiers `.env.example` factices en développement agentique et exclure les secrets via les règles de refus (`permissions.deny`) de Claude Code.
- **Actions destructives :** Risque amplifié par le parallélisme (plusieurs agents exécutant `npm install`, migrations DB ou commandes Git en même temps).
- **Boucles infinies :** Une boucle `Dev ↔ QA` ou un hook `TaskCompleted` mal configuré peut tourner indéfiniment si aucune limite d'itérations n'est fixée. *➕ Complément :* Toujours borner dans le prompt : « Maximum 2 cycles de correction QA ; au-delà, escalader au Team Lead et à l'humain ».
- **Hallucinations et faux positifs QA :** Dans la Démo 1, le QA fait une revue statique et ne semble pas lancer de tests E2E navigateur réels (d'où des défauts visuels/UX comme l'absence de menu hamburger mobile). Exiger des tests exécutables réels.
- **Limites techniques connues (vérifiées via doc officielle & écran Démo 2) :**
  - `/resume` et `/rewind` ne restaurent pas les teammates en cours.
  - Une seule équipe active par session Lead.
  - Si le contexte du Lead est compacté (*compaction*) sur une longue session, il peut perdre le suivi de ses coéquipiers actifs (issue connue `#23620`).
  - Pas de support split-pane natif dans le terminal VS Code, Windows Terminal ou Ghostty.

### Tableau de dépannage

| Problème | Cause probable | Solution |
| :--- | :--- | :--- |
| Les agents s'arrêtent sans cesse pour demander des permissions | Permissions trop restrictives non pré-approuvées | Pré-approuver les commandes sûres (`npm test`, `git diff`, etc.) dans `.claude/settings.local.json` |
| Livrables incohérents ou code disparu | Plusieurs agents éditent les mêmes fichiers | Assigner un propriétaire exclusif par fichier/dossier dans le prompt (ou utiliser `git worktree`) |
| Un agent reste inactif (*idle*) sans rien faire | Dépendance mal définie ou aucun travail autonome initial | Donner une Phase 1 autonome (ex. scaffolding de tests) + nommer explicitement qui doit le notifier |
| Explosion de la consommation de tokens | Trop d'agents, modèle `Opus` partout, ou tâches séquentielles en mode Team | Réduire à 2–3 agents, utiliser `Sonnet`/`Haiku` pour les coéquipiers, basculer sur [[Subagents]] si pas de dialogue croisé |
| Perte de travail en cas de crash ou fermeture | État gardé uniquement en fenêtre de contexte + pas de `/resume` pour teammates | Instruire chaque agent d'écrire son état dans des fichiers temporaires (`tmp/`) et utiliser *Clean Shutdown* |
| Un agent oublie d'envoyer un message à un pair | Routage implicite ou ambigu dans le prompt | Nommer explicitement tous les destinataires dans le prompt ; superviser via le Lead |
| Le mode split-pane ne s'ouvre pas sur Windows | Absence de `tmux` natif / limitation Windows Terminal & VS Code | Exécuter Claude Code à l'intérieur de **WSL2 + `tmux`** (ou accepter le mode `in-process` avec `Shift+Down`) |
| Le Lead approuve un mauvais plan en *Plan Approval Mode* | Critères d'approbation trop vagues | Prendre la main humaine sur l'approbation au début, puis formaliser une checklist de critères pour le Lead |

---

## 13. Analyse critique

### Forces de la vidéo
- **Pédagogie visuelle excellente :** Les schémas de comparaison (`Subagents` vs `Agent Teams`, `The 3 Rules`, `Plan Approval Mode`, `Clean Shutdown`) clarifient immédiatement l'architecture.
- **Transparence sur l'exécution réelle :** L'auteur montre un vrai défaut détecté en direct (les 3 bugs critiques de la Démo 1 + l'oubli d'envoi du `Researcher` en Démo 2), ce qui prouve l'intérêt concret de la supervision et de la boucle QA.
- **Bonne hygiène d'ingénierie de base :** L'astuce du guide local (`docs/agent-teams-reference.md`) et l'insistance sur le *file ownership* et le *Clean Shutdown* sont immédiatement actionnables.

### Faiblesses, étapes sautées et biais
- **Contournement Windows totalement éludé :** L'auteur est visiblement sur Windows (chemins `C:\Users\nateh\OneDrive\Desktop\...` en VS Code) puis bascule soudainement sur un terminal Linux (`nateherk@NateHerk:~/demo-project`, probablement WSL ou VPS) en disant simplement « j'ai demandé à Claude Code de me guider, c'était super simple ». Pour un utilisateur Windows, c'est précisément le point de friction numéro 1.
- **Démonstrations trop faciles (*toy demos*) :**
  - Démo 1 : une landing page statique + 3 routes Express en mémoire sans base de données, sans authentification, sans état complexe ni tests automatisés exécutés. Le prompt appelle une skill `frontend-design` jamais montrée ni installée à l'écran, et un fichier `CLAUDE.md` est déjà présent dans l'explorateur sans jamais être ouvert.
  - Démo 2 : un audit auto-référentiel de sa propre documentation (aucun code exécuté).
- **Hooks cités mais jamais démontrés :** Les hooks `TeammateIdle` et `TaskCompleted` sont pourtant la clé pour passer d'un bricolage à une vraie DevTeam fiable.
- **Marketing et liens affiliés :** Le titre (« Better Than 99% of People ») est volontairement hyperbolique. La description pousse fortement ses communautés Skool (gratuite et payante « AI Automation Society Plus »), son agence (`uppitai.com`) ainsi que des liens affiliés (Glaido, code promo `NATEHERK` pour Hostinger VPS). Le contenu de la vidéo reste toutefois non sponsorisé directement par un tiers à l'écran.

### Affirmations à vérifier / nuancer
- **« 3 agents = 3× le coût, 5 agents = 5× le coût » :** **Sous-estimé.** Le propre rapport généré en Démo 2 mentionne `2–3×` pour de la lecture seule, mais **`7–8×` pour de l'implémentation** à cause des relectures croisées, des boucles de correction et de la duplication du contexte initial.
- **« One-shot website » :** Factuellement inexact dans la démo elle-même : il a fallu **deux passes complètes** après détection de 3 bugs critiques bloquants (aucun appel API réel et aucune page servie sur `localhost:3000` au premier essai).
- **Stabilité de la fonctionnalité :** Toujours estampillée `EXPERIMENTAL` fin 2026 (v2.1.337+), sans support de `/resume` pour les coéquipiers et sensible à la compaction du contexte du Lead.

### Améliorations pour ta propre DevTeam (➕ Complément)
1. **Définitions durables dans `.claude/agents/` :** Remplacer les prompts jetables en langage naturel par des fiches d'agents versionnées dans Git pour obtenir une équipe reproductible.
2. **Contract-First Development :** Imposer une étape 0 rapide où l'Architecte/Lead fige le contrat (types TypeScript, schéma OpenAPI ou schéma SQL) avant que Frontend et Backend ne codent en parallèle.
3. **Quality Gates déterministes via Hooks :** Configurer `TaskCompleted` pour exécuter automatiquement `tsc --noEmit`, linter et tests (`pytest`/`vitest`), afin que le QA agent se concentre sur la logique métier et les cas limites.
4. **Isolation Git (`worktree`) :** Pour les vrais dépôts complexes, coupler les agents avec des `git worktree` (ou un gestionnaire dédié type `Pane` / `tmux-ide`) pour éviter toute collision.

### Alternatives à considérer (➕ Complément)
- **Sub-agents Claude Code classiques :** Meilleur choix par défaut pour 80 % des tâches (revue, refactoring ciblé, écriture de tests séquentiels) — nettement moins chers.
- **Claude Agent SDK / LangGraph / CrewAI :** Indispensables si tu veux une DevTeam **durable, déterministe et automatisée en CI/CD** (la doc communautaire souligne qu'Agent Teams ne fonctionne qu'en session interactive, pas en mode headless `-p`).
- **Orchestrateurs multi-CLI (`Pane`, `tmux-ide`) :** Permettent de faire tourner côte à côte Claude Code, Codex ou Gemini CLI dans des `git worktree` isolés.

---

## 14. Passer à l'action

### 3 premières actions concrètes
1. **Configurer le socle WSL2 + `tmux` + Claude Code :** Installer `tmux` sous WSL2, activer `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS: "1"` et `teammateMode: "auto"` dans `.claude/settings.local.json`, et générer `docs/agent-teams-reference.md`.
2. **Tester le pattern minimal « Binôme » (2 agents) :** Lancer une équipe `Implementer` + `Reviewer` (modèle `Sonnet`) dans `tmux` sur une petite feature d'un de tes projets existants afin de maîtriser les volets, `SendMessage` et le *Clean Shutdown* à moindre coût.
3. **Industrialiser avec 1 hook `TaskCompleted` :** Créer un script shell minimal qui lance tes tests unitaires et renvoie `exit 2` en cas d'échec pour vérifier que le coéquipier se corrige automatiquement avant de clore sa tâche.

### Mini-projet test recommandé (calibré pour valider l'architecture)
- **Projet :** Micro-API + Dashboard de suivi de tâches (ou tracker de backtests / signaux en Python FastAPI + React/TypeScript, selon ta stack habituelle).
- **Équipe (3 agents `Sonnet`, Lead `Opus`) :**
  1. `Backend Dev` (`backend/`) : publie d'abord `docs/openapi.json`, puis implémente les endpoints + tests unitaires Pytest.
  2. `Frontend Dev` (`frontend/`) : démarre sur le layout/types à partir de `docs/openapi.json`, puis câble les appels réels dès confirmation du Backend.
  3. `QA Engineer` (`tests/`) : prépare les tests d'intégration E2E, lance réellement les serveurs, teste les cas d'erreur (400/404, validation, CORS) et rédige `tests/report.md` (max 2 boucles de correction).
- **Critère de réussite :** Application démarrable en 1 commande, 100 % des tests d'intégration exécutés et passés, zéro écrasement de fichier, et arrêt propre confirmé.

### Questions ouvertes à explorer
- Quels schémas JSON exacts sont reçus sur `stdin` par les hooks `TeammateIdle` et `TaskCompleted` dans la version actuelle de Claude Code ?
- Comment combiner proprement `isolation: "worktree"` avec `tmux` sous WSL2 pour permettre à deux agents d'éditer le même module puis de merger sans conflit ?
- Quel ratio optimal `Opus` (Lead) / `Sonnet` (Devs) / `Haiku` (Researcher/Docs) minimise le coût par PR livrée sur un dépôt de taille moyenne ?
- Quand basculer d'Agent Teams interactives vers le Claude Agent SDK pour exécuter une DevTeam en tâche de fond sur des issues GitHub ?

### Notes liées
- [[Claude Code]]
- [[Agent]]
- [[Subagents]]
- [[Orchestrateur]]
- [[Shared Task List]]
- [[Messagerie Inter-Agents]]
- [[Plan Approval Mode]]
- [[Hooks]]
- [[Skills]]
- [[MCP]]
- [[Contexte]]
- [[Mémoire]]
- [[Modes d'affichage]]
- [[Architecture DevTeam IA]]