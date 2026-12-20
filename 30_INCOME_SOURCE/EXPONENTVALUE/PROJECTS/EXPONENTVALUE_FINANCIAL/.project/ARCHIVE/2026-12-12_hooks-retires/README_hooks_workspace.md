# Hooks Claude Code

Configurés dans `.claude/settings.json` (et dans le `settings.json` de chaque produit, qui a sa **copie identique** des scripts : `scripts/check-structure.ps1` vérifie les empreintes). Écrits en Python et appelés en forme exec (`"command": "python"`, `"args": [...]`) car Git Bash échoue sur ce poste. Sur macOS ou Linux, remplacer `python` par `python3` si besoin.

| Script | Événement | Garantie | Bloque ? |
|---|---|---|---|
| `guard_secrets.py` | PreToolUse `Edit`, `Write`, `MultiEdit`, `NotebookEdit` | Pas d'écriture dans `.env*` (sauf `.env.example`), `secrets/`, dépôts externes clonés ; pas de motif de secret connu dans le contenu | Oui (code 2) |
| `guard_commands.py` | PreToolUse `Bash`, `PowerShell` | Pas de push forcé, de reset dur, de nettoyage forcé, de suppression récursive, de clonage de dépôt, de `DROP TABLE`… même si les options ne sont pas dans le préfixe couvert par les permissions | Oui (code 2) |
| `context_hook.py session` | SessionStart `compact` | Après une compaction, réinjecte la section « Reprise » de `.project/STATE.md` (produit) ou le début de `HANDOFF.md` (workspace) | Non |
| `context_hook.py precompact` | PreCompact `manual`, `auto` | Demande au résumé de conserver tâche en cours, fichiers, décisions, prochaine étape (effet à confirmer à l'usage) | Non |

## Vérifications faites le 2026-12-06

- Entrées JSON simulées : cas bloqués et cas autorisés conformes (détail dans `.project/STRUCTURE_VALIDATION_REPORT.md`).
- Session réelle : dès l'écriture de `settings.json`, la session de création a été prise en compte par Claude Code, et `guard_commands.py` a bloqué une commande PowerShell dont le texte contenait une commande de clonage. Le hook est donc actif en situation réelle.
- Limite connue : `guard_commands.py` analyse le texte entier de la commande ; un texte qui *mentionne* une commande interdite (ex. : un document écrit via la ligne de commande) est aussi bloqué. Pour écrire des documents, utiliser l'outil d'écriture de fichiers, pas le shell.

## Hooks prévus mais non configurés (pas encore utiles)

| Hook | Quand l'activer |
|---|---|
| Formatage et linter après édition (PostToolUse) | Quand la stack et ses outils seront fixés par ADR |
| Vérification des tests avant fin de tâche (Stop) | Quand une suite de tests existera ; coût à mesurer |
| Contrôle avant commit | Plutôt en hook git `pre-commit` du dépôt du produit, quand il existera |

## Désactiver temporairement

Ne pas modifier les scripts : passer `"disableAllHooks": true` dans `.claude/settings.local.json` (non versionné), le temps strictement nécessaire, avec l'accord d'Exhorte.
