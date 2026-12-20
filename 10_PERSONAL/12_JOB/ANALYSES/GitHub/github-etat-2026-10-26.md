---
type: doc
title: "GitHub exhorte — état au 2026-10-26 (relecture après celle du 20 oct.)"
kind: "analyse GitHub"
project: "[[10_PERSONAL/12_JOB/PROJECT|JOB]]"
created: 2026-10-26
updated: 2026-10-27
source: "Projet claude.ai « job applyer » — claude/github-etat-2026-10-26.md (copie du 2026-10-27)"
origin: ai
agent: claude
verified: false
---

# GitHub exhorte — état au 2026-10-26 (relecture après celle du 20 oct.)

Méthode : lecture seule dans le Chrome connecté de l'utilisateur (profil, listes de dépôts, READMEs, graphe de contributions), puis lecture web de exhorte.dev, du CV PDF publié sur ce site et de exponentvalue.com. Rien n'a été modifié, envoyé ni publié.

Contexte donné le 26 oct. : « cette année je suis en licence 4 de … » (message coupé : programme, établissement et dates inconnus). Rien n'est supposé sur ce point.

## 1. Verdict

Le profil GitHub a progressé depuis le 20 oct. : README de profil réécrit, nouveaux dépôts publics (jobArt surtout, puis ChurnLens et FraudLens), READMEs qui disent leurs limites (HRagentAssistant, jobArt, medicalAgent, exponentvalue-roi), activité en hausse. Le risque principal n'est plus sur GitHub mais autour : le CV PDF public de exhorte.dev et le portfolio disent encore ce que les CV du projet ont retiré, et le README de profil présente AI Software Architect comme une plateforme multi-agents alors que le README du dépôt dit que ce n'est pas livré. Un recruteur peut recouper cela en deux minutes.

## 2. Chiffres du 26 oct.

- 71 dépôts : 55 publics (dont 2 archivés, projetmvc et projetsjs, et 1 fork, Github-Profile-Readme-Logos) et 16 privés (dont trading-operating-system, ebrain-dasboard, ML_scratch).
- 497 contributions sur 12 mois : janv.–juin 2026 : 123 (13 à 26 par mois) ; juil. 90, août 108, sept. 87, oct. 76, soit 361 (environ 73 % du total) ; nov.–déc. 2025 : 13.
- 2 followers, 7 comptes suivis ; succès affichés : Pull Shark et YOLO.
- Épinglés (5) : TontyneApp, vozelwebsite, ai-software-architect, HRagentAssistant, medicalAgent.
- Fiche : nom « Exhorte Mboumba », bio « Full-Stack & AI Engineer · Java/Spring · Next.js · Python · Rust » (inchangée), Dakar, site exhorte.dev, statut « Focusing ».
- 67 dépôts sur 71 n'ont pas de description dans la liste (seuls projetsjs, Reservio.github.io, Github-Profile-Readme-Logos et Learning-Github en ont une). Les pages de graphrag, graphrag-master et oralec confirment « No description, website, or topics provided ».

## 3. Ce qui a changé depuis le 20 oct.

Améliorations :

- README de profil réécrit (anglais) : titre « Software Engineer · AI Engineer · Intelligent Systems Builder », quatre projets avec leur pile, principes d'ingénierie, liens. Ont disparu : la ligne « BSc … ISI (2023–2026) », « Open to internships and freelance work » et la mention du Vercel AI SDK.
- Présents le 26 oct. et absents de la liste du 20 oct. (qui ne couvrait que la première page) : jobArt, ChurnLens, FraudLens, algoPaperTradingSystem, elron, portfolio, exponent.com (publics) ; ebrain-dasboard, ML_scratch (privés).
- Quatre noms de la liste du 20 oct. n'existent plus : nutrispark, leanvide, exponentvalue_website, exhorteportfolio. Supprimés ou renommés ; portfolio et exponent.com sont peut-être les nouveaux noms des deux derniers (à confirmer).
- trading-operating-system : toujours privé.

Inchangé : bio, aucune description ni topics sur les dépôts récents, vozelwebsite épinglé à la place de vozel, plusieurs dépôts d'exercice en tête de la liste publique.

## 4. Ce qu'un recruteur peut recouper (priorités)

### P1 — avant tout envoi

1. **CV PDF public = ancien modèle.** Lu le 26 oct. sur exhorte.dev/cv-exhorte-mboumba.pdf (lecture automatique, à vérifier en ouvrant le lien) : titre « Full-Stack Developer » ; expérience « AI Software Architect — Multi-Agent SaaS Platform, 07/2026 – present », sans employeur, avec une puce sur un « orchestration runtime with schema-validated shared memory » ; compétences « Kubernetes », « Human-in-the-Loop », « Tool/Function Calling », « AI Agents », « Multi-Agent Systems », « Agent Orchestration », « Multi-LLM Systems », « Vercel AI SDK » ; projets Horizon (tutoriel) et plateforme e-commerce ; Tontyn avec « API DeepSeek ». Les compétences et le poste ont été écartés des CV du projet faute de pouvoir les défendre ; Horizon et l'e-commerce ont été retirés du CV maître. À remplacer par le CV maître régénéré dans le modèle général, sur le site et dans le dépôt portfolio (public/cv-exhorte-mboumba.pdf).
2. **Portfolio exhorte.dev** (lu le 26 oct.) : formation « BSc Software Engineering (Licence en génie logiciel), ISI, 2023 – 2026, en cours » (les CV : SUP'INFO 2023–2025, puis Licence Professionnelle ISI, attestation du 01/09/2026) ; compétences « Multi-Agent Orchestration », « Agentic Workflows », « LangChain / LangGraph » ; projets AI Software Architect (« SaaS multi-agents »), Trading Operating System (dépôt privé : si la carte renvoie vers GitHub, le lien ne s'ouvre pas ; lien non vérifié) et Finway (tutoriel retiré des CV).
3. **AI Software Architect.** Le README de profil (« A multi-agent platform designed to… », badge « AI Agents »), le portfolio et le CV PDF disent multi-agents. Le README du dépôt décrit la cible au présent en haut de page, puis écrit en bas, section Status : « Phase 0 (foundations of the agent system) is complete; the platform currently ships the inherited collaborative-canvas foundation with single-task AI generation », et « multi-LLM planned ». Un lecteur qui s'arrête au haut du README croit que c'est livré ; un lecteur qui va jusqu'au bas voit l'écart avec le CV. « Inherited » : préciser d'où vient cette base (modèle tiers, projet antérieur ?) et ce que tu as écrit toi-même, pour pouvoir le dire en entretien.
4. **Deux adresses LinkedIn.** Fiche GitHub : linkedin.com/in/exhorte-baboka-mboumba-627885299. README de profil, portfolio, CV PDF et CV maître : linkedin.com/in/exhorte-baboka-boumba. Les deux s'ouvrent avec le titre « Exhorte BABOKA MBOUMBA | LinkedIn » ; je n'ai pas comparé leur contenu. Garder une seule adresse partout.
5. **Trading OS privé mais cité.** Le CV maître donne le lien github.com/exhorte/trading-operating-system, privé depuis avant le 20 oct. ; Trading OS figure aussi sur les CV 05 ESN-Public et 06 Startups (lien non vérifié sur ces deux CV), et sur le portfolio. Soit le repasser en public, soit retirer le lien et écrire « code privé, démonstration sur demande ».
6. **Formation / Licence 4.** À ajouter partout (CV, LinkedIn, portfolio, une ligne du README de profil) dès que le programme et l'établissement sont connus. Voir §6.

### P2 — cette semaine

7. **Épingles et cartes.** vozelwebsite (site vitrine) est épinglé à la place de vozel (l'application) ; le README de profil cite « Tontyn » sans lien alors que le dépôt s'appelle TontyneApp ; les cinq épingles (TontyneApp, vozelwebsite, ai-software-architect, HRagentAssistant, medicalAgent) ne reprennent pas les quatre cartes du README (AI Software Architect, Vozel, HRagentAssistant, Tontyn).
8. **Descriptions, topics, sites de démo.** Voir §2 et §7.3. Renseigner aussi le champ Website des dépôts déployés (Tontyn : tontyn-frontend.vercel.app).
9. **Champs de la fiche.** Lien Medium = medium.com (page d'accueil, pas un profil) ; la fiche affiche « exhorte · Portfolio » (champ pronoms rempli avec « Portfolio ») ; entreprise « brainy » (inconnue du projet) ; compte X @exhorte1741 affiché.
10. **ExponentValue.** Le README de profil et le CV maître pointent vers exponentvalue.com : site commercial réel (« systèmes d'agents IA gouvernés » pour PME et ETI francophones, validation humaine avant les actions critiques, cinq offres), dont la page d'accueil et la page Company ne nomment personne (« one founder, several AI agents ») et ne citent ni Exhorte, ni Vozel, ni Mboumba ; des compteurs de la page d'accueil semblent afficher « 0 ». Le CV dit « Fondateur … produit phare : Vozel ». Un recruteur qui clique ne trouve pas le lien entre toi et ce site, et l'offre décrite (agents, validation humaine) touche aux compétences retirées du CV : prévoir la réponse en entretien.
11. **jobArt.** Le README signale lui-même deux points : Emploi Dakar interdit l'extraction hors « usage personnel et privé » (connecteur « à valider ou à désactiver ») et backend/tests/fixtures contient des extraits de pages tierces. À trancher avant d'épingler ou de présenter le dépôt.
12. **READMEs vides.** oralec (aucun), graphrag (titre seul), graphrag-master (README sans contenu visible), alors que « GraphRAG » figure dans « Current Focus » du README de profil.
13. **Trois noms autour de la dictée vocale.** Fluent (C#/.NET 10, un seul commit « Initial commit: Fluent project » le 24 juil. 2026, README qui note « do not treat the current worktree as clean »), Vozel (Tauri 2/Rust/React), oralec (dossiers 01_search … 06_logos_icons ; rapprochement à confirmer avec les chemins ../01_Recherche et ../02_Plan_Projet que le README de vozel cite et qui ne sont pas dans son dépôt). Dire en une ligne dans chaque README lequel est le produit et lequel est l'historique.
14. **Traces d'assistance IA visibles.** Contributeur « claude » sur TontyneApp, coauteur Copilot sur graphrag et graphrag-master, CLAUDE.md ou .claude/ dans jobArt, ai-software-architect et Fluent. Courant en 2026 s'il est assumé : préparer en trois phrases ce que tu spécifies, relis, testes et décides toi-même.
15. **Secrets.** Je n'ai pas cherché de secrets dans l'historique des dépôts publics (clés de fournisseurs IA, Stripe, Supabase, Clerk…). Activer le secret scanning de GitHub (Settings > Code security) ou passer gitleaks avant de diffuser le profil.
16. **Capture d'écran.** Je n'ai lu que le texte des READMEs : vérifier qu'une capture ou un GIF figure en tête de ceux des cinq dépôts mis en avant.

### P3 — rangement

17. **Exercices et tutoriels** (d'après leurs noms et langages, non relus aujourd'hui) : Introduction (labo GH-200), banckway et finway (même tutoriel Finway), MovieFlix, twinflix, todo-app-react, Todo-app-react-REST-API, habit-tracker-app, react-chatbot, freeform, e_com, space-room, banking, MeteoWorld, meteo_app_l3_gl_g1, manage-product-django, authen-django, crud_springboot, crud_laravel, app-C-, pythonProject, Learning-Github, Github-Profile-Readme-Logos (fork). Les archiver (réversible) ou les passer en privé. FinFlow reste utile : le CV maître le cite (projet L3).
18. **exponentvalue-roi.** Le README contient l'URL du tableau de bord Supabase avec la référence du projet : inutile publiquement, à retirer.
19. **Langue.** README de profil et de Fryle en anglais ; READMEs de medicalAgent, ai_native_projects, exponentvalue-roi, vozel en français ; cibles prioritaires = Dakar. Décider d'une règle (français pour Dakar, anglais pour l'international, ou deux lignes bilingues en tête du profil).
20. **Intitulé Incogia.** Portfolio : « Affiliate Mobile Developer » ; CV maître : « Développeur backend mobile — Mission freelance ». Même mission, choisir une formulation.

## 5. Lecture dépôt par dépôt (lus le 26 oct. sauf mention)

### Preuves solides

- **HRagentAssistant** (Python ≥ 3.12, prototype local). Assistant RH documentaire (RAG sourcé), demande de congé et transfert aux RH. Le pyproject montre LangChain réellement utilisé (langchain-core, text-splitters, Qdrant, Groq, OpenAI), qdrant-client, Streamlit, pypdf, python-docx, pytest avec marqueurs « security » et « integration ». README honnête (prototype, tests, sécurité) ; il annonce 200+ tests et 36 cas : chiffres non recomptés. Cohérent avec la carte du README de profil. À épingler.
- **jobArt** (ex-JobRadar, renommé le 22/10/2026). Veille d'offres, Sénégal d'abord : 10 connecteurs réels (Emploi Dakar, Emploi Sénégal, Africarrières, SenJob, ConcourSN, Expat-Dakar, Remote4Africa, Himalayas, Remote OK, Wave), déduplication à 4 niveaux, score /100 explicable, veille automatique. FastAPI, Alembic, PostgreSQL, Next.js, Docker Compose, 249 tests backend annoncés (non relancés). Section « Limites connues » très franche. Point d'attention : voir P2-11. Montre aussi une compétence de collecte de données que le projet jugeait absente le 12 oct. (à confirmer avec l'utilisateur avant tout usage sur un CV).
- **exponentvalue-roi.** Calculateur de ROI pour projets IA (coûts, bénéfices, ROI, VAN, payback, score de faisabilité, export PDF). Next.js 16, TypeScript, Tailwind v4, Supabase (RLS activé, clé service_role côté serveur), react-hook-form + zod, Recharts, @react-pdf/renderer ; moteur de calcul pur recalculé en direct côté client ; script smoke-test. README très structuré ; « outil interne » avec portail à mot de passe unique. Point d'attention : P3-18.
- **Fryle.** Boutique de démonstration (22 produits) : Next.js, React 19, Tailwind v4, shadcn/ui, PostgreSQL + Prisma, Stripe Checkout avec webhooks, PostgreSQL local par Docker, tests d'intégration (npm test), docs/stripe.md. README en anglais.
- **TontyneApp** (public, 23 commits au total, contributeurs exhorte et claude, licence « all rights reserved », démo tontyn-frontend.vercel.app). Spring Boot, PostgreSQL, React, Flutter, authentification JWT et 2FA. Aucune description ni topics. Fournisseur IA toujours à confirmer (le CV PDF public dit DeepSeek, le CV maître dit Gemini).
- **medicalAgent.** Assistant RAG qui ne répond qu'à partir des PDF médicaux téléversés : API FastAPI sur Render, front statique sur Vercel, embeddings Google Gemini, Pinecone, LLM Groq, client Streamlit pour le développement local ; routes et variables d'environnement documentées ; avertissement « ni avis médical ni diagnostic ». Épinglé.
- **vozel.** Application Windows de dictée (Tauri 2, Rust, React/TypeScript, shadcn/ui) ; reconnaissance locale Parakeet-TDT (ONNX INT8) ou whisper.cpp selon benchmark, cloud multi-fournisseurs en option, SQLite, nettoyage par LLM local quantifié ; ARCHITECTURE.md et PROGRESS.md. Le README de profil le présente fidèlement. Les liens vers ../01_Recherche et ../02_Plan_Projet ne mènent nulle part dans ce dépôt.

### À reformuler ou à documenter

- **ai-software-architect** : voir P1-3. Pile : Next.js 16, React 19, Tailwind v4, Clerk, Prisma 7 + PostgreSQL, Liveblocks + React Flow, Trigger.dev v4, Vercel Blob, Gemini via Vercel AI SDK. « Working title — final product name TBD ».
- **Fluent** : voir P2-13. Application Windows locale de dictée française (transcription locale, réécriture par profil, insertion sécurisée), phase « 07B », workflow Claude Code détaillé dans le README.
- **ai_native_projects** : exercices LangChain / LangGraph (classification d'intention, RAG en mémoire, confirmation avant toute modification de code), README « projet expérimental et pédagogique » : honnête ; c'est le dépôt public qui illustre le plus directement les termes « agents » du README de profil, au niveau exercice.
- **graphrag** (4 commits, 2 sept.–10 oct., coauteur Copilot ; dossiers AI_Copyright_Governance, customers-and-products, graph_rag ; messages « Created using Colab ») et **graphrag-master** (3 commits, 13–15 oct., coauteur Copilot, notebook d'ingestion « order graph ») : origine du code non précisée, README vide ou titre seul.
- **oralec** : 4 commits, aucun README, six dossiers numérotés, TypeScript.
- **vozelwebsite** (épinglé), **exponent.com** (gabarit/placeholder d'après la lecture du 26 oct.), **portfolio** (source du site, contient le CV PDF public).

### Dérivés ou exercices à situer

- **ChurnLens** (Python, licence MIT) : README « builds on » le projet MIT infabuilds/customer-churn-prediction, fichier NOTICE : l'attribution est présente. scikit-learn, Streamlit, FastAPI. À préciser : ce qui est de toi.
- **FraudLens** (notebook : XGBoost, SMOTE, joblib) : données et origine à préciser.
- **algoPaperTradingSystem** (Python, Django), **elron** (TypeScript, prototype logistique) : lus le 26 oct., sans enjeu de cohérence ; elron peut servir d'accroche pour les startups de logistique (Chargel).
- **claude_skills_plugins**, **banckway**, **finway** : lus le 20 oct. (voir ce document-là). **Introduction** : labo GH-200 (quiz Node.js en ligne de commande, à compléter par une GitHub Action), lu le 26 oct. ; voir P3-17.

Non relus : les 28 dépôts publics des pages 2 et 3 de la liste, ainsi que JEE_EJB_spring_MVC_spring_boot et habit-tracker-app (jugés sur leur nom) ; les 16 dépôts privés ne sont pas visibles par un recruteur.

## 6. Licence 4 — ce que cela change (conditionnel)

Constat : aucune page GitHub ne mentionne la Licence 4 ; le portfolio dit « 2023 – 2026, en cours » ; le CV PDF public dit « 10/2023 – 08/2026 » ; les CV du projet disent L1–L2 SUP'INFO puis Licence Professionnelle ISI obtenue (attestation du 01/09/2026).

Si l'inscription en Licence 4 est confirmée :

- La ligne Formation des CV, de LinkedIn et du portfolio devient « Licence 4 [programme] — [établissement], 2026–2027 (en cours) », au-dessus de la Licence en Génie Logiciel (ISI). Programme et établissement à fournir.
- Le point ouvert du suivi (« convention de stage après le diplôme ») peut tomber : l'établissement d'inscription peut délivrer la convention, sous réserve de sa politique, de la période et de la durée autorisées. À demander à l'établissement.
- Les cibles « stage » de la stratégie du 21 oct. (InTouch stage de 6 mois, Yas Sénégal stages publiés le 19 sept., Stars) deviennent mieux alignées avec le statut ; le plan emploi/mission reste valable pour les petites structures.
- « Open to internships & freelance work » (portfolio) devient cohérent avec ce statut ; à décider : le garder au portfolio et le remettre en une ligne dans le README de profil, ou le retirer du portfolio pour s'aligner sur le README actuel.
- L'activité GitHub de juillet à octobre soutient le récit « projets menés en autonomie en parallèle des études ».

Non supposé : le programme, l'établissement (ISI ou autre), les dates, l'existence et les conditions d'une convention.

## 7. Textes prêts à copier (à valider avant de publier)

Aucun terme exclu des CV n'apparaît dans les propositions ci-dessous. Les éléments entre crochets dépendent d'une confirmation de l'utilisateur.

### 7.1 README de profil (anglais) — passages à remplacer

Introduction, second paragraphe :

> My work spans full-stack engineering, LLM-based applications (RAG), business automation, and knowledge-based systems — from problem analysis and architecture to implementation and testing.

Pile technique :

```
Languages: TypeScript, Python, Java, Rust, C#
Frontend & Mobile: React, Next.js, Flutter, Tauri
Backend: Spring Boot, REST APIs [, FastAPI]
AI Engineering: LLM APIs, RAG [, LangChain] [LangGraph : seulement avec la mention « learning »]
Data: PostgreSQL, SQLite [, Qdrant, Pinecone]
Infrastructure & Testing: Docker, Git, pytest, Vitest [JUnit seulement si tes projets Java ont des tests]
```

Current Focus :

> Reliable LLM applications (RAG, evaluation, security tests) · Business automation · Software architecture

Ligne de statut (après confirmation de la Licence 4 ; le choix de mentionner les stages t'appartient) :

> Currently: Licence 4 — [programme], [établissement] (2026–2027). [Open to internships.]

Quatrième carte, option recommandée : retirer la carte AI Software Architect et la dépingler tant que le dépôt n'est pas aligné, et mettre à la place :

> **jobArt** — job-watch tool for Senegal. Collects public job listings from 10 sources, removes duplicates and scores each offer against editable search profiles; respects robots.txt. `FastAPI` `Next.js` `PostgreSQL` `Docker`

(à ne publier qu'après la décision sur le connecteur Emploi Dakar, P2-11.)

Option si tu gardes AI Software Architect :

> **AI Software Architect** (prototype in progress). Platform that aims to turn project requirements into structured engineering deliverables (architecture diagrams, API designs, data models, roadmaps). Today: collaborative canvas and single-task AI generation; the full pipeline is specified but not built yet. `Next.js` `TypeScript` `PostgreSQL` `Prisma`

### 7.2 Ligne à placer tout en haut du README de ai-software-architect

> Status: prototype. Today the platform ships a collaborative canvas and single-task AI generation; the full pipeline described below is the target, not the current state.

### 7.3 Descriptions et topics proposés (français, à relire)

- HRagentAssistant : « Assistant RH documentaire (RAG sourcé), demande de congé et transfert aux RH — prototype local testé. » Topics : rag, python, langchain, qdrant, streamlit, pytest.
- medicalAgent : « Assistant RAG qui répond uniquement à partir de PDF médicaux téléversés — API FastAPI (Render), front statique (Vercel), Pinecone. » Topics : rag, fastapi, pinecone, streamlit, python. Website : medical-agent-taupe.vercel.app (démo citée sur les CV 02 et 06).
- exponentvalue-roi : « Calculateur de ROI pour projets IA : business case chiffré (ROI, VAN, payback) avec export PDF — Next.js 16, Supabase. » Topics : nextjs, typescript, supabase, tailwindcss, zod.
- TontyneApp : « Plateforme web et mobile de gestion de tontines — Spring Boot, PostgreSQL, React, Flutter, authentification JWT et 2FA. » Topics : spring-boot, java, react, flutter, postgresql, jwt. Website : tontyn-frontend.vercel.app.
- vozel : « Application Windows de dictée vocale (Tauri 2, Rust, React) : reconnaissance locale (Parakeet-TDT, ONNX), cloud en option. » Topics : tauri, rust, react, typescript, onnx, speech-recognition.
- Fryle : « Boutique de démonstration : Next.js, Prisma, PostgreSQL, Stripe Checkout (webhooks), tests d'intégration. » Topics : nextjs, prisma, postgresql, stripe, typescript.
- jobArt : « Veille personnelle d'offres d'emploi (Sénégal d'abord) : collecte de sources publiques, déduplication, score explicable. » Topics : fastapi, nextjs, postgresql, docker, alembic, python.
- ai_native_projects : « Exercices LangChain / LangGraph : classification d'intention, RAG en mémoire, confirmation avant toute modification de code (pédagogique). » Topics : langchain, langgraph, python, gemini.
- Fluent : « Application Windows locale de dictée française (.NET 10) : transcription locale, réécriture par profil, insertion sécurisée. »
- ChurnLens : « Prédiction de désabonnement client (scikit-learn, Streamlit, FastAPI), construit à partir du projet MIT infabuilds/customer-churn-prediction — [ta contribution]. »

### 7.4 Réglages de la fiche (profil)

- LinkedIn : une seule adresse, la même que le README, le portfolio et les CV.
- Medium : supprimer le lien, ou mettre l'adresse d'un vrai profil.
- Pronoms : vider le champ (« Portfolio » s'affiche à côté du pseudo) ; le portfolio est déjà dans le champ Website.
- Entreprise « brainy » : confirmer ; sinon vider ou mettre ExponentValue.
- X (@exhorte1741) : vérifier que le contenu public convient à un recruteur, sinon retirer le lien.
- Épingles (6 maximum), proposition : HRagentAssistant, TontyneApp, vozel (à la place de vozelwebsite), medicalAgent, exponentvalue-roi, Fryle ou jobArt ; ai-software-architect épinglé seulement une fois le statut affiché en haut du README.

## 8. Points à confirmer par l'utilisateur

1. Licence 4 : programme, établissement, dates, convention possible.
2. Peux-tu défendre cinq minutes FastAPI, Streamlit, Qdrant, Pinecone, LangChain (les dépôts publics les utilisent : medicalAgent, HRagentAssistant, jobArt, ai_native_projects) ? Tant que ce n'est pas confirmé, ils restent hors des CV.
3. AI Software Architect : qu'est-ce qui est écrit par toi (Phase 0, spécifications, schémas) et qu'est-ce qui est hérité (canevas collaboratif) ?
4. Fluent, Vozel, oralec : lequel est le produit, lequel est l'historique ?
5. « brainy », compte X, champ pronoms : voulus ou oubliés ?
6. LinkedIn : quelle adresse garder (les deux ouvrent un profil au même titre) ?
7. jobArt : désactiver le connecteur Emploi Dakar et retirer les fixtures tierces, ou les garder ?
8. graphrag et graphrag-master : d'où vient le code (cours, tutoriel, projet à toi) ?
9. ChurnLens et FraudLens : ta part exacte.
10. Tontyn : fournisseur IA (DeepSeek ou Gemini).
11. nutrispark, leanvide, exponentvalue_website, exhorteportfolio : supprimés ou renommés ?
12. Trading OS : le repasser en public ou retirer son lien des CV.

## 9. Sources

- GitHub : github.com/exhorte (profil, README de profil, liste des 71 dépôts, graphe de contributions) et les pages des dépôts HRagentAssistant, jobArt, ai-software-architect, medicalAgent, exponentvalue-roi, Fryle, vozel, Fluent (et son historique), graphrag, graphrag-master, oralec, ai_native_projects, ChurnLens, FraudLens, TontyneApp.
- exhorte.dev et exhorte.dev/cv-exhorte-mboumba.pdf (lus le 26 oct.).
- exponentvalue.com (lu le 26 oct.).
- Projet : claude/github-etat-2026-10-20.md, claude/cv-maitre-fr.md, claude/suivi-candidatures.md, claude/strategie-candidature-par-type.md.
