---
type: doc
title: "Inventaire — import du 2026-10-24 et rangement du 2026-10-27"
kind: inventaire
project: "[[20_PROJECTS/PERSONAL/Recherche-Emploi/PROJECT|Recherche-Emploi]]"
created: 2026-10-27
updated: 2026-10-27
origin: ai
agent: claude-cowork
verified: false
---

# Inventaire — import du 24 oct. 2026 et rangement du 27 oct. 2026

Ce fichier garde la trace de ce qui a été déplacé, archivé, complété ou remplacé le 27 octobre 2026 dans ce dossier. Les empreintes SHA-256 ont été mesurées sur le disque. « Corps identique » signifie que le texte placé après l'en-tête YAML ajouté est, octet pour octet, celui de l'original. Rien n'a été supprimé. Contexte : [[2026-10-27_resume-session-recherche-emploi]] ; carte du dossier : [[README]].

## 1. Notes importées le 24 oct. et rangées

| Ancien emplacement | Nouvel emplacement | SHA-256 de l'original | Opération |
|---|---|---|---|
| `RESEARCH/Audit de profil — CV, GitHub, LinkedIn.md` | `ANALYSES/Profil/Audit de profil — CV, GitHub, LinkedIn.md` | `56af7a062757d8f5b56d37b556acce0d1e089e8fabbf17bca84dbc34aebd1a62` | Déplacée ; en-tête YAML ajouté ; corps identique |
| `RESEARCH/Entreprises tech à Dakar — pistes de candidature.md` | `RESEARCH/Entreprises/Entreprises tech à Dakar — pistes de candidature.md` | `6c5a97eba5e6560f50b39989a96dc7a0055948b924af2e686190a1946c5a94d7` | Déplacée ; en-tête YAML ajouté ; corps identique |
| `RESEARCH/entreprises-cibles-dakar.md` | `RESEARCH/Entreprises/entreprises-cibles-dakar.md` | `089df86bf6087e47886057c46bc9c3ff8273e18ee69baf83faa42a44c227405c` | Déplacée ; en-tête YAML ajouté ; corps identique (la version du Projet claude.ai était identique à l'original) |

## 2. Versions remplacées, archivées dans `ARCHIVE/import-2026-10-24/`

| Archive | Emplacement d'origine | Remplacée par | SHA-256 de l'archive | Relation avec la version à jour |
|---|---|---|---|---|
| `suivi-candidatures_v2026-10-13.md` | `suivi-candidatures.md` (racine du dossier) | `SUIVI/suivi-candidatures.md` | `48cccd4f22cfc0ab965a59bac3bc9b2417a1bc6d0b894168bd4b1709c892a31c` | Préfixe exact de la version à jour (7 819 octets sur 11 708) |
| `cv-par-cible_v2026-10-13.md` | `RESEARCH/cv-par-cible.md` | `DOCUMENTATION/CV/Sources/cv-par-cible.md` | `e3f16f5be78774324953a82df6f442dc061d47129d43831ffa3c6d0d7e304dee` | La version à jour (13 866 octets, contre 12 725) ajoute 4 lignes (dont une vide) : un bandeau sur le modèle général de CV, une puce « Mise en page » et un point ouvert « Modèle général » ; elle complète aussi la ligne Wizall-Money (1 ligne modifiée) |

## 3. Fichiers de pilotage remplacés sur place

Leur contenu d'avant le 27 oct. est conservé ci-dessous. Pour `PROJECT.md`, seuls la date `updated`, le paragraphe « Pourquoi », le périmètre et la liste des fichiers du projet ont changé ; `outcome` (volontairement vide) et `status` sont inchangés.

| Fichier | SHA-256 avant | SHA-256 après |
|---|---|---|
| `HANDOFF.md` | `a91b859e92ede62280573b3df3bcf4f3336b550981060a925797a358233584f6` | `9d0eae5394b864b68f4783f16edd543ca82c384c6f80a23686a0b211313ce9c4` |
| `TASKS.md` | `96593e7669b27c55cbf007ef8573dad9b6c626cfb27381f014f2598d92564d1c` | `5b5ee7cc27f98293fe11e557e64a903b769040dd05910503dde58811fb24d5b4` |
| `PROJECT.md` | `6aa7b33ece4b2b0b949c3bb40f7951a6410f441adb532e9e207901cd934b2ece` | `1f309fac67989f99db9c1ffd7ca2b5b2220f5e5cee72e74caddbce4f3860c2c0` |

### HANDOFF.md avant le 27 oct.

````markdown
---
type: handoff
title: "Handoff — Recherche-Emploi"
project: "[[20_PROJECTS/PERSONAL/Recherche-Emploi/PROJECT|Recherche-Emploi]]"
updated: "2026-10-24"
last_agent: claude-code
---

# 🤝 Handoff

> Le **seul** fichier qu'un agent (ou moi dans 3 semaines) doit lire pour reprendre ce projet.

## État actuel
Projet créé automatiquement le 2026-10-24 par l'import du dossier `google-drive`. Il contient :
- 5 notes de recherche (4 dans `RESEARCH/`, le suivi des candidatures à la racine) ;
- les CV dans `DOCUMENTATION/CV/` : `Dev/General`, `Dev/Par-Cible` (7 Word), `Dev/Stage` (9 fichiers), `Dev/Assets` (icônes des CV), `Service-Client`.

L'outcome n'est pas défini.

## Ce qui est terminé
- Import et classement des fichiers (copie vérifiée par SHA-256).

## Ce qui reste
- Définir l'outcome dans `PROJECT.md`.
- Mettre à jour les chemins `C:\Ebrain\...` cités dans `suivi-candidatures.md` et `cv-par-cible.md` : les CV sont maintenant dans `DOCUMENTATION/CV/`.

## Bloqueurs
- Aucun.

## Dernières décisions
- Rangé dans `PERSONAL/` et non `ACTIVE/` : `ACTIVE/` dépasse déjà la limite de 5 projets. À promouvoir si c'est une priorité du trimestre.

## Prochaines actions
1. Définir l'outcome.
2. Relire les notes de `RESEARCH/` (elles n'ont pas de propriétés YAML).

## Fichiers importants
- [[suivi-candidatures]]
- [[cv-par-cible]]

## Liens importants
- 

## Instructions pour le prochain agent
- Lire `PROJECT.md` puis `TASKS.md`.
````

### TASKS.md avant le 27 oct.

````markdown
---
type: doc
title: "Tâches — Recherche-Emploi"
project: "[[20_PROJECTS/PERSONAL/Recherche-Emploi/PROJECT|Recherche-Emploi]]"
created: 2026-10-24
updated: 2026-10-24
origin: ai
agent: claude-code
verified: false
---

# ✅ Tâches — Recherche-Emploi

## En cours
- [ ] Définir l'outcome du projet
- [ ] Mettre à jour les anciens chemins `C:\Ebrain\...` dans les notes importées

## Ensuite

## Fait
- [x] Importer et classer les CV et notes du dossier google-drive
````

### PROJECT.md avant le 27 oct.

````markdown
---
type: project
title: "Recherche-Emploi"
aliases: ["Recherche d'emploi"]
status: planned
health: on-track
domain: life
priority: medium
outcome: ""
start:
due:
progress: 0
repo: ""
business: ""
created: "2026-10-24"
updated: "2026-10-24"
review:
origin: ai
agent: claude-code
verified: false
---

# 🚀 Recherche-Emploi

## 🎯 Outcome
> Résultat vérifiable qui dira que le projet est terminé (Règle 03).

*(à définir par Exhorte — l'import n'a volontairement pas inventé d'outcome)*

## Pourquoi
Projet créé lors de l'import du dossier `google-drive` (2026-10-24) pour héberger les CV et les notes de candidature qui existaient déjà.

## Périmètre
- **Dans le périmètre :** les CV (`DOCUMENTATION/CV/`), les notes de recherche (`RESEARCH/`), le suivi des candidatures ([[suivi-candidatures]]).
- **Hors périmètre :** pièces d'identité, diplômes, relevés et contrats : ils sont dans `11_LIFE_PRIVATE/` (voir [[Documents-Index]]).

## Fichiers du projet
- [[HANDOFF]] · [[TASKS]] · [[suivi-candidatures]]
- Code : sans objet

## Notes liées
```base
filters:
  and:
    - 'file.hasLink(this.file)'
views:
  - type: table
    name: Notes liées
    order:
      - file.name
      - type
      - status
      - file.mtime
```
````

## 4. Fichiers ajoutés le 27 oct. 2026

### 4.1 Copies des documents du Projet claude.ai « job applyer » (en-tête YAML ajouté, corps inchangé)

| Fichier | Octets | SHA-256 du fichier | SHA-256 du corps |
|---|---|---|---|
| `ANALYSES/GitHub/github-etat-2026-10-26.md` | 25 510 | `cc60f904caba5b51bc01a9e1a2bf3b99d70254adae0b59fe36ebfeb4b2a843fb` | `caa182e503dbca293eae54eb02ef1118c764303d56df0851ba9e5ca0cb04ece9` |
| `ANALYSES/GitHub/github-etat-2026-10-20.md` | 3 707 | `680b8a05884db73ed9531d608677c002e9c912d336af21ec26692332773f7910` | `fed3df6d169a375f3ec7fe02e645d12b10999aba6bafd2ea4c57e984a5cfd0ad` |
| `ANALYSES/Strategie/strategie-candidature-par-type.md` | 22 801 | `bea80ecd6a8c232cfe817eba7eef3c6a54e2490d2151a328a7cf3a49dc8f2981` | `946b87d655bcbb410cd43013a33057e27199cfce46f90bed0d840123b6f3bb3b` |
| `SUIVI/suivi-candidatures.md` | 12 059 | `261ae270df03be8bbbfd51e079b30c376dbb5d773af63141954467787237a389` | `b6360e72ac39b986b027b40e43469f875e5f7d8f7197b29f72d9f52a2c92af09` |
| `SUIVI/cibles-semaine-2026-10-26.md` | 23 635 | `cb2cd2b649bae295e1de5e4c4feb4d1bc96fd484426e7f09c9b9bd8b0ba93837` | `dc1a626548ca26f1db03d538b4d441d94d1e6bd6e7981522107794993774e705` |
| `RESEARCH/Plateformes/plateformes-emploi-afrique-ouest.md` | 30 071 | `865dd7c24c19124eb69e9b95ad5364ab3a0727ef99bef5117c25f848f0cb736c` | `f3a6b70c2ee40412b3c0ed410b881bce72fc7089e76a037f912523648a5d5c51` |
| `CANDIDATURES/candidature-gpf-fullstack-fintech.md` | 3 144 | `dcaa5f8c82ef6842f0d6773b270505b123f67df41973a4b85dbe80eb819ea5d8` | `a4ac324bcc6ff0c3e30583630e7753667060aefe47a45e0c41776e3b5779bcd0` |
| `DOCUMENTATION/CV/Sources/cv-maitre-fr.md` | 6 731 | `d2174c254755aa9bc5b91a1b75a39c564aba8953b5f94ee346d6dad384ca0c94` | `c641566bf381b31aca80f536f90c7d2c1a4dd2c1fbdf73b3e06ee0b49e40a9be` |
| `DOCUMENTATION/CV/Sources/cv-par-cible.md` | 14 236 | `eb8421d9a446c97e702729e7ec2109700c477368f89e2184b5bef42a7e8c6061` | `bbc3cf237851a1911084997037b878638efc2aa00ff663ece37043d8259ecdcf` |
| `DOCUMENTATION/CV/Modele/modele-cv-style.md` | 17 412 | `61e46579ebffa48b5a8213c0f3ecf12f34e96ec1e5a79a89cd48e67625cea3ad` | `7ad6d9cb85fc142851261984a104aaae7b9847a5b067dec83d39195025a73f0a` |
| `DOCUMENTATION/CV/Modele/modele-cv-generateur.md` | 29 927 | `ead6f8874b41ce0d0ea2e82d0042b2eb5bae74aa1ba7adb7856c1d66894351ed` | `ae0c95ed28b974308aa07aa408e52b7b11298cc09478d0e47438888c4f4e1e00` |
| `DOCUMENTATION/CV/drive-dev-index.md` | 6 752 | `a26bb26934858490633184c4fa3007f8d8aeb96aca4e85d262d45dcde4b2774b` | `45251931ec93d7cac3db887d4fbbe763be6c2053a610d4def553052d1623c407` |

La copie de `entreprises-cibles-dakar` est décrite au §1.

### 4.2 Nouveaux documents

| Fichier | Octets | SHA-256 |
|---|---|---|
| `README.md` | 8 174 | `60ac831762c305daf34a7e1961794762a37cc8f56f1561d0ba0667fb4c3d113b` |
| `SESSIONS/_INDEX.md` | 1 334 | `af27a0ee3ab531dd0ad2fd93b3c9cfc862af14a398f55ab28e242b7e0b35e6d3` |
| `SESSIONS/2026-10-27_resume-session-recherche-emploi.md` | 25 214 | `f6559c886a73e5518d3a87bd9eda7a2938fb38c80225c269d48818cfffce3dac` |
| `DECISIONS/2026-10-27_journal-des-decisions.md` | 8 289 | `0ef978829fe3f1e2e8fc85d8b9a40e50e7881ec7ca6c354a437790d9dd050cd7` |
| `DOCUMENTATION/INSTRUCTIONS-PROJET.md` | 11 517 | `ab3dd79d04d172b0ac14ef119696eb245d645f251001393d608340b8405b048f` |

### 4.3 CV Word et PDF ajoutés (copiés des sorties de la session ; aucun fichier existant écrasé)

| Fichier | Octets | SHA-256 |
|---|---|---|
| `DOCUMENTATION/CV/Dev/General/CV_Exhorte_BABOKA_MBOUMBA_FullStack_IA.docx` | 12 611 | `fb2b2003c1648490f4a693f8f87587a942115a65a42a379454f599d5284e4f72` |
| `DOCUMENTATION/CV/Dev/General/CV_Exhorte_BABOKA_MBOUMBA_FullStack_IA.pdf` | 65 934 | `f990f5b1285e1c96a4f4794043b44a87b281c503438a457c02911732f7ed9ec9` |
| `DOCUMENTATION/CV/Dev/Stage/CV_Exhorte_BABOKA_MBOUMBA_Stage-Backend-Data_Stars-Investment-Group.docx` | 12 709 | `28952ccb3d62346d5cbf12fdd29b2416fb766c2412da04d670f133a0fe7fb956` |
| `DOCUMENTATION/CV/Dev/Stage/CV_Exhorte_BABOKA_MBOUMBA_Stage-Backend-Data_Stars-Investment-Group.pdf` | 65 691 | `9d15d41cca63ebc8340df622368181b2c4c31f5ff1401f2a63c111961cd139a9` |

## 5. Contrôles et limites

- CV Word et PDF : les sept CV par cible et les CV Baamtu, CTIC Dakar, Jàppandal et InTouch (Word et PDF) du dossier ont la même empreinte que les copies produites en session. Le fichier Wizall Money du dossier (Word seulement) est la version retouchée à la main par Exhorte, devenue le modèle général ; la copie de session, plus ancienne et d'un autre style, n'a pas été importée.
- Les notes copiées du Projet gardent leurs anciens chemins dans le texte (`claude/...`, `C:\Ebrain\...`) : la correspondance est dans [[README]]. Le dossier `C:\Ebrain`, connecté à la session, était vide : les chemins `C:\Ebrain\Candidatures\...` cités par les notes n'existent plus.
- Les fichiers Word et PDF du CV GPF Recrutement restent introuvables.
- Non ouverts : `Migration-Internationale`, `11_LIFE_PRIVATE` et les dossiers administratifs, financiers, de migration, de signature et de photos du Drive.
