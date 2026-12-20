---
type: session
date: "2026-11-13"
project: "[[30_BUSINESS/EXPONENTVALUE/BUSINESS|ExponentValue]]"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-13"
---

# 🧑‍💻 Connexion de exponentvalue.com à GitHub : déploiement automatique

## Objectif de la session
Connecter la branche `main` du dépôt `exhorte/exponent.com` au domaine exponentvalue.com chez Hostinger et automatiser le déploiement, avec le skill `hostinger-github-autodeploy`.

## Ce qui a été fait
- **Cadrage** : la branche `main` a été confirmée par Exhorte (chaque push va en production). Pré-vol : GitHub `main` contenait **l'ancien site** (commit du 24/10) alors que la refonte V2 (57 fichiers) n'était pas commitée ; le site est un **export statique** (`output: "export"`) servi par Apache, pas une application Node.
- **Décision (Exhorte)** : méthode « GitHub Actions + branche `deploy` + GIT de hPanel », parce que le flux « Déployer depuis Git » du skill (application Node, `next start`) ne s'applique pas à un export statique et ferait perdre `.htaccess`.
- **Préparé dans `04_code/`** : `.github/workflows/deploy.yml`, `.github/scripts/publish-deploy.sh` (testé contre un faux dépôt), règle `RedirectMatch 404 /\.git` dans `public/.htaccess`. Build sur copie propre validé (npm ci, build, lint).
- **Fait par Exhorte** : commit + push de la refonte (`f5083fb`), autorisation GitHub dans hPanel, clic sur « Déployer ».
- **Constaté** : run GitHub Actions réussi, branche `deploy` créée ; hPanel déploie `deploy` dans `public_html` ; site en ligne identique à `deploy`.
- **Bug trouvé et corrigé** : les préchargements Next `__next.<page>.__PAGE__.txt` répondaient 404 (le build Linux les écrit à plat, l'ancienne règle `.htaccess` supposait la forme « dossier » du build Windows). Correctif `RewriteCond %{REQUEST_FILENAME} !-f` (commit `240c467`).
- **Preuve du déploiement automatique** : ce push `240c467` a déclenché le run, le commit `1f5ba87` sur `deploy`, puis le déploiement hPanel de 21:59 (4 s) **sans aucun clic**.
- Documentation : `05_release/Fiche-deploiement.md`, README du dépôt (section Déploiement), HANDOFF.

## Décisions
- `main` = branche de travail ; Hostinger suit **uniquement** `deploy` (suivre `main` casserait le site).
- Pas de bot : le workflow signe les commits de `deploy` de l'auteur du push (identité `noreply` GitHub).
- Pas de force-push sur `deploy` : historique conservé pour que le pull de Hostinger reste un avance-rapide.

## Problèmes rencontrés
- La machine a saturé (RAM libre 0,3 Go sur 15,8 Go, CPU 100 %) : hPanel n'a pas répondu pendant plusieurs minutes ; après libération de mémoire, la fenêtre Chrome pilotée avait un viewport 0×0 (captures impossibles) jusqu'à ce qu'Exhorte l'affiche au premier plan.
- Le build local Windows et celui de GitHub (Linux) ne produisent pas la même arborescence `__next.*` (voir « Bug »).
- `/.git/HEAD` répond 403 et non 404 : bloqué avant la règle `.htaccess`.
- La sauvegarde hPanel d'avant déploiement n'a pas pu être contrôlée.

## Prochaines actions
- [ ] Vérifier dans hPanel (Sauvegardes) qu'une sauvegarde quotidienne récente existe.
- [x] Commiter et pousser le README mis à jour (fait par Exhorte : `2263f41`, run Actions réussi, `deploy` à `fd38590`, site en ligne identique à `deploy`). Observation : l'identifiant de build de Next change à chaque build, donc même un push de README republie ~60 fichiers sur `deploy` et redéploie (inoffensif).
- [ ] Ne plus modifier `public_html` à la main ; ne jamais commiter sur `deploy`.
- [ ] Regarder dans Fichiers (hPanel) s'il reste d'anciens fichiers V1 dans `public_html` et si un dossier `.git` y existe.
- [ ] Ajouter la variante « site statique » au skill `hostinger-github-autodeploy`.

## Fichiers modifiés
- `04_code/.github/workflows/deploy.yml`, `04_code/.github/scripts/publish-deploy.sh` (nouveaux)
- `04_code/public/.htaccess` (règle `.git`, réécriture conditionnelle)
- `04_code/README.md` (section Déploiement)
- `05_release/Fiche-deploiement.md` (nouveau)
- `HANDOFF.md`, cette note
- Suivi mis à jour le 2026-11-14 : `../../COMPANY/Company-Profile.md`, `../../STRATEGY/Risques.md` (R12), `../../STRATEGY/Plan-12-Mois.md`, `../../MARKETING/Site-Web-V2.md`, `../../BUSINESS.md`, `04_code/_INDEX.md` (non commité)
- Session fille (variante site statique du skill) : `2026-11-13 Claude Code - Variante site statique du skill Hostinger.md`
