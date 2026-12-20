---
type: question
date: "2026-11-12"
project: "[[PROJECT|jobdom]]"
agent: claude-code
origin: ai
verified: false
---

# Question — les familles de métiers A à E de la consigne Jobdom

La conception (`04_code/docs/architecture/MATCHING_ENGINE_DESIGN.md` §5, `DATABASE_DESIGN.md` §3.10) prévoit des familles de métiers **A à E « de la mission »**, éditables, qui servent au pré-classement et pour 25 % du score d'adéquation.

**Je n'ai pas retrouvé cette liste** : la consigne d'origine n'est pas conservée dans `jobdom/02_context/` (il n'y a que le plan et le profil candidat, que je ne lis pas), et je ne l'invente pas.

**Fait en attendant** : `src/lib/job-sources/matching/families.ts` contient un jeu de départ de 10 familles (développement, données, réseaux et sécurité, finance et comptabilité, banque et clientèle, RH et administration, marketing et communication, gestion de projet, vente, logistique), étiqueté « non officiel », sans lettre de groupe.

**À faire par Exhorte** : fournir la liste A à E (nom, motifs de titre, mots-clés) ou valider le jeu de départ. Aucun changement de code n'est nécessaire : les familles sont des données.
