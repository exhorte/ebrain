---
titre: "Architecture IA d'Entreprise — Systèmes Décisionnels & Outcome Intelligence"
auteur_chaine: "TeqTalk (Jas Kaur)"
source: "http://www.youtube.com/watch?v=PwU0XQiXhjk"
type: note-litterature
domaine:
  - Architecture Logicielle
  - Intelligence Artificielle
  - Gouvernance & Produit
tags:
  - ai-architecture
  - decision-systems
  - agent-harness
  - outcome-intelligence
  - observabilite
  - second-cerveau
statut: à-intégrer
---

# Architecture IA d'Entreprise : Des Workflows aux Systèmes Décisionnels

> [!abstract] Thèse centrale
> L'enjeu majeur de l'IA en entreprise n'est pas de remplacer tout le déterminisme par des LLM, mais d'injecter du **contexte, du raisonnement et du jugement** aux points de décision où les règles fixes échouent. La maturité ne se mesure pas au nombre d'agents déployés, mais à la qualité des décisions gouvernées et à l'impact métier mesurable (*Outcome Intelligence*).

---

## 1. Résumé structuré et détaillé

### Évolution de l'intelligence d'entreprise
* Historique : décisions humaines → règles métier → modèles statistiques/ML → ERP/CRM/RPA (exécution standardisée) → **agents GenAI outillés** (participation aux décisions et aux résultats).
* Règle d'arbitrage : conserver l'automatisation déterministe quand la règle est stable ; invoquer l'IA face aux exceptions, données incomplètes, objectifs concurrents ou arbitrage contextuel.

### Flux architectural de bout en bout (gauche → droite)
1. **Événement métier (*Business Event*) :** Demande de remboursement, échec de paiement, escalade support, alerte de capacité ou variation de stock dans un système existant (CRM, ERP, ITSM).
2. **Contexte prêt pour la décision (*Decision-Ready Context*) :** Assemblage sélectif depuis API, bases structurées, RAG, modèles sémantiques, état du workflow et événements temps réel. Principe clé : **pertinence, fraîcheur, confiance et périmètre de droits** (plus de contexte ≠ meilleur contexte).
3. **Harnais d'agent (*Agent Harness*) :** Couche opérationnelle qui encadre le raisonnement du modèle dans l'entreprise (assemblage du contexte, garde-fous, exécution).
4. **Couche modèles enfichable (*Pluggable Models*) :** Découplage architectural (Claude, GPT, Gemini, Llama, etc.) permettant de mixer les modèles selon la tâche sans refondre le système.
5. **Action gouvernée (*Governed Action*) :** Passage à l'effet réel (mise à jour, remboursement, notification, ticket) sous **autonomie bornée** et approbations humaines si nécessaire.
6. **Boucle de feedback & observabilité :** Capture post-action (technique et décisionnelle) pour améliorer le système *autour* du modèle (contexte, prompts, seuils, outils, approbations) avant d'envisager un réentraînement.
7. **Socle d'entreprise transversal :** Identité & accès, auditabilité, conformité, traçage, gestion des coûts.

### Mesure du succès : *Outcome Intelligence* (3 niveaux)
* **Intelligence système :** latence, disponibilité, échecs API/outils, *retries*, *timeouts*, tokens, coût d'exécution.
* **Qualité de décision :** ancrage dans les preuves, bon outil choisi, conformité aux politiques, respect des garde-fous, approbation/override humain.
* **Résultats métier (*Business Outcomes*) :** rétention, revenus protégés, SLA, coût de service, conversion, réduction du risque — calibrés **par workflow** (support ≠ finance ≠ revenus).

---

## 2. Points forts et points faibles

### Points forts
* **Clarté de la frontière déterministe / probabiliste :** Évite le piège du « tout-LLM ».
* **Focalisation sur le *harness* et l'itération système :** Rappelle que les gains les plus rapides viennent du contexte, des politiques et des seuils d'approbation.
* **Modèle d'évaluation à 3 étages :** Relie explicitement télémétrie technique, conformité décisionnelle et KPI métier.

### Points faibles & limites
* **Promotion produit marquée :** La dernière partie s'appuie sur *Agently AI* (Teqfocus) comme illustration principale sans démonstration technique indépendante.
* **Manque de détails sur l'attribution causale :** Relier un résultat métier (ex. : rétention ou revenu) à une décision d'agent reste difficile en environnement multi-facteurs.
* **Peu de précisions sur la gestion des conflits :** Les *overrides* humains et les boucles d'apprentissage continues (datasets, dérive, *rollback*) sont évoqués mais non détaillés.

---

## 3. Éléments à éviter (Anti-patterns)

* **Remplacer des règles stables par un LLM :** Surcoût, latence et variabilité inutiles.
* **Injecter du contexte brut ou hors-ACL :** Fuite de données, dilution du signal et décisions non conformes.
* **Coupler le workflow à un seul fournisseur de modèle :** Dette architecturale à chaque évolution de gamme.
* **S'arrêter au statut technique (*200 OK*) :** Ignorer les *overrides* humains, les non-conformités et l'impact réel sur le KPI cible.
* **Appliquer un KPI générique à tous les flux :** Évaluer un flux financier avec la même grille qu'un triage support.

---

## 4. Roadmap d'application pratique (étape par étape)

### Étape 1 — Cartographie des points de décision (Semaine 1)
- [ ] Lister 3 workflows existants et isoler uniquement les étapes où les règles échouent.
- [ ] Définir pour chacun : **KPI métier cible**, **baseline**, **niveau de risque** et **seuil d'autonomie**.

### Étape 2 — Contrat de contexte & sécurité (Semaines 2–3)
- [ ] Spécifier le schéma de contexte minimal (fraîcheur, sources autorisées, filtrage par identité/rôle).
- [ ] Mettre en place les politiques d'approbation (*HITL*) sur les montants ou mutations critiques.

### Étape 3 — Harnais & couche modèles découplée (Semaines 4–5)
- [ ] Abstraire l'interface modèle pour permettre le routage et le remplacement sans refonte.
- [ ] Journaliser chaque décision avec son contexte d'entrée, la politique appliquée et l'action exécutée.

### Étape 4 — Boucle *Outcome Intelligence* (Semaines 6–8+)
- [ ] Construire le tableau de bord croisé : **coût/latence**, **taux d'override & conformité**, **variation du KPI métier**.
- [ ] Prioriser les correctifs par ordre de levier : contexte → outils/seuils → routage → prompts → modèle.

---

## 5. Template de fiche de workflow décisionnel (Obsidian)

```markdown
### Workflow : [Nom]
- **Événement déclencheur :**
- **Contexte requis (sources + ACL) :**
- **Autonomie bornée / Gate HITL :**
- **KPI métier & baseline :**
- **Métriques de contrôle (coût, override, conformité) :**
- **Dernier levier d'amélioration appliqué :**