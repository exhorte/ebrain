---
type: session
date: 2026-12-06
project: "[[10_PERSONAL/11_JOURNAL/01_PLANNING/README|Personal Management]]"
agent: claude-code
origin: ai
verified: false
created: 2026-12-06
---

# 🧑‍💻 2026-12-06 — Construction du système Personal Management

## Objectif de la session

Construire dans `10_LIFE/01_PLANNING/` un système complet de gestion de vie (Year > Month > Week > Day, Eisenhower, routines, finances XOF, revues, trading, dashboards), selon le cahier des charges d'Exhorte.

## Ce qui a été fait

- Phase 1 : audit (01_PLANNING vide, 7 notes de l'ancien système supprimées sans commit, aucun plugin communautaire, Trading Workspace = `50_TRADING/` + `01_DASHBOARD/📈 Trading`).
- Phase 2 : plan validé par Exhorte ; anciennes notes laissées supprimées sur sa décision.
- Phases 3 à 6 : documentation, configuration, références, 19 templates, 5 commandes Templater, moteur `pm_core.js`, vue `pm_view.js`, CLI `pm.js`.
- Phase 7 : 13 tests du cahier des charges + tests complémentaires, tous verts, en vault temporaire.
- Phase 8 : génération réelle de 2026 / décembre / semaine du 6 au 12 décembre ; `check` à 0 erreur ; rapport final.

## Décisions

- Moteur JavaScript unique partagé par Templater, la CLI et DataviewJS (testable hors Obsidian).
- Configuration, routines et catégories financières en blocs JSON dans des notes.
- Pas de Daily Notes natif, pas de Bases pour les finances, pas de plugin Tasks (raisons dans le README).
- Emprunts dans une section *Non-Income Inflows* non comptée ; remboursements en `Debt`.

## Problèmes rencontrés

- Git Bash inutilisable (fork) → PowerShell.
- Un remplacement PowerShell a vidé un tableau du README (expansion de `$1`) : corrigé.

## Prochaines actions

- [ ] Exhorte : installer Dataview + Templater, vérifier le rendu.
- [ ] Exhorte : remplir YEAR_PLAN / MONTH_PLAN / WEEK_PLAN.
- [ ] Statuer sur les propositions hors périmètre (rapport final § 7).

## Fichiers modifiés

- Créés : tout `10_LIFE/01_PLANNING/` (hors anciens fichiers), 2 rapports dans `70_INBOX/To-Process/`.
- Aucun autre fichier du vault modifié.
