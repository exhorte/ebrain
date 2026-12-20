---
type: session
title: "Session 2026-12-20 — restructuration 10_PERSONAL et conventions de nommage"
project: "[[00_SYSTEM/README|00_SYSTEM]]"
created: 2026-12-20
updated: 2026-12-20
origin: ai
agent: claude-code
verified: false
---

# Session 2026-12-20 — restructuration 10_PERSONAL et conventions de nommage

## Contexte
Entre deux sessions, Exhorte a manuellement (hors Claude) restructuré `10_PERSONAL` et `30_INCOME_SOURCE` : renommages FR→EN sans préfixe numérique (`ABROAD`, `JOB`, `PROFESIONAL` avec une faute de frappe, `PORTFOLIO`, `LIFE_PRIVATE`), dossiers `_MEMOIRE`/`Scheduled` déplacés dans `JOB`, dossier `03_PERSONAL` de `JOURNAL` dissous, et suppression volontaire de plusieurs dossiers (`10_PERSONAL/PORTFOLIO` vidé, plusieurs catégories de `30_INCOME_SOURCE`, `DECISIONS/` et `IDENTITY-VISUALIZATION/` de `JOURNAL`).

## Demande traitée
1. Analyse profonde du vault et des modifications manuelles.
2. Application de la structure demandée par Exhorte pour `10_PERSONAL` (voir ci-dessous).
3. Remise en place de la convention de nommage du système pour tous les dossiers concernés.
4. Correction de toutes les incohérences de fichiers/liens trouvées.

## Ce qui a été fait
- **Structure appliquée à `10_PERSONAL`** :
  - `JOURNAL` → `11_JOURNAL` ; `JOB` → `12_JOB` ; `ABROAD` → `13_ABROAD` ; `PROFESIONAL` → `14_PROFESSIONAL` (faute corrigée) ; `PORTFOLIO` → `15_PORTFOLIO` ; `LIFE_PRIVATE` → `16_LIFE_PRIVATE`.
  - `JOB/_MEMOIRE` → `17_MEMOIRE` (remonté : mémoire Claude pour tout `10_PERSONAL`, pas seulement JOB).
  - `JOB/Scheduled` → `18_SCHEDULED`, avec son sous-dossier `Recherche-Emploi` renommé `JOB`.
  - `IDENTITY.md`, `LIFE_VISION.md`, `README.md`, `_HISTORIQUE.md` restent à la racine de `10_PERSONAL` (fichiers d'ancrage transversaux).
  - Dans `11_JOURNAL` : `CAPTURES` → `02_CAPTURES`, `DISCIPLINES` → `03_DISCIPLINES` (numérotation cohérente avec `00_HOME`, `01_PLANNING`, `04_RESOURCES`, `99_ARCHIVE`).
- **`30_INCOME_SOURCE`** laissé tel quel : les dossiers par nom d'entreprise (`EXPONENTVALUE`, `QUALITY-CENTER`, `MERCY`, `OPERATIONS`, `ORALEC`, `SHOE_COMMERCE`) correspondent à la convention propre à cette zone (dossiers-projets par entreprise, pas des catégories Johnny.Decimal) — aucun changement nécessaire.
- **Références corrigées** (~155 fichiers) : tous les fichiers « vivants » (README, HANDOFF, PROJECT, TASKS, templates, config/scripts système, pages du moteur Personal Management) pointant vers les anciens chemins (`10_PERSONAL/JOURNAL`, `Recherche-Emploi`, `Migration-Internationale`, `Identite-Professionnelle`, `11_LIFE_PRIVATE`, `03_PERSONAL/…`). Les journaux de session historiques (`SESSIONS/`), les archives (`ARCHIVE/`, `_ARCHIVES/`, `ARCHIVED/`) et les notes d'analyse datées ont été laissés intacts (règle « ne pas réécrire l'histoire »), sauf 2 liens qui cassaient les tests du moteur PM — là, seul le chemin du lien a été corrigé, jamais le récit.
- **Liens orphelins** créés par les suppressions volontaires d'Exhorte (`DECISIONS/`, `IDENTITY-VISUALIZATION/` de `JOURNAL`) : annotés explicitement dans `IDENTITY.md`, `13_ABROAD/HANDOFF.md`, `13_ABROAD/PROJECT.md` plutôt que supprimés silencieusement ou remplacés par un contenu inventé.
- **Moteur Personal Management** : `DEFAULT_ROOT` (`pm_core.js`) et `root` (`SYSTEM_CONFIG.md`) mis à jour vers `10_PERSONAL/11_JOURNAL/01_PLANNING`. `node --test` → 4/4 ; `pm.js check` → seulement les 2 erreurs pré-existantes déjà connues (`ROUTINE_LIBRARY.md` → `16_ROUTINES` non créé).
- **Documentation système** : `AGENTS.md`, `00_SYSTEM/NAMING-CONVENTIONS.md`, `00_SYSTEM/PROPERTY-SCHEMA.md` mis à jour (chemins corrigés, exemples rafraîchis, écarts doc/réalité préexistants signalés explicitement : `40_KNOWLEDGE/41_MOC/`, `90_TEMPLATES/`, `15_DOCUMENTS/` n'existent toujours pas).

## Décisions prises avec Exhorte
- Les dossiers et fichiers manquants trouvés pendant l'analyse (`10_PERSONAL/PORTFOLIO`, plusieurs catégories de `30_INCOME_SOURCE`) ont été **confirmés comme supprimés intentionnellement** par Exhorte — pas une perte accidentelle à investiguer davantage.
- Aucune nouvelle zone (`40_KNOWLEDGE`, `90_TEMPLATES`) n'a été créée : la convention interdit d'ajouter une zone sans amender la `SYSTEM-CONSTITUTION`, et cela n'a pas été demandé.

## Suite du 2026-12-20 : revue de nommage de tout le vault
Même jour, demande d'étendre la revue de nommage à tout `C:\ebrain_os\ebrain` et de corriger les écarts de numérotation partout.
- Revue zone par zone (00_SYSTEM, 01_DASHBOARD, 10_PERSONAL, 20_PROJECTS, 30_INCOME_SOURCE, 50_TRADING, 60_RESOURCES, 70_INBOX, 80_ARCHIVE) contre `NAMING-CONVENTIONS.md`.
- Seul écart corrigé : `60_RESOURCES/ENGLISH TRAINING` → `ENGLISH-TRAINING` (aucune référence à mettre à jour).
- Le reste était déjà conforme (numérotations sans trou) ou relève d'une exception documentée (`70_INBOX`/`80_ARCHIVE` en format « Collection »).
- Sur question explicite, Exhorte a choisi de **laisser les dossiers numérotés internes aux projets de code tels quels** (oralec, trading-operating-system, FraudLens, exponentvalue-web, et `20_PROJECTS/Training` à cause de son `.venv`), malgré de vrais écarts repérés là — voir détail dans `00_SYSTEM/HANDOFF.md`.

## Reste à faire / points ouverts
- Décider si `40_KNOWLEDGE/41_MOC/`, `90_TEMPLATES/` et `10_PERSONAL/11_JOURNAL/15_DOCUMENTS/` doivent être créés, ou si `AGENTS.md`/`NAMING-CONVENTIONS.md` doivent plutôt être corrigés pour ne plus les mentionner.
- `02_CAPTURES/` (IDEA, IMMORTALIZE, VISUALIZE) est un nouveau dossier créé manuellement par Exhorte : son usage exact n'a pas été documenté dans `11_JOURNAL/README.md` au-delà d'une description générique — à préciser avec Exhorte.
- Les dossiers vides `30_INCOME_SOURCE/MERCY`, `OPERATIONS`, `ORALEC`, `SHOE_COMMERCE` n'ont pas de `BUSINESS.md` (fichier d'ancrage attendu par la convention) — pas créé ici faute de faits à y mettre (Règle « ne jamais inventer »).
- Aucun commit Git effectué (557+ changements non commités avant cette session, plus ceux de cette session).
