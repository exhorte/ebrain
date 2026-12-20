---
type: session
date: "2026-11-05"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-05"
---

# 🧑‍💻 Cycle de vie des workers MT5 — ADR 0037, validation 1 sur 3

## Objectif de la session
Établir pourquoi le cœur avait été coupé de MT5 à plusieurs reprises le 2026-11-05, puis, sur la demande d'Exhorte (« écris l'ADR, puis corrige la fuite de workers MT5 »), corriger le défaut de cycle de vie des workers, avec trois validations distinctes et sans passage à `armed` ni `autonomous`.

## Ce qui a été fait
- **Analyse en lecture seule** (journaux Windows, journal du terminal MT5, journaux de la base, événements du cœur, table `ticks`, incidents) : ni le courtier, ni Windows, ni les tests MT5 ; chaque série est une reconnexion du superviseur ; huit paires de processus worker restées vivantes. **Défaut reproduit** avec la vraie classe `SubprocessTransport` et le backend simulé.
- **ADR 0037** (`04_code/context/adr/0037-…`) : une annulation termine le worker et son arbre ; `shutdown` ne démarre jamais de worker ; `connect()` nettoie sur annulation ; compteur `mt5Workers` dans la santé. Laissés ouverts : le délai du job `supervisor` et le déclencheur des coupures. Coût connu noté.
- **Correctif**, tests écrits avant (rouges, puis verts) : `transport.py` (`WorkerLedger`, `_kill_tree`, `_kill` borné, annulation, `shutdown`), `accounts.py`, `system.py` (route et schéma), `generated.ts` régénéré.
- **Vérifié** : pytest **2 920 passés, 15 ignorés** (18 min 4 s), `ruff`, `mypy`, `gen-types --check`, `tsc`, `eslint`, `vitest` 270 ; aucun worker simulé resté vivant.
- **Commité et poussé** dans `04_code` : `068e82b` (l'écran Compte affiche la commission du compte), `9dbc774` (ADR 0037 et correctif).

## Décisions
- Kill sur annulation plutôt que laisser vivre : le thread de lecture ne s'annule pas et un worker bloqué dans un appel natif garde ses enfants ; coût accepté (un rattachement après une annulation d'un appel sain).
- Le délai du job `supervisor` n'est **pas** changé : son effet réel sur la durée des coupures n'est pas mesuré.
- Condition d'Exhorte : **pas d'`armed` ni d'`autonomous` avant les validations 1 et 2**.

## Problèmes rencontrés
- `ruff format` a rendu un commentaire illisible dans un test (corrigé avant le commit) ; l'ADR a été ajouté d'abord dans le mauvais ordre du README (corrigé).
- Le volet du navigateur de l'application ne se peint pas quand la session n'est affichée dans aucune fenêtre ; un Chrome headless piloté en temps réel (protocole DevTools) lit la page.

## Prochaines actions
- [x] **Validation 2 faite le 2026-11-05** (détail dans `HANDOFF.md` : quatre rattachements, `alive` = 1 à chaque fois ; limite : l'annulation n'est éprouvée qu'en simulation). Consigne d'origine : redémarrage contrôlé du cœur réel, démo rattachée sans mot de passe, `mt5Workers.alive` = 1 (2 processus), stable après plusieurs rattachements ; aucun ordre.
- [ ] **Validation 3** : cause des coupures, après collecte de métriques ; décider là du délai du `supervisor`.
- [ ] Relancer `next build` quand le `next dev` est arrêté.
