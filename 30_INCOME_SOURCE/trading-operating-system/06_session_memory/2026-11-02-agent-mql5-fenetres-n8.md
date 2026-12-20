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

# 🧑‍💻 Agent MQL5 1.12, fenêtres horaires par stratégie, N8 (ADR 0029 à 0031)

## Objectif de la session
Appliquer les trois décisions d'Exhorte du 2026-11-01 : écrire les gestionnaires MQL5 manquants derrière un seul `ExecuteOrder` ; donner à S02 la fenêtre 08:30–11:00 NY (S01 conserve la sienne, tout configurable en `America/New_York`) ; construire N8 comme un plafond de 0,1 % de granularité qui ne fait que baisser le risque, sans rien inventer. Sans trading réel automatique.

## Ce qui a été fait
- **Agent 1.12 (ADR 0029).** `LIMIT`, `MODIFY`, `CLOSE`, `PARTIAL_CLOSE`, `CANCEL` ; un seul `OrderSend` dans `ExecuteOrder` (première instruction inchangée) ; `Include/TradeRequest.mqh` (construction sans envoi) ; `Scripts/TradingOsRequestCheck.mq5` (`OrderCheck` seul, démo seulement) ; ligne `UNKNOWN` enrichie et réconciliation par observation ; `agent.hello` annonce `limit`, `modify`, `close`, `cancel`. Compilé sur une **copie** (agent et script) : 0 erreur, 0 avertissement. Test d'architecture réécrit (32 tests ; 6 mutations volontaires toutes détectées).
- **Cœur.** Statuts de rapport `SUBMITTED/MODIFIED/CLOSED/CANCELLED` → `EXECUTED` ; un `LIMIT` posé n'attend plus de position (sinon alerte `MISSING_POSITION` à tort) ; `side` d'un rapport sans sens = `null`.
- **Fenêtres (ADR 0030).** Trois copies des heures de S01 trouvées ; chaque stratégie a ses fenêtres (`trading_windows` dans sa configuration) ; S02 = Londres 02–05 et New York 08:30–11:00 ; S01 inchangée ; réglage par `STRATEGY_S0x_WINDOWS` ; enveloppe d'un nouveau compte 02–05 / 07–11 ; Position Manager : fin de séance selon la stratégie qui a ouvert la position ; banc de validation : fenêtres de la configuration rejouée.
- **N8 (ADR 0031).** Module pur `domain/risk/n8.py` ; plafond ajouté au minimum de `resolve_risk_allowance` ; déclencheurs de la note (une perte, 5 gains, équité sous le capital de départ) ; **désactivé et inerte** (`RISK_N8_MINIMUM_PERCENT` non écrit).
- **Documentation** : ADR 0029, 0030, 0031 + index ; `protocol.md` (codes et rapports) ; README de l'agent (cinq natures, vérification, « reste à vérifier sur un terminal ») ; fiches EA-05 et S02 ; `state.md`, `roadmap.md`, `session-log.md`, `Suivi.md`, plan de reprise (§0), README du projet, HANDOFF.
- **Mesuré** : pytest **2 499 passés, 15 ignorés** (terminal live) ; ruff, `ruff format --check`, mypy propres ; `gen-types --check` à jour ; vitest 231, tsc, eslint propres. `next build` non relancé (aucun fichier du cockpit modifié).

## Décisions
- N8 ne construit ni montée par palier ni Soft Start : règle absente des sources ou qui augmenterait un risque. La valeur de la plus petite unité reste à Exhorte.
- Les ordres en attente comptent dans `InpMaxOpenPositions` (plus strict qu'en 1.11).
- `OrderCheck` n'est pas demandé pour `SLTP` et `REMOVE` (éviter un faux refus d'une commande qui réduit le risque) : à vérifier sur démo.
- Le compte démo enregistré n'est pas modifié (fenêtres 07–10) : l'élargir est un geste d'Exhorte.

## Fichiers modifiés (non commités)
Voir `git status` dans `04_code` : `tools/mt5-execution-agent/` (agent, `Include/`, `Scripts/`, README), `python/trading_os/` (wire, services execution/reconciliation/risk/position_manager/strategy, domain market/sessions, risk/n8, strategy s01/s02, validation, app config/container, repos risk), tests associés, `context/` (ADR 0029–0031, protocole, fiches, état, roadmap, journal).

## À faire ensuite
- Exhorte : relire l'agent 1.12 ; lancer `TradingOsRequestCheck` sur la démo ; élargir les fenêtres de la démo ; écrire `RISK_N8_MINIMUM_PERCENT` s'il veut N8 ; répondre M5 ou M1 ; commiter (messages sans ligne d'attribution).
- Claude : incréments B (M5), E (Guardian complet, sorties sous halt), F (spread historique du banc), G (nettoyage, `set_active`), H (échelle d'autonomie), I (mesure sur vraies bougies).
