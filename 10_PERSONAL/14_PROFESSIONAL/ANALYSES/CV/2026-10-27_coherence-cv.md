---
type: analyse
title: "CV — cohérence avec GitHub et portfolio"
surface: CV
date: 2026-10-27
supersedes: ""
project: "[[10_PERSONAL/14_PROFESSIONAL/PROJECT|PROFESSIONAL]]"
origin: ai
agent: claude-code
verified: false
---

# CV — cohérence avec GitHub et portfolio (2026-10-27)

## 1. Périmètre
CV publié par le portfolio : `portfolio/04_code/public/cv-exhorte-mboumba.pdf` (2 pages, lu en entier). Versions ciblées existantes dans `JOB/DOCUMENTATION/CV/` (non lues ici).

## 2. Constats
| Élément du CV | Comparé à | Statut |
|---|---|---|
| Titre « Full-Stack Developer » | Positionnement visé « Software Engineer · AI Engineer » (site, README profil) | **Incohérent** |
| Tontyn : « 56 REST endpoints », « Email + OTP (2FA) » | Audit du 10-25 : 56 non retrouvé (67 mappings dont dev) ; le code utilise téléphone + PIN + code à usage unique | **À corriger** (le site, lui, a déjà été corrigé) |
| « Horizon — FinTech Platform » | Dépôt `finway` / `banckway` (Plaid/Dwolla en **sandbox**) | Nom différent, mention sandbox absente |
| « Full-Stack E-Commerce : Payload CMS · MongoDB · Stripe · Docker » | Dépôt `Fryle` : Next.js, **Prisma/PostgreSQL**, Stripe | **Stack différente** — autre projet, ou CV erroné ? À clarifier |
| « Distributed Banking System — Spring Cloud, Kafka, Redis » | Aucun dépôt public correspondant dans la liste | **Preuve introuvable** (privé ? non publié ?) |
| AI Software Architect « 179 tests », première équipe seulement | README/audit : seule la 1re équipe existe | Cohérent (formulation honnête) |
| Absents du CV | HRagentAssistant, Vozel, ChurnLens, FraudLens | **Meilleures preuves récentes absentes** |
| Compétences : Kubernetes, « Leadership and mentoring » | Aucune preuve rencontrée | **À étayer ou retirer** |
| Expérience : Incogia group (02-04/2026), « 50+ utilisateurs actifs » | Non vérifiable ici | À étayer (lien Play Store, attestation) |
| Date du fichier | 17 août 2026 (audit du 10-25) | **Périmé** |

## 3. Enjeu
Le portfolio met « Download CV » en action principale. Un CV avec l'ancien titre et des chiffres contredits par la page projet affaiblit la crédibilité (priorité n°1 : corriger les incohérences).

## 4. Actions
1. Décider du CV de référence (anglais, « Software Engineer · AI Engineer »).
2. Aligner Tontyn (chiffres/auth), nommer Finway/Horizon de façon cohérente, mentionner sandbox.
3. Clarifier Payload/MongoDB vs Fryle ; justifier ou retirer « Distributed Banking System ».
4. Ajouter HRagentAssistant et Vozel (et un projet ML si l'axe est retenu).
5. Retirer ou étayer Kubernetes, leadership/mentoring, 50+ utilisateurs.
6. Remplacer le PDF dans `public/` avant le déploiement du portfolio.

## 5. Non vérifié
Contenu des CV ciblés (Fintech, Data-IA, Startups…) · LinkedIn.
