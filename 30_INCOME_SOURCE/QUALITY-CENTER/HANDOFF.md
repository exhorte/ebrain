---
type: handoff
title: HANDOFF — Quality Center
business: "[[30_INCOME_SOURCE/QUALITY-CENTER/BUSINESS|Quality Center]]"
updated: 2026-12-09
last_agent: claude-code
origin: ai
agent: claude-code
verified: false
---

# 🔁 HANDOFF — Quality Center

## État au 2026-12-06
- Emploi de télévendeur (Bouygues Telecom, clients France) commencé le **2026-11-30** ; formation jusqu'au **vendredi 2026-12-11**.
- Dossier créé : hub [[30_INCOME_SOURCE/QUALITY-CENTER/BUSINESS|BUSINESS]], contexte, espace formation, « cerveau » métier ([[MOC-Televente-Bouygues]]), scripts, suivi, revenus, carrière.
- Recherche faite : réforme du démarchage (consentement préalable depuis le 11/08/2026, fin de Bloctel), plages horaires, L. 221-16, rétractation, offres Bouygues observées début décembre, contexte Quality Center.
- Tout le contenu IA est `verified: false`.

## Mise à jour 2026-12-06 (2) — 1er document de formation
- Argumentaire officiel **VSB / LEADS / PP** (10 p.) copié dans `01_FORMATION/DOCUMENTS/SCRIPTS/` et analysé dans [[Argumentaire-VSB-LEADS-PP]].
- Répercuté dans [[Offres-Bouygues-Telecom]] (grille interne), [[Script-Appel-Type]] (CNIL, incontournables), [[Objections-et-Reponses]] (4 réponses officielles), [[Formation-Initiale]] (questions à poser : sigles, engagement du 130 Go, prix du 250 Go après 12 mois, remises PNM, consentement des appels PP).

## Mise à jour 2026-12-09 — 2e document : brochure des offres S47-2026
- 9 photos de la brochure « L'actu Co » (box FTTH / xG Box, forfaits mobiles) rangées dans `01_FORMATION/DOCUMENTS/OFFRES/Brochure-Box-Mobile-S47-2026/photos/`, transcrites et analysées dans [[Brochure-Offres-Box-Mobile-S47-2026]].
- **PDF reconstruit** (9 p., A4 paysage) dans le même dossier, avec sa source HTML modifiable ; illustrations dessinées (pas de photos ni de logos Bouygues).
- C'est la **grille la plus récente** : reportée dans [[Offres-Bouygues-Telecom]] ; l'argumentaire est complété (250 Go après 12 mois = 34,99 €, 130 Go = Confort non subventionné, FAM/FSM).
- Session : [[2026-12-09 Claude Code - Brochure offres S47 et reconstruction PDF]].

## Prochaines actions (Exhorte)
1. Reconstituer les journaux des jours 30/11 → 04/12 (`01_FORMATION/JOURNAL/`, modèle fourni).
2. Déposer les supports de formation dans `01_FORMATION/DOCUMENTS/`.
3. Obtenir les réponses de [[Poste-et-Contrat]] (contrat, salaire, primes, horaires en heure de Dakar ou de Paris, fériés sénégalais).
4. Remplacer les réponses génériques de [[Objections-et-Reponses]] et du [[Script-Appel-Type]] par les versions officielles.
5. Le 11/12 : bilan dans [[Formation-Initiale]] + [[Auto-Evaluation]].
6. Faire confirmer en formation les sigles et questions de la brochure (paliers BiG, BTL, High Tech, Lena) ; corriger les mots marqués *(?)* dans la transcription.

## Pour un agent qui reprend
- Ne jamais écrire de données client ni de numéros personnels.
- Le dossier `90_TEMPLATES/` est introuvable sur le disque (supprimé ? voir `git status`) : les notes ont été écrites d'après `00_SYSTEM/PROPERTY-SCHEMA.md`.
- `NOW.md` ne mentionne pas encore cette activité : proposition déposée dans `70_INBOX/`.
- Les supports de formation (PDF, photos, reconstruction) sont **confidentiels** et se trouvent dans le dépôt git du vault : ne pas pousser ce dossier vers un dépôt distant sans l'accord d'Exhorte.
- Pour modifier la brochure reconstruite : éditer le HTML, puis réimprimer en PDF (Edge headless `--print-to-pdf`, ou Imprimer → PDF, paysage, sans marges, arrière-plans activés). Ouvrir le HTML avec `#shot3` n'affiche que la page 3 (utile pour les captures).
