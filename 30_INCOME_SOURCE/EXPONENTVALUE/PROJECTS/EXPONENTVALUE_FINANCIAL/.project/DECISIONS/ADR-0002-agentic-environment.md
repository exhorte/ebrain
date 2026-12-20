# ADR-0002 — Organisation de l'environnement agentique Claude Code

- Statut : proposed
- Date : 2026-12-06, réécrit le 2026-12-13 selon les décisions d'Exhorte (mission P0.2)
- Décideur : Exhorte
- Portée : écosystème

## Contexte

Claude Code découvre agents et skills en remontant depuis le dossier de lancement, ne lit que le `settings.json` de ce dossier et charge les `CLAUDE.md` de tous les parents (`.project/RESEARCH/CLAUDE_CODE_CAPABILITIES.md`). La première organisation (78 agents, hooks Python) était trop lourde : rôles redondants, hiérarchie artificielle, maintenance coûteuse.

## Options

| Option | Avantages | Inconvénients |
|---|---|---|
| Conserver 78 agents | Spécialisation fine | Chevauchements, choix difficile, entretien lourd |
| **13 agents, compétences en skills** | Responsabilités nettes, compétences réutilisables, contexte réduit | Agents plus larges : les skills doivent porter le détail |
| Aucun agent spécialisé | Simplicité maximale | Pas d'isolement de contexte ni de revue indépendante |

## Décision

1. Trois environnements de lancement : workspace, `exponance/`, `audexa/`, chacun avec `CLAUDE.md`, `AGENTS.md` et `settings.json`.
2. **13 agents** : 3 transversaux, 5 pour Exponance, 5 pour Audexa. Aucun ajout sans accord d'Exhorte.
3. Les **skills** portent les compétences : 11 communes, 4 pour Exponance, 9 pour Audexa.
4. **Agent Teams désactivées par défaut**, sans équipe permanente.
5. **Aucun hook.** Permissions simples, par projet, sans mode de contournement.
6. Mémoire de projet dans `.project/`, pas dans la mémoire automatique partagée par le vault.
7. Produits à la racine du workspace. Dépôt git par produit : à décider avant le premier code.

## Conséquences

- Lancer la session dans le dossier du produit pour disposer de ses agents.
- Sans hook, rien ne contrôle automatiquement le contenu écrit : relecture nécessaire, aucun secret dans ce dossier.
- `audexa-architect-developer` cumule conception et réalisation : la vérification revient toujours à un autre agent.

## Validation

`scripts/check-structure.ps1`, `scripts/check-discovery.ps1` et `.project/P0_2_STABILIZATION_REPORT.md`. Passage en `accepted` : Exhorte.
