---
titre: "Audit IA — Méthode de Diagnostic Avant l'Automatisation"
auteur_chaine: "Yassine Sdiri"
source: "http://www.youtube.com/watch?v=sJeAFbIJwFA"
type: note-litterature
domaine:
  - Conseil & Stratégie IA
  - Transformation Digitale
  - Gestion de Produit
tags:
  - audit-ia
  - diagnostic-business
  - cartographie-process
  - quick-wins
  - second-cerveau
statut: à-intégrer
---

# Audit IA : Diagnostiquer le Business Avant d'Automatiser

> [!abstract] Thèse centrale
> La compétence la plus durable en IA n'est pas la maîtrise d'un outil (Make, n8n, agents, code), mais le **diagnostic métier préalable** (*l'ordonnance avant le médicament*). Automatiser un processus cassé ou mal compris ne fait qu'accélérer la production d'erreurs ; l'audit IA mesure l'écart entre la vision de la direction et la réalité terrain.

---

## 1. Résumé structuré et détaillé

### Constat & métaphore fondatrice
* L'essentiel des échecs de projets IA vient d'un manque de cadrage métier et non d'une limite technique des modèles.
* **Métaphore de la tuyauterie :** L'entreprise est un réseau de flux (marketing, vente, opérations, finance). Ajouter de l'IA sur un « tuyau bouché » augmente la pression sur un système défaillant sans résoudre le goulot.
* **Audit = ordonnance / Automatisation = médicament :** L'ordre d'exécution conditionne le ROI.

### Les 3 phases d'un audit IA réussi
1. **Phase 1 — Interviews individuelles (*one-to-one*) :**
   * Cibler des **champions** (maîtrise du processus, curiosité IA, influence interne) sur des formats de 45 min à 1h30, couvrant différents départements.
   * Privilégier le face-à-face/individuel pour lever l'autocensure des réunions collectives.
   * Questions clés : journée type, tâches chronophages à faible valeur ajoutée, circulation de l'info, stockage des données, usage actuel de l'IA.
   * Constats récurrents : perte de temps sur des consolidations manuelles (exports/CSV) et décisions orales non documentées (mémoire de tête).
2. **Phase 2 — Cartographie des processus :**
   * Rendre visible l'invisible : **inputs → étapes/process → outputs**, responsabilités et points de friction.
   * Deux artefacts :
     * *Carte prototype* : brouillon exhaustif de travail (notes, irritants, pistes).
     * *Carte de documentation* : blueprint propre et partageable avec les équipes et la direction.
3. **Phase 3 — Identification chirurgicale des opportunités :**
   * Matrice **Difficulté d'implémentation × Valeur business** :
     * *Quick wins* (faible difficulté, forte valeur) : priorité immédiate avec **indicateur de mesure**.
     * *Gros projets* (forte valeur, complexité élevée) : roadmap 3 à 6 mois.
   * Valider les pistes avec les opérationnels *avant* la restitution direction pour éviter les blocages.
   * Effet levier majeur : acculturation concrète transformant les sceptiques en ambassadeurs internes.

---

## 2. Points forts et points faibles

### Points forts
* **Ancrage terrain et conduite du changement :** L'accent sur les interviews individuelles, les champions et la co-validation réduit fortement la résistance au déploiement.
* **Simplicité opérationnelle :** Pas de dépendance à un outil de BPM complexe pour démarrer ; la matrice 2×2 force la discipline budgétaire.
* **Positionnement conseil clair :** Sépare proprement l'amont (diagnostic/ROI) de l'aval (n8n, agents, développements sur mesure).

### Points faibles & limites
* **Couverture technique absente :** N'aborde pas la faisabilité data/sécurité (qualité des sources, droits d'accès, dette technique, conformité, latence).
* **Biais de sélection des champions :** S'appuyer uniquement sur des profils « déjà curieux » peut masquer des frictions chez les équipes réfractaires ou des contraintes IT/juridiques.
* **Dimension promotionnelle :** Inclut un cadrage orienté offre/académie en introduction et conclusion.

---

## 3. Éléments à éviter (Anti-patterns)

* **Acheter ou coder l'outil avant le diagnostic :** Solutionnisme technologique sans ROI vérifiable.
* **Interviews de groupe pour le diagnostic initial :** Biais de conformité et censure des vrais irritants.
* **Paralysie par l'outil de cartographie :** Reporter l'audit pour choisir le « bon » logiciel.
* **Audit « tiroir » :** Livrable figé jamais partagé avec le terrain ni mis à jour.
* **Recommandations sans KPI/baseline :** Liste d'intentions impossible à défendre en comité.
* **Restitution surprise à la direction :** Perte d'adhésion des équipes concernées.

---

## 4. Roadmap d'application pratique (étape par étape)

### Étape 1 — Préparation & sélection des champions (Semaine 1)
- [ ] Cadrer le périmètre (flux clés, objectifs business, contraintes de confidentialité).
- [ ] Identifier 5 à 8 champions transverses et planifier des sessions individuelles (45–90 min).

### Étape 2 — Collecte & carte prototype (Semaine 2)
- [ ] Conduire les entretiens avec la grille standard (temps perdu, formats d'entrée/sortie, mémoire orale).
- [ ] Tracer la carte prototype (*inputs/process/outputs* + frictions) sans chercher l'esthétique.

### Étape 3 — Blueprint & matrice d'opportunités (Semaine 3)
- [ ] Formaliser la carte de documentation et la faire relire par les opérationnels.
- [ ] Classer les cas d'usage sur **Valeur × Difficulté** ; retenir 1 à 3 *quick wins* chiffrés + une roadmap 3–6 mois.

### Étape 4 — Restitution & passage au build (Semaine 4+)
- [ ] Présenter le diagnostic aligné avec les équipes et la direction.
- [ ] Déclencher uniquement le *quick win* validé (automatisation, agent ou spec) avec mesure avant/après.

---

## 5. Template de fiche d'audit IA (Obsidian)

```markdown
### Audit IA — [Nom de l'entreprise / Département]
- **Écart direction vs terrain :**
- **Champions interviewés :**
- **Processus critique (Inputs → Process → Outputs) :**
- **Dette documentaire (règles orales à formaliser) :**
- **Top 3 Quick Wins (Action · Difficulté · KPI/Baseline) :**
- **Projets 3–6 mois :**
- **Validation opérationnelle :** [ ] Oui / [ ] À ajuster