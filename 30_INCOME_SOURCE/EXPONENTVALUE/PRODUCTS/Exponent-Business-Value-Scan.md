---
type: doc
title: Exponent Business Value Scan
status: idea
business: "[[30_INCOME_SOURCE/EXPONENTVALUE/BUSINESS|ExponentValue]]"
domain: business
source: "[[30_INCOME_SOURCE/EXPONENTVALUE/RESEARCH/vision|Discussion de repositionnement (vision.md), §5.3 l. 2521-2649 et temps 2 l. 1523-1575]]"
origin: ai
agent: claude-code
verified: false
created: 2026-10-25
updated: 2026-10-25
review: 2026-12-06
tags:
  - topic/business
---

# 🔎 Exponent Business Value Scan

> **Maturité** : Idée. Actif existant potentiellement réutilisable : le calculateur `exponentvalue-roi` (Next.js, Supabase, export PDF, VAN / payback / score de faisabilité d'après [[ANALYSE-2026-10-25]]) — **non réexaminé** dans cette session.
> **Rôle** : relier la stratégie commerciale et la stratégie technique (vision.md, l. 2523).

## 1. Problème

Beaucoup d'entreprises savent qu'elles perdent du temps ou de l'argent, mais ignorent **où**, **quel processus traiter d'abord**, **combien une amélioration pourrait rapporter** et **quelle solution est adaptée** (l. 2529-2535).

## 2. Produit

Un diagnostic guidé qui analyse les processus, estime les coûts opérationnels liés aux difficultés et identifie les meilleures opportunités. **Un véritable outil, pas un formulaire de contact** (l. 2543).

## 3. Rôles stratégiques (l. 2636-2643)

Outil d'acquisition · qualification des prospects · première démonstration · source d'information sur les problèmes récurrents · aide au choix des produits à développer · mécanisme de mesure avant/après.

## 4. Parcours en six étapes

| # | Étape | Contenu |
|---|---|---|
| 1 | Comprendre l'entreprise | Secteur, taille, collaborateurs concernés, outils, processus à améliorer, tâches répétitives, difficultés financières/commerciales/opérationnelles. **Pas de données confidentielles à ce stade.** |
| 2 | Mesurer le problème | Pour une tâche : combien de personnes, combien de fois par semaine, combien de minutes, quel coût horaire, quel taux de correction, quelles conséquences d'un retard |
| 3 | Calculer le coût opérationnel | Voir §5 |
| 4 | Identifier les opportunités | Évaluation selon cinq critères (§6) et classement |
| 5 | Générer un rapport | Voir §7 |
| 6 | Transformer en projet | Recevoir le rapport · échanger avec ExponentValue · analyse approfondie · tester un prototype · déployer la solution recommandée |

## 5. Calcul du coût

> **Coût annuel estimé = nombre d'opérations annuelles × temps moyen par opération (en heures) × coût horaire**

Exemple de la discussion (l. 2582-2589) : 1 000 opérations/mois × 10 minutes = 10 000 minutes ≈ 166,7 heures/mois ; à 3 000 FCFA/heure ≈ **500 000 FCFA/mois** ≈ **6 millions FCFA/an**. Le coût horaire est un chiffre **illustratif** de la discussion, pas une donnée de marché.

**Ce montant est le coût théorique du travail, pas une économie garantie** (l. 2591). Le rapport doit séparer :
1. le **coût actuel** ;
2. la **part potentiellement évitable** (hypothèse explicite, en %) ;
3. les **coûts de mise en œuvre** ;
4. le **gain net** et le délai de retour qui en découlent.

## 6. Critères de priorisation des opportunités

| Critère | Question |
|---|---|
| Impact économique | Quelle est l'importance du coût ou du manque à gagner ? |
| Fréquence | À quelle fréquence le problème survient-il ? |
| Faisabilité | Peut-on le résoudre avec les données et outils disponibles ? |
| Délai | En combien de temps obtient-on une première amélioration ? |
| Risque | Quelles conséquences en cas d'erreur d'automatisation ? |

## 7. Contenu du rapport (l. 2611-2622)

1. Problème identifié · 2. Coût estimé · 3. Causes possibles · 4. Système recommandé · 5. Intégrations nécessaires · 6. Périmètre d'un premier MVP · 7. Gains potentiels et hypothèses · 8. Risques et limites · 9. Indicateurs à mesurer · 10. Proposition de plan d'action.

Exemple de restitution (temps 2, l. 1546-1569), à adapter :

```text
VOTRE OPPORTUNITÉ DE VALEUR
Friction mensuelle estimée : X heures
Coût potentiel : X FCFA (hypothèses : …)
Première opportunité : Traitement des factures
Amélioration potentielle : XX % (hypothèse)
Système recommandé : Exponent Docs + Exponent Reconcile
Priorité : HAUTE
Mise en œuvre estimée : X semaines
```

## 8. Évolution : « Dites-nous ce qui vous fait mal »

Version ultérieure (temps 2, l. 1653-1698) : le visiteur écrit son problème en langage naturel ; le système détecte le problème, recommande un système, liste ce qu'il peut faire et l'impact potentiel, puis propose « Construire ce système ». À ne développer qu'après la version à formulaire.

## 9. Garde-fous

- Estimations **explicables**, hypothèses et informations manquantes affichées (l. 2647).
- Pas de prétention à comprendre toute la complexité d'une entreprise avec un questionnaire (l. 2645).
- Le score n'est pas arbitraire : chaque recommandation cite les réponses qui la justifient (critère de la phase 2).
- Consentement et minimisation des données : ne demander que ce qui sert à l'estimation.

## 10. Versions commerciales

Version automatisée gratuite avec rapport synthétique ; analyse approfondie payante (l. 3139-3141). Première offre du parcours : [[Parcours-Offres]].

## 11. MVP proposé

Quelques catégories de problèmes (et non tous les processus) — par exemple celles qui correspondent au produit candidat (l. 4035). Une page, un formulaire, un calcul, un rapport PDF, une demande de rendez-vous, une mesure du taux d'achèvement.

## 12. Indicateurs

Diagnostics terminés · prospects qualifiés · taux de conversion du diagnostic en projet · taux d'achèvement du formulaire (voir [[Mesure-de-la-Valeur]]).

## 13. Dépendances et risques

Dépendances : page web ([[Site-Web-V2]]), stockage des réponses, consentement, éventuel réemploi de `exponentvalue-roi`. Risque principal : donner une **fausse impression de précision** — d'où les hypothèses explicites et la distinction coût théorique / part évitable.
