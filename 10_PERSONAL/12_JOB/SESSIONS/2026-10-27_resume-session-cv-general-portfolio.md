---
type: doc
title: "Résumé de session — CV général à jour pour le portfolio (27 oct. 2026)"
kind: résumé de session
project: "[[20_PROJECTS/PERSONAL/Recherche-Emploi/PROJECT|Recherche-Emploi]]"
session_date: 2026-10-27
created: 2026-10-27
updated: 2026-10-27
origin: ai
agent: claude-cowork
verified: false
---

# Résumé de session — CV général à jour pour le portfolio (27 oct. 2026)

> Suite du résumé du même jour ([[2026-10-27_resume-session-recherche-emploi]]), écrite une fois le dossier devenu la base de travail. Pour reprendre : [[HANDOFF]], puis [[TASKS]].

## 1. En bref

Exhorte a demandé « un CV général à jour que je pourrais rattacher à mon portfolio en ligne ». Il est prêt : une page A4 au modèle général du 20 oct. ([[modele-cv-style]]), en deux versions, **français** et **anglais**, chacune en Word et en PDF, dans `DOCUMENTATION/CV/Dev/General/`. Le portfolio exhorte.dev étant en anglais, c'est la version anglaise qui est faite pour remplacer son CV public (`cv-exhorte-mboumba.pdf`) ; la version française sert aux recruteurs de Dakar.

Rien n'a été envoyé ni publié. Le remplacement du fichier sur le site revient à Exhorte (le portfolio reste en lecture seule pour l'assistant), et c'est le point qui compte : tant que l'ancien PDF reste en ligne, il affiche ce que les CV du projet ont retiré (P1 de [[github-etat-2026-10-26]]). Une seule information manque pour compléter le CV : la Licence 4.

## 2. Demandes d'Exhorte et résultats

| Date | Demande | Résultat | Documents |
|---|---|---|---|
| 27 oct. | « Maintenant, peux-tu construire un CV général à jour que je pourrais rattacher à mon portfolio en ligne » | CV général FR et EN (Word et PDF), une page ; note de référence (texte, choix, sources, corrections de la vitrine) ; note de régénération (code, procédure, pièges, essai) | [[cv-general-portfolio]], [[modele-cv-contenu-general]] |

Déroulement : relecture du modèle général, du CV maître, de l'état GitHub du 26 oct. et de la stratégie ; contenu écrit fait par fait à partir des CV déjà vérifiés ([[cv-maitre-fr]], [[cv-par-cible]]), avec relecture du portfolio, du CV public et des dépôts cités (TontyneApp, HRagentAssistant, medicalAgent publics ; démos de Tontyn et du RAG médical en ligne) ; génération avec le générateur ([[modele-cv-generateur]]) ; contrôle de mise en page (une page, 38 lignes de corps, réserve de 20,4 pt), validation du Word, dix liens actifs par PDF, polices intégrées, texte sélectionnable, aucun terme exclu ; copie dans le dossier avec empreintes SHA-256 identiques ; reconstruction des fichiers à partir des seules notes pour vérifier que la procédure suffit.

## 3. Décisions prises

D21 à D25 de [[2026-10-27_journal-des-decisions]] :

- D21 : deux versions (français, anglais), Word et PDF ; la version anglaise remplace le CV public du portfolio.
- D22 : Licence 4 non mentionnée tant que programme, établissement et dates sont inconnus ; dernière phrase du Profil « premier poste ou stage encadré, à Dakar » ; aucune disponibilité.
- D23 : coordonnées du modèle (Dakar, téléphone, e-mail, GitHub, LinkedIn, site) ; variante sans téléphone sur demande.
- D24 : projets retenus Tontyn, assistants RAG RH et médical (une ligne de pile par projet), système bancaire distribué ; Trading OS et FinFlow non repris.
- D25 : PDF produit à partir de la variante de contrôle aux interlignes exacts de Word ; Word livré en interligne 1,15 ; réserve d'au moins 7 pt.

## 4. Points ouverts

Réponses attendues d'Exhorte :

- Licence 4 : programme, établissement, dates (ajoute une ligne à la Formation ; procédure dans [[modele-cv-contenu-general]], §8.1). La question reste en attente depuis le 26 oct.
- Numéro de téléphone sur un PDF public : le CV public actuel l'affiche déjà, donc il est gardé ; une variante sans téléphone se génère sur demande.
- Fournisseur IA de Tontyn : Gemini (CV du projet) ou DeepSeek (ancien CV public) ; la ligne de compétences cite les deux.
- Trading OS : repasser le dépôt en public pour l'ajouter au CV, ou le laisser hors du CV général.
- Niveau d'anglais « intermédiaire » : à confirmer.

Les autres points ouverts du résumé précédent (§7) restent valables.

## 5. Prochaines actions, dans l'ordre

1. Exhorte : copier `CV_Exhorte_BABOKA_MBOUMBA_General_EN.pdf` sous le nom `cv-exhorte-mboumba.pdf` dans `public/` du dépôt portfolio, puis ouvrir https://exhorte.dev/cv-exhorte-mboumba.pdf pour vérifier.
2. Exhorte : corriger le texte du portfolio (formation « BSc 2023 – 2026 en cours », compétences « Multi-Agent Orchestration » et « LangChain / LangGraph », cartes AI Software Architect, Trading OS et Finway, X et Instagram à vérifier) et y ajouter ce que le CV met en avant et que le site ne mentionne pas (ExponentValue et Vozel, assistants RAG, système bancaire en microservices) : détail dans [[cv-general-portfolio]], « À corriger par Exhorte ».
3. Répondre sur la Licence 4 et dire ce qui a été envoyé ou appelé depuis le 21 oct. ; la ligne Licence 4 est ajoutée au CV général dans la foulée.
4. Régénérer au modèle général les CV de la première vague (Wizall corrigé, InTouch, Jàppandal, Baamtu, CTIC) : le CV général sert de base ([[modele-cv-contenu-general]], §8.5).
5. Suite du plan de la semaine : [[cibles-semaine-2026-10-26]] et [[suivi-candidatures]].

## 6. Fichiers créés ou modifiés

Créés :

- `DOCUMENTATION/CV/Dev/General/CV_Exhorte_BABOKA_MBOUMBA_General_FR.docx` et `.pdf`
- `DOCUMENTATION/CV/Dev/General/CV_Exhorte_BABOKA_MBOUMBA_General_EN.docx` et `.pdf`
- [[cv-general-portfolio]] dans `DOCUMENTATION/CV/Sources/`
- [[modele-cv-contenu-general]] dans `DOCUMENTATION/CV/Modele/`
- ce résumé

Mis à jour : [[HANDOFF]], [[TASKS]], [[README]], [[SESSIONS/_INDEX]], [[2026-10-27_journal-des-decisions]], [[suivi-candidatures]]. Les anciens CV (CV maître du 29 sept., CV de Canva, CV par cible et par entreprise) n'ont pas été touchés.

## 7. Limites rencontrées

- Le rendu a été contrôlé avec LibreOffice et une variante aux hauteurs de ligne de Word, pas dans Word lui-même : un léger écart de mise en page reste possible à l'ouverture (réserve de 20,4 pt en bas de page pour l'absorber).
- Les PDF sont mis en page avec la police Carlito, équivalent métrique de Calibri, intégrée au fichier.
- Les chiffres du CV (56 endpoints REST de Tontyn, 50+ utilisateurs actifs d'Incogia, mémoire à 16/20) viennent du CV maître et des documents du Drive ; ils n'ont pas été recalculés. Aucun chiffre du README de HRagentAssistant n'est repris (non vérifiés par Exhorte).
- Le portfolio, le CV public et GitHub ont été lus en lecture seule le 27 oct. ; les dépôts privés ne sont pas visibles.
