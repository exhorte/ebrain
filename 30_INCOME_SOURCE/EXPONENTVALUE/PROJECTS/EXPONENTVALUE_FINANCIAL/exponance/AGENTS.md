# AGENTS.md — EXPONANCE

**EXPONANCE by ExponentValue — Financial Management Platform.** Plateforme pour que les TPE, PME et entreprises centralisent, gèrent, contrôlent, automatisent et analysent leurs opérations financières. Marché initial étudié : Sénégal, UEMOA, OHADA.

Les règles du workspace (`../AGENTS.md`) s'appliquent. Ce fichier ajoute ce qui est propre à Exponance.

## 1. Phase réelle

P0 terminée, environnement stabilisé le 2026-12-13 (P0.2). **Aucun code.** Aucune stack choisie. Prochaine phase : P1 recherche. État exact : `.project/STATE.md`.

## 2. Carte du produit

| Chemin | Rôle |
|---|---|
| `.project/` | Mémoire du projet : PROJECT, STATE, CONTEXT, PRODUCT_SPECIFICATION, BACKLOG ; `architecture/` (SYSTEM.md, decisions/), `planning/` (ROADMAP, MILESTONES, TASKS), `research/`, `monitoring/`, `releases/`, `sessions/` |
| `docs/` | Documentation de développement ; `docs/agentic/TEAMS.md` (organisation des agents) |
| `src/` | Code (vide jusqu'à l'ADR de stack) |
| `tests/` | Tests et jeux de données synthétiques |
| `infrastructure/` | Conteneurs, déploiement (vide) |
| `resources/` | `references/` (textes officiels propres à Exponance), `repositories/` (dépôts clonés par Exhorte, lecture seule) |
| `scripts/` | Scripts propres au produit |

## 3. Règles propres à Exponance

1. **Paiements réglementés** : ni exécution de paiement, ni détention de fonds, ni initiation de paiement pour un tiers, ni émission de monnaie électronique, sans analyse des agréments BCEAO/UEMOA validée par Exhorte. Préparer un ordre de paiement ou un fichier de virement à faire exécuter par la banque du client est une option à analyser, pas un acquis.
2. **Comptabilité** : SYSCOHADA révisé par défaut. Aucune règle comptable ou fiscale n'est codée sans référence au texte officiel (article, version) ; en cas de doute, `financial-management-specialist` répond « à vérifier ».
3. **Intégrité financière** : partie double, montants décimaux avec devise, écritures validées non modifiables, piste d'audit (voir `../shared/architecture/FINANCIAL_DATA_PRINCIPLES.md`).
4. **Multi-pays** : pays, devise, langue, référentiel et fiscalité sont des paramètres.
5. **IA** : suggère, n'enregistre jamais seule une écriture ni un paiement ; chaque suggestion est explicable et validée par un utilisateur.
6. **Indépendance** : aucune dépendance vers Audexa.

## 4. Agents

Cinq agents : `exponance-product-analyst` (besoins, spécifications), `financial-management-specialist` (métier, comptabilité, OHADA/UEMOA), `exponance-architect` (architecture), `exponance-developer` (implémentation), `exponance-qa-engineer` (tests, validation).

Transversaux, chargés depuis la racine du workspace : `financial-ecosystem-architect`, `technical-research-analyst`, `security-quality-reviewer`.

Qui utiliser et comment déléguer : `docs/agentic/TEAMS.md`. Protocole commun : `../shared/standards/AGENTIC_WORKFLOW.md`.

## 5. Skills

Propres à Exponance : `accounting-analysis`, `financial-module-specification`, `financial-testing`, `financial-intelligence`.

Skills communes du workspace, chargées aussi ici : `architecture-design`, `database-migration`, `feature-development`, `infrastructure-performance`, `quality-review`, `release-management` (sur demande d'Exhorte), `repository-analysis`, `research-sourcing`, `security-compliance-review`, `session-closeout`, `workspace-maintenance`.

## 6. Fin de session

Mettre à jour `.project/STATE.md` et `.project/planning/TASKS.md`, créer une note dans `.project/sessions/` (skill `session-closeout`).
