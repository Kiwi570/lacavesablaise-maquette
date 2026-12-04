/* Page 404 aux couleurs du client, avec son image. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  ${c.media({ nom: 'grok/page-404', alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-media', sizes: '100vw', cadrage: '40% 60%', attrs: 'data-fx="parallaxe"' })}
  <div class="introuvable-texte conteneur">
    <p class="introuvable-code" data-iris-centre>404</p>
    <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
    <p class="masque-ecran-bas" data-anime>${c.t('introuvable.texte')}</p>
    <p data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
    <p class="statut" data-info-cle data-statut><span class="statut-point" aria-hidden="true"></span><span data-statut-texte>${c.t('commun.statutDefaut')}</span></p>
  </div>
</section>
`;
