---
name: security-compliance-review
description: "Revue de sécurité et de conformité en lecture seule : secrets, accès, isolation entre clients, fichiers importés, données personnelles, journal d'audit, dépendances, opérations réglementées. À utiliser pour une modification sensible, une conception à risque ou avant une version."
---

# security-compliance-review

> Chemins `shared/…` et `.project/RESEARCH/` relatifs à la racine du workspace ; depuis un produit, les préfixer par `../`.

**Objectif** : détecter failles et non-conformités avant qu'elles n'atteignent les données des clients ou n'altèrent une preuve.

## Quand l'utiliser
- Modification sensible (`SECURITY_BASELINE.md` §7).
- Cadrage d'une fonctionnalité réglementée ou à risque.
- Avant chaque version.

## Étapes
1. Lister les fichiers et fonctionnalités du périmètre.
2. Rechercher secrets et données sensibles (motifs, fichiers de configuration).
3. Vérifier authentification, autorisations par rôle et par entité, séparation des tâches, accès croisé entre clients.
4. Vérifier validation des entrées et des fichiers importés (taille, type, contenu malveillant).
5. Vérifier journal d'audit et immuabilité.
6. Vérifier les points propres au produit (ci-dessous).
7. Lancer les analyses de dépendances disponibles et joindre la sortie.
8. Lister les exigences de conformité, avec texte cité ou « à vérifier », et les questions pour un juriste.
9. Classer les constats et recommander.

## Points propres au produit

- **Exponance** : aucune fonction n'exécute de paiement sans analyse réglementaire validée (`regulated-payments`).
- **Audexa** : isolation cabinet / client / mission, empreintes des sources, verrouillage des dossiers (`evidence-integrity`).

## Sources
- `shared/standards/SECURITY_BASELINE.md`
- `shared/resources/OFFICIAL_SOURCES.md`
- `.claude/rules/` du produit

## Livrables
- Rapport classé (bloquant, important, mineur)

## Critères de validation
- Chaque constat localisé et reproductible.
- Ce qui n'a pas pu être vérifié est listé.
- Aucun avis juridique présenté comme définitif.
