---
type: session
date: "2026-12-04"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-12-04"
---

# 🗂️ Lot D1 — registre des stratégies et versions

Suite de [[2026-12-02-lots-c3b-g4-c7-sdk-terminal-porte]]. Branche `feat/strategy-platform`, worktree `trading-operating-system-platform`.

## Objectif de la session
Faire D1 (21 §3) : registre, versions, configurations, statuts, API 15 §6.2, commande `register-builtin`.

## Ce qui a été fait
- `python/trading_os/platform/strategies/` : `models`, `artifacts` (copie immuable, schéma des paramètres lu dans un processus enfant
  `-I -B` avec délai), `lifecycle` (échelle des statuts, qui demande quoi), `repository` (SQL sous le rôle de l'appelant),
  `registry` (même code = même version sous verrou consultatif, configurations par `jsonschema`, statuts).
- API : `api/routes/strategies.py` (9 routes), capacités dans `api/capabilities.py`, contrat OpenAPI, `lib/api/generated.ts` régénéré.
- CLI : `python -m trading_os strategies register-builtin [noms]` (le gabarit seulement s'il est nommé).
- Tests : 20 unitaires, 7 en base, 3 par l'application. Suite complète **4 419 passés, 16 ignorés** ; ruff et mypy propres.
- Docs : 21 (ligne D1, §6), 15 §6.2 (état et écarts), REUSE_DECISIONS (`jsonschema`), `session-log.md`. Commit local `674cdfc`.

## Décisions
- `POST /strategies/{id}/versions` prend `{artifactSha256, parentVersionId?, changes}` (artefact déjà dans le magasin) jusqu'à D2.
- La route `status` a la capacité `strategy:version:create` ; le registre exige ensuite `strategy:approve` + geste pour `APPROVED`,
  `strategy:retire` pour `RETIRED` ; le geste n'est consommé que si la transition est permise.
- `VALIDATED` refusé (`evidence_missing`) tant que 17 §1.3 n'est pas vérifiable ; `INSPECTED`, `BACKTESTED`, `DEPLOYED` enregistrés par
  les services (`record_status`), jamais par un agent.
- `jsonschema` déclaré comme dépendance directe (plutôt que d'importer le modèle de la stratégie dans le cœur).

## Problèmes rencontrés
- Git Bash toujours cassé (PowerShell partout).
- S01 pas encore portée : acceptation faite sur `_template`.
- Les validateurs croisés d'un modèle (ex. `fast < slow`) ne sont pas dans un schéma JSON : vérifiés au chargement par un run.

## Prochaines actions
- [ ] E1 (synthétique et CSV) et H0 (cockpit), puis K1 et D4.
- [ ] Pousser `91fb53b` et `674cdfc`, seulement sur demande d'Exhorte.
- [ ] Éprouver G4 contre un vrai terminal ouvert (lecture seule).

## Fichiers modifiés
- `python/trading_os/platform/strategies/*`, `api/routes/strategies.py`, `api/capabilities.py`, `app/main.py`, `cli/main.py`,
  `cli/strategies.py`, `python/pyproject.toml`, `lib/api/generated.ts`, tests
- `docs/strategy-platform/15_…`, `21_…`, `docs/opensource/REUSE_DECISIONS.md`, `context/project/session-log.md`
