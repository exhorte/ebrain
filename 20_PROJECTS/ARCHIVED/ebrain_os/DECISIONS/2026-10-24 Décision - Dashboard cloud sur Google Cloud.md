---
type: decision
date: "2026-10-24"
status: accepted
project: "[[20_PROJECTS/ACTIVE/ebrain_os/PROJECT|ebrain_os]]"
business: ""
domain: software
created: "2026-10-24"
origin: ai
agent: claude-code
verified: false
---

# ⚖️ Décision - Dashboard cloud sur Google Cloud

## Contexte
Objectif d'Exhorte : un dashboard accessible **partout où il peut se connecter**, déployé sur Google Cloud. Le dashboard actuel (`ebrain-dashboard`) lit et écrit le vault avec le système de fichiers local. Un conteneur Cloud Run n'a pas de disque persistant, et le vault contient des données personnelles. Le dashboard n'a aucune authentification.

## Options considérées
1. **Source des données** — dépôt GitHub privé (choisi) / bucket Cloud Storage monté / base de données dédiée.
2. **Écriture en ligne** — lecture seule / lecture + capture dans l'inbox / lecture-écriture complète (choisi).
3. **Connexion** — Google Sign-In limité à un compte (choisi) / Identity-Aware Proxy / mot de passe unique.

## Décision
- Cloud Run clone le vault depuis un **dépôt GitHub privé** (jeton dans Secret Manager).
- Les écritures se font par **commit sur ce dépôt**, avec Exhorte comme **seul auteur** et sans aucun `Co-Authored-By`.
- Connexion par **Google Sign-In**, limitée à l'adresse e-mail d'Exhorte, **vérifiée côté serveur**.
- `11_LIFE_PRIVATE/` n'est jamais dans le dépôt (exclu par `.gitignore`).
- Premières pages : Accueil (focus, tâches du jour), Inbox + capture rapide, Projets, Trading et finance.

## Conséquences
- Positives : le dépôt sert aussi de sauvegarde, d'historique et de base pour Claude cloud ; peu de code à changer (le dashboard lit un clone local).
- Négatives / risques :
  - écrire depuis Internet agrandit la surface d'attaque : liste blanche d'e-mail côté serveur, jeton GitHub limité à ce seul dépôt, journalisation ;
  - conflits possibles entre Obsidian (local) et le dashboard (cloud) : `git pull` avant d'éditer, écritures conditionnées au `sha` du fichier ;
  - le dashboard doit ignorer `11_LIFE_PRIVATE/` et ne pas exposer les fiches `15_DOCUMENTS` sans raison.
- Prérequis restants : Google Cloud CLI (non installé), projet GCP avec facturation, dépôts GitHub privés (vault et dashboard), inventaire du code dans le vault avant `git init`, correction du chemin du vault dans `lib/vault/config.ts`.

## Règle d'auteur unique (même jour)
- Hook `commit-msg` (`ebrain-dashboard/scripts/git-hooks/commit-msg`) : refuse un autre auteur que l'identité du dépôt et retire toute ligne `Co-Authored-By`. Installé dans le dashboard ; à installer dans le vault au moment du `git init`.
- Réglage Claude Code : `attribution` vide dans `~/.claude/settings.json` (déjà en place) et dans `.claude/settings.json` du vault et du dashboard, pour que les sessions cloud le respectent aussi.
- Historique existant : 13 lignes `Co-Authored-By` dans 6 dépôts de projets (non modifiées, voir le suivi de session).

## Révision
À revoir si l'écriture en ligne pose un problème : repasser en lecture seule avec `PERSONAL_OS_READONLY=true`.
