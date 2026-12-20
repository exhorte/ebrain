---
type: doc
title: "Fiche de déploiement — exponentvalue.com"
project: "[[30_INCOME_SOURCE/EXPONENTVALUE/BUSINESS|ExponentValue]]"
origin: ai
agent: claude-code
verified: false
created: "2026-11-13"
---

# Fiche de déploiement — exponentvalue.com

> Mise en place du 2026-11-13, avec le skill `hostinger-github-autodeploy` **adapté à un site statique** (le flux « Déployer depuis Git » des applications Node ne s'applique pas à un export Next.js). Les heures de hPanel sont celles du fuseau d'Exhorte (UTC+1) ; celles de GitHub sont en UTC.

## Principe

```
push sur main ──► GitHub Actions : npm ci + npm run build ──► out/ publié sur la branche `deploy`
                                                                   │
                                  Hostinger (hPanel > Avancé > GIT) tire `deploy` dans public_html
```

`main` = code source (seule branche de travail). `deploy` = site construit, **ne jamais la modifier à la main** : elle est écrite par le workflow, sans force-push (historique conservé). Seule la branche `deploy` est suivie par Hostinger : suivre `main` déploierait le code source (pas d'`index.html`) et casserait le site.

## Identité

| Élément | Valeur |
|---|---|
| Domaine | exponentvalue.com (+ `www`, qui répond) |
| Dépôt GitHub | `exhorte/exponent.com` (public) |
| Branche de travail | `main` (confirmée par Exhorte le 2026-11-13 : chaque push va en production) |
| Branche suivie par Hostinger | `deploy` |
| Hébergement | Business Web Hosting, site classique (pas une application Node), `public_html` |
| Mise en place | 2026-11-13 |

## Ce qui est en place

- **Workflow** `.github/workflows/deploy.yml` : déclenché à chaque push sur `main` (et à la main : `workflow_dispatch`). Node 22, `npm ci`, `npm run build`, contrôles (`index.html`, `404.html`, `contact/index.html`, `.htaccess` avec la règle `.git`), puis `.github/scripts/publish-deploy.sh`. Aucun secret : seul le jeton fourni par GitHub, permission `contents: write`.
- **Script** `.github/scripts/publish-deploy.sh` : remplace le contenu de `deploy` par `out/` (fichiers cachés compris), commit « build: site statique de <sha> » signé de l'auteur du push (identité `noreply` GitHub, pas de bot), push **sans force**, rien si le site construit est identique. Testé contre un faux dépôt avant usage (création, mise à jour, rien à publier, suppression, `.htaccess`).
- **hPanel** (Avancé > GIT) : dépôt `exponent.com`, compte GitHub `exhorte`, branche `deploy`, répertoire `public_html`, badge « Déploiement automatique » (texte : « Le déploiement automatique est activé. Les modifications de Git se déploient automatiquement. »). **Ne pas cliquer « Désactiver le déploiement automatique ».**
- **`public/.htaccess`** : HTTPS forcé, 404 de marque, 301 des anciennes URL V1, cache, règle `RedirectMatch 404 /\.git`, réécriture des préchargements Next **uniquement si le fichier à plat n'existe pas** (correctif du 2026-11-13, voir ci-dessous).

## Preuves (2026-11-13)

| Contrôle | Résultat |
|---|---|
| Build sur copie propre (`npm ci` + build + lint) | OK, 15 pages |
| Run GitHub Actions sur `f5083fb` (refonte, poussée par Exhorte) | succès, branche `deploy` créée (`ce81845`) |
| Déploiement manuel par Exhorte (« Déployer », branche `deploy` choisie dans le formulaire) | 21:53, 2 s, Terminé ; HTML en ligne identique octet pour octet à `index.html` de `deploy` |
| **Vrai push** `240c467` (correctif `.htaccess`) → run → commit `1f5ba87` sur `deploy` (20:59:00 UTC) → hPanel | déployé **seul** à 21:59, 4 s, Terminé, commit « build: site statique de 240c467 » (≈ 25 s après la branche `deploy`) |
| Pages `/`, `/solutions/`, `/methode/`, `/exponentos/`, `/entreprise/`, `/contact/`, `robots.txt`, `sitemap.xml`, 404 de marque, `www` | 200 / 404 attendus (`verify_live.py`) |
| Anciennes URL `/platform`, `/method`, `/sectors`, `/company` | 301 vers `/exponentos/`, `/methode/`, `/solutions/`, `/entreprise/` |
| HTTP → HTTPS | 301 |
| `package.json`, `app/page.tsx`, `.github/…` | 404 |
| `/.git/HEAD`, `/.git/config` | **403** (pas 404 : bloqué avant ma règle ; rien n'est servi) |
| Préchargements Next `/contact/__next.contact.__PAGE__.txt`, `/solutions/…`, `/methode/…` | 404 avant le correctif, **200 après** |

## Piège corrigé : build Windows ≠ build Linux

Next 16 écrit les fichiers de préchargement `__next.<page>.__PAGE__.txt` soit **dans un dossier** (`__next.contact/__PAGE__.txt`, build Windows local), soit **à plat** (`__next.contact.__PAGE__.txt`, build Linux de GitHub). L'ancienne règle `.htaccess` supposait la forme « dossier » et rendait 404 les fichiers à plat. Elle porte désormais `RewriteCond %{REQUEST_FILENAME} !-f`. Conséquence : un `out/` construit sur Windows n'est plus identique à celui de GitHub ; **ne plus envoyer d'`out/` local à la main** dans `public_html` (Git le gère, un envoi manuel serait écrasé ou en conflit).

## Retour arrière

- **Le plus simple** : `git revert` du commit fautif sur `main`, push : le workflow republie `deploy`, Hostinger redéploie.
- **Urgence** : `Redéployer` dans hPanel (Avancé > GIT) rejoue le dernier commit de `deploy` ; pour revenir à un état précédent, repousser sur `deploy` un ancien commit (geste d'Exhorte) ou restaurer une sauvegarde hPanel.
- L'ancienne archive `05_release/exponentvalue-site.zip` (build du 2026-11-03, Windows) reste dans le vault.

## Non vérifié / reste à faire

- **Sauvegarde hPanel avant le premier déploiement** : non contrôlée (page Sauvegardes inaccessible pendant la session). À vérifier : date de la dernière sauvegarde quotidienne.
- **Build en échec** : non observé ; attendu : `deploy` ne bouge pas et le site garde sa dernière version (le workflow s'arrête avant la publication).
- **Push sur une autre branche** : aucune autre branche n'existe ; le workflow ne se déclenche que sur `main`.
- **Existence d'un dossier `.git` dans `public_html`** : inconnue (403 sur `/.git/HEAD`). À regarder dans Fichiers (hPanel) si on veut être sûr.
- **Conflits** : si quelqu'un modifie `public_html` à la main (Gestionnaire de fichiers, FTP), le prochain déploiement pourrait échouer ou écraser : ne plus y toucher.
- Nettoyage des anciens fichiers de `public_html` qui ne sont pas dans `deploy` (anciennes pages V1 éventuelles) : non inspecté.
- Les vulnérabilités signalées par hPanel (`npm audit --omit=dev`) : non regardées.
- Écart avec le skill : `hostinger-github-autodeploy` décrit le flux Node ; la variante statique ci-dessus (Actions + branche `deploy` + GIT de hPanel) mérite d'y être ajoutée.
