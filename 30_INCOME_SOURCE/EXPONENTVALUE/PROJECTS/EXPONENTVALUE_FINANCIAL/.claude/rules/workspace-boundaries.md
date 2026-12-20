# Frontières du workspace (toujours chargée)

- Exponance et Audexa sont indépendants : aucun import, chemin, schéma ou configuration d'un produit ne référence l'autre.
- `shared/` ne reçoit que ce qui sert aux deux produits ; un paquet commun exige un ADR transverse accepté.
- Une session lancée dans un produit ne modifie pas `shared/` ni l'autre produit : elle propose la modification dans son rapport.
- Ne jamais cloner, télécharger ou installer un dépôt externe : Exhorte le fait.