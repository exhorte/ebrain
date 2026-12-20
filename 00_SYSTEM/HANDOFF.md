---
type: handoff
title: "HANDOFF — 00_SYSTEM"
status: active
created: 2026-12-20
updated: 2026-12-20
origin: ai
agent: claude-code
verified: false
---

# HANDOFF — 00_SYSTEM

## Synchro téléphone (2026-12-20, suite)
`00_SYSTEM/SCRIPTS/sync-telephone.ps1` avait des exclusions obsolètes (`20_PROJECTS\ACTIVE`, qui n'existe plus). Corrigées pour refléter la structure réelle de l'audit ci-dessus : `20_PROJECTS\PROJECTv1`, `30_INCOME_SOURCE\TRADING_OS`, `30_INCOME_SOURCE\trading-operating-system` ajoutés aux exclusions, `04_code` ajouté aux noms de dossiers exclus partout (convention du `.gitignore` pour le code par projet sous `30_INCOME_SOURCE/<ENTREPRISE>/`). Vérifié par simulation puis exécuté : 115 fichiers copiés vers `This PC\A06 de Exhorte\Internal storage\ebrain`, aucun code de projet transféré (vérifié : `TRADING_OS`, `trading-operating-system`, `PROJECTv1`, `ORALEC/04_code` absents de la copie). `40_RESOURCES/LIBRARY` (444 Mo de PDF) exclu automatiquement par le seuil de poids (250 Mo, comportement existant du script, pas changé).

## Dernière session
[[00_SYSTEM/SESSIONS/2026-12-20 claude-code - audit complet du vault|2026-12-20 — audit complet du vault et mise à jour des fichiers système]] (voir § ci-dessous), à la suite de [[00_SYSTEM/SESSIONS/2026-12-20 claude-code - restructuration 10_PERSONAL et conventions de nommage|2026-12-20 — restructuration 10_PERSONAL et conventions de nommage]] et du premier push GitHub.

## Audit complet du vault (2026-12-20, 3e session de la journée)

Demande d'Exhorte : analyse complète du vault, mise à jour des fichiers système/règles/structure/mémoire/suivi pour refléter l'état réel.

### Constat principal
La structure du vault a encore bougé depuis la session précédente (celle du push GitHub, voir § plus bas), toujours par réorganisation manuelle d'Exhorte, sans que la documentation système ne suive. Numérotation réelle au 2026-12-20 :

| Zone documentée (obsolète) | Zone réelle |
|---|---|
| `40_KNOWLEDGE/` (racine) | n'existe pas ; connaissance sous `40_RESOURCES/KNOWLEDGE/` |
| `50_TRADING/` | `30_INCOME_SOURCE/TRADING/` (numérotation interne 51-58 inchangée) |
| `60_RESOURCES/` | `40_RESOURCES/` |
| `70_INBOX/` | `50_INBOX/` |
| `80_ARCHIVE/` | `60_ARCHIVE/` |
| `90_TEMPLATES/` | n'existe toujours pas |
| `20_PROJECTS/ACTIVE/<Projet>/` | n'existe plus : `20_PROJECTS/` ne contient que `ARCHIVED/`, `IDEAS/`, `PROJECTv1/` |

**Corrigé dans cette session** : `AGENTS.md`, `00_SYSTEM/NAMING-CONVENTIONS.md`, `00_SYSTEM/SYSTEM-CONSTITUTION.md` (Rules 01/05/10 + table d'amendements), `00_SYSTEM/CONTEXT/ME.md`, `00_SYSTEM/CONTEXT/NOW.md`, `00_SYSTEM/WORKFLOW.md`, `00_SYSTEM/PROPERTY-SCHEMA.md`, et tous les fichiers de `00_SYSTEM/AI/` (agents, workflow, règles, prompts, skills) — remplacement mécanique des chemins obsolètes par les chemins réels. Les notes de `SESSIONS/` et les entrées déjà écrites de ce `HANDOFF.md` n'ont **pas** été réécrites : ce sont des journaux d'événements passés, exacts pour leur date.

### Autres constats de l'audit (non corrigés — faits à signaler, pas à trancher)
1. **`NOW.md` jamais revu depuis sa création** (2026-09-26, revue due le 2026-10-03 — 2 mois et demi de retard). Sa section « Current Projects » pointait vers 5 projets tous archivés depuis (`Fluent`, `Personal AI Assistant`, `AI Tech Watch`, `Gesture PC Control`, `Exhorte Personal OS`). Liens corrigés (barrés + annotés) mais contenu (focus réels, objectifs du trimestre) non réécrit : je n'invente pas les priorités d'Exhorte à sa place.
2. **`20_PROJECTS/` n'a plus de notion « actif/archivé/idée » cohérente avec `NAMING-CONVENTIONS.md`** : le seul projet non archivé est `PROJECTv1/` (nom générique, sans `PROJECT.md` ni `HANDOFF.md` à sa racine — seulement `AGENTS.md`, `README.md`, `.gitignore`). Décision à prendre : renommer `PROJECTv1`, lui créer un `PROJECT.md`/`HANDOFF.md`, et/ou redéfinir le modèle de dossiers de `20_PROJECTS/` (celui documenté — `ACTIVE/PERSONAL/TECH/AI/EXPERIMENTS/IDEAS/ARCHIVED` — ne correspond plus à rien de réel).
3. **Trois dossiers « trading » distincts sous `30_INCOME_SOURCE/`** : `TRADING/` (connaissance/journal, ex-`50_TRADING`), `TRADING_OS/` (code de la plateforme, dépôt GitHub privé `exhorte/trading_os`, confirmé par mémoire), et `trading-operating-system/` (contient lui-même deux sous-dossiers `trading-operating-system/` et `trading-operating-system-platform/`, plus `01_context/02_plan/03_project_monitoring/05_assets/06_session_memory/07_trading_strategy/08_release/_archive/HANDOFF.md`). Ce dernier ressemble à un ancien projet pré-migration vers `TRADING_OS` (cf. mémoire « Migration vers TRADING_OS ») jamais archivé. Non touché : je ne supprime/déplace rien sans confirmation (Règle 10 + risque de casser un lien ou un script).
4. **`30_INCOME_SOURCE/MERCY`, `SHOE_COMMERCE` sont vides** (aucun fichier), **`ORALEC` a un `HANDOFF.md` mais pas de `BUSINESS.md`** (déjà connu, reconfirmé).
5. **`PLUGINS/` et `SKILLS/` à la racine du vault** ne sont documentés nulle part dans `AGENTS.md` (ajouté dans cette session) : ce sont des installations d'outillage Claude Code (plugins/skills), pas des zones de contenu Personal OS — à garder en tête si une future convention de nommage racine est écrite.
6. **`.env` réel toujours présent physiquement** dans `30_INCOME_SOURCE/TRADING_OS/` (confirmé déjà ignoré par Git selon la session précédente — pas un nouveau risque, juste reconfirmé par l'audit).

### Question posée à Exhorte
Une note a été créée dans `50_INBOX/To-Process/2026-12-20 Decisions - audit du vault.md` avec les points 1 à 3 ci-dessus (les seuls qui demandent un choix de sa part) : revue de `NOW.md`, modèle de `20_PROJECTS/`, clarification des 3 dossiers trading.

### Hors périmètre de cette session (volontairement non touché)
`01_DASHBOARD/` (les 12 fichiers `.base` d'Obsidian Bases + certaines notes `.md`) contient aussi des chemins obsolètes (`70_INBOX`, `80_ARCHIVE`, `60_RESOURCES`, `40_KNOWLEDGE`, `90_TEMPLATES`). Non corrigé dans cet audit : les fichiers `.base` sont des définitions de requête structurées (YAML), un remplacement de texte à l'aveugle sans les tester dans Obsidian risquerait de casser leur syntaxe plutôt que de juste mettre à jour un chemin. À faire dans Obsidian directement, ou dans une session dédiée avec vérification visuelle des Bases après correction.

## Revue de nommage de tout le vault (2026-12-20, suite)
Passage en revue de chaque zone/catégorie du vault (00_SYSTEM, 01_DASHBOARD, 10_PERSONAL, 20_PROJECTS, 30_INCOME_SOURCE, 50_TRADING, 60_RESOURCES, 70_INBOX, 80_ARCHIVE) contre `00_SYSTEM/NAMING-CONVENTIONS.md`.
- Seul écart réel et sans risque trouvé : `60_RESOURCES/ENGLISH TRAINING` (espace) → renommé `ENGLISH-TRAINING`. Aucune référence à corriger (aucun fichier ne le citait).
- Tout le reste est déjà conforme : zones et catégories numérotées sans trou (`10_PERSONAL` 11-18, `50_TRADING` 51-58, `JOURNAL` 00-04+99, `QUALITY-CENTER` 00-06, `CAMPAGNE-2026-11-25` 01-09) ; `70_INBOX` et `80_ARCHIVE` utilisent le format « Collection » (Capitalisé) documenté, ce n'est pas une incohérence.
- **Exception demandée par Exhorte et respectée** : les dossiers numérotés à l'intérieur des projets de code (`20_PROJECTS/ACTIVE/oralec`, `20_PROJECTS/ACTIVE/trading-operating-system`, `20_PROJECTS/AI/FraudLens`, `30_INCOME_SOURCE/EXPONENTVALUE/PROJECTS/exponentvalue-web`) ont de vrais écarts (trou à 04 dans trading-operating-system, à 05 dans FraudLens, deux dossiers « assets » dans oralec dont un vide, ordre context/plan incohérent d'un projet à l'autre) — **non corrigés**, à la demande explicite d'Exhorte, le risque de casser un script ou une config dépassant l'intérêt d'un renommage cosmétique.
- `20_PROJECTS/Training` reste en Title-Case (incohérent avec ses voisins `ACTIVE`/`AI`/`ARCHIVED`…) : non renommé, car son sous-dossier `machine_learning` contient un `.venv` Python dont les scripts ont des chemins absolus codés en dur — un renommage casserait l'environnement virtuel. À traiter seulement si Exhorte veut recréer ce `.venv`.
- `80_ARCHIVE/trading-os-copies-1-2026-11-11` est le seul dossier de `80_ARCHIVE` qui ne suit pas le style Capitalisé de ses voisins (`Businesses`, `Trading`…) : laissé tel quel (archive inerte, Règle 10 — pas de bonne raison d'y toucher).

## État actuel
- `10_PERSONAL` restructuré selon la convention `NN_NOM` (`11_JOURNAL` … `18_SCHEDULED`) après une réorganisation manuelle d'Exhorte qui en avait cassé plusieurs chemins.
- Toutes les références « vivantes » du vault vers les anciens chemins sont corrigées ; moteur Personal Management vérifié (4/4 tests, `check` propre hors les 2 erreurs déjà connues).
- `30_INCOME_SOURCE` jugé conforme tel quel (dossiers par nom d'entreprise).

## Écarts doc/réalité connus (non résolus, pas créés sans demande explicite — Règle « pas de nouvelle zone sans amender la SYSTEM-CONSTITUTION »)
- `AGENTS.md` et `NAMING-CONVENTIONS.md` mentionnent `40_KNOWLEDGE/41_MOC/`, `90_TEMPLATES/` et `10_PERSONAL/11_JOURNAL/15_DOCUMENTS/` : aucun de ces dossiers n'existe dans le vault. Signalé inline dans les deux fichiers avec un renvoi à cette note.
- `30_INCOME_SOURCE/MERCY`, `OPERATIONS`, `ORALEC`, `SHOE_COMMERCE` sont vides, sans `BUSINESS.md`.

## Premier push GitHub (2026-12-20, suite)
Demande d'Exhorte : commit + push de tout le vault vers `github.com/exhorte/ebrain`, en excluant le code des projets ayant (ou en voie d'avoir) leur propre dépôt, en les représentant seulement par leurs fichiers de suivi/README, et en respectant la limite de 100 Mo de GitHub.
- Avant d'agir, la structure du vault avait encore bougé par rapport au § ci-dessus (réorganisation manuelle d'Exhorte entre-temps) : `20_PROJECTS` ne contient plus que `ARCHIVED`, `IDEAS`, `PROJECTv1` ; `TRADING_OS` et `trading-operating-system` sont passés sous `30_INCOME_SOURCE`. Le `.gitignore` a été mis à jour avec les chemins réels trouvés sur le moment — à revérifier si la structure bouge encore.
- `.gitignore` étendu : `10_PERSONAL/16_LIFE_PRIVATE/` (chemin corrigé), tous les `.env*` (deux vrais fichiers trouvés dans `TRADING_OS` et `trading-operating-system`, probablement des secrets), `node_modules/`, `.venv/`, `.next/`, et le code de `TRADING_OS`, `trading-operating-system` (+ `-platform`), `exponentvalue-web/exponent.com`, `EXPONENTVALUE_FINANCIAL/audexa`, `.../exponance`, `20_PROJECTS/PROJECTv1` et son double sous `EXPONENTVALUE/PROJECTS/PROJECTv1` — seuls README/AGENTS/CLAUDE/HANDOFF restent visibles pour ces projets.
- Un gros fichier déjà commité dans l'historique local (`20_PROJECTS/ARCHIVED/ISI.zip`, ~150 Mo, présent depuis d'anciens commits antérieurs à cette session) a fait échouer le premier push (limite GitHub 100 Mo). Comme rien n'était encore poussé, l'historique local (12 anciens commits) a été remplacé par un seul commit propre à l'état actuel du working tree, sans ce fichier — **l'ancien historique Git local a été perdu**, mais rien n'était partagé.
- Push réussi : `main` est maintenant sur `github.com/exhorte/ebrain`.
- Compromis accepté : `30_INCOME_SOURCE/TRADING_OS/weekly-reviews/` est exclu malgré l'intention de le garder, car le `.gitignore` propre de `TRADING_OS` (son propre dépôt) l'ignore aussi et prime sur une négation ajoutée à la racine — son contenu reste disponible dans le dépôt GitHub propre de TRADING_OS.
- Ajouté `.claude/settings.local.json` (non commité, dans `.gitignore`) avec une règle de permission PowerShell pour `git push`.

## Prochaine session
- Demander à Exhorte s'il veut créer `40_KNOWLEDGE/`, `90_TEMPLATES/`, `15_DOCUMENTS/` ou retirer ces mentions.
- Documenter l'usage réel de `10_PERSONAL/11_JOURNAL/02_CAPTURES/` (IDEA, IMMORTALIZE, VISUALIZE).
- Revérifier le `.gitignore` si la structure de `20_PROJECTS`/`30_INCOME_SOURCE` bouge encore (elle a déjà changé deux fois pendant cette session).
- Si Exhorte veut le `weekly-reviews/` de TRADING_OS dans le vault malgré le `.gitignore` imbriqué, il faudra soit dupliquer son contenu ailleurs, soit modifier le `.gitignore` propre de TRADING_OS lui-même.
- **(ajouté par l'audit du 2026-12-20, voir § « Audit complet du vault » ci-dessus)** Faire la revue trimestrielle Q4 2026 de `NOW.md` (en retard depuis le 2026-10-03) et reconstruire sa section « Current Projects ».
- Décider du modèle réel de `20_PROJECTS/` (`PROJECTv1` reste sans `PROJECT.md`/`HANDOFF.md`) — voir question posée dans `50_INBOX/To-Process/2026-12-20 Decisions - audit du vault.md`.
- Clarifier le statut de `30_INCOME_SOURCE/trading-operating-system/` par rapport à `TRADING_OS/` (doublon présumé d'un ancien projet pré-migration, à confirmer avant tout archivage).
