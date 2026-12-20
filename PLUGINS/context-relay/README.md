# context-relay

Relais de contexte automatique pour Claude Code. Quand le contexte d'une session atteint un seuil (750 000 tokens par défaut), le plugin :

1. fait mettre à jour la **mémoire** et les **fichiers de suivi** du projet par Claude ;
2. fait écrire un **point de reprise** (`.claude/handoff/HANDOFF.md`) ;
3. **commite et pousse** tout l'arbre de travail sur le dépôt GitHub associé, sans jamais forcer ;
4. **vide le contexte** (`/clear`) ;
5. **réinjecte** le point de reprise dans la session vidée, pour que le travail continue là où il s'est arrêté.

> **Sur le seuil.** Les fenêtres de contexte de Claude plafonnent à 1 million de tokens : « 750 millions » ne peut donc pas être atteint et le plugin l'interprète comme **750 000 tokens**. Une valeur au-dessus de 1 000 000 est ramenée à 750 000 avec une alerte dans `/context-relay:relay status`. Le compactage automatique natif se déclenche vers 967 000 tokens : le relais passe donc bien avant et laisse 200 000 tokens de marge.

## Comment ça marche

Aucun hook ne peut taper `/clear` à la place de l'utilisateur. Le plugin sépare donc ce qui se fait de façon déterministe (script) de ce qui demande du jugement (Claude).

```
 PostToolUse ─┐   mesure le contexte après chaque outil (lecture de la dernière réponse du transcript)
 Stop ────────┤   idem en fin de tour
              ▼
      contexte ≥ seuil ?  ──non──▶ rien (≈ 80 ms au-dessus de Python seul)
              │oui
              ▼
   Claude reçoit le protocole : mémoire + suivi, HANDOFF.md           ◀── jugement de Claude
              ▼
   relay.py push : git add -A, exclusions, secrets, commit, push      ◀── script, déterministe
              ▼
   vidage : outil clear_session (Claude desktop) ou « tape /clear » (CLI, VS Code)
              ▼
 SessionStart (clear|startup) réinjecte HANDOFF.md + état Git       ◀── script
```

Garde-fous :

- le fichier de reprise est exigé avant le push (3 relances au plus, puis abandon avec un message) ;
- le push exclut `.env`, clés, `*.log`, `node_modules/`, fichiers de plus de 5 Mo et tout fichier dont une ligne ajoutée ressemble à un secret (clé privée, jeton GitHub, `sk-…`, `AKIA…`, `password = "…"`). Les exclusions sont listées dans le résultat et dans le contexte repris ;
- jamais de `--force`, jamais de `--no-verify` : un commit refusé par un hook git est signalé, pas contourné ;
- un échec de push n'empêche pas le vidage (le point de reprise est sur disque) mais il est reporté dans la reprise ;
- les sous-agents ne déclenchent pas le relais ; un contexte qui retombe (compactage) ou qui regrossit de 100 000 tokens réarme le compteur.

## Installation

Depuis ce dépôt, comme marketplace locale :

```bash
claude plugin marketplace add C:\Dev\claude_skills_plugins
claude plugin install context-relay@exhorte-skills-plugins
```

Depuis GitHub : `claude plugin marketplace add exhorte/claude_skills_plugins`, puis la même commande `install`.

Prérequis : Python 3.9 ou plus, appelable par `python` (sous macOS et Linux, remplacer `python` par `python3` dans `hooks/hooks.json`), et `git`.

## Configuration

Ordre de priorité : variables d'environnement, puis `<projet>/.claude/relay.json`, puis `~/.claude/context-relay.json`, puis les valeurs par défaut.

| Clé | Variable | Défaut | Rôle |
|---|---|---|---|
| `threshold` | `CONTEXT_RELAY_THRESHOLD` | `750000` | Seuil en tokens (`750000`, `750k`, `0.75M`) |
| `push` | `CONTEXT_RELAY_PUSH=0` | `true` | `false` : commit local sans push |
| `stage` | | `all` | `all` (`git add -A`), `tracked` (`git add -u`) ou `handoff` (point de reprise seul) |
| `handoffPath` | | `.claude/handoff/HANDOFF.md` | Emplacement du point de reprise |
| `rearmMargin` | | `100000` | Tokens à regagner avant un nouveau relais |
| `maxFileMB` | | `5` | Taille au-delà de laquelle un fichier n'est pas commité |
| `exclude` | | voir `relay.py` | Motifs exclus du commit (le dossier se termine par `/`) |
| `commitTrailer` | | `Co-Authored-By: Claude <noreply@anthropic.com>` | Pied du message de commit |
| | `CONTEXT_RELAY_DISABLE=1` | | Désactive tout le plugin |

Pour une fenêtre de 200 000 tokens (modèle sans contexte étendu), choisir un seuil plus bas, par exemple `150k`.

## Commandes

- `/context-relay:relay` : lance le relais tout de suite, quel que soit le contexte.
- `/context-relay:relay status` : contexte actuel, seuil, phase, alertes de configuration.

## Limites connues

- **Vidage automatique : application Claude desktop seulement.** Elle expose l'outil `clear_session` (session `self`, effectif à la fin du tour). En CLI et dans VS Code, Claude répond « tape /clear » : une seule commande à taper, la reprise est ensuite automatique.
- **Relance du tour après le vidage : non vérifiée en conditions réelles.** Le contexte de reprise est injecté dans tous les cas. Pour relancer le tour sans intervention, le protocole programme une tâche `CronCreate` et le hook fournit `initialUserMessage` (documenté pour le mode `-p`). Si aucun des deux ne joue dans votre version, il suffit d'envoyer n'importe quel message pour que Claude reprenne.
- **La mémoire et les fichiers de suivi sont mis à jour par Claude**, guidé par le protocole : ce n'est pas déterministe. Seuls le point de reprise (exigé) et le commit/push (script) le sont.
- **Un seul tour très long** peut dépasser le seuil entre deux mesures si un outil renvoie un énorme résultat. Le compactage natif reste alors le filet de sécurité.
- **Reprise par projet, pas par session** : deux sessions simultanées dans le même dossier se partagent la reprise en attente (la première qui démarre la consomme).
- **Dépôt public** : le point de reprise est poussé comme le reste. Le protocole interdit secrets et données clients, mais relire le fichier avant de l'activer sur un dépôt public.

## Tests

```bash
cd PLUGINS/context-relay
python -m unittest discover -s tests -v
```

21 tests : mesure du contexte, machine à états des hooks, commit/push vers un remote local, exclusions de secrets, reprise unique, configuration. Le plugin a aussi été éprouvé dans une vraie session `claude -p` (seuil à 1 000 tokens, dépôt jetable) : protocole suivi, point de reprise écrit, commit poussé, reprise injectée une seule fois dans la session suivante.
