# Plan du projet

> **Depuis le 2026-11-26 (ADR 0046) le plan de la plateforme de stratégies est** `20_PROJECTS/ACTIVE/trading-operating-system/trading-operating-system-platform/docs/strategy-platform/21_IMPLEMENTATION_MASTER_PLAN.md` (lots, dépendances, état), avec l'état de référence `12_…` et l'architecture `13_…`. Lots C1 à C6 faits au 2026-11-29. Le texte ci-dessous décrit l'application historique.

Le plan vit **dans le dépôt**, versionné avec le code, pour que Claude Code et toute session future le lisent au même endroit que le code qu'il décrit.

Point d'entrée : `04_code/context/README.md`.

| Document | Chemin |
|---|---|
| Charte — ce que le projet est et n'est plus | `04_code/context/project/charter.md` |
| État courant et prochaine action | `04_code/context/project/state.md` |
| Roadmap par vagues | `04_code/context/project/roadmap.md` |
| Décisions d'architecture (36 ADR ; 0016 : cœur Python, 0017 : design, 0019 à 0034 : la mission « Trading OS autonome », 0035 : développement piloté par le live, 0036 : plusieurs environnements) | `04_code/context/adr/` |
| Catalogue des 19 outils | `04_code/context/product/catalogue.md` |
| Fiches d'outil de la vague 1 | `04_code/context/product/tools/` |
| Fiche de stratégie S01 | `04_code/context/product/tools/S01-strategie-sweep-aligne.md` |
| Runbook de l'environnement | `04_code/context/infrastructure/runbook.md` |
| Journal du pivot du 2026-09-04 | `04_code/context/project/pivot-2026-09-04.md` |

## Plan de mission et plan de reprise

| Document | Contenu |
|---|---|
| `../01_context/plan trading operating system.md` | **Le plan de mission du 2026-11-01** (« Trading OS autonome ») : l'autorité sur *quoi construire* — principes, risque, stratégie ICT, exécution, Guardian, phases 0 à 7. |
| `plan-reprise-2026-11-01.md` | **Conformité au plan de mission, section par section, et incréments restants dans l'ordre** (faits : agent MQL5, horaires, N8, Guardian, sorties sous arrêt ; restent : M5, spread historique du banc, nettoyage, échelle d'autonomie, mesure…), avec les questions ouvertes. À lire après `HANDOFF.md`. |
| `../07_trading_strategy/00_Synthese_strategies.md` | Les notes N1–N8 : de la connaissance, pas une spécification (`verified: false`) ; S02 s'appuie sur N5/N6 (fiche `04_code/context/product/tools/S02-strategie-ict-2022.md`). |

## Prompts d'exécution

| Document | Contenu |
|---|---|
| `prompt-claude-code-vague-1.md` | Prompt de lancement de session, puis un bloc prêt à coller par étape : Étape 0 (vérification post-pivot) et T01 à T05, avec critères d'acceptation. **Contient aussi la séquence de clôture de la Vague 1**, repoussée par décision du 2026-09-11 mais toujours à faire. |
| `prompt-claude-code-vague-ea.md` | Vague EA : Phase 0 (mesure du spread et préalables) puis EA-01 à EA-07 — détection S01, mode OBSERVE, protocole d'exécution, profils de compte, agent MQL5, réconciliation, mode CONFIRM. S'arrête à CONFIRM ; AUTO est hors périmètre (ADR 0010). |

La recherche qui a produit ce plan est dans `01_Recherche/`.
