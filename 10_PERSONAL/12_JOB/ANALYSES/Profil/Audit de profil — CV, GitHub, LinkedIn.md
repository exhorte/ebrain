---
type: doc
title: "Audit de profil — CV, GitHub, LinkedIn"
kind: "analyse profil"
project: "[[10_PERSONAL/12_JOB/PROJECT|JOB]]"
created: 2026-09-27
updated: 2026-10-27
source: "Dossier google-drive (import du 2026-10-24) — note datée du 27 sept. 2026"
origin: ai
agent: claude
verified: false
---

# Audit de profil — CV, GitHub, LinkedIn

Sep 27, 2026 · @Exhorte

Ton niveau réel est au-dessus de ce que montrent ton CV et ton GitHub. Vozel (IA locale en Rust) et le Trading OS (C#/.NET) prouvent un profil full-stack et IA solide, mais ils sont invisibles, pendant que des exercices et des projets de tutoriel occupent la vitrine.

**Forces** : Tontyn, chiffré et très parlant au Sénégal ; une stack Java/Spring + Next.js recherchée par les banques et la fintech ; un vrai projet d'IA embarquée. **Points faibles** : une seule expérience de trois mois, des fautes visibles (bio GitHub, CV), des compétences IA affichées sans projet visible pour les prouver, aucun lien sous les projets du CV.

**Les 3 chantiers prioritaires**

1. Refaire la vitrine : un CV en deux versions (ATS et visuelle) centré sur Tontyn, Vozel et le Trading OS, et un GitHub corrigé et épinglé.
2. Rendre chaque preuve vérifiable : un lien qui marche (dépôt, démo, vidéo) sous chaque projet cité.
3. Ancrer ton profil dans le marché local : le paiement mobile dans Tontyn, puis un cas d'usage IA pour la finance UEMOA.

## CV

Le fond est solide pour un jeune diplômé, mais la mise en page Canva à deux colonnes brouille la lecture automatique, et tes deux projets les plus originaux (Vozel, Trading Operating System) sont absents.

**Test ATS.** J'ai extrait le texte du PDF comme le fait un logiciel de tri. Les deux colonnes s'entremêlent : le Profil se mélange à la Formation, les compétences coupent les descriptions de projets. Le titre espacé lettre par lettre peut ressortir en « F u l l - S t a c k », et le texte justifié éclate « Stack principale : Java/Spring Boot » mot par mot. Le fichier porte encore le nom du modèle Canva (« CV Français Professionnel Simple Noir et Blanc », auteur « Sup Info »).

**Garder**

- Tontyn : ton meilleur bloc — chiffré (56 endpoints REST), sécurisé (2FA/JWT/OTP), IA (Gemini), déployé (Render), et très parlant au Sénégal. Sors-le de « Formation » pour en faire le projet n°1.
- Système bancaire distribué (microservices) : pile idéale pour banques et fintech. Ajoute la date, le lien GitHub et ce que tu as conçu toi-même.
- Une page et la photo (courante au Sénégal) ; retire la photo seulement dans la version anglaise.

**Modifier**

- Titre : « Full-Stack Developer » → « Développeur Full-Stack & IA » (FR) ou « Full-Stack & AI Engineer » (EN), sans espacement entre les lettres.
- Expérience Incogia : « Développeur mobile affilié » est ambigu (affiliation ≠ poste) et contredit la description (backend). Précise le contrat (stage, freelance…), la stack, un résultat concret et le lien Google Play.
- Formation : « Nov 2025 – Aout2026 » fait croire à un cursus de 10 mois. Écris « Licence Génie Logiciel (Bac+3) — ISI Dakar — \[année de début\]–2026, mémoire soutenu en août 2026 ».
- Profil : ajoute ta disponibilité et ta ville (« Jeune diplômé, disponible immédiatement à Dakar ») et cite Vozel.
- Coordonnées : téléphone lisible (+221 78 711 79 99), supprime le « | » orphelin devant GitHub. Vérifie le lien LinkedIn : [ton GitHub](https://github.com/exhorte) pointe vers une autre adresse (…-mboumba-627885299). Vérifie aussi exhorte.dev, qui n'a pas répondu lors de mes deux essais.

**Retirer ou remplacer**

- Horizon : même nom et même stack (Next.js, Appwrite, Plaid, Dwolla) que le tutoriel de JavaScript Mastery ([adrianhajdin/banking](https://github.com/adrianhajdin/banking)), forké plus de 1 000 fois. Un recruteur tech peut le reconnaître. Retire-le, ou présente-le comme projet d'apprentissage en disant ce que tu as ajouté. Plaid et Dwolla ne couvrent pas le Sénégal.
- E-commerce Payload/Stripe : projet très répandu chez les juniors, et Stripe n'est pas le rail de paiement local. Remplace-le par Vozel ou le Trading OS.
- « Poker » dans les centres d'intérêt : à retirer pour les banques et la fintech.
- Compétences sans projet visible qui les prouve (Multi-Agent Systems, Agent Orchestration, Human-in-the-Loop, Kubernetes) : garde-les seulement si tu peux montrer le projet et en parler 5 minutes en entretien.

**Compléter**

- Vozel : ton meilleur argument AI engineer — app desktop Tauri 2 + Rust, reconnaissance vocale locale (Parakeet-TDT), LLM local quantifié int4 via ONNX Runtime, SQLite, ASR cloud Groq/OpenAI/Deepgram, suite de 50 tests automatisés.
- Trading Operating System : dépôt public, README très complet, Next.js/TypeScript + C#/.NET + Python + MQL5. C'est ta preuve de .NET.
- Compétences que tu utilises vraiment mais qui manquent : C#/.NET, Rust/Tauri, ONNX Runtime, TimescaleDB (et PHP/Laravel si tu peux le défendre).
- ExponentValue : en « Expérience » (montre l'initiative) ou en « Projets » (évite la question « vas-tu partir pour ta boîte ? ») — à toi de trancher, avec les vraies dates.
- Un lien GitHub ou démo sous chaque projet.

**Optimiser**

- Deux versions : une version ATS à une colonne (Word ou Google Docs) pour les portails (Orange, Wave…), et la version Canva pour les envois directs et les dépôts en main propre.
- Texte aligné à gauche ; titres tous en français (« SKILLS » → « COMPÉTENCES ») ou tous en anglais selon la version.
- Coquilles : « Aout2026 », « GENIE », « Intermadiaire », « : : » après Backend & Architecture, « DevOps:Docker », « chess· ».
- Anglais : un niveau CECRL (B1, B2…) plutôt qu'« intermédiaire », idéalement certifié par un test gratuit comme EF SET.
- Fichier nommé « Exhorte\_Mboumba\_CV\_FullStack\_IA.pdf », avec ton nom dans les métadonnées.
- Chaque puce = verbe d'action + résultat (« Conçu… », « Déployé… », « Réduit… »).

## GitHub

Ton GitHub montre un débutant alors que ton travail réel est avancé : la vitrine affiche des exercices, et tes meilleurs projets sont soit privés (Vozel), soit noyés parmi 45 dépôts.

Ce que voit un recruteur en ouvrant [ton profil](https://github.com/exhorte) :

- une bio avec trois fautes : « devellopeur web full-stack ; ingener IA developeur; prompt engener » ;
- un nom affiché « ExhorteMboumba exhorte », sans localisation ;
- aucun dépôt épinglé : la vitrine montre myapp (« my first app »), projetsjs (« 20 projets javascript »), Learning-Github, projetmvc, Reservio et Projet-APK-Carte-de-Credit-Bancaire, décrit comme « site web conseille service » ;
- pas de README de profil, 1 abonné.

Je n'ai pas pu lire la liste complète des 45 dépôts (page fermée aux robots) : la suite s'appuie sur ta page de profil, sur [trading-operating-system](https://github.com/exhorte/trading-operating-system) et sur ce que je sais de tes projets.

**Modifier**

- Bio : « Full-Stack & AI Engineer · Java/Spring · Next.js · Python · Rust · Dakar ». Retire « prompt engineer », un titre faible en 2026.
- Nom affiché « Exhorte Mboumba » (comme le CV), localisation « Dakar, Senegal », lien LinkedIn identique à celui du CV.
- Descriptions fausses ou vides à corriger, en commençant par Projet-APK-Carte-de-Credit-Bancaire.

**Épingler (6 au maximum)**

1. trading-operating-system : déjà public, avec un README solide.
2. Tontyn : à publier en version propre, avec le lien vers la démo Render.
3. Système bancaire microservices : avec un schéma d'architecture et un lancement en une commande (`docker compose up`).
4. Vozel (vitrine) : un dépôt avec le README seul — démo GIF, architecture, choix techniques. Le code reste privé.
5. Les nouveaux projets proposés plus bas, dès qu'ils sont en ligne.

**Retirer**

- Archive ou passe en privé les exercices (myapp, projetsjs, Learning-Github, projetmvc…) : ils diluent tes projets forts.

**Compléter**

- Un README de profil (dépôt exhorte/exhorte) : 3 lignes de présentation, tes 4 projets phares avec une ligne et un lien chacun, ta stack, ton contact. En anglais, la norme sur GitHub.
- Pour chaque dépôt épinglé : capture ou GIF, stack, schéma d'architecture, instructions de lancement, lien de démo, décisions techniques.
- trading-operating-system : tests automatisés + badge CI (GitHub Actions), une licence ou la mention « tous droits réservés », des topics, des captures du cockpit.

**Optimiser**

- Active « Private contributions » dans les réglages du graphe de contributions : ton travail sur Vozel (dépôt privé) apparaîtra dans ton activité sans exposer le code.
- Avant de rendre un dépôt public, scanne-le pour les secrets (clés Gemini, secrets JWT, mots de passe de base de données) avec gitleaks ou le secret scanning de GitHub.
- Ajoute des topics (spring-boot, nextjs, rust, tauri, llm, onnx) pour être trouvé par recherche.

## LinkedIn

Je n'ai pas pu ouvrir ton profil : LinkedIn bloque la lecture automatique. Pour un audit ligne par ligne, exporte-le en PDF (ton profil → « Plus » → « Enregistrer au format PDF ») et envoie-le-moi. En attendant, voici les points à vérifier, dans l'ordre où un recruteur les lit.

- **URL** : ton CV affiche /in/exhorte-baboka-boumba, ton GitHub /in/exhorte-baboka-mboumba-627885299. Choisis une URL personnalisée courte (par exemple /in/exhorte-mboumba) et mets-la partout.
- **Photo et bannière** : la même photo que le CV ; une bannière sobre avec ton titre et ta stack, ou une capture de Vozel.
- **Titre** : « Développeur Full-Stack & IA | Java/Spring Boot · Next.js · Python · Rust | Jeune diplômé ISI — Dakar ». C'est la ligne que les recruteurs voient sous ton nom dans leurs résultats de recherche.
- **Infos (À propos)** : 3 paragraphes courts — ce que tu construis ; tes 3 preuves (Tontyn, Vozel, Trading OS) avec un chiffre chacune ; ce que tu cherches (poste à Dakar, CDI ou stage de pré-embauche, ouvert au remote).
- **Sélection (Featured)** : la vidéo de démo de Vozel, Tontyn en ligne, le README du Trading OS, ton CV.
- **Expérience** : Incogia avec le bon intitulé et le type de contrat ; ExponentValue si tu choisis de l'afficher. Mêmes libellés et mêmes dates que le CV — les recruteurs comparent.
- **Formation** : ISI, Licence Génie Logiciel, avec le mémoire Tontyn en description.
- **Compétences** : épingle les 3 que tes cibles recherchent le plus (Java/Spring Boot, React/Next.js, IA/LLM) et fais-les valider par des camarades.
- **Recommandations** : demandes-en une à ton encadreur de mémoire et une chez Incogia.
- **Open to Work** : visible des recruteurs seulement, pour « Développeur Full-Stack », « Software Engineer » et « AI Engineer », lieu Dakar + remote.
- **Activité** : un post par semaine sur ce que tu construis (idées dans « Projets » plus bas). Un profil actif remonte dans les recherches.

## Comment postuler dans ces entreprises

Ne postule nulle part avant d'avoir corrigé le CV et épinglé tes projets : tes cibles tech ouvriront ton GitHub, et c'est aujourd'hui ton point le plus faible. Toutes les entreprises de Entreprises tech à Dakar — pistes de candidature sont encore « À faire », tu peux donc partir d'une base propre.

| Cible | Projets à mettre en avant | Canal | Point d'attention |
| --- | --- | --- | --- |
| Fintech : Wave, InTouch, PayDunya, Wizall | Tontyn (paiements, 2FA, scoring), microservices bancaires ; pour Wave, Vozel (voix + LLM) | Wave : portail carrières en anglais + recommandation interne demandée à un ingénieur Wave sur LinkedIn ; InTouch : formulaire ; PayDunya, Wizall : LinkedIn + email direct | CV anglais pour Wave, qui recrute à un niveau international : prépare des entretiens techniques exigeants |
| Data et IA : Baamtu | Vozel (reconnaissance vocale et LLM locaux), assistant Gemini de Tontyn | Page carrières + dépôt en main propre, Avenue Bourguiba | Baamtu fait aussi de la digitalisation Odoo (Python) : montre que tu peux t'y mettre |
| Télécoms : Orange/Sonatel, Free, Expresso | Microservices, API REST, Docker, CI/CD | Portails en ligne ; Expresso par email | Version ATS à une colonne obligatoire, avec les mots-clés de l'offre |
| Banques : Ecobank, Société Générale, SUNU Bank, Coris | Microservices bancaires Java/Spring, sécurité (OAuth2, JWT, 2FA), .NET via le Trading OS | Candidature spontanée adressée à la DSI + dépôt au siège | CV français au ton sobre, sans le poker |
| ESN et public : Gaindé 2000, Dakar IT Services, Sénégal Numérique | Ta polyvalence : Java, .NET, React (PHP si tu le maîtrises) | Offres des jobboards, formulaire Sénégal Numérique | Le stage de pré-embauche est une vraie porte d'entrée |
| Startups : via CTIC Dakar, Jokkolabs, Orange Digital Center | Une démo de Vozel sur ton laptop ou ton téléphone | En personne, aux événements | Un pitch de 30 secondes prêt, et une réponse claire sur ExponentValue |

**Pour chaque candidature**

1. Reprends les mots-clés de l'offre dans une version adaptée du CV.
2. Écris un message de 5 à 6 lignes qui cite un point précis de l'entreprise et le projet à toi qui y répond.
3. En physique : CV imprimé + une page « Projets » avec un QR code vers GitHub et les démos.
4. Relance à J+7 puis J+14, et mets à jour le tableau de suivi.
5. Envoie-moi chaque offre : je prépare le CV adapté, la lettre et l'email.

## Projets et leviers pour booster ton profil

Ton meilleur levier n'est pas un nouveau projet : c'est de rendre visibles Vozel et Tontyn, qui prouvent déjà un niveau au-dessus de la moyenne des jeunes diplômés. Ensuite, deux projets ancrés dans le marché local feront la différence.

&#91;embedded content: projets · impact × effort\]

Les deux vitrines passent avant tout le reste ; les projets phares viennent ensuite, un à la fois.

| Projet | Ce que tu livres | Cibles |
| --- | --- | --- |
| Vitrine Vozel | Dépôt avec README seul (architecture, choix techniques, GIF), vidéo de 60 secondes, article « faire tourner un LLM int4 en local dans une app Tauri » | Baamtu, Wave, startups IA |
| Tontyn public | Dépôt nettoyé des secrets, démo Render avec un compte de test, README avec schéma d'architecture | Fintech, banques, ESN |
| Paiement mobile dans Tontyn | Cotisations payées via l'[API PayDunya](https://developers.paydunya.com/) (sandbox, SDK Java), qui couvre Wave, Orange Money et Free Money ; l'[API Business de Wave](https://docs.wave.com/business) exige un compte marchand | Wave, InTouch, PayDunya, Wizall |
| Assistant RAG BCEAO/UEMOA | Questions-réponses sur les textes réglementaires de la BCEAO, avec citation des sources et un jeu d'évaluation chiffré | Banques, Baamtu — et une démo réutilisable pour ExponentValue (finance UEMOA) |
| Vozel en wolof | Test d'un modèle de reconnaissance vocale affiné pour le wolof, comme [wav2vec2-large-mms-1b-wolof](https://huggingface.co/bilalfaye/wav2vec2-large-mms-1b-wolof) | Wave (IA et voix), Baamtu, Orange |
| Tests + CI du Trading OS | Tests unitaires, GitHub Actions, badge dans le README | Toutes (preuve de rigueur) |

**Autres leviers**

- **Anglais** : vise le niveau B2 et certifie-le (le test EF SET est gratuit). Indispensable pour Wave et le remote.
- **Communauté** : rejoins [Galsen DEV](https://galsen.dev/en), inscris-toi sur la [carte des développeurs du Sénégal](https://map.galsen.dev/), suis IndabaX Sénégal pour l'IA. Galsen DEV organise chaque année un Hacktoberfest en octobre (5e édition en 2025) : surveille l'édition 2026, c'est le bon moment pour tes premières contributions open source. Propose aussi un talk de 15 minutes sur le LLM local de Vozel.
- **Contenu** : un post LinkedIn par semaine sur un problème réellement résolu. Exemple tout trouvé : les chiffres hallucinés par le LLM local de Vozel, corrigés dans les paramètres de décodage (pénalité de répétition) plutôt que dans le prompt. C'est exactement le genre d'histoire qu'on te demandera en entretien.
- **Formation gratuite** : l'Orange Digital Center a proposé des certifications Coursera gratuites en IA et cybersécurité ([annonce d'avril 2024](https://sonatel.sn/orange-digital-center-et-coursera-sassocient-pour-offrir-des-formations-certifiantes-gratuites-sur-les-nouveaux-metiers-du-numerique/)) — vérifie si le programme est toujours ouvert.
- **Certification cloud** : optionnelle. Une certification d'entrée (AWS Cloud Practitioner, Azure AI-900) aide à passer les filtres RH des banques et des ESN, mais elle passe après les projets.

## Plan d'action

Quatre semaines : d'abord la vitrine, ensuite les candidatures, par vagues.

**Semaine 1 — Fondations**, à partir du Sep 28, 2026

- [ ] Corriger les coquilles, le titre et la formation du CV ; créer la version ATS à une colonne
- [ ] Remplacer Horizon et l'e-commerce par Vozel et le Trading OS, avec leurs liens
- [ ] GitHub : bio, nom, localisation, lien LinkedIn, « Private contributions »
- [ ] Vérifier que exhorte.dev répond, sinon retirer le lien
- [ ] Unifier l'URL LinkedIn et m'envoyer l'export PDF du profil

**Semaine 2 — Vitrines**, à partir du Oct 5, 2026

- [ ] Publier Tontyn en version propre (scan des secrets, démo, README)
- [ ] Créer la vitrine Vozel (README, GIF, vidéo de 60 secondes)
- [ ] Épingler les dépôts phares, archiver les exercices, écrire le README de profil
- [ ] LinkedIn : titre, À propos, Sélection, Open to Work
- [ ] Version anglaise du CV

**Semaine 3 — Première vague**, à partir du Oct 12, 2026

- [ ] Baamtu : en ligne, puis dépôt en main propre
- [ ] Wave : portail en anglais + prise de contact avec un ingénieur
- [ ] InTouch, PayDunya, Wizall
- [ ] Gaindé 2000 et Expresso
- [ ] Un événement CTIC Dakar, Jokkolabs ou Galsen DEV
- [ ] Démarrer l'intégration PayDunya dans Tontyn

**Semaine 4 — Deuxième vague et relances**, à partir du Oct 19, 2026

- [ ] Banques : Ecobank, Société Générale, SUNU Bank, Coris (candidature à la DSI + dépôt au siège)
- [ ] Orange/Sonatel, Free, Sénégal Numérique (portails)
- [ ] Relancer la première vague (J+7)
- [ ] Publier le premier post LinkedIn sur Vozel
- [ ] Mettre à jour le tableau de suivi

## Sources

- CV fourni (« cv dev exhorte.pdf »), texte extrait comme le ferait un ATS
- [Profil GitHub exhorte](https://github.com/exhorte) et [trading-operating-system](https://github.com/exhorte/trading-operating-system)
- [Tutoriel Horizon — JavaScript Mastery](https://github.com/adrianhajdin/banking)
- [Documentation PayDunya](https://developers.paydunya.com/) · [Wave Business API](https://docs.wave.com/business)
- [Modèle wav2vec2-large-mms-1b-wolof](https://huggingface.co/bilalfaye/wav2vec2-large-mms-1b-wolof)
- [Galsen DEV](https://galsen.dev/en) · [carte des développeurs du Sénégal](https://map.galsen.dev/)
- [Orange Digital Center × Coursera (Sonatel, avril 2024)](https://sonatel.sn/orange-digital-center-et-coursera-sassocient-pour-offrir-des-formations-certifiantes-gratuites-sur-les-nouveaux-metiers-du-numerique/)
- [Carrières Wave](https://www.wave.com/en/careers/) · [Baamtu](https://baamtu.com)
- Liste des entreprises : Entreprises tech à Dakar — pistes de candidature
- Non lus : ton profil LinkedIn (lecture automatique bloquée) et exhorte.dev (aucune réponse lors de deux essais)
