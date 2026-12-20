# Dépannage

Chaque ligne indique si le cas a été **observé** (réellement rencontré) ou seulement
**supposé**. Ne pas improviser : lire les journaux du déploiement (Déploiements → détails →
« Journaux de compilation »), puis choisir.

## Compilation et déploiement

| Symptôme | Ce qui a été constaté | Action |
|---|---|---|
| Build Next.js 16 qui échoue avec une erreur de type « node process exited before we could connect… » au traitement du CSS (PostCSS) | **Observé** (2026-10-28) : Turbopack ne tient pas sur l'hébergement | `"build": "next build --webpack"` dans `package.json`, pousser ; choisir Node 22.x |
| `ERROR: package.json file not found` à « Preparing build », après « Restoring previous source » | **Observé** (2026-11-11) en cliquant « Redéployer » sur une application importée par zip | Ne pas utiliser « Redéployer » sur une source restaurée. Pour une application Git : vérifier « Répertoire root » (dossier contenant `package.json`) |
| Build qui échoue avec `Module build failed (from …/next-font-loader/index.js) : TypeError: Cannot read properties of null (reading '1')` | **Observé une fois** (2026-11-13) dans un build sur clone frais, alors que le même commit compilait chez Hostinger et ailleurs. La ligne en cause suppose que chaque fichier de police Google se termine par `.woff2` ; Google renvoyait pourtant des adresses normales juste après. **Le second essai, même commit, a réussi sans rien changer : passager, cause non établie** | Refaire un essai. S'il se reproduit, y voir un risque pour la production (un push peut échouer au build) et proposer d'auto-héberger les polices (`next/font/local`) : ne pas le faire sans accord |
| « La compilation prend un peu plus de temps que prévu » | **Observé** : normal, le build continue en arrière-plan | Attendre ; ≈ 3 min pour Next.js |
| Le dernier build échoue mais le site fonctionne | **Observé** avec des archives zip (28/10, 11/11) : le site reste sur le dernier déploiement réussi. **Non observé avec Git** | Corriger, pousser. Annoncer l'incertitude côté Git |
| Un push ne déclenche aucun déploiement | **Supposé** | Vérifier : branche poussée = branche suivie (colonne « Bifurquer »), pastille « Déploiement automatique » verte, compte GitHub toujours relié ; chercher dans Déploiements avant de conclure |
| Mauvaise branche déployée | **Supposé** | Lire « Bifurquer » du dernier déploiement ; décrire à l'utilisateur et demander (la procédure de changement de branche après coup n'a pas été vue) |
| Dépôt absent de la liste | **Supposé** | Bouton d'actualisation à côté de la recherche ; l'accès de l'application GitHub de Hostinger est peut-être limité à d'autres dépôts : l'utilisateur l'élargit dans les réglages GitHub |
| Dépôt privé | **Non vérifié** | Dire que le parcours n'a pas été validé ; autorisation GitHub = geste de l'utilisateur |

## Domaine, cache, site en ligne

| Symptôme | Ce qui a été constaté | Action |
|---|---|---|
| « Le nom de domaine est connecté au site » dans la liste | **Observé** : le domaine est quand même sélectionnable ; une confirmation annonce le déplacement de l'ancien site | Normal ; demander l'accord (phase 3) |
| Message « Le site *domaine* a été supprimé » après la bascule | **Observé** : l'ancienne fiche est renommée, pas supprimée (compteur d'applications 2 / 5, fiche « xxx.hostingersite.com » dans `/websites`) | Vérifier la liste des sites avant de s'inquiéter |
| Domaine vide ou ancienne page juste après la bascule | **Attendu** : la nouvelle application est vide jusqu'au premier déploiement | Attendre « Terminé » ; puis `verify_live.py --compare avant.json` |
| Pages anciennes malgré un déploiement réussi | **Non observé** : le nouvel `etag` a été servi aussitôt (`x-hcdn-cache-status: DYNAMIC`, puis `HIT`). Le CDN annonce `s-maxage=31536000` | Si un doute persiste : tableau de bord → Cache → **Vider le cache**, puis revérifier |
| `www.` ne répond pas | **Observé** : `www.exhorte.dev` répondait 200 sans action | Tester avec `--www` ; sinon traiter dans « Noms de domaine » |
| Pastille « Vulnérabilités » rouge | **Observé** : informative. Cause trouvée : un paquet CLI (`shadcn`) listé dans `dependencies` ramenait 22 vulnérabilités de production | `npm audit --omit=dev` ; déplacer les outils de build/CLI en `devDependencies` et valider par un build ; ne pas corriger sans accord |

## Pilotage et poste de travail

| Symptôme | Ce qui a été constaté | Action |
|---|---|---|
| hPanel reste sur le logo de chargement | **Observé** sur les liens profonds | `/` puis `/websites`, cliquer la fiche |
| « Script injection timed out », Chrome muet | **Observé** pendant un build local (processeur saturé) | Attendre la fin du build ; recréer l'onglet (`tabs_context_mcp` + `createIfEmpty`) |
| Outils MCP Hostinger (`hostinger-*`) en délai dépassé | **Observé** toute la session | Ne pas bloquer : piloter hPanel par Chrome. S'ils sont connectés un jour, ils pourraient offrir des actions de déploiement (non vérifié) |
| Git Bash transforme `/fr` en `C:/Program Files/Git/fr` quand il est passé à Python | **Observé** | Préfixer `MSYS_NO_PATHCONV=1` (`verify_live.py` a un filet de sécurité) |
| Fichiers non suivis qui réapparaissent (ancien `src/app/layout.tsx`, `README (1).md`) | **Observé** | N'affectent pas le déploiement (seul Git compte) mais cassent le build local : ne pas `git add .`, demander avant de supprimer |
| `preflight.py` signale un arbre non propre | Attendu | Ce qui n'est pas commité ne sera pas déployé : commiter/pousser ou l'assumer |

## Site statique : Actions + branche de publication + GIT de hPanel (flux B)

Détail et parades : `site-statique.md` §8. Observé = rencontré le 2026-11-13 (exponentvalue.com).

| Symptôme | Ce qui a été constaté | Action |
|---|---|---|
| Le formulaire GIT de hPanel propose `main` | **Observé** : branche par défaut préselectionnée = le code source (pas d'`index.html`) | Choisir la branche de publication (`deploy`), relire avant « Déployer » |
| 404 sur `/<page>/__next.<page>.__PAGE__.txt` (préchargements Next 16), console pleine d'erreurs, site qui reste navigable | **Observé** : le build Linux (GitHub Actions) écrit le fichier à plat, le build Windows dans un dossier ; l'ancienne règle `.htaccess` ne couvrait que le dossier | `RewriteCond %{REQUEST_FILENAME} !-f` avant la règle de réécriture ; ne jamais envoyer d'`out/` construit sous Windows dans `public_html` |
| `/.git/HEAD` répond 403 | **Observé** : bloqué avant la règle `.htaccess`, rien n'est servi. Un dossier `.git` existe peut-être dans `public_html` (non vérifié) | Garder `RedirectMatch 404 /\.git` ; regarder dans Fichiers (hPanel) ; **un 200 serait grave** |
| Le run Actions échoue (build ou contrôle de sortie) | **Non observé** ; attendu : la branche de publication ne bouge pas, le site garde sa dernière version | Lire les journaux du run, corriger, pousser sur la branche de travail ; ne rien toucher à la main sur la branche de publication |
| Push sur la branche de travail sans aucun nouveau commit de publication | **Attendu** si le site construit est identique (« rien à publier ») : par exemple un changement de documentation | Pour la preuve, modifier le rendu ; sinon lire le journal du run |
| Push sur une autre branche | **Non observé** : seule la branche de travail existait ; le workflow ne se déclenche que sur elle | Ne pas affirmer le contraire |
| Modification manuelle de `public_html` (Gestionnaire de fichiers, FTP) | **Supposé** : prochain déploiement en échec ou écrasement | Ne plus y toucher ; passer par le dépôt |
| Premier déploiement sur un `public_html` déjà rempli | **Non vérifié** pour les fichiers absents de la branche (2 s, Terminé, HTML identique à la branche) | Lister `public_html` avant ; sauvegarde hPanel vérifiée avant ; inspecter après |
| La branche de publication existe déjà avec autre chose | **Non observé** : le script remplace tout son contenu par la sortie construite (sans force-push) | Pré-vol `--publish-branch` ; autre nom, ou accord explicite de l'utilisateur |
| hPanel ne charge plus dans Chrome, poste lent | **Observé** : mémoire libre 0,3 Go sur 15,8 Go, processeur à 100 % pendant plusieurs minutes | Libérer la mémoire, ne pas lancer de build lourd en parallèle, rouvrir hPanel |
| Captures d'écran qui expirent, fenêtre Chrome pilotée à viewport 0×0 | **Observé** après libération de la mémoire | Demander à l'utilisateur d'afficher la fenêtre Chrome au premier plan |
