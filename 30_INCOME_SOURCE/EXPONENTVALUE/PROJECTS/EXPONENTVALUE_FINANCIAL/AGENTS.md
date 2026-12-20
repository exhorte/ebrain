# AGENTS.md — workspace EXPONENTVALUE_FINANCIAL

Instructions pour tout agent IA (Claude Code, Codex…) qui travaille dans ce dossier. Elles complètent celles du vault (`C:\ebrain_os\ebrain\AGENTS.md`).

## 1. Ce que contient ce workspace

Deux produits **indépendants** d'ExponentValue et un environnement commun minimal. Ce dossier n'est pas un troisième produit.

| Dossier | Contenu |
|---|---|
| `exponance/` | EXPONANCE — Financial Management Platform |
| `audexa/` | AUDEXA — AI Financial Audit Platform |
| `shared/` | Seulement ce qui est réellement commun : standards, principes d'architecture, glossaire, textes officiels communs. Aucun code partagé à ce jour. |
| `.project/` | Pilotage de l'écosystème : vision, décisions transverses, recherches transverses, sessions du workspace |
| `scripts/` | Contrôles de structure et préparation de session (PowerShell) |
| `.claude/` | Agents transversaux, skills et règles communes, permissions |

## 2. Ordre de lecture

1. `HANDOFF.md`, puis `.project/STATE.md` — où en est le workspace, que faire ensuite.
2. `.project/PROJECTS.md` — état des deux produits.
3. Selon la tâche : `<produit>/.project/STATE.md`, puis seulement les documents pertinents.

Ne lis pas tout le workspace. Ne lis jamais les documents d'un produit pour une tâche qui concerne l'autre.

## 3. Phase actuelle

**Environnement en place et stabilisé (P0.2), recherche (P1) non commencée.** Aucune fonctionnalité n'est développée. Aucune stack n'est choisie : les choix techniques sont des hypothèses (`.project/RESEARCH/TECH_STACK_STUDY.md`, `.project/DECISIONS/`).

## 4. Règles non négociables

1. **Indépendance des produits** : aucune dépendance de code, de base de données ou de déploiement entre Exponance et Audexa sans ADR accepté par Exhorte. Un composant commun ne naît que d'un besoin constaté dans les deux produits, comme paquet versionné dans `shared/packages/`.
2. **Ne rien inventer** : ni fait, ni règle comptable ou fiscale, ni résultat de recherche, ni avancement. Toute affirmation réglementaire cite un texte officiel. Ce qui n'est pas vérifié est marqué `à vérifier`.
3. **STATE.md décrit l'état réel**, pas une intention. Une tâche n'est « terminée » que si son critère de validation est satisfait et vérifié.
4. **Pas de code externe** intégré sans analyse technique et juridique (licence) validée par Exhorte. Les dépôts externes sont clonés **manuellement** par Exhorte dans `resources/repositories/`, jamais par un agent.
5. **Opérations de paiement réglementées** (Exponance) : rien n'est développé sans analyse préalable des autorisations (BCEAO, UEMOA).
6. **Anomalie ≠ fraude** (Audexa) : une anomalie détectée est un signal à examiner, jamais une preuve. Toute conclusion sensible exige une validation humaine.
7. **Décisions** : une décision structurante devient un ADR `proposed` ; seul Exhorte le passe à `accepted`.
8. **Secrets** : aucun secret, jeton ou donnée personnelle réelle dans les fichiers. Les données de test sont synthétiques.
9. **Commits** : Exhorte est le seul auteur ; aucune ligne `Co-Authored-By` ni attribution. Un agent ne pousse jamais (`git push`) sans demande explicite.
10. **Ne jamais supprimer** un document de pilotage : le marquer obsolète ou l'archiver.

## 5. Conventions

- Langue : français pour la documentation ; anglais pour le code, les identifiants et les noms d'agents.
- Métadonnées des documents générés : `origin: ai`, `agent: <nom>`, `verified: false`.
- ADR : `ADR-NNNN-titre-court.md`, statuts `proposed`, `accepted`, `superseded`, `rejected`.
- Sessions : `YYYY-MM-DD_<agent>_<sujet>.md` dans le dossier `sessions/` concerné.
- Fichiers d'ancrage en MAJUSCULES.

## 6. Agents, skills, délégation

- **13 agents au total, pas un de plus sans accord d'Exhorte** : 3 transversaux (`.claude/agents/`), 5 par produit (`<produit>/.claude/agents/`).
- Les compétences réutilisables sont des **skills** : communes dans `.claude/skills/`, métier dans `<produit>/.claude/skills/`.
- Tâche simple : la session la fait elle-même. Mission isolée : un subagent. Agent Teams : **désactivées par défaut**, seulement sur accord d'Exhorte pour une mission complexe.
- Aucun hook. La protection vient des permissions et de la relecture.
- Protocole : `shared/standards/AGENTIC_WORKFLOW.md`. Capacités vérifiées de Claude Code : `.project/RESEARCH/CLAUDE_CODE_CAPABILITIES.md`.

## 7. Fin de session

Mettre à jour `HANDOFF.md` et `.project/STATE.md` (workspace) ou `STATE.md` (produit), `TASKS.md` si des tâches ont bougé, et créer une note dans le dossier `sessions/` concerné. Procédure : skill `session-closeout`.
