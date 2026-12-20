---
type: doc
title: "État — Veille Emploi Dakar"
kind: "état de la tâche planifiée (mis à jour par chaque exécution)"
project: "[[10_PERSONAL/12_JOB/PROJECT|JOB]]"
created: 2026-11-05
updated: 2026-11-05
origin: ai
agent: claude-cowork
verified: false
---

# État — Veille Emploi Dakar

> Lu et mis à jour par chaque exécution (voir [[PROMPT]] §3 et §7). Ne pas supprimer de lignes : elles évitent de réanalyser les mêmes offres.

## Point de départ
- **Emails traités depuis** : 2026-11-16 (dernier email lu ; ancien point de départ 2026-11-13) (première exécution : traite la newsletter du mercredi 4 nov. et les suivantes). Les newsletters arrivent le lundi, le mercredi et le vendredi vers 00 h 25 UTC.
- **Emails déjà traités (ids Gmail)** : `1a1a3f20d394f754` (newsletter du 2026-11-04, analysée le 2026-11-05, 60 offres : A 1, B 4, C 55), `1a1c8032b8b59313` (newsletter du 2026-11-11, analysée le 2026-11-11, 60 offres : A 0, B 5, C 53), `1a1d24b3c8ca8c1e` (newsletter du 2026-11-13, analysée le 2026-11-13, 60 entrées dont 39 nouvelles : A 0, B 1, C 38), `1a1e1be3b87be976` (newsletter du 2026-11-16, analysée le 2026-11-16, 35 offres dont 33 nouvelles : A 0, B 2, C 31).
- Prochain `after:` à utiliser : 2026-11-15 (ignorer les ids ci-dessus).

## Offres déjà vues
Statut : `nouveau` · `analysée` · `préparée` (dossier prêt) · `envoyée` · `écartée`.

| Date | Offre | Employeur | Classe | Score | Recommandation | Statut / dossier |
|---|---|---|---|---|---|---|
| 2026-11-04 | Développeur Full Stack Débutant (Télétravail) | Concord AI | A | ≈ 75 % | postuler avec un angle, après vérification de l'employeur | préparée, non envoyée : `JOB/CANDIDATURES/Concord-AI_Full-Stack/` |
| 2026-11-04 | Agent IT H/F (CDD) | GPF (client confidentiel) | B | ≈ 25 % | passer | écartée (support N1) |
| 2026-11-04 | Technicien en Assistance Informatique (anglais) | African American Homes | B | ≈ 25 % | passer | écartée (support) |
| 2026-11-04 | Consultant Support FAI | ALTEN Sénégal | B | ≈ 15 % | passer | écartée (support télécom N1) |
| 2026-11-04 | TDB Group Early/Mid-Career Programme 2026 | TDB Group (Nairobi) | B | ≈ 3 % | passer | écartée (page lue le 2026-11-05 : Master finance + 5 ans, date limite 2026-11-15) |
| 2026-11-05 | Concord AI : mise à jour | Concord AI | A | ≈ 75 % | postuler avec un angle | page lue ; employeur « à vérifier » (Gmail, équipe introuvable) ; dossier prêt non envoyé ; rapport `rapports/2026-11-05_veille-emploidakar.md` |
| 2026-11-04 | 55 offres hors cible (commercial, admin, ONG/ONU, enseignement, industrie, etc.) | divers | C | — | passer | écartées en bloc, voir rapport 2026-11-05 §6 |
| 2026-11-11 | Modérateur(trice) de Site Web | edentiste.ma (Maroc) | B | ≈ 25 % | passer | écartée (non technique, arabe exigé) |
| 2026-11-11 | Administrateur Systèmes | SICPA | B | ≈ 10 % | passer | écartée (5 ans exigés) |
| 2026-11-11 | Graphiste – Designer Digital & Créateur de Contenu IA | Groupe 2IJ Consulting | B | ≈ 10 % | passer | écartée (design) |
| 2026-11-11 | Chef de Projet Senior Télécom B2B | ALTEN Sénégal | B | ≈ 3 % | passer | écartée (7 ans exigés) |
| 2026-11-11 | Technico-Commercial / Sales Engineer | GPF | B | ≈ 10 % | passer | écartée (extrait seulement) |
| 2026-11-11 | 53 offres hors cible | divers | C | — | passer | écartées en bloc, voir rapport 2026-11-11 §6 |
| 2026-11-13 | Head of IT Operations | Yas Sénégal (Axian) | B | ≈ 3 % | passer | écartée (poste de management ; échéance 2026-11-15) |
| 2026-11-13 | 38 offres hors cible | divers | C | — | passer | écartées en bloc, voir rapport 2026-11-13 §6 |
| 2026-11-16 | Business Analyst – Excellence Opérationnelle (« Analyse de données », 2 postes) | Maad (Dakar) | B | ≈ 50 % | postuler avec un angle | nouveau ; page lue ; employeur fiable ; candidature Google Forms ; publiée 2026-11-13 ; rapport `rapports/2026-11-16_veille-emploidakar.md` |
| 2026-11-16 | Responsable MEL et Digitalisation Pays | Prosper Global (ex-Mercy Corps) | B | ≈ 10 % | passer | écartée (poste MEAL/ONG) |
| 2026-11-16 | 31 offres hors cible | divers | C | — | passer | écartées en bloc, voir rapport 2026-11-16 §6 |
