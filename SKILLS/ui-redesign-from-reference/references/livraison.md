# Livrer la refonte (git, PR, CI)

Commit, push et PR modifient l'état partagé du dépôt : ne les fais **que si
l'utilisateur le demande** (« fais le commit », « ouvre la PR », « push »).
Créer une branche locale au début du travail, en revanche, est sans risque et
recommandé.

## Branche

```bash
git status --short          # partir d'un arbre propre, sinon prévenir l'utilisateur
git checkout -b feat/ui-redesign-<nom-court>
```

## Avant le commit

- Nettoyage fait (route de prévisualisation, `.env.local` de test,
  `launch.json`, types générés) — voir `verification.md` §7.
- Types, lint, tests, build : tous verts (ou écarts préexistants identifiés).
- `git status` ne montre que les fichiers de la refonte ; ajoute-les par chemin
  (`git add package.json package-lock.json src`) plutôt que `git add -A`, pour
  ne jamais embarquer un secret ou un fichier personnel.
- Fichiers régénérés automatiquement par les outils (ex. bloc ajouté par
  `next dev` dans `AGENTS.md`) : ne les inclus pas sans le signaler.

## Message de commit

Un commit unique et descriptif convient à une refonte d'interface. Écris le
message dans un fichier (évite les problèmes de guillemets du shell) puis
`git commit -F fichier`. Structure :

```
Refonte de l'interface : <style> inspiré de <modèle>

<2-3 lignes : intention, palette, typo>

- Coque : …
- Tableau de bord : …
- Formulaires : …
- Résultats / détails : …
- Primitives shadcn : … ; ajout de …

Aucun changement de <moteur métier / API / schéma>.

<ligne d'attribution demandée par l'environnement, le cas échéant>
```

## Push et PR

```bash
git push -u origin feat/ui-redesign-<nom-court>
gh pr create --base main --head feat/ui-redesign-<nom-court> \
  --title "Refonte de l'interface : …" --body-file <fichier>
```

Le corps de PR suit `assets/pr-template.md`. La section « Tests » doit être
honnête : ce qui a été vérifié **et** ce qui reste à vérifier avec les vraies
données (création, enregistrement, suppression, export…). Si `gh` est lent ou
semble bloqué, lance-le en arrière-plan et lis sa sortie ensuite.

## Après l'ouverture

- Lis l'état de la PR et de la CI (outil de suivi de PR de l'environnement, ou
  `gh pr checks <n>`), sans boucle de polling.
- Un commentaire automatique de Vercel/Netlify annonçant un déploiement de
  prévisualisation « Ready » n'est pas une demande de modification : rien à
  corriger. Communique plutôt l'URL de prévisualisation à l'utilisateur, c'est
  là qu'il pourra tester avec ses vraies données.
- Échec de CI : lis les journaux, corrige, revérifie, pousse un nouveau commit
  (jamais de force-push ni de rebase sans demande).
