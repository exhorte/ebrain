# Fiche d'analyse — <nom du modèle> → <nom de l'application>

> Objectif : qu'un développeur qui n'a pas vu l'image puisse reproduire le style.
> Remplir avec des valeurs (px, hex/HSL, classes Tailwind), pas des adjectifs seuls.

## Sources
- Fichier(s) : `<chemin de l'image>` (<largeur>×<hauteur> px)
- Vues présentes : <desktop / tablette / mobile ; pages A, B…>
- Zones agrandies : <liste des recadrages consultés>

## 1. Intention et ambiance
- Type de produit : …
- Ambiance : …
- Densité : … ; contraste général : …

## 2. Structure
| Zone | Mesure | Détails |
|---|---|---|
| Barre latérale | ~… px | fond …, bordure …, logo …, pied … |
| Barre supérieure | … px | gauche : … ; droite : … |
| Contenu | max ~… px | colonnes …/…, titre aligné avec … |
| Pied de page | … px | gauche : … ; droite : … |
Alignements remarquables : …

## 3. Grille et espacements
Unité : … · padding cartes : … · gap cartes : … · entre sections : …

## 4. Couleurs (sortie de `extract_palette.py` + rôles)
| Rôle | Valeur | Token |
|---|---|---|
| Fond page | | `--background` |
| Fond barre latérale | | `--sidebar` |
| Carte | | `--card` |
| Texte principal | | `--foreground` |
| Texte secondaire | | `--muted-foreground` |
| Action principale | | `--primary` |
| Surface sombre | | `--panel` |
| Bordures | | `--border` |
| Succès / alerte / erreur | | `--success` … |
| Accent(s) | | … |
Contrastes clés : texte secondaire/fond = … ; texte sur surface sombre = …

## 5. Typographie
Famille observée : … → police retenue : … (source : fontsource / next/font)
| Usage | Taille | Graisse | Autres |
|---|---|---|---|
| Titre de page | | | tracking … |
| Titre de section | | | |
| Corps | | | |
| Libellés | | | casse … |
| Grandes valeurs | | | chiffres tabulaires, unité … |

## 6. Formes et profondeur
Rayons : boutons … · champs … · cartes … · pastilles … — bordures … — ombres …

## 7. Iconographie
Style … · trait … · taille … · contenants … — équivalences Lucide : …

## 8. Inventaire des composants
| Composant | Anatomie | Variantes / états | Détail distinctif |
|---|---|---|---|
| | | | |

## 9. Présentation des données
…

## 10. États et interactions
Actif : … · survol : … · focus : … · vide : … · chargement : …

## 11. Responsive
| Taille | Changements |
|---|---|
| Tablette | |
| Mobile | |

## 12. Accessibilité — défauts du modèle à corriger
…

## 13. À ne pas copier
…

## Correspondance modèle → application
| Élément du modèle | Rôle | Équivalent dans l'app | Composant | Pages |
|---|---|---|---|---|
| | | | | |

Écrans de l'app absents du modèle et comment les composer : …

## Questions ouvertes pour l'utilisateur
- …
