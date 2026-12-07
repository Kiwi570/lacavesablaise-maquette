/* Les extras : ouverture plein cadre (plaid sur le sable), kit de plage, privatisation, livraison, entreprises, carte cadeau. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'extras', fichier: 'extras', imagePartage: 'grok/extras-ouverture-1280.webp' };

export default (c) => {
  const k = c.donnees.kit;
  return html`
<section class="pi-ouv pi-ouv--extras" id="debut">
  ${c.media({ nom: 'grok/extras-ouverture', alt: c.s('extras.ouv.alt'), priorite: true, classe: 'extras-media', sizes: '100vw', cadrage: '62% 60%', cadrageMobile: '60% 70%' })}
  <div class="conteneur extras-ouv-texte">
    <p class="surtitre" data-anime>${c.t('extras.ouv.sur')}</p>
    <h1 data-anime="lignes">${c.t('extras.ouv.titre')}</h1>
    <p class="pi-ouv-intro masque-ecran-bas" data-anime>${c.t('extras.ouv.texte')}</p>
    <p class="pi-actions" data-anime><a class="bouton" href="#kit" data-action-principale data-survol="magnetique">${c.t('extras.ouv.action')}</a></p>
    <p class="extras-info" data-info-cle data-anime><span class="extras-info-rond" data-iris-centre="disque" aria-hidden="true"></span>${c.t('extras.ouv.info')}</p>
  </div>
</section>

<section class="kit-page" id="kit">
  <div class="conteneur kit-page-grille">
    <figure class="kit-page-photo">
      ${c.media({ nom: 'kit-plage', alt: c.s('extras.kit.alt'), classe: 'kit-page-media', sizes: '(max-width: 760px) 100vw, 40vw', ratio: '4 / 5', attrs: 'data-fx="parallaxe"' })}
    </figure>
    <div>
      <p class="surtitre" data-anime>${c.t('extras.kit.sur')}</p>
      <h2 data-anime="lignes">${c.t('extras.kit.titre')}</h2>
      <p data-anime>${c.t('extras.kit.texte')}</p>
      <ul class="kit-coches" data-effet="kit-coche">
        ${['e1', 'e2', 'e3', 'e4'].map((e) => html`<li><span class="coche" aria-hidden="true"></span>${c.t('extras.kit.' + e)}</li>`)}
      </ul>
      <form data-formulaire class="formulaire formulaire--kit" action="#" novalidate>
        <h3>${c.t('extras.kit.form')}</h3>
        <div class="champ"><label for="k-bouteille">${c.t('extras.kit.bouteille')}</label>
          <select id="k-bouteille" name="bouteille">${k.bouteilles.map((b) => html`<option value="${b.id}">${b.nom} · ${b.domaine} · ${b.prix}</option>`)}<option value="autre">${c.t('extras.kit.autre')}</option></select></div>
        <div class="champs-2">
          <div class="champ"><label for="k-date">${c.t('extras.kit.date')}</label><input id="k-date" name="date" type="date" required></div>
          <div class="champ"><label for="k-prenom">${c.t('extras.kit.prenom')}</label><input id="k-prenom" name="prenom" autocomplete="given-name" required></div>
        </div>
        <div class="champ"><label for="k-tel">${c.t('extras.kit.tel')}</label><input id="k-tel" name="tel" type="tel" autocomplete="tel" required></div>
        <p class="mention-donnees">${c.t('extras.kit.donnees')} ${c.t('contact.res.politique')}</p>
        <button type="submit" class="bouton">${c.t('extras.kit.envoyer')}</button>
        <p data-message-envoi role="status" tabindex="-1" hidden></p>
      </form>
    </div>
  </div>
</section>

<section class="extra" id="privatisation">
  <div class="conteneur extra-grille">
    ${c.media({ nom: 'grok/extras-privatisation', alt: c.s('extras.priv.alt'), classe: 'extra-media', sizes: '(max-width: 760px) 100vw, 50vw', ratio: '4 / 3', attrs: 'data-anime="rideau"' })}
    <div>
      <p class="surtitre" data-anime>${c.t('extras.priv.sur')}</p>
      <h2 data-anime="lignes">${c.t('extras.priv.titre')}</h2>
      <p data-anime>${c.t('extras.priv.texte')}</p>
      <p data-anime>${c.lien('contact', { ancre: 'ecrire', params: 'sujet=privatisation', classe: 'bouton', texte: c.t('extras.priv.lien') })}</p>
    </div>
  </div>
</section>

<section class="extra extra--ocean" id="livraison">
  <div class="conteneur extra-grille extra-grille--inverse">
    <div>
      <p class="surtitre" data-anime>${c.t('extras.livr.sur')}</p>
      <h2 data-anime="lignes">${c.t('extras.livr.titre')}</h2>
      <p data-anime>${c.t('extras.livr.texte')}</p>
      <p data-anime>${c.lien('cave', { classe: 'bouton bouton--clair', texte: c.t('extras.livr.lien') })}</p>
    </div>
    <figure class="route" data-effet="route">
      <svg viewBox="0 0 520 360" role="img" aria-labelledby="route-titre"><title id="route-titre">Schéma : des Sables-d'Olonne à La Roche-sur-Yon</title>
        <rect width="520" height="360" rx="18" fill="#123F54"/>
        <path d="M0 360 V220 C 40 236 70 260 96 300 S 130 360 150 360 Z" fill="#2E6E86"/>
        <path class="route-trait" d="M118 292 C 190 250 250 230 300 180 S 400 110 430 90" fill="none" stroke="#F3D58A" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 12"/>
        <circle cx="118" cy="292" r="12" fill="#9E1B32" stroke="#F3F5F2" stroke-width="3"/>
        <circle class="route-arrivee" cx="430" cy="90" r="12" fill="#F3F5F2" stroke="#F3D58A" stroke-width="3"/>
        <g class="route-camion"><rect x="-16" y="-10" width="22" height="16" rx="3" fill="#F3F5F2"/><rect x="6" y="-6" width="10" height="12" rx="2" fill="#F3D58A"/><circle cx="-9" cy="8" r="3.5" fill="#0E2A36"/><circle cx="9" cy="8" r="3.5" fill="#0E2A36"/></g>
      </svg>
      <figcaption><span>${c.t('extras.livr.sables')}</span><span>${c.t('extras.livr.roche')}</span></figcaption>
    </figure>
  </div>
</section>

<section class="extra" id="entreprises">
  <div class="conteneur extra-grille">
    ${c.media({ nom: 'grok/extras-entreprises', alt: c.s('extras.ent.alt'), classe: 'extra-media', sizes: '(max-width: 760px) 100vw, 50vw', ratio: '4 / 3', attrs: 'data-fx="zoom"' })}
    <div>
      <p class="surtitre" data-anime>${c.t('extras.ent.sur')}</p>
      <h2 data-anime="lignes">${c.t('extras.ent.titre')}</h2>
      <p data-anime>${c.t('extras.ent.texte')}</p>
      <ul class="ent-liste" data-anime="cascade">${['l1', 'l2', 'l3', 'l4'].map((l) => html`<li>${c.t('extras.ent.' + l)}</li>`)}</ul>
      <p data-anime>${c.lien('contact', { ancre: 'ecrire', params: 'sujet=entreprise', classe: 'lien-fleche', texte: c.t('extras.ent.lien') })}</p>
    </div>
  </div>
</section>

<section class="cc" id="carte-cadeau">
  <div class="conteneur cc-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('extras.cc.sur')}</p>
      <h2 data-anime="lignes">${c.t('extras.cc.titre')}</h2>
      <p data-anime>${c.t('extras.cc.texte')}</p>
      <form class="cc-form" data-cc action="#" novalidate>
        <fieldset class="cc-montants"><legend>${c.t('extras.cc.montant')}</legend>
          ${[20, 40, 60, 100].map((m, i) => html`<label class="puce-radio"><input type="radio" name="montant" value="${m}"${i === 1 ? ' checked' : ''}><span>${m} €</span></label>`)}
        </fieldset>
        <div class="champs-2">
          <div class="champ"><label for="cc-libre">${c.t('extras.cc.libre')}</label><input id="cc-libre" name="libre" type="number" min="5" max="500" step="5" inputmode="numeric" placeholder="€"></div>
          <div class="champ"><label for="cc-qte">${c.t('extras.cc.quantite')}</label><input id="cc-qte" name="quantite" type="number" min="1" max="20" value="1" inputmode="numeric"></div>
        </div>
        <button type="submit" class="bouton">${c.t('extras.cc.ajouter')}</button>
        <p class="cc-msg" data-cc-msg role="status" hidden>${c.t('extras.cc.ajoute')}</p>
      </form>
    </div>
    <div class="cc-carte" data-effet="carte-cadeau" data-visuel aria-hidden="true">
      <div class="cc-carte-face">
        <img src="/assets/images/logo-blanc-480.webp" alt="" width="240" height="81" loading="lazy">
        <p class="cc-carte-titre">${c.t('extras.cc.carte')}</p>
        <p class="cc-carte-montant"><span data-cc-montant>40</span> €</p>
        <p class="cc-carte-qte">× <span data-cc-qte>1</span></p>
      </div>
    </div>
  </div>
</section>
`;
};
