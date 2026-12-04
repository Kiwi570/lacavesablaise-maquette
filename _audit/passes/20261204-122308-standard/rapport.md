# Rapport d’audit

Projet : `lacavesablaise-maquette` · 04/12/2026 13:41:44 · 19 min · 6 page(s) · audit standard

## Résumé

- Statut : **10 échec(s)**
- Passe : `20261204-122308-standard` · version ?v=1
- Échecs : **10**
- À regarder : **38**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (12), liens vers la page en cours (5), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (16), souris immobile (5), vitesse (5), captures (1)

## Échecs

### texte coupé (5)

- **texte coupé** — `/` — div.mer-rangee:nth-of-type(2) > ul.mer-piste > li.mer-carte:nth-of-type(4) > p.mer-nom:nth-of-type(1) « Cuvée M Addict Gris Gourmand Domaine Mercier » — coupé par section#cave > div.mer-rangee:nth-of-type(2) « Champagne Brut Maison EPC 45,90 € Kiki Vendéen Épi » _(768×1024 normal, 844×390 normal)_
- **texte coupé** — `/` — ul.mer-piste > li.mer-carte:nth-of-type(4) > p.mer-nom:nth-of-type(1) > small « Domaine Mercier » — coupé par section#cave > div.mer-rangee:nth-of-type(2) « Champagne Brut Maison EPC 45,90 € Kiki Vendéen Épi » _(768×1024 normal, 844×390 normal)_
- **texte coupé** — `/` — div.mer-rangee:nth-of-type(2) > ul.mer-piste > li.mer-carte:nth-of-type(4) > p.mer-prix:nth-of-type(2) « 7,90 € » — coupé par section#cave > div.mer-rangee:nth-of-type(2) « Champagne Brut Maison EPC 45,90 € Kiki Vendéen Épi » _(768×1024 normal)_
- **texte coupé** — `/` — div.mer-rangee:nth-of-type(2) > ul.mer-piste > li.mer-carte:nth-of-type(6) > p.mer-nom:nth-of-type(1) « Cognac L'Affranchi VS Domaine Elie Raby » — coupé par section#cave > div.mer-rangee:nth-of-type(2) « Champagne Brut Maison EPC 45,90 € Kiki Vendéen Épi » _(1920×1080 normal)_
- **texte coupé** — `/` — ul.mer-piste > li.mer-carte:nth-of-type(6) > p.mer-nom:nth-of-type(1) > small « Domaine Elie Raby » — coupé par section#cave > div.mer-rangee:nth-of-type(2) « Champagne Brut Maison EPC 45,90 € Kiki Vendéen Épi » _(1920×1080 normal)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/404` — section#debut > div.introuvable-texte.conteneur > p:nth-of-type(3) > a.bouton « Revenir à l'accueil » _(844×390 normal)_

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/404` — section#debut > div.introuvable-texte.conteneur > p.introuvable-code:nth-of-type(1) « 404 » — avec section#debut > div.introuvable-texte.conteneur > h1 « La marée a emporté cette page » _(844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — avec section#debut > div.introuvable-texte.conteneur > p.statut:nth-of-type(4) > span:nth-of-type(2) « Ouvert dès 11 h, du mercredi au dimanche » _(320×568 sansJs)_

### contraste sur image (1)

- **contraste sur image** — `/cave` — body#haut > div:nth-of-type(4) > button.bouton.panier-bouton-barre « Panier 0 » — 1.43:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_

### retour avant : image isolée différente (flash) (1)

- **retour avant : image isolée différente (flash)** — `/bar-a-manger` — à 96 ms (films/retour-avant-390.png) _(390×844 retour avant)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 2 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `extras.html` — 2 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (21)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > figure.media.ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#appel > figure.media.appel-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/cave` — section#debut > figure.media.cave-bandeau > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/cave` — ul.produits > li.produit:nth-of-type(8) > p.produit-bas:nth-of-type(2) > span.produit-statut.produit-statut--rupture:nth-of-type(2) « Rupture de stock » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/cave` — ul.produits > li.produit:nth-of-type(9) > p.produit-bas:nth-of-type(2) > span.produit-statut.produit-statut--rupture:nth-of-type(2) « Rupture de stock » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/cave` — ul.produits > li.produit:nth-of-type(20) > p.produit-bas:nth-of-type(2) > span.produit-statut.produit-statut--rupture:nth-of-type(2) « Rupture de stock » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/cave` — ul.produits > li.produit:nth-of-type(28) > div.produit-visuel > span.produit-vendee « Coin des Vendéens » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/cave` — ul.produits > li.produit:nth-of-type(31) > div.produit-visuel > span.produit-vendee « Coin des Vendéens » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/cave` — ul.produits > li.produit:nth-of-type(32) > div.produit-visuel > span.produit-vendee « Coin des Vendéens » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/cave` — ul.produits > li.produit:nth-of-type(33) > div.produit-visuel > span.produit-vendee « Coin des Vendéens » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/cave` — ul.produits > li.produit:nth-of-type(36) > p.produit-bas:nth-of-type(2) > span.produit-statut.produit-statut--rupture:nth-of-type(2) « Rupture de stock » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/cave` — ul.produits > li.produit:nth-of-type(44) > p.produit-bas:nth-of-type(2) > span.produit-statut.produit-statut--rupture:nth-of-type(2) « Rupture de stock » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/cave` — ul.produits > li.produit:nth-of-type(53) > p.produit-bas:nth-of-type(2) > span.produit-statut.produit-statut--rupture:nth-of-type(2) « Rupture de stock » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/cave` — ul.produits > li.produit:nth-of-type(55) > p.produit-bas:nth-of-type(2) > span.produit-statut.produit-statut--rupture:nth-of-type(2) « Rupture de stock » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/cave` — ul.produits > li.produit:nth-of-type(69) > p.produit-bas:nth-of-type(2) > span.produit-statut.produit-statut--rupture:nth-of-type(2) « Rupture de stock » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/cave` — ul.produits > li.produit:nth-of-type(83) > p.produit-bas:nth-of-type(2) > span.produit-statut.produit-statut--rupture:nth-of-type(2) « Rupture de stock » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#venir > figure.media.venir-page-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/extras` — section#debut > figure.media.extras-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/extras` — section#privatisation > div.conteneur.extra-grille > figure.media.extra-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/extras` — section#entreprises > div.conteneur.extra-grille > figure.media.extra-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### typographie française (6)

- **typographie française** — `/` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales · Politique de confidentialité :  » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/404` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales · Politique de confidentialité :  » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/bar-a-manger` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales · Politique de confidentialité :  » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/cave` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales · Politique de confidentialité :  » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/contact` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales · Politique de confidentialité :  » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/extras` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(2) « Mentions légales · Politique de confidentialité :  » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### premier écran : information clé hors de l’écran (3)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.ouv-texte:nth-of-type(1) > p.ouv-statut.statut:nth-of-type(3) « Ouvert dès 11 h, du mercredi au dimanche » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.introuvable-texte.conteneur > p.statut:nth-of-type(4) « Ouvert aujourd’hui dès 11 h » _(844×390 normal)_
- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.introuvable-texte.conteneur > p.statut:nth-of-type(4) « Ouvert dès 11 h, du mercredi au dimanche » _(320×568 sansJs)_

### section sans visuel (4)

- **section sans visuel** — `/bar-a-manger` — section#fin « Une table en terrasse ? Réservez, ou passez : serv » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#reserver « Réserver Votre table sur le remblai Ouvert aujourd » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **section sans visuel** — `/contact` — section#reserver « Réserver Votre table sur le remblai Ouvert dès 11  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/extras` — section#carte-cadeau « Carte cadeau Offrez le montant de votre choix Le c » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 74 ms (différence 22 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/extras` — écran différent à la même position après rechargement (6.3 %), voir comparaisons/rechargement-extras-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 6 étape(s) notée(s), 31 min de travail pour 65 min de budget, 8 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /bar-a-manger, /cave, /contact, /extras.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2716 ms depuis le premier octet
- Ouverture /bar-a-manger (1366×768) : 2464 ms depuis le premier octet
- Ouverture /cave (1366×768) : 2486 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2449 ms depuis le premier octet
- Ouverture /extras (1366×768) : 2496 ms depuis le premier octet
- Ouverture / (390×844) : 2658 ms depuis le premier octet
- Ouverture /bar-a-manger (390×844) : 2486 ms depuis le premier octet
- Ouverture /cave (390×844) : 2463 ms depuis le premier octet
- Ouverture /contact (390×844) : 2420 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /extras (390×844) : 2479 ms depuis le premier octet
- film de l'ouverture /extras 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /bar-a-manger 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 516 images d’intro, 6 de voile et 135 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /bar-a-manger : aucune section épinglée ou plein écran.
- Tient dans l'écran /cave : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /extras : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 446, tâche la plus longue 62 ms
- Fluidité /bar-a-manger 1366×768 (molette) : 0 % d'images lentes sur 236, tâche la plus longue 0 ms
- Fluidité /cave 1366×768 (molette) : 0 % d'images lentes sur 722, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 224, tâche la plus longue 0 ms
- Fluidité /extras 1366×768 (molette) : 0 % d'images lentes sur 279, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1370, tâche la plus longue 0 ms
- Fluidité /bar-a-manger 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /cave 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /extras 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /bar-a-manger 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /cave 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /contact 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /extras 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /bar-a-manger 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /cave 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /contact 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /extras 390×844 : 6 section(s) sur 6 bougent au défilement
- Vitesse / : 0.48 s de calcul au chargement (téléphone ralenti).
- Vitesse /bar-a-manger : 0.26 s de calcul au chargement (téléphone ralenti).
- Vitesse /cave : 0.49 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.25 s de calcul au chargement (téléphone ralenti).
- Vitesse /extras : 0.28 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/cave,/bar-a-manger --seulement=fichiers,mesures,films
```
