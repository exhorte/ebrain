# AUDEXA by ExponentValue

**AI Financial Audit Platform** : analyser des données comptables et financières, identifier des anomalies, collecter des preuves, produire des dossiers de travail et des rapports structurés — avec traçabilité, explicabilité et validation humaine.

> Statut : environnement de développement prêt ; **aucun développement fonctionnel**. Voir `.project/STATE.md`.

## Domaines fonctionnels

1. Audit Workspace · 2. Document Intelligence · 3. Financial Data Import & Normalization · 4. General Ledger Analysis · 5. Bank Reconciliation Intelligence · 6. Fraud & Anomaly Detection · 7. AP / AR Audit · 8. Internal Control Audit · 9. Audit Risk Assessment · 10. Audit Evidence & Working Papers · 11. AI Audit Copilot & Reporting

Détail : `.project/PRODUCT_SPECIFICATION.md`.

## Lancer une session Claude Code

Depuis la racine du workspace :

```powershell
.\scripts\start-session.ps1 -Target audexa -Launch
```

Ou, dans l'application Claude Desktop, ouvrir une session Code sur ce dossier (`audexa`).

## Documents

| Besoin | Document |
|---|---|
| Où en est-on ? | `.project/STATE.md` |
| Que faire ? | `.project/planning/TASKS.md` |
| Quel produit ? | `.project/PROJECT.md`, `.project/PRODUCT_SPECIFICATION.md` |
| Quel contexte ? | `.project/CONTEXT.md` |
| Quelle architecture ? | `.project/architecture/SYSTEM.md` |
| Qui fait quoi (agents) ? | `docs/agentic/TEAMS.md` |