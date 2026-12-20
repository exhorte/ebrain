# AGENTS.md — AUDEXA

**AUDEXA by ExponentValue — AI Financial Audit Platform.** Plateforme qui permet aux auditeurs, cabinets comptables, directions financières et entreprises d'analyser leurs données comptables et financières, d'identifier les anomalies, de collecter des preuves et de produire des dossiers de travail et des rapports structurés. Marché initial étudié : Sénégal, UEMOA, OHADA.

Les règles du workspace (`../AGENTS.md`) s'appliquent. Ce fichier ajoute ce qui est propre à Audexa.

## 1. Phase réelle

P0 terminée, environnement stabilisé le 2026-12-13 (P0.2). **Aucun code.** Aucune stack choisie. Prochaine phase : P1 recherche. État exact : `.project/STATE.md`.

## 2. Carte du produit

| Chemin | Rôle |
|---|---|
| `.project/` | Mémoire du projet : PROJECT, STATE, CONTEXT, PRODUCT_SPECIFICATION, BACKLOG ; `architecture/` (SYSTEM.md, decisions/), `planning/` (ROADMAP, MILESTONES, TASKS), `research/`, `monitoring/`, `releases/`, `sessions/` |
| `docs/` | Documentation de développement ; `docs/agentic/TEAMS.md` (organisation des agents) |
| `src/` | Code (vide jusqu'à l'ADR de stack) |
| `tests/` | Tests, jeux de données synthétiques, tests de reproductibilité |
| `infrastructure/` | Conteneurs, déploiement (vide) |
| `resources/` | `references/` (normes et méthodologies), `repositories/` (dépôts clonés par Exhorte, lecture seule) |
| `scripts/` | Scripts propres au produit |

## 3. Garanties non négociables d'Audexa

1. **Traçabilité des données** : toute donnée analysée remonte à son fichier source, sa ligne, son import.
2. **Explicabilité** : toute anomalie, tout score, toute suggestion donne sa règle ou ses facteurs, en langage compréhensible par un auditeur.
3. **Conservation des sources originales** : fichiers importés conservés tels quels, empreinte SHA-256, jamais modifiés.
4. **Reproductibilité** : un test rejoué avec les mêmes données, paramètres et versions donne le même résultat.
5. **Justification des anomalies** : chaque anomalie porte sa justification et son statut d'examen (à examiner, expliquée, confirmée par l'auditeur, écartée).
6. **Validation humaine** des conclusions sensibles (fraude présumée, insuffisance de contrôle, conclusion de rapport).
7. **Anomalie ≠ fraude** : le produit ne qualifie jamais une personne ou une opération de frauduleuse ; il signale un écart à examiner. Vocabulaire imposé : « anomalie », « signal », « point d'attention » ; jamais « fraude avérée ». Trois niveaux distincts : signalement du système, suspicion à examiner, conclusion validée par un professionnel.
8. **Pas d'opinion d'audit légale** à la place d'un professionnel habilité (périmètre exact à vérifier dans les textes OHADA et les normes de l'ONECCA).
9. **Indépendance** : aucune dépendance vers Exponance ; Exponance n'est qu'une source de données parmi d'autres, par fichier.

## 4. Agents

Cinq agents : `audexa-product-analyst` (besoins, workflows d'audit), `financial-audit-specialist` (méthode, comptabilité, OHADA/UEMOA), `document-data-intelligence-specialist` (OCR, extraction, normalisation), `audexa-architect-developer` (architecture et implémentation), `audexa-qa-auditability-reviewer` (tests, traçabilité, explicabilité).

Transversaux, chargés depuis la racine du workspace : `financial-ecosystem-architect`, `technical-research-analyst`, `security-quality-reviewer`.

Qui utiliser et comment déléguer : `docs/agentic/TEAMS.md`. Protocole commun : `../shared/standards/AGENTIC_WORKFLOW.md`.

## 5. Skills

Propres à Audexa : `audit-planning`, `financial-data-analysis`, `document-processing`, `general-ledger-analysis`, `bank-reconciliation`, `anomaly-detection`, `audit-evidence-management`, `audit-reporting`, `audit-testing`.

Skills communes du workspace, chargées aussi ici : `architecture-design`, `database-migration`, `feature-development`, `infrastructure-performance`, `quality-review`, `release-management` (sur demande d'Exhorte), `repository-analysis`, `research-sourcing`, `security-compliance-review`, `session-closeout`, `workspace-maintenance`.

## 6. Fin de session

Mettre à jour `.project/STATE.md` et `.project/planning/TASKS.md`, créer une note dans `.project/sessions/` (skill `session-closeout`).