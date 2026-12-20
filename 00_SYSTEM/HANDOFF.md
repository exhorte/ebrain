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

## Dernière session
[[00_SYSTEM/SESSIONS/2026-12-20 claude-code - restructuration 10_PERSONAL et conventions de nommage|2026-12-20 — restructuration 10_PERSONAL et conventions de nommage]] (suivie le même jour d'une revue de nommage de tout le vault, voir § ci-dessous)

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

## Prochaine session
- Demander à Exhorte s'il veut créer `40_KNOWLEDGE/`, `90_TEMPLATES/`, `15_DOCUMENTS/` ou retirer ces mentions.
- Documenter l'usage réel de `10_PERSONAL/11_JOURNAL/02_CAPTURES/` (IDEA, IMMORTALIZE, VISUALIZE).
- Envisager un premier commit Git : rien n'a été commité depuis plusieurs sessions (risque de perte en cas de suppression accidentelle, comme observé cette session).
