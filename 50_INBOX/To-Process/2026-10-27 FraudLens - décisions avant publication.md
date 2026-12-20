---
type: inbox
status: to-process
captured: "2026-10-27"
source: agent
created: "2026-10-27"
origin: ai
agent: claude-code
verified: false
---

# FraudLens — décisions humaines avant toute publication

Projet : [[20_PROJECTS/AI/FraudLens/HANDOFF|FraudLens]]. Rien ci-dessous n'a été fait sans ton accord.

## 1. Les données — ✅ réglé (2026-10-27)
Tu as autorisé le téléchargement depuis OpenML (id 1597) : `creditcard.arff`, 150 829 308 octets, converti en `04_code/data/raw/creditcard.csv` (script testé `scripts/openml_arff_to_csv.py`), vérifié avec `python -m fraudlens profile` (284 807 lignes, 492 fraudes, 1 081 doublons), puis `python -m fraudlens train` (29,9 min). Résultats : `04_code/README.md` §9. À savoir : la copie OpenML n'a pas été comparée à celle de Kaggle, et l'ARFF reste dans le dossier temporaire de la session (supprimable).

## 2. Le dépôt GitHub `exhorte/FraudLens` est public
Vérifié par l'API (lecture seule) : `app/sample.csv` (20 lignes réelles du jeu de données, licence non vérifiée), le pickle tiers `model/fraud_pipeline.joblib` (15 Mo) et l'ancien `data/DATASET.md` (lien Google Drive) y sont déjà. Options : garder (si la licence le permet) ; retirer les fichiers dans un nouveau commit ; rendre le dépôt privé en attendant ; purger l'historique (réécriture + force-push : accord explicite requis ; n'efface pas les copies déjà faites).

## 3. Licence du jeu de données
Illisible automatiquement sur Kaggle (JavaScript). À lire à la main (licence et demandes de citation) avant de publier quoi que ce soit de dérivé.

## 4. Détails
- LICENSE : le second copyright dit « ExhorteMboumba » (nom git) ; remplacer par ton nom complet si besoin.
- Les modifications de cette session ne sont **pas commitées**.
- La CI GitHub Actions n'a jamais tourné.
