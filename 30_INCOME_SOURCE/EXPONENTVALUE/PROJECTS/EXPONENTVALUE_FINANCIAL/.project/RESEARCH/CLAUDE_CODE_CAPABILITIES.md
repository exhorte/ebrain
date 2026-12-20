---
type: research
title: Capacités de Claude Code vérifiées pour l'environnement EXPONENTVALUE_FINANCIAL
origin: ai
agent: claude-code
verified: false
created: 2026-12-06
updated: 2026-12-13
---

# Capacités de Claude Code (phase 1)

Version installée : **Claude Code 2.1.345** (2.1.335 à la création), embarquée dans l'application Claude Desktop pour Windows et absente du `PATH` ; `scripts/start-session.ps1` la trouve.
Documentation consultée le 2026-12-06 : pages officielles `sub-agents`, `agent-teams`, `skills`, `memory`, `hooks`, `settings`, `permissions` de https://code.claude.com/docs. Aide de la ligne de commande (`claude --help`) consultée sur ce poste.

Ce document ne contient que des faits lus dans ces sources. Les points non documentés sont signalés comme tels.

## 1. Synthèse des fonctionnalités

| Fonctionnalité | Disponible | Format retenu ici | Source |
|---|---|---|---|
| Subagents | Oui | `.claude/agents/<nom>.md`, frontmatter YAML (`name`, `description` obligatoires ; `tools`, `disallowedTools`, `model`, `color`, `skills`, `memory`, `maxTurns`, `effort`, `isolation`… optionnels) | `/en/sub-agents` |
| Agent Teams | Oui, **expérimental**, désactivé par défaut | Activation par `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` ; équipes décrites en langage naturel, **aucun fichier de configuration d'équipe** | `/en/agent-teams` |
| Skills | Oui | `.claude/skills/<nom>/SKILL.md`, frontmatter (`name`, `description`, `allowed-tools`, `disable-model-invocation`, `paths`, `context: fork`, `agent`…) | `/en/skills` |
| Rules | Oui | `.claude/rules/*.md`, découverte récursive ; seul champ lu : `paths` (globs) | `/en/memory` |
| Hooks | Oui | **Aucun hook dans ce workspace** (décision d'Exhorte) | `/en/hooks` |
| MCP | Oui | Non configuré dans le projet : aucun besoin établi. Les connecteurs du compte d'Exhorte restent disponibles dans les sessions | — |
| Settings / permissions | Oui | `.claude/settings.json` (partagé) ; `.claude/settings.local.json` (personnel, ignoré par git) | `/en/settings`, `/en/permissions` |
| Mémoire | CLAUDE.md hiérarchique + mémoire automatique | `CLAUDE.md` court qui importe `@AGENTS.md` | `/en/memory` |

## 2. Règles de découverte qui déterminent la structure

1. **CLAUDE.md** : le fichier du dossier de lancement et ceux de **tous les dossiers parents** sont chargés au démarrage (racine en premier). Les CLAUDE.md des sous-dossiers sont chargés à la demande, quand Claude lit un fichier de ce sous-dossier.
   - Conséquence : une session lancée dans `exponance/` charge le `CLAUDE.md` du vault, celui du workspace, puis celui d'Exponance. Le `CLAUDE.md` du workspace doit donc rester neutre vis-à-vis des produits.
   - Une session lancée dans `exponance/` ne charge jamais le `CLAUDE.md` d'Audexa (dossier frère) : la séparation des contextes est assurée.
2. **AGENTS.md** : lu nativement par Claude Code (2.1.277+) seulement s'il n'y a pas de CLAUDE.md. La méthode documentée pour combiner les deux est un `CLAUDE.md` qui contient `@AGENTS.md`. C'est ce qui est fait dans les trois environnements. Codex lit `AGENTS.md` directement.
3. **Subagents** : Claude cherche les `.claude/agents/` en **remontant** du dossier de lancement jusqu'à la racine du dépôt git. À nom égal, l'agent le plus proche du dossier de lancement gagne.
   - Session lancée dans `audexa/` : agents d'Audexa **et** les 3 agents transversaux du workspace. Il n'est donc pas nécessaire de copier les agents communs dans les produits.
   - Session lancée à la racine du workspace : seulement les 3 agents transversaux. Les agents des produits ne sont **pas** chargés (découverte vers le haut uniquement ; pas de chargement à la demande documenté pour les agents). Pour travailler sur un produit, lancer la session dans le dossier du produit, ou utiliser `--add-dir <produit>`.
   - Découverte **constatée** le 2026-12-13 : l'événement d'initialisation de la CLI liste les agents et skills du dossier de lancement et de ses parents. Les 13 noms d'agents sont uniques dans le workspace.
4. **Skills** : chargées du dossier de lancement et de chaque parent ; les `.claude/skills/` des sous-dossiers sont chargées la première fois que Claude lit un fichier de ce sous-dossier.
5. **Rules** : `.claude/rules/` est lu récursivement ; une règle sans `paths` est chargée au démarrage ; une règle avec `paths` n'est chargée que lorsque Claude manipule un fichier correspondant. Les motifs sont relatifs au dossier qui contient le `.claude/`.
6. **settings.json** : seul le `.claude/settings.json` du **dossier de lancement** est lu (les parents ne sont pas documentés comme chargés). chaque environnement a donc son propre `settings.json` complet (permissions uniquement ; aucun hook personnalisé depuis le 2026-12-12).
7. **Mémoire automatique** : stockée par dépôt git dans `~/.claude/projects/<projet>/memory/`. Le dépôt git est ici le vault entier : la mémoire automatique est **partagée** entre les trois environnements et avec les autres projets du vault. La mémoire de projet fiable reste donc dans les fichiers `.project/` (STATE, TASKS, sessions), pas dans la mémoire automatique.

## 3. Subagents et Agent Teams : différences

| Critère | Subagents | Agent Teams |
|---|---|---|
| Statut | Stable | Expérimental, désactivé par défaut |
| Contexte | Propre à chaque subagent ; il ne rend compte qu'à l'appelant | Chaque coéquipier est une instance Claude complète, avec son contexte |
| Communication | Résultat renvoyé à l'appelant | Liste de tâches partagée, messages directs entre coéquipiers |
| Coût | Plus faible | Nettement plus élevé (une instance par coéquipier) |
| Imbrication | Un subagent peut en lancer un autre (profondeur 3 par défaut) | Pas d'équipe imbriquée ; une équipe par session ; chef d'équipe fixe |
| Définition | Fichiers `.claude/agents/*.md` | Langage naturel ; un coéquipier peut reprendre une définition de `.claude/agents/` (outils, modèle, corps) mais **pas** ses `skills` |
| Reprise | — | Pas de reprise de session pour les coéquipiers en processus |
| Affichage | — | En processus (tout terminal) ; volets séparés seulement avec tmux ou iTerm2, donc **pas sous Windows natif** |
| Risque | Faible | Conflits si deux coéquipiers modifient le même fichier ; permissions héritées du chef |

**Point d'attention documenté** : quand les Agent Teams sont activées, un subagent que Claude nomme est lancé comme **coéquipier**. Activer les équipes change donc aussi le comportement des subagents. C'est pourquoi l'activation n'est **pas** inscrite dans les `settings.json` : elle se fait par session, quand un travail le justifie (voir `shared/standards/AGENTIC_WORKFLOW.md`).

## 4. Hooks

Aucun hook n'est configuré. La protection repose sur les permissions, les règles et la relecture humaine.

## 5. Permissions

- Ordre d'évaluation : `deny`, puis `ask`, puis `allow` ; la première règle qui correspond décide.
- Syntaxe utilisée : `Bash(git push *)`, `PowerShell(Remove-Item *)`, `Read(./**/.env)`, `Edit(./resources/repositories/*/**)`. La forme `Bash(cmd:*)` n'apparaît pas dans la documentation actuelle et n'est pas utilisée.
- `defaultMode` n'est pas défini : le mode par défaut est conservé. `disableBypassPermissionsMode: "disable"` est défini dans les trois environnements ; la documentation indique qu'il est honoré depuis n'importe quelle portée.
- Aucune approbation générale n'est accordée. Seuls `git status`, `git diff` et `git log` sont autorisés sans demande. Attention : `git diff` et `git log` acceptent `--output`, qui écrit un fichier.

- Chemins : `./x` part du dossier courant, `/x` du dossier du fichier de réglages, `//x` de la racine du disque. La remontée vers un dossier parent (deux points) n'est pas documentée pour `Read` et `Edit`.
- PowerShell : alias ramenés à la commande réelle, casse ignorée, chaque commande d'une ligne composée est contrôlée séparément.
- **Limite** : un `deny` sur `Read` couvre l'outil de lecture et, dans Bash, les commandes de fichiers reconnues (`cat`, `head`, `sed`…). La couverture des lectures PowerShell (`Get-Content`) ou faites par un script n'est pas documentée. Les secrets ne doivent donc jamais se trouver dans ce dossier.

## 6. Non documenté ou non vérifié

- Version minimale requise pour les Agent Teams : non indiquée.
- Chargement des `.claude/rules/` des dossiers parents quand on lance la session dans un produit : non décrit précisément. Les règles de chaque produit sont donc autonomes.
- Contraintes de format du champ `name` des skills (minuscules, longueur) : non documentées ; les noms suivent la convention minuscules et tirets.
- Mécanique exacte de l'autocompaction : page `context-window` non consultée. Option `--autocompact` présente dans l'aide.
- Skills intégrées portant le même nom qu'une skill de projet (`code-review`, `security-review`) : priorité non vérifiée. Les skills de projet ont donc des noms distincts (`quality-review`, `security-compliance-review`).

## 7. Adaptations retenues

| Contrainte | Adaptation |
|---|---|
| Agent Teams expérimentales, coûteuses, sans volets sous Windows | Désactivées par défaut ; activation par session ; équipes documentées dans `<produit>/docs/agentic/TEAMS.md` |
| Pas de fichier de configuration d'équipe | Composition, chef et protocole décrits en Markdown ; le chef d'équipe les lit avant de créer l'équipe |
| `settings.json` lu seulement dans le dossier de lancement | Un `settings.json` complet par environnement |
| Agents découverts vers le haut | Agents communs à la racine seulement ; agents produits dans chaque produit |
| Git Bash défaillant sur ce poste | Commandes lancées avec PowerShell |
| Mémoire automatique partagée par tout le vault | Mémoire de projet dans `.project/` ; sauvegarde de contexte par la skill `session-closeout` |
