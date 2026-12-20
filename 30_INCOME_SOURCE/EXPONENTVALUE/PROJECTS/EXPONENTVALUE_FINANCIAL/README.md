# EXPONENTVALUE_FINANCIAL

Environnement de développement assisté par agents IA pour deux produits indépendants d'ExponentValue :

- **EXPONANCE by ExponentValue** — Financial Management Platform (`exponance/`)
- **AUDEXA by ExponentValue** — AI Financial Audit Platform (`audexa/`)

Marché initial étudié : Sénégal, UEMOA, espace OHADA.

> **Phase actuelle : environnement prêt, aucun développement fonctionnel.** Aucune stack n'est arrêtée.

## Arborescence

```
EXPONENTVALUE_FINANCIAL/
├── .claude/          agents, skills, règles communs + settings.json (permissions)
├── .codex/           notes pour Codex (Codex lit AGENTS.md)
├── .project/         vision, écosystème, architecture, roadmap, décisions, recherches, sessions
├── shared/           standards, principes d'architecture, glossaire, textes officiels communs, paquets (vide)
├── exponance/        produit autonome (sa configuration Claude, sa mémoire, ses agents)
├── audexa/           produit autonome
├── scripts/          contrôles PowerShell
├── CLAUDE.md  AGENTS.md  HANDOFF.md  README.md
```

## Lancer une session Claude Code

Claude Code charge les agents et skills **du dossier où la session démarre et de ses parents**, et le `settings.json` de ce seul dossier. Choisir le bon dossier choisit donc le bon environnement.

| Environnement | Dossier de lancement | Ce qui est chargé |
|---|---|---|
| Workspace principal | `EXPONENTVALUE_FINANCIAL/` | 3 agents transversaux, 11 skills communes |
| Exponance | `EXPONENTVALUE_FINANCIAL/exponance/` | 5 agents Exponance + 3 transversaux, 4 skills Exponance + 11 communes |
| Audexa | `EXPONENTVALUE_FINANCIAL/audexa/` | 5 agents Audexa + 3 transversaux, 9 skills Audexa + 11 communes |

**Application Claude Desktop (onglet Code)** : nouvelle session → choisir le dossier de lancement du tableau.

**Terminal** : `claude` n'est pas dans le `PATH` de ce poste. Le script suivant trouve l'exécutable embarqué, affiche le contexte de reprise, puis lance la session dans le bon dossier :

```powershell
.\scripts\start-session.ps1 -Target exponance -Launch
```

`-Target` accepte `workspace`, `exponance` ou `audexa`. Sans `-Launch`, le script affiche seulement l'état et l'ordre de lecture.

Premier message conseillé dans une session : « Lis STATE.md et propose la prochaine tâche de TASKS.md. »

## Contrôles

```powershell
.\scripts\check-structure.ps1
.\scripts\check-discovery.ps1
```

Voir `scripts/README.md` pour les autres scripts.

## Documents clés

- `.project/VISION.md`, `.project/ECOSYSTEM.md`, `.project/PROJECTS.md`
- `.project/RESEARCH/CLAUDE_CODE_CAPABILITIES.md` — ce que Claude Code permet réellement
- `shared/standards/AGENTIC_WORKFLOW.md` — délégation, subagents, Agent Teams (désactivées par défaut)
- `.project/STATE.md` — état du workspace
- `.project/P0_2_STABILIZATION_REPORT.md` — stabilisation du 2026-12-13 et validations
