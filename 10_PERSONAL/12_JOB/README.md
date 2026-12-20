---
type: doc
title: "README — base de travail JOB"
kind: carte du dossier
project: "[[10_PERSONAL/12_JOB/PROJECT|JOB]]"
created: 2026-10-27
updated: 2026-10-28
origin: ai
agent: claude-cowork
verified: false
---

# JOB — base de travail

Dossier de travail du projet « recherche d'emploi et candidatures » d'Exhorte BABOKA MBOUMBA (développeur full-stack et IA, Dakar). Depuis le 27 octobre 2026, c'est la base de travail unique : notes, analyses, recherches, CV, suivi et résumés de sessions s'enregistrent ici. Les 13 documents du Projet claude.ai « job applyer » y ont été copiés à cette date ; ce Projet devient une archive et la version à jour est celle de ce dossier.

## Pour reprendre le travail (5 minutes)

1. Lire [[HANDOFF]] (état, décisions, prochaines actions), puis [[TASKS]].
2. Lire le dernier résumé dans `SESSIONS/` (index : [[SESSIONS/_INDEX]]).
3. Lire [[INSTRUCTIONS-PROJET]] : rôle de l'assistant, profil, règles strictes (honnêteté, aucun envoi sans accord).
4. Ouvrir [[suivi-candidatures]] (état des candidatures) et le dernier plan hebdomadaire, [[cibles-semaine-2026-10-26]].

## Carte du dossier

```
JOB/
├── README.md                    ce fichier
├── PROJECT.md · HANDOFF.md · TASKS.md      pilotage du projet (à lire en premier)
├── SESSIONS/                    un résumé daté par session de travail + _INDEX.md
├── DECISIONS/                   journal des décisions et règles
├── ANALYSES/                    diagnostics datés
│   ├── GitHub/                  état du profil GitHub (20 et 26 oct.)
│   ├── Profil/                  audit CV, GitHub, LinkedIn (27 sept.)
│   └── Strategie/               stratégie de candidature par type d'entreprise (21 oct.)
├── RESEARCH/                    recherche de marché
│   ├── Entreprises/             entreprises cibles à Dakar
│   └── Plateformes/             plateformes d'emploi d'Afrique de l'Ouest
├── SUIVI/                       suivi des candidatures et plans hebdomadaires
├── CANDIDATURES/                un document par offre ou entreprise (analyse, lettre, email)
├── DOCUMENTATION/
│   ├── INSTRUCTIONS-PROJET.md   mandat de l'assistant, profil, règles
│   ├── drive-dev-index.md       index du dossier Drive « dev »
│   ├── Sources/                 CV maître, CV par cible et CV général (texte de référence)
│   ├── Modele/                  modèle général de mise en page + générateur + contenu du CV général
│   ├── General/                 CV général FR et EN (Word et PDF)
│   ├── Par-Cible/               CV Word et PDF d'un type de cible (ex. Sonatel)
│   ├── Stage/                   CV et lettres Word et PDF par entreprise (InTouch, Baobab…)
│   ├── Assets/                  icônes utilisées par les CV
│   └── Service-Client/          CV service client (hors cible développeur)
├── MEETINGS/                    entretiens, appels, rendez-vous (vide pour l'instant)
└── ARCHIVE/                     anciennes versions, jamais supprimées
```

## Où ranger quoi

| Nature du document | Dossier | Nom conseillé |
|---|---|---|
| Résumé d'une session de travail | `SESSIONS/` | `YYYY-MM-DD_resume-session-<sujet>.md` |
| Analyse d'une offre | `ANALYSES/Offres/` (à créer au premier besoin) | `YYYY-MM-DD_<entreprise>_<poste>.md` |
| Lettre, email, notes d'une candidature | `CANDIDATURES/` | `candidature-<entreprise>-<poste>.md` |
| Diagnostic GitHub, LinkedIn, portfolio, profil | `ANALYSES/GitHub/`, `ANALYSES/Profil/` | `<sujet>-etat-YYYY-MM-DD.md` |
| Fiche entreprise, liste de cibles | `RESEARCH/Entreprises/` | `entreprises-<theme>.md` |
| Plan de la semaine, relances | `SUIVI/` | `cibles-semaine-YYYY-MM-DD.md` |
| CV Word ou PDF d'une entreprise | `DOCUMENTATION/Stage/` | `CV_Exhorte_BABOKA_MBOUMBA_<Entreprise>.docx` |
| CV d'un type de cible | `DOCUMENTATION/Par-Cible/` | `CV_Exhorte_BABOKA_MBOUMBA_<NN>_<Cible>.docx` |
| CV général (portfolio, candidature sans cible précise) | `DOCUMENTATION/General/` | `CV_Exhorte_BABOKA_MBOUMBA_General_<FR ou EN>.docx` |
| Entretien, appel, rendez-vous | `MEETINGS/` | `YYYY-MM-DD_<entreprise>.md` |
| Décision ou règle nouvelle | `DECISIONS/` | ajouter une ligne au journal en cours |
| Version remplacée d'un fichier | `ARCHIVE/` | `<nom>_v<date>.md` |

## Conventions

- Notes en français, propriétés YAML en tête (type, title, project, created, updated, origin, agent, verified) pour que la base « Notes liées » de [[PROJECT]] les retrouve.
- Les nouveaux fichiers portent un nom en minuscules, sans accent, avec des tirets, préfixé par la date ISO quand le document est daté. Les noms de liens Obsidian doivent rester uniques dans le coffre : une ancienne version change de nom en entrant dans `ARCHIVE/`.
- Rien n'est jamais supprimé : une version remplacée est déplacée dans `ARCHIVE/`.
- Les faits sont datés et sourcés ; ce qui n'est pas vérifié est signalé comme tel ; les scores et les « chances » sont des évaluations.
- Aucun message, formulaire ou CV n'est envoyé à une entreprise sans demande explicite d'Exhorte.
- En fin de session : mettre à jour [[HANDOFF]], [[TASKS]] et [[suivi-candidatures]], puis ajouter un résumé dans `SESSIONS/`.

## Anciens chemins et nouveaux chemins

Les notes copiées gardent leur texte d'origine, qui cite d'anciens emplacements. Table de correspondance :

| Ancien emplacement | Nouvel emplacement |
|---|---|
| `claude/github-etat-2026-10-26.md`, `claude/github-etat-2026-10-20.md` | `ANALYSES/GitHub/` |
| `claude/strategie-candidature-par-type.md` | `ANALYSES/Strategie/` |
| `claude/suivi-candidatures.md`, `claude/cibles-semaine-2026-10-26.md` | `SUIVI/` |
| `claude/entreprises-cibles-dakar.md` | `RESEARCH/Entreprises/` |
| `claude/plateformes-emploi-afrique-ouest.md` | `RESEARCH/Plateformes/` |
| `claude/candidature-gpf-fullstack-fintech.md` | `CANDIDATURES/` |
| `claude/cv-maitre-fr.md`, `claude/cv-par-cible.md` | `DOCUMENTATION/Sources/` |
| `claude/modele-cv-style.md`, `claude/modele-cv-generateur.md` | `DOCUMENTATION/Modele/` |
| `claude/drive-dev-index.md` | `DOCUMENTATION/` |
| `C:\Ebrain\CV_par_cible\` et Drive « cv par cible » | `DOCUMENTATION/Par-Cible/` |
| `C:\Ebrain\Candidatures\<entreprise>\` et Drive « cv stage » | `DOCUMENTATION/Stage/` (Word et PDF par entreprise) |
| Drive « cv general » | `DOCUMENTATION/General/` |
| Drive « resource » (icônes) | `DOCUMENTATION/Assets/` |

Fichiers ajoutés le 27 oct. depuis les sorties de la session (ils n'étaient plus dans le dossier) : le CV maître en Word et PDF, version du 29 sept. (`DOCUMENTATION/General/`), et le CV Word et PDF de Stars Investment Group (`DOCUMENTATION/Stage/`). Fichiers cités par les notes mais introuvables : le CV Word et PDF de GPF Recrutement (`Developpeur-FullStack_GPF-Recrutement`), à régénérer au besoin.

CV général du 27 oct., créé dans cette base (français et anglais, Word et PDF) : `DOCUMENTATION/General/CV_Exhorte_BABOKA_MBOUMBA_General_FR` et `_EN` (`.docx` et `.pdf`). Texte, choix et sources : [[cv-general-portfolio]] ; code, procédure de régénération et pièges : [[modele-cv-contenu-general]].

## Hors périmètre et confidentialité

Pièces d'identité, diplômes, relevés, contrats et documents administratifs ou financiers ne sont pas dans ce projet : ils restent dans `10_PERSONAL/16_LIFE_PRIVATE/` (voir [[Documents-Index]]). Le dossier `ABROAD` voisin n'a pas été ouvert. Seul le contenu de ce dossier est utilisé pour la recherche d'emploi.

## Journal des changements du dossier

- 2026-10-24 : création du projet par import du dossier google-drive (notes de recherche, CV, icônes) ; vérification SHA-256.
- 2026-10-27 : dossier désigné base de travail ; création de `ANALYSES/`, `SUIVI/`, `CANDIDATURES/`, `ARCHIVE/` et des sous-dossiers de `RESEARCH/` et de `DOCUMENTATION/` ; copie des 13 documents du Projet claude.ai avec propriétés YAML ; rangement des notes importées ; archivage des deux copies importées plus anciennes (`suivi-candidatures`, `cv-par-cible`) ; ajout de ce README, de [[INSTRUCTIONS-PROJET]], du journal des décisions, de l'index des sessions et du résumé de session [[2026-10-27_resume-session-recherche-emploi]] ; ajout du CV maître et du CV Stars (Word et PDF) dans `DOCUMENTATION/` ; mise à jour de [[PROJECT]], [[HANDOFF]] et [[TASKS]] ; note de repère `claude/00-base-de-travail-locale.md` dans le Projet claude.ai, qui indique que ce dossier est la version à jour. Inventaire avec empreintes : `ARCHIVE/import-2026-10-24/MANIFEST.md`.
- 2026-10-27 (suite) : ajout du CV général en français et en anglais (Word et PDF) dans `DOCUMENTATION/General/`, de la note de référence [[cv-general-portfolio]], de la note de régénération [[modele-cv-contenu-general]] et du résumé [[2026-10-27_resume-session-cv-general-portfolio]] ; mise à jour de [[HANDOFF]], [[TASKS]], de l'index des sessions, du journal des décisions (D21 à D25) et de [[suivi-candidatures]].
- 2026-10-28 : carte alignée sur l'arborescence réelle (les CV sont dans `DOCUMENTATION/General`, `Par-Cible`, `Stage`, sans niveau `CV/Dev`) ; dossier vide `DOCUMENTATION/cv-stage` mis en quarantaine. Les 18 CV du 28 oct. et les sessions globales sont rangés dans `../_MEMOIRE/` (voir `../README.md`).
