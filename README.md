# La Cave Sablaise · maquette v1

Maquette du site de La Cave Sablaise (cave à vin et bar à manger, 32 promenade de l'Amiral Lafargue, Les Sables-d'Olonne), direction « Grande Plage ».
Adresse prévue : https://lacavesablaise-maquette.vercel.app

## Pages

- **Accueil** : ouverture plein cadre sur la plage, bar à manger en huit assiettes, **le kit de plage** (le moment de l'accueil : on choisit sa bouteille et le kit se compose de la cave à la plage), la cave face à la mer, Juliette et Steeve, offrir et livrer, venir, appel final.
- **Bar à manger** : la carte des huit assiettes et leurs producteurs.
- **La cave** : 94 références lues sur la boutique actuelle, filtres (type, région, prix, Coin des Vendéens, disponibles), recherche, panier simulé.
- **Les extras** : kit de plage, privatisation, livraison, entreprises, carte cadeau à montant libre.
- **Contact** : réservation simulée avec les quatorze prochains jours, accès et parkings, formulaire.
- **404**.

## Fiche : ce que le client doit fournir

À compléter :
- Mentions légales (éditeur, SIRET, directeur de la publication), hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse vérifiée le 4 décembre 2026 sur vercel.com).
- Politique de confidentialité (formulaires de réservation, kit, contact, carte cadeau) et CGV de la boutique.
- Licence de débit de boissons et mention des assurances si souhaitée.
- Conditions et validité du chèque cadeau.

Retiré ou remplacé faute d'information :
- **Prix du bar à manger** : absents du site actuel, aucun prix n'est affiché pour les plats.
- **Allergènes** : remplacés par « Informations sur les allergènes disponibles sur demande ».
- **Horaires** : seule l'ouverture à 11 h est connue (fermeture variable). Le statut « ouvert aujourd'hui » s'affiche du mercredi au dimanche, « fermé » le lundi ; le mardi n'a de statut que pendant les vacances scolaires de la zone B. Dates de la « saison » à fournir.
- **Kit de plage** : prix ou caution éventuels à fournir.
- **Catalogue** : 94 références lues sur 110 annoncées ; la liste complète, les couleurs des vins et les photos manquantes (bouteilles dessinées en attendant) seront importées. Composition exacte du « Coin des Vendéens » à confirmer (ici : Fiefs Vendéens et Kiki Vendéen).
- Vire-Clessé Aujoux et les deux cuvées Lys du Domaine Mercier n'avaient pas de prix : non reprises.
- Réseaux sociaux : aucun lien sur le site actuel.

Incohérences relevées sur le site actuel : accueil sans texte ni légendes, page Services avec trois images générées par IA présentées comme des photos (écartées), menu « More » vide, ouverture à 11 h mais « café le matin », un produit affiché deux fois (Saint-Guilhem L'Addition), catégories Bières et Coin des Vendéens vides dans la liste.

## Crédits des images

- Photos : La Cave Sablaise (site actuel).
- Illustrations générées (Grok) : plage vue du remblai (accueil), coucher de soleil (appel final), plaid sur le sable (extras), table de privatisation, coffrets d'entreprise, casiers (cave), promenade (contact), verre dans le sable (404). Chacune porte la mention « Illustration générée » : **à garder sur le site final**.
- Dessins du kit de plage, du plan schématique et des pictogrammes : réalisés en code pour la maquette.

## À la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs`, en-tête X-Robots-Tag dans `vercel.json`), réservations, formulaires et panier simulés, mention « Maquette de démonstration » du pied de page, mentions « à compléter ».
- Remplacer les phrases d'attente par les vraies informations (prix, horaires, saison).
- Garder la mention « Illustration générée » et la mention loi Évin.

## Travailler sur la maquette

Textes : `donnees/textes/fr.json` ; données : `donnees/*.json` ; pages : `source/pages/` ; style : `assets/css/site.css` ; effets : `assets/js/site.js` et `assets/js/pages.js`.
Générer les pages : `node outils/generer.mjs`. Ne jamais modifier les pages `.html` à la main.

Images d'origine : les photos du site actuel (`~/Downloads/lacavesablaise-recu`) et les illustrations Grok (zip `la-cave-sablaise-grok`) restent sur le Mac ; pour refaire les variantes, les remettre dans `recu/` et `recu/grok/`, puis `node <bibliothèque>/images/produire.mjs plan-images.json`.
