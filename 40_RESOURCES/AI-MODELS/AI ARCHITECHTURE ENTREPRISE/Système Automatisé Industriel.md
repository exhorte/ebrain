---
titre: "Système Automatisé Industriel — Partie Commande vs Partie Opérative"
auteur_chaine: "les amis de la Techno-sciences"
source: "http://www.youtube.com/watch?v=2V26AlSzaqg"
type: note-litterature
domaine:
  - Automatisme Industriel
  - Génie Électrique
  - Architecture Système
tags:
  - automatisme
  - plc-api
  - partie-commande
  - partie-operative
  - ihmm
  - second-cerveau
statut: à-intégrer
---

# Système Automatisé Industriel : Partie Commande vs Partie Opérative

> [!abstract] Thèse centrale
> Tout système automatisé industriel repose sur une séparation fonctionnelle claire — à l'image du couple cerveau/corps — entre la **partie commande** (décision via l'API/PLC) et la **partie opérative** (exécution physique via pré-actionneurs/convertisseurs, actionneurs et mécanismes), reliées en boucle fermée par des capteurs et supervisées par une IHM.

---

## 1. Résumé structuré et détaillé

### Architecture duale
* **Partie Commande (PC — « le cerveau ») :** Reçoit l'état du système, exécute le programme de contrôle et émet des ordres. Son cœur est l'**Automate Programmable Industriel (API / PLC)**.
* **Partie Opérative (PO — « le corps ») :** Réalise l'action physique sur la matière d'œuvre à partir des ordres reçus.

### Composants et flux de signaux
* **Capteurs (« les sens ») :** Détectent l'état physique (position, présence, température) et convertissent l'information en signal électrique envoyé aux **entrées** de l'API.
* **Cycle de l'API (boucle continue) :** Acquisition des entrées → traitement logique selon le programme → pilotage des **sorties**.
* **Convertisseurs de puissance / pré-actionneurs (« le système circulatoire ») :** Adaptent et commutent l'énergie pour alimenter correctement les actionneurs.
* **Actionneurs et mécanismes (« les muscles & le squelette ») :** Moteurs, vérins, voyants, tapis roulants, bras robotisés qui transforment l'énergie en travail mécanique ou signal.
* **Supervision / IHM :** Interface opérateur permettant le lancement de cycles, le suivi de production et le diagnostic d'anomalies.

### Boucle de contrôle illustrée
* Exemple d'embouteillage : capteur de présence → API décide le remplissage → actionneur remplit → capteur de niveau valide → transition vers l'étape suivante.
* Matrice mentale universelle : **Percevoir → Décider → Agir** (et vérifier).

---

## 2. Points forts et points faibles

### Points forts
* **Pédagogie immédiate :** L'analogie biologique et l'exemple concret de remplissage rendent la boucle d'automatisme limpide.
* **Cadre transférable :** Le triptyque *entrées/capteurs → logique/API → sorties/actionneurs* sert de base conceptuelle pour l'IoT, la robotique et même l'orchestration d'agents.

### Points faibles & limites
* **Vulgarisation très macro :** N'aborde ni les signaux analogiques/bus de terrain, ni la sécurité fonctionnelle (arrêt d'urgence, relais de sécurité, *fail-safe*), ni la gestion des modes dégradés/reprises.
* **Vocabulaire simplifié :** L'amalgame rapide entre « capteurs/actionneurs » et frontières PC/PO mérite d'être précisé en bureau d'études (notamment le rôle exact des pré-actionneurs et distributeurs).

---

## 3. Éléments à éviter (Anti-patterns)

* **Mélanger logique métier et puissance brute :** Absence d'isolation électrique/galvanique ou de conversion adaptée entre sorties API et charges.
* **Boucle ouverte aveugle :** Exécuter des étapes critiques sans capteur de confirmation (risque de débordement, collision ou pièce manquante).
* **IHM muette sur les défauts :** Ne pas exposer l'étape courante, les préconditions manquantes ou la cause d'arrêt à l'opérateur.
* **Ignorer l'état initial/hors-cycle :** Concevoir uniquement le scénario nominal sans gestion des reprises après coupure.

---

## 4. Roadmap d'application pratique (étape par étape)

### Étape 1 — Découpage fonctionnel (Jour 1–2)
- [ ] Lister la matière d'œuvre, les étapes du cycle et les critères de fin d'étape.
- [ ] Séparer explicitement le périmètre **PC** (API, E/S, IHM) du périmètre **PO** (alimentation, conversion, actionneurs).

### Étape 2 — Spécification E/S & sécurité (Jour 3–5)
- [ ] Associer chaque transition critique à un capteur (TOR ou analogique) et définir les états d'erreur.
- [ ] Cartographier les tensions/fluides requis par chaque actionneur via les convertisseurs/pré-actionneurs.

### Étape 3 — Logique de commande & supervision (Semaine 2)
- [ ] Modéliser le séquencement (ex. : Grafcet / machine à états) avec temporisations et sécurités.
- [ ] Concevoir l'IHM : commandes de base, synoptique, alarmes explicites et acquittements.

### Étape 4 — Validation & mise en service (Semaine 3+)
- [ ] Tester en simulation/forçage E/S, puis en marche pas à pas avant le cycle automatique.
- [ ] Documenter le mapping E/S, les schémas et la procédure de reprise d'incident.

---

## 5. Template de fiche système automatisé (Obsidian)

```markdown
### Système : [Nom de la machine / ligne]
- **Entrées (Capteurs) :**
- **Logique PC (API / cycle) :**
- **Conversion & puissance :**
- **Sorties (Actionneurs / mécanismes) :**
- **IHM & alarmes clés :**
- **Points de contrôle / sécurité :**