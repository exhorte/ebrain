# ADR-0003 — Stack technique : hypothèses à valider par produit

- Statut : proposed
- Date : 2026-12-06, révisé le 2026-12-13
- Décideur : Exhorte
- Portée : écosystème

## Contexte

La mission demande d'étudier React, Next.js, TypeScript, FastAPI, PostgreSQL, DuckDB, Redis, Celery ou Dramatiq, un stockage S3-compatible, Docling, PaddleOCR, OCRmyPDF, scikit-learn, PyOD, OpenTelemetry et Docker, sans arrêter de choix sans étude.

## Décision proposée

1. `.project/RESEARCH/TECH_STACK_STUDY.md` sert de base de comparaison commune. Elle ne retient aucune technologie.
2. Candidats principaux à ce stade, à confirmer par ADR : Python, PostgreSQL, OpenTelemetry.
3. À départager par spike dans chaque produit : cadre web, frontend, file de tâches, moteur analytique, stockage objet, chaîne OCR.
4. Chaque produit fixe sa stack par **son propre ADR** en P3 ; les deux stacks peuvent différer.
5. Le recours à un LLM, l'exécution de paiements et l'ordre de réalisation des deux produits ne sont pas tranchés ici : décisions d'Exhorte, après étude.

## Conséquences

- Aucun code de production avant l'ADR de stack du produit.
