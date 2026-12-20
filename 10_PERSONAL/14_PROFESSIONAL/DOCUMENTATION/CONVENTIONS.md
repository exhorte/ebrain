---
type: doc
title: "Conventions — PROFESSIONAL"
project: "[[10_PERSONAL/14_PROFESSIONAL/PROJECT|PROFESSIONAL]]"
created: 2026-10-27
updated: 2026-10-27
origin: ai
agent: claude-code
verified: false
---

# Conventions de sauvegarde et de mise à jour

## 1. Où ranger quoi
| Je produis… | Dossier | Nom de fichier |
|---|---|---|
| Une analyse (état des lieux, audit, diagnostic) | `ANALYSES/<SURFACE>/` | `AAAA-MM-JJ_<sujet>.md` |
| Le compte rendu d'une session de discussion | `SESSIONS/` | `AAAA-MM-JJ_S<NN>_<sujet>.md` |
| Une décision prise | `DECISIONS/` | ligne dans `DECISIONS/README.md` (+ fichier si longue) |
| Un texte prêt à publier (bio, README, post, CV) | `LIVRABLES/<SURFACE>/` | `AAAA-MM-JJ_<objet>.md` |
| Veille brute (offres, articles, tendances) | `RESEARCH/` | `AAAA-MM-JJ_<thème>.md` |

Surfaces : `GITHUB`, `LINKEDIN`, `PORTFOLIO`, `CV`, `POSITIONNEMENT`, `MARCHE`.

## 2. Règle de mise à jour progressive
1. **Ne jamais écraser une analyse datée.** Une nouvelle photographie = un nouveau fichier daté, avec `supersedes:` pointant vers le précédent.
2. Mettre à jour **le journal** de `ANALYSES/README.md` (une ligne par analyse : date, surface, fichier, ce qui a changé).
3. Mettre à jour `HANDOFF.md` (état actuel, prochaines actions) et `TASKS.md` à la fin de chaque session.
4. Un livrable publié passe de `status: draft` à `status: published` avec la date et l'URL de publication ; il n'est jamais publié sans validation explicite.
5. Chaque affirmation sur une compétence ou un projet cite sa **preuve** (dépôt, fichier, test, URL). Sans preuve → marqué « à étayer ».

## 3. Statuts utilisés dans les analyses
`réalisé` · `en cours` · `planifié` · `envisagé` (jamais présenter un `envisagé` comme `réalisé`).

## 4. Branches Git (code)
Le dossier de suivi n'est pas un dépôt Git. Les dépôts de code (`portfolio/04_code`, `exhorte_github_profil`) ont chacun leur Git :
- `main` = ce qui est publié / déployé.
- Travail en cours : branche `feat/<sujet>` ou `content/<sujet>` ; fusion dans `main` après `npm run lint` + `npm run build` (portfolio).
- Une fusion sur GitHub ne met **pas** le portfolio en ligne (déploiement Hostinger séparé) : toujours noter la date de déploiement dans `HANDOFF.md`.

## 4 bis. Règle commit / push (Exhorte, 2026-10-28)
L'agent **ne commite ni ne pousse jamais**. Il prépare, vérifie (lint + build), puis donne les commandes exactes à Exhorte, qui les exécute lui-même. Il peut créer des branches locales et indexer (`git add`) seulement pour faciliter ce commit, et le signale.

## 5. Reprise d'une session
Un agent (ou moi dans 3 semaines) lit dans cet ordre : `HANDOFF.md` → `TASKS.md` → dernier fichier de `SESSIONS/` → dernières lignes du journal `ANALYSES/README.md`.
