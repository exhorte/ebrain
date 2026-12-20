---
titre: "AI SDLC & Software Factory — Agents Autonomes de Bout en Bout"
auteur_chaine: "5 Minutes Tech"
source: "http://www.youtube.com/watch?v=ay7uSiXcqxA"
type: note-litterature
domaine:
  - Génie Logiciel
  - Agents IA Multi-Agents
  - DevOps & CI/CD
  - Architecture Logicielle
tags:
  - ai-sdlc
  - software-factory
  - devteam-ia
  - mcp
  - sandboxing
  - second-cerveau
statut: à-intégrer
---

# AI SDLC & Software Factory : Automatiser le Cycle de Vie Logiciel

> [!abstract] Thèse centrale
> Accélérer l'écriture de code avec des agents ne suffit pas : les vrais goulots d'étranglement de la livraison logicielle sont les exigences, la conception, la revue, les tests et l'exploitation. Une **AI Software Factory** orchestre des agents autonomes sur l'ensemble du SDLC — sous supervision humaine calibrée au risque — avec specs versionnées, exécution isolée et gouvernance stricte.

---

## 1. Résumé structuré et détaillé

### Les 7 phases du SDLC agentique
1. **Exigences & analyse :** Transformation d'une demande en cahier des charges ; levée précoce des ambiguïtés avant le code.
2. **Conception & architecture :** Génération des specs détaillées (architecture système, UI/app, schémas BDD, contrats d'API).
3. **Planification & décomposition :** Découpage en tâches atomiques, dépendances et parallélisation.
4. **Implémentation & build :** Agents codeurs livrant des fonctionnalités exécutables par tâche.
5. **Tests & vérification :** Exécution des suites de tests et scans sécurité face aux critères d'acceptation.
6. **Déploiement & release :** Livraison des changements validés via un pipeline CI/CD déterministe.
7. **Exploitation & maintenance :** Surveillance en production, analyse de cause racine sur incident et ouverture automatique d'un nouvel item (boucle fermée).

### Les 3 mécanismes structurants
* **Base de connaissances partagée & ciblée :** Standards d'architecture, sécurité, conventions, décisions passées (partagées ou spécifiques à une phase). Chargée avant tâche ; les agents proposent des mises à jour, validées par l'humain.
* **Boucles de revue avec limite de retries :** Agents reviewers vérifiant chaque livrable contre les règles ; retour avec constats en cas d'échec, escalade humaine au-delà d'un plafond d'itérations.
* **Portes humaines basées sur le risque :** Autonomie complète possible sur des tâches à faible risque/haute couverture (ex. : patch de dépendance) ; validations multiples (exigences, design, plan, merge) sur zones critiques (ex. : paiements).

### Exécution cloud & ingénierie des artefacts
* **Déclenchement événementiel :** Ticket Jira ou issue GitHub assigné à un agent orchestrateur.
* **Isolation par conteneur :** Un conteneur éphémère (ex. : Docker) par agent/tâche avec clone du repo, outils de build et identifiants à durée de vie courte, détruit en fin de tâche.
* **Outillage standardisé :** Appels via **MCP** vers Git, tracker d'issues, CI et observabilité.
* **Specs-as-Code :** Spécifications (`specs.md`), plans (`tasks.mmd`) et fichiers de règles versionnés dans le dépôt au même titre que le code.

### Exigences d'entreprise & mutation du rôle humain
* **Auditabilité :** Traçabilité complète des exigences, specs, plans, revues, approbations, agents et modèles utilisés.
* **Identités non-humaines :** Principe du moindre privilège par agent.
* **Maîtrise des coûts :** Contrôle des tokens face au parallélisme, à la taille du contexte et aux boucles de *retries*.
* **Nouveau rôle humain :** Moins de production brute (code, docs, tests), plus de curation des règles/knowledge base, de définition de politiques et d'arbitrage sur les artefacts à fort risque.

---

## 2. Points forts et points faibles

### Points forts
* **Alignement *Spec-Driven & DevOps* :** Traiter les specs, plans et règles comme des artefacts versionnés réduit la dérive d'implémentation.
* **Sécurité opérationnelle concrète :** Conteneurs jetables, *short-lived credentials*, MCP et *retry caps* sont des choix pragmatiques.
* **Gestion nuancée de l'autonomie :** Évite la paralysie du « tout-HITL » comme l'irresponsabilité du « tout-auto ».

### Points faibles & limites
* **Format très condensé :** Peu de détails sur la résolution des conflits de merge parallèles, la dérive de spécifications en cours de route ou l'évaluation de la qualité des *reviewers* (risque d'auto-validation).
* **Hypothèse de base saine :** Suppose une suite de tests et des scans sécurité déjà fiables ; sans eux, la boucle de revue amplifie les faux positifs.
* **Coût caché de la parallélisation :** Multiplication des conteneurs et contextes pouvant vite dépasser le gain temps si le cadrage amont est flou.

---

## 3. Éléments à éviter (Anti-patterns)

* **Exécuter des agents sur l'hôte ou avec des tokens permanents :** Surface d'attaque excessive.
* **Boucles de revue infinies :** Consommation de tokens incontrôlée sans escalade humaine.
* **Specs hors-Git / non revues :** Désynchronisation rapide entre intention métier et code produit.
* **Même niveau d'approbation partout :** Bloquer les micro-patchs ou laisser passer un changement financier sans revue.
* **Oublier la provenance modèle/agent :** Impossibilité d'auditer ou de *rollback* ciblé lors d'un incident.

---

## 4. Roadmap d'application pratique (étape par étape)

### Phase 1 — Préparation du dépôt & règles (Semaine 1)
- [ ] Structurer `specs/`, `tasks/` et les fichiers de règles (standards, sécurité, conventions) dans le repo.
- [ ] Définir une matrice de risque (faible / moyen / critique) associée aux portes d'approbation.

### Phase 2 — Sandbox & outillage MCP (Semaines 2–3)
- [ ] Configurer des environnements d'exécution isolés (Docker éphémère) avec secrets temporaires et moindre privilège.
- [ ] Connecter Git, issue tracker, CI et logs via MCP avec budgets de tokens et plafonds de *retries*.

### Phase 3 — Pipeline multi-agents borné (Semaines 4–6)
- [ ] Démarrer sur un périmètre restreint (ex. : bugfixes/tests ou features isolées) avec séparation claire auteur / *reviewer*.
- [ ] Imposer la validation humaine sur les *specs* et les *merges* sensibles ; activer les logs de provenance (agent, modèle, revue).

### Phase 4 — Boucle d'exploitation & curation (Semaines 7–8+)
- [ ] Relier alertes prod → analyse cause racine → ticket cadré (avec garde-fous anti-boucle).
- [ ] Instaurer une revue hebdomadaire de la *knowledge base* pour promouvoir les décisions récurrentes en règles.

---

## 5. Template de fiche de tâche agentique (Obsidian)

```markdown
### Tâche Agentique : [ID / Titre]
- **Niveau de risque :** [Faible | Moyen | Critique]
- **Artifacts liés :** `specs/...`, `tasks/...`
- **Contraintes sandbox & identité :** [TTL credentials, périmètre MCP]
- **Limite retries & escalade :** [Max N cycles → humain]
- **Validation humaine requise :** [Specs | Plan | Merge | Aucune]
- **Audit (agents / modèles / coût) :**