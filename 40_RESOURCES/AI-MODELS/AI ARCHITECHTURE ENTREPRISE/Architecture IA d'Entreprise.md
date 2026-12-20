---
titre: "Architecture IA d'Entreprise — Blueprint 7 Couches & 2 Piliers"
auteur_chaine: "Best Solution (Bestsoln)"
source: "http://www.youtube.com/watch?v=hE8QM15EMnc"
type: note-litterature
domaine:
  - Architecture Logicielle
  - Intelligence Artificielle
  - Agents Autonomes
  - Gouvernance & DevOps
tags:
  - ai-architecture
  - multi-agents
  - rag
  - gouvernance-ia
  - observabilite
  - second-cerveau
statut: à-intégrer
---

# Architecture IA d'Entreprise : Passage à l'Échelle, Gouvernance et Orchestration

> [!abstract] Thèse centrale
> La majorité des pilotes IA échouent en production non pas à cause d'un manque de puissance des LLM, mais par absence d'ingénierie système autour du modèle : dérives de coûts, données non prêtes, sécurité insuffisante et absence d'orchestration fiable. La vidéo propose un blueprint en **7 couches horizontales** soutenu par **2 piliers transversaux**.

---

## 1. Résumé structuré et détaillé

### Constat de départ
* Un simple wrapper de chat branché sur une API échoue dans les environnements réglementés ou complexes.
* Les causes majeures d'abandon des projets : architecture fragile, explosion des coûts d'inférence, qualité et fraîcheur des données.

### Les 7 couches horizontales (du déclencheur au socle)
1. **Déclencheurs métier (*Business Triggers*) :** L'IA réagit à des événements opérationnels (ex. : passage d'un deal CRM en *closed-won* déclenchant email d'onboarding, résumé juridique, mise à jour prévisionnelle) plutôt que d'attendre passivement un prompt.
2. **Expérience & Accès (*Experience & Access*) :** Contrôle d'identité et droits d'accès (RBAC/ABAC) en amont de l'inférence, plus **faillibilité visible** (affichage du raisonnement/sources pour réduire le biais d'automatisation).
3. **Cerveau d'Orchestration (*Orchestration Brain*) :** Remplacement de la boucle monolithique par un **système multi-agents spécialisés** (superviseur, recherche, analyse, rédaction), **isolation stricte de la mémoire** (prévention du *context poisoning*) et **portes de validation humaine (*Human-in-the-Loop*)** pour les actions critiques (paiements, remboursements, mutations de données maîtresses).
4. **Connaissances (*Knowledge*) :** Dépassement du RAG naïf (dump de PDF dans un vector store) via une approche multimodale : recherche vectorielle (sémantique), graphes de connaissances (relations métier) et entrepôts relationnels (requêtes déterministes exactes).
5. **Modèles (*Models*) :** Routage dynamique (*model routing*) envoyant les tâches simples vers des SLM rapides/économiques et réservant les modèles lourds au raisonnement multi-étapes.
6. **Outils & Action (*Tools & Action*) :** Contrats d'API sécurisés vers ERP/CRM/bases, garde-fous d'écriture et **idempotence** stricte (éviter doubles paiements ou doublons lors de retries réseau).
7. **Fondation de Données (*Enterprise Data Foundation*) :** ERP/systèmes legacy, politiques internes, télémétrie et **CDC (*Change Data Capture*)** pour maintenir l'indexation fraîche et éviter les décisions sur données périmées.

### Les 2 piliers transversaux
* **Pilier 1 — Sécurité, Gouvernance & Conformité :** Lutte contre le *shadow AI*, *guardrails* temps réel (prompt injection/jailbreak), masquage automatique des PII avant envoi externe et **pistes d'audit immuables** (*append-only*) pour la traçabilité réglementaire.
* **Pilier 2 — Observabilité, Évaluation & Feedback :** Au-delà du statut *up/down* : *distributed tracing* inter-agents, suivi des tokens/coûts par workflow et évaluations automatisées de qualité/hallucinations.

---

## 2. Points forts et points faibles

### Points forts
* **Vision système réaliste :** Recentrage sur la plomberie, l'idempotence, la fraîcheur des données et le *Human-in-the-Loop*.
* **Économie d'inférence explicite :** Le routage SLM/LLM et le traçage des tokens adressent directement le ROI.
* **Alignement conformité/audit :** L'isolation mémoire et les logs immuables répondent aux contraintes d'entreprises régulées.

### Points faibles & limites
* **Niveau d'abstraction élevé :** Peu de détails sur les patterns de reprise sur panne (*state machines*, *checkpoints*, *dead-letter queues*), la gestion de la latence multi-hops ou le *versioning* de prompts/schémas.
* **Complexité potentielle :** Un orchestrateur multi-agents peut introduire de la sur-ingénierie si un workflow déterministe classique (ou un seul appel structuré) suffit.
* **Angle marketing/vulgarisation :** Certaines formulations restent très générales sur l'évaluation continue (jeux de tests adversariaux, métriques de *grounding*, dérive de distribution).

---

## 3. Éléments à éviter (Anti-patterns)

* **Monolithe agentique sans frontières :** Un agent unique qui planifie, requête, calcule et écrit sans validation intermédiaire.
* **Mémoire partagée non isolée :** Propagation silencieuse d'une hallucination amont (*context poisoning*).
* **RAG naïf unique :** Se fier uniquement à des embeddings sur des documents statiques pour des chiffres exacts.
* **Écriture non idempotente en production :** Exposer des endpoints mutants sans clés d'idempotence ni *dry-run*/approbation.
* **Tout envoyer au plus gros modèle :** Ruine le budget et dégrade la latence.
* **Observabilité limitée au HTTP/CPU :** Ignorer les traces de spans inter-agents, coûts par tâche et taux d'hallucination.
* **Ignorer le *shadow AI* :** Laisser les équipes contourner les garde-fous et exposer des PII.

---

## 4. Roadmap d'application pratique (étape par étape)

### Phase 1 — Cadrage & Socle de Données (Semaines 1–2)
- [ ] Sélectionner **1 workflow événementiel à ROI mesurable** (éviter l'IA générique sans action).
- [ ] Auditer les sources (ERP, docs, règles métier) et définir la stratégie de fraîcheur (CDC / indexation incrémentale).
- [ ] Mettre en place le masquage PII et la politique d'identité (propagation des droits utilisateur).

### Phase 2 — Connaissance Hybride & Routage (Semaines 3–4)
- [ ] Combiner récupération vectorielle, requêtes SQL/déterministes et (si pertinent) graphe d'entités.
- [ ] Implémenter un routeur de modèles avec seuils de complexité et budgets de tokens par requête.
- [ ] Concevoir l'interface avec **faillibilité visible** (citations, confiance, états intermédiaires).

### Phase 3 — Orchestration Sécurisée & Action (Semaines 5–6)
- [ ] Découper le graphe d'agents avec isolation de contexte et schémas stricts (*structured outputs*).
- [ ] Ajouter les **clés d'idempotence**, timeouts et *circuit breakers* sur les connecteurs d'écriture.
- [ ] Intégrer les *interrupts* **Human-in-the-Loop** sur les seuils financiers ou critiques.

### Phase 4 — Gouvernance, Éval & Mise en Échelle (Semaines 7–8+)
- [ ] Activer le *distributed tracing*, les alertes de dérive de coûts et les logs d'audit immuables.
- [ ] Lancer un *golden dataset* + tests d'injection en CI/CD avant toute promotion de modèle/prompt.
- [ ] Déployer en *canary/shadow mode* puis élargir aux workflows adjacents.

---

## 5. Checklist de revue d'architecture (Obsidian)

```markdown
### Checklist Architecture IA
- [ ] Identité & ACL propagées avant retrieval
- [ ] Sources exactes séparées du RAG sémantique
- [ ] Clés d'idempotence sur toutes les mutations
- [ ] Gate HITL défini pour actions irréversibles
- [ ] Traces multi-agents + coût/requête corrélés
- [ ] Logs d'audit immuables & redaction PII actifs