---
type: report
title: P0.2 — rapport de rationalisation et de stabilisation
origin: ai
agent: claude-code
verified: false
created: 2026-12-13
updated: 2026-12-19
---

# P0.2 — Rationalisation et stabilisation

> **Stabilisation validée par Exhorte le 2026-12-13.** Cette validation ne vaut pas acceptation des ADR, qui restent `proposed`.

## A. Résumé exécutif

- **78 agents ramenés à 13** : 3 transversaux, 5 pour Exponance, 5 pour Audexa. Chaque ancien rôle a une destination (section B).
- **25 skills ramenées à 24**, réorganisées : 11 communes, 4 Exponance, 9 Audexa.
- **Aucun hook.** Permissions réécrites dans les trois environnements (identiques, sauf le chemin des dépôts clonés), sans mode de contournement.
- **Trace de l'ancien projet : zéro** hors de ce rapport. Aucune de ses orientations n'est présentée comme validée.
- **Découverte vérifiée** par la CLI depuis les trois dossiers (agents 3/3, 8/8, 8/8 ; skills 11/11, 15/15, 20/20).
- **Invocation** (complété le 2026-12-19) : les 3 agents transversaux ont mené une mission réelle. Restent à essayer les 10 agents de produit, dans une session ouverte dans chaque produit.
- Aucun code, commit, push, clone ni déploiement.

**À savoir** : au début de la mission, `products/` n'existait plus, les deux produits étaient déjà à la racine et les hooks déjà retirés (fichiers datés du 2026-12-12, 23 h 30). Cette disposition a été conservée ; les documents et scripts, qui pointaient encore vers `products/`, ont été réalignés.

## B. Réorganisation des agents

Les 78 définitions ont été lues en entier avant classement. Décision principale : 3 KEEP, 53 MERGE, 18 CONVERT TO SKILL, 4 REMOVE. « Agent cible » désigne qui porte la responsabilité, « Skill » où vit la méthode.

#### Racine (5) — `.claude/agents/`

| Ancien agent | Mission et périmètre | Chevauchement | Décision | Agent cible | Skill | Justification |
|---|---|---|---|---|---|---|
| `financial-ecosystem-architect` | Frontières entre produits, mutualisation, ADR transverses | Architectes des produits (limite précisée) | **KEEP** | `financial-ecosystem-architect` | `architecture-design` | Seul rôle vraiment transverse ; limites resserrées |
| `financial-research-analyst` | Recherche sourcée transverse : réglementation, marché, technologies | Chercheurs des deux produits | **MERGE** | `technical-research-analyst`, `financial-management-specialist`, `financial-audit-specialist` | `research-sourcing` | Technologies au transversal ; réglementation aux spécialistes métier |
| `shared-infrastructure-engineer` | Scripts, permissions, contrôles de structure | Devops des produits | **CONVERT TO SKILL** | session principale | `workspace-maintenance` | Travail ponctuel et procédural : une méthode suffit |
| `security-compliance-advisor` | Exigences de sécurité et de conformité sourcées | Security auditors, security architect | **MERGE** | `security-quality-reviewer` | `security-compliance-review` | Même expertise que les trois autres rôles de sécurité |
| `technical-documentation-agent` | Rédaction, cohérence et liens des documents | Tous les agents rédigent leurs livrables | **CONVERT TO SKILL** | session principale | `workspace-maintenance` | Pas d'expertise isolée à protéger |

#### Exponance (32) — `exponance/.claude/agents/`

| Ancien agent | Mission et périmètre | Chevauchement | Décision | Agent cible | Skill | Justification |
|---|---|---|---|---|---|---|
| `project-orchestrator` | Découpage, attribution, suivi des tâches | Rôle naturel de la session principale | **REMOVE** | session principale | `session-closeout` | Intermédiaire artificiel ; règles conservées dans AGENTIC_WORKFLOW |
| `technical-lead` | Décisions techniques, intégration, frontières de fichiers | Architectes, code-reviewer | **REMOVE** | `exponance-architect` | `architecture-design` | Hiérarchie artificielle ; contrats et lots confiés à l'architecte |
| `financial-product-researcher` | Besoins, réglementation, fonctionnalités, dépôts | Les trois autres chercheurs | **MERGE** | `exponance-product-analyst`, `technical-research-analyst` | `research-sourcing` | Besoins au produit, dépôts au transversal |
| `competitor-analyst` | Fiches concurrents | market-researcher | **MERGE** | `exponance-product-analyst` | `research-sourcing` | Même méthode, même destinataire |
| `accounting-researcher` | Textes comptables et fiscaux | syscohada-specialist | **MERGE** | `financial-management-specialist` | `research-sourcing`, `accounting-analysis` | Celui qui cherche la règle doit savoir l'appliquer |
| `market-researcher` | Marché, segments, besoins | competitor-analyst | **MERGE** | `exponance-product-analyst` | `research-sourcing` | Même méthode, même destinataire |
| `software-architect` | Architecture globale, modules, ADR | Quatre architectes spécialisés | **MERGE** | `exponance-architect` | `architecture-design` | Une seule vision d'ensemble du produit |
| `backend-architect` | Services, domaine, tâches de fond | software-architect | **MERGE** | `exponance-architect` | `architecture-design` | Sous-partie de l'architecture |
| `frontend-architect` | Interface, accessibilité, performance perçue | software-architect | **MERGE** | `exponance-architect` | `architecture-design`, `feature-development` | Sous-partie ; présupposé HTMX retiré |
| `database-architect` | Modèle de données, contraintes, isolation | database-engineer | **MERGE** | `exponance-architect` | `architecture-design`, `database-migration` | Inséparable des frontières de modules |
| `integration-architect` | API, imports, exports, connecteurs | api-integration-engineer | **MERGE** | `exponance-architect` | `architecture-design` | Les contrats relèvent de l'architecte |
| `financial-management-specialist` | Processus financiers de l'entreprise | Six spécialistes financiers | **KEEP** | `financial-management-specialist` | `financial-module-specification` | Élargi : référence métier unique |
| `accounting-specialist` | Écritures, périodes, lettrage, clôture | syscohada-specialist | **MERGE** | `financial-management-specialist` | `accounting-analysis` | Méthode conservée dans la skill |
| `treasury-specialist` | Trésorerie, rapprochement, prévisions, change | financial-management-specialist | **MERGE** | `financial-management-specialist` | `financial-module-specification` | Liste de contrôle « Trésorerie » |
| `accounts-payable-specialist` | Factures fournisseurs, rapprochement, retenues | accounting-specialist | **MERGE** | `financial-management-specialist` | `financial-module-specification` | Liste de contrôle « Fournisseurs » |
| `accounts-receivable-specialist` | Facturation, encaissements, relances | accounting-specialist | **MERGE** | `financial-management-specialist` | `financial-module-specification` | Liste de contrôle « Clients » |
| `syscohada-specialist` | Référentiel SYSCOHADA, états financiers | accounting-specialist | **MERGE** | `financial-management-specialist` | `accounting-analysis` | Le référentiel est au cœur du métier |
| `financial-reporting-specialist` | États financiers, indicateurs, consolidation | financial-data-analyst | **MERGE** | `financial-management-specialist` | `financial-module-specification` | Liste de contrôle « Reporting » |
| `backend-developer` | Services, domaine, tests | Cinq autres développeurs | **MERGE** | `exponance-developer` | `feature-development` | Un lot à la fois, une seule méthode |
| `frontend-developer` | Écrans, formulaires, accessibilité | backend-developer | **MERGE** | `exponance-developer` | `feature-development` | Section « Front-end » de la skill |
| `database-engineer` | Migrations, index, requêtes | database-architect | **MERGE** | `exponance-developer` | `database-migration` | Procédure conservée dans la skill |
| `api-integration-engineer` | API, imports, idempotence | integration-architect | **MERGE** | `exponance-developer` | `feature-development` | Section « API, imports et exports » |
| `ai-engineer` | Intégration et évaluation de modèles | Quatre agents d'intelligence financière | **MERGE** | `exponance-developer` | `financial-intelligence` | IA utilisée seulement quand elle est utile |
| `devops-engineer` | CI, conteneurs, environnements | performance-engineer | **CONVERT TO SKILL** | `exponance-developer` | `infrastructure-performance` | Compétence ponctuelle, sans code aujourd'hui |
| `financial-data-analyst` | Indicateurs et analyses | financial-reporting-specialist | **CONVERT TO SKILL** | `financial-management-specialist`, `exponance-developer` | `financial-intelligence` | Définition au métier, calcul au développeur |
| `anomaly-detection-engineer` | Alertes d'anomalies | ai-engineer | **CONVERT TO SKILL** | `exponance-developer` | `financial-intelligence` | Compétence d'un seul module |
| `forecasting-specialist` | Prévisions de trésorerie et de budget | treasury-specialist, ai-engineer | **CONVERT TO SKILL** | `exponance-developer` | `financial-intelligence` | Compétence d'un seul module |
| `financial-copilot-engineer` | Assistant d'analyse avec citations | ai-engineer | **CONVERT TO SKILL** | `exponance-developer` | `financial-intelligence` | Compétence d'un seul module ; LLM non décidé |
| `test-engineer` | Stratégie et écriture des tests | code-reviewer | **MERGE** | `exponance-qa-engineer` | `financial-testing` | Devient l'agent qualité du produit |
| `security-auditor` | Audit de sécurité en lecture seule | security-compliance-advisor | **MERGE** | `security-quality-reviewer` | `security-compliance-review` | Expertise identique dans les deux produits |
| `code-reviewer` | Revue de code en lecture seule | test-engineer, technical-lead | **MERGE** | `exponance-qa-engineer`, `security-quality-reviewer` | `quality-review` | Revue courante au produit, revue indépendante au transversal |
| `performance-engineer` | Mesures et optimisation | devops-engineer | **CONVERT TO SKILL** | `exponance-developer` | `infrastructure-performance` | Compétence ponctuelle |

#### Audexa (41) — `audexa/.claude/agents/`

| Ancien agent | Mission et périmètre | Chevauchement | Décision | Agent cible | Skill | Justification |
|---|---|---|---|---|---|---|
| `project-orchestrator` | Découpage, attribution, suivi des tâches | Rôle naturel de la session principale | **REMOVE** | session principale | `session-closeout` | Intermédiaire artificiel ; règles conservées dans AGENTIC_WORKFLOW |
| `technical-lead` | Décisions techniques, intégration, garanties | Architectes, code-reviewer | **REMOVE** | `audexa-architect-developer` | `architecture-design` | Hiérarchie artificielle ; garanties contrôlées par la QA |
| `audit-market-researcher` | Marché des cabinets et directions financières | competitor-analyst | **MERGE** | `audexa-product-analyst` | `research-sourcing` | Même méthode, même destinataire |
| `audit-methodology-researcher` | Normes ISA, méthode, documentation | financial-audit-specialist | **MERGE** | `financial-audit-specialist` | `research-sourcing`, `audit-planning` | Celui qui cherche la norme doit savoir l'appliquer |
| `competitor-analyst` | Fiches concurrents | audit-market-researcher | **MERGE** | `audexa-product-analyst` | `research-sourcing` | Même méthode, même destinataire |
| `accounting-standards-researcher` | SYSCOHADA, OHADA, ONECCA | syscohada-audit-specialist | **MERGE** | `financial-audit-specialist` | `research-sourcing` | Réglementation au spécialiste métier |
| `open-source-researcher` | Analyse de dépôts et licences | Guide d'analyse commun | **MERGE** | `technical-research-analyst` | `repository-analysis` | Besoin identique dans les deux produits |
| `software-architect` | Architecture globale, modules, ADR | Quatre architectes spécialisés | **MERGE** | `audexa-architect-developer` | `architecture-design` | Une seule vision d'ensemble du produit |
| `data-architecture-specialist` | Modèle normalisé, lignée, immuabilité | software-architect | **MERGE** | `audexa-architect-developer` | `architecture-design`, `database-migration` | Cœur de l'architecture d'Audexa |
| `document-architecture-specialist` | Architecture de la chaîne documentaire | Agents documentaires | **MERGE** | `document-data-intelligence-specialist` | `document-processing` | Conception et évaluation au même endroit |
| `ai-architecture-specialist` | Versionnement, évaluation, explicabilité des modèles | explainable-ai-specialist, ai-engineer | **MERGE** | `audexa-architect-developer` | `architecture-design`, `anomaly-detection` | Points de contrôle IA de la skill |
| `security-architect` | Menaces, isolation, chiffrement | security-auditor | **MERGE** | `audexa-architect-developer`, `security-quality-reviewer` | `architecture-design`, `security-compliance-review` | Conception au produit, revue au transversal |
| `financial-audit-specialist` | Démarche d'audit et catalogue de tests | Sept spécialistes d'audit | **KEEP** | `financial-audit-specialist` | `audit-planning` | Élargi : référence métier unique |
| `accounting-audit-specialist` | Audit des cycles comptables | general-ledger-analyst | **MERGE** | `financial-audit-specialist` | `general-ledger-analysis` | Même référence métier |
| `syscohada-audit-specialist` | Contrôles propres au SYSCOHADA | accounting-standards-researcher | **MERGE** | `financial-audit-specialist` | `financial-data-analysis`, `audit-planning` | Valide le plan de comptes normalisé |
| `general-ledger-analyst` | Tests sur grand livre et balance | accounting-audit-specialist | **CONVERT TO SKILL** | `financial-audit-specialist` | `general-ledger-analysis` | Méthode déjà portée par la skill |
| `bank-reconciliation-specialist` | Règles d'appariement, suspens | general-ledger-analyst | **CONVERT TO SKILL** | `financial-audit-specialist` | `bank-reconciliation` | Méthode déjà portée par la skill |
| `internal-control-specialist` | Matrice risques et contrôles | financial-audit-specialist | **MERGE** | `financial-audit-specialist` | `audit-planning` | Étape de la planification |
| `audit-evidence-specialist` | Preuves, dossiers, verrouillage | document-validation-specialist | **CONVERT TO SKILL** | `financial-audit-specialist`, `audexa-qa-auditability-reviewer` | `audit-evidence-management` | Exigences au métier, contrôle à la QA |
| `audit-reporting-specialist` | Structure et formulation des rapports | audit-copilot-engineer | **CONVERT TO SKILL** | `financial-audit-specialist`, `audexa-product-analyst` | `audit-reporting` | Méthode réutilisable, nouvelle skill |
| `ocr-engineer` | OCR, qualité de lecture | Trois agents documentaires | **MERGE** | `document-data-intelligence-specialist` | `document-processing` | Étape d'une même chaîne |
| `document-processing-engineer` | Classification et chaîne de traitement | ocr-engineer | **MERGE** | `document-data-intelligence-specialist` | `document-processing` | Étape d'une même chaîne |
| `invoice-extraction-specialist` | Champs de factures, contrôles arithmétiques | document-processing-engineer | **MERGE** | `document-data-intelligence-specialist` | `document-processing` | Contrôles conservés dans la skill |
| `document-validation-specialist` | Authenticité, cohérence, file humaine | audit-evidence-specialist | **MERGE** | `document-data-intelligence-specialist`, `financial-audit-specialist` | `document-processing`, `audit-evidence-management` | Une altération reste un point à examiner |
| `financial-data-engineer` | Imports, mapping, normalisation | data-engineer | **MERGE** | `document-data-intelligence-specialist` | `financial-data-analysis` | Même chaîne de données |
| `anomaly-detection-specialist` | Détecteurs et évaluation | ai-engineer, fraud-risk-analyst | **CONVERT TO SKILL** | `audexa-architect-developer` | `anomaly-detection` | Méthode déjà portée par la skill |
| `fraud-risk-analyst` | Schémas de risque de fraude | financial-audit-specialist | **MERGE** | `financial-audit-specialist` | `anomaly-detection` | Jugement métier, jamais d'accusation |
| `graph-analysis-engineer` | Graphes de relations | anomaly-detection-specialist | **CONVERT TO SKILL** | `audexa-architect-developer` | `anomaly-detection` | Technique d'un détecteur |
| `explainable-ai-specialist` | Explication des signaux | ai-architecture-specialist | **CONVERT TO SKILL** | `audexa-architect-developer`, `audexa-qa-auditability-reviewer` | `anomaly-detection`, `audit-testing` | Garantie produite par l'un, vérifiée par l'autre |
| `audit-copilot-engineer` | Assistant avec citations | audit-reporting-specialist | **CONVERT TO SKILL** | `audexa-architect-developer` | `audit-reporting` | Compétence d'un seul module ; LLM non décidé |
| `backend-developer` | Services, missions, preuves | Cinq autres développeurs | **MERGE** | `audexa-architect-developer` | `feature-development` | Un lot à la fois, une seule méthode |
| `frontend-developer` | Écrans de mission et de revue | backend-developer | **MERGE** | `audexa-architect-developer` | `feature-development` | Section « Front-end » de la skill |
| `database-engineer` | Migrations, index, immuabilité | data-architecture-specialist | **MERGE** | `audexa-architect-developer` | `database-migration` | Procédure conservée dans la skill |
| `ai-engineer` | Mise en œuvre des modèles | anomaly-detection-specialist | **MERGE** | `audexa-architect-developer` | `anomaly-detection` | Doublon |
| `data-engineer` | Pipelines et volumes | financial-data-engineer | **MERGE** | `document-data-intelligence-specialist`, `audexa-architect-developer` | `financial-data-analysis`, `infrastructure-performance` | Doublon partiel |
| `devops-engineer` | CI, conteneurs, reproductibilité | performance-engineer | **CONVERT TO SKILL** | `audexa-architect-developer` | `infrastructure-performance` | Compétence ponctuelle, sans code aujourd'hui |
| `test-engineer` | Tests, lignée, reproductibilité | financial-validation-auditor | **MERGE** | `audexa-qa-auditability-reviewer` | `audit-testing` | Devient l'agent qualité du produit |
| `financial-validation-auditor` | Recalcul indépendant | test-engineer | **MERGE** | `audexa-qa-auditability-reviewer` | `audit-testing` | Indépendance conservée : séparé du développeur |
| `security-auditor` | Audit de sécurité en lecture seule | security-architect | **MERGE** | `security-quality-reviewer` | `security-compliance-review` | Expertise identique dans les deux produits |
| `code-reviewer` | Revue de code en lecture seule | test-engineer, technical-lead | **MERGE** | `audexa-qa-auditability-reviewer`, `security-quality-reviewer` | `quality-review` | Revue courante au produit, revue indépendante au transversal |
| `performance-engineer` | Mesures sur gros volumes | devops-engineer | **CONVERT TO SKILL** | `audexa-architect-developer` | `infrastructure-performance` | Compétence ponctuelle |

### Les 13 agents

| Environnement | Agents |
|---|---|
| Racine | `financial-ecosystem-architect`, `technical-research-analyst`, `security-quality-reviewer` (lecture seule : ni `Edit` ni `Write`) |
| Exponance | `exponance-product-analyst`, `financial-management-specialist`, `exponance-architect`, `exponance-developer`, `exponance-qa-engineer` |
| Audexa | `audexa-product-analyst`, `financial-audit-specialist`, `document-data-intelligence-specialist`, `audexa-architect-developer`, `audexa-qa-auditability-reviewer` |

## C. Skills

| Sort | Skills |
|---|---|
| Communes conservées, adaptées | `session-closeout`, `repository-analysis`, `research-sourcing` (absorbe `financial-research` et `audit-research`) |
| Communes, venues d'un produit | `database-migration`, `quality-review`, `security-compliance-review` et `release-management` (deux copies fusionnées chacune) |
| Communes, fusion | `feature-development` (absorbe `financial-feature-development` et `api-development`) |
| Communes nouvelles, issues d'anciens agents | `architecture-design`, `infrastructure-performance`, `workspace-maintenance` |
| Exponance | `accounting-analysis`, `financial-testing` ; nouvelles : `financial-module-specification`, `financial-intelligence` |
| Audexa | `audit-planning`, `financial-data-analysis`, `general-ledger-analysis`, `bank-reconciliation`, `anomaly-detection`, `audit-evidence-management`, `document-processing` (absorbe `invoice-extraction`), `audit-testing` (absorbe `financial-validation`) ; nouvelle : `audit-reporting` |

Aucun nom en double entre les environnements.

## D. Hooks

- Configuration et scripts : absents des trois environnements (déjà retirés avant cette mission ; constaté et vérifié).
- Références : supprimées des ADR-0001 et 0002, de la feuille de route et du document sur les capacités de Claude Code. Restent des mentions du type « aucun hook », le contrôle de leur absence et une note de session historique.
- Conservé : `.project/ARCHIVE/2026-12-12_hooks-retires/` (3 README). Cet archivage n'est pas de moi ; il est inactif et je ne l'ai pas supprimé.

## E. Permissions

| Catégorie | Contenu |
|---|---|
| Autorisées | `git status`, `git diff`, `git log`. La lecture dans le dossier de travail est déjà libre par défaut |
| Avec confirmation | commit, push, reset, rebase, merge, checkout, restore, suppression de branche (`-d`, `-D`), `npm install`, `pip install`, suppression de fichier, modification d'un `settings.json` |
| Refusées | lecture et écriture de `.env`, `.env.local`, `.env.production`, `secrets/`, `*.pem`, `*.key` ; modification des dépôts clonés ; clone, `git clean`, reset dur, réécriture d'historique, push forcé ; suppressions récursives |

Tout ce qui n'est pas listé (déploiement, service externe) suit le mode de permission choisi pour la session : le mode par défaut demande confirmation, le mode auto confie l'examen à un contrôle automatique. `disableBypassPermissionsMode` est activé. Les réglages utilisateur et ceux du vault n'ont pas été touchés.

**Limites** : les règles comparent des formes de commandes ; une commande écrite autrement ou un script peut leur échapper. Le refus de lecture des secrets n'est pas documenté pour les lectures PowerShell. Aucun secret ne doit donc se trouver dans ce dossier.

## F. Purge de l'ancien projet `audit_fin_comp`

- **Avant** : 47 lignes dans 15 fichiers (nom du projet, « programme antérieur », « analyse antérieure », document dédié).
- **Supprimé** : `.project/RESEARCH/PRIOR_PROGRAM_AUDIT_FIN_COMP.md`.
- **Réécrits** : HANDOFF, PROJECTS, ROADMAP, ADR-0003, index des recherches, note de session du 2026-12-06, les deux CONTEXT, les deux STATE, les deux REPOSITORY_INDEX, la skill `repository-analysis`, l'ancien rapport de structure.
- **Orientations neutralisées** : Django + HTMX, Procrastinate et DuckDB redeviennent de simples options comparées ; l'absence de LLM, les paiements sans exécution, l'ordre entre les produits, le segment de départ d'Audexa et le pays d'hébergement sont à étudier ou à décider.
- **Après** : 0 ligne, archives comprises. Seul ce rapport cite le nom, pour rendre compte de la purge.
- **Hors périmètre, non touché** : historique Git du vault, instantané de sécurité, mémoire de Claude (elle contient une fiche sur l'ancien projet), sessions passées.

La règle « aucun paiement réglementé sans analyse » reste : elle vient de la mission de création, pas de l'ancien projet.

## G. Validation

Niveaux distingués : fichier créé → syntaxe valide → découvert → invoqué → mission correctement exécutée.

| Objet | Contrôle | Statut | Preuve |
|---|---|---|---|
| Agents | Fichier et syntaxe | VALIDÉ | `check-structure.ps1` : 0 erreur ; un 14ᵉ agent factice est bien refusé |
| Agents | Découverte | VALIDÉ | `check-discovery.ps1` (CLI 2.1.345) : 3/3, 8/8, 8/8 ; aucun ancien agent ni agent de l'autre produit |
| Agents | Invocation | PARTIELLEMENT VALIDÉ | Les 3 transversaux ont terminé une mission réelle. `security-quality-reviewer` et `technical-research-analyst` (2026-12-19) avec leur définition actuelle ; `financial-ecosystem-architect` avec l'ancienne définition, chargée avant la réécriture |
| Agents | Invocation des 10 agents de produit | NON TESTÉ | Exige une session ouverte dans le dossier du produit |
| Skills | Découverte | VALIDÉ | 11/11, 15/15, 20/20 |
| Skills | Invocation | PARTIELLEMENT VALIDÉ | 4 sur 24 chargées : `workspace-maintenance`, `audit-reporting`, et `security-compliance-review`, `research-sourcing` par leurs agents |
| Skills | Utilisation dans une mission | PARTIELLEMENT VALIDÉ | Deux skills communes suivies par leurs agents ; aucune skill métier utilisée |
| Hooks | Absence | VALIDÉ | Aucune clé `hooks`, aucun script ; rien non plus dans les réglages du vault et de l'utilisateur |
| Permissions | Syntaxe | VALIDÉ | JSON valide ×3 ; aucune autorisation générale |
| Permissions | Refus | PARTIELLEMENT VALIDÉ | Refus constatés : lecture d'un `.env`, `git clean` (simulation), suppression récursive. Les autres refus n'ont pas été essayés |
| Permissions | Confirmation | NON TESTÉ | Pas de fenêtre de confirmation observable dans cette session |
| Ancien projet | Recherche globale | VALIDÉ | 0 trace hors de ce rapport |
| Agent Teams | Désactivation | VALIDÉ | Variable absente des réglages et de l'environnement utilisateur |
| Produits | Indépendance | VALIDÉ | Aucune référence croisée dans le code ; l'init de chaque produit ne liste que ses agents et les transversaux |
| `claude doctor` | Exécution | VALIDÉ | Terminé ; 2 avertissements sur l'installation (section I) |
| `/status` | Exécution | BLOQUÉ | « isn't available in this environment » hors mode interactif |
| Git | Aucun effet | VALIDÉ | `HEAD` inchangé (`5c8c3b8c`), index vide, 355 entrées avant et après |

### Contrôle croisé par `financial-ecosystem-architect`

L'agent a relu les instructions, les 13 agents, les équipes et l'architecture, en lecture seule. Verdict : cohérent sur le fond, 3 points importants et 7 mineurs. Tous ont été corrigés :

- **Trou de responsabilité** : personne ne portait la conformité des données d'Audexa (CDP, conservation, hébergement). Ajoutée à `financial-audit-specialist`, avec une tâche de recherche T-009.
- Skill `audit-evidence-management` raccordée à `audexa-architect-developer`.
- Rapport et note de session, cités mais pas encore écrits : créés.
- Limite précisée entre les deux agents pour l'évaluation des outils d'OCR ; sens de « Collaboration » et caractère obligatoire de la revue de sécurité clarifiés ; formulations de technologies rendues conditionnelles ; mention de l'autre produit retirée des règles de migration ; portée du contrôle d'indépendance décrite exactement ; extraction de documents ajoutée à Financial Intelligence.

### Missions de validation du 2026-12-19

**`technical-research-analyst`** — licences lues à la source, puis relues par la session : Akaunting est sous BSL 1.1, Invoice Ninja sous Elastic License 2.0. Toutes deux limitent un SaaS commercial : étude fonctionnelle seulement. Index d'Exponance mis à jour.

**`security-quality-reviewer`** — revue des permissions. Verdict : acceptable avec réserves, aucun point bloquant, aucun fichier de secret trouvé. Documents inexacts corrigés. Les changements de réglages sont en section I, point 7 : ils attendent une décision d'Exhorte.

## H. Fichiers modifiés

228 fichiers avant, 165 après. Liste exacte : comparer avec l'instantané `C:\ebrain_os\_backups\EXPONENTVALUE_FINANCIAL\2026-12-13_avant-P0_2\` (copie complète, empreintes SHA-256).

| Zone | Changement |
|---|---|
| Agents | 75 supprimés, 10 créés, 3 réécrits |
| Skills | 12 supprimées, 11 créées, 13 réécrites |
| `.claude/settings.json` ×3 | Réécrits |
| Règles | 9 corrigées sur 19 (références, chemins), aucune supprimée |
| Scripts | 4 adaptés, `check-discovery.ps1` créé |
| Racine | `CLAUDE.md`, `AGENTS.md`, `README.md`, `HANDOFF.md`, `.gitignore` |
| `.project/` | `STATE.md`, ce rapport et la note de session créés ; ADR-0002 et 0003 réécrits ; ancien rapport de structure archivé dans `ARCHIVE/` |
| `shared/` | `AGENTIC_WORKFLOW.md` réécrit ; autres standards corrigés |
| Produits | `CLAUDE.md`, `AGENTS.md`, `TEAMS.md`, STATE, TASKS, RISKS, CONTEXT, SYSTEM, index et README |

## I. Problèmes restants

1. **Invocation des 10 agents de produit non prouvée.** Test : ouvrir une nouvelle session dans `exponance/`, puis dans `audexa/`, et demander un avis court à un agent.
2. **CLI non connectée** : `claude auth login` nécessaire pour tester en terminal. `claude doctor` signale aussi une commande `claude` cassée dans `~\.local\bin` ; il propose `claude install`. Non corrigé : hors périmètre.
3. **Accès à `shared/` depuis un produit** : ce dossier est hors du dossier de lancement, une confirmation de lecture peut apparaître. Je n'ai pas élargi l'accès, car l'option documentée ouvre aussi l'écriture.
4. **Chargement des règles de la racine dans une session de produit** : non documenté. Les règles importantes sont donc aussi dans `AGENTS.md`.
5. **Aucun contrôle automatique du contenu écrit**, conséquence du retrait des hooks.
6. Tout l'environnement est **non suivi par Git**. Seul l'instantané le protège, et il date d'avant la réorganisation.
7. **Permissions à resserrer** (revue du 2026-12-19, non appliqué) :
   - refuser aussi `.env.development`, `.env.staging` et `.env.test` ;
   - ignorer `*.pem` et `*.key` dans `.gitignore` (vérifié : git ne les ignore pas) ;
   - retirer `git diff` et `git log` des commandes autorisées d'office : leurs options peuvent écrire un fichier (`--output`) ou en afficher un hors du dépôt (`--no-index`) ;
   - compléter les confirmations : `git switch`, `git stash drop`, `npm ci`, `npx`, `pnpm`, `uv` ;
   - faire contrôler par `check-structure.ps1` la présence des refus et l'accord entre les trois fichiers.
8. **Mode auto** : il reste utilisable dans ce workspace. À accepter ou à désactiver.
9. **Connecteurs du compte** (Vercel, Supabase, AWS, Gmail, Drive…) : disponibles dans les sessions, sans règle propre au projet.

## J. Recommandations (non exécutées)

1. Examiner ADR-0001 à 0003, un par un.
2. Faire le test d'invocation du point I.1 avant de lancer P1.
3. Commiter l'environnement (Exhorte seul auteur).
4. Décider d'un dépôt Git par produit avant le premier code.
5. Après quelques missions réelles, revoir les limites de `audexa-architect-developer`, le rôle le plus large.
