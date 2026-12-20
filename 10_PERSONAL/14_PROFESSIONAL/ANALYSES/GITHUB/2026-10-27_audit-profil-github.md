---
type: analyse
title: "GITHUB — audit du profil et des dépôts"
surface: GITHUB
date: 2026-10-27
supersedes: ""
project: "[[10_PERSONAL/14_PROFESSIONAL/PROJECT|PROFESSIONAL]]"
origin: ai
agent: claude-code
verified: false
---

# GITHUB — audit du profil et des dépôts (2026-10-27)

## 1. Périmètre et sources
- API publique GitHub (liste des dépôts, métadonnées, README) lue depuis le poste le 2026-10-27. La page web `?tab=repositories` n'est pas lisible par l'outil (robots) → **dépôts épinglés non vérifiés**.
- README profil local : `../../exhorte_github_profil/README.md` (non comparé au dépôt distant `exhorte`).
- Les READMEs ont été lus, **le code des dépôts n'a pas été audité** dans cette session (sauf ce qui figure dans `portfolio/04_code/docs/PORTFOLIO_AUDIT.md`, daté du 2026-10-25).

## 2. État actuel (faits)
- Compte créé le 2024-01-14 · **55 dépôts publics** · 2 followers · 0 étoile sur tous les dépôts.
- Bio : « Full-Stack & AI Engineer · Java/Spring · Next.js · Python · Rust » · lieu Dakar · lien exhorte.dev.
- **Topics : aucun dépôt n'en a.** Description : seulement 5 dépôts sur 55 (dont des dépôts anciens).
- Licence : MIT sur ChurnLens, FraudLens, finway, banckway ; fichier de licence personnalisé sur vozel, TontyneApp, Fluent ; aucune sur les autres (dont ai-software-architect et HRagentAssistant).
- Activité récente : ChurnLens et FraudLens poussés le 2026-10-27 ; portfolio 10-26 ; exponent.com, algoPaperTradingSystem, exhorte (profil) 10-24 ; elron, jobArt 10-22-23.
- `vozel` est **public** (licence « tous droits réservés » d'après le portfolio). Une note antérieure le disait privé → confirmer que c'est voulu (produit commercial d'ExponentValue).

## 3. Classement des dépôts (proposition)
**A — Vitrine (à polir, à épingler)**
| Dépôt | README | Preuve / remarque |
|---|---|---|
| HRagentAssistant | 8,3 Ko | RAG avec citations, contrôle d'accès, tests de sécurité (d'après audit du 10-25) |
| ai-software-architect | 4 Ko | Seule la 1re équipe d'agents est implémentée ; le README doit dire pareil |
| vozel | 1 Ko, **obsolète** | Mentionne llama.cpp/GGUF et un backend Axum alors que le projet utilise ONNX Runtime ; renvoie vers `../01_Recherche/...` absent du dépôt |
| TontyneApp | 1 Ko | Démo en ligne OK ; README très court face à la valeur du projet |
| FraudLens | 18 Ko, MIT | Évaluation rigoureuse (déséquilibre extrême, calibration, coûts) — **seule vraie preuve ML/Data du compte, absente du portfolio** |
| ChurnLens | 15,6 Ko, MIT | Pipeline reproductible + app Streamlit + API FastAPI, limites explicites |

**B — Soutien (garder, décrire)** : Fryle, medicalAgent (démo en ligne), Fluent, jobArt (README 11 Ko, démo protégée par mot de passe), exponentvalue-roi, algoPaperTradingSystem (Django momentum, **différent** du « Trading Operating System » du portfolio), elron (prototype), vozelwebsite, exponent.com, claude_skills_plugins.

**C — À archiver (apprentissage / exercices), à confirmer dépôt par dépôt** : Learning-Github, pythonProject, app-C-, crud_laravel, crud_springboot, filmAppManager, Assistant-vocal, MeteoWorld, meteo_app_l3_gl_g1, Application-CRUD-Spring-Boot…, todo-app-react, Todo-app-react-REST-API, react-chatbot, freeform, task-core, task-api, twinflix, MovieFlix, habit-tracker-app, manage-product-django, authen-django, JEE_EJB_spring_MVC_spring_boot, Introduction, Reservio.github.io, banking, space-room, e_com, FinFlow ; le fork Github-Profile-Readme-Logos.
→ **Archiver (lecture seule), ne pas rendre privé** : le portfolio pointe vers plusieurs d'entre eux (Application-CRUD…, authen-django, crud_laravel, FinFlow, habit-tracker-app, JEE_EJB…, MeteoWorld, MovieFlix, react-chatbot, Reservio) ; un passage en privé casserait ces liens.

**Doublons / vides** : `finway` et `banckway` (même taille, même README → en garder un) ; `graphrag` (README de 11 octets) et `graphrag-master` (à comparer) ; `oralec` sans README.

## 4. Diagnostic
1. **Incohérence de positionnement** : bio « Full-Stack & AI Engineer » ≠ README profil « Software Engineer · AI Engineer · Intelligent Systems Builder » ≠ portfolio local « Software Engineer · AI Engineer ».
2. **README de dépôts liés depuis le portfolio qui contredisent le site** : vozel (stack obsolète), finway/banckway (« connect real bank accounts » alors que Plaid/Dwolla sont en sandbox).
3. **Axe ML/Data Science sous-exposé** malgré deux dépôts solides (FraudLens, ChurnLens) — ni dans le portfolio, ni dans le README profil.
4. **Aucune découvrabilité** : pas de topics, peu de descriptions.
5. **Bruit** : une vingtaine de dépôts d'apprentissage au même niveau que les projets vitrines.
6. README profil : cite LangGraph et « GraphRAG » en focus ; aucun dépôt lu ne montre LangGraph et les dépôts `graphrag` n'ont pas de README → **à étayer ou retirer**.

## 5. Actions priorisées (ordre du §9 des instructions)
| # | Action | Priorité | Impact | Effort |
|---|---|---|---|---|
| 1 | Réécrire le README de **vozel** (ONNX/Parakeet, installation réelle, limites, sans chemins `../`) | 1 – incohérence | Élevé | Faible |
| 2 | Corriger le README **finway** (sandbox) et supprimer le doublon **banckway** | 1 | Moyen | Faible |
| 3 | Aligner la **bio** et le README profil sur un seul titre | 1 | Élevé | Faible |
| 4 | Ajouter **description + topics** aux 6 dépôts A et aux B utiles | 2 – valoriser | Élevé | Faible |
| 5 | **Épingler** les 6 dépôts A (ordre : HRagentAssistant, ai-software-architect, vozel, TontyneApp, FraudLens, ChurnLens) | 2 | Moyen | Très faible |
| 6 | Enrichir le README de **TontyneApp** (architecture, captures, ce qui est testé) | 3 | Moyen | Moyen |
| 7 | Décider d'une **licence** pour ai-software-architect et HRagentAssistant | 3 | Moyen | Faible |
| 8 | **Archiver** le groupe C après validation | 5 | Moyen | Faible |
| 9 | Ajouter FraudLens/ChurnLens au README profil et au portfolio | 4 – lacune ML | Élevé | Moyen |

Aucune de ces actions n'est appliquée : elles modifient du contenu externe et attendent ton accord.

## 6. Non vérifié
Dépôts épinglés · README distant du dépôt profil · qualité du code des dépôts · LinkedIn (voir `../LINKEDIN/README.md`) · `trading-operating-system` (dépôt introuvable anonymement, probablement privé).

## 7. Prochaine mise à jour
Après application des actions 1-5 : nouvelle photographie datée (supersedes ce fichier).
