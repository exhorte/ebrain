---
type: handoff
title: "Handoff — ebrain_os"
project: "[[20_PROJECTS/ACTIVE/ebrain_os/PROJECT|ebrain_os]]"
updated: "2026-11-22"
last_agent: claude-code
---

# 🤝 Handoff

> Le **seul** fichier qu'un agent (ou moi dans 3 semaines) doit lire pour reprendre ce projet.

> Ce handoff n'existait pas : il a été créé le 2026-10-24 par claude-code et **ne couvre que la dernière session** (import du dossier google-drive). Le reste de l'état du projet est dans `PROJECT.md`, `ROADMAP.md` et `TASKS.md`.

## État actuel
Le dossier `google-drive` a été classé dans le vault. Les originaux sensibles sont dans `11_LIFE_PRIVATE/` (dossier renommé depuis `LIFE_PRIVATE` ; dans le vault, exclu de Git, d'Obsidian et du dashboard, non chiffré pour l'instant).

Dashboard (2026-10-24) : `ebrain-dashboard`, branche `main` (7 commits ; les 6 premiers, jusqu'à `201120a`, sont sur le dépôt privé https://github.com/exhorte/ebrain-dasboard ; le dernier, `f8e6a91` (exclusion de `11_LIFE_PRIVATE`), est commité mais **pas encore poussé** ; `feat/dashboard-pages` reste sur GitHub et peut être supprimée), a maintenant quatre pages (Accueil, Inbox + capture, Projets, Trading et finance) et une visionneuse de notes, au design ExponentValue. Vérifié en local : typecheck, build, mobile, mode sombre, et lecture-écriture sur une **copie** du vault (capture, classement, projet, trade, note du jour, case à cocher). Il ignore `11_LIFE_PRIVATE/` (`PRIVATE_FOLDERS` dans `lib/vault/config.ts` et mention du README) et ne lit des dossiers de projets-dépôts Git que leurs fichiers d'ancrage. Reste pour le cloud : dépôt GitHub privé du vault (le vault n'est pas encore un dépôt Git), lecture du vault depuis GitHub, connexion Google, écritures par commit. Vérifié le 2026-10-24 : Google Cloud CLI 590.0.1 est installé et connecté (compte exhortemboumbaba@gmail.com), mais aucun projet GCP par défaut n'est défini, aucun projet n'est dédié au dashboard, et l'unique compte de facturation (« Mon compte de facturation ») est **fermé** (`OPEN: False`) : Cloud Run ne pourra pas être déployé avant sa réactivation ou le choix d'un autre compte. Côté code, le dashboard ne sait encore que lire le disque local : pas de Dockerfile, pas de `output: "standalone"`, pas d'authentification Google, pas de lecture depuis GitHub, pas d'écriture par commit. Le dépôt GitHub du vault n'existe pas encore (seul `ebrain-dasboard` existe, privé). `npm run lint` est cassé (eslint 10 incompatible avec eslint-config-next 16.3.4) : utiliser `npx eslint@9`.

## Ce qui est terminé
- Import et classement de 112 fichiers (voir [[2026-10-24 Claude Code - Import google-drive]]).
- Exclusions mises à jour après le renommage en `11_LIFE_PRIVATE` : `.gitignore` du vault, `.obsidian/app.json`, `PRIVATE_FOLDERS` du dashboard, règle d'`AGENTS.md` (voir [[2026-10-24 Claude Code - Exclusions 11_LIFE_PRIVATE]]). Les anciens chemins `LIFE_PRIVATE/` ont été remplacés par `11_LIFE_PRIVATE/` (45 occurrences, 22 fichiers) dans les 18 fiches `15.xx`, les `PROJECT.md` de Recherche-Emploi et Migration-Internationale, la note To-Process `Import google-drive - à valider` et la note de décision du dashboard. La note de session d'historique `Import google-drive` garde volontairement l'ancien nom. Les 18 `location` résolvent sous le nouveau nom.
- Règle `04_code/` ajoutée au `.gitignore` du vault (2026-10-25). Vérifiée par simulation de `git add -A` sur le vrai vault : aucun fichier de `04_code`, de `11_LIFE_PRIVATE`, de `node_modules` ni `.env` ne serait versionné.

- 2026-11-22 : `50_TRADING/53_STRATEGIES/` réorganisé en `Discretionary/` et `Algorithmic/` (index [[STRATEGIES]]), templates `Strategy-Algo` et `Backtest` créés (voir [[2026-11-22 Claude Code - Structure stratégies algorithmiques]]). Rien n'est encore importé dans `Algorithmic/`.

## Ce qui reste
- Traiter [[2026-10-24 Import google-drive - à valider]] (décisions, fiches 15.xx, chiffrement).
- Importer le fichier de stratégie algorithmique d'Exhorte (chemin à donner) et traiter [[2026-11-22 Schema - strategies algorithmiques]] (amendements de `PROPERTY-SCHEMA`, tag, dashboard ; rôle de `57_SYSTEMS/`).

## Bloqueurs
- Compte de facturation Google Cloud fermé (`OPEN: False`) : à réactiver par Exhorte dans la console avant tout déploiement Cloud Run.
- Pièges restants avant le premier `git add` du vault (simulation du 2026-10-25, 501 entrées) : `20_PROJECTS/ARCHIVED/ISI.zip` (149,7 Mo : GitHub refuse un fichier de plus de 100 Mo), deux dépôts imbriqués que Git ajouterait comme « gitlinks » vides (`20_PROJECTS/ACTIVE/algoPaperTradingSystem/_archive/reference_repo` et `20_PROJECTS/PERSONAL/exhorte_github_profil`), deux `debug.log` (`20_PROJECTS/ACTIVE/` et `SKILLS/`) et `SKILLS/ui-redesign-from-reference.zip`. Exhorte s'en occupe lui-même (2026-10-27) : **un agent ne modifie plus le `.gitignore` du vault** sans nouvelle demande explicite de sa part.
- Les dossiers `04_code` de `elron` et `oralec` n'ont pas de `.git` à la racine (22 et 17 entrées) : à vérifier, sinon leur code ne serait sauvegardé nulle part une fois exclu du dépôt du vault.
- `ebrain_os` a été déplacé de `20_PROJECTS/ACTIVE/` vers `20_PROJECTS/ARCHIVED/` (constaté le 2026-10-25) : à confirmer par Exhorte. 7 liens `20_PROJECTS/ACTIVE/ebrain_os` dans 5 notes sont désormais cassés (dont le champ `project:` de cette note).

## Dernières décisions
- Originaux sensibles dans `11_LIFE_PRIVATE/` (dans le vault, exclu de Git), sur demande d'Exhorte. Le texte de confidentialité de [[Documents-Index]] est à mettre à jour.
- Le dossier a été renommé `LIFE_PRIVATE` → `11_LIFE_PRIVATE` (nom aligné sur la convention numérotée) ; les exclusions suivent ce nom exact : tout autre nom de dossier privé doit être ajouté aux quatre endroits.

- Décision du 2026-10-25 : seuls les dossiers `04_code/` (le code, qui a son propre dépôt Git) sont exclus du futur dépôt du vault ; tout le reste peut être commité et poussé. Règle ajoutée au `.gitignore` du vault ; Obsidian et le dashboard ne sont pas modifiés pour l'instant.
- Décision du 2026-10-27 : Exhorte gère lui-même le reste du `.gitignore` du vault. Il a refusé que l'agent ajoute `*.zip`, `*.log`, `reference_repo/` et `exhorte_github_profil/` ; les agents n'y touchent plus.

## Prochaines actions
1. Chiffrer `11_LIFE_PRIVATE`.
2. Valider les 18 fiches `15.xx` créées le 2026-10-24 (`verified: false`) et renseigner `expires` + emplacement physique.
3. Pousser le commit `f8e6a91` d'`ebrain-dashboard` (exclusion de `11_LIFE_PRIVATE`) sur GitHub.
4. Avant le premier `git init` du vault : les pièges restants (voir Bloqueurs : `ISI.zip`, dépôts imbriqués, journaux) sont traités par Exhorte lui-même, pas par un agent ; ensuite, contrôler avec `git check-ignore -v 11_LIFE_PRIVATE/` et `04_code/` que les deux sont bien ignorés. Une simulation sans écriture est possible avec un dépôt Git temporaire (`--git-dir` hors du vault, `add -A -n`).

## Fichiers importants
- `70_INBOX/To-Process/2026-10-24 Import google-drive - à valider.md`

## Liens importants
- 

## Instructions pour le prochain agent
- Lire `PROJECT.md` puis `TASKS.md`.
