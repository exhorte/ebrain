---
type: session
date: "2026-11-02"
project: "trading-operating-system"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-11-02"
---

# 🧑‍💻 Account Guardian complet (ADR 0032, incrément E du plan de reprise)

## Objectif de la session
Exhorte : « Oui, le Guardian ». Compléter le Guardian selon le plan §9 : surveiller spread, glissement, connexion MT5, santé de l'agent et du courtier, exposition par symbole ; demander une réconciliation ; sans changer le sort de `HALTED`.

## Ce qui a été fait
- **`domain/guardian/watch.py`** (pur) et `GuardianReport.watch` : équité, solde, usage des limites, exposition par symbole, spread, glissement, six constats de santé, « une entrée serait-elle autorisée ? ».
- **Aucun seuil inventé** : le spread est jugé contre le plafond que l'utilisateur a écrit ; le glissement contre le seuil de coût du compte ; un symbole sans plafond est lu, pas jugé ; l'exposition par symbole est rapportée, pas limitée (ADR 0022).
- **Demande de réconciliation** : commande en `UNKNOWN`/`RECONCILING`, passes illisibles, agent reconnecté, sortie protectrice refusée pour de bon ; au plus une fois par minute ; lecture seule vis-à-vis du courtier.
- **Une sortie de plus, désactivée par défaut** (`GUARDIAN_CANCEL_ORDERS_ON_WIDE_SPREAD`) : annuler les ordres en attente du cœur sur un symbole dont le spread dépasse le plafond de l'utilisateur. Une position n'est jamais fermée pour un spread.
- Types TypeScript régénérés. Documentation : ADR 0032 + index, état, roadmap, journal, plan de reprise (§9 conforme, §0), instructions `.claude/CLAUDE.md` corrigées (l'agent n'est plus « 1.11 sans capacité »), HANDOFF.
- **Mesuré** : tests du Guardian 23 purs + 19 de service ; pytest **2 523 passés, 15 ignorés** (terminal live) ; ruff, mypy propres ; cockpit : vitest 231, tsc, eslint propres.

## Décisions
- Un test vérifie que tout ce que le Guardian envoie est `execution.close` ou `execution.cancel` : jamais un ordre, jamais un `modify`.
- Le Guardian lit la réponse du Risk Engine sur les entrées, il ne la remplace pas (ADR 0007).

## À trancher par Exhorte (non modifié)
Un système `HALTED` refuse toute commande, fermetures et annulations comprises (cœur et agent). Faut-il laisser passer les sorties seules ? Cela change le sens du kill switch : un ADR à part, côté cœur et côté agent.

## À faire ensuite
- Exhorte : répondre sur `HALTED` ; M5 ou M1 ; relire/commiter ; vérifier l'agent 1.12 sur démo.
- Claude : B (M5), F (spread historique du banc), G (nettoyage, `set_active`), H (échelle d'autonomie), I (mesure sur vraies bougies).
