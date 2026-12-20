---
type: doc
title: "CV par cible — Exhorte BABOKA MBOUMBA (7 fichiers Word, 1 page, ATS)"
kind: "CV source"
project: "[[10_PERSONAL/12_JOB/PROJECT|JOB]]"
created: 2026-10-04
updated: 2026-10-27
source: "Projet claude.ai « job applyer » — claude/cv-par-cible.md (copie du 2026-10-27)"
origin: ai
agent: claude
verified: false
---

# CV par cible — Exhorte BABOKA MBOUMBA (7 fichiers Word, 1 page, ATS)

> **Style des CV (à partir du 2026-10-20)** : tout nouveau CV suit le modèle général décrit dans `claude/modele-cv-style.md` (code : `claude/modele-cv-generateur.md`). Les 7 CV par cible et les CV par entreprise de ce document ont été faits avant cette date, dans l'ancien style (titres bleu marine, coordonnées sans icônes) : on ne les refait pas sans demande de l'utilisateur. Le CV Wizall-Money du dossier Drive « cv stage » est la version retouchée à la main qui sert de modèle.

> Section « CV par entreprise » ajoutée le 2026-10-13. Généré le 2026-10-04 à partir du CV maître (`claude/cv-maitre-fr.md`), de l'audit de profil et des documents du Drive de l'utilisateur (diplôme, relevés, attestations, certificats) ; CV 02 et 06 mis à jour le 2026-10-12 avec quatre dépôts GitHub. Fichiers : `C:\Ebrain\CV_par_cible\` (réenregistrés le 2026-10-12 ; le dossier Ebrain était vide ce jour-là et l'ancien emplacement `02_DOMAINES\Administratif\CV_Lettres_Motivation\CV_par_cible\` n'existait plus). Le CV maître reste la référence pour les compétences ; sa section Formation est antérieure à la vérification du Drive.

## Vérification du 2026-10-12

- Drive : aucun nouveau document utile aux CV depuis le 4 octobre (seuls deux sous-dossiers de lecture, « trading » et « personal developement », ont été créés le 5 octobre).
- GitHub : la page de profil et la liste des dépôts restent illisibles avec les outils de la session (page bloquée aux robots, accès API limité aux dépôts liés à la session, pages `tree/` bloquées). Un dépôt n'est lisible que par son adresse exacte (page principale et README). Dépôts déjà connus : trading-operating-system (38 commits), TontyneApp (11), FinFlow (4), inchangés au 12 octobre.
- L'utilisateur a indiqué quatre autres dépôts le 12 octobre : ils ont été lus (voir ci-dessous). Les CV 02 (Data & IA) et 06 (Startups) ont été mis à jour ; les cinq autres sont inchangés.
- Les dates de commits ne sont pas affichées sur les pages lues : aucune date n'est inscrite sur les CV pour ces projets (« Projet personnel » sans année).

## Dépôts GitHub lus le 2026-10-12 (pages publiques et README)

| Dépôt | Contenu d'après le README | Sur les CV |
|---|---|---|
| exponentvalue-roi (2 commits) | Outil interne d'ExponentValue qui chiffre le ROI d'un projet IA (coûts, bénéfices, VAN, délai de retour, score de faisabilité sur 20), export PDF ; Next.js 16, TypeScript, Tailwind v4, Supabase, Vercel ; accès par mot de passe unique ; démo exponentvalue-roi-app.vercel.app. | Une puce sous ExponentValue (02 et 06), sans lien de démo (accès protégé). |
| HRagentAssistant (2 commits) | Prototype d'assistant RH documentaire en Python (Streamlit, Qdrant, SQLite) : réponses sourcées, citations vérifiées, abstention, détection de conflits entre versions, demandes de congé avec confirmation, rôles employé / RH. README : « plus de 200 tests », évaluation de 36 cas, « prototype, données synthétiques ». Pas de démo en ligne. | Projet sur le CV 02, avec la mention « Prototype · données synthétiques ». |
| medicalAgent (2 commits) | RAG sur PDF médicaux : API FastAPI sur Render, interface statique sur Vercel, embeddings Gemini, index Pinecone, LLM via Groq ; client Streamlit local. Démo medical-agent-taupe.vercel.app (la page charge ; l'API gratuite de Render peut mettre environ une minute à se réveiller). | Projet sur les CV 02 et 06, avec lien de démo. |
| graphrag (4 commits) | Le README ne contient que le titre ; dossiers `AI_Copyright_Governance`, `customers-and-products`, `graph_rag` ; contenu des dossiers illisible (pages bloquées). | Non utilisé : statut à confirmer par l'utilisateur. |

Choix faits dans les CV :

- 02 Data & IA : l'assistant RH et le RAG médical remplacent Trading OS ; la puce sur l'outil ROI remplace la puce push-to-talk ; Tontyn passe à deux puces (assistant IA, architecture) ; Profil mis à jour.
- 06 Startups : RAG médical (avec démo) et puce ROI ajoutés ; Trading OS conservé ; Incogia et Tontyn perdent une puce chacun.
- Non cités faute de confirmation : FastAPI, Streamlit, Qdrant, Pinecone. À ajouter (lignes de compétences et de pile) si l'utilisateur confirme qu'il peut les défendre cinq minutes en entretien.
- Les noms de dépôts contiennent « agent » mais les README décrivent des assistants RAG : les CV parlent d'assistants RAG. Aucun des termes exclus n'apparaît (seules les adresses des dépôts contiennent « agent »).

## Règles appliquées

- Mise en page : modèle général du 2026-10-20 (`claude/modele-cv-style.md`) pour tout nouveau CV ; les CV listés dans ce document sont dans l'ancien style.
- Aucune compétence nouvelle : le vocabulaire est celui du CV maître. Seuls ajouts, tirés des relevés : « Oracle SQL/PL-SQL (cursus) » et BCrypt (déjà utilisé dans Tontyn). Ajouts du 2026-10-12, tirés des README publics : embeddings, recherche vectorielle, Groq comme fournisseur de LLM (déjà présent pour la voix), Render et Vercel (déjà présents).
- Restent exclues, à la demande de l'utilisateur (non défendables en entretien) : Multi-Agent Systems, Agent Orchestration, Human-in-the-Loop, Kubernetes, AI Agents, Tool Calling, Vercel AI SDK. AI Software Architect n'est pas inclus.
- Aucune expérience service client (Majorel, Amazon) dans ces CV de développeur.
- Objectif par défaut : « stage ou alternance » (« stage de pré-embauche ou alternance » pour ESN & public). C'est la dernière phrase du Profil : à remplacer par « stage », « alternance » ou « poste » selon l'offre.
- Anglais déclaré « intermédiaire » (voir points ouverts).

## Faits vérifiés (source : Drive de l'utilisateur)

- **ISI (Groupe ISI), Dakar** : Licence Professionnelle, option Génie Logiciel, année 2025-2026, attestation de réussite du 01/09/2026. Semestre 5 : 14,16/20 ; semestre 6 : 13,57/20 ; moyenne L3 : 13,86/20 ; 60/60 crédits. Mémoire et soutenance : 16/20. Modules : Java avancé, C#, développement mobile, Internet des objets, DevOps (17,3/20), Oracle SQL/PL-SQL, technologies web avancées, entrepreneuriat et design thinking.
- **SUP'INFO Dakar** : L1 2023-2024 (Programmation-Développement, appréciation Bien, attestation du 11/09/2024) ; L2 2024-2025 (moyenne annuelle 14,99/20, mention Bien, 60/60 crédits). Modules L2 : POO Java et C++, C#/.NET, Python, UML, PHP/MySQL, JavaScript, Oracle SQL et PL/SQL, administration Linux et Windows Server, cloud computing.
- **Baccalauréat série C (Mathématiques)**, République du Congo, session de juillet 2020 (mention Passable, non affichée sur les CV).
- **FORCE-N** (Formations ouvertes pour le renforcement des compétences, de l'emploi et de l'entrepreneuriat dans le Numérique ; piloté par l'Université Numérique Cheikh Hamidou Kane et la Mastercard Foundation) : « Intelligence Artificielle pour tous » (août 2024) ; « Traitement des données, niveau 1 » (juillet 2024).
- **Udemy** (certificats de fin de formation) : Java + Spring Boot, Spring MVC et Hibernate (32,5 h, 26/04/2026) ; Node.js (11,5 h, 21/05/2026) ; NumPy, SciPy, Matplotlib et Pandas (6,5 h, 22/05/2026). Non utilisés : HTML5/CSS3/JavaScript pour débutants (11,5 h), JavaScript moderne (3,5 h), Algorithmic Trading sans code (5,5 h), Vibe Coding avec Vercel v0 (1,5 h).
- **Majorel** : certificat de formation initiale du 30/09/2024 (service client), non utilisé.

## Les 7 CV

| Fichier | Cible | Angle |
|---|---|---|
| 01_Fintech | Wave, InTouch, PayDunya, Wizall | Tontyn (2FA, scoring), système bancaire, FinFlow (microfinance). Trading OS retiré faute de place. |
| 01b_Fintech_EN | Wave (offres en anglais) | Même contenu en anglais. Engage à passer l'entretien en anglais. |
| 02_Data-IA | Baamtu et équipes IA/data | Vozel en tête (3 puces + outil ROI), Tontyn (assistant IA), assistant RH documentaire (RAG), RAG médical avec démo ; FORCE-N ×2 et Udemy NumPy/Pandas. Trading OS retiré (mise à jour du 2026-10-12). |
| 03_Telecoms | Orange/Sonatel, Free, Expresso | Java/Spring, microservices, DevOps ; Incogia en tête (CI/CD, Gradle), système bancaire puis Tontyn ; enseignements DevOps, Linux, IoT, mobile. |
| 04_Banques | Ecobank, Société Générale, SUNU Bank, Coris | Sobre ; Projets avant Expérience ; système bancaire, Tontyn, FinFlow ; Oracle (cursus) ; baccalauréat affiché ; pas de Trading OS. |
| 05_ESN-Public | Gaindé 2000, Dakar IT Services, Sénégal Numérique | Polyvalence Java / .NET / PHP / React : Tontyn, FinFlow (PHP), Trading OS (.NET) ; FORCE-N et Udemy ; baccalauréat affiché ; stage de pré-embauche. |
| 06_Startups | CTIC Dakar, Jokkolabs, Orange Digital Center | Fondateur ExponentValue (Vozel 4 puces + outil ROI), Incogia, Tontyn avec démo, RAG médical avec démo, Trading OS (mise à jour du 2026-10-12). |

## CV par entreprise (hors types, générés le 2026-10-12 et le 2026-10-13)

Fichiers Word et PDF, une page, dans `C:\Ebrain\Candidatures\<entreprise>\`. Détails des entreprises : `claude/entreprises-cibles-dakar.md` ; suivi : `claude/suivi-candidatures.md`.

| Fichier | Entreprise | Angle |
|---|---|---|
| Stage-Backend-Data_Stars-Investment-Group | Stars Investment Group (offre du 12 oct.) | Backend et données : API REST, Python, Node.js, bases de données ; scraping non revendiqué. |
| Jappandal-Techinnovation | Jàppandal Techinnovation, Ouakam | TypeScript, React, Next.js, Flutter ; Tontyn comme projet à montrer et expliquer ; stage encadré ou premier poste. |
| Baamtu | Baamtu, avenue Bourguiba | IA et full-stack : assistants RAG (médical, RH), Python, API, Docker ; stage-projet proposé. |
| Stage-6-mois_InTouch-Group | InTouch Group, stage de 6 mois (session 2026) | Backend fintech : API sécurisées (JWT, 2FA), microservices Kafka, CI/CD ; Tontyn, système bancaire, FinFlow. |
| Wizall-Money | Wizall Money, Ngor | Full-stack et mobile : Flutter, backend Android, Tontyn, FinFlow. Version du Drive retouchée à la main le 2026-10-20 : c'est le modèle général de mise en page. |
| CTIC-Dakar_Startups | CTIC Dakar (startups du réseau) | CV 06 Startups, dernière phrase du Profil adaptée. |

Règles propres à ces CV : aucune compétence nouvelle ; la puce de l'assistant RH est la variante sans les chiffres du README (« plus de 200 tests », « 36 cas ») tant que l'utilisateur ne les a pas vérifiés ; aucune mention de disponibilité (non connue) ; noms d'entreprises avec espace insécable pour éviter les coupures de ligne.

## Adapter un CV à une offre (5 minutes)

1. Ligne de titre : reprendre l'intitulé exact de l'offre s'il est proche.
2. Dernière phrase du Profil : « stage », « alternance » ou « poste », et l'entreprise visée.
3. Trois à cinq mots-clés de l'offre qui sont déjà vrais : les placer dans le Profil et en tête de la première ligne de compétences.
4. Ordre des projets : le plus proche de l'offre en premier.
5. Ne jamais ajouter une technologie absente du vocabulaire du CV maître sans que l'utilisateur confirme qu'il peut la défendre.

## Points ouverts

- **Modèle général (CV Wizall retouché)** : titre « LANGUES ET CENTRES D'INTÉRÊ » (T manquant), lien du téléphone en `mailto:` au lieu de `tel:` et « · » en fin de ligne de coordonnées : à corriger dans ce fichier avant tout envoi. Régénérer les 12 autres CV (7 par cible, 5 par entreprise hors Wizall) dans le nouveau style : seulement si l'utilisateur le demande.
- **Technologies des nouveaux dépôts** : FastAPI, Streamlit, Qdrant, Pinecone, non citées sur les CV tant que l'utilisateur n'a pas confirmé qu'il peut les défendre cinq minutes.
- **graphrag** : projet personnel, exercices de formation ou travail en cours ? Le README est vide (titre seul) ; contenu des dossiers illisible.
- **Chiffres du README de HRagentAssistant** : « plus de 200 tests » et « évaluation sur 36 cas » figurent sur le CV 02. À vérifier par l'utilisateur (par exemple `pytest --collect-only`) avant tout envoi.
- **Améliorations GitHub suggérées** : description et topics (vides sur les quatre dépôts), README de graphrag (ou dépôt privé en attendant), mention « pas de données réelles » sur la démo médicale (le README ne décrit ni authentification ni isolation des documents), épingler 4 à 6 dépôts, réveiller l'API de démo (Render gratuit, environ une minute) avant d'envoyer une candidature, éventuellement renommer les dépôts « agent » en « assistant ».
- **Type de contrat** : stage ou alternance par défaut (dernière phrase du Profil) ; « poste » si CDI/CDD.
- **Anglais** : CV maître « intermédiaire », CV Canva « Professionnel », relevé L2 semestre 3 : module d'anglais à environ 6/20 (UE validée par compensation). Valeur retenue : « intermédiaire » tant que non confirmée.
- **Relevé S6** : le texte indique « Autorisé(e) à redoubler » alors que l'attestation confirme le diplôme. À faire clarifier par l'ISI avant d'envoyer ce relevé à un employeur.
- **Dossier « FSS »** (documents de paie 2025, non ouvert) : si c'est un emploi à mettre en avant, indiquer le poste et les dates.
- **CV Canva** (`cv full stavk dev 1.pdf`) : les puces de FinFlow répètent celles du système bancaire (copier-coller) ; ExponentValue, Incogia et Trading OS n'y figurent pas ; « Système bancaire » y est sans Docker. À confirmer si c'est volontaire.
- **Divers** : mois de début d'ExponentValue ; fournisseur IA de Tontyn (Gemini sur les CV récents, DeepSeek dans le portfolio) ; exhorte.dev injoignable lors des vérifications ; pas de dépôt public pour le système bancaire.
- Dossiers du Drive volontairement non ouverts : administratif, finances, migration, signature, photos.
