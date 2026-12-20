---
type: project
title: "PROFESSIONAL"
aliases: ["Professional Identity & Career OS", "Career OS"]
status: active
health: on-track
domain: life
priority: high
outcome: "Un recruteur, une entreprise ou une université comprend en moins de 2 minutes qui je suis, ce que je sais concevoir, et trouve des preuves vérifiables : GitHub, LinkedIn, portfolio et CV racontent la même histoire. (proposition tirée des instructions du Project claude.ai, à valider)"
start: "2026-10-27"
due:
progress: 10
repo: ""
business: "[[ExponentValue]]"
created: "2026-10-27"
updated: "2026-10-27"
review:
origin: ai
agent: claude-code
verified: false
---

# 🧭 PROFESSIONAL

> Pilotage de l'identité professionnelle numérique : GitHub, LinkedIn, portfolio, CV, veille marché.
> Miroir local du Project claude.ai **« Professional Identity & Career OS »**.

## 🎯 Outcome
Voir le champ `outcome` ci-dessus (à valider par Exhorte).

## Règle directrice
Chaque amélioration doit servir une réalisation réelle, une compétence démontrable, une opportunité identifiable ou un objectif précis. Aucune compétence, expérience ou chiffre sans preuve.

## Surfaces pilotées
| Surface | URL / emplacement | Dossier de suivi |
|---|---|---|
| GitHub | https://github.com/exhorte | `ANALYSES/GITHUB/`, `LIVRABLES/GITHUB/`, dépôt profil local `../exhorte_github_profil/` |
| Portfolio | https://exhorte.dev (code : `../portfolio/04_code/`) | projet [[10_PERSONAL/15_PORTFOLIO/PROJECT\|portfolio]] |
| LinkedIn | https://www.linkedin.com/in/exhorte-baboka-boumba | `ANALYSES/LINKEDIN/`, `LIVRABLES/LINKEDIN/` |
| CV | `../JOB/DOCUMENTATION/CV/` + `public/cv-exhorte-mboumba.pdf` | `ANALYSES/CV/`, `LIVRABLES/CV/` |

## Arborescence
```
PROFESSIONAL/
├─ PROJECT.md · HANDOFF.md · TASKS.md   ← point d'entrée
├─ ANALYSES/         analyses DATÉES, une branche par surface
│  ├─ README.md      index + journal des mises à jour
│  ├─ GITHUB/ · LINKEDIN/ · PORTFOLIO/ · CV/ · POSITIONNEMENT/ · MARCHE/
├─ SESSIONS/         historique des sessions de discussion (1 fichier / session)
├─ DECISIONS/        journal des décisions (D-001, D-002…)
├─ LIVRABLES/        textes et fichiers produits, prêts à publier (non publiés tant que non validés)
│  └─ GITHUB/ · LINKEDIN/ · PORTFOLIO/ · CV/
├─ RESEARCH/         veille marché brute (offres, tendances, sources)
├─ DOCUMENTATION/    CONVENTIONS.md (nommage, protocole de mise à jour)
└─ _TEMPLATES/       analyse · session · décision
```
Le détail du portfolio (plan, code, suivi, mémoire de session) vit dans `../portfolio/` ; ce projet ne le duplique pas.

## Fichiers du projet
- [[HANDOFF]] · [[TASKS]] · [[ANALYSES/README|Index des analyses]] · [[DOCUMENTATION/CONVENTIONS|Conventions]]

## Notes liées
```base
filters:
  and:
    - 'file.hasLink(this.file)'
views:
  - type: table
    name: Notes liées
    order:
      - file.name
      - type
      - status
      - file.mtime
```
