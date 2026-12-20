---
type: research
title: Étude comparative préliminaire de la stack technique
origin: ai
agent: claude-code
verified: false
created: 2026-12-06
updated: 2026-12-06
---

# Étude comparative préliminaire de la stack

Statut : **préliminaire**. Comparaison d'options, **aucune décision et aucune technologie retenue** (voir ADR-0003). Chaque produit tranche par son propre ADR, après spike. L'ordre des lignes et le gras ne valent pas préférence.

## Avertissement sur les sources

- Les licences ci-dessous sont l'état connu de l'auteur ; deux points ont été vérifiés par recherche le 2026-12-06 (Redis, MinIO, sources en bas de page). **Toute licence doit être revérifiée dans le fichier LICENSE du projet avant adoption** (skill `repository-analysis`).
- La maturité et la maintenance sont des appréciations qualitatives ; à confirmer par l'activité réelle des dépôts (dernière version, fréquence des versions, nombre de mainteneurs) au moment du choix.
- Les coûts indiqués sont des coûts de licence et d'exploitation qualitatifs ; aucune donnée de prix n'a été collectée.

## Critères spécifiques à nos produits

1. **Exactitude financière** : décimaux exacts, transactions ACID, contraintes d'intégrité.
2. **Petite équipe** : peu de technologies, productivité, outillage d'administration intégré.
3. **Traitement documentaire et analytique en Python** (Audexa surtout) : l'écosystème data/ML est en Python.
4. **Hébergement portable** (pays d'hébergement à étudier) : pas de service propriétaire sans alternative.
5. **Licences compatibles avec un SaaS commercial** : prudence sur AGPL (obligations en cas de modification et de mise à disposition par réseau) et sur les licences non open source.
6. **Connexions de qualité variable** côté utilisateurs : pages légères, tolérance à la latence.

## 1. Langage back-end

| Option | Avantages | Inconvénients | Licence |
|---|---|---|---|
| **Python** | Écosystème data, OCR, ML, comptabilité (Beancount) ; un seul langage back-end et data | Performance brute moindre (compensée par PostgreSQL/DuckDB) | PSF |
| TypeScript (Node.js) | Un seul langage avec le frontend | Écosystème data/ML/OCR plus pauvre | Apache-2.0 (TS) |
| Java/Kotlin | Robustesse, écosystème entreprise | Productivité moindre pour une petite équipe ; ML moins naturel | Divers |

**Appréciation : Python** est le candidat le mieux placé à ce stade ; à confirmer par ADR.

## 2. Cadre web back-end

| Option | Avantages | Inconvénients | Maturité / licence |
|---|---|---|---|
| **Django** | ORM et migrations intégrés, admin, authentification, permissions, i18n ; très adapté aux applications de gestion riches en formulaires | Asynchrone partiel ; plus « opinionné » | Très mature ; BSD-3 |
| **FastAPI** | API typées (Pydantic), OpenAPI automatique, asynchrone natif, rapide | Pas d'ORM, d'admin ni d'authentification intégrés : à assembler (SQLAlchemy, Alembic…) ; plus de décisions à prendre | Mature ; MIT |
| Flask | Simple | Tout est à assembler | Très mature ; BSD-3 |

**Appréciation** : non tranché. Django apporte davantage d'éléments intégrés, FastAPI davantage de liberté d'assemblage ; à départager par spike dans chaque produit.

## 3. Frontend

| Option | Avantages | Inconvénients | Licence |
|---|---|---|---|
| **Rendu serveur + HTMX** (templates Django) | Une seule base de code, pages légères, peu de JavaScript, idéal pour formulaires et tableaux | Interfaces très interactives (tableaux de bord riches, éditeurs) plus difficiles | BSD (htmx, à vérifier) |
| **React + Next.js + TypeScript** | Écosystème de composants, interfaces riches, typage | Deuxième base de code et deuxième langage ; API à concevoir et maintenir ; Next.js pousse vers l'hébergement Node | MIT (React, Next.js), Apache-2.0 (TS) |
| React + Vite (SPA) sans Next.js | Plus simple que Next.js, servi en statique | Même coût de double base de code | MIT |

**Appréciation** : non tranché. Le choix dépend des besoins d'interactivité issus de la spécification (P2) et d'un spike mesuré.

## 4. Base de données transactionnelle

| Option | Avantages | Inconvénients | Licence |
|---|---|---|---|
| **PostgreSQL** | ACID, `NUMERIC` exact, contraintes, JSONB, sécurité au niveau des lignes (multi-locataire), extensions | Administration à prévoir | PostgreSQL License (permissive) |
| MySQL/MariaDB | Répandu | Moins riche (contraintes, types) ; MySQL sous GPL/commercial | GPL |
| SQLite | Zéro administration | Pas pour un SaaS multi-utilisateurs | Domaine public |

**Appréciation : PostgreSQL** est le candidat le mieux placé à ce stade ; à confirmer par ADR.

## 5. Moteur analytique

| Option | Avantages | Inconvénients | Licence |
|---|---|---|---|
| **DuckDB** | Analytique en processus, lit CSV/Parquet/Excel, SQL rapide sur des grands livres de millions de lignes, reproductible | Pas un serveur multi-utilisateurs ; écriture concurrente limitée | MIT |
| Polars | DataFrames rapides en Python | API DataFrame plutôt que SQL | MIT |
| ClickHouse | Analytique à grande échelle | Serveur à exploiter ; surdimensionné au départ | Apache-2.0 |
| PostgreSQL seul | Une seule technologie | Moins performant pour les analyses lourdes | — |

**Appréciation** : non tranché. DuckDB est un candidat pour les analyses lourdes d'Audexa ; comparer à PostgreSQL seul et à Polars sur un volume représentatif.

## 6. Cache et file de tâches

| Option | Avantages | Inconvénients | Licence |
|---|---|---|---|
| **Procrastinate** | File de tâches **sur PostgreSQL** : aucune infrastructure en plus, transactions partagées avec les données | Moins répandu ; débit inférieur à un courtier dédié | MIT |
| Celery + courtier | Très répandu, riche (planification, workflows) | Complexe ; nécessite Redis/Valkey ou RabbitMQ | BSD-3 |
| Dramatiq + courtier | Plus simple et fiable que Celery | Nécessite un courtier ; licence LGPL | LGPL-3.0 |
| Redis | Cache et courtier de référence | Depuis la version 7.4, plus sous BSD ; Redis 8 propose RSALv2, SSPLv1 ou **AGPLv3** (vérifié) | Tri-licence |
| Valkey | Fork de Redis sous Linux Foundation | Quelques fonctions de Redis 8 absentes | BSD-3 (vérifié) |

**Appréciation** : non tranché. Une file sur PostgreSQL évite une infrastructure de plus ; un courtier dédié supporte plus de débit. Si un courtier est retenu, la licence de Valkey est plus permissive que celle de Redis.

## 7. Stockage documentaire S3-compatible

| Option | Avantages | Inconvénients | Licence |
|---|---|---|---|
| Service S3 d'un hébergeur local ou régional | Pas d'exploitation | Disponibilité dans le pays d'hébergement à vérifier | — |
| MinIO (édition communautaire) | Était la référence auto-hébergée | **Édition communautaire en maintenance puis archivée** ; plus de binaires publiés (vérifié) | AGPL-3.0 |
| Garage | Léger, géo-distribué, auto-hébergeable | Fonctionnalités S3 partielles | AGPL-3.0 (à vérifier) |
| SeaweedFS | Mature, performant | Sources divergentes sur la licence | à vérifier |
| Système de fichiers + empreintes | Simple au départ | Pas de réplication native | — |

**Appréciation (à confirmer par ADR)** : coder contre l'API S3 (bibliothèque boto3) pour rester portable ; choisir le fournisseur avec l'hébergement. Édition communautaire de MinIO déconseillée. Pour le développement local, un stockage S3 léger ou le système de fichiers. Confiance moyenne.

## 8. Traitement documentaire

| Outil | Rôle | Avantages | Inconvénients | Licence |
|---|---|---|---|---|
| **OCRmyPDF** | Ajoute une couche texte aux PDF scannés (Tesseract) | Robuste, conserve le PDF | Qualité dépendante de Tesseract | MPL-2.0 |
| **Docling** | Conversion de documents (PDF, DOCX…) en structure (tableaux, mise en page) | Très bonne extraction de tableaux | Projet récent ; modèles lourds | MIT |
| **PaddleOCR** | OCR par apprentissage profond | Bonne qualité, multilingue | Dépendance PaddlePaddle, lourde | Apache-2.0 |
| Tesseract | OCR classique | Léger, répandu | Qualité moindre sur documents dégradés | Apache-2.0 |
| invoice2data | Extraction de factures par gabarits | Simple, déterministe | Un gabarit par fournisseur | MIT (à vérifier) |

**Appréciation (à confirmer par ADR)** : chaîne en étapes remplaçables (OCRmyPDF → Docling → extraction de champs → validation humaine), avec PaddleOCR évalué en spike sur un jeu de factures sénégalaises réelles anonymisées. Concerne surtout Audexa ; Exponance pour la saisie des justificatifs de dépenses.

## 9. Apprentissage automatique

| Outil | Avantages | Inconvénients | Licence |
|---|---|---|---|
| **scikit-learn** | Référence, stable, explicable (modèles simples) | Pas d'apprentissage profond | BSD-3 |
| **PyOD** | Large choix de détecteurs d'anomalies | Qualité variable selon les algorithmes | BSD-2 |
| Règles déterministes | Explicables, auditables | À écrire à la main | — |

**Appréciation (à confirmer par ADR)** : règles déterministes d'abord (tests d'audit, contrôles), puis scikit-learn et PyOD pour les signaux statistiques, toujours avec explication. Pas de modèle « boîte noire » pour une conclusion sensible.

## 10. Observabilité

| Option | Avantages | Inconvénients | Licence |
|---|---|---|---|
| **OpenTelemetry** (instrumentation) | Standard ouvert, indépendant du fournisseur | Collecteur à exploiter | Apache-2.0 |
| Prometheus + Grafana | Référence auto-hébergée | Grafana sous AGPL | Apache-2.0 / AGPL-3.0 |
| Sentry (erreurs) | Très utile pour les erreurs | Auto-hébergement lourd ; licence non OSI | FSL (à vérifier) |

**Appréciation (à confirmer par ADR)** : instrumenter avec OpenTelemetry dès les fondations ; choisir les outils de visualisation avec l'hébergement.

## 11. Conteneurisation

| Option | Avantages | Inconvénients | Licence |
|---|---|---|---|
| **Docker Engine + Compose** | Standard, portable | — | Apache-2.0 (Moby) |
| Docker Desktop | Pratique sous Windows | Abonnement payant au-delà d'un seuil de taille d'entreprise (à vérifier) | Commercial |
| Podman | Sans démon, compatible | Outillage Windows moins fluide | Apache-2.0 |
| Kubernetes | Orchestration | Surdimensionné au départ | Apache-2.0 |

**Appréciation (à confirmer par ADR)** : des conteneurs au format OCI, avec un outil à choisir (Docker ou Podman) ; un orchestrateur seulement sur besoin mesuré.

## Synthèse

| Couche | Candidats à départager | État |
|---|---|---|
| Back-end | Python ; Django, FastAPI | Cadre web non tranché |
| Frontend | Rendu serveur (HTMX), React + Next.js, React + Vite | Non tranché |
| Base | PostgreSQL | Candidat principal, ADR à faire |
| Analytique | DuckDB, Polars, PostgreSQL seul | Non tranché |
| Tâches | Procrastinate, Celery, Dramatiq | Non tranché |
| Stockage | API S3 ; fournisseur selon hébergement | Non tranché ; édition communautaire de MinIO déconseillée |
| Documents | OCRmyPDF, Docling, PaddleOCR, Tesseract, invoice2data | Spike nécessaire |
| ML | Règles déterministes, scikit-learn, PyOD | Non tranché |
| Observabilité | OpenTelemetry | Candidat principal, ADR à faire |
| Conteneurs | Docker, Podman | Non tranché |

## Spikes à mener (P3)

1. Cadre web et frontend : le même écran de saisie de facture et le même tableau filtrable avec au moins deux options (temps de développement, poids des pages).
2. File de tâches (au moins deux options) : import d'un grand livre de 1 million de lignes en tâche de fond.
3. Moteur analytique (au moins deux options) : 10 tests d'audit sur un grand livre synthétique de 1 million de lignes.
4. Chaîne OCR : 50 factures anonymisées, taux d'extraction correcte par champ.

## Sources vérifiées le 2026-12-06

- Licences Redis : https://redis.io/community/licenses/ ; https://www.infoq.com/news/2025/05/redis-agpl-license
- Valkey : https://redis.io/blog/what-is-valkey/
- MinIO communautaire : https://tuxcare.com/blog/minio-els/ ; https://www.infoq.com/news/2025/12/minio-s3-api-alternatives ; https://linuxiac.com/minio-ends-active-development/
