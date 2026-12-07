# Rapport d’audit

Projet : `lacavesablaise-maquette` · 04/12/2026 15:51:44 · 19 min · 6 page(s) · audit standard

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261204-143228-standard` · version ?v=2
- Échecs : **0**
- À regarder : **5**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (12), liens vers la page en cours (5), changements de hauteur (5), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (19), souris immobile (6), vitesse (5), captures (1)

## Échecs

Aucun.

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 2 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `extras.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 2 de donnees/site.json

### section sans visuel (1)

- **section sans visuel** — `/contact` — section#reserver « Réserver Votre table sur le remblai Ouvert dès 11  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/extras` — écran différent à la même position après rechargement (6.6 %), voir comparaisons/rechargement-extras-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=2
- Audit standard : étapes lourdes sur /, /bar-a-manger, /cave, /contact, /extras.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2742 ms depuis le premier octet
- Ouverture /bar-a-manger (1366×768) : 2394 ms depuis le premier octet
- film de l'ouverture /bar-a-manger 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /cave (1366×768) : 2501 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2431 ms depuis le premier octet
- Ouverture /extras (1366×768) : 2489 ms depuis le premier octet
- Ouverture / (390×844) : 2677 ms depuis le premier octet
- Ouverture /bar-a-manger (390×844) : 2511 ms depuis le premier octet
- Ouverture /cave (390×844) : 2495 ms depuis le premier octet
- Ouverture /contact (390×844) : 2475 ms depuis le premier octet
- Ouverture /extras (390×844) : 2460 ms depuis le premier octet
- Bords de l’écran : 413 images d’intro, 11 de voile et 131 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /bar-a-manger : aucune section épinglée ou plein écran.
- Tient dans l'écran /cave : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /extras : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 438, tâche la plus longue 74 ms
- Fluidité /bar-a-manger 1366×768 (molette) : 0 % d'images lentes sur 247, tâche la plus longue 0 ms
- Fluidité /cave 1366×768 (molette) : 0 % d'images lentes sur 776, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 224, tâche la plus longue 0 ms
- Fluidité /extras 1366×768 (molette) : 0 % d'images lentes sur 292, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1376, tâche la plus longue 0 ms
- Fluidité /bar-a-manger 390×844 (doigt) : 0 % d'images lentes sur 1336, tâche la plus longue 0 ms
- Fluidité /cave 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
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
- Vitesse / : 0.47 s de calcul au chargement (téléphone ralenti).
- Vitesse /bar-a-manger : 0.22 s de calcul au chargement (téléphone ralenti).
- Vitesse /cave : 0.50 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.39 s de calcul au chargement (téléphone ralenti).
- Vitesse /extras : 0.30 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
