---
type: report
title: "Rapport d'état complet — Trading Operating System"
project: "trading-operating-system"
date: "2026-12-05"
agent: claude-code
origin: ai
verified: false
created: "2026-12-05"
---

# 📊 Rapport d'état complet — Trading Operating System (2026-12-05)

> Rédigé par Claude Code le 2026-12-05, après le lot K1-b. Chaque affirmation vient du dépôt (`git`, code, tests, documents) relu le même
> jour, sauf mention contraire. Les niveaux suivent la règle du projet : **IT** implémenté et testé · **INV** implémenté, non validé en
> exploitation · **PI** partiel · **NI** non implémenté · **DOC** documenté seulement.
> Ce rapport est un **instantané** : il ne remplace ni `HANDOFF.md` (reprise), ni `21_IMPLEMENTATION_MASTER_PLAN.md` (lots).

## Sommaire

1. [En bref](#1-en-bref)
2. [Compte rendu de la session (2026-12-02 → 2026-12-05)](#2-compte-rendu-de-la-session)
3. [État du projet](#3-état-du-projet)
4. [Architecture complète](#4-architecture-complète)
5. [Fonctionnalités](#5-fonctionnalités)
6. [Paramétrage](#6-paramétrage)
7. [Autorisations, gestes et garde-fous](#7-autorisations-gestes-et-garde-fous)
8. [Décisions prises](#8-décisions-prises)
9. [Tâches terminées](#9-tâches-terminées)
10. [Incohérences documentaires détectées](#10-incohérences-documentaires-détectées)
11. [Tâches restantes](#11-tâches-restantes)
12. [Risques ouverts](#12-risques-ouverts)
13. [Sources](#13-sources)

---

## 1. En bref

| Question | Réponse |
|---|---|
| Qu'est-ce que c'est ? | Une **plateforme de stratégies algorithmiques** (ADR 0046) : importer, comprendre, configurer, backtester, éprouver, optimiser, versionner, déployer et superviser des stratégies, sur **un seul Risk Engine**. Moteur principal **NautilusTrader v2** (`2.0.0rc9`, épinglé, ADR 0050). Instrument activé : **XAUUSD** seul. |
| Où en est-on ? | Phase C (fondations) **terminée** ; phase K (un seul mode) **terminée** sauf retrait des alias (J1) ; phases D, E, G, H **commencées** ; F, I, J, U **non commencées**. |
| Branche de travail | `feat/strategy-platform` (worktree `trading-operating-system-platform`), HEAD **`dc5cf50`**, **poussée** (`origin/feat/strategy-platform` = `dc5cf50`), 18 commits d'avance sur `main`, **rien fusionné dans `main`**. |
| Application en exploitation | `main` (`22826d1`, poussé) : l'**ancienne** application (échelle des modes, S01 câblée). **Arrêtée** depuis le 2026-11-25. |
| Ordres réels | **Aucun ordre n'a jamais été envoyé à un courtier.** |
| Vraie base | Migrations `0001`–`0006` appliquées ; **`0007`, `0008`, `0009` non appliquées** (accord d'Exhorte requis, lot I2). |
| Tests | Python : 4 366 passés / 17 ignorés au dernier passage complet (K1-a, 14 échecs de ce passage corrigés et relancés sur les dossiers touchés : 1 008 passés) ; cockpit : vitest 263 passés ; `ruff`, `mypy --strict` (325 fichiers), `tsc`, `eslint`, `next build` propres. |
| Taille | ≈ 38 300 lignes Python (`python/trading_os`), ≈ 15 000 lignes TypeScript (hors types générés), 2 516 fonctions de test Python, 30 fichiers vitest, 53 ADR, 104 routes REST + `/ws`, 9 migrations. |
| Prochain lot | **D4** (S01 et S02 portées sur le SDK), puis H1/H2, E2, G1/G2. |

---

## 2. Compte rendu de la session

**Période** : du 2026-12-02 au 2026-12-05, une seule conversation Claude Code (reprise plusieurs fois après résumé du contexte).
**Agent** : `claude-code`. **Auteur des commits** : Exhorte (aucune ligne d'attribution).

### 2.1 Demandes d'Exhorte, dans l'ordre

| # | Demande | Résultat |
|---|---|---|
| 1 | « Lis le HANDOFF, puis 12 et 21. Le prochain lot est C3-b, avec G4 en parallèle, puis C7 » | C3-b, G4, C7 faits (`6b81f7a`, `7fbc556`) |
| 2 | « continu » | G2-a fait (`91fb53b`) — essai du client live : **H1 et H2 vraies, aucun repli** |
| 3 | « Oui pousse la branche puis on continue au suivant » | push, puis D1 |
| 4 | « Oui, fais D1 » | D1 fait (`674cdfc`) |
| 5 | « Pousser puis E1 » | push, E1 sans MetaTrader (`45cc02f`) |
| 6 | « Pousser puis H0 » | push, H0 (`9db0f71`) |
| 7 | « Pousser puis K1 » + trois choix (voir §8.1) | push, K1-a (`1df0bc3`) |
| 8 | « Pousser puis K1-b » | push, K1-b (`dc5cf50`) |
| 9 | « Mets à jour les fichiers de mémoire et suivi du projet, puis pousse » | `Suivi.md`, HANDOFF, note de session, mémoire ; push `1df0bc3..dc5cf50` |
| 10 | Ce rapport | ce fichier |

### 2.2 Commits de la session (tous sur `feat/strategy-platform`, tous poussés)

| Commit | Lot | Objet |
|---|---|---|
| `6b81f7a` | C3-b + G4 | SDK complet des stratégies ; gestionnaire du terminal MT5 |
| `7fbc556` | C7 | décision complète du noyau dans la porte de risque du moteur |
| `91fb53b` | G2-a | essai du client live (H1 et H2 vraies) |
| `674cdfc` | D1 | registre des stratégies et versions |
| `45cc02f` | E1 | Data Center sans MetaTrader |
| `9db0f71` | H0 | socle du cockpit |
| `1df0bc3` | K1-a | un seul mode, `AUTONOMOUS` ou `HALTED` (cœur, API) |
| `dc5cf50` | K1-b | cockpit et runbook sans échelle ; correctif d'un test vitest |

### 2.3 Problèmes rencontrés et corrigés

- **Génération des types** (`gen-types`) : deux schémas de même nom venus des événements (`AccountStatus`, `AccountState`) → renommés
  `AccountStateStatus` et `AccountLiveState`.
- **Identifiants d'opération** : une étiquette d'API avec espaces cassait le motif `tag_function` → étiquettes en snake case
  (`account_state`, `autonomy`).
- **Route enregistrée** : un ordre humain en `AUTONOMOUS` sortait « automatic » → `_route_for` corrigé (humain = `CONFIRM`, système =
  `AUTOMATIC`, `HALTED` = `NONE` sauf fermeture/annulation humaine).
- **Test vitest rouge poussé** : `1df0bc3` (K1-a) est parti avec un test rouge (`lib/cockpit/close-all.test.ts`, texte modifié après le
  dernier `vitest run`) alors que le HANDOFF le disait vert. **Corrigé dans `dc5cf50`**, HANDOFF rectifié.

### 2.4 Ce qui n'a pas été vérifié pendant la session

- Le cockpit (formulaire des règles avec geste, écran Démarrage avec Démarrer / Arrêter / Reprendre) **dans un navigateur contre le vrai
  cœur** : jamais fait.
- Tout ce qui demande **MetaTrader ouvert** (G4 contre un vrai terminal, E1-MT5).
- **Aucun essai sur un compte réel** (interdit sans Exhorte).
- Pas de suite Python complète **verte en un seul passage** après K1-a (voir §1, Tests).

---

## 3. État du projet

### 3.1 Dépôts et emplacements

| Élément | Emplacement | État |
|---|---|---|
| Vault (notes, HANDOFF, suivi) | `20_PROJECTS\ACTIVE\trading-operating-system\` | dépôt du vault, **jamais poussé** (règle). Non commités : `HANDOFF.md`, `Suivi.md`, 6 notes de session (02→05/12), ce rapport |
| Application historique (`04_code`) | `trading-operating-system\` — branche `main` | `22826d1` = `origin/main` ; contient `000efec` et `cd36007` (ADR 0038 à 0045) |
| Plateforme | `trading-operating-system-platform\` — worktree, branche `feat/strategy-platform` | `dc5cf50`, propre, poussée |
| Base de développement | conteneur `tradingos-testdb` (TimescaleDB pg17, port 55432), jetable | utilisée par les tests |
| Vraie base | conteneur `tradingos-timescaledb` (port 5433), base `tradingos` | migrations 0001–0006 ; arrêtée |
| MetaTrader 5 | poste d'Exhorte | fermé (depuis le 25/11) |

### 3.2 Avancement par phase (plan 21)

```mermaid
flowchart LR
  classDef done fill:#1f7a3a,color:#fff,stroke:#0d3d1c
  classDef part fill:#b8860b,color:#fff,stroke:#6b4e00
  classDef todo fill:#555,color:#fff,stroke:#222
  classDef gate fill:#8b1a1a,color:#fff,stroke:#4a0d0d

  A1[A1 revue ADR]:::done --> C1[C1 ADR 0046-0050]:::done
  B[B1 B2 recherche, essais Nautilus]:::done --> C1
  C1 --> C2[C2 frontière moteur]:::done --> C3[C3 TradingOsStrategy]:::done --> C4[C4 schéma research]:::done
  C4 --> C5[C5 socle]:::done
  C5 --> C6[C6 gouvernance]:::done
  C5 --> C7[C7 décision complète]:::done
  C3 --> C3b[C3-b SDK complet]:::done
  C5 & C6 --> K1[K1 un seul mode]:::done
  G4[G4 gestionnaire MT5]:::done
  C3b --> G2a[G2-a essai client live]:::done
  C5 & C3b --> D1[D1 registre]:::done
  D1 --> D2[D2 import]:::todo --> D3[D3 inspecteur]:::todo
  C3b & C7 --> D4[D4 S01 S02 portées]:::todo
  C5 --> E1[E1 Data Center]:::part
  E1 & D1 & C7 --> E2[E2 backtests en service]:::todo
  E2 & D4 --> E3[E3 analytique, parité banc]:::todo
  E2 --> F1[F1 expériences, preuves]:::todo --> F2[F2 optimisation, robustesse]:::todo
  C6 & F1 --> F3[F3 centre des agents]:::todo
  D1 --> G1[G1 hôtes]:::todo
  G2a & G1 & C7 --> G2[G2 client live + noyau]:::todo
  G2 & C6 & K1 & G4 --> G3[G3 déploiements, portefeuille]:::todo
  G3 & D4 & F1 --> I1[I1 acceptation simulée]:::todo
  I1 --> I2{{I2 accord : vraie base, PAPER, DEMO}}:::gate
  I2 --> J1[J1 exploitation, retraits]:::todo
  C5 --> H0[H0 cockpit socle]:::done --> H[H1 à H6 écrans]:::todo
  E2 --> U1[U1 Nautilus 2.0.0 finale]:::todo
```

Légende : vert = fait · ocre = partiel (E1 : reste la partie MT5) · gris = à faire · rouge = porte d'Exhorte.

| Phase | Fin quand (21 §5) | État au 2026-12-05 |
|---|---|---|
| C — fondations | `serve` ne migre plus ; travaux, artefacts, gouvernance, capacités ; porte = décision du noyau ; SDK complet ; suite verte | **atteinte** |
| K — noyau | une seule échelle d'état du compte ; aucune `AutonomyMode` hors historique | **atteinte** (alias et `410` restent jusqu'à J1) |
| D — stratégies | import, inspection, versions ; S01/S02 portées en parité | D1 fait ; D2, D3, D4 à faire |
| E — données et backtests | run reproductible par l'API ; banc retiré | E1 partiel (sans MT5) ; E2, E3 à faire |
| F — laboratoire et agents | expérience complète, agent tracé | non commencée |
| G — runtime et déploiements | stratégie en `SIMULATION`, `PAPER`, `DEMO` (faux terminal) sous le noyau | G4 et G2-a faits ; G1, G2, G3 à faire |
| H — cockpit | 17 écrans servant leur API | H0 fait ; H1–H6 à faire |
| I — validation | I1 vert ; I2 fait sur accord | non commencée |
| J — exploitation | runbooks, sauvegardes, retraits | non commencée |

### 3.3 Vision et réalité (mise à jour de 12 §10)

| La vision demande | Aujourd'hui (branche) |
|---|---|
| Importer, inspecter, versionner, backtester, optimiser, valider, déployer, superviser | **versionner** (D1) et **backtester par contrat** (frontière moteur, porte complète C7) existent ; import, inspection, backtests en service, optimisation, déploiements : non |
| Plusieurs stratégies, instruments, comptes | S01 câblée (S02 en option) côté noyau ; `_template` seule dans `python/strategies/` ; XAUUSD ; un compte actif par processus |
| Un Risk Engine unique pour tout | **oui** : la porte du moteur appelle `domain/risk/decision.decide`, la même fonction que `RiskService.review` (parité 200 situations) |
| Recherche reproductible, partition finale protégée | protégée **en base** (`0007`) ; aucun service de partition (F1) |
| Agents à capacités, traçables | jetons d'agents hachés, liste de refus en code et en base ; ni registre ni journal d'agents (F3) |
| Un cockpit de plateforme | socle H0 (navigation, graphiques, badges, tables, gestes) sur les écrans du poste S01 ; écrans plateforme à faire |
| Déploiement démo puis live sous autorisation | tables et verrous en base ; client live éprouvé contre un faux cœur ; aucun runtime de déploiement |

---

## 4. Architecture complète

### 4.1 Vue d'ensemble des processus (cible de l'ADR 0051, état actuel indiqué)

```mermaid
flowchart TB
  subgraph Poste["Poste Windows d'Exhorte (boucle locale uniquement)"]
    direction TB
    L["Lanceur<br/>TradingOS.bat → python -m trading_os launcher<br/>plan · status · doctor · start · stop · adopt · mt5 prepare/start<br/><b>IT</b>"]

    subgraph Cockpit["Cockpit Next.js 16 / React 19 (port 3000)<br/><b>IT</b>"]
      UI["Écrans : tableau de bord, setups, risque, journal,<br/>compte, système, réglages · gestes (phrase secrète)"]
    end

    subgraph Core["Cœur Python — FastAPI (127.0.0.1:8000)<br/><b>IT</b>"]
      API["API REST (104 routes) + WebSocket /ws<br/>jeton du cockpit + Origin · capacité par route (x-capability)"]
      SVC["Services : état du compte, pilote, démarrage, risque,<br/>exécution, positions, Position Manager, Guardian,<br/>réconciliation, stratégie S01/S02, pourquoi pas de trade"]
      RT["Runtime : scheduler (heartbeat, autopilot 5 s,<br/>superviseur, sondages), dispatcher d'événements"]
      GOV["Gouvernance : principaux, capacités,<br/>jetons d'agents, phrase secrète"]
      PLAT["Plateforme (in-process) : registre des stratégies,<br/>Data Center, file de travaux, artefacts"]
    end

    W["Worker de recherche<br/>python -m trading_os worker<br/>travaux data.import, … · priorité basse<br/><b>IT</b>"]
    ENG["Moteur NautilusTrader v2 rc9<br/>frontière platform/engine/<br/>run_backtest + LocalRiskGate (décision du noyau)<br/><b>IT (contrat)</b>, non servi par l'API"]

    MT5W["Workers MT5 de lecture<br/>(processus enfants, liste blanche,<br/>règle A10 : jamais de terminal lancé)<br/><b>IT</b>"]
    TERM["Terminal MetaTrader 5<br/>(démo Exness ; FTMO possible)"]
    EA["Agent MQL5 1.15<br/>un seul OrderSend (ExecuteOrder)<br/>mode compilé CONFIRM (déployé) / OBSERVE (dépôt)"]
    DB[("PostgreSQL 17 + TimescaleDB<br/>schémas public, research, governance, optuna<br/>9 migrations")]
    FS[("Fichiers : catalogue Parquet,<br/>artefacts, journaux")]
  end
  BROKER(("Courtier"))
  FRED(("FRED<br/>calendrier éco."))

  L -- démarre / arrête --> Core
  L -- démarre --> Cockpit
  L -- sonde via worker --> MT5W
  UI -- HTTP + WS --> API
  API --> SVC & GOV & PLAT
  SVC --> RT
  SVC -- SQL --> DB
  PLAT -- SQL --> DB
  PLAT -- travaux --> W
  W -- SQL --> DB
  W --> FS
  W -. "E2 (à faire)" .-> ENG
  SVC -- "lecture (tuyau)" --> MT5W --> TERM
  EA -- "TCP 9765, protocole v1, jeton" --> SVC
  EA --> TERM --> BROKER
  SVC -- HTTPS --> FRED
```

### 4.2 Couches du code Python (`python/trading_os/`)

```mermaid
flowchart TB
  subgraph entry["Points d'entrée"]
    cli["cli/ — candles, history, spreads, strategies,<br/>terminal, validate, main"]
    launcher["launcher/ (39 fichiers) — plan, doctor, starter,<br/>stopper, adopt, registry, observe"]
    mcp["mcp/ — serveur MCP lecture seule (6 outils)<br/>⚠ lit la base directement (à refaire en F3)"]
    devtools["devtools/ — gen-types (OpenAPI → TS)"]
  end
  subgraph app["app/ — config, conteneur, audit"]
  end
  subgraph api["api/ — routes, sécurité, websocket"]
  end
  subgraph runtime["runtime/ — engine, scheduler, supervisor, heartbeat, process"]
  end
  subgraph services["services/ (22) — orchestration avec E/S"]
  end
  subgraph governance["governance/ — capabilities, principals, tokens, passphrase, service"]
  end
  subgraph platform["platform/ — engine, sdk, strategies, data"]
  end
  subgraph domain["domain/ — règles pures, sans E/S"]
    d1["account_state · accounts · providers · risk ·<br/>execution · positions · guardian · journal ·<br/>market · strategy (s01, s02) · system ·<br/>telemetry · validation (banc, à retirer)"]
  end
  subgraph infra["infrastructure/ — database, mt5, news, security, storage"]
  end
  shared["shared/ — erreurs, temps, événements, hachage,<br/>ea_readiness ⚠, agent_compat ⚠ (règles à déplacer)"]

  entry --> app --> api --> services --> domain
  app --> runtime --> services
  api --> governance
  api --> platform
  services --> infra
  platform --> domain
  platform --> infra
  governance --> infra
  domain --> shared
  services --> shared
```

Règles d'architecture **vérifiées par des tests** (`python/tests/architecture/`, 10 fichiers) : le domaine n'importe ni l'infrastructure ni
les services ; aucun cycle d'import nouveau ; seule `platform/engine/` importe Nautilus (hors stratégies et leurs tests) ; une stratégie
n'importe que le SDK ; un seul `OrderSend` dans l'agent MQL5 ; toute route déclare une capacité.

### 4.3 Chaîne d'un ordre (live, aujourd'hui) et état du compte (ADR 0044)

```mermaid
sequenceDiagram
  autonumber
  participant S as Stratégie S01 (noyau)
  participant AS as AccountStateService
  participant R as RiskService (Risk Engine)
  participant X as ExecutionService
  participant DB as Base
  participant EA as Agent MQL5
  participant B as Courtier
  S->>AS: entrées permises ? (AUTONOMOUS + 16 contrôles verts)
  AS-->>S: oui / non (raison)
  S->>R: intention (côté, stop, cible)
  R->>R: verrous, budgets, grille, N8, fournisseur, spread, séance, corrélation…
  R-->>S: décision (APPROVED / REDUCED / DENIED), taille
  S->>X: commande OPEN (décision approuvée, non expirée)
  X->>DB: commande persistée AVANT envoi (idempotence, empreinte 14 champs)
  X->>EA: envoi (TCP 9765)
  EA->>B: OrderSend (seul point d'envoi)
  B-->>EA: résultat
  EA-->>X: accusé / remplissage / UNKNOWN
  X->>DB: transition d'état (11 états ; UNKNOWN jamais rejoué → réconciliation)
```

```mermaid
stateDiagram-v2
  [*] --> AUTONOMOUS: démarrage, compte DEMO,<br/>aucun HALT enregistré
  [*] --> HALTED: HALT enregistré avant redémarrage
  [*] --> HALTED: compte LIVE (tant qu'une personne<br/>ne l'a pas repris dans ce processus)
  AUTONOMOUS --> HALTED: POST /accounts/{id}/halt<br/>(personne, superviseur, défaut durable)
  HALTED --> AUTONOMOUS: POST /accounts/{id}/resume<br/>geste renforcé (phrase secrète)
  note right of AUTONOMOUS
    Entrées seulement si les 16 contrôles
    de préparation sont verts maintenant
    (aucun rapport = aucune entrée)
  end note
  note right of HALTED
    Entrées coupées, kill switch de l'agent.
    Fermeture / annulation humaines passent (ADR 0033).
  end note
```

### 4.4 Chaîne d'un ordre (cible, lots G2–G3)

```mermaid
flowchart LR
  ST["Stratégie enregistrée<br/>(TradingOsStrategy.enter)"] --> HOST["Hôte (processus / conteneur)<br/>G1"]
  HOST --> NODE["LiveNode Nautilus<br/>client Python (G2-a éprouvé)"]
  NODE --> BR["platform/hosting/bridge.py<br/>seul appelant du noyau (G2)"]
  BR --> DG["DeploymentGate + portefeuille<br/>(G3 : opposition, allocation, autorisation)"]
  DG --> RK["Risk Engine du cœur<br/>décision qui fait foi (réduite, jamais agrandie)"]
  RK --> EX["Exécution du cœur → agent MQL5 → courtier"]
```

### 4.5 Arborescence du dépôt de la plateforme

```text
trading-operating-system-platform/            (branche feat/strategy-platform)
├── AGENTS.md, CLAUDE.md, .claude/CLAUDE.md    instructions des agents
├── README.md                                  présentation produit (à réécrire en J1)
├── TradingOS.bat                              lanceur Windows
├── docker-compose.yml                         TimescaleDB locale (5433)
├── .env.example                               ⚠ périmé (voir §10)
├── app/                                       Next.js — App Router
│   └── (cockpit)/  page.tsx · account · journal · journal/[brokerPositionId] · risk · settings · setups · system
├── components/  accounts · badges · charts · cockpit · governance · journal · shell · ui (shadcn)
├── lib/         accounts · api (generated.ts) · badges · charts · cockpit · compliance · gestures · jobs · journal ·
│                pagination · realtime · security · websocket
├── context/                                   « cerveau » du projet
│   ├── adr/ (0001–0053 + README.md)           décisions
│   ├── architecture/ domain/ engineering/ execution/ frontend/ governance/ infrastructure/ monitoring/
│   │   product/ project/ (charter, roadmap, session-log, state) realtime/ security/ templates/ workflows/
├── docs/
│   ├── strategy-platform/ 00–22               audit, conception intégrale (12–21), essai G2-a (22)
│   └── opensource/                            choix de bibliothèques et licences
├── python/
│   ├── trading_os/  api · app · cli · devtools · domain · governance · infrastructure (migrations 0001–0009) ·
│   │                launcher · mcp · platform (engine, sdk, strategies, data) · runtime · services · shared
│   ├── strategies/_template/                  stratégie modèle (strategy.toml + code)
│   └── tests/  architecture · db · integration · unit · golden · support
├── scripts/                                   start.ps1 (historique ; seul à écrire le jeton de l'agent)
└── tools/mt5-execution-agent/                 agent MQL5 (ne jamais compiler dans le dépôt)
```

### 4.6 Données (schémas de la base)

| Schéma | Migrations | Contenu | Appliqué à la vraie base |
|---|---|---|---|
| `public` | 0001–0006 | comptes, règles versionnées (`account_rule_versions`), commandes et transitions, positions, journal, événements, bougies (TimescaleDB), évaluations de stratégie, références de perte des fournisseurs, état clé/valeur | **oui** |
| `research` | 0007, 0008 | stratégies, versions, configurations, jeux de données, runs, expériences, partitions (finale verrouillée), approbations, autorisations, déploiements, travaux (`research.job`), statuts ; rôles sans connexion ; RLS ; historique en ajout seul | non |
| `governance` | 0009 | principaux, jetons hachés, liste de refus en base (`check_capability_token`), preuves de geste | non |
| `optuna` | 0008 (schéma créé) | études d'optimisation (F2) | non |

---

## 5. Fonctionnalités

### 5.1 Noyau de trading (hérité de `main`, conservé)

| Fonctionnalité | Où | Niveau |
|---|---|---|
| Risk Engine : portes, grille de risque dynamique (ADR 0019), budgets jour/semaine/total, verrous persistants, kill switch, N8, politique effective, règles des fournisseurs (ADR 0036) | `domain/risk/`, `domain/providers/`, `services/risk.py` | **IT** ; jamais vu sur un vrai ordre |
| Dimensionnement avec les spécifications réelles du symbole | `domain/risk/sizing.py` | **IT** |
| Exécution idempotente, 11 états, `UNKNOWN` jamais rejoué, `LIMIT`/`MODIFY`/`CLOSE`/`PARTIAL_CLOSE`/`CANCEL` | `domain/execution/`, `services/execution.py` | **IT** ; aucun ordre réel |
| Réconciliation avec MT5 | `services/reconciliation.py` | **IT** |
| Position Manager (break-even +1 R, fin de séance, `LIMIT` périmés) | `services/position_manager.py` | **IT** / **INV** |
| Account Guardian (pertes, positions sans stop, spread, santé, exposition) | `services/guardian.py` | **IT** / **INV** |
| Sorties humaines sous arrêt (ADR 0033) | exécution, agent 1.13+ | **IT** |
| « Fermer toutes les positions », « Démarrer le système » (ADR 0034) | `services/close_all.py`, `services/startup.py` | **IT** |
| Pourquoi pas de trade ? (ADR 0028) | `services/why.py`, op. `account_state_why_no_trade` | **IT** |
| Stratégies S01 (sweep aligné) et S02 (ICT 2022, option) câblées | `domain/strategy/s01`, `s02`, `services/strategy.py` | **IT** ; S01 jamais entrée en réel |
| Analyse ICT/SMC, marché, bougies, spreads | `domain/market/`, `services/market_data.py` | **IT** |
| Calendrier économique FRED (porte des nouvelles, échec fermé) | `infrastructure/news/` | **IT** |
| Lanceur (plan, doctor, start, stop, adopt, déploiement MT5) | `launcher/` | **IT** ; vrai `mt5 start` jamais joué |
| Banc de validation (ADR 0026) | `domain/validation/`, `cli/validate.py` | **IT**, jamais lancé sur vraies bougies ; **à retirer** (E3) |

### 5.2 Construit pendant la transformation en plateforme

| Fonctionnalité | Lot | Où | Niveau |
|---|---|---|---|
| `serve` sans migration ; `db migrate --backup` | C5 | `runtime/`, `cli/` | **IT** |
| File de travaux `research.job` + worker (priorité basse, concurrence bornée, fenêtres de calme) | C5 | `runtime/`, `infrastructure/storage` | **IT** |
| Magasin d'artefacts, empreintes, identifiants ULID | C5 | `infrastructure/storage`, `shared/hashing.py` | **IT** |
| Principaux, 32 capacités, capacité sur toutes les routes, jetons d'agents hachés, rôle `tradingos_agent` | C6 | `governance/`, `api/security.py` | **IT** ; `0009` non appliquée |
| Geste renforcé par phrase secrète (`scrypt`, preuve liée à l'acte et au corps exact, usage unique, 120 s, blocage après 5 refus) | C6 | `governance/passphrase.py` | **IT** |
| SDK : `strategy.toml`, `StrategyParams` (schéma JSON, bornes), `enter(…, exit_plan, risk_fraction, tag)`, `exit()`, `move_stop()`, état `on_save`/`on_load`, vue du compte | C3-b | `platform/sdk/` | **IT (contrat)** |
| Gestionnaire de terminaux MT5 (règle A10 : refus `terminal_not_running`, terminal enfant fermé `terminal_orphaned`, `login` réservé à une personne) | G4 | `infrastructure/mt5/terminal_manager.py` | **IT** sur faux terminal ; jamais contre un vrai MT5 |
| Porte de risque du moteur = décision du noyau ; `TradingContext` simulé ; parité 200 situations | C7 | `platform/engine/{context,risk_gate}.py` | **IT** ; parité contre une transcription de `RiskService._build` |
| Client live Nautilus (`DataClient`, `ExecutionClient`) dans un `LiveNode` contre un faux cœur ; `PAPER` par `Sandbox` | G2-a | `tests/…/test_live_client_contract.py`, doc 22 | **IT (essai)** |
| Registre : dossier → artefact immuable, schéma lu en processus enfant, même code = même version, 9 routes, `strategies register-builtin` | D1 | `platform/strategies/` | **IT** ; seule `_template` enregistrée |
| Data Center : connecteurs `synthetic`, `csv` (dont export MT5), `parquet`, UTC, qualité, séances New York, catalogue Parquet, quota disque, travail `data.import` | E1 | `platform/data/` | **IT** ; connecteur `mt5` **NI** |
| Cockpit : navigation (4 espaces + centre), graphiques (lightweight-charts 5.3.0, ECharts 6.1.0), badges environnement+autorisation, `DataTable`, `useJob`, dialogue de geste branché sur les règles du compte | H0 | `components/`, `lib/` | **IT** (logique) ; non vu dans un navigateur |
| Un seul mode : `AUTONOMOUS`/`HALTED`, `/api/accounts/{id}/state|halt|resume`, anciennes routes `410`, réglages lus sans effet signalés, écran Démarrage sans échelle | K1-a, K1-b | `domain/account_state/`, `services/account_state.py`, `api/routes/account_state.py`, cockpit | **IT** ; reprise par geste non vue dans un navigateur |

### 5.3 Non implémenté (documenté seulement)

Import de stratégies (D2), inspecteur (D3), S01/S02 sur le SDK (D4), import MT5 (E1-MT5), backtests en service (E2), analytique (E3),
partitions et expériences (F1), Optuna et robustesse (F2), centre des agents et MCP au-dessus de l'API (F3), hôtes (G1, G1-b), client live
branché au noyau (G2), déploiements et portefeuille (G3), écrans plateforme du cockpit (H1–H6), scénario d'acceptation (I1), runbooks et
sauvegarde planifiée (J1), montée Nautilus 2.0.0 (U1).

---

## 6. Paramétrage

Source : `python/trading_os/app/config.py` (fait foi). Les valeurs se posent dans le `.env` (jamais lu ni affiché par les agents).

### 6.1 Réglages du cœur

| Variable | Défaut | Rôle | Remarque |
|---|---|---|---|
| `TRADING_ENV` | `development` | `development` / `production` / `test` | |
| `LOG_LEVEL` | `INFO` | niveau des journaux | |
| `DATABASE_URL` | — (secret) | base du cœur | jamais affichée |
| `TRADINGOS_COCKPIT_TOKEN` | — (secret) | jeton du cockpit (REST + WS) | |
| `TRADINGOS_AGENT_TOKEN` | — (secret) | jeton de l'agent MQL5 | écrit par `scripts/start.ps1` seulement |
| `FRED_API_KEY` | — (secret) | calendrier économique | sans clé, la porte des nouvelles reste fermée |
| `CREDENTIAL_STORE` | `none` | où peuvent vivre les mots de passe courtier : `none` / `windows` / `env` (dév.) | |
| `MT5_ENABLED` | `true` | `false` = terminal simulé en mémoire | |
| `ACTIVE_ACCOUNT_ID` | — | compte actif au démarrage | |
| `API_HOST` / `API_PORT` | `127.0.0.1` / `8000` | écoute du cœur (boucle locale imposée) | |
| `EA_LINK_HOST` / `EA_LINK_PORT` | `127.0.0.1` / `9765` | lien de l'agent MQL5 | |
| `ALLOWED_ORIGINS` | `http://localhost:3000,http://127.0.0.1:3000` | origines admises | |
| `STRATEGY_S01_SYMBOLS` | `""` (= défaut du code) | symboles de S01 | ⚠ défaut du code `EURUSD` ; le `.env` d'exploitation pose `XAUUSD` (ADR 0045) — à aligner en D4 |
| `STRATEGY_S01_WINDOWS` / `STRATEGY_S02_WINDOWS` | `""` | fenêtres horaires (ADR 0030) | |
| `STRATEGY_S02` | `off` | `off` / `measure` / `trade` | |
| `RISK_N8_ENABLED` | `false` | réduction du risque N8 (ADR 0031) | + `RISK_N8_MINIMUM_PERCENT`, `RISK_N8_REDUCE_AFTER_LOSS` (`true`), `RISK_N8_WINS_BEFORE_MINIMUM`, `RISK_N8_REDUCE_BELOW_STARTING_EQUITY` (`true`) |
| `GUARDIAN_CANCEL_ORDERS_ON_WIDE_SPREAD` | `false` | le Guardian annule les ordres si spread trop large | |
| Intervalles | `EA_PING_INTERVAL_S` 5 · `EA_SILENT_AFTER_S` 30 · `HEARTBEAT_INTERVAL_S` 2 · `SUPERVISOR_INTERVAL_S` 2 · `POSITIONS_POLL_INTERVAL_S` 2 · `TICK_POLL_INTERVAL_S` 1 · `MARKET_BACKFILL_BARS` 1 500 | cadences | |
| `RESEARCH_MAX_PARALLEL` | — | travaux de recherche simultanés | lot C5 |
| `RESEARCH_QUIET_WINDOWS` / `RESEARCH_QUIET_TIMEZONE` | `""` / `Europe/Paris` | fenêtres où la recherche se tait | |
| `RESEARCH_CATALOG_QUOTA_GB` | `20.0` | quota disque du catalogue | lot E1 |
| **`TRADING_MODE`** | — | **lu sans effet** depuis K1-a (ADR 0044) | `doctor` : `CORE_SETTING_IGNORED` ; santé : `ignoredSettings` |
| **`AUTOPILOT_TARGET`** | — | **lu sans effet** depuis K1-a | idem |
| `NEXT_PUBLIC_CORE_URL` (cockpit) | `http://127.0.0.1:8000` | adresse du cœur vue du cockpit | |

### 6.2 Règles du compte (en base, versionnées)

Les limites d'exploitation vivent dans `account_rule_versions` (dernières connues : `rules-2c2afadec6ce`, 20 trades/jour, décision
d'Exhorte du 2026-11-22) et dans `context/domain/risk_rules.md`. **Aucune valeur ne change sans décision documentée d'Exhorte.** Depuis
K1, le champ `maxMode` des règles est **conservé tel quel mais sans effet** ; sans limites configurées, aucune entrée ne part (contrôle
« limites du compte configurées »). L'écriture des règles exige la capacité `finance:rules:write` **et** le geste renforcé.

### 6.3 Versions épinglées

Python 3.14 · `nautilus-trader==2.0.0rc9` · FastAPI · Pydantic 2 · psycopg 3 · polars · pyarrow · pandas · optuna · `jsonschema` ·
`MetaTrader5` · Next.js 16 · React 19 · TypeScript 5 · Tailwind 4 · lightweight-charts 5.3.0 · ECharts 6.1.0 · shadcn/ui.

---

## 7. Autorisations, gestes et garde-fous

### 7.1 Principaux et capacités (ADR 0052, lot C6)

- **Le cockpit** (jeton du cockpit + `Origin`) détient toutes les capacités ; **un agent** détient ce que son jeton dit.
- **32 capacités** : `read:{finance,market,platform,system,audit}` · `finance:{accounts:write,rules:write,risk:evaluate,execution:submit,close_all,halt,resume}` ·
  `strategy:{import,inspect,version:create,license:declare,approve,retire}` · `research:{run,experiment:register,final_test}` ·
  `data:{import,partition:declare}` · `deploy:{simulated,broker:operate,stop}` · `authorize:{demo,live}` ·
  `governance:{gesture,passphrase,tokens}` · `agents:manage`.
- **Liste de refus aux agents** (code **et** base) : familles `authorize:*`, `finance:*`, `governance:*`, plus `agents:manage`. Un jeton
  d'agent qui en porte une est refusé à l'émission ; l'ouvrir est un changement de code et d'ADR, pas un réglage.
- Toute route déclare sa capacité (`x-capability`) et la vérifie **avant toute lecture** ; une route non déclarée est refusée (test).

### 7.2 Gestes humains renforcés

| Acte | Exige |
|---|---|
| Écrire les règles du compte (`POST /accounts/{id}/rules`) | capacité + phrase secrète |
| Émettre un jeton d'agent | capacité + phrase secrète |
| Reprendre un compte (`POST /accounts/{id}/resume`) | capacité `finance:resume` + phrase secrète |
| Arrêt d'urgence (`halt`) | capacité `finance:halt`, **sans** geste (une sécurité n'attend pas) |
| Approbation d'une stratégie, autorisation `DEMO` / `LIVE` | humain seulement (base + service) ; `LIVE` hors du champ des agents et de Claude Code |

Phrase posée par `python -m trading_os governance set-passphrase` — **à faire par Exhorte** (non confirmé dans le dépôt).

### 7.3 Environnements et autorisations (ADR 0049)

`BACKTEST` → `SIMULATION` → `PAPER` → `DEMO` → `LIVE`. Environnement et autorisation sont deux dimensions ; le cockpit les affiche
toujours ensemble (badges, test). Sur un compte de courtier, une commande est envoyée ou refusée, jamais « simulée » (ADR 0041).
Aujourd'hui : **aucune autorisation `DEMO` ni `LIVE` n'existe** ; le runtime de déploiement n'est pas construit.

### 7.4 Garde-fous non négociables

- Toute entrée passe par le Risk Engine ; une taille peut être réduite ou refusée, jamais agrandie.
- Seul le cœur parle au courtier ; un seul `OrderSend` (agent MQL5, `ExecuteOrder`).
- `UNKNOWN` jamais rejoué ; réconciliation ; idempotence ; isolation des comptes.
- Compte **réel** : `HALTED` à chaque démarrage du cœur tant qu'une personne ne l'a pas repris avec la phrase ; le pilote ne pilote
  jamais un compte réel.
- Partition `FINAL_TEST` verrouillée (base), accès enregistrés.
- Pas de martingale, de grille, de moyenne à la baisse.

### 7.5 Ce que Claude Code ne fait jamais

Aucun ordre, armement ou mode automatique sur un compte en argent réel ; aucune autorisation `LIVE` ; aucune limite de risque changée sans
décision documentée d'Exhorte ; aucun mot de passe de courtier vu ni saisi, `.env` jamais lu ; aucun `push` sans demande explicite, vault
jamais poussé ; aucune suppression destructive de la vraie base sans demande ; aucune attribution dans les commits.

### 7.6 Portes qui exigent Exhorte (21 §4)

| Porte | Avant | État |
|---|---|---|
| Commit de C4 et de la conception | — | accordé le 2026-11-27 |
| Geste renforcé | — | tranché le 2026-11-28 : phrase secrète seule |
| Droit d'autorisation `DEMO` pour un agent | G3 | refusé par défaut, à confirmer |
| Dérogation d'approbation de S01 (20 §3.1) | M4 | **à décider** |
| Allocation des premiers déploiements `DEMO` | M4 | **à décider** |
| Vraie base (`0007`→`0011`) et premier `serve` de la branche | I2 | **à décider** (après sauvegarde vérifiée) |
| Autorisation `DEMO`, approbation de S01 | M4 | gestes humains |
| Toute autorisation `LIVE` | après M4 | geste humain renforcé |
| Suppressions destructives, rétention des ticks | J1 | accord écrit |
| Fusion dans `main` | après I2 | geste d'Exhorte |
| Réglages d'alimentation du portable | avant I2 | **à décider** |

---

## 8. Décisions prises

### 8.1 Décisions d'Exhorte pendant cette session

| Date | Décision | Effet |
|---|---|---|
| 2026-12-02 → 05 | Pousser la branche `feat/strategy-platform` après chaque lot | 6 pushes, branche à `dc5cf50` |
| 2026-12-05 | **Démo `AUTONOMOUS`, réel `HALTED`** au démarrage | un compte démo reprend seul ; un compte réel attend une personne et sa phrase, à chaque démarrage |
| 2026-12-05 | **Un seul état pour le processus** (le compte actif) | `/halt` et `/resume` refusent un autre compte ; l'état par compte viendra avec G3 |
| 2026-12-05 | **K1 en deux lots** : K1-a cœur, puis K1-b cockpit | fait |

### 8.2 Décisions antérieures qui structurent le projet (ADR)

| ADR | Décision | Statut |
|---|---|---|
| 0007 | Le Risk Engine est le point de contrôle unique | en vigueur |
| 0016 | Architecture Python-native (cœur FastAPI, cockpit Next.js, agent MQL5) | en vigueur |
| 0033 | Sorties humaines autorisées sous arrêt | en vigueur |
| 0036 | Plusieurs environnements (Exness, FTMO), politique effective | en vigueur, amendé par 0046 |
| 0041 | `PAPER` et `SIMULATED` retirés du compte de courtier | amendé par 0049 |
| 0044 | **Un seul mode : `AUTONOMOUS` + `HALTED`** | **construit (K1-a, K1-b)** ; alias retirés en J1 |
| 0045 | Spécialisation XAUUSD | étape 1 faite ; purge **annulée** par 0046 |
| 0046 | **Trading OS devient une plateforme de stratégies** (ADR directeur) | en vigueur |
| 0047 | Laboratoire de recherche, partition finale verrouillée | en vigueur, en base seulement |
| 0048 | Agents libres sur le code et la recherche, jamais sur l'argent | en vigueur |
| 0049 | Environnements de déploiement et niveaux d'autorisation | en vigueur, en base seulement |
| 0050 | Moteur principal NautilusTrader v2 derrière une seule frontière | en vigueur |
| 0051 | Architecture d'ensemble ; plus de migration au démarrage | en partie construit (C5) |
| 0052 | Principaux, capacités, geste humain renforcé (phrase secrète seule, 2026-11-28) | construit (C6) |
| 0053 | Chaîne d'ordre multi-stratégies, décision qui fait foi, portefeuille | en partie (C7) ; G2, G3 à faire |

Remplacés (texte gardé) : 0001, 0002, 0005, 0026 ; l'échelle des modes (0014, 0015, 0043) est remplacée par 0044.

### 8.3 Décisions techniques de la session (prises par Claude Code, dans le mandat)

- Renommer `AccountStatus` → `AccountStateStatus` et l'instantané WebSocket `AccountState` → `AccountLiveState` (collision de schémas).
- Étiquettes d'API en snake case ; l'opération « pourquoi pas de trade » devient `account_state_why_no_trade`.
- Un ordre envoyé par une personne en `AUTONOMOUS` est enregistré `confirm`, un ordre du système `automatic`.
- Le pilote (ADR 0043) est réduit à « rattacher et tenir » ; il ne monte plus d'échelle.
- Le `HALT` enregistré est relu sous l'ancienne clé `autonomy` (passage sans perte d'un arrêt).
- Le mode compilé de l'agent MQL5 (`OBSERVE`/`CONFIRM`) reste hors du périmètre de l'ADR 0044 : c'est une barrière distincte.

---

## 9. Tâches terminées

### 9.1 Lots de la plateforme

| Lot | Contenu | Date | Commit |
|---|---|---|---|
| A1 | revue des ADR (doc 08) | 2026-11-26 | `169907c` |
| B1, B2 | recherche open source, essais Nautilus v1/v2 | 2026-11-26 | `169907c` |
| C1 | ADR 0046–0050, `CLAUDE.md`, `AGENTS.md` | 2026-11-26 | `169907c` |
| C2, C3 | frontière moteur, `TradingOsStrategy` (premiers incréments) | 2026-11-26 | `85b63fc` |
| CONC | conception intégrale : docs 12–21, ADR 0051–0053 | 2026-11-26 | `e64873a` |
| C4 | migration `0007` (schéma `research`), 89 tests | 2026-11-27 | `ecbb4a1` |
| C5 | socle : `serve` sans migration, travaux, worker, artefacts, `0008` | 2026-11-28 | `d1fd404` et préc. |
| C6 | gouvernance : `0009`, capacités, jetons, phrase secrète | 2026-11-28 | `e1a5cdb`, `237c23e` |
| C3-b | SDK complet | 2026-12-02 | `6b81f7a` |
| G4 | gestionnaire de terminaux MT5 | 2026-12-02 | `6b81f7a` |
| C7 | décision complète dans la porte | 2026-12-02 | `7fbc556` |
| G2-a | essai du client live (H1, H2 vraies) | 2026-12-02 | `91fb53b` |
| D1 | registre et versions | 2026-12-04 | `674cdfc` |
| E1 (sans MT5) | Data Center synthétique, CSV, Parquet | 2026-12-04 | `45cc02f` |
| H0 | socle du cockpit | 2026-12-05 | `9db0f71` |
| K1-a | un seul mode, cœur et API | 2026-12-05 | `1df0bc3` |
| K1-b | cockpit et runbook sans échelle | 2026-12-05 | `dc5cf50` |

### 9.2 Suivi du projet (vault)

HANDOFF (blocs K1-b, K1-a corrigé), `Suivi.md` (point du 2026-12-05), notes de session des 02, 04 et 05/12, mémoire de l'agent — **non
commités dans le vault**.

---

## 10. Incohérences documentaires détectées

Classées par gravité. **Aucune n'a été corrigée dans ce rapport** ; chaque ligne dit où est l'écart et la correction proposée.

> **Suite du 2026-12-05 (après accord d'Exhorte, « Oui, réparer »)** : **I-1 à I-10 corrigées**, commit local `282529b` sur
> `feat/strategy-platform` (non poussé) pour le dépôt, HANDOFF du vault pour I-9. 11 et l'ADR 0052 restaurés depuis `d1fd404` et
> `e1a5cdb` (C6 réécrit proprement) ; balayage : aucun autre fichier suivi abîmé. Pour I-6, seule la note d'en-tête de `state.md` est mise
> à jour (le corps reste l'instantané de `main`, lot J1) ; pour I-10, les audits datés (`00`, `audit-…`, `migration-files`) restent des
> instantanés, la matrice 06 et `python-native-architecture.md` portent un bandeau. **Restent ouvertes** : I-11 (D4), I-12 à I-14 (J1),
> I-15 (vault non commité), I-16 (mémoire).

### 10.1 Graves

| # | Où | Constat | Correction proposée |
|---|---|---|---|
| I-1 ✅ | `docs/strategy-platform/11_DELIVERABLES_STATUS.md` | **Fichier abîmé** : toutes les lettres `e` minuscules sont remplacées par `x` (« Mis à jour lx 2026-11-26 (fin dx journéx… », 0 `e`, 498 `x`). Introduit par le commit `237c23e` (C6) ; la version de `d1fd404` est saine. **Déjà poussé.** | repartir de `d1fd404`, réappliquer la ligne « Gouvernance » de C6, puis mettre à jour (I-3) |
| I-2 ✅ | `context/adr/0052-principaux-capacites-et-geste-humain-renforce.md` | **Même corruption** (`e` → `x`, 0 `e`, 449 `x`), même commit `237c23e`. La version de `e1a5cdb` est saine. **Déjà poussé.** Un ADR en vigueur est illisible. | repartir de `e1a5cdb` et réappliquer l'avancement C6 |
| I-3 ✅ | `11_DELIVERABLES_STATUS.md` | **Jamais mis à jour depuis C6** alors que la règle 21 §1.3 l'exige à chaque lot : marque encore D1, E1, G4, K1, H0 « NI » et la porte de risque « PI » | mise à jour au même moment que I-1 |
| I-4 ✅ | `.env.example` | Décrit encore l'ancienne échelle : `TRADING_MODE` « OFF \| OBSERVE \| CONFIRM \| ARMED \| AUTONOMOUS » (défaut `OBSERVE`), `AUTOPILOT_TARGET` (ADR 0043), `STRATEGY_S01_SYMBOLS=BTCUSD` « vide = EURUSD » ; parle de `04_code/.env` | réécrire selon ADR 0044 (réglages sans effet), 0045/0046 (XAUUSD), et lister les réglages de C5/E1 (`RESEARCH_*`) |

### 10.2 Moyennes

| # | Où | Constat | Correction proposée |
|---|---|---|---|
| I-5 ✅ | `context/adr/README.md` (index) | 0044 « à construire », 0052 « à construire (C6) », 0053 « à construire (C7, G2, G3) », 0045 « purge à faire » (annulée par 0046) | aligner l'index sur les statuts des fichiers ADR |
| I-6 ✅ | `context/project/state.md` | Corps daté du 2026-11-22 : décrit `domain/autonomy/` (supprimé sur la branche), l'échelle, « 59 opérations » (104 routes aujourd'hui), le pilote qui « monte » | bandeau présent ; ajouter une ligne « branche : ADR 0044 construit », réécriture complète au lot J1 |
| I-7 ✅ | `21_IMPLEMENTATION_MASTER_PLAN.md` §3.1 | Les lignes C3-b, G4, C7, G2-a, D1, E1, H0 disent « commit local » alors que tout est poussé | remplacer par « commité et poussé » |
| I-8 ✅ | `21` §1.4 et §4 | « aucun `push` sans accord » et la porte « `push`, fusion dans `main` : après I2 » mélangent deux gestes ; la branche est poussée sur demande depuis le 2026-12-02 | distinguer « push de la branche (sur demande) » et « fusion dans `main` (après I2) » |
| I-9 ✅ | `HANDOFF.md` (vault) | En-tête : « Mis à jour le 2026-11-23 » ; bloc C3-b : « `91fb53b` (G2-a) commité en local, pas encore poussé » (poussé depuis) ; bloc « État de reprise » : « `main` 2 commits d'avance non poussés » (`origin/main` les contient, plus `22826d1`) | corriger l'en-tête et les deux mentions |
| I-10 ✅ | Docs vivants qui citent `domain/autonomy` ou `TRADING_MODE` | `context/security/security_principles.md`, `context/realtime/mt5_wire_protocol.md`, `context/execution/launcher-mt5-integration-audit.md`, `audit-multi-environnements-2026-11-03.md`, `20_MIGRATION_AND_COMPATIBILITY_PLAN.md` (4 mentions) | relire ; bandeau ou correction (les ADR historiques restent tels quels) |
| I-11 | Défaut du code de S01 | `domain/strategy/s01/config.py` : défaut `EURUSD` (écart E9 de 12) contre XAUUSD seul activé (ADR 0045/0046) | lot D4 |

### 10.3 Mineures

| # | Où | Constat | Correction proposée |
|---|---|---|---|
| I-12 | `12_ARCHITECTURE_REDESIGN_BASELINE.md` | se dit « instantané… pas réécrit ensuite » mais a été amendé (E10 corrigé, ligne « Autonomie » du §4, R23) | assumer : « instantané annoté » dans l'en-tête |
| I-13 | `README.md` produit | badges et chiffres (tests, ADR) antérieurs : 53 ADR et ≈ 4 366 tests aujourd'hui (écart E7) | lot J1 |
| I-14 | `context/README.md`, charte | antérieurs à l'ADR 0046 (bandeau présent) | lot J1 |
| I-15 | Vault | HANDOFF, `Suivi.md` et 6 notes de session non commités | commit local du vault |
| I-16 | Mémoire de l'agent | `trading-os-autonomy-ceiling.md` : « le `maxMode` du compte démo doit toujours être `AUTONOMOUS` » — juste pour `main`, sans effet sur la branche | préciser « jusqu'à la fusion de la branche » |

---

## 11. Tâches restantes

### 11.1 Lots, dans l'ordre conseillé (21 §6)

| Ordre | Lot | Contenu | Bloqué par |
|---|---|---|---|
| 1 | **D4** | S01 et S02 portées sur `TradingOsStrategy` (réutilisant `evaluate_setup`, `plan_position`), défaut XAUUSD, parités P2/P3 sur le golden `s01.json` | — |
| 2 | H1, H2 | écrans du registre et des données (leurs API existent) | — |
| 3 | E2 | backtests en service : `RunSpec`/`RunResult`, `runner_main.py` en processus, coûts (commission, swap, latence), runs golden, API runs | — |
| 4 | G1, puis G2 | hôtes (processus, puis conteneur G1-b) ; client live branché au noyau (`bridge.py`, migration `0011`, `deployment_id`) | — |
| 5 | F1, puis G3 | expériences, partitions, preuves ; déploiements et portefeuille | — |
| — | E1-MT5 | connecteur `mt5`, `/data/instruments` | **MetaTrader ouvert** |
| — | D2, D3, D5 | import, inspecteur, adaptateur Jesse | D1 (fait) |
| — | E3, F2, F3 | analytique et retrait du banc ; Optuna ; centre des agents (MCP au-dessus de l'API) | E2, F1 |
| — | H3–H6 | autres écrans | leurs API |
| — | I1 → I2 → J1 | acceptation simulée → premier vrai démarrage (accord) → exploitation, retrait des alias `410` et des réglages sans effet | lots précédents, Exhorte |
| — | U1 | Nautilus 2.0.0 finale | sortie de la version |

### 11.2 Ménage documentaire (proposé, voir §10)

Réparer `11` et l'ADR 0052 (I-1, I-2) ; mettre `11` à jour (I-3) ; réécrire `.env.example` (I-4) ; aligner l'index des ADR (I-5) ; corriger
21 §3.1 et §4 (I-7, I-8) ; corriger le HANDOFF (I-9) ; relire les docs vivants qui citent l'échelle (I-10) ; commiter le vault (I-15).

### 11.3 À faire par Exhorte

- Poser la phrase secrète (`python -m trading_os governance set-passphrase`) si ce n'est pas fait.
- Retirer `TRADING_MODE` et `AUTOPILOT_TARGET` de son `.env` (sans effet sur la branche ; **encore actifs sur `main`**).
- Ouvrir MetaTrader pour E1-MT5 et une vérification de G4 contre un vrai terminal.
- Décider : dérogation d'approbation de S01, allocation des premiers déploiements `DEMO`, droit `DEMO` d'un agent, réglages d'alimentation
  du portable, date de I2 (vraie base, migrations `0007`→`0011`).
- Regarder le cockpit de la branche dans un navigateur (écran Démarrage, reprise par geste, formulaire des règles).
- Héritage : déclarer le produit de chaque compte FTMO ; relire `regles-par-environnement.md` §5.

---

## 12. Risques ouverts

| # | Risque | Gravité | Parade | Lot |
|---|---|---|---|---|
| R-a | Documents abîmés déjà poussés (I-1, I-2) : décisions illisibles pour un lecteur ou un agent | H | restauration depuis l'historique Git | immédiat |
| R-b | La branche s'éloigne de `main` (18 commits, 9 migrations contre 6) : fusion et migration de la vraie base de plus en plus lourdes | H | I1 puis I2 avec sauvegarde vérifiée et retour arrière prouvé (20 §7) | I1, I2 |
| R-c | Rien du cockpit K1/H0 vu dans un navigateur contre le vrai cœur | M | essai manuel ou Chrome headless | H1 ou avant |
| R-d | Client d'exécution Nautilus v2 en version candidate | M | épinglage, frontière unique, test de contrat | U1 |
| R-e | Contention du poste portable (backtests contre temps réel, veille) | H | priorité basse, fenêtres de calme ; réglages d'alimentation | E2, I2 |
| R-f | Aucune preuve sur données réelles (synthétique seulement) | M | E1-MT5 | E1-MT5 |
| R-g | Banc de validation et MCP encore présents, hors de la cible | M | retrait après parité (E3), MCP refait (F3) | E3, F3 |
| R-h | Un test rouge a déjà été poussé (`1df0bc3`) : contrôle de fin de lot incomplet | M | relancer **toutes** les vérifications après la dernière retouche, avant commit | chaque lot |

---

## 13. Sources

- Dépôt : `trading-operating-system-platform/` — `git log`, `git status`, code de `python/trading_os/`, `app/`, `components/`, `lib/`.
- Plan et conception : `docs/strategy-platform/12`, `13`–`20`, `21`, `22`.
- Décisions : `context/adr/` (0001–0053, index `README.md`).
- Journal : `context/project/session-log.md`, `context/project/state.md`.
- Vault : `HANDOFF.md`, `03_project_monitoring/Suivi.md`, `06_session_memory/2026-12-0*.md`.
