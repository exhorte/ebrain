---
type: doc
title: "Catalogue des créations"
kind: "index"
created: 2026-10-28
updated: 2026-10-28
origin: ai
agent: claude
verified: false
---

# Catalogue des créations

Tout ce que Claude a produit avec Exhorte, classé par catégorie. Le nom de chaque fichier commence par sa catégorie (`CV_`, `MESSAGES_`, `DOCS-PROJET_`, `OUTILS_`, `LETTRE_`). **Statut de tous les CV et messages : préparés, non envoyés.**

## CV (38 fichiers : un `.docx` et un `.pdf` par cible, 19 cibles, une page, modèle général)

### `CV/Tech-Dakar/` - entreprises tech de Dakar
| Cible | Poste visé | Canal lu le 26-28 oct. | Remarque |
|---|---|---|---|
| Jàppandal Techinnovation | Développeur full-stack, bases mobile | email contact@jappandaltech.com | seule offre ouverte adaptée ; paragraphe « difficulté technique » à compléter |
| Baamtu | Développeur IA full-stack (spontanée) | job@baamtu.com | aucune offre affichée ; proposition de stage-projet RAG |
| LAfricaMobile | Développeur backend junior (spontanée) | rh@lafricamobile.com | les postes affichés visent des profils confirmés : pari à faible coût |
| Gaïndé 2000 | Développeur full-stack (spontanée) | formulaire gainde2000.sn/carrieres | « 0 poste disponible » le 26 oct. |
| WEBGRAM | Développeur web et mobile | contact@agencewebgram.com, puis appel | page ancienne (2021) : confirmer l'adresse par téléphone |
| Sen Solution Tech | Développeur full-stack | contact@sensolutiontech.com, WhatsApp | aucune offre affichée ; mission courte proposée |
| ALTEN Sénégal (ajouté l'après-midi du 28 oct.) | Développeur Full Stack orienté IA (stage / junior) | formulaire SmartRecruiters ; message dans `MESSAGES/MESSAGES_2026-10-28_ALTEN-Senegal-formulaire-smartrecruiters.md` | l'offre exige Bac+5 et 2 ans d'expérience : candidature honnête sur le stage ou le poste junior |

### `CV/Banques-Assurances/` - candidatures spontanées (stage de préférence)
UBA Sénégal, BHS, Crédit Mutuel du Sénégal, BOA Sénégal, CBAO, Banque Atlantique Sénégal, Société Générale Sénégal, « banque générique » (autres établissements), Allianz Sénégal, AMSA Assurances. Chance : faible pour toutes ; le détail et les canaux sont dans `MESSAGES/MESSAGES_2026-10-28_banques-assurances-fintech_emploi-ou-stage.md`.

### `CV/Fintech/`
| Cible | Remarque |
|---|---|
| Nixacom (anglais) | emploi de développeur de préférence ; anglais courant exigé par l'annonce |
| Wizall Money | appeler avant de se déplacer ; adresse non confirmée |

## MESSAGES
| Fichier | Contenu |
|---|---|
| `MESSAGES_2026-10-28_entreprises-tech-dakar.md` | corps des emails/formulaires pour les 6 entreprises tech, ordre d'envoi |
| `MESSAGES_2026-10-28_banques-assurances-fintech_emploi-ou-stage.md` | évaluation emploi ou stage cible par cible, canaux vérifiés, modèles de lettre, accroches par entreprise |

## DOCS-PROJET (copies des documents écrits dans le projet claude.ai « job applyer »)
`DOCS-PROJET_candidatures-entreprises-tech-2026-10-28.md`, `DOCS-PROJET_candidatures-banques-assurances-2026-10-28.md`.

## OUTILS
`OUTILS_generateur-cv-docx-js_2026-10-28.zip` : le générateur de CV (docx-js, modules `parts/`, un `build_<cible>.js` par CV, `measure.py` pour mesurer la marge de la page). Pour refaire un CV : copier `parts/c_<cible>.js`, adapter, assembler `top + blocks + c_<cible> + tail`, générer le `.docx`, convertir en PDF avec LibreOffice et vérifier qu'il reste une seule page. Les icônes viennent de `JOB/DOCUMENTATION/Assets/`.
`regenerer-historique.ps1` : régénère les `_HISTORIQUE.md` de tous les dossiers.

## Créations des 27 et 28 oct. déjà rangées dans leur projet
| Fichier | Emplacement |
|---|---|
| CV et lettre Baobab (stage back), CV InTouch Group (stage 6 mois) | `JOB/DOCUMENTATION/Stage/` |
| CV Sonatel (candidature spontanée) | `JOB/DOCUMENTATION/Par-Cible/` |
| CV général FR et EN, sources `cv-general-portfolio.md`, `modele-cv-contenu-general.md` | `JOB/DOCUMENTATION/General/`, `Sources/`, `Modele/` |
| Mise à jour du portfolio (code, archive zip du 28 oct.) | `portfolio/04_code/`, `portfolio/07_releases/` |
| CV Master IA v1 (Campus France), Word + PDF, 2026-10-28 | `ABROAD/CANDIDATURES/2026-Campus-France/Livrables/` |

## CV/Master-Campus-France (28/10)
- `CV_Master-IA_Exhorte-BABOKA-MBOUMBA_v2_2026-10-28.docx` / `.pdf` — CV d'une page pour la candidature de Master IA (Campus France). Copie de travail ; version de référence dans `ABROAD/CANDIDATURES/2026-Campus-France/Livrables/`. Non envoyé.

## Baobab Stage Front-End (29/10)
- `CV/Tech-Dakar/CV_Exhorte_BABOKA_MBOUMBA_Stage-Front-End_Baobab.docx` / `.pdf` — CV d'une page, réf. JD-SDFE2026, date limite 31/10/2026.
- `MESSAGES/MESSAGES_2026-10-29_Baobab-Stage-Front-End.md` — email (objet + corps). Non envoyé ; adresse du destinataire à vérifier sur l'offre.

## The French Bot, alternance (01/11)
- `CV/Tech-Dakar/CV_Exhorte_BABOKA_MBOUMBA_Alternance-Developpeur-Outils-IA_The-French-Bot.docx` / `.pdf` : CV d'une page, orienté outils IA et automatisation.
- `MESSAGES/MESSAGES_2026-11-01_The-French-Bot-alternance.md` : mail + commentaire LinkedIn. Non envoyés.
