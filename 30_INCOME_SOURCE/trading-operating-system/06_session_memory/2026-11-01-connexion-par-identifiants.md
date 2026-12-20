---
type: session
date: "2026-11-01"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-01"
---

# 🧑‍💻 Connexion par identifiants, lecture chez le courtier, application lancée (ADR 0020)

## Objectif de la session
Arrêter les autres processus et lancer l'application ; construire le formulaire de connexion (FTMO ou Exness) ; lire tout le compte chez le courtier ; répéter le profil FTMO sur la démo Exness.

## Ce qui a été fait
- Formulaire « Connecter un compte » + `POST /api/accounts/discover` + `AccountService.discover` : capital, levier, solde, équité, marge, mode, symboles et suffixe lus chez le courtier ; capital initial proposé puis **confirmé** par l'utilisateur ; fournisseur reconnu depuis les noms du courtier.
- Profil FTMO sur démo Exness (`rules_profile`, démo seulement) ; plafonds contractuels portés par le challenge des règles.
- Migrateur : l'ancienne table de suivi .NET est renommée, pas vidée (remplace la modification destructive non commitée) ; schéma 0001–0004 appliqué à la vraie base après `pg_dump -Fc` relu (30,7 Mo).
- Application lancée : base 5434, cœur 8001, cockpit 3001 ; vérifiée dans le navigateur intégré avec les vraies valeurs de la démo, sans mot de passe.
- Docs : ADR 0020, fiche T13, runbook (ports pris), `state.md`, `session-log.md`, règle d'identifiants de `.claude/CLAUDE.md` réécrite comme l'ADR 0013 le prévoyait.

## Décisions
- Arrêter les conteneurs d'autres projets qui tiennent 3000, 8000 et 5433 a été **refusé par la couche de permissions** : pas de contournement, ports alternatifs à la place.
- Le mot de passe collé dans la conversation n'a pas été utilisé ni écrit (ADR 0013) ; « Enregistrer et rattacher » n'avait pas encore été cliqué à ce moment-là (fait ensuite, voir la note « un seul compte et diagnostic »).

## Problèmes rencontrés
- Le premier dépôt n'est pas lisible dans l'historique de la démo : le capital proposé est le solde (non fiable), à confirmer.
- `scripts/start.ps1` exige les ports par défaut.

## Prochaines actions
- [x] Capital confirmé et démo rattachée depuis le formulaire (fait le 2026-11-01 au soir, voir la note « un seul compte et diagnostic »). [ ] Exhorte : essayer le chemin avec mot de passe.
- [x] Lot commité (`e8a5c53`) et poussé. [ ] Exhorte : libérer les ports par défaut si voulu.
- [ ] Phase 2 : ADR de S02, puis la stratégie ICT 2022.

## Fichiers modifiés
- `04_code/python/trading_os/{services/accounts.py,domain/accounts/{discovery,profiles}.py,api/{routes,schemas}/accounts.py,infrastructure/database/migrate.py}`
- `04_code/{components/accounts/connect-account-form.tsx,lib/accounts/connect.ts,docker-compose.yml}` + tests + `lib/api/generated.ts` (généré)
- `04_code/context/{adr/0020…,product/tools/T13…,infrastructure/runbook.md,project/*}`
