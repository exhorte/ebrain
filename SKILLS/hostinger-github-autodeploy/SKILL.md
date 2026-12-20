---
name: hostinger-github-autodeploy
description: Connecte un domaine hébergé chez Hostinger (hPanel) à un dépôt GitHub pour déployer automatiquement à chaque push, de bout en bout, selon le type de site. Détecte d'abord s'il s'agit d'une application Node.js (assistant « Déployer depuis Git », Next.js vérifié) ou d'un site statique (export Next.js ou autre, servi par Apache dans public_html, avec GitHub Actions, une branche de publication deploy et le module GIT d'hPanel, vérifié pour exponentvalue.com). Demande (ou fait confirmer) toujours la branche exacte à suivre, vérifie que le projet est prêt (branche poussée, build propre), met en place la liaison, surveille le premier déploiement, prouve le déploiement automatique par un vrai push, contrôle le site en ligne et le CDN, garde un retour arrière et documente le tout. Utilise ce skill dès que l'utilisateur veut relier Hostinger à GitHub, automatiser le déploiement d'un site ou d'une application sur Hostinger, publier un site statique ou un export Next.js sur public_html depuis Git, passer d'un déploiement par archive zip à Git, ou refaire la même opération pour un autre projet, domaine ou branche, même sans citer hPanel ni Git (connect Hostinger domain to GitHub, auto-deploy on push, deploy from Git, static site deploy, continuous deployment Hostinger).
---

# Hostinger ↔ GitHub : domaine connecté, déploiement automatique

Ce skill rejoue de bout en bout deux opérations réalisées le 2026-11-13, pour relier un domaine
hébergé chez Hostinger à un dépôt GitHub, **sur une branche choisie par l'utilisateur**, afin que
chaque push déploie tout seul :

- **Flux A : application Node.js** : `exhorte.dev` (portfolio Next.js 16, dépôt
  `exhorte/portfolio`), assistant hPanel « Déployer depuis Git » ;
- **Flux B : site statique** : `exponentvalue.com` (export Next.js 16, dépôt
  `exhorte/exponent.com`), GitHub Actions + branche `deploy` + module GIT d'hPanel.

Il est écrit pour être réutilisé sur n'importe quel autre projet, domaine ou branche.

Résultat attendu : le domaine est servi par ce qui est relié à GitHub, le déploiement automatique
est actif **et prouvé par un vrai push**, un retour arrière existe, et tout est documenté.

## Quel flux ? (aiguillage, dès la phase 0)

| Signal | Flux A : application Node.js | Flux B : site statique |
|---|---|---|
| `next.config.*` | pas de `output: 'export'` | `output: 'export'` |
| `package.json` | script `start` (`next start`, `node server.js`…) | pas de `start`, sortie = dossier de fichiers (`out/`) |
| Ce qui sert le site chez Hostinger | un processus Node (application web) | Apache dans `public_html`, avec `.htaccess` |
| Où ça se règle dans hPanel | Sites web → Importer un site → Déployer depuis Git | menu du site → **Avancé → GIT** |
| Ce qui construit | Hostinger (`npm run build` chez eux) | GitHub Actions (le site construit est poussé sur la branche `deploy`) |

Le pré-vol (phase 1) confirme le type (ligne « Type de site »). **Un doute, ou un cas non listé
(Astro, Vite, CRA en sortie statique, HTML pur, rendu côté serveur) : le dire et demander à
l'utilisateur, ne pas deviner.** Le flux A n'est **pas** utilisable pour un export statique : il crée
une application Node (`next start`) et le site perdrait son `.htaccess`.

## Ce qui est vérifié, ce qui ne l'est pas

| Vérifié en vrai (2026-11-13) | Non vérifié : prudence, lire l'écran, demander |
|---|---|
| **A** : application web Node.js, Next.js 16, plan Business | **A** : autres frameworks (Vite, Nuxt, Express, NestJS…) |
| **B** : site statique, export Next.js 16, Business Web Hosting classique (`public_html`), Actions + branche `deploy` + GIT d'hPanel, **prouvé par un vrai push** | **B** : autre générateur statique (Astro, Vite, CRA…), pnpm ou yarn dans le workflow, build GitHub en échec, push sur une autre branche que la branche de travail |
| hPanel en français, Chrome déjà connecté | Dépôt privé, GitLab, première liaison du compte GitHub (A et B) |
| Compte GitHub déjà relié à Hostinger | Sauvegarde hPanel (page inaccessible le 2026-11-13) ; comportement du GIT d'hPanel face à un `public_html` déjà rempli (fichiers absents de la branche) ; existence d'un dossier `.git` dans `public_html` |
| **A** : branche `main` (par défaut) ; domaine déjà porté par une application importée par zip | **A** : branche autre que celle par défaut ; changer de branche après coup ; domaine libre ; domaine porté par une application Git |
| **B** : branche de publication `deploy` choisie dans le formulaire GIT (hPanel préselectionne `main`) | Retour arrière par `git revert` ou « Redéployer » (décrits, jamais exécutés) ; domaine libre ; sites PHP et WordPress |

Les libellés d'écran cités viennent de l'observation du 2026-11-13 et peuvent changer :
si un écran diffère, le décrire à l'utilisateur et demander avant de continuer.

## Garde-fous (priment sur tout le reste)

1. **La branche se demande, elle ne se suppose jamais.** Ni `main` par défaut, ni la branche
   courante du dossier local. Pas nommée dans la demande : poser la question avec la liste réelle
   des branches, même s'il n'y en a qu'une. Déjà nommée : vérifier qu'elle existe sur GitHub, puis
   la faire confirmer en une ligne (chaque push sur elle ira en production), sans la redemander.
   *Flux B : cette règle vaut pour la branche de travail ; la branche de publication a son propre
   contrôle (`references/site-statique.md` §3).*
2. **Rien de visible en production ni d'irréversible sans accord explicite** de l'utilisateur,
   donné dans la conversation : le clic « Confirmer » qui déplace le domaine (A), le premier clic
   « Déployer » du module GIT (B), la suppression de l'ancienne application, « Désactiver le
   déploiement automatique ».
3. **Gestes réservés à l'utilisateur** : autoriser GitHub (OAuth) si le compte n'est pas encore
   relié ; saisir des secrets (valeurs de variables d'environnement sensibles, mots de passe,
   codes) ; commiter et pousser (sauf demande explicite : alors jamais de force-push, jamais de
   ligne d'attribution, identité git déjà configurée).
4. **Vérifier avant d'affirmer.** Chaque étape est contrôlée à l'écran et sur le site en ligne ;
   ce qui n'a pas été vérifié est dit comme tel.
5. **Garder un retour arrière** : l'ancien site reste intact jusqu'à validation.
6. **Ne jamais exécuter le code d'un dépôt qui n'est pas celui de l'utilisateur**
   (le mode `--clean-build` lance `npm ci` et le build du dépôt).
7. **Flux B : ne jamais modifier `public_html` à la main** (Gestionnaire de fichiers, FTP), **ne
   jamais commiter sur la branche de publication**, jamais de force-push dessus, et ne jamais
   envoyer d'`out/` construit en local. Le workflow n'utilise aucun secret (seulement le jeton
   fourni par GitHub) : n'en saisir aucun.

## Points d'arrêt humains

| Moment | Pourquoi | Que faire |
|---|---|---|
| Phase 0 | La branche est un choix de l'utilisateur | La demander (liste réelle des branches) ou, si nommée, la faire confirmer |
| Phase 3 (A) | Le domaine bascule vers une application vide pendant quelques minutes | Demander « Je confirme le déplacement, et tu es prêt pour la suite ? » |
| Phase 4 (A), si GitHub n'est pas relié | Autorisation OAuth | Lui demander de la faire dans Chrome, puis reprendre |
| Phase 4 (A), variables sensibles | Interdit de saisir des secrets à sa place | Lister les noms, il saisit les valeurs |
| Phase 7 (A) | Commit et push | Donner les commandes, attendre « c'est fait » |
| Phase 8 (A) | Suppression de l'ancienne application | Seulement sur demande explicite, après quelques jours |
| B3 | Commit et push du workflow et du script | Commandes (message 8), attendre « fait » |
| B4 | Le premier « Déployer » change la production ; sauvegarde non contrôlée | Message 9, accord explicite, sauvegarde à faire contrôler |
| B5, si GitHub n'est pas relié | Autorisation OAuth | Geste de l'utilisateur (fait par lui le 2026-11-13, ainsi que le clic « Déployer ») |
| B7 | Commit et push de preuve | Message 10, attendre « fait » |

## Déroulé

Phases 0 et 1 : communes. Ensuite le flux A continue en phases 2 à 8, le flux B en phases B2 à B8
(même numérotation, même objectifs, gestes différents). En cas d'échec : `references/depannage.md`
avant d'improviser. Annonce chaque changement de phase en une phrase.

| Phase | Objectif | Outil / référence |
|---|---|---|
| 0. Cadrage | Aiguillage A / B, domaine, dépôt, **branche(s)**, bascule (A), variables (A) | `references/messages-types.md` |
| 1. Pré-vol | Branche poussée, build propre, secrets, type de site | `scripts/preflight.py` |
| **Flux A** | | |
| 2. État des lieux | Où en est Hostinger, quelle appli porte le domaine | `references/hpanel-parcours.md` §1-2 |
| 3. Accord de bascule | Consentement avant de toucher au domaine | `references/messages-types.md` |
| 4. Assistant Git | Domaine, GitHub, dépôt, branche, compilation, déploiement | `references/hpanel-parcours.md` §3 |
| 5. Surveillance | Suivre le premier déploiement jusqu'à « Terminé » | `references/hpanel-parcours.md` §4 |
| 6. Vérification | Tableau de bord, site en ligne, CDN | `scripts/verify_live.py` |
| 7. Preuve | Un vrai push déclenche seul un déploiement | `references/messages-types.md` |
| 8. Clôture | Fiche, README, HANDOFF, ancien site, suites | `assets/` |
| **Flux B** | | |
| B2. État des lieux | Site classique, `public_html`, sauvegarde, état de base du site | `references/site-statique.md` §5 |
| B3. Côté dépôt | Modèles copiés et adaptés, `.htaccess`, build propre, commit/push (utilisateur), run vert, branche de publication créée | `assets/site-statique/`, `references/site-statique.md` §4 |
| B4. Accord | Sauvegarde, `public_html`, accord avant « Déployer » | `references/messages-types.md` (9) |
| B5. Module GIT | Avancé → GIT : dépôt, **branche de publication**, `public_html` | `references/hpanel-parcours.md` §6 |
| B6. Vérification | Badge, dernier déploiement, site en ligne, `.git` bloqué | `scripts/verify_live.py` |
| B7. Preuve | Un vrai push sur la branche de travail déploie seul | `references/messages-types.md` (10) |
| B8. Clôture | Fiche, README, HANDOFF, ce qui n'est pas vérifié | `assets/*-site-statique.md` |

## Phase 0 — Cadrage (aiguillage, puis la branche)

Collecte ce qui n'est pas déjà dit, en une seule fois si possible :

- **Type de site** : lire `next.config.*` (`output: 'export'`) et `package.json` (script `start`),
  appliquer le tableau « Quel flux ? », annoncer le flux retenu et pourquoi ; le pré-vol le
  confirmera. Doute : demander.
- **Domaine** exact (ex. `exemple.fr`), et si `www` doit aussi fonctionner.
- **Dépôt** `propriétaire/nom` (sinon `git remote get-url origin` dans le dossier du projet).
- **Branche à déployer : jamais supposée.** Si l'utilisateur l'a nommée, contrôle qu'elle existe
  (commande ci-dessous) et fais-la confirmer en une ligne. Sinon récupère les vraies branches et pose
  la question (outil de question à choix s'il existe, sinon en clair) en proposant la branche par
  défaut en premier, marquée comme telle :

  ```bash
  gh api repos/PROPRIETAIRE/DEPOT/branches --paginate --jq '.[].name'
  gh repo view PROPRIETAIRE/DEPOT --json defaultBranchRef --jq .defaultBranchRef.name
  ```

  Si la branche choisie n'est pas la branche par défaut, préviens que hPanel préremplit la
  branche par défaut et qu'il faudra la corriger dans la liste « Branche » avant de déployer
  (flux B : observé dans le formulaire GIT, qui préselectionne `main` ; flux A : comportement
  observé seulement avec la branche par défaut).
- **Flux B : deux branches.** La branche de travail (celle-ci, où l'on commite et qui déclenche le
  workflow) et la branche de publication (`deploy` par défaut, écrite par le workflow, suivie par
  Hostinger) : la faire confirmer en une ligne (message 7) et vérifier si elle existe déjà
  (`references/site-statique.md` §3).
- **Flux A : stratégie de bascule** : *directe* (le domaine passe tout de suite à la nouvelle
  application, quelques minutes de page vide, c'est ce qui a été fait) ou *par domaine temporaire
  d'abord* (aucune coupure : on teste sur un domaine temporaire ou un sous-domaine gratuit, puis on
  rattache le vrai domaine). Respecter le choix de l'utilisateur ; proposer la seconde si le site
  en ligne ne doit pas être interrompu. (Le flux B ne déplace aucun domaine.)
- **Flux A : variables d'environnement** : seulement leurs noms (le pré-vol les liste). Flux B :
  le build tourne sur GitHub, pas chez Hostinger, et un site statique est public : aucun secret
  ne doit y figurer. exponentvalue n'utilisait aucune variable ; si le build en demande, la façon
  de les fournir à GitHub Actions n'a **pas** été vérifiée : le dire à l'utilisateur, qui saisit
  lui-même toute valeur sensible.

## Phase 1 — Pré-vol

```bash
MSYS_NO_PATHCONV=1 python -I <chemin-du-skill>/scripts/preflight.py <dossier-du-projet> --branch <branche>
```

Flux B : ajouter `--publish-branch <branche de publication>` (état de cette branche sur GitHub,
présence du workflow et du script, règle `.git` dans `public/.htaccess`).

Il contrôle : branche présente sur GitHub et identique au local, arbre propre (ce qui n'est pas
commité ne sera pas déployé), `package.json` (script `build` ; `start` pour une application Node),
framework, **type de site (A ou B)**, gestionnaire de paquets et lockfile suivi, aucun `.env`
versionné, noms des variables utilisées, visibilité du dépôt, branche par défaut, webhooks. Un
**ÉCHEC** arrête tout : corriger d'abord.

Avant de toucher au domaine (A) ou au module GIT (B), lance une fois le contrôle le plus fiable,
depuis un clone frais de la branche (A : c'est exactement ce que fera Hostinger ; B : ce que fera
GitHub Actions, sur Windows le résultat de `out/` peut différer du build Linux) :

```bash
python -I <chemin-du-skill>/scripts/preflight.py <dossier-du-projet> --branch <branche> --clean-build --workdir <dossier-vide>
```

Il est **lourd** (plusieurs minutes, processeur saturé) : le lancer en arrière-plan **avant**
d'ouvrir le navigateur, jamais en même temps (Chrome cesse alors de répondre). Même prudence si
la mémoire du poste est saturée : le 2026-11-13, hPanel ne chargeait plus dans Chrome.

## Flux A — application Node.js : phases 2 à 8

### Phase 2 — État des lieux chez Hostinger

Navigateur : Claude in Chrome (le Chrome de l'utilisateur, déjà connecté à hPanel). Voir
`references/hpanel-parcours.md` pour les règles de pilotage.

1. Ouvrir `https://hpanel.hostinger.com/` puis `/websites` (les liens profonds restent parfois
   bloqués sur le chargement), repérer la fiche du domaine.
2. Identifier ce qui porte le domaine : application web Node.js importée par zip (page
   « Déploiements » : « Importés manuellement »), application déjà reliée à Git (« Des poussées
   vers : … »), site PHP/WordPress, ou domaine libre.
3. Relever « Hébergement d'applications web N / limite » : il faut de la place pour **une
   application de plus** (pendant la bascule, les deux coexistent).
4. Enregistrer l'état de départ du site :
   `MSYS_NO_PATHCONV=1 python -I <skill>/scripts/verify_live.py <domaine> / <autres chemins> --save-baseline avant.json`

Une application importée par zip **ne peut pas** être basculée vers Git sur place (ses réglages
n'offrent que le dépôt d'archives) : il faut créer une nouvelle application par l'assistant.

### Phase 3 — Accord de bascule

Avant le moindre clic sur « Confirmer », présente à l'utilisateur, avec le message de
`references/messages-types.md` : ce qui va se passer (l'ancien site est déplacé vers un domaine
temporaire Hostinger, il n'est pas supprimé ; le domaine pointe vers la nouvelle application,
vide jusqu'au premier déploiement ; le CDN peut servir d'anciennes pages un moment), ce qu'il
devra faire juste après (autoriser GitHub si nécessaire), et le retour arrière. Attends un
« oui » clair. Le message d'accord d'un tour précédent ne vaut pas accord pour celui-ci.

### Phase 4 — Assistant « Déployer depuis Git »

Détail écran par écran dans `references/hpanel-parcours.md` §3. En résumé :

1. **Sites web → Importer un site → Déployer depuis Git** (assistant « Intégration »).
2. Domaine : le saisir, choisir la suggestion correspondante, « Suivant ».
3. Fenêtre de confirmation → **« Confirmer » seulement après l'accord de la phase 3**, attendre
   1 à 2 minutes, lire « Votre ancien site a été déplacé vers … » (noter ce domaine temporaire),
   « Continuer ».
4. « Continuez avec GitHub » (compte déjà relié) ; sinon l'utilisateur autorise GitHub.
5. Choisir le dépôt dans la liste (recherche) : hPanel détecte les réglages.
6. **Contrôler chaque champ de « Configuration de la construction » contre le pré-vol, surtout
   « Branche »** (= la branche choisie en phase 0), puis les variables d'environnement.
7. Écran récapitulatif : relire domaine, dépôt, **branche**, Node, commande, sortie → **Déployer**.

### Phase 5 — Surveiller le premier déploiement

La carte « Déploiement en cours… » affiche les journaux : clonage (le commit et son message
doivent correspondre à la tête de la branche choisie), `npm install`, compilation. Compter 3 minutes
pour un Next.js. Le message « La compilation prend un peu plus de temps que prévu » est normal.
En cas d'échec : lire les journaux, `references/depannage.md`, ne pas relancer à l'aveugle.

### Phase 6 — Vérifier

1. **Tableau de bord du site** : « Connecté avec GitHub », badge **« Déploiement automatique »**
   vert (au survol : « Le déploiement automatique est activé… »), « Dernier déploiement » Terminé
   avec la bonne **branche** (« Bifurquer ») et le bon commit. Ne jamais cliquer
   « Désactiver le déploiement automatique ».
2. **Site en ligne** :
   `MSYS_NO_PATHCONV=1 python -I <skill>/scripts/verify_live.py <domaine> / <chemins> /introuvable=404 --www --compare avant.json --expect "<texte attendu>"`.
   Un nouvel `etag` prouve qu'une nouvelle version est servie.
3. Page « Sites web » : l'ancienne application existe toujours sous son domaine temporaire.

### Phase 7 — Prouver l'automatisation par un vrai push

Le badge vert ne prouve rien tant qu'un push n'a pas déclenché un déploiement. Propose un
changement sans risque (une ligne de documentation), donne les commandes à l'utilisateur
(`references/messages-types.md`), attends son « c'est fait », puis contrôle dans hPanel →
Déploiements : une **nouvelle ligne** avec ce commit, cette branche, statut Terminé et « Actuel »
(≈ 3 min), et relance `verify_live.py`. Un push sur une autre branche ne doit pas déployer
(non vérifié : à constater une fois si l'utilisateur le souhaite).

### Phase 8 — Clôture

- Remplir `assets/fiche-deploiement.md` (domaine, dépôt, **branche**, réglages, application de
  retour arrière, vérifications faites et non faites) et l'ajouter au dossier du projet.
- Proposer `assets/readme-deploiement.md` pour la section Déploiement du README.
- Mettre à jour le HANDOFF / la note de session du projet si l'utilisateur en tient un.
- **Ancienne application** : la garder quelques jours ; ne la supprimer que sur demande explicite.
- Signaler ce qui reste : badge « Vulnérabilités » de hPanel (lancer `npm audit --omit=dev`),
  variables d'environnement manquantes, ce qui n'a pas été vérifié.

## Flux B — site statique : phases B2 à B8

Détail, tableaux de points à adapter, règles `.htaccess` et pièges : **`references/site-statique.md`**
(à lire en entier avant de commencer). Principe :

```
push sur la branche de travail ──► GitHub Actions : npm ci + build ──► sortie publiée sur la branche `deploy`
                                                                            │
                                 Hostinger (hPanel > Avancé > GIT) tire `deploy` dans public_html
```

- **B2 — État des lieux.** Dans hPanel : le site est un site classique avec `public_html` (menu
  Avancé → GIT présent). Regarder le contenu de `public_html` (Fichiers) et **la date de la
  dernière sauvegarde** (Sauvegardes). Enregistrer l'état de départ :
  `verify_live.py <domaine> / <pages> --save-baseline avant.json`. Aucun domaine n'est déplacé.
- **B3 — Côté dépôt.** Copier `assets/site-statique/deploy.yml` en `.github/workflows/deploy.yml` et
  `publish-deploy.sh` en `.github/scripts/publish-deploy.sh`, adapter les points listés au §4 de
  la référence (branche de travail, Node, contrôles de sortie, dossier de sortie). Vérifier que
  `public/.htaccess` porte `RedirectMatch 404 /\.git` et la réécriture conditionnelle des
  préchargements Next (`RewriteCond %{REQUEST_FILENAME} !-f`). Pré-vol complet, build propre.
  **L'utilisateur commite et pousse** (message 8) ; suivre le run GitHub Actions ; constater que la
  branche de publication existe et contient `index.html` et `.htaccess`.
- **B4 — Accord.** Message 9 : sauvegarde hPanel **contrôlée avant** (non faite le 2026-11-13),
  contenu actuel de `public_html`, retour arrière. Accord explicite pour ce geste précis.
- **B5 — Module GIT.** `references/hpanel-parcours.md` §6 : « Continuez avec GitHub », dépôt,
  **branche de publication** (hPanel préselectionne `main`, la remplacer et relire), répertoire
  `public_html`, « Déployer ». Le 2026-11-13, l'utilisateur a fait l'autorisation GitHub, le choix de
  branche et le clic lui-même.
- **B6 — Vérifier.** Page GIT : badge « Déploiement automatique », « Dernier déploiement » Terminé,
  bon commit (« build: site statique de … »). Site en ligne avec `verify_live.py` (pages, 404 de
  marque, `www`, préchargements Next, `/.git/HEAD` : 403 ou 404, jamais 200 ; fichiers du code
  source en 404).
- **B7 — Preuve.** Message 10 : un push sur la branche de travail qui **modifie le rendu** (une
  ligne de documentation ne change pas `out/` et ne publie rien) → run vert → nouveau commit sur la
  branche de publication → hPanel déploie **seul**, sans clic → `verify_live.py`.
- **B8 — Clôture.** Remplir `assets/fiche-deploiement-site-statique.md`, proposer
  `assets/readme-deploiement-site-statique.md` (règles : ne plus toucher `public_html`, ne jamais
  commiter sur la branche de publication, ne pas désactiver le déploiement automatique), mettre à
  jour le HANDOFF. Signaler : sauvegarde, build en échec (non observé), nettoyage des anciens
  fichiers de `public_html`, dossier `.git` éventuel, `npm audit --omit=dev`.

## Retour arrière

- **Le plus simple (A et B)** : corriger ou annuler (`git revert`) sur la branche de travail (B) ou
  la branche suivie (A) et pousser : le déploiement automatique republie (décrit, non exécuté).
- **A : application Git cassée sans réparation possible** : l'ancienne application existe toujours
  sous son domaine temporaire avec son dernier déploiement valide ; le domaine peut lui être
  rattaché de nouveau (procédure inverse non exécutée : la décrire à l'utilisateur et demander).
- **B : urgence** : « Redéployer » dans Avancé → GIT rejoue le dernier commit de la branche de
  publication ; sinon restaurer une sauvegarde hPanel ou repousser un ancien commit sur la branche
  de publication (geste de l'utilisateur, jamais de force-push sans son accord). Garder l'archive
  zip de l'ancien site si elle existe (non exécuté).

## Fichiers du skill

- `references/hpanel-parcours.md` : parcours hPanel écran par écran (§1-5 flux A, §6 flux B),
  pilotage de Chrome.
- `references/site-statique.md` : **flux B** complet (aiguillage, branches, points à adapter,
  `.htaccess`, sauvegarde, vérifications, pièges, retour arrière).
- `references/messages-types.md` : messages à l'utilisateur (1 à 6 : flux A, le 1 sert aussi au
  flux B ; 7 à 10 : flux B).
- `references/depannage.md` : erreurs rencontrées et pistes (flux A, puis section flux B).
- `scripts/preflight.py` : pré-vol du projet (+ build sur clone frais), détecte le type de site.
- `scripts/verify_live.py` : contrôle du site en ligne, comparaison avant / après.
- `assets/fiche-deploiement.md`, `assets/readme-deploiement.md` : modèles de documentation (flux A).
- `assets/fiche-deploiement-site-statique.md`, `assets/readme-deploiement-site-statique.md` :
  modèles de documentation (flux B).
- `assets/site-statique/deploy.yml`, `assets/site-statique/publish-deploy.sh` : workflow GitHub
  Actions et script de publication (flux B), identiques à ceux qui ont tourné le 2026-11-13.
- `evals/evals.json` : scénarios de test du skill.
