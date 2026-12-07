/* La Cave Sablaise · effets propres au client. Le socle gère l'ouverture, les transitions, l'en-tête, le menu,
   les boucles, les mesures et la bibliothèque d'effets. Chaque effet propre porte data-effet="nom-du-plan".
   Plan : kit-de-plage (le moment), houle, etiquettes, maree, tchin, livraison, point-cave, soleil,
   et sur les pages intérieures : jauge-soupe, envol-panier, kit-coche, carte-cadeau, calendrier-jours. */
import { demarrer, versObjet, etat } from './socle/index.js?v=3';
import { initPages } from './pages.js?v=3';
import { statutDuJour } from './statut.js?v=3';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const borne = (x) => Math.min(1, Math.max(0, x));
const segment = (p, a, b) => borne((p - a) / (b - a));
const sortieDouce = (x) => 1 - Math.pow(1 - x, 3);
const rebond = (x) => { const c1 = 1.70158, c3 = c1 + 1; return x <= 0 ? 0 : 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const ordinateur = () => window.matchMedia('(min-width: 761px)').matches;

/* ---------- Statut d'ouverture : une seule fonction, à l'heure de Paris ----------
   Fermé le lundi ; mardi ouvert seulement pendant les vacances scolaires (zone B) connues ; mercredi à dimanche dès 11 h.
   Aucune heure de fermeture (variable selon les réservations). Mardi hors vacances : pas de statut, le texte par défaut reste. */
function poserStatuts() {
  const s = statutDuJour();
  if (!s) return;
  $$('[data-statut]').forEach((el) => {
    const t = $('[data-statut-texte]', el);
    if (t) t.textContent = s.texte.replace(/ ([:;!?])/g, ' $1');
    el.classList.toggle('ferme', s.ferme);
  });
}

/* ---------- LE MOMENT : le kit de plage ---------- */
function kitDePlage() {
  const kit = $('#kit');
  if (!kit || !gsap || !ST()) return;
  const lien = $('[data-kit-lien]', kit);
  const elements = $$('.kit-liste li', kit);
  const poser = (v) => Object.entries(v).forEach(([k, x]) => kit.style.setProperty(`--${k}`, x.toFixed(4)));
  /* Choix de la bouteille : vrai bouton, le kit garde son avancement. */
  $$('.kit-bouton', kit).forEach((b) => b.addEventListener('click', () => {
    kit.dataset.choix = b.dataset.bouteille;
    const nom = $('[data-kit-nom]', kit), prix = $('[data-kit-prix]', kit);
    if (nom) nom.textContent = b.querySelector('.kit-bouton-nom').firstChild.textContent.trim();
    if (prix) prix.textContent = b.querySelector('.kit-bouton-prix').textContent;
    $$('.kit-bouton', kit).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    if (lien) lien.href = lien.href.replace(/bouteille=[^&#]*/, `bouteille=${b.dataset.bouteille}`);
    gsap.fromTo(kit, { '--bt': 0.3 }, { '--bt': 1, duration: 0.6, ease: 'back.out(2)' });
  }));
  const maj = (p) => {
    const q = segment(p, 0.03, 1);           // zone morte de 3 % au début (leçon socle)
    const v = {
      trajet: sortieDouce(segment(q, 0.04, 0.86)),
      sac: rebond(segment(q, 0.08, 0.28)),
      verres: rebond(segment(q, 0.30, 0.46)),
      tire: sortieDouce(segment(q, 0.42, 0.56)),
      plaid: sortieDouce(segment(q, 0.58, 0.76)),
      photo: sortieDouce(segment(q, 0.82, 0.94)),
    };
    v.eclats = segment(q, 0.76, 0.84);
    poser(v);
    const seuils = [v.sac, v.verres, v.tire, v.plaid];
    elements.forEach((li, i) => li.classList.toggle('coche-ok', seuils[i] > 0.92));
  };
  maj(0);
  ST().create({ trigger: kit, start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true, onUpdate: (s) => maj(s.progress), onRefresh: (s) => maj(s.progress) });
  /* La bouteille monte quand la scène arrive. */
  gsap.fromTo(kit, { '--bt': 0 }, { '--bt': 1, ease: 'none', scrollTrigger: { trigger: kit, start: 'top 85%', end: 'top 15%', scrub: 0.5 } });
}

/* ---------- La cave face à la mer : la rangée glisse et les bouteilles roulent comme sur la houle ---------- */
function maree() {
  const sec = $('.mer'), piste = $('.mer-piste'), rangee = $('.mer-rangee');
  if (!sec || !piste || !gsap || !ST()) return;
  const cartes = $$('.mer-carte', piste);
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px)', () => {
    rangee.removeAttribute('tabindex'); rangee.removeAttribute('role');
    let course = 0;
    const mesurer = () => { course = Math.max(0, piste.scrollWidth - rangee.clientWidth); };
    const setX = gsap.quickSetter(piste, 'x', 'px');
    const setY = cartes.map((c) => gsap.quickSetter(c, 'y', 'px'));
    /* La rangée reste posée (première bouteille alignée sous le titre) tant qu'elle n'est pas bien entrée,
       glisse ensuite à peu près à la vitesse du défilement, et montre la dernière bouteille en entier avant de sortir. */
    const st = ST().create({
      trigger: rangee, start: 'top 75%', end: 'bottom 35%', scrub: 0.6, invalidateOnRefresh: true,
      onRefreshInit: mesurer,
      onUpdate: (s) => { setX(-course * s.progress); setY.forEach((f, i) => f(Math.sin(s.progress * Math.PI * 3 + i * 0.9) * 14)); },
    });
    return () => { st.kill(); gsap.set([piste, ...cartes], { clearProps: 'transform' }); rangee.setAttribute('tabindex', '0'); rangee.setAttribute('role', 'region'); };
  });
  mm.add('(max-width: 760px)', () => {
    /* Téléphone : la rangée défile au doigt ; les bouteilles arrivent une à une, comme portées par une vague. */
    const t = gsap.fromTo(cartes, { y: 40, rotation: -3 }, { y: 0, rotation: 0, duration: 0.9, stagger: 0.08, ease: 'back.out(1.8)', scrollTrigger: { trigger: sec, start: 'top 75%' } });
    return () => t.kill();
  });
}

/* ---------- Petites animations de l'accueil ---------- */
function etiquettes() {
  const sec = $('.bar'), tags = $$('.bar .etiquette');
  if (!sec || !tags.length || !gsap || !ST()) return;
  gsap.set(tags, { rotation: -16, transformOrigin: '18px 50%' });
  ST().create({ trigger: sec, start: 'top 60%', onEnter: () => gsap.to(tags, { rotation: 0, duration: 1.4, stagger: 0.07, ease: 'elastic.out(1.1, 0.35)' }) });
  tags.forEach((t) => t.closest('.assiette').addEventListener('pointerenter', () => gsap.fromTo(t, { rotation: -8 }, { rotation: 0, duration: 1, ease: 'elastic.out(1.2, 0.3)' })));
}
function tchin() {
  const sec = $('.copains'), v = $('.copains-verres'), mots = $$('.copains-mot');
  if (!sec || !v || !gsap || !ST()) return;
  gsap.set(v, { '--tchin': -0.6, '--eclat': 0 });
  gsap.set(mots, { yPercent: 40, opacity: 0 });
  ST().create({ trigger: sec, start: 'top 65%', onEnter: () => {
    gsap.to(mots, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.18, ease: 'back.out(1.6)' });
    gsap.timeline({ delay: 0.5 }).to(v, { '--tchin': 1, duration: 0.45, ease: 'power2.in' }).to(v, { '--eclat': 1, duration: 0.35, ease: 'back.out(3)' }).to(v, { '--tchin': 0.7, duration: 0.5, ease: 'power2.out' }, '<');
  } });
}
function livraison() {
  const svg = $('[data-effet="livraison"]');
  if (!svg || !gsap || !ST()) return;
  const t = $('.livraison-trait', svg), arrivee = $('.livraison-arrivee', svg), camion = $('.livraison-camion', svg);
  const pts = [];
  const calculer = () => { const L = t.getTotalLength(); for (let i = 0; i <= 40; i++) { const p = t.getPointAtLength((L * i) / 40); pts.push([p.x, p.y]); } };
  const o = { k: 0 };
  const placer = () => { if (!pts.length) calculer(); const p = pts[Math.round(o.k * 40)]; camion.setAttribute('transform', `translate(${p[0]} ${p[1] - 6})`); };
  camion.setAttribute('transform', 'translate(84 144)');
  gsap.set(arrivee, { scale: 0.3, transformOrigin: '50% 50%' });
  ST().create({ trigger: svg.closest('section'), start: 'top 60%', onEnter: () => gsap.timeline()
    .to(o, { k: 1, duration: 2.2, ease: 'power1.inOut', onUpdate: placer })
    .to(arrivee, { scale: 1, duration: 0.5, ease: 'back.out(3)' }, '-=.3') });
  /* Le chèque cadeau se redresse en arrivant. */
  const cheque = $('[data-effet="cheque"]');
  if (cheque) { gsap.set(cheque, { '--penche': -14 }); ST().create({ trigger: svg.closest('section'), start: 'top 60%', onEnter: () => gsap.to(cheque, { '--penche': -4, duration: 1.2, ease: 'elastic.out(1, .45)' }) }); }
}
function pointCave() {
  const fig = $('[data-effet="point-cave"]');
  if (!fig || !gsap || !ST()) return;
  const point = $('.plan-point', fig), onde = $('.plan-onde', fig), remblai = $('.plan-remblai', fig);
  const L = 600;
  gsap.set(remblai, { strokeDasharray: L, strokeDashoffset: L });
  gsap.set(point, { y: -60, opacity: 0 });
  onde.setAttribute('data-ephemere', '');
  ST().create({ trigger: fig, start: 'top 70%', onEnter: () => gsap.timeline()
    .to(remblai, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' })
    .to(point, { y: 0, opacity: 1, duration: 0.7, ease: 'bounce.out' }, '-=.3')
    .fromTo(onde, { scale: 1, opacity: 1 }, { scale: 3.2, opacity: 0, duration: 1.1, ease: 'power2.out', repeat: 2 }, '-=.1') });
}
function soleil() {
  const sec = $('.appel'), s = $('.appel-soleil');
  if (!sec || !s || !gsap || !ST()) return;
  gsap.fromTo(s, { '--couche': 0 }, { '--couche': 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom bottom', scrub: 0.5 } });
}

/* ---------- Intro : le logo rond se pose, l'horizon se trace, puis le logo glisse jusqu'à la pastille ---------- */
const lignesOuv = '.ouv-ligne';
const autresOuv = '.ouv-sur, .ouv-intro, .ouv-actions, .ouv-statut';
function entreeOuverture(tl, t0) {
  if (!$(lignesOuv)) return;
  tl.call(() => $$('.ouv [data-anime="gsap"]').forEach((e) => e.classList.add('vu')), null, t0);
  tl.fromTo(lignesOuv, { y: 0, yPercent: 110, opacity: 1 }, { y: 0, yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, t0)
    .fromTo(autresOuv, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out' }, t0 + 0.12);
}

demarrer({
  preparer() {
    poserStatuts();
    kitDePlage();
    maree();
    etiquettes();
    tchin();
    livraison();
    pointCave();
    soleil();
    initPages({ gsap, ST, $, $$ });
  },
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-logo', { scale: 0.6, rotation: -30, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.55, ease: 'back.out(1.8)' }, 0)
      .fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.6 }, 0.2)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.3 }, 0.85);
    versObjet(tl, { a: 1.0 });
    entreeOuverture(tl, 1.5);
    if (!$(lignesOuv)) tl.call(() => { $$('[data-anime="gsap"]').forEach((e) => e.classList.add('vu')); }, null, 1.5);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    $$('[data-anime="gsap"]').forEach((e) => e.classList.add('vu'));
    gsap.set([lignesOuv, autresOuv].join(','), { clearProps: 'transform,opacity' });
  },
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline({ delay: 0.12 });
    entreeOuverture(tl, 0);
  },
});

export { etat };
