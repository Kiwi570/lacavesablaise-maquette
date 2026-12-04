/* La cave (page de catégorie) : ouverture typographique puis bandeau de casiers, catalogue filtrable, panier en tiroir simulé, sac cadeau. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'cave', fichier: 'cave', imagePartage: 'mer-epc-brut-900.webp' };

const bouteille = (type) => brut(`<svg class="bt-dessin bt-dessin--${type}" viewBox="0 0 80 200" aria-hidden="true"><path d="M33 10 h14 v34 c0 10 15 14 15 30 v108 c0 5 -4 8 -9 8 h-26 c-5 0 -9 -3 -9 -8 v-108 c0 -16 15 -20 15 -30z"/><rect x="24" y="112" width="32" height="40" rx="2"/></svg>`);

export default (c) => {
  const k = c.donnees.cave;
  const nomType = Object.fromEntries(k.types), nomRegion = Object.fromEntries(k.regions);
  return html`
<section class="pi-ouv pi-ouv--cave" id="debut">
  <div class="conteneur">
    <p class="surtitre" data-anime>${c.t('cave.ouv.sur')}</p>
    <h1 class="cave-titre" data-anime="lignes" data-iris-centre>${c.t('cave.ouv.titre')}</h1>
    <div class="cave-ouv-bas">
      <p class="pi-ouv-intro masque-ecran-bas" data-anime>${c.t('cave.ouv.texte')}</p>
      <div data-anime>
        <p class="pi-actions"><a class="bouton" href="#catalogue" data-action-principale data-survol="magnetique">${c.t('cave.ouv.action')}</a></p>
        <p class="cave-info" data-info-cle>${c.t('cave.ouv.info')}</p>
      </div>
    </div>
  </div>
  ${c.media({ nom: 'grok/cave-bandeau', alt: c.s('cave.ouv.alt'), classe: 'cave-bandeau', sizes: '100vw', cadrage: '50% 55%', priorite: true, attrs: 'data-fx="parallaxe"' })}
</section>

<section class="catalogue" id="catalogue" data-catalogue>
  <div class="conteneur">
    <div class="cat-tete">
      <h2 data-anime="lignes">${c.t('cave.cat.titre')}</h2>
      <p class="cat-compte" aria-live="polite"><strong data-compte>${k.produits.length}</strong> ${c.t('cave.cat.compte')}</p>
    </div>
    <div class="filtres" data-anime>
      <label class="recherche"><span class="visuellement-cache">${c.t('cave.cat.recherche')}</span><input type="search" data-recherche placeholder="${c.s('cave.cat.recherche')}" autocomplete="off"></label>
      <div class="filtre-groupe" role="group" aria-label="${c.s('cave.cat.type')}">
        <button type="button" class="puce" data-filtre="type" data-valeur="" aria-pressed="true">${c.t('cave.cat.tous')}</button>
        ${k.types.map(([v, n]) => html`<button type="button" class="puce" data-filtre="type" data-valeur="${v}" aria-pressed="false">${n}</button>`)}
      </div>
      <div class="filtre-groupe" role="group" aria-label="${c.s('cave.cat.prix')}">
        ${k.prix.map(([v, n]) => html`<button type="button" class="puce" data-filtre="prix" data-valeur="${v}" aria-pressed="false">${n}</button>`)}
        <button type="button" class="puce puce--vendee" data-filtre="region" data-valeur="vendee" aria-pressed="false">${c.t('cave.cat.vendee')}</button>
        <label class="bascule"><input type="checkbox" data-stock> ${c.t('cave.cat.stock')}</label>
      </div>
      <label class="region-choix"><span>${c.t('cave.cat.region')}</span>
        <select data-region><option value="">${c.t('cave.cat.tous')}</option>${k.regions.map(([v, n]) => html`<option value="${v}">${n}</option>`)}</select>
      </label>
    </div>
    <ul class="produits" data-produits>
      ${[...k.produits].sort((a, b) => (a.image ? 0 : 1) - (b.image ? 0 : 1)).map((p) => html`<li class="produit" data-type="${p.type}" data-region="${p.region}" data-prix="${p.prix}" data-statut="${p.statut}" data-id="${p.id}" data-texte="${(p.appellation + ' ' + p.domaine + ' ' + p.cuvee).toLowerCase()}">
        <div class="produit-visuel">${p.image ? c.media({ nom: p.image, alt: '', classe: 'produit-media', sizes: '(max-width: 760px) 46vw, 18vw', ratio: '4 / 5' }) : bouteille(p.type)}
          ${p.region === 'vendee' ? html`<span class="produit-vendee">${c.t('cave.cat.vendee')}</span>` : ''}</div>
        <p class="produit-app">${p.appellation}${p.region && p.region !== 'vendee' && !p.appellation.toLowerCase().includes(nomRegion[p.region].toLowerCase().split(' ')[0]) ? html` · ${nomRegion[p.region]}` : ''}</p>
        <h3 class="produit-nom">${p.cuvee || p.domaine}${p.cuvee ? html`<small>${p.domaine}</small>` : ''}</h3>
        <p class="produit-bas"><span class="produit-prix" data-prix>${p.prixTexte}</span><span class="produit-statut produit-statut--${p.statut}">${c.t('cave.cat.' + p.statut)}</span></p>
        ${p.statut !== 'rupture' ? html`<button type="button" class="produit-ajout" data-ajout aria-label="${c.s('cave.cat.ajouter')} : ${p.appellation} ${p.cuvee || p.domaine}">${c.t('cave.cat.ajouter')}</button>` : ''}
      </li>`)}
    </ul>
    <p class="cat-vide" data-vide hidden>${c.t('cave.cat.aucun')} <button type="button" class="lien-bouton" data-reinit>${c.t('cave.cat.reinit')}</button></p>
    <p class="cat-demo">${c.t('cave.cat.demo')}</p>
  </div>
</section>

<section class="cadeau-bande" id="offrir">
  <div class="conteneur cadeau-grille">
    ${c.media({ nom: 'rayons', alt: c.s('cave.cadeau.alt'), classe: 'cadeau-media', sizes: '(max-width: 760px) 100vw, 40vw', ratio: '4 / 5', cadrage: '50% 60%', attrs: 'data-anime="rideau"' })}
    <div>
      <p class="surtitre" data-anime>${c.t('cave.cadeau.sur')}</p>
      <h2 data-anime="lignes">${c.t('cave.cadeau.titre')}</h2>
      <p data-anime>${c.t('cave.cadeau.texte')}</p>
      <svg class="sac" viewBox="0 0 160 120" aria-hidden="true" data-effet="sac-cadeau"><path class="sac-anse" d="M58 40 c0 -26 44 -26 44 0" fill="none" stroke="#0E3B4F" stroke-width="5" stroke-linecap="round"/><path d="M36 40 h88 l10 74 h-108z" fill="#9E1B32"/><path class="sac-bt" d="M74 10 h12 v18 c0 6 8 8 8 16 v30 h-28 v-30 c0 -8 8 -10 8 -16z" fill="#1F3B2C"/></svg>
      <p data-anime>${c.lien('extras', { ancre: 'carte-cadeau', classe: 'lien-fleche', texte: c.t('cave.cadeau.lien') })}</p>
    </div>
  </div>
</section>

<div class="panier" id="panier" data-panier role="dialog" aria-modal="true" aria-labelledby="panier-titre" data-recouvrement hidden>
  <div class="panier-fond" data-panier-fermer></div>
  <div class="panier-tiroir">
    <div class="panier-tete"><h2 id="panier-titre">${c.t('cave.panier.titre')}</h2><button type="button" class="panier-x" data-panier-fermer aria-label="${c.s('cave.panier.fermer')}">×</button></div>
    <ul class="panier-liste" data-panier-liste></ul>
    <p class="panier-vide" data-panier-vide>${c.t('cave.panier.vide')}</p>
    <label class="bascule"><input type="checkbox" data-panier-cadeau> ${c.t('cave.panier.cadeau')}</label>
    <fieldset class="panier-mode"><legend class="visuellement-cache">Mode</legend>
      <label><input type="radio" name="mode" value="retrait" checked> ${c.t('cave.panier.retrait')}</label>
      <label><input type="radio" name="mode" value="livraison"> ${c.t('cave.panier.livraison')}</label>
    </fieldset>
    <p class="panier-total"><span>${c.t('cave.panier.total')}</span> <strong data-panier-total data-prix>0,00 €</strong></p>
    <button type="button" class="bouton panier-commander" data-panier-commander>${c.t('cave.panier.commander')}</button>
    <p class="panier-msg" data-panier-msg role="status" hidden>${c.t('cave.panier.simule')}</p>
    <p class="panier-evin">${c.t('cave.panier.evin')}</p>
  </div>
</div>
<p class="visuellement-cache" aria-live="polite" data-annonce></p>
`;
};
