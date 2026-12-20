---
type: session
date: "2026-10-25"
project: "[[30_BUSINESS/EXPONENTVALUE/BUSINESS|ExponentValue]]"
agent: claude-code
duration:
origin: ai
verified: false
created: "2026-10-25"
---

# 🧑‍💻 Retours sur ExponentValue1.pdf et passage du site en français

## Objectif de la session
Appliquer les retours d'Exhorte sur la V2 : zones cochées du PDF (à retirer / améliorer), élargir les bords, alléger les cartes, adoucir le focus, garder le rouge très discret, tout traduire en français.

## Ce qui a été fait
- **Lecture du PDF** (1 page, capture de l'accueil, 21 annotations rouges, rendu avec PyMuPDF) : schéma du hero rayé et entouré, paragraphe du hero barré, carrés rouges devant « The problem », « What we build », « How we work », « Value Scan » cochés, schéma ExponentOS rayé et entouré.
- **Schémas sans cadre** : `FlowDiagram` et `OSDiagram` réduits à du texte (plus de boîte, de puces, de pastilles ni de légende). `OSDiagram` ne répète plus les quatre concepts.
- **Hero** : paragraphe de description retiré (il était barré). Reste : slogan, titre, deux boutons, parcours en texte.
- **Points rouges retirés** : marqueur des `Eyebrow`, carrés des puces et des pastilles d'état, filet rouge de la page Contact.
- **Rouge discret conservé** : numéros 01-04, lien actif de la navigation (soulignement de 1 px), étiquettes d'état d'ExponentOS, messages d'erreur.
- **Cartes allégées** : suppression des bordures, numéros et libellés « famille → » des cartes de problèmes ; une phrase par famille ; champ « Comment ça aide » supprimé de Solutions ; grilles à `gap` généreux ; boîte du formulaire de contact retirée.
- **Largeur** : nouveau composant `Container` (1680 px, marges 24 / 40 / 56 / 80 px) utilisé par l'en-tête, les sections et le pied de page.
- **Focus** : règle globale discrète (filet de 1 px, 75 % de la couleur du texte, dans `@layer base` pour que les utilitaires puissent la remplacer) ; liens de la navigation sans anneau, simple soulignement de 1 px au clavier.
- **Français** : tout le contenu, les métadonnées (`lang="fr"`, `fr_FR`), le formulaire, les messages d'erreur, le sujet et le corps du `mailto`, la 404, le manifeste, le README. URL en français : `/methode`, `/entreprise` (+ 301 depuis `/method`, `/company`, `/platform`, `/sectors`).

## Décisions
- **« Parmentier »** dans la dictée : interprété comme **Palantir** (référence de focus discret). À confirmer.
- **Carrousel** : compris comme le schéma du hero (et celui d'ExponentOS) ; le PDF les raye, la dictée dit « retirer le cadre, garder le texte » : le texte est gardé, sans cadre.
- **Slogan français** : « Compressez le temps. Amplifiez la valeur. » (traduction de « Compress time. Expand value. »), à valider.
- Les noms de marque restent tels quels : ExponentValue, ExponentOS, Value Scan, EXPONENT (avec une phrase qui explique que l'acronyme vient des initiales anglaises des huit étapes).

## Problèmes rencontrés
- `pdftoppm` absent : le PDF a été rendu avec PyMuPDF.
- La règle de focus globale, non située dans une couche CSS, l'emportait sur les utilitaires Tailwind (l'anneau restait visible dans la navigation) : corrigé en la plaçant dans `@layer base`.
- Le volet de capture n'affiche que 799 px de large et ne fait pas avancer les transitions : le rendu bureau (1440 et 1920 px) est contrôlé par mesures, le focus par styles calculés avec transitions coupées.
- Le chemin valide du formulaire (ouverture de l'application e-mail) n'a pas été déclenché.

## Prochaines actions
- [ ] Relire la V2 française en local (`npm run dev`)
- [ ] Valider le slogan français et la lecture du PDF (hero sans paragraphe)
- [ ] Commiter puis déployer `out/` (supprimer `platform/`, `method/`, `sectors/`, `company/`, `videos/`)
- [ ] Réparer la messagerie (MX, SPF, DKIM, DMARC) avant la mise en ligne

## Fichiers modifiés
- `04_code/` : `app/*` (pages renommées `methode`, `entreprise`), `components/*` (nouveau `Container`), `lib/*`, `public/.htaccess`, `README.md` ; non commité
- `HANDOFF.md` (mis à jour)
