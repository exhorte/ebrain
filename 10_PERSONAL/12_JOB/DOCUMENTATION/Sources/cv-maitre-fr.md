---
type: doc
title: "CV maître — Exhorte BABOKA MBOUMBA (FR, version ATS)"
kind: "CV source"
project: "[[10_PERSONAL/12_JOB/PROJECT|JOB]]"
created: 2026-10-04
updated: 2026-10-27
source: "Projet claude.ai « job applyer » — claude/cv-maitre-fr.md (copie du 2026-10-27)"
origin: ai
agent: claude
verified: false
---

# CV maître — Exhorte BABOKA MBOUMBA (FR, version ATS)

> Base de référence pour adapter le CV à chaque offre. Fichier Word généré le 2026-09-29 : CV_Exhorte_BABOKA_MBOUMBA_FullStack_IA.docx (1 page, une colonne).
>
> Décisions : Horizon/Finway (tutoriel JavaScript Mastery) et e-commerce retirés ; compétences retirées faute de pouvoir les défendre en entretien (réponse de l'utilisateur) : Multi-Agent Systems, Agent Orchestration, Human-in-the-Loop, Kubernetes — ainsi que AI Agents, Tool Calling, Vercel AI SDK. AI Software Architect (multi-agents) non inclus pour la même raison. RAG conservé (confirmé).
>
> À confirmer : mois de début d'ExponentValue (mis « 2026 ») ; fournisseur IA de Tontyn (Gemini sur le CV du 20/09, DeepSeek dans les versions d'août et le portfolio) ; exhorte.dev ne répondait pas lors des vérifications.
>
> Mise à jour 2026-10-04 : le parcours est vérifié sur les documents du Drive — L1–L2 à SUP'INFO Dakar (2023–2025, mention Bien), Licence Professionnelle en Génie Logiciel obtenue à l'ISI (attestation du 01/09/2026). La section Formation ci-dessous est antérieure à cette vérification ; les 7 CV par cible (`claude/cv-par-cible.md`) l'intègrent.

---

**Exhorte BABOKA MBOUMBA**

**Développeur Full-Stack & IA**

Dakar, Sénégal · [+221 78 711 79 99](tel:+221787117999) · <exhortemboumbaba@gmail.com>

[github.com/exhorte](https://github.com/exhorte) · [linkedin.com/in/exhorte-baboka-boumba](https://www.linkedin.com/in/exhorte-baboka-boumba/) · [exhorte.dev](https://exhorte.dev/)

**PROFIL**

Développeur full-stack et IA, licence en Génie Logiciel (ISI Dakar). Conception d’applications de bout en bout : API REST sécurisées et microservices Java/Spring Boot, interfaces React/Next.js, PostgreSQL, Docker. Intégration de l’IA dans des produits réels : reconnaissance vocale et LLM exécutés en local (Vozel), assistant conversationnel (Tontyn). Fondateur d’ExponentValue ; je recherche un poste de développeur full-stack, software engineer ou AI engineer à Dakar.

**COMPÉTENCES TECHNIQUES**

**IA & LLM :** API LLM (Gemini, DeepSeek, OpenAI), RAG, prompt engineering, LLM local quantifié int4 (ONNX Runtime), reconnaissance vocale (Parakeet-TDT, Groq, Deepgram)

**Langages :** Java, TypeScript, JavaScript, Python, C#, Rust, PHP, SQL, Dart

**Backend :** Spring Boot, Spring Cloud (Gateway, Eureka, Config), .NET, Laravel, Node.js, Django, API REST, microservices, architecture événementielle (Kafka), OAuth2, JWT, 2FA

**Frontend, mobile, desktop :** React, Next.js, Tailwind CSS, shadcn/ui, Flutter, React Native (Expo), Tauri

**Données :** PostgreSQL, MySQL, MongoDB, Redis, SQLite, TimescaleDB, Prisma

**DevOps & outils :** Docker, Docker Compose, CI/CD, Git/GitHub, Linux, Render, Vercel, Supabase

**EXPÉRIENCE PROFESSIONNELLE**

**Fondateur & développeur principal — ExponentValue** 2026 – aujourd’hui

*Produits IA et automatisation pour les PME d’Afrique de l’Ouest.* **Produit phare :** Vozel, dictée vocale desktop pour Windows.

- Application desktop Tauri 2 (Rust) et React/TypeScript (shadcn/ui), SQLite embarqué, suite de tests automatisés.

- Reconnaissance vocale en local (Parakeet-TDT) et option cloud multi-fournisseurs (Groq, OpenAI, Deepgram).

- LLM local Qwen2.5-1.5B quantifié en int4 (ONNX Runtime) ; hallucinations de chiffres corrigées via le décodage.

- Push-to-talk global (hook clavier bas niveau Windows) ; deux bugs bloquants corrigés lors des tests réels.

**Développeur backend mobile — Mission freelance, Incogia Group** févr. 2026 – avr. 2026

- Backend d’une application Android d’e-commerce et d’affiliation publiée sur Google Play (50+ utilisateurs actifs).

- Développement, déploiement, débogage, gestion des builds Gradle et intégration continue (CI/CD).

**PROJETS**

**Tontyn — Plateforme web/mobile sécurisée de gestion des tontines** Projet de fin d’études · 2026

*Java 17 · Spring Boot 3 · React 18 · Flutter · PostgreSQL · Docker · JWT/OTP · Gemini*

Code : [github.com/exhorte/TontyneApp](https://github.com/exhorte/TontyneApp) · Démo : [tontyn-frontend.vercel.app](https://tontyn-frontend.vercel.app)

- Architecture 3-tiers exposant 56 endpoints REST : cycles de cotisation, bénéficiaires, reçus numériques.

- Authentification email + OTP (2FA), JWT et BCrypt ; autorisation par tontine (membre / administrateur).

- Score de fiabilité de paiement, relances et pénalités automatisées, assistant IA ; déployé sur Render et Vercel.

**Trading Operating System — Poste de travail automatisé pour le trading intraday** Projet personnel · en cours

*Next.js · TypeScript · C#/.NET · Python · MQL5 · TimescaleDB* · [github.com/exhorte/trading-operating-system](https://github.com/exhorte/trading-operating-system)

- Cockpit de discipline de trading, sans signaux : backend .NET, observateur MetaTrader 5 en Python, TimescaleDB.

- Outils : taille de position, verrous de séance, kill switch, filtre calendrier économique (API FRED), ticket pré-trade.

**Système bancaire distribué — Architecture microservices** Projet personnel

*Java 21 · Spring Boot · Spring Cloud · Kafka · Redis · PostgreSQL · Docker*

- Microservices d’authentification, clients, comptes et transactions, avec une base PostgreSQL par domaine.

- API Gateway, Eureka, Spring Cloud Config, OAuth2/JWT ; événements Kafka, cache Redis, Docker Compose.

**FinFlow — Gestion de microfinance** Projet académique (L3)

*Laravel 12 · PHP 8.2 · MySQL · Bootstrap · Chart.js* · [github.com/exhorte/FinFlow](https://github.com/exhorte/FinFlow)

- Cycle de vie complet du prêt avec workflow d’approbation multi-étapes et trois rôles (administrateur, agent, membre).

- Échéanciers d’amortissement linéaire et dégressif générés automatiquement ; calcul du portefeuille à risque (PAR 30/60/90).

**FORMATION**

**Licence en Génie Logiciel (Bac+3) — Institut Supérieur d’Informatique (ISI), Dakar** L3 : nov. 2025 – août 2026

*Mémoire : conception et développement d’une plateforme web/mobile sécurisée de gestion des tontines communautaires (Tontyn).*

**LANGUES ET CENTRES D’INTÉRÊT**

**Langues :** français (langue maternelle), anglais (intermédiaire)

**Centres d’intérêt :** course à pied, échecs
