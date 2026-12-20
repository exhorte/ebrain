# Fiche de déploiement — {{projet}} (site statique)

> Générée avec le skill `hostinger-github-autodeploy`, **flux B (site statique)**. À ranger dans le
> dossier du projet (par exemple à côté du HANDOFF). Remplacer chaque `{{…}}`, supprimer ce qui ne
> s'applique pas. Indiquer le fuseau des heures (hPanel : fuseau de l'utilisateur ; GitHub : UTC).

## Principe

```
push sur {{branche de travail}} ──► GitHub Actions : {{npm ci + npm run build}} ──► {{out/}} publié sur la branche `{{deploy}}`
                                                                   │
                                  Hostinger (hPanel > Avancé > GIT) tire `{{deploy}}` dans public_html
```

`{{branche de travail}}` = code source (seule branche de travail). `{{deploy}}` = site construit, **ne
jamais la modifier à la main** : elle est écrite par le workflow, sans force-push. Seule la branche
`{{deploy}}` est suivie par Hostinger : suivre `{{branche de travail}}` déploierait le code source
(pas d'`index.html`) et casserait le site.

## Identité

| Élément | Valeur |
|---|---|
| Domaine | {{domaine}} (+ `www` : {{oui / non}}) |
| Dépôt GitHub | {{proprietaire}}/{{depot}} ({{public / privé}}) |
| **Branche de travail** | {{branche}} (confirmée par {{nom}} le {{date}} : chaque push va en production) |
| **Branche suivie par Hostinger** | {{deploy}} |
| Hébergement | {{Business Web Hosting}}, site classique (pas une application Node), `public_html` |
| Générateur | {{Next.js 16, output: "export"}} — sortie {{out/}} — Node {{22}} — {{npm}} |
| Date de la mise en place | {{date}} |

## Ce qui est en place

- **Workflow** `.github/workflows/deploy.yml` : déclenché à chaque push sur `{{branche}}` (et à la main :
  `workflow_dispatch`). `{{npm ci}}`, `{{npm run build}}`, contrôles de sortie ({{index.html, 404.html,
  page propre au projet, .htaccess avec la règle .git}}), puis `.github/scripts/publish-deploy.sh`.
  Aucun secret : seul le jeton fourni par GitHub, permission `contents: write`.
- **Script** `.github/scripts/publish-deploy.sh` : remplace le contenu de `{{deploy}}` par `{{out/}}`
  (fichiers cachés compris), commit « build: site statique de <sha> » signé de l'auteur du push
  (identité `noreply` GitHub, pas de bot), push **sans force**, rien si le site construit est identique.
- **hPanel** (Avancé > GIT) : dépôt `{{depot}}`, compte GitHub `{{compte}}`, branche `{{deploy}}`,
  répertoire `public_html`, badge « Déploiement automatique ». **Ne pas cliquer « Désactiver le
  déploiement automatique ».**
- **`public/.htaccess`** : {{HTTPS forcé, 404 de marque, redirections 301, cache}}, règle
  `RedirectMatch 404 /\.git`, réécriture des préchargements Next **uniquement si le fichier à plat
  n'existe pas** (`RewriteCond %{REQUEST_FILENAME} !-f`).

## Preuves ({{date}})

| Contrôle | Résultat |
|---|---|
| Pré-vol sans échec, build sur clone frais | {{OK, n pages}} |
| Premier run GitHub Actions (commit `{{sha}}`), branche `{{deploy}}` créée | {{succès, commit `{{sha}}`}} |
| Premier déploiement hPanel (« Déployer », branche `{{deploy}}` choisie dans le formulaire) | {{heure, durée, statut}} ; HTML en ligne identique à `index.html` de `{{deploy}}` : {{oui / non}} |
| **Vrai push** `{{sha}}` → run → commit `{{sha}}` sur `{{deploy}}` → hPanel | déployé **seul** à {{heure}}, {{durée}}, commit « build: site statique de {{sha}} » : {{oui / non}} |
| Pages, `robots.txt`, `sitemap.xml`, 404 de marque, `www` (`verify_live.py`) | {{200 / 404 attendus}} |
| HTTP → HTTPS | {{301}} |
| Fichiers du code source (`package.json`, `.github/…`) | {{404}} |
| `/.git/HEAD`, `/.git/config` | {{403 ou 404 ; jamais 200}} |
| Préchargements Next `/<page>/__next.<page>.__PAGE__.txt` | {{200}} |

## Pièges connus de cette mise en place

- hPanel préselectionne la branche par défaut (`{{branche de travail}}`, le code source) : choisir `{{deploy}}`.
- Le build Windows et le build Linux de Next 16 n'écrivent pas les préchargements `__next.<page>.__PAGE__.txt`
  au même endroit : ne plus envoyer d'`out/` construit en local dans `public_html`.
- Le GIT de hPanel clone dans `public_html` : la règle `.htaccess` sur `.git` est obligatoire.
- Ne plus modifier `public_html` à la main (Gestionnaire de fichiers, FTP).

## Retour arrière

- **Le plus simple** : `git revert` du commit fautif sur `{{branche de travail}}`, push : le workflow
  republie `{{deploy}}`, Hostinger redéploie.
- **Urgence** : « Redéployer » (Avancé > GIT) rejoue le dernier commit de `{{deploy}}` ; pour un état
  plus ancien, repousser un ancien commit sur `{{deploy}}` (geste de l'utilisateur) ou restaurer une
  sauvegarde hPanel. Archive de l'ancien site : {{chemin / aucune}}.

## Non vérifié / reste à faire

- [ ] **Sauvegarde hPanel avant le premier déploiement** : {{date de la dernière sauvegarde quotidienne / non contrôlée}}
- [ ] Build en échec : {{observé / non observé ; attendu : la branche de publication ne bouge pas}}
- [ ] Push sur une autre branche : {{aucune autre branche / non vérifié}}
- [ ] Dossier `.git` dans `public_html` : {{vérifié dans Fichiers / inconnu}}
- [ ] Anciens fichiers de `public_html` absents de la branche de publication : {{nettoyés / non inspectés}}
- [ ] Vulnérabilités signalées par hPanel (`npm audit --omit=dev`) : {{traitées / non regardées}}
- [ ] {{autre}}
