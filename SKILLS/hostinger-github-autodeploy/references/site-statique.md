# Flux B — site statique (Actions + branche de publication + GIT de hPanel)

Variante réellement exécutée et prouvée le 2026-11-13 pour `exponentvalue.com` (export Next.js 16,
dépôt `exhorte/exponent.com`, Business Web Hosting classique, `public_html`). Le flux A du
`SKILL.md` (assistant « Déployer depuis Git » d'une application Node.js, `next start`) **ne
s'applique pas** à un site statique : il crée une application Node et ne sert pas un dossier
`public_html` par Apache, donc ni `.htaccess` ni règles de réécriture.

Les libellés d'écran viennent de l'observation du 2026-11-13 et peuvent changer : si un écran
diffère, le décrire à l'utilisateur et demander avant de continuer.

## 1. Quel flux ? (aiguillage de la phase 0)

| Signal | Flux A : application Node.js | Flux B : site statique |
|---|---|---|
| `next.config.*` | pas de `output: 'export'` | `output: 'export'` (le pré-vol l'annonce : « Type de site : SITE STATIQUE ») |
| `package.json` | script `start` (`next start`, `node server.js`…) | pas de `start` ; la sortie est un dossier de fichiers (`out/`) |
| Ce qui sert le site | un processus Node chez Hostinger | Apache/LiteSpeed sert `public_html`, avec `.htaccess` |
| hPanel | « Sites web » → application web Node.js (Déploiements) | site classique : menu du site → **Avancé → GIT** |

Doute (Astro, Vite, CRA en sortie statique, HTML pur, rendu côté serveur) : le dire, demander à
l'utilisateur, **ne pas deviner**. Seul l'export Next.js 16 est vérifié ; pour un autre générateur
statique la mécanique est la même, mais le dossier de sortie (`dist/`, `build/`), les contrôles et
les règles `.htaccess` sont à adapter (non vérifié).

## 2. Principe

```
push sur la branche de travail ──► GitHub Actions : npm ci + build ──► sortie publiée sur la branche de publication
                                                                              │
                                   Hostinger (hPanel > Avancé > GIT) tire cette branche dans public_html
```

- **Branche de travail** (`main` pour exponentvalue) : le code source, la seule où l'on commite.
  C'est elle qui déclenche le workflow : chaque push dessus va en production.
- **Branche de publication** (`deploy`) : le site construit. **Écrite uniquement par le
  workflow**, sans force-push (l'historique est conservé, donc le `git pull` de Hostinger reste un
  avance-rapide). Personne n'y commite, ni à la main ni autrement.
- Hostinger ne suit **que** la branche de publication. Suivre la branche de travail déploierait le
  code source (pas d'`index.html`) et casserait le site.
- Aucun secret : le workflow n'utilise que le jeton fourni par GitHub (`permissions: contents:
  write`). Les commits de publication portent l'identité `noreply` de l'auteur du push (pas de bot,
  aucune ligne d'attribution).

## 3. Les deux branches (garde-fou 1 adapté)

- **Branche de travail** : se demande, ne se suppose jamais (message 1 de `messages-types.md`).
  Nommée par l'utilisateur : vérifier qu'elle existe sur GitHub, la faire confirmer en une ligne
  (chaque push dessus ira en production). C'est la valeur de `--branch` du pré-vol.
- **Branche de publication** : nom créé par le workflow, `deploy` par défaut ; à faire confirmer en
  une ligne (message 7). Avant de continuer, vérifier (`--publish-branch` du pré-vol, ou
  `git ls-remote --heads origin deploy`) :
  - elle **n'existe pas** : le script la crée (racine sans historique) ;
  - elle **existe déjà** : le script **remplace tout son contenu** par la sortie construite (sans
    force-push). Ne continuer que si c'est une ancienne publication du même site ; sinon choisir un
    autre nom avec l'utilisateur.
- **hPanel préselectionne la branche par défaut du dépôt** (`main`, c'est-à-dire le code source) dans
  le formulaire GIT : la remplacer par la branche de publication avant de déployer, puis relire le
  champ (observé le 2026-11-13).

## 4. Mise en place côté dépôt

Modèles dans `assets/site-statique/` : `deploy.yml` (→ `.github/workflows/deploy.yml`) et
`publish-deploy.sh` (→ `.github/scripts/publish-deploy.sh`). Ils sont **identiques octet pour octet**
à ceux qui ont tourné le 2026-11-13 ; le script a en plus été testé contre un faux dépôt local
(création de la branche, mise à jour, rien à publier, suppression de fichiers, `.htaccess`).
Les copier dans le dépôt de l'utilisateur est un geste local ; **commiter et pousser reste le geste
de l'utilisateur** (commandes en message 8, jamais de force-push, aucune ligne d'attribution).

### Points à adapter dans `deploy.yml`

| Où | Valeur du modèle | À faire |
|---|---|---|
| `on.push.branches` | `[main]` | la branche de travail confirmée |
| `actions/checkout@v7`, `actions/setup-node@v7` | versions qui ont tourné le 2026-11-13 | relire les versions courantes avant de recopier sur un autre projet |
| `node-version`, `cache: npm`, `npm ci`, `npm run build` | Node 22, npm | ajuster au projet (pnpm/yarn : **non vérifié**) |
| Étape « Vérifier la sortie » | `out/index.html`, `out/404.html`, `out/contact/index.html`, `out/.htaccess` + règle `.git` | garder `index.html` et `.htaccess` ; remplacer `contact/index.html` par une page propre au projet |
| Dossier de sortie | `out/` (export Next.js) | autre générateur : mettre le bon dossier dans les contrôles **et** `BUILD_DIR: <dossier>` dans l'`env` de l'étape « Publier » |
| Nom de la branche de publication | `deploy` (défaut du script) | autre nom : `TARGET_BRANCH: <nom>` dans l'`env` de l'étape « Publier » |

Le workflow s'arrête **avant** la publication si un contrôle échoue : la branche de publication ne
bouge pas, donc le site garde sa dernière version (comportement attendu, **non observé** : aucun
build n'a échoué).

### `public/.htaccess` (copié dans `out/` par le build)

Le site doit porter ce fichier, sinon HTTPS, 404 de marque et blocage de `.git` disparaissent.
Les deux règles ci-dessous sont celles qui ont servi de leçon le 2026-11-13 ; le reste (HTTPS, 404,
cache, anciennes URL) est propre au projet.

```apache
# Le GIT de hPanel clone la branche de publication directement dans public_html :
# .git ne doit jamais être servi.
<IfModule mod_alias.c>
  RedirectMatch 404 /\.git
</IfModule>

# Préchargements Next 16 : le navigateur demande `page/__next.page.__PAGE__.txt`.
# Selon la plateforme du build, Next écrit ce fichier à plat (Linux, GitHub Actions) ou dans un
# dossier `page/__next.page/__PAGE__.txt` (Windows) : ne réécrire que si le fichier demandé
# n'existe pas tel quel.
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteRule ^(.+)/__next\.(.+)\.__PAGE__\.txt$ $1/__next.$2/__PAGE__.txt [L]
</IfModule>
```

Le workflow exige la règle `RedirectMatch 404 /\.git` dans `out/.htaccess` : sans elle, le build
échoue avant toute publication.

## 5. Avant le premier « Déployer » (production)

1. **Sauvegarde hPanel : à vérifier AVANT**, pas après (menu du site → Sauvegardes : date de la
   dernière sauvegarde quotidienne). Non fait le 2026-11-13 (page inaccessible pendant la session) ;
   libellés non observés. Garder aussi l'archive zip du site actuel si elle existe : c'est le retour
   arrière le plus simple.
2. **Contenu actuel de `public_html`** : le regarder (Fichiers dans hPanel) et le dire à
   l'utilisateur. Comportement du GIT de hPanel face à un `public_html` déjà rempli : **non
   vérifié** (le premier déploiement du 2026-11-13 a pris 2 s et le HTML en ligne était identique à
   la branche de publication, mais les anciens fichiers absents de la branche n'ont pas été
   inspectés). Existence d'un dossier `.git` dans `public_html` : inconnue (`/.git/HEAD` répond 403).
3. **Le run GitHub Actions a réussi et la branche de publication existe** (onglet Actions ; `gh
   run list`, `git ls-remote --heads origin deploy`) : sans elle, le formulaire GIT n'a rien à tirer.
4. **Accord explicite de l'utilisateur** (message 9) : « Déployer » change la production. Lors du
   run du 2026-11-13, l'autorisation GitHub, le choix de la branche dans le formulaire et ce clic
   ont été faits par Exhorte lui-même : c'est la façon vérifiée. Que Claude remplisse le formulaire
   ou clique à sa place suppose son accord explicite, donné dans la conversation (non vérifié).

## 6. hPanel : Avancé → GIT

Parcours écran par écran : `hpanel-parcours.md` §6. En résumé : « Continuez avec GitHub » (compte
déjà relié ou autorisation faite par l'utilisateur) → dépôt → **branche de publication** (corriger
la préselection) → répertoire **`public_html`** → « Déployer ». Ensuite : badge « Déploiement
automatique » (« Le déploiement automatique est activé. Les modifications de Git se déploient
automatiquement. »). **Ne jamais cliquer « Désactiver le déploiement automatique ».**

## 7. Vérifier et prouver

- Site en ligne (toujours `MSYS_NO_PATHCONV=1` sous Git Bash) :

  ```bash
  MSYS_NO_PATHCONV=1 python -I <skill>/scripts/verify_live.py <domaine> / /<page>/ /robots.txt /sitemap.xml /introuvable=404 /<page>/__next.<page>.__PAGE__.txt /.git/HEAD=403 --www --expect "<texte attendu>"
  ```

  `/.git/HEAD` : 403 observé (bloqué avant la règle `.htaccess`, rien n'est servi) ; 404 serait
  aussi acceptable, **200 serait grave** (le dépôt est exposé). Contrôler aussi 404 sur
  `/package.json`, `/.github/…` (fichiers du code source), 301 de HTTP vers HTTPS, et les
  anciennes URL si le site en avait.
- **Vrai push sur la branche de travail** (message 10) : run Actions vert, **nouveau commit** sur
  la branche de publication (« build: site statique de `<sha>` »), puis hPanel (Avancé → GIT,
  « Dernier déploiement ») déploie **seul**, sans clic. Observé le 2026-11-13 : commit sur `deploy`
  à 20:59:00 UTC, déploiement hPanel ≈ 25 s plus tard (4 s, Terminé). Le workflow dure environ
  1 min 30 (README du projet exponentvalue). Un push qui ne change pas le site construit ne publie
  rien (« rien à publier » dans le journal du run, comportement testé sur un faux dépôt) : pour la
  preuve, choisir un changement qui modifie le rendu (pas une ligne de documentation seule).

## 8. Pièges observés (2026-11-13)

| Piège | Ce qui s'est passé | Parade |
|---|---|---|
| hPanel préselectionne `main` | le formulaire GIT propose la branche par défaut du dépôt = le code source | choisir la branche de publication, relire avant « Déployer » |
| Build Windows ≠ build Linux (Next 16) | les préchargements `__next.<page>.__PAGE__.txt` sont écrits à plat (Linux) ou dans un dossier (Windows) ; l'ancienne règle `.htaccess` ne couvrait que la forme « dossier » : 404 en ligne | règle avec `RewriteCond %{REQUEST_FILENAME} !-f` (§4) ; **ne plus envoyer d'`out/` construit en local** dans `public_html` |
| `.git` dans `public_html` | le GIT de hPanel clone dans `public_html` ; `/.git/HEAD` répond 403 | `RedirectMatch 404 /\.git` (§4) ; contrôler après chaque changement de mode de déploiement |
| Modifier `public_html` à la main | **supposé** : le prochain déploiement peut échouer ou écraser | ne plus utiliser le Gestionnaire de fichiers ni le FTP pour ce site ; tout passe par le dépôt |
| Sauvegarde non contrôlée | la page Sauvegardes était inaccessible | §5, avant le premier déploiement |
| Poste saturé | mémoire libre 0,3 Go sur 15,8 Go, processeur à 100 % : **hPanel ne chargeait plus dans Chrome** pendant plusieurs minutes | ne pas lancer `--clean-build` ni de gros processus pendant le pilotage ; fermer ce qui est lourd, rouvrir hPanel |
| Fenêtre Chrome pilotée à viewport 0×0 | après libération de la mémoire, les captures expiraient | demander à l'utilisateur d'afficher la fenêtre Chrome au premier plan |

## 9. Retour arrière

- **Le plus simple** : `git revert` du commit fautif sur la branche de travail, push : le workflow
  republie la branche de publication, Hostinger redéploie (décrit, **non exécuté**).
- **Urgence** : « Redéployer » dans hPanel (Avancé → GIT) rejoue le dernier commit de la branche de
  publication (décrit, **non exécuté**). Pour revenir à un état plus ancien : repousser un ancien
  commit sur la branche de publication (geste de l'utilisateur, jamais de force-push sans son
  accord) ou restaurer une sauvegarde hPanel.
- L'ancienne archive zip du site, si elle existe, reste le filet de sécurité.

## 10. Règles d'exploitation à écrire dans le README du projet

Branche de travail seule branche où l'on commite ; branche de publication écrite par le workflow
uniquement ; ne pas désactiver « Déploiement automatique » ; ne plus modifier `public_html` à la
main ; ne pas envoyer d'`out/` local. Modèles : `assets/fiche-deploiement-site-statique.md` et
`assets/readme-deploiement-site-statique.md`.
