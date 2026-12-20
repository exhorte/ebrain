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

# 🧑‍💻 Variante « site statique » ajoutée au skill hostinger-github-autodeploy

## Objectif de la session
Capitaliser dans le skill `SKILLS/hostinger-github-autodeploy` le déploiement automatique d'un site statique réellement exécuté et prouvé pour exponentvalue.com (Actions + branche `deploy` + GIT de hPanel). Suite de [[2026-11-13 Claude Code - Déploiement automatique Hostinger]].

## Ce qui a été fait
- **Aiguillage** en phase 0 (SKILL.md) : flux A (application Node, flux existant) ou flux B (site statique) ; `preflight.py` affiche « Type de site » (l'export `output: 'export'` n'est plus « non couvert »), accepte `--publish-branch` et `--output-dir`, contrôle la branche de publication, le workflow, le script et les règles `.htaccess`, et, avec `--clean-build`, `out/index.html` et `.htaccess`. Testé en lecture seule sur ce dépôt (statique), sur le portfolio (Node, inchangé), sur un cas Vite et sur la garde « publication = travail ».
- **Nouvelle référence** `references/site-statique.md` (principe, deux branches, points à adapter, règles `.htaccess`, sauvegarde avant le premier déploiement, vérifications, pièges, retour arrière) ; `hpanel-parcours.md` §6 (Avancé > GIT) ; `depannage.md` (section flux B) ; `messages-types.md` 7 à 10 ; garde-fou 7 (ne pas toucher `public_html`, ne pas commiter sur `deploy`).
- **Modèles** `assets/site-statique/deploy.yml` et `publish-deploy.sh` (identiques octet pour octet à `04_code/.github/`), `assets/fiche-deploiement-site-statique.md`, `assets/readme-deploiement-site-statique.md`.
- `evals/evals.json` : scénario n° 5 (site statique, 13 assertions) + une assertion sur l'aiguillage au scénario 1 ; tableau « vérifié / non vérifié » mis à jour.
- **Copie** `~/.claude/skills/hostinger-github-autodeploy` resynchronisée (14 fichiers, empreintes `sha256` égales à la source ; `synced\` non touché) ; **archive** `SKILLS/hostinger-github-autodeploy.zip` régénérée et comparée fichier par fichier ; mémoire `reference-skill-hostinger-github-autodeploy.md` mise à jour.

## Décisions
- Les deux modèles sont gardés **identiques** aux fichiers qui ont tourné (la preuve du 2026-11-13 reste valable) ; les points à adapter sont listés dans la référence, pas dans les fichiers.
- Pour le flux B, la preuve d'automatisation exige un push qui **modifie le rendu** : une ligne de documentation ne change pas `out/` et ne publie rien.
- Le clic « Déployer » et l'autorisation GitHub restent des gestes de l'utilisateur (c'est ce qui a été vérifié) ; Claude ne les fait qu'avec un accord explicite.

## Problèmes rencontrés
- Non vérifié et écrit comme tel dans le skill : sauvegarde hPanel, build GitHub en échec, push sur une autre branche, `public_html` déjà rempli, dossier `.git` dans `public_html`, autres générateurs statiques, retour arrière (`git revert`, « Redéployer »).
- Le flux B n'a pas été rejoué sur un autre site : le skill décrit ce qui a été fait sur exponentvalue.com, pas un second essai.

## Prochaines actions
- [ ] Commiter `SKILLS/` (non suivi par git) : accord d'Exhorte requis.
- [ ] Cocher « Ajouter la variante site statique au skill » dans la note du même jour et remplacer la dernière ligne de `05_release/Fiche-deploiement.md` (« Écart avec le skill ») ; mettre à jour le HANDOFF.
- [ ] Contrôler la sauvegarde hPanel d'exponentvalue.com (toujours non faite).

## Fichiers modifiés
- `SKILLS/hostinger-github-autodeploy/` : `SKILL.md`, `references/` (site-statique, hpanel-parcours, depannage, messages-types), `assets/` (site-statique/, fiche et README site statique), `scripts/preflight.py`, `evals/evals.json` ; `SKILLS/hostinger-github-autodeploy.zip`
- `~/.claude/skills/hostinger-github-autodeploy/` (copie)
- cette note
