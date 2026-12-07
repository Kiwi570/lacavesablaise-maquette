/* Contact : ouverture scindée (portrait illustré, téléphone en grand), réservation avec les quatorze prochains jours, venir, écrire. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'juliette-steeve-1280.webp' };

export default (c) => html`
<section class="pi-ouv pi-ouv--contact" id="debut">
  <div class="contact-ouv-texte">
    <p class="surtitre" data-anime>${c.t('contact.ouv.sur')}</p>
    <h1 data-anime="lignes">${c.t('contact.ouv.titre')}</h1>
    <p class="contact-tel" data-anime><a href="tel:${c.site.contact.telephoneLien}" data-info-cle>${c.site.contact.telephone}</a></p>
    <p class="pi-ouv-intro masque-ecran-bas" data-anime>${c.t('contact.ouv.texte')}</p>
    <p class="pi-actions" data-anime><a class="bouton" href="#reserver" data-action-principale data-survol="magnetique">${c.t('contact.ouv.action')}</a> <a class="lien-fleche" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
  </div>
  <div class="contact-portrait" data-iris-centre>
    ${c.media({ nom: 'juliette-steeve', alt: c.s('contact.ouv.alt'), priorite: true, classe: 'contact-portrait-media', sizes: '(max-width: 760px) 100vw, 50vw', cadrage: '52% 40%', attrs: 'data-fx="parallaxe"' })}
    <p class="contact-bulle" aria-hidden="true">${c.t('commun.devise')}</p>
  </div>
</section>

<section class="reserver" id="reserver">
  <div class="conteneur reserver-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('contact.res.sur')}</p>
      <h2 data-anime="lignes">${c.t('contact.res.titre')}</h2>
      <p class="statut" data-anime data-statut><span class="statut-point" aria-hidden="true"></span><span data-statut-texte>${c.t('commun.statutDefaut')}</span></p>
      <h3 class="jours-titre">${c.t('contact.res.jours')}</h3>
      <ul class="jours" data-jours data-effet="calendrier-jours" data-visuel></ul>
      <p class="jours-legende">${c.t('contact.res.legende')}</p>
      <p class="jours-aide">${c.t('contact.res.choisir')}</p>
    </div>
    <form data-formulaire class="formulaire" action="#" novalidate>
      <div class="champs-2">
        <div class="champ"><label for="r-date">${c.t('contact.res.date')}</label><input id="r-date" name="date" type="date" required></div>
        <div class="champ"><label for="r-moment">${c.t('contact.res.moment')}</label><select id="r-moment" name="moment"><option value="midi">${c.t('contact.res.midi')}</option><option value="apres-midi">${c.t('contact.res.apresmidi')}</option><option value="soir">${c.t('contact.res.soir')}</option></select></div>
      </div>
      <div class="champs-2">
        <div class="champ"><label for="r-couverts">${c.t('contact.res.couverts')}</label><input id="r-couverts" name="couverts" type="number" min="1" max="40" value="2" inputmode="numeric" required></div>
        <div class="champ"><label for="r-nom">${c.t('contact.res.nom')}</label><input id="r-nom" name="nom" autocomplete="name" required></div>
      </div>
      <div class="champs-2">
        <div class="champ"><label for="r-tel">${c.t('contact.res.tel')}</label><input id="r-tel" name="tel" type="tel" autocomplete="tel" required></div>
        <div class="champ"><label for="r-email">${c.t('contact.res.email')}</label><input id="r-email" name="email" type="email" autocomplete="email"></div>
      </div>
      <div class="champ"><label for="r-message">${c.t('contact.res.message')}</label><textarea id="r-message" name="message" rows="3"></textarea></div>
      <p class="mention-donnees">${c.t('contact.res.donnees')}${c.t('contact.res.politique')}</p>
      <button type="submit" class="bouton">${c.t('contact.res.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<section class="venir-page" id="venir">
  ${c.media({ nom: 'grok/contact-remblai', alt: c.s('contact.venir.alt'), classe: 'venir-page-media', sizes: '100vw', cadrage: '50% 60%', attrs: 'data-fx="parallaxe"' })}
  <div class="conteneur venir-page-carte">
    <p class="surtitre" data-anime>${c.t('contact.venir.sur')}</p>
    <h2 data-anime="lignes">${c.t('contact.venir.titre')}</h2>
    <p class="venir-adresse" data-anime>${c.t('commun.adresseCourte')}, ${c.t('commun.ville')}</p>
    <ul class="acces" data-anime="cascade">
      <li><span class="acces-picto" aria-hidden="true">P</span><div><h3>${c.t('contact.venir.voiture')}</h3><p>${c.t('contact.venir.voitureTexte')}</p></div></li>
      <li><span class="acces-picto" aria-hidden="true">2</span><div><h3>${c.t('contact.venir.deux')}</h3><p>${c.t('contact.venir.deuxTexte')}</p></div></li>
      <li><span class="acces-picto" aria-hidden="true">→</span><div><h3>${c.t('contact.venir.pied')}</h3><p>${c.t('contact.venir.piedTexte')}</p></div></li>
    </ul>
    <p data-anime><a class="bouton" href="https://www.google.com/maps/search/?api=1&amp;query=32+promenade+de+l%27Amiral+Lafargue+85100+Les+Sables-d%27Olonne" target="_blank" rel="noopener">${c.t('contact.venir.itineraire')}</a></p>
  </div>
</section>

<section class="ecrire" id="ecrire">
  <div class="conteneur ecrire-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('contact.ecrire.sur')}</p>
      <h2 data-anime="lignes">${c.t('contact.ecrire.titre')}</h2>
      <p class="ecrire-coord" data-anime><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a><br><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
      <svg class="enveloppe" viewBox="0 0 160 110" aria-hidden="true" data-effet="enveloppe"><rect x="10" y="20" width="140" height="84" rx="8" fill="#FFFFFF" stroke="#0E3B4F" stroke-width="3"/><path class="enveloppe-rabat" d="M12 24 L80 70 L148 24" fill="#F3F5F2" stroke="#0E3B4F" stroke-width="3" stroke-linejoin="round"/><circle class="enveloppe-cachet" cx="80" cy="70" r="12" fill="#9E1B32"/></svg>
    </div>
    <form data-formulaire class="formulaire" action="#" novalidate>
      <div class="champ"><label for="e-sujet">${c.t('contact.ecrire.sujet')}</label>
        <select id="e-sujet" name="sujet"><option value="question">${c.t('contact.ecrire.s1')}</option><option value="privatisation">${c.t('contact.ecrire.s2')}</option><option value="entreprise">${c.t('contact.ecrire.s3')}</option><option value="livraison">${c.t('contact.ecrire.s4')}</option><option value="autre">${c.t('contact.ecrire.s5')}</option></select></div>
      <div class="champs-2">
        <div class="champ"><label for="e-nom">${c.t('contact.ecrire.nom')}</label><input id="e-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="e-email">${c.t('contact.ecrire.email')}</label><input id="e-email" name="email" type="email" autocomplete="email" required></div>
      </div>
      <div class="champ"><label for="e-tel">${c.t('contact.ecrire.tel')}</label><input id="e-tel" name="tel" type="tel" autocomplete="tel"></div>
      <div class="champ"><label for="e-message">${c.t('contact.ecrire.message')}</label><textarea id="e-message" name="message" rows="5" required></textarea></div>
      <p class="mention-donnees">${c.t('contact.res.donnees')}${c.t('contact.res.politique')}</p>
      <button type="submit" class="bouton">${c.t('contact.ecrire.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>
`;
