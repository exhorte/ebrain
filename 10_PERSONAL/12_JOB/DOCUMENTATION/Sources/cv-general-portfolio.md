---
type: doc
title: "CV général pour le portfolio — texte, sources et choix (27 oct. 2026)"
kind: texte de référence du CV
project: "[[10_PERSONAL/12_JOB/PROJECT|JOB]]"
created: 2026-10-27
updated: 2026-10-27
source: "session du 2026-10-27 (demande : « un CV général à jour que je pourrais rattacher à mon portfolio en ligne »)"
origin: ai
agent: claude-cowork
verified: false
---

# CV général pour le portfolio (27 oct. 2026)

## En bref

CV général, une page A4, au modèle général ([[modele-cv-style]]), en deux versions : **français** (version par défaut) et **anglais**. Le portfolio exhorte.dev et son CV public actuel sont en anglais : c'est la version anglaise qui remplace le fichier du bouton « Download CV » ; la version française sert aux recruteurs de Dakar et aux candidatures. Le contenu part du CV maître ([[cv-maitre-fr]]), avec la formation vérifiée (Licence Professionnelle ISI obtenue, SUP'INFO) et les projets récents ([[cv-par-cible]], CV 02 et 06). Rien n'a été envoyé ni publié : c'est à Exhorte de remplacer le fichier sur son site (le portfolio reste en lecture seule pour l'assistant).

## Fichiers

Dossier `DOCUMENTATION/CV/Dev/General/` :

- `CV_Exhorte_BABOKA_MBOUMBA_General_FR.docx` et `.pdf`
- `CV_Exhorte_BABOKA_MBOUMBA_General_EN.docx` et `.pdf`

Le CV maître du 29 sept. (`CV_Exhorte_BABOKA_MBOUMBA_FullStack_IA`) reste dans le même dossier : il est dans l'ancien style et sa section Formation est antérieure à la vérification.

Pour remplacer le CV public : copier le PDF anglais sous le nom `cv-exhorte-mboumba.pdf` dans `public/` du dépôt portfolio (c'est le chemin du bouton « Download CV » lu le 27 oct. : `https://exhorte.dev/cv-exhorte-mboumba.pdf`).

Contrôles faits le 27 oct. : une page dans la variante de contrôle aux hauteurs de ligne de Word (réserve de 20 pt en bas ; le fichier Wizall retouché par Exhorte est à 8 pt) et dans LibreOffice ; `validate.py` réussi pour les deux .docx ; dix liens actifs dans chaque PDF (`tel:`, `mailto:`, LinkedIn, GitHub, site, trois dépôts, deux démos) ; polices intégrées, texte sélectionnable, ordre de lecture correct pour un logiciel de tri (ATS) ; aucun terme exclu. Les dépôts HRagentAssistant, medicalAgent et TontyneApp sont publics et les deux démos répondent (lus le 27 oct.).

## Choix faits (sans poser de question, à corriger sur demande)

| Sujet | Choix | Raison |
|---|---|---|
| Langue | Deux versions, français et anglais | Le portfolio et son CV sont en anglais ; la règle du projet est le français par défaut. |
| Coordonnées | Celles du modèle : Dakar, téléphone, e-mail, GitHub, LinkedIn, site | Le CV public actuel affiche déjà téléphone et e-mail ; le portfolio, lui, ne montre que l'e-mail. Une variante sans téléphone se génère sur demande ([[modele-cv-contenu-general]], §8). |
| Licence 4 | Non mentionnée | Programme et établissement inconnus (D19) ; rien n'est supposé. La ligne s'ajoutera en tête de Formation dès qu'ils sont connus. |
| Formation | Licence Professionnelle en Génie Logiciel, ISI (2025–2026, diplôme obtenu, mémoire 16/20) ; Licence 1 et 2, SUP'INFO (2023–2025, mention Bien) | Faits vérifiés sur le Drive ([[cv-par-cible]]). Le CV public actuel dit « Bachelor's Degree in Software Engineering, 10/2023 – 08/2026, ISI » : à corriger. |
| Dernière phrase du Profil | « premier poste ou stage encadré, à Dakar » | Route hybride de [[strategie-candidature-par-type]] (§7) ; aucune disponibilité ; « freelance » non repris (non tranché, voir D-pending du journal). |
| Projets retenus | Tontyn (avec code et démo) ; assistants RAG RH et médical (avec démo) ; système bancaire distribué | Les trois projets que le recruteur peut vérifier ou qui portent la compétence Java/Spring en microservices. |
| Projets non repris | Trading OS, FinFlow | Trading OS : dépôt privé, lien cassé, et place (une page). FinFlow : place. Ils restent sur GitHub et le portfolio ; à ajouter sur demande (Trading OS dès que le dépôt repasse en public). |
| Assistants RAG | Une ligne de pile par projet, sur une même ligne séparées par une barre verticale (« RH : … », « Médical : … ») | Ne pas attribuer à l'un la technologie de l'autre : l'assistant RH utilise SQLite et un LLM en option (Groq) ; le RAG médical, les embeddings Gemini, Groq, Render et Vercel. |
| Termes exclus | Absents | Multi-Agent Systems, Agent Orchestration, Human-in-the-Loop, Kubernetes, AI Agents, Tool Calling, Vercel AI SDK, AI Software Architect ; FastAPI, Streamlit, Qdrant, Pinecone, LangChain, LangGraph non confirmés ; aucun chiffre du README de HRagentAssistant ; scraping non revendiqué. |
| Titre | « Développeur Full-Stack & IA — Spring Boot, React/Next.js, LLM et RAG » ; en anglais « Full-Stack & AI Developer » | Intitulé du CV maître ; le portfolio dit « Software Developer », GitHub « Full-Stack & AI Engineer ». |
| PDF | Produit à partir de la variante de contrôle (interlignes exacts de Word) ; Word livré en interligne 1,15 | Le PDF reproduit la mise en page vue dans Word ; converti tel quel par LibreOffice, le Word donne un en-tête plus aéré. |

## Texte — version française

Texte extrait des CV : les puces sont affichées par « - ». Dans le CV, la date de chaque entrée est alignée à droite, la ligne de pile technique est en italique gris et les liens sont en bleu.

```text
Exhorte BABOKA MBOUMBA
Développeur Full-Stack & IA — Spring Boot, React/Next.js, LLM et RAG
Dakar, Sénégal +221 78 711 79 99 exhortemboumbaba@gmail.com github.com/exhorte
linkedin.com/in/exhorte-baboka-boumba exhorte.dev
PROFIL
Développeur full-stack et IA, titulaire d’une Licence Professionnelle en Génie Logiciel (ISI Dakar). Je conçois des applications de bout en bout (microservices Java/Spring Boot, React/Next.js, PostgreSQL) et j’intègre l’IA dans des produits réels : reconnaissance vocale et LLM en local (Vozel), assistants RAG sourcés. Je recherche un premier poste ou un stage encadré, à Dakar.
COMPÉTENCES TECHNIQUES
IA & LLM : API LLM (Gemini, DeepSeek, OpenAI), RAG, prompt engineering, LLM local (ONNX Runtime), reconnaissance vocale
Langages : Java, TypeScript, JavaScript, Python, C#, Rust, PHP, SQL, Dart
Backend : Spring Boot, Spring Cloud, .NET, Laravel, Node.js, Django, API REST, microservices, Kafka, OAuth2, JWT, 2FA
Frontend, mobile, desktop : React, Next.js, Tailwind CSS, shadcn/ui, Flutter, React Native (Expo), Tauri
Données : PostgreSQL, MySQL, MongoDB, Redis, SQLite, TimescaleDB, Prisma
DevOps & outils : Docker, Docker Compose, CI/CD, Git/GitHub, Linux, Render, Vercel, Supabase
EXPÉRIENCE PROFESSIONNELLE
Fondateur & développeur principal — ExponentValue 2026 – aujourd’hui
Produits IA et automatisation pour les PME d’Afrique de l’Ouest. Produit phare : Vozel, dictée vocale desktop pour Windows.
- Application desktop Tauri 2 (Rust) et React/TypeScript (shadcn/ui), SQLite embarqué, suite de tests automatisés.
- Reconnaissance vocale en local (Parakeet-TDT) et option cloud multi-fournisseurs (Groq, OpenAI, Deepgram).
- LLM local Qwen2.5-1.5B quantifié en int4 (ONNX Runtime) ; hallucinations de chiffres corrigées via le décodage.
- Outil interne de chiffrage du ROI de projets IA (VAN, délai de retour, faisabilité), export PDF ; Next.js, Supabase.
Développeur backend mobile — Mission freelance, Incogia Group févr. 2026 – avr. 2026
- Backend d’une application Android d’e-commerce et d’affiliation publiée sur Google Play (50+ utilisateurs actifs).
- Développement, déploiement, débogage, gestion des builds Gradle et intégration continue (CI/CD).
PROJETS
Tontyn — Plateforme web/mobile sécurisée de gestion des tontines Projet de fin d’études · 2026
Java 17 · Spring Boot 3 · React 18 · Flutter · PostgreSQL · Docker · JWT/OTP · Gemini
Code : github.com/exhorte/TontyneApp | Démo : tontyn-frontend.vercel.app
- Architecture 3-tiers exposant 56 endpoints REST : cycles de cotisation, bénéficiaires, reçus numériques.
- Authentification email + OTP (2FA), JWT et BCrypt ; score de fiabilité de paiement, relances et pénalités, assistant IA.
Assistants RAG sur documents — RH et médical Projets personnels
RH : Python · SQLite · LLM en option (Groq) | Médical : Python · embeddings Gemini · LLM via Groq · Render · Vercel
Code : github.com/exhorte/HRagentAssistant · github.com/exhorte/medicalAgent | Démo : medical-agent-taupe.vercel.app
- Assistant RH (prototype, données synthétiques) : citations vérifiées, abstention si les documents sont insuffisants.
- RAG médical : ingestion de PDF, recherche vectorielle, réponses limitées aux documents fournis, avec sources.
Système bancaire distribué — Architecture microservices Projet personnel
Java 21 · Spring Boot · Spring Cloud · Kafka · Redis · PostgreSQL · Docker
- Microservices d’authentification, clients, comptes et transactions (une base par domaine) ; API Gateway, OAuth2/JWT.
FORMATION
Licence Professionnelle en Génie Logiciel (Bac+3) — Institut Supérieur d’Informatique (ISI), Dakar 2025 – 2026
Diplôme obtenu · Mémoire sur Tontyn, plateforme web/mobile de gestion des tontines (mémoire et soutenance : 16/20).
Enseignements : Java avancé, C#, développement mobile, Oracle SQL/PL-SQL, technologies web avancées, DevOps.
Licence 1 et 2, Programmation-Développement — SUP’INFO Dakar 2023 – 2025 · mention Bien
FORMATIONS COMPLÉMENTAIRES
Udemy : Java + Spring Boot, Spring MVC et Hibernate (32,5 h, avr. 2026) · Node.js (11,5 h, mai 2026)
FORCE-N : Intelligence Artificielle pour tous (août 2024) · Traitement des données, niveau 1 (juillet 2024)
LANGUES ET CENTRES D’INTÉRÊT
Langues : français (langue maternelle), anglais (intermédiaire) | Centres d’intérêt : course à pied, échecs
```

## Texte — version anglaise

```text
Exhorte BABOKA MBOUMBA
Full-Stack & AI Developer — Spring Boot, React/Next.js, LLMs and RAG
Dakar, Senegal +221 78 711 79 99 exhortemboumbaba@gmail.com github.com/exhorte
linkedin.com/in/exhorte-baboka-boumba exhorte.dev
PROFILE
Full-stack and AI developer (Professional Bachelor’s degree in Software Engineering, ISI Dakar). I design applications end to end (Java/Spring Boot microservices, React/Next.js, PostgreSQL) and bring AI into real products: local speech recognition and LLMs (Vozel), RAG assistants with cited sources. I am looking for a first role or a supervised internship in Dakar.
TECHNICAL SKILLS
AI & LLM: LLM APIs (Gemini, DeepSeek, OpenAI), RAG, prompt engineering, local LLM (ONNX Runtime), speech recognition
Languages: Java, TypeScript, JavaScript, Python, C#, Rust, PHP, SQL, Dart
Backend: Spring Boot, Spring Cloud, .NET, Laravel, Node.js, Django, REST APIs, microservices, Kafka, OAuth2, JWT, 2FA
Frontend, mobile, desktop: React, Next.js, Tailwind CSS, shadcn/ui, Flutter, React Native (Expo), Tauri
Data: PostgreSQL, MySQL, MongoDB, Redis, SQLite, TimescaleDB, Prisma
DevOps & tools: Docker, Docker Compose, CI/CD, Git/GitHub, Linux, Render, Vercel, Supabase
PROFESSIONAL EXPERIENCE
Founder & lead developer — ExponentValue 2026 – present
AI and automation products for West African SMEs. Flagship product: Vozel, a desktop voice-dictation app for Windows.
- Desktop app built with Tauri 2 (Rust) and React/TypeScript (shadcn/ui), embedded SQLite, automated test suite.
- Local speech recognition (Parakeet-TDT) with an optional multi-provider cloud mode (Groq, OpenAI, Deepgram).
- Local Qwen2.5-1.5B LLM quantised to int4 (ONNX Runtime); number hallucinations fixed through decoding.
- Internal tool that estimates the ROI of AI projects (NPV, payback, feasibility), PDF export; Next.js, Supabase.
Mobile backend developer (freelance) — Incogia Group Feb 2026 – Apr 2026
- Backend of an Android e-commerce and affiliate app published on Google Play (50+ active users).
- Development, deployment, debugging, Gradle builds and continuous integration (CI/CD).
PROJECTS
Tontyn — Secure web/mobile platform for managing tontines (savings circles) Final-year project · 2026
Java 17 · Spring Boot 3 · React 18 · Flutter · PostgreSQL · Docker · JWT/OTP · Gemini
Code: github.com/exhorte/TontyneApp | Demo: tontyn-frontend.vercel.app
- 3-tier architecture exposing 56 REST endpoints: contribution cycles, beneficiaries, digital receipts.
- Email + OTP authentication (2FA), JWT and BCrypt; payment reliability score, reminders and penalties, AI assistant.
RAG assistants on documents — HR and medical Personal projects
HR: Python · SQLite · optional LLM (Groq) | Medical: Python · Gemini embeddings · LLM via Groq · Render · Vercel
Code: github.com/exhorte/HRagentAssistant · github.com/exhorte/medicalAgent | Demo: medical-agent-taupe.vercel.app
- HR assistant (prototype, synthetic data): verified citations, abstains when the documents are insufficient.
- Medical RAG: PDF ingestion, vector search, answers limited to the supplied documents, with sources.
Distributed banking system — Microservices architecture Personal project
Java 21 · Spring Boot · Spring Cloud · Kafka · Redis · PostgreSQL · Docker
- Authentication, customer, account and transaction microservices, one database per domain; API Gateway, OAuth2/JWT.
EDUCATION
Professional Bachelor’s degree in Software Engineering (Bac+3) — Institut Supérieur d’Informatique (ISI), Dakar 2025 – 2026
Degree awarded · Thesis on Tontyn, a web/mobile platform for managing tontines (thesis and defence: 16/20).
Coursework: Advanced Java, C#, mobile development, Oracle SQL/PL-SQL, advanced web technologies, DevOps.
Bachelor years 1–2, Programming and Development — SUP’INFO Dakar 2023 – 2025 · mention Bien
ADDITIONAL TRAINING
Udemy: “Java + Spring Boot, Spring MVC et Hibernate” (32.5 h, Apr 2026) · “Node.js” (11.5 h, May 2026)
FORCE-N: “Intelligence Artificielle pour tous” (Aug 2024) · “Traitement des données, niveau 1” (Jul 2024)
LANGUAGES AND INTERESTS
Languages: French (native), English (intermediate) | Interests: running, chess
```

## Vérification des faits (source de chaque ligne)

| Ligne du CV | Source |
|---|---|
| Coordonnées, liens | Modèle général ([[modele-cv-style]]) ; LinkedIn : l'adresse des CV (une seconde adresse figure sur la fiche GitHub, à unifier) |
| Profil, titre | [[cv-maitre-fr]] (Profil), [[cv-par-cible]] (CV 02, 06) ; « premier poste ou stage encadré » : [[strategie-candidature-par-type]] §7 |
| Compétences | Vocabulaire du [[cv-maitre-fr]] ; lignes raccourcies, aucun ajout |
| ExponentValue et Vozel | [[cv-maitre-fr]], CV 02 et 06 ; puce sur l'outil de chiffrage du ROI : CV 02 |
| Incogia Group | [[cv-maitre-fr]] ; le portfolio écrit « Affiliate Mobile Developer, Feb 2026 – Apr 2026 » (même mission) |
| Tontyn | [[cv-maitre-fr]] ; dépôt TontyneApp public (lu le 27 oct.) et démo tontyn-frontend.vercel.app (répond) |
| Assistants RAG | [[cv-par-cible]] (lecture des dépôts le 12 oct.) ; HRagentAssistant : le README cite Python 3.12, Streamlit, Qdrant, SQLite, pytest, Groq ou Portkey en option, Jina en option pour les embeddings (lu le 27 oct.) ; medicalAgent : README « RAG sur PDF médicaux », démo medical-agent-taupe.vercel.app (répond) |
| Système bancaire distribué | [[cv-maitre-fr]] ; aucun dépôt public |
| Formation, certificats | [[cv-par-cible]] (« Faits vérifiés », Drive) |
| Langues, centres d'intérêt | [[cv-maitre-fr]], modèle général ; anglais « intermédiaire » tant que non confirmé |

## À corriger par Exhorte (vitrine, lecture seule pour l'assistant)

Lus le 27 oct. sur exhorte.dev (page en anglais) et sur le PDF public :

1. Le CV public (`cv-exhorte-mboumba.pdf`, cible des deux boutons « Download CV ») : titre « Full-Stack Developer » ; formation « Bachelor's Degree in Software Engineering, 10/2023 – 08/2026, ISI » ; trois projets datés comme des expériences (Horizon — FinTech Platform 05/2026, Full-Stack E-Commerce Platform 07/2026, AI Software Architect — Multi-Agent SaaS Platform 07/2026 – présent) ; compétences que les CV du projet excluent (AI Agents, Multi-Agent Systems, Agent Orchestration, Tool/Function Calling, Human-in-the-Loop, Vercel AI SDK, Kubernetes). À remplacer par la version anglaise ci-dessus ; les autres points P1 de [[github-etat-2026-10-26]] sur ce PDF disparaissent avec lui.
2. Le portfolio : « BSc Software Engineering, 2023 – 2026, In progress, ISI » (les CV disent SUP'INFO 2023–2025, puis ISI 2025–2026 ; ajouter la Licence 4 dès qu'elle est connue) ; la section Skills affiche « Multi-Agent Orchestration », « Agentic Workflows » et « LangChain / LangGraph » (la liste « Currently exploring » peut garder ces sujets : explorer n'affirme pas une compétence) ; carte AI Software Architect (« Multi-agent SaaS… ») ; carte Trading Operating System (dépôt privé : lien non vérifié) ; carte Finway (tutoriel) ; « Open to internships & freelance work » (cohérent avec la Licence 4 si elle est confirmée) ; l'unique expérience s'appelle « Affiliate Mobile Developer » (Incogia group).
3. Écart entre le site et le CV : le portfolio ne mentionne ni ExponentValue ni Vozel, ni les assistants RAG, ni le système bancaire en microservices, qui sont les points forts du CV (le mot RAG n'apparaît que dans « Currently exploring »). Un recruteur qui ouvre le CV puis le site doit retrouver les mêmes éléments : ajouter une carte Vozel / ExponentValue et une carte RAG est la correction la plus utile (mon évaluation).
4. Le contact du portfolio liste aussi X (x.com/exhorte1741) et Instagram (instagram.com/exhortemboumba) : vérifier que les contenus publics conviennent à un recruteur, sinon retirer les liens.

## Points ouverts

- Licence 4 : programme, établissement, dates (puis régénérer, voir [[modele-cv-contenu-general]]).
- Fournisseur IA de Tontyn : « Gemini » sur les CV du projet, « DeepSeek » sur l'ancien CV public ; la ligne de compétences cite les deux (Gemini, DeepSeek, OpenAI).
- Dernière phrase du Profil à adapter par route (stage, premier poste) et par entreprise ; ajouter une disponibilité seulement quand elle est connue.
- Trading OS : repasser le dépôt en public pour l'ajouter au CV, ou le laisser hors du CV général.
- Anglais « intermédiaire » : à confirmer.

## Régénérer ou adapter

Procédure, code du contenu et pièges rencontrés : [[modele-cv-contenu-general]] (générateur : [[modele-cv-generateur]]). Pour une version sans téléphone, une ligne de Formation en plus ou un autre ordre de projets, modifier le bloc de contenu puis suivre la procédure de contrôle (une page, réserve d'au moins 7 pt).
