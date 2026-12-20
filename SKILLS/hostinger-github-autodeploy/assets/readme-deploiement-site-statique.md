## Déploiement

> Modèle du skill `hostinger-github-autodeploy`, flux B (site statique). Section de README en
> français ; à traduire si le README du projet est en anglais. Remplacer chaque `{{…}}`.

Le déploiement est **automatique** (depuis le {{date}}). Ne plus envoyer `{{out/}}` à la main dans `public_html`.

```
push sur {{main}} ──► GitHub Actions : {{npm ci + npm run build}} ──► {{out/}} publié sur la branche `{{deploy}}`
                                                                   │
                              Hostinger (hPanel > Avancé > GIT) tire `{{deploy}}` dans public_html
```

1. Avant de pousser : `{{npm run lint}}` et `{{npm run build}}`.
2. `git push origin {{main}}` : le workflow `.github/workflows/deploy.yml` construit le site et pousse
   `{{out/}}` sur la branche `{{deploy}}` (suivi dans l'onglet Actions de GitHub, environ {{1 min 30}}).
3. Hostinger déploie `{{deploy}}` dans `public_html` quelques secondes plus tard (hPanel > Sites web >
   {{domaine}} > Avancé > GIT, ligne « Dernier déploiement »).
4. Contrôler le site en ligne. Si une page ancienne reste servie : Tableau de bord > Cache > Vider le cache.

Règles :
- **`{{main}}` est la seule branche de travail.** `{{deploy}}` est écrite par le workflow : ne jamais y
  commiter. Hostinger ne doit suivre que `{{deploy}}` (suivre `{{main}}` déploierait le code source et
  casserait le site).
- Ne pas désactiver « Déploiement automatique » dans hPanel et ne plus modifier `public_html` à la
  main (Gestionnaire de fichiers, FTP).
- Si le build échoue sur GitHub, `{{deploy}}` ne devrait pas bouger et le site resterait sur sa
  dernière version (attendu, non observé) : corriger, pousser de nouveau.
- Un changement de documentation seule ne modifie pas le site construit : le workflow ne publie rien.
- Retour arrière : `git revert` du commit fautif sur `{{main}}`, puis push.

`public/.htaccess` (copié dans `{{out/}}` puis dans `public_html`) porte : {{HTTPS, page 404, redirections, cache}},
le blocage de `.git`, et la réécriture des fichiers de préchargement de Next (`__next.<page>.__PAGE__.txt`).
Selon la plateforme, Next les écrit à plat (build Linux de GitHub) ou dans un dossier (build Windows) :
la réécriture ne s'applique que si le fichier demandé n'existe pas.

Détail, preuves et points non vérifiés : {{chemin de la fiche de déploiement}}.
