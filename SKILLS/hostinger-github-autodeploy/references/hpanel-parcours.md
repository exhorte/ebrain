# Parcours hPanel, écran par écran

Observé le 2026-11-13 dans le Chrome d'Exhorte (hPanel en français, plan Business,
application Next.js 16 pour les §1 à 5 = flux A ; site statique classique pour le §6 = flux B).
Les libellés peuvent changer : en cas d'écart, décrire l'écran à
l'utilisateur et demander avant d'agir.

## 0. Piloter Chrome sans perdre de temps

- **Outil** : Claude in Chrome (le Chrome de l'utilisateur, déjà connecté). Charger les outils
  d'un coup avec un seul `ToolSearch` (`select:` suivi de `tabs_context_mcp`, `navigate`,
  `computer`, `find`, `read_page`, `get_page_text`, `tabs_create_mcp`, `tabs_close_mcp`,
  `browser_batch`). Toujours commencer par `tabs_context_mcp` avec `createIfEmpty`.
- **Connexion** : si hPanel affiche une page de connexion, demander à l'utilisateur de se
  connecter. Ne jamais saisir de mot de passe, de code ou de clé à sa place.
- **Liens directs** : `/websites/<domaine>` reste souvent bloqué sur le logo de chargement.
  Passer par `https://hpanel.hostinger.com/`, puis `/websites`, puis cliquer la fiche du site.
- **Lenteur** : hPanel met 10 à 25 secondes à afficher la liste. `wait` est limité à 10 s par
  appel : enchaîner plusieurs `wait` dans un `browser_batch`.
- **« Script injection timed out »** : la page est occupée. Refaire une capture avant de cliquer ;
  si Chrome ne répond plus, un build local est probablement en cours (processeur saturé) :
  attendre sa fin, puis recréer le groupe d'onglets avec `tabs_context_mcp` + `createIfEmpty`.
- **Clics** : capturer d'abord ; les coordonnées sont celles du repère plein cadre annoncé
  (« coordinate frame »), même si la capture est réduite (échelle 0,6 ou 0,7). Pour les
  boutons, préférer `find` puis le clic par `ref`.
- **Survol** : la fiche d'un site n'affiche « Gérer le site » qu'au survol ; cliquer sur la
  zone de l'aperçu peut ouvrir la promotion « agents IA ». Cliquer le bouton lui-même.
- **Ménage** : fermer les onglets ouverts ; ne laisser ouvert que celui où l'utilisateur doit agir.

## 1. Liste des sites

`https://hpanel.hostinger.com/websites` : une carte par site (Application web, PHP/HTML,
WordPress…) sous le bandeau du plan (« Business », « Le plan expire le … »). En haut de la
carte du plan : boutons **« Importer un site »** et **« Créer un site »**. Une pastille
« Échec de la compilation » sur une carte signale un déploiement raté.

## 2. Identifier l'état d'un site

Tableau de bord `…/websites/<domaine>` : nom et date de création, **« Connecté avec GitHub »**
(lien) si l'application est reliée à Git, bouton « Redéployer », puis les pastilles
« Vulnérabilités », « En cours d'exécution », **« Déploiement automatique »**, « Logiciels
malveillants protégés », SSL, CDN. Plus bas : « Dernier déploiement » (Statut, Dépôt, Auteur,
Déployé le, **Bifurquer = la branche**, **Commettre = commit et message**, Répertoire racine,
Cadre, Version Node), « Essentiels » (dont **Cache → Vider le cache**) et « Planifier
l'utilisation des ressources » (**« Hébergement d'applications web N / limite »**).

Menu de gauche : Tableau de bord, **Déploiements**, Variables d'environnement, Journaux
d'exécution, Pack d'hébergement, Performances, Analyses, Sécurité, Noms de domaine, Fichiers,
Bases de données, Avancé (SSH, zone DNS, tâches Cron, journal d'activité).

**Déploiements** :
- application importée par archive : en-tête « Importés manuellement », bouton « Redéployer »,
  lignes « Fichier : nom.zip / Temps / Statut (Terminé, Actuel, Échec de la compilation) » ;
- application Git : en-tête **« Des poussées vers : <dépôt> »** + « Connecté avec GitHub »,
  onglets « Déploiements » et « demandes de fusion » (non explorés), lignes « Auteur / Bifurquer
  (branche) / Commit (sha + message) / Temps / Statut ».

**Paramètres et redéploiement** (application importée) : « Fichiers source » = « Utiliser les
fichiers précédents » ou « Importer de nouveaux fichiers » (archives `.zip`, `.tar.gz`…
seulement : **aucune option Git**), « Configuration de la construction » (framework, version de
Node, répertoire root), « Paramètres de compilation et de sortie ».

## 3. L'assistant « Déployer depuis Git »

URL de l'assistant : `…/onboarding-v2/…/quick-install-node-addon/chat-conversation` (plein écran,
fond clair, bouton « Configurer manuellement » en haut à droite et croix pour fermer).

1. **Entrée** : `/websites` → **Importer un site** → menu à trois entrées (« Migrer depuis un
   autre hébergeur », « Importez les fichiers de votre site », **« Déployer depuis Git »** :
   « Connectez votre dépôt GitHub ou GitLab »).
2. **« Quel nom de domaine ou sous-domaine souhaitez-vous utiliser ? »** Cliquer le champ,
   saisir le domaine. Une liste propose le domaine (avec la mention orange **« Le nom de domaine
   est connecté au site »** s'il est porté par une autre application) et des sous-domaines
   gratuits (`shop.`, `staging.`, `support.`). Cliquer la ligne du domaine : une coche apparaît,
   « Suivant » devient actif. Alternative sans coupure : **« Utiliser un nom de domaine
   temporaire »**.
3. **Fenêtre « Connectez le nom de domaine à votre nouveau site »** : « Connecter *domaine* à
   votre nouveau site signifie : votre site web sera déplacé vers un nom de domaine temporaire »,
   boutons Annuler / **Confirmer**. Ne confirmer qu'avec l'accord de l'utilisateur.
4. **« Connexion du nom de domaine à votre nouveau site… »** (« Ne fermez pas cette fenêtre. Le
   processus peut prendre 1 à 2 minutes ») puis **« Le nom de domaine a été connecté »** :
   « *domaine* a été connecté à votre nouveau site. Votre ancien site a été déplacé vers
   *xxx*.hostingersite.com. » → **Continuer**. Noter ce domaine temporaire. Un message « Le site
   *domaine* a été supprimé » peut apparaître un instant : il désigne l'ancienne fiche renommée ;
   l'ancienne application existe toujours (vérifier dans `/websites` et dans le compteur N / limite).
5. **GitHub** : « Votre compte GitHub est déjà connecté. Vous pouvez continuer avec ce compte… »
   puis « Tu peux maintenant connecter ton fournisseur Git » : **Continuez avec GitHub** (ou
   GitLab). Si le compte n'est pas relié, une page d'autorisation GitHub s'ouvre : c'est
   l'utilisateur qui l'accepte (lui conseiller de limiter l'accès au dépôt voulu).
6. **« Sélectionnez un dépôt Git à importer »** : liste déroulante du compte, champ « Recherchez
   dans vos dépôts », bouton d'actualisation. Cliquer le dépôt : l'assistant avance seul et
   détecte les réglages.
7. **« Les paramètres de compilation ont été détectés pour *dépôt*… »** :
   « Configuration de la construction » = *Préréglage de framework*, **Branche**, *Version de Node*,
   *Répertoire root* ; « Paramètres de compilation et de sortie » = *Commande de compilation*,
   *Gestionnaire de paquets*, *Répertoire de sortie* ; « Variables d'environnement » (Aucun /
   Ajouter). Valeurs obtenues pour un Next.js : Next.js, `main`, 22.x, `./`, `npm run build`,
   npm, `.next`, aucune variable. Comparer au pré-vol, corriger ce qui diffère (surtout la
   branche), puis **Continuer**.
8. **Récapitulatif** : blocs « Site web » (Domaine, dépôt Git) et « Paramètres de compilation »
   (Cadre, Version de Node, Branche, Répertoire root, Gestionnaire de paquets, Commande de
   compilation, Répertoire de sortie, Variables d'environnement), chacun avec « Modifier ».
   Relire, puis **Déployer**.

## 4. Suivre le déploiement

Carte **« Déploiement en cours… »** (« Déploiement depuis GitHub », pourcentage) avec « Journaux
de compilation » dépliables : `Cloning repository`, `Checked out <sha> "<message>" by <auteur>`
(contrôler que c'est la tête de la bonne branche), `Preparing build` (Node, gestionnaire,
commande, sortie, « Environment: no .env file »), `npm install` (≈ 50 s pour 600 paquets),
compilation. Le bandeau « La compilation prend un peu plus de temps que prévu. Vous pouvez
revenir au tableau de bord » est normal. Succès : carte avec l'aperçu du site, « Application chez
Hostinger *domaine* » et **Aller au tableau de bord** (une publicité pour une extension d'IDE
peut s'afficher : l'ignorer). Durée observée : 3 min 0 s (Next.js 16, 600 paquets).

## 5. Après le déploiement

- Tableau de bord : « Connecté avec GitHub », pastille **« Déploiement automatique »** verte ;
  au clic ou au survol : « Le déploiement automatique est activé. Les modifications de Git se
  déploient automatiquement. » **Ne pas cliquer « Désactiver le déploiement automatique ».**
- Le dépôt ne reçoit aucun webhook visible (`gh api repos/…/hooks` renvoie 0) : Hostinger passe
  par son intégration GitHub.
- Déploiements : une ligne par push, la plus récente marquée **Actuel**.

## 6. Site statique : Avancé → GIT (flux B)

Observé le 2026-11-13 (exponentvalue.com, Business Web Hosting, **site classique** servi depuis
`public_html`, pas une application Node.js). Ce parcours **n'utilise pas** l'assistant « Déployer
depuis Git » du §3 : il n'y a ni domaine à déplacer, ni application à créer, ni configuration de
construction (la construction se fait sur GitHub Actions, voir `site-statique.md`).

1. **Entrée** : `/websites` → fiche du site → menu de gauche **Avancé → GIT**.
2. **Compte** : « Continuez avec GitHub ». Compte déjà relié : l'écran avance seul. Sinon, la page
   d'autorisation GitHub s'ouvre : c'est **l'utilisateur** qui l'accepte (lui conseiller de
   limiter l'accès au seul dépôt voulu). Le 2026-11-13, Exhorte l'a faite lui-même.
3. **Formulaire de déploiement** : dépôt (`exponent.com`), **branche**, **répertoire** :
   - **branche** : hPanel préselectionne la **branche par défaut du dépôt** (`main` = le code
     source). La remplacer par la branche de publication (`deploy`) dans la liste, puis relire le
     champ avant de continuer ;
   - **répertoire** : `public_html`.
4. **« Déployer »** : geste de production (voir `site-statique.md` §5 : sauvegarde, accord).
   Premier déploiement observé : 2 s, statut Terminé ; le HTML en ligne était identique à
   `index.html` de la branche de publication.
5. **Après** : la page GIT du site affiche une ligne « Dernier déploiement » (commit et message :
   « build: site statique de `<sha>` ») et le badge **« Déploiement automatique »**
   (« Le déploiement automatique est activé. Les modifications de Git se déploient
   automatiquement. »). **Ne jamais cliquer « Désactiver le déploiement automatique ».**
   « Redéployer » rejoue le dernier commit de la branche suivie (non exécuté).
6. Un push sur la branche de travail déploie ensuite **seul** : commit sur la branche de
   publication par le workflow, puis déploiement hPanel ≈ 25 s plus tard (4 s observés).

Non capturé le 2026-11-13 (à lire à l'écran, sans présumer) : les libellés exacts des champs du
formulaire, le comportement face à un `public_html` déjà rempli, la page Sauvegardes (inaccessible
pendant la session), la présence d'un dossier `.git` dans `public_html`.

Pilotage de Chrome : si hPanel ne charge plus ou si les captures expirent (viewport 0×0), voir §0
et `depannage.md` (« Pilotage et poste de travail »).
