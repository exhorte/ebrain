---
type: session
date: "2026-11-15"
project: "[[20_PROJECTS/ACTIVE/oralec/HANDOFF|oralec]]"
agent: claude-code
origin: ai
created: "2026-11-15"
verified: false
---

# Retour de la plomberie

## Objectif de la session

Analyser en profondeur le site Oralec (`04_code`), puis y réintroduire la plomberie, retirée de l'offre le 2026-10-01.

## Ce qui a été fait

- Lu le plan, l'état de la refonte, le README, tout le contenu éditorial (`src/content/`), les pages, les composants de mise en page, le parcours « J'ai un problème » et le SEO.
- Retrouvé le contenu plomberie de la V1 : le dépôt GitHub `exhorte/oralec` est injoignable (404), le commit `586b074` cité par le README n'était donc pas lisible ; le texte d'origine a été récupéré dans la transcription locale de l'ancienne session (`C:\Users\exhorte\.claude\projects\C--Dev-feanor`), puis remis à la charte.
- Ajouté : métier `plomberie` (`services.ts`, 8 prestations, 5 questions dont une à la frontière électricité), page locale `/plomberie-dakar`, six icônes (`goutte`, `douche`, `tuyau`, `debouchage`, `chauffe-eau`, `reservoir`), descripteur de marque dérivé de `metiersListe`, logo à trois lignes.
- Mis à jour : accueil (hero, atouts, six cartes), parcours « J'ai un problème », formulaire de contact, JSON-LD (`Plumber`), mots-clés, secteurs, contrats, FAQ, pages Services / Particuliers (deux gestes d'urgence) / Professionnels / À propos, pied de page, bandeau d'appel, texte alternatif de l'image de partage.
- Corrigé : doublon « | Oralec | Oralec » dans les titres des six pages locales existantes.
- Documentation : `PLAN_SITE_ORALEC.md`, `ETAT_REFONTE_ORALEC.md`, `04_code/README.md` (liste des endroits à toucher pour ajouter ou retirer un métier), `HANDOFF.md` (créé), `.claude/launch.json` (créé).

## Décisions

- Plomberie = métier à part entière (descripteur « Électricité, Climatisation & Plomberie »), pas une simple ligne de la maintenance.
- Photo d'en-tête plomberie : réutilisation de `technicienUniforme` (banque d'images), signalée comme provisoire. Aucune URL de photo inventée.
- Titres de pages locales : le suffixe « | Oralec » est laissé au gabarit du layout.

## Problèmes rencontrés

- Dépôt GitHub `exhorte/oralec` introuvable (404 via `gh` et `git ls-remote`) et `04_code/` ignoré par le dépôt du vault : le code n'est versionné nulle part de façon vérifiée. Non tranché, à vérifier par Exhorte.
- Les textes de `content/` contiennent des espaces insécables (U+00A0) avant `? : ; !` : plusieurs remplacements par chaîne ont échoué avant que ce soit identifié ; mes ajouts ont été normalisés par un script (essai à blanc, puis application aux seules lignes ajoutées).
- Build de production : 2,7 min de compilation et 12 avertissements CSS (Tailwind lit `.next/`).

## Prochaines actions

- [ ] Vérifier le dépôt GitHub et mettre le code sous contrôle de version
- [ ] Fournir une vraie photo de plomberie (`src/content/images.ts`)
- [ ] Faire relire les textes de plomberie par le dirigeant (contexte local de `/plomberie-dakar`)
- [ ] Décider si la plomberie entre dans les contrats Essentiel / Business / Premium
- [ ] Remplir les placeholders de `site.ts` (bloquants de mise en ligne)

## Fichiers modifiés

- `04_code/src/content/` : `services.ts`, `zones.ts`, `site.ts`, `types.ts`, `accueil.ts`, `faq.ts`, `secteurs.ts`, `contrats.ts`
- `04_code/src/components/` : `ui/icon.tsx`, `ui/logo.tsx`, `home/hero.tsx`, `home/prestations.tsx`, `layout/footer.tsx`, `shared/cta-band.tsx`, `shared/contact-form.tsx`, `diagnostic/diagnostic-flow.tsx`
- `04_code/src/app/` : `layout.tsx`, `opengraph-image.alt.txt`, `services/page.tsx`, `services/[slug]/page.tsx`, `particuliers/page.tsx`, `professionnels/page.tsx`, `a-propos/page.tsx`, `contact/page.tsx`, `realisations/page.tsx`
- `04_code/src/lib/seo.ts`, `04_code/README.md`
- `02_plan/PLAN_SITE_ORALEC.md`, `03_project_monitoring/ETAT_REFONTE_ORALEC.md`, `HANDOFF.md`, `.claude/launch.json`
