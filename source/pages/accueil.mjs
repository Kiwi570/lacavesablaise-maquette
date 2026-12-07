/* Accueil de La Cave Sablaise (direction « Grande Plage »).
   Plan : ouverture plein cadre · bar à manger · LE MOMENT (kit de plage, data-moment) · la cave face à la mer ·
   Juliette et Steeve · offrir, livrer, privatiser · venir · grand appel final. Chaque section est un enfant direct de main. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1280.webp' };

/* Dessins du kit (SVG décoratifs, aria-hidden) : décor en trois panneaux (cave, remblai, plage) et objets du kit. */
/* Bouteille vue de côté, debout sur une étagère (x, base, hauteur, couleur, forme). */
const bt = (x, y, h, c, f = 0) => {
  const l = h * 0.27, col = h * 0.1, epaule = f === 1 ? h * 0.42 : h * 0.6;
  return f === 1
    ? `<path d="M${x - col / 2} ${y - h} h${col} v${h - epaule - h * 0.1} c0 ${h * 0.08} ${l / 2 - col / 2} ${h * 0.06} ${l / 2 - col / 2} ${h * 0.18} v${epaule - h * 0.08} h${-l} v${-(epaule - h * 0.08)} c0 -${h * 0.12} ${l / 2 - col / 2} -${h * 0.1} ${l / 2 - col / 2} -${h * 0.18}z" fill="${c}"/>`
    : `<path d="M${x - col / 2} ${y - h} h${col} v${h * 0.3} q0 ${h * 0.06} ${l / 2 - col / 2} ${h * 0.1} v${h * 0.6} h${-l} v${-h * 0.6} q${l / 2 - col / 2} -${h * 0.04} ${l / 2 - col / 2} -${h * 0.1}z" fill="${c}"/>`;
};
const COUL = ['#0E3B4F', '#9E1B32', '#5F7B4E', '#2E6E86', '#C9A44C', '#6B1F3A', '#1F3B2C'];
const etagere = (y, n, x0) => Array.from({ length: n }, (_, i) => bt(x0 + i * 44, y, 70 + ((i * 37) % 3) * 9, COUL[(i * 3 + y) % 7], (i + y) % 3 === 0 ? 1 : 0)).join('');

/* Dessins du kit (SVG décoratifs, aria-hidden) : décor en trois panneaux qui se suivent sans coupure
   (l'intérieur de la cave et sa porte, la façade à l'auvent rouge sur le remblai, l'escalier qui descend à la plage). */
const decor = brut(`
<svg class="kit-panneau kit-panneau--cave" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <rect width="1200" height="800" fill="#EFEDE6"/>
  <rect y="0" width="1200" height="70" fill="#22343C"/>
  <g stroke="#22343C" stroke-width="2">${[300, 640].map((x) => `<path d="M${x} 70 V150"/>`).join('')}</g>
  ${[300, 640].map((x) => `<circle cx="${x}" cy="168" r="70" fill="#F7D89A" opacity=".22"/><path d="M${x - 22} 150 h44 l-8 20 h-28z" fill="#22343C"/><circle cx="${x}" cy="172" r="6" fill="#F7D89A"/>`).join('')}
  <rect x="30" y="150" width="470" height="460" rx="6" fill="#B48C64"/><rect x="44" y="164" width="442" height="432" fill="#8E6B4B"/>
  <g fill="#B48C64">${[290, 410, 530].map((y) => `<rect x="44" y="${y}" width="442" height="10"/>`).join('')}</g>
  ${etagere(290, 10, 66)}${etagere(410, 10, 70)}${etagere(530, 10, 62)}
  <rect x="560" y="430" width="420" height="180" fill="#C9A37C"/><rect x="545" y="415" width="450" height="22" rx="4" fill="#9E7A55"/>
  <g stroke="#B48C64" stroke-width="3">${[620, 700, 780, 860, 940].map((x) => `<path d="M${x} 445 V600"/>`).join('')}</g>
  <rect x="600" y="210" width="300" height="170" rx="10" fill="#B48C64"/><rect x="612" y="222" width="276" height="146" rx="6" fill="#26383F"/>
  <g stroke="#EFEDE6" stroke-width="4" stroke-linecap="round" opacity=".8"><path d="M640 258 c20 -6 40 6 60 0 s40 -6 60 0"/><path d="M640 296 h170"/><path d="M640 330 h120"/><path d="M790 330 h40"/></g>
  <rect x="1030" y="150" width="170" height="460" fill="#DCEBEF"/><rect x="1030" y="440" width="170" height="170" fill="#2E6E86"/><rect x="1030" y="520" width="170" height="90" fill="#E6D6B8"/>
  <rect x="1020" y="140" width="14" height="470" fill="#22343C"/>
  <rect y="610" width="1200" height="190" fill="#C9A37C"/><g stroke="#B48C64" stroke-width="3">${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${640 + i * 20} H1200"/>`).join('')}</g>
</svg>
<svg class="kit-panneau kit-panneau--remblai" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <rect width="1200" height="800" fill="#DCEBEF"/>
  <rect x="0" y="120" width="230" height="490" fill="#F4EFE6"/><rect x="40" y="300" width="150" height="310" fill="#2B3B42"/><rect x="52" y="312" width="126" height="298" fill="#3E5560"/>
  <path d="M-10 230 H250 L230 290 H10 Z" fill="#9E1B32"/><path d="M10 290 q22 18 44 0 q22 18 44 0 q22 18 44 0 q22 18 44 0 q22 18 44 0 V290 Z" fill="#7F1528"/>
  <rect x="230" y="120" width="14" height="490" fill="#E3DDD1"/>
  <rect x="244" y="330" width="956" height="140" fill="#2E6E86"/><rect x="244" y="330" width="956" height="6" fill="#4F8BA0"/>
  <rect x="244" y="470" width="956" height="40" fill="#E6D6B8"/>
  <rect x="244" y="505" width="956" height="105" fill="#FFFFFF"/><g fill="#E3E8E6">${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 96 + 270}" y="525" width="40" height="70" rx="6"/>`).join('')}</g>
  ${[420, 820].map((x) => `<rect x="${x}" y="300" width="8" height="210" fill="#22343C"/><path d="M${x - 14} 300 h36 l-6 -22 h-24z" fill="#22343C"/><circle cx="${x + 4}" cy="300" r="9" fill="#F7D89A"/>`).join('')}
  <rect y="610" width="1200" height="190" fill="#E9E2D4"/><g stroke="#D6CDBB" stroke-width="3">${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 110} 610 L${i * 110 - 60} 800"/>`).join('')}</g>
</svg>
<svg class="kit-panneau kit-panneau--plage" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <rect width="1200" height="800" fill="#DCEBEF"/><circle cx="930" cy="170" r="62" fill="#F7D89A"/><circle cx="930" cy="170" r="96" fill="#F7D89A" opacity=".25"/>
  <rect y="330" width="1200" height="170" fill="#2E6E86"/><rect y="330" width="1200" height="6" fill="#4F8BA0"/>
  <g stroke="#F4F7F5" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M380 380 h70 M640 410 h90 M980 372 h60 M520 450 h50"/></g>
  <path class="kit-ecume" d="M0 488 C 150 470 300 505 450 486 S 750 470 900 490 S 1100 500 1200 484 V 520 H0Z" fill="#F4F7F5"/>
  <rect y="510" width="1200" height="290" fill="#E6D6B8"/>
  <path d="M0 505 H150 V528 H176 V552 H202 V576 H228 V610 H0Z" fill="#FFFFFF"/><path d="M150 528 H176 M176 552 H202 M202 576 H228" stroke="#E3DDD1" stroke-width="3"/>
  <g fill="#D7C39E">${Array.from({ length: 22 }, (_, i) => `<ellipse cx="${200 + ((i * 173) % 1000)}" cy="${560 + (i * 37) % 220}" rx="14" ry="3"/>`).join('')}</g>
  <g transform="translate(1040 420)"><path d="M0 0 v160" stroke="#22343C" stroke-width="5"/><path d="M-80 10 q80 -70 160 0 q-20 -10 -40 0 q-20 -12 -40 0 q-20 -12 -40 0 q-20 -10 -40 0z" fill="#9E1B32"/></g>
</svg>`);

const objets = brut(`
<svg class="kit-objets" viewBox="0 0 600 520" aria-hidden="true">
  <ellipse cx="300" cy="474" rx="200" ry="16" fill="#0E2A36" opacity=".12"/>
  <g class="kit-plaid"><path d="M70 430 H530 L585 500 H15 Z" fill="#1E2A30"/><g stroke-width="7"><path d="M90 438 H510" stroke="#9E1B32"/><path d="M62 470 H540" stroke="#F3F5F2" opacity=".85"/><path d="M50 486 H552" stroke="#9E1B32"/></g><path d="M15 500 H585 L580 508 H20Z" fill="#141D22"/><g stroke="#F3F5F2" stroke-width="2" opacity=".6"><path d="M20 508 v8 M60 508 v8 M100 508 v8 M500 508 v8 M540 508 v8 M580 508 v8"/></g></g>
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
  <g class="kit-eclats" fill="#F3D58A">${[[120, 250, 1], [480, 230, .8], [540, 380, .6], [70, 400, .7]].map(([x, y, k]) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5Z"/>`).join('')}</g>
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
    <p class="ouv-sur masque-ecran-bas" data-anime="gsap">${c.t('accueil.ouv.sur')}</p>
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
      ${c.media({ nom: a.image, alt: '', classe: 'assiette-media', sizes: '(max-width: 760px) 46vw, 23vw', ratio: '4 / 5', attrs: 'data-survol="incline" data-survol-force="5"' })}
      <h3>${a.nom}</h3>
      <p class="etiquette" data-effet="etiquettes"><span>${a.producteur}</span></p>
    </li>`)}
  </ul>
  <p class="conteneur bar-lien" data-anime>${c.lien('bar-a-manger', { classe: 'lien-fleche', texte: c.t('accueil.bar.lien') })}</p>
</section>

<section class="kit" id="kit" data-moment data-scene data-entete-cache data-choix="${k.bouteilles[0].id}" aria-labelledby="kit-titre">
  <div class="kit-cadre" data-collant data-plein-ecran>
    <div class="kit-decor" aria-hidden="true"><div class="kit-piste" data-effet="kit-de-plage">${decor}</div></div>
    <div class="kit-scene" aria-hidden="true">${objets}<p class="kit-etiquette"><span data-kit-nom>${k.bouteilles[0].court}</span><strong data-kit-prix>${k.bouteilles[0].prix}</strong></p></div>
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
        ${c.media({ nom: m.image, alt: m.nom + ', ' + m.domaine, classe: 'mer-media', sizes: '(max-width: 760px) 62vw, 22vw', ratio: '4 / 5', attrs: 'data-survol="incline" data-survol-force="6"' })}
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
        <div class="offrir-visuel offrir-visuel--cheque" data-visuel aria-hidden="true">
          <div class="mini-cheque" data-effet="cheque"><img src="/assets/images/logo-blanc-480.webp" alt="" width="240" height="81" loading="lazy"><span class="mini-cheque-titre">${c.t('extras.cc.carte')}</span><span class="mini-cheque-montant">${c.t('accueil.offrir.libre')}</span></div>
        </div>
        <h3>${c.t('accueil.offrir.cadeau')}</h3><p>${c.t('accueil.offrir.cadeauTexte')}</p>
        ${c.lien('extras', { ancre: 'carte-cadeau', classe: 'lien-fleche', texte: c.t('accueil.offrir.cadeauLien') })}
      </li>
      <li class="offrir-carte">
        <div class="offrir-visuel offrir-visuel--carte" data-visuel aria-hidden="true">
          <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" data-effet="livraison"><rect width="320" height="200" fill="#EFE8DA"/><path d="M0 200 V40 C 30 70 40 110 70 140 S 110 200 120 200 Z" fill="#2E6E86"/><path d="M0 40 C 30 70 40 110 70 140 S 110 200 120 200" stroke="#F4F7F5" stroke-width="4" fill="none"/>
            <path class="livraison-route" d="M84 150 C 140 150 170 100 210 90 S 260 60 272 54" stroke="#D6CDBB" stroke-width="10" fill="none" stroke-linecap="round"/>
            <path class="livraison-trait" d="M84 150 C 140 150 170 100 210 90 S 260 60 272 54" stroke="#0E3B4F" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" fill="none"/>
            <circle cx="84" cy="150" r="9" fill="#9E1B32" stroke="#FFFFFF" stroke-width="3"/><circle class="livraison-arrivee" cx="272" cy="54" r="9" fill="#0E3B4F" stroke="#FFFFFF" stroke-width="3"/>
            <g class="livraison-camion"><rect x="-13" y="-9" width="18" height="13" rx="2" fill="#9E1B32"/><rect x="5" y="-5" width="8" height="9" rx="2" fill="#0E3B4F"/><circle cx="-7" cy="6" r="3" fill="#0E2A36"/><circle cx="8" cy="6" r="3" fill="#0E2A36"/></g></svg>
          <span class="carte-nom carte-nom--sables">${c.t('extras.livr.sables')}</span><span class="carte-nom carte-nom--roche">${c.t('extras.livr.roche')}</span>
        </div>
        <h3>${c.t('accueil.offrir.livrer')}</h3><p>${c.t('accueil.offrir.livrerTexte')}</p>
        ${c.lien('extras', { ancre: 'livraison', classe: 'lien-fleche', texte: c.t('accueil.offrir.livrerLien') })}
      </li>
      <li class="offrir-carte">
        <div class="offrir-visuel">${c.media({ nom: 'salle', alt: c.s('accueil.copains.alt'), classe: 'offrir-media', sizes: '(max-width: 900px) 100vw, 30vw', cadrage: '35% 55%' })}</div>
        <h3>${c.t('accueil.offrir.priv')}</h3><p>${c.t('accueil.offrir.privTexte')}</p>
        ${c.lien('extras', { ancre: 'privatisation', classe: 'lien-fleche', texte: c.t('accueil.offrir.privLien') })}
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
      <ul class="venir-parkings" data-anime="cascade">
        <li><span class="acces-picto" aria-hidden="true">P</span>${c.t('accueil.venir.p1')}</li>
        <li><span class="acces-picto" aria-hidden="true">P</span>${c.t('accueil.venir.p2')}</li>
        <li><span class="acces-picto" aria-hidden="true">2</span>${c.t('accueil.venir.deux')}</li>
      </ul>
      <p data-anime><a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a> ${c.lien('contact', { ancre: 'venir', classe: 'lien-fleche', texte: c.t('accueil.venir.lien') })}</p>
    </div>
    <div class="venir-visuel">
      ${c.media({ nom: 'facade', alt: c.s('accueil.venir.facadeAlt'), classe: 'venir-facade', sizes: '(max-width: 900px) 100vw, 46vw', ratio: '1 / 1', cadrage: '50% 20%', attrs: 'data-fx="parallaxe"' })}
      <figure class="plan" data-effet="point-cave"><div class="plan-carte">
        <svg viewBox="0 0 300 170" role="img" aria-labelledby="plan-titre">
          <title id="plan-titre">${c.s('accueil.venir.schema')} : la cave sur le remblai, à côté du Casino des Atlantes, face à la Grande Plage</title>
          <rect width="300" height="170" fill="#EFE8DA"/>
          <path d="M0 0 H300 V48 C 220 58 140 52 70 60 S 20 66 0 64 Z" fill="#2E6E86"/>
          <path class="plan-ecume" d="M0 64 C 20 66 40 62 70 60 S 220 58 300 48" stroke="#F4F7F5" stroke-width="4" fill="none"/>
          <path d="M0 64 C 20 66 40 62 70 60 S 220 58 300 48 V82 C 220 90 140 86 70 94 S 20 98 0 96 Z" fill="#E6D6B8"/>
          <path class="plan-remblai" d="M0 104 C 70 100 150 94 220 90 S 280 84 300 82" stroke="#FFFFFF" stroke-width="10" fill="none" stroke-linecap="round"/>
          <rect x="176" y="106" width="62" height="34" rx="5" fill="#0E3B4F"/>
          <g class="plan-point"><circle class="plan-onde" cx="146" cy="112" r="9" fill="none" stroke="#9E1B32" stroke-width="3"/><circle cx="146" cy="112" r="9" fill="#9E1B32"/><circle cx="146" cy="112" r="3.5" fill="#FFFFFF"/></g>
        </svg>
        <span class="plan-nom plan-nom--plage">${c.t('accueil.venir.plage')}</span>
        <span class="plan-nom plan-nom--casino">${c.t('accueil.venir.casino')}</span>
        <span class="plan-nom plan-nom--cave">${c.t('accueil.venir.cave')}</span></div>
        <figcaption>${c.t('accueil.venir.schema')}</figcaption>
      </figure>
    </div>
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
