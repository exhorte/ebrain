# Messages types à l'utilisateur

À adapter, jamais à copier mécaniquement. Écrire dans la langue de l'utilisateur.

## 1. Question sur la branche (phase 0, toujours)

> Quelle branche de `PROPRIETAIRE/DEPOT` Hostinger doit-il suivre ? Chaque push sur cette
> branche déclenchera un déploiement. Branches trouvées : `main` (par défaut), `develop`, …
> Les autres branches ne déploieront rien.

Avec un outil de question à choix : une option par branche (4 au plus, la branche par défaut en
premier avec la mention « par défaut du dépôt »), le reste en saisie libre. Ne pas déduire la
réponse de la branche courante du dossier local.

## 1 bis. Branche déjà nommée par l'utilisateur

> Je déploie la branche `BRANCHE` (elle existe sur GitHub, local et distant identiques) :
> chaque push dessus ira en production. C'est bien celle-ci ?

## 2. Accord de bascule du domaine (phase 3)

> Je suis arrêté juste avant « Confirmer » : hPanel accepte `DOMAINE` pour la nouvelle
> application Git, mais cela change la production.
> - L'ancien site n'est pas supprimé : il est déplacé vers un domaine temporaire Hostinger.
> - `DOMAINE` pointe alors vers la nouvelle application, **vide jusqu'au premier déploiement**
>   (comptez quelques minutes).
> - Le cache du CDN peut servir d'anciennes pages un moment.
> - Retour arrière : l'ancien site garde son dernier déploiement valide.
> Tu dois être prêt juste après : [autoriser GitHub dans Chrome / rien d'autre à faire].
> Je confirme le déplacement ?

Attendre un « oui » explicite.

## 3. Autorisation GitHub (phase 4, seulement si le compte n'est pas relié)

> hPanel ouvre la page d'autorisation GitHub. Je ne peux pas l'accepter à ta place. Dans la
> fenêtre Chrome : choisis l'accès limité au seul dépôt `DEPOT` (« Only select repositories »),
> puis valide. Dis-moi quand c'est fait, je reprends.

## 4. Variables d'environnement (phase 4)

> Le code utilise ces variables : `NOM_1`, `NOM_2`. Saisis toi-même leurs valeurs dans
> « Variables d'environnement » de l'assistant (je ne saisis jamais de secret). Dis-moi quand
> c'est fait, ou si tu veux que je poursuive sans.

## 5. Test d'un vrai push (phase 7)

> Pour prouver que le déploiement est automatique, pousse un changement sans risque sur la
> branche `BRANCHE` (ici une ligne de documentation). Tu restes seul auteur du commit.

```bash
git -C "DOSSIER" add FICHIER
```
```bash
git -C "DOSSIER" commit -m "docs: test du déploiement automatique"
```
```bash
git -C "DOSSIER" push origin BRANCHE
```

> Dis-moi « fait » : je vérifie qu'une nouvelle ligne apparaît dans Déploiements (commit
> `…`, branche `BRANCHE`, statut Terminé, « Actuel »), puis le site en ligne.

N'ajouter que le fichier voulu : pas de `git add .` tant qu'un fichier parasite non suivi
traîne (un ancien `layout.tsx` a déjà cassé un build local).

## 6. Clôture (phase 8)

Résumer en trois blocs : **ce qui est en place** (domaine, dépôt, branche, réglages, premier
déploiement, badge automatique), **ce qui a été prouvé** (push réel, site en ligne, ancien
site conservé), **ce qui reste ou n'est pas vérifié** (ancienne application à supprimer plus
tard avec accord, vulnérabilités, comportement d'un build en échec avec Git, autres branches).

---

# Flux B — site statique (voir `site-statique.md`)

La question sur la branche de travail est le message 1 / 1 bis (phase 0). Le message 5 (push de
test) ne convient pas tel quel : voir le message 10.

## 7. Branche de publication (flux B, phase 0)

> Le workflow écrira le site construit sur la branche `deploy` de `PROPRIETAIRE/DEPOT`, et
> Hostinger ne suivra que celle-là : `BRANCHE_TRAVAIL` reste la seule branche où tu commites.
> `deploy` n'existe pas encore (elle sera créée) / existe déjà : son contenu serait remplacé par
> le site construit, sans force-push. C'est bien ce nom ?

Choisir la variante selon le pré-vol (`--publish-branch`). Si elle existe avec autre chose qu'une
ancienne publication de ce site : proposer un autre nom.

## 8. Commit et push des modèles (flux B, phase B3)

> J'ai copié le workflow et le script de publication dans le dépôt (et ajusté : `BRANCHE_TRAVAIL`,
> Node, dossier de sortie). Rien n'est commité. Pour les envoyer, avec toi seul comme auteur :

```bash
git -C "DOSSIER" add .github/workflows/deploy.yml .github/scripts/publish-deploy.sh
```
```bash
git -C "DOSSIER" commit -m "ci: publication du site statique sur la branche deploy"
```
```bash
git -C "DOSSIER" push origin BRANCHE_TRAVAIL
```

> Attention : ce push déclenche tout de suite le workflow (et donc la création de `deploy`), pas
> encore Hostinger. Dis-moi « fait » : je suis le run dans l'onglet Actions.

Ne `git add` que ces fichiers (+ `public/.htaccess` s'il a changé) : pas de `git add .`. Si le
dépôt a des changements non commités sans rapport, les signaler au lieu de les embarquer.

## 9. Accord avant le premier « Déployer » (flux B, phase B4)

> Je m'arrête avant « Déployer » dans hPanel (Avancé → GIT), parce que cela change la production :
> - Hostinger va tirer la branche `deploy` dans `public_html` : le site en ligne devient celui de
>   `deploy`. Ce qu'il advient des fichiers actuels de `public_html` qui ne sont pas dans `deploy`
>   n'a pas été vérifié.
> - Le run GitHub Actions est vert et `deploy` contient bien `index.html` et `.htaccess`.
> - Sauvegarde hPanel : dernière sauvegarde quotidienne le `DATE` / **je n'ai pas pu la vérifier** :
>   peux-tu la contrôler (menu du site → Sauvegardes) avant ?
> - Retour arrière : `git revert` sur `BRANCHE_TRAVAIL` (le workflow republie), ou la sauvegarde.
> Dans le formulaire, hPanel préremplit `main` (le code source) : il faut choisir `deploy`.
> Tu cliques toi-même sur « Déployer » / je le fais avec ton accord ?

Attendre un « oui » explicite, pour ce geste précis.

## 10. Preuve par un vrai push (flux B, phase B7)

> Pour prouver que le déploiement est automatique, pousse sur `BRANCHE_TRAVAIL` un changement qui
> modifie le **rendu** (un texte du site, un commentaire dans `public/.htaccess`…) : un changement
> de documentation seule ne change pas `out/` et ne publie rien. Tu restes seul auteur du commit.

Mêmes commandes que le message 5 (`git add` du seul fichier voulu, `commit`, `push origin
BRANCHE_TRAVAIL`).

> Dis-moi « fait » : je vérifie le run Actions, le nouveau commit « build: site statique de … »
> sur `deploy`, puis hPanel (Avancé → GIT, Dernier déploiement : Terminé, sans clic de ta part),
> puis le site en ligne.
