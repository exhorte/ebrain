# Fiche de déploiement — {{projet}}

> Générée avec le skill `hostinger-github-autodeploy`. À ranger dans le dossier du projet
> (par exemple à côté du HANDOFF). Remplacer chaque `{{…}}`, supprimer ce qui ne s'applique pas.

## Identité

| Élément | Valeur |
|---|---|
| Domaine | {{domaine}} (+ `www` : {{oui / non}}) |
| Dépôt GitHub | {{proprietaire}}/{{depot}} ({{public / privé}}) |
| **Branche suivie** | {{branche}} (choisie par {{nom}} le {{date}}) |
| Application Hostinger | {{type}} — plan {{plan}} — « Hébergement d'applications web {{n}} / {{limite}} » |
| Date de la mise en place | {{date}} |

## Réglages de compilation

| Réglage | Valeur |
|---|---|
| Préréglage de framework | {{Next.js / autre}} |
| Version de Node | {{22.x}} |
| Répertoire root | {{./}} |
| Gestionnaire de paquets | {{npm}} |
| Commande de compilation | {{npm run build}} |
| Répertoire de sortie | {{.next}} |
| Variables d'environnement (noms) | {{aucune / NOM_1, NOM_2}} — valeurs saisies par {{nom}} |

## Ce qui est en place

- Déploiement automatique : {{activé (badge vert, texte « Les modifications de Git se déploient automatiquement »)}}
- Premier déploiement : commit `{{sha}}`, {{durée}}, {{statut}}
- Ancienne application (retour arrière) : `{{xxx}}.hostingersite.com`, conservée jusqu'au {{date}}

## Preuves

- [ ] Pré-vol sans échec (`preflight.py`), build sur clone frais réussi
- [ ] Site en ligne contrôlé (`verify_live.py` : pages, 404, `www`, texte attendu)
- [ ] Vrai push : commit `{{sha}}` → nouvelle ligne dans Déploiements, Terminé, « Actuel »
- [ ] Comportement d'un build en échec avec Git : {{vérifié / non vérifié}}
- [ ] Push sur une autre branche : {{ne déploie pas / non vérifié}}

## Reste à faire

- [ ] Supprimer l'ancienne application (accord explicite requis) : {{date prévue}}
- [ ] Vulnérabilités signalées par hPanel : {{à traiter / traitées}}
- [ ] {{autre}}

## Retour arrière

Pousser un `git revert` sur `{{branche}}` (le déploiement automatique republie). Si
l'application Git est irrécupérable : rattacher `{{domaine}}` à l'ancienne application
(procédure à confirmer dans hPanel avant d'agir).
