/* Accueil de La Cave Sablaise (direction « Grande Plage »).
   Plan : ouverture plein cadre · bar à manger · LE MOMENT (kit de plage, data-moment) · la cave face à la mer ·
   Juliette et Steeve · offrir, livrer, privatiser · venir · grand appel final. Chaque section est un enfant direct de main. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1280.webp' };

/* Dessins du kit (SVG décoratifs, aria-hidden) : décor en trois panneaux (cave, remblai, plage) et objets du kit. */
const decor = brut(`
<svg class="kit-panneau kit-panneau--cave" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <rect width="1200" height="800" fill="#EEF1EE"/>
  <rect x="0" y="610" width="1200" height="190" fill="#C9A37C"/><rect x="0" y="610" width="1200" height="10" fill="#B48C64"/>
  <g fill="#B48C64">${Array.from({ length: 5 }, (_, r) => `<rect x="60" y="${120 + r * 92}" width="420" height="8"/>`).join('')}<rect x="60" y="120" width="8" height="490"/><rect x="472" y="120" width="8" height="490"/></g>
  <g>${Array.from({ length: 4 }, (_, r) => Array.from({ length: 7 }, (_, c) => `<circle cx="${100 + c * 56}" cy="${172 + r * 92}" r="19" fill="${['#0E3B4F', '#9E1B32', '#5F7B4E', '#2E6E86'][(r + c) % 4]}"/><circle cx="${100 + c * 56}" cy="${172 + r * 92}" r="8" fill="#EEF1EE" opacity=".55"/>`).join('')).join('')}</g>
  <rect x="760" y="170" width="300" height="200" rx="10" fill="#22343C"/><rect x="772" y="182" width="276" height="176" rx="6" fill="#2E4651"/>
  <g stroke="#EEF1EE" stroke-width="5" stroke-linecap="round" opacity=".75"><path d="M800 220h150M800 262h200M800 304h120"/></g>
</svg>
<svg class="kit-panneau kit-panneau--remblai" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <rect width="1200" height="800" fill="#DCEBEF"/><rect y="330" width="1200" height="140" fill="#2E6E86"/><rect y="330" width="1200" height="6" fill="#4F8BA0"/>
  <rect y="470" width="1200" height="40" fill="#E6D6B8"/>
  <rect y="505" width="1200" height="105" fill="#FFFFFF"/><g fill="#E3E8E6">${Array.from({ length: 13 }, (_, i) => `<rect x="${i * 100 + 30}" y="525" width="40" height="70" rx="6"/>`).join('')}</g>
  <rect y="610" width="1200" height="190" fill="#E9E2D4"/><g stroke="#D6CDBB" stroke-width="3">${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 110} 610 L${i * 110 - 60} 800"/>`).join('')}</g>
</svg>
<svg class="kit-panneau kit-panneau--plage" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <rect width="1200" height="800" fill="#DCEBEF"/><circle cx="930" cy="170" r="62" fill="#F7D89A"/>
  <rect y="330" width="1200" height="170" fill="#2E6E86"/><rect y="330" width="1200" height="6" fill="#4F8BA0"/>
  <path class="kit-ecume" d="M0 488 C 150 470 300 505 450 486 S 750 470 900 490 S 1100 500 1200 484 V 520 H0Z" fill="#F4F7F5"/>
  <rect y="510" width="1200" height="290" fill="#E6D6B8"/>
  <g fill="#D7C39E">${Array.from({ length: 26 }, (_, i) => `<ellipse cx="${(i * 173) % 1200}" cy="${560 + (i * 37) % 220}" rx="14" ry="3"/>`).join('')}</g>
</svg>`);

const objets = brut(`
<svg class="kit-objets" viewBox="0 0 600 520" aria-hidden="true">
  <ellipse cx="300" cy="474" rx="200" ry="16" fill="#0E2A36" opacity=".12"/>
  <g class="kit-plaid"><path d="M70 430 H530 L585 500 H15 Z" fill="#1E2A30"/><g stroke="#3B4C55" stroke-width="5"><path d="M95 440 H505"/><path d="M60 470 H545"/></g><path d="M15 500 H585 L580 508 H20Z" fill="#141D22"/></g>
  <g class="kit-verre kit-verre--g"><path d="M150 330 h56 c0 46 -12 66 -28 70 c-16 -4 -28 -24 -28 -70z" fill="#FFFFFF" fill-opacity=".55" stroke="#0E3B4F" stroke-width="3"/><path d="M178 400 v62 M156 464 h44" stroke="#0E3B4F" stroke-width="3" stroke-linecap="round"/></g>
  <g class="kit-verre kit-verre--d"><path d="M398 330 h56 c0 46 -12 66 -28 70 c-16 -4 -28 -24 -28 -70z" fill="#FFFFFF" fill-opacity=".55" stroke="#0E3B4F" stroke-width="3"/><path d="M426 400 v62 M404 464 h44" stroke="#0E3B4F" stroke-width="3" stroke-linecap="round"/></g>
  <g class="kit-tire"><path d="M402 492 l96 -18" stroke="#9E1B32" stroke-width="10" stroke-linecap="round"/><path d="M420 486 c6 -10 12 -14 22 -12" stroke="#7A8A90" stroke-width="4" fill="none"/><path d="M452 482 l-6 -20 m6 4 l-8 4 m8 4 l-8 4" stroke="#7A8A90" stroke-width="3" stroke-linecap="round" fill="none"/></g>
  <g class="kit-bouteille">
    <path class="bt-verre" d="M282 96 h36 v62 c0 22 34 30 34 66 v228 c0 10 -8 16 -18 16 h-68 c-10 0 -18 -6 -18 -16 v-228 c0 -36 34 -44 34 -66z"/>
    <path class="bt-vin" d="M250 300 h100 v152 c0 10 -8 16 -18 16 h-64 c-10 0 -18 -6 -18 -16z"/>
    <rect class="bt-cap" x="280" y="76" width="40" height="44" rx="4"/>
    <rect x="258" y="300" width="84" height="96" rx="4" fill="#F7F2E6"/><path d="M272 330 h56 M272 350 h44 M272 372 h50" stroke="#0E3B4F" stroke-width="5" stroke-linecap="round"/>
    <path d="M262 200 c6 -8 14 -12 22 -14" stroke="#FFFFFF" stroke-opacity=".6" stroke-width="5" stroke-linecap="round" fill="none"/>
  </g>
  <g class="kit-sac">
    <path d="M222 236 c26 -10 130 -10 156 0 l10 222 c0 12 -10 20 -22 20 h-132 c-12 0 -22 -8 -22 -20z" fill="#DDEFF3" fill-opacity=".72" stroke="#5E8A9A" stroke-width="3"/>
    <g fill="#FFFFFF" fill-opacity=".75" stroke="#9CC3CF" stroke-width="2"><rect x="236" y="380" width="30" height="28" rx="6" transform="rotate(-12 251 394)"/><rect x="334" y="390" width="28" height="28" rx="6" transform="rotate(10 348 404)"/><rect x="246" y="424" width="30" height="28" rx="6" transform="rotate(8 261 438)"/><rect x="326" y="430" width="30" height="30" rx="6" transform="rotate(-6 341 445)"/></g>
    <path d="M226 252 c40 -8 108 -8 148 0" stroke="#5E8A9A" stroke-width="3" fill="none"/>
    <rect x="270" y="440" width="60" height="22" rx="3" fill="#9E1B32"/>
  </g>
</svg>`);

export default (c) => {
  const k = c.donnees.kit, b = c.donnees.bar;
  return html`
<section class="ouv" id="debut" data-boucle-css>
  ${c.media({ nom: 'grok/accueil-ouverture', alt: c.s('accueil.ouv.alt'), cadrage: '60% 55%', cadrageMobile: '62% 60%', priorite: true, classe: 'ouv-media', sizes: '100vw' })}
  <svg class="ouv-houle" data-effet="houle" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30 C 120 10 240 50 360 30 S 600 10 720 30 S 960 50 1080 30 S 1320 10 1440 30 S 1680 50 1800 30 S 2040 10 2160 30 S 2400 50 2520 30 S 2760 10 2880 30"/></svg>
  <div class="ouv-texte">
    <p class="ouv-sur" data-anime="gsap">${c.t('accueil.ouv.sur')}</p>
    <h1 class="ouv-titre"><span class="ouv-ligne-m"><span class="ouv-ligne" data-anime="gsap">${c.t('accueil.ouv.titre1')}</span></span> <span class="ouv-ligne-m"><span class="ouv-ligne" data-anime="gsap">${c.t('accueil.ouv.titre2')}</span></span> <span class="ouv-ligne-m"><span class="ouv-ligne" data-anime="gsap">${c.t('accueil.ouv.titre3')}</span></span></h1>
    <p class="ouv-intro masque-ecran-bas" data-anime="gsap">${c.t('accueil.ouv.texte')}</p>
    <div class="ouv-actions" data-anime="gsap">
      ${c.lien('contact', { ancre: 'reserver', classe: 'bouton', texte: c.t('accueil.ouv.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('cave', { classe: 'bouton bouton--clair', texte: c.t('accueil.ouv.action2') })}
    </div>
    <p class="ouv-statut statut" data-info-cle data-anime="gsap" data-statut><span class="statut-point" aria-hidden="true"></span><span data-statut-texte>${c.t('commun.statutDefaut')}</span></p>
  </div>
  <div class="pastille" data-iris-centre="disque">
    <svg class="pastille-anneau" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="pastille-cercle" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0"/></defs><text><textPath href="#pastille-cercle" textLength="486" lengthAdjust="spacing">${c.s('accueil.ouv.anneau')}</textPath></text></svg>
    <img class="pastille-logo" src="/assets/images/logo-240.webp" alt="" width="240" height="235">
  </div>
  <button type="button" class="pause-houle" data-pause-pour="debut" data-libelle-pause="${c.s('commun.pause')}" data-libelle-lecture="${c.s('commun.lecture')}" aria-label="${c.s('commun.pause')} : vagues"><span data-libelle-bouton>${c.t('commun.pause')}</span></button>
</section>

<section class="bar" id="bar">
  <div class="conteneur bar-tete">
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.bar.sur')}</p>
      <h2 data-anime="lignes">${c.tb('accueil.bar.titre')}</h2>
    </div>
    <p class="bar-texte" data-anime>${c.t('accueil.bar.texte')}</p>
  </div>
  <ul class="conteneur assiettes" data-anime="cascade">
    ${b.assiettes.map((a) => html`<li class="assiette">
      ${c.media({ nom: a.image, alt: '', classe: 'assiette-media', sizes: '(max-width: 760px) 46vw, 23vw', ratio: '4 / 5' })}
      <h3>${a.nom}</h3>
      <p class="etiquette" data-effet="etiquettes"><span>${a.producteur}</span></p>
    </li>`)}
  </ul>
  <p class="conteneur bar-lien" data-anime>${c.lien('bar-a-manger', { classe: 'lien-fleche', texte: c.t('accueil.bar.lien') })}</p>
</section>

<section class="kit" id="kit" data-moment data-scene data-entete-cache data-choix="${k.bouteilles[0].id}" aria-labelledby="kit-titre">
  <div class="kit-cadre" data-collant>
    <div class="kit-decor" aria-hidden="true"><div class="kit-piste" data-effet="kit-de-plage">${decor}</div></div>
    <div class="kit-scene" aria-hidden="true">${objets}</div>
    <figure class="kit-photo">
      ${c.media({ nom: 'kit-plage', alt: c.s('accueil.kit.fin'), classe: 'kit-photo-media', sizes: '(max-width: 760px) 40vw, 22vw', ratio: '4 / 5' })}
      <figcaption>${c.t('accueil.kit.photo')}</figcaption>
    </figure>
    <div class="kit-carte">
      <p class="surtitre">${c.t('accueil.kit.sur')}</p>
      <h2 id="kit-titre">${c.t('accueil.kit.titre')}</h2>
      <p class="kit-intro masque-ecran-bas">${c.t('accueil.kit.texte')}</p>
      <div class="kit-choix" role="group" aria-label="${c.s('accueil.kit.choix')}">
        ${k.bouteilles.map((bt, i) => html`<button type="button" class="kit-bouton" data-bouteille="${bt.id}" aria-pressed="${i === 0 ? 'true' : 'false'}"><span class="kit-bouton-nom">${bt.court}<small>${bt.domaine}</small></span><span class="kit-bouton-prix" data-prix>${bt.prix}</span></button>`)}
      </div>
      <p class="kit-liste-titre">${c.t('accueil.kit.liste')}</p>
      <ul class="kit-liste">${k.elements.map((e, i) => html`<li data-element="${i}"><span class="coche" aria-hidden="true"></span>${e}</li>`)}</ul>
      <p class="kit-fin">${c.lien('extras', { ancre: 'kit', params: `bouteille=${k.bouteilles[0].id}`, classe: 'bouton', texte: c.t('accueil.kit.lien'), attrs: 'data-kit-lien' })}</p>
    </div>
  </div>
</section>

<section class="mer" id="cave">
  <div class="conteneur mer-tete">
    <p class="surtitre" data-anime>${c.t('accueil.cave.sur')}</p>
    <h2 data-anime="lignes">${c.t('accueil.cave.titre')}</h2>
    <p data-anime>${c.t('accueil.cave.texte')}</p>
  </div>
  <div class="mer-rangee" data-galerie role="region" aria-label="${c.s('accueil.cave.region')}" tabindex="0">
    <ul class="mer-piste" data-effet="maree">
      ${b.mer.map((m) => html`<li class="mer-carte">
        ${c.media({ nom: m.image, alt: m.nom + ', ' + m.domaine, classe: 'mer-media', sizes: '(max-width: 760px) 62vw, 22vw', ratio: '4 / 5' })}
        <p class="mer-nom">${m.nom}<small>${m.domaine}</small></p>
        <p class="mer-prix" data-prix>${m.prix}</p>
        ${m.vendee ? html`<p class="mer-vendee">${c.t('accueil.cave.vendee')}</p>` : ''}
      </li>`)}
    </ul>
  </div>
  <p class="conteneur mer-lien" data-anime>${c.lien('cave', { classe: 'bouton bouton--clair', texte: c.t('accueil.cave.lien') })}</p>
</section>

<section class="copains" id="copains">
  <div class="conteneur copains-grille">
    ${c.media({ nom: 'juliette-steeve', alt: '', classe: 'copains-portrait', sizes: '(max-width: 760px) 100vw, 50vw', ratio: '16 / 10', attrs: 'data-anime="rideau"' })}
    <div class="copains-texte">
      <p class="surtitre" data-anime>${c.t('accueil.copains.sur')}</p>
      <h2 class="copains-devise"><span class="copains-mot">Du vin,</span> <span class="copains-mot">des copains&nbsp;!</span></h2>
      <div class="copains-deco" aria-hidden="true">
        <svg class="copains-trait" viewBox="0 0 400 40" preserveAspectRatio="none" data-fx="trace"><path d="M6 28 C 90 8 200 36 300 18 S 380 14 394 22" /></svg>
        <svg class="copains-verres" viewBox="0 0 120 80" data-effet="tchin"><g class="tchin-g"><path d="M30 12 h24 c0 22 -6 30 -12 32 c-6 -2 -12 -10 -12 -32z" fill="#9E1B32" fill-opacity=".85" stroke="#0E3B4F" stroke-width="2.5"/><path d="M42 44 v24 M32 70 h20" stroke="#0E3B4F" stroke-width="2.5" stroke-linecap="round"/></g><g class="tchin-d"><path d="M66 12 h24 c0 22 -6 30 -12 32 c-6 -2 -12 -10 -12 -32z" fill="#F3D58A" fill-opacity=".9" stroke="#0E3B4F" stroke-width="2.5"/><path d="M78 44 v24 M68 70 h20" stroke="#0E3B4F" stroke-width="2.5" stroke-linecap="round"/></g><g class="tchin-eclat" stroke="#9E1B32" stroke-width="2.5" stroke-linecap="round"><path d="M60 6 v-5 M52 8 l-4 -4 M68 8 l4 -4"/></g></svg>
      </div>
      <p data-anime>${c.t('accueil.copains.texte')}</p>
      <p data-anime>${c.lien('contact', { classe: 'lien-fleche', texte: c.t('accueil.copains.lien') })}</p>
    </div>
  </div>
</section>

<section class="offrir" id="offrir">
  <div class="conteneur">
    <p class="surtitre" data-anime>${c.t('accueil.offrir.sur')}</p>
    <h2 data-anime="lignes">${c.t('accueil.offrir.titre')}</h2>
    <ul class="offrir-cartes" data-anime="cascade">
      <li class="offrir-carte">
        <svg class="offrir-picto offrir-picto--cadeau" viewBox="0 0 120 90" aria-hidden="true"><rect x="10" y="20" width="100" height="60" rx="8" fill="#9E1B32"/><path d="M10 40 H110" stroke="#F3F5F2" stroke-width="3"/><g class="ruban"><path d="M60 20 V80" stroke="#F3D58A" stroke-width="6"/><path d="M60 20 c-14 -16 -30 -10 -22 0 z M60 20 c14 -16 30 -10 22 0 z" fill="#F3D58A"/></g></svg>
        <h3>${c.t('accueil.offrir.cadeau')}</h3><p>${c.t('accueil.offrir.cadeauTexte')}</p>
        ${c.lien('extras', { ancre: 'carte-cadeau', classe: 'lien-fleche', texte: c.t('accueil.offrir.cadeau') })}
      </li>
      <li class="offrir-carte">
        <svg class="offrir-picto" viewBox="0 0 240 90" aria-hidden="true" data-effet="livraison"><path class="livraison-cote" d="M4 86 C 20 60 18 40 30 20 S 40 6 46 2" stroke="#9CC3CF" stroke-width="3" fill="none"/><circle cx="40" cy="62" r="7" fill="#9E1B32"/><circle cx="214" cy="24" r="7" fill="#0E3B4F"/><path class="livraison-trait" d="M40 62 C 90 70 140 20 214 24" stroke="#0E3B4F" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round" fill="none"/></svg>
        <h3>${c.t('accueil.offrir.livrer')}</h3><p>${c.t('accueil.offrir.livrerTexte')}</p>
        ${c.lien('extras', { ancre: 'livraison', classe: 'lien-fleche', texte: c.t('accueil.offrir.livrer') })}
      </li>
      <li class="offrir-carte">
        <svg class="offrir-picto offrir-picto--table" viewBox="0 0 120 90" aria-hidden="true"><path d="M8 62 H112" stroke="#0E3B4F" stroke-width="5" stroke-linecap="round"/><g class="verres-table" fill="none" stroke="#0E3B4F" stroke-width="3"><path d="M24 30 h16 c0 14 -4 18 -8 20 c-4 -2 -8 -6 -8 -20z M32 50 v10"/><path d="M52 30 h16 c0 14 -4 18 -8 20 c-4 -2 -8 -6 -8 -20z M60 50 v10"/><path d="M80 30 h16 c0 14 -4 18 -8 20 c-4 -2 -8 -6 -8 -20z M88 50 v10"/></g></svg>
        <h3>${c.t('accueil.offrir.priv')}</h3><p>${c.t('accueil.offrir.privTexte')}</p>
        ${c.lien('extras', { ancre: 'privatisation', classe: 'lien-fleche', texte: c.t('accueil.offrir.priv') })}
      </li>
    </ul>
  </div>
</section>

<section class="venir" id="venir">
  <div class="conteneur venir-grille">
    <div class="venir-texte">
      <p class="surtitre" data-anime>${c.t('accueil.venir.sur')}</p>
      <h2 data-anime="lignes">${c.t('accueil.venir.titre')}</h2>
      <p class="venir-adresse" data-anime>${c.t('commun.adresseCourte')}<br>${c.t('commun.ville')}</p>
      <p class="statut" data-anime data-statut><span class="statut-point" aria-hidden="true"></span><span data-statut-texte>${c.t('commun.statutDefaut')}</span></p>
      <p class="venir-jours" data-anime>${c.t('commun.jours')}</p>
      <p class="venir-parking" data-anime>${c.t('accueil.venir.parking')}</p>
      <p data-anime><a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a> ${c.lien('contact', { ancre: 'venir', classe: 'lien-fleche', texte: c.t('accueil.venir.lien') })}</p>
    </div>
    <figure class="plan" data-effet="point-cave">
      <svg viewBox="0 0 560 420" role="img" aria-labelledby="plan-titre">
        <title id="plan-titre">${c.s('accueil.venir.schema')} : la cave sur le remblai, à côté du Casino des Atlantes, face à la Grande Plage</title>
        <rect width="560" height="420" fill="#E6D6B8"/>
        <path d="M0 0 H560 V150 C 470 170 380 160 280 175 S 90 200 0 190 Z" fill="#2E6E86"/>
        <path class="plan-ecume" d="M0 190 C 90 200 180 182 280 175 S 470 170 560 150" stroke="#F4F7F5" stroke-width="6" fill="none"/>
        <path class="plan-remblai" d="M0 236 C 120 226 260 214 380 206 S 520 196 560 192" stroke="#FFFFFF" stroke-width="16" fill="none" stroke-linecap="round"/>
        <rect x="0" y="262" width="560" height="158" fill="#EFE8DA"/>
        <rect x="300" y="262" width="96" height="58" rx="6" fill="#0E3B4F"/>
        <rect x="402" y="300" width="80" height="50" rx="6" fill="#FFFFFF" stroke="#0E3B4F" stroke-width="2"/>
        <rect x="70" y="330" width="80" height="50" rx="6" fill="#FFFFFF" stroke="#0E3B4F" stroke-width="2"/>
        <path d="M104 344 v22 M104 344 h9 a7 7 0 0 1 0 14 h-9 M436 314 v22 M436 314 h9 a7 7 0 0 1 0 14 h-9" stroke="#0E3B4F" stroke-width="4" fill="none" stroke-linecap="round"/>
        <g class="plan-point"><circle class="plan-onde" cx="270" cy="238" r="12" fill="none" stroke="#9E1B32" stroke-width="3"/><circle cx="270" cy="238" r="11" fill="#9E1B32"/><circle cx="270" cy="238" r="4" fill="#FFFFFF"/></g>
      </svg>
      <ul class="plan-legende">
        <li><span class="plan-cle plan-cle--cave" aria-hidden="true"></span>${c.t('accueil.venir.cave')}</li>
        <li><span class="plan-cle plan-cle--casino" aria-hidden="true"></span>${c.t('accueil.venir.casino')}</li>
        <li><span class="plan-cle plan-cle--p" aria-hidden="true">P</span>Base de Mer, Indigo des Atlantes</li>
        <li><span class="plan-cle plan-cle--mer" aria-hidden="true"></span>${c.t('accueil.venir.plage')}</li>
      </ul>
      <figcaption>${c.t('accueil.venir.schema')}</figcaption>
    </figure>
  </div>
</section>

<section class="appel" id="appel">
  ${c.media({ nom: 'grok/accueil-appel', alt: c.s('accueil.appel.alt'), classe: 'appel-media', sizes: '100vw', cadrage: '60% 60%', attrs: 'data-fx="zoom"' })}
  <div class="appel-texte conteneur">
    <span class="appel-soleil" data-effet="soleil" aria-hidden="true"></span>
    <h2 data-anime="lignes">${c.t('accueil.appel.titre')}</h2>
    <p data-anime>${c.t('accueil.appel.texte')}</p>
    <p data-anime>${c.lien('contact', { ancre: 'reserver', classe: 'bouton', texte: c.t('accueil.appel.action') })} <a class="bouton bouton--clair" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
  </div>
</section>
`;
};
