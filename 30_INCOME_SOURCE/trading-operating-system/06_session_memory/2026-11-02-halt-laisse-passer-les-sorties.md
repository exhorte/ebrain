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

# 🧑‍💻 Sous HALTED, les fermetures et annulations passent (ADR 0033, agent 1.13)

## Objectif de la session
Exhorte a répondu « Laisser passer » à la question laissée ouverte par l'ADR 0032 : un arrêt `HALTED` doit laisser passer les fermetures et les annulations.

## Ce qui a été fait
- **Cartographie** : trois verrous empêchaient une sortie sous arrêt — la validation du cœur, le routage (`HALTED` = « enregistré seulement », rien n'est envoyé) et l'arrêt local de l'agent. Les trois levés ensemble.
- **Cœur** : `HALTED` ne refuse plus une fermeture ou une annulation **émise par un geste humain** ; une sortie humaine part vers l'agent comme en `CONFIRM` (`ExecutionService._route_for`) ; `AgentStatus.command_refusal(exit_only=True)`. Ouvertures, `MODIFY` et toute commande automatique restent refusés.
- **Agent 1.13** : `AdmitCommand` et `ExecuteOrder` ne refusent plus pour `IsHalted()` une commande qui ne fait que fermer ou annuler. Mort-subite, identité, compte, péremption, `InpClosableLogins`, `OrderCheck`, ligne `UNKNOWN`, mode `OBSERVE` compilé : inchangés. Compilé sur copie : 0 erreur, 0 avertissement.
- **Tests** : validation, service (arrêt du système, arrêt local de l'agent, OFF/OBSERVE inchangés), architecture de l'agent (deux mutations détectées). Suite complète : **2 533 passés, 15 ignorés**.
- **Documentation** : ADR 0033 + index, ADR 0032 (point tranché), protocole, README de l'agent, `safety.md`, fiche EA-05, état, roadmap, journal, plan de reprise, HANDOFF.

## Décisions
- Une « sortie » = `CLOSE`, `PARTIAL_CLOSE`, `CANCEL`. Un `MODIFY` n'en est pas une, même s'il resserre un stop (« fermetures et annulations » seulement).
- Le Guardian et le Position Manager n'agissent toujours pas d'eux-mêmes pendant un arrêt : un arrêt arrête l'automatisme. Une fermeture automatique sous arrêt serait un autre ADR.

## À faire ensuite
- Exhorte : dire si un arrêt doit aussi déclencher une fermeture **automatique** (aujourd'hui non) ; M5 ou M1 ; relire/commiter ; vérifier l'agent 1.13 sur démo.
- Claude : B (M5), F (spread historique du banc), G (nettoyage, `set_active`), H (échelle d'autonomie), I (mesure sur vraies bougies).
