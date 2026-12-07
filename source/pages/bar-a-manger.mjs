/* Bar à manger : ouverture scindée (photo de terrasse en arche), la carte en huit assiettes, les producteurs, au verre, bande courte. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'bar-a-manger', fichier: 'bar-a-manger', imagePartage: 'planche-terrasse-1200.webp' };

export default (c) => {
  const b = c.donnees.bar;
  return html`
<section class="pi-ouv pi-ouv--bar" id="debut">
  <div class="pi-ouv-texte">
    <p class="surtitre" data-anime>${c.t('bar.ouv.sur')}</p>
    <h1 data-anime="lignes">${c.tb('bar.ouv.titre')}</h1>
    <p class="pi-ouv-intro masque-ecran-bas" data-anime>${c.t('bar.ouv.texte')}</p>
    <p class="pi-actions" data-anime>${c.lien('contact', { ancre: 'reserver', classe: 'bouton', texte: c.t('bar.ouv.action'), attrs: 'data-action-principale data-survol="magnetique"' })} <a class="bouton bouton--clair" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    <p class="statut" data-info-cle data-anime data-statut><span class="statut-point" aria-hidden="true"></span><span data-statut-texte>${c.t('commun.statutDefaut')}</span></p>
    <ul class="bar-prod masque-ecran-bas" aria-label="${c.s('bar.prod.titre')}" data-anime="cascade">${['vc', 'ls', 'be', 'cg'].map((k) => html`<li>${c.t('bar.prod.' + k)}</li>`)}</ul>
  </div>
  <div class="arche" data-iris-centre>
    ${c.media({ nom: 'planche-terrasse', alt: c.s('bar.ouv.alt'), priorite: true, classe: 'arche-media', sizes: '(max-width: 760px) 70vw, 34vw', cadrage: '50% 60%', attrs: 'data-fx="parallaxe"' })}
  </div>
</section>

<section class="carte-bar" id="carte">
  <div class="conteneur">
    <p class="surtitre" data-anime>${c.t('bar.carte.sur')}</p>
    <h2 data-anime="lignes">${c.t('bar.carte.titre')}</h2>
    <p class="carte-bar-texte" data-anime>${c.t('bar.carte.texte')}</p>
    <ol class="carte-liste" data-anime="cascade">
      ${b.assiettes.map((a, i) => html`<li class="plat">
        ${c.media({ nom: a.image, alt: '', classe: 'plat-media', sizes: '(max-width: 760px) 40vw, 18vw', ratio: '4 / 5' })}
        <div class="plat-texte">
          <p class="plat-num">${String(i + 1).padStart(2, '0')}</p>
          <h3>${a.nom}</h3>
          <p>${a.texte}</p>
          ${a.jauge ? html`<p class="jauge" data-effet="jauge-soupe"><span class="jauge-barre" style="--j:${a.jauge / 100}"><span></span></span><span class="jauge-texte">${a.jauge} % ${c.t('bar.carte.jauge')}</span></p>` : html`<p class="plat-prod">${a.producteur}</p>`}
        </div>
      </li>`)}
    </ol>
    <p class="carte-allergenes" data-anime>${c.t('bar.carte.allergenes')}</p>
  </div>
</section>

<section class="producteurs" id="producteurs">
  <div class="conteneur producteurs-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('bar.prod.sur')}</p>
      <h2 data-anime="lignes">${c.t('bar.prod.titre')}</h2>
      <ul class="prod-liste" data-anime="cascade">
        <li><div class="prod-tete"><h3>${c.t('bar.prod.vc')}</h3><span class="matin" data-effet="lever-du-jour" aria-hidden="true"><span class="matin-soleil"></span><span class="matin-mer"></span></span></div><p>${c.t('bar.prod.vcTexte')}</p></li>
        <li><h3>${c.t('bar.prod.ls')}</h3><p>${c.t('bar.prod.lsTexte')}</p></li>
        <li><h3>${c.t('bar.prod.be')}</h3><p>${c.t('bar.prod.beTexte')}</p></li>
        <li><h3>${c.t('bar.prod.cg')}</h3><p>${c.t('bar.prod.cgTexte')}</p></li>
      </ul>
    </div>
    ${c.media({ nom: 'terrasse', alt: c.s('bar.prod.alt'), classe: 'producteurs-media', sizes: '(max-width: 760px) 100vw, 45vw', ratio: '4 / 5', cadrage: '40% 55%', attrs: 'data-anime="rideau"' })}
  </div>
</section>

<section class="verre" id="verre">
  <div class="conteneur verre-grille">
    ${c.media({ nom: 'salle', alt: c.s('accueil.copains.alt'), classe: 'verre-media', sizes: '(max-width: 760px) 100vw, 55vw', ratio: '16 / 10', attrs: 'data-fx="zoom"' })}
    <div>
      <h2 data-anime="lignes">${c.t('bar.verre.titre')}</h2>
      <p data-anime>${c.t('bar.verre.texte')}</p>
      <p data-anime>${c.lien('cave', { classe: 'lien-fleche', texte: c.t('bar.verre.lien') })}</p>
    </div>
  </div>
</section>

<section class="bande" id="fin">
  <div class="conteneur bande-grille">
    <svg class="parasol" viewBox="0 0 120 110" aria-hidden="true" data-effet="parasol"><path d="M60 30 V104 M44 104 h32" stroke="#0E3B4F" stroke-width="4" stroke-linecap="round"/><path class="parasol-toile" d="M8 44 C 20 18 40 8 60 8 S 100 18 112 44 C 100 38 92 40 86 46 C 78 38 68 38 60 46 C 52 38 42 38 34 46 C 28 40 20 38 8 44 Z" fill="#9E1B32"/></svg>
    <h2 data-anime="lignes">${c.t('bar.fin.titre')}</h2>
    <p data-anime>${c.t('bar.fin.texte')}</p>
    <p data-anime>${c.lien('contact', { ancre: 'reserver', classe: 'bouton', texte: c.t('bar.fin.action') })}</p>
  </div>
</section>
`;
};
