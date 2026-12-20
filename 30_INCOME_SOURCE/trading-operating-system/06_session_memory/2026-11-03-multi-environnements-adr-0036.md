---
type: session
date: "2026-11-03"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-03"
---

# 🧑‍💻 Plusieurs environnements, une seule plateforme (ADR 0036)

## Objectif de la session
Mission d'Exhorte : Exness Standard et FTMO sur **un seul** cœur, **un seul** Risk Engine, **une seule** stratégie, **un seul** cockpit ; identification automatique du compte et de son produit ; règles du fournisseur appliquées et vérifiées ; politique de risque effective (la plus stricte l'emporte) ; puis ticks, latences, cycle d'exécution, résilience, démarrage automatique de MT5. Méthode imposée : auditer d'abord, avancer par étapes dépendantes, ne dire « validé sur le live » que sur une réponse réelle du terminal.

## Ce qui a été fait
- **Audit** (`04_code/context/execution/audit-multi-environnements-2026-11-03.md`) avant toute modification : un produit FTMO fabriqué par défaut, une commission de 5 $/lot appliquée à la démo Exness Standard, des limites FTMO mesurées au minuit du serveur au lieu du solde de 00:00 CE(S)T, aucune règle de news, de pause ni de requêtes par produit, une spécification de symbole sans swap ni remplissage.
- **Sources officielles lues** : FTMO (6 pages, extraction du texte) ; **Exness : 3 pages en HTTP 403**, valeurs de la mission recoupées par un résumé de recherche ; MetaTrader (propriétés de symbole, fonctions Python, `CopyTicksRange`) et constantes du paquet installé lues hors connexion. `OnTradeTransaction`, `MqlTradeResult`, `OrderSend` non consultées.
- **Construit** (étapes 1 à 7) : `domain/providers/` (`rules`, `identity`, `profile`, `loss_floors`, `restrictions`, `commission`, `context`), `domain/market/instrument.py`, `domain/risk/effective.py`, signature et résolution de produit dans `ProviderProfile`, `ProviderContext` dans le Risk Engine, `services/providers.py`, migration 0006 (références de perte append-only), trois routes, carte cockpit « Environnement et règles du fournisseur » sur l'écran Compte.
- **Retiré** : le challenge FTMO par défaut ; la commission de 5 $/lot sur un compte Exness Standard (mesure, puis documentation, puis hypothèse étiquetée).
- **Vérifié** : pytest **2 915 passés, 15 ignorés** (les 15 sont les contrats de terminal `live_mt5`, ignorés sans `MT5_LIVE_TESTS=1`) en 14 min 29 s — contre 2 674 avant la mission ; `ruff check`, `ruff format --check`, `mypy trading_os` (228 fichiers) propres ; `gen-types --check` à jour ; cockpit : `vitest` 265 passés, `tsc`, `eslint`, `next build` ok. Tout sur terminal **simulé** et PostgreSQL jetable ; rien sur un terminal FTMO, ni sur la démo Exness avec ce code.
- **Cockpit** : les refus du fournisseur sont des lignes bloquées `provider:<code>` du modèle de risque, donc dans « Pourquoi pas de trade ? » (sans verrou).
- **Documentation** : ADR 0036, `context/domain/regles-par-environnement.md` (règles, sources, dates, ce qui n'est pas sourcé), `risk_rules.md`, `state.md`, `roadmap.md`, `session-log.md`, `.claude/CLAUDE.md`, runbook.

## Décisions
- Le produit FTMO est **déclaré**, jamais deviné ; Swing (limites non sourcées) et un produit non déclaré sont **non exécutables**.
- **Le doute bloque** : référence de minuit manquante, calendrier restreint absent, horaire de pause inconnu, spécification à trous → entrées refusées avec la raison. Fermer n'est jamais refusé.
- Le fuseau du jour FTMO est `Europe/Prague`, pas l'horloge du serveur (la page technique de FTMO annonce pourtant un serveur en GMT+2 avec heure d'été : **à vérifier sur un terminal FTMO**).
- Aucun garde-fou touché, agent MQL5 inchangé (`OBSERVE`), aucun ordre, aucun terminal lancé.

## Problèmes rencontrés
- `requests.append(` dans le domaine fait échouer l'invariant « le domaine ne fait aucune E/S » (grep sur `requests.`) : variable renommée.
- Le terminal simulé rapportait « Simulated Broker » : l'identification devenait `WEAK` et un test de bout en bout ne plaçait plus d'ordre ; le simulé rapporte désormais la société du compte (valeur simulée).
- Le plafond du fournisseur borne déjà la limite personnelle du compte FTMO 1-Step à 3 % : le test « le plancher du fournisseur verrouille avant la limite personnelle » était faux dans sa prémisse ; corrigé (la limite effective mesurée est bien 3 %).

## Prochaines actions
- [ ] Exhorte : déclarer le produit FTMO de chaque compte FTMO (type et phase), relire `regles-par-environnement.md` §5, trancher les prudences personnelles (30 min avant une pause, 90 % des requêtes).
- [ ] Exhorte : relire la démo Exness avec le nouveau code (identification attendue `CONFIRMED`) ; la commission supposée de 5 $/lot est encore écrite dans ses règles stockées (plus utilisée).
- [ ] Fournir une source de calendrier restreint FTMO et des horaires de pause (sans elles, FTMO Account Standard refuse ses entrées).
- [ ] Claude (sur demande) : L2 (ticks à la milliseconde) ; latences ; états `PLACED`/`PARTIALLY_FILLED` ; résilience ; démarrage automatique de MT5 et de l'agent (agent à recompiler pour les sessions : accord séparé).

## Git
- `04_code` : commité et poussé sur `main` le 2026-11-04 — `0c38365` (ADR 0036 + L1 de l'ADR 0035) puis `85cb809` (état et journal). Auteur et committer : ExhorteMboumba, aucune ligne d'attribution.
- Vault : fichiers de ce projet commités en local, **non poussés** (dépôt GitHub public, décision d'Exhorte du 2026-11-03).
