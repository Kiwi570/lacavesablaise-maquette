/* Effets et outils des pages intérieures : bar à manger (jauge-soupe, lever-du-jour), cave (catalogue, panier, envol,
   sac-cadeau), extras (kit-coche, route, carte-cadeau), contact (calendrier-jours, enveloppe). */
import { suivre, lacher } from './socle/index.js?v=3';
import { statutDuJour } from './statut.js?v=3';

const CLE = 'lcs-panier';
const euros = (n) => n.toFixed(2).replace('.', ',') + ' €';
const sansAccents = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const racine = (s) => sansAccents(s).split(/[^a-z0-9]+/).filter(Boolean).map((m) => m.replace(/(s|x)$/, ''));

/* ---------- Panier : une seule source (localStorage), identique dans tous les onglets ---------- */
function lirePanier() {
  try {
    const v = JSON.parse(localStorage.getItem(CLE) || '[]');
    if (!Array.isArray(v)) throw new Error('panier');
    return v.filter((x) => x && typeof x.id === 'string' && typeof x.prix === 'number' && x.qte > 0 && x.qte < 100);
  } catch { try { localStorage.removeItem(CLE); } catch { /* stockage absent */ } return []; }
}
function ecrirePanier(p) { try { localStorage.setItem(CLE, JSON.stringify(p)); } catch { /* stockage absent */ } }
export function ajouterAuPanier(article) {
  const p = lirePanier();
  const x = p.find((a) => a.id === article.id);
  if (x) x.qte += article.qte || 1; else p.push({ ...article, qte: article.qte || 1 });
  ecrirePanier(p);
  document.dispatchEvent(new CustomEvent('panier'));
}

function panier(g) {
  const { gsap, $, $$ } = g;
  const boite = $('[data-panier]'), boutons = $$('[data-panier-ouvrir]');
  if (!boite || !boutons.length) return;
  let bouton = boutons[0];
  const liste = $('[data-panier-liste]', boite), vide = $('[data-panier-vide]', boite), total = $('[data-panier-total]', boite);
  const cadeau = $('[data-panier-cadeau]', boite), msg = $('[data-panier-msg]', boite), nbs = $$('[data-panier-nb]');
  const rendre = () => {
    const p = lirePanier();
    liste.replaceChildren(...p.map((a) => {
      const li = document.createElement('li'); li.className = 'panier-ligne';
      li.innerHTML = '<p><strong></strong><br><span></span></p><div class="panier-qte"><button type="button" data-m aria-label="Un de moins">−</button><span></span><button type="button" data-p aria-label="Un de plus">+</button></div>';
      li.querySelector('strong').textContent = a.nom;
      li.querySelector('p span').textContent = euros(a.prix);
      li.querySelector('.panier-qte span').textContent = a.qte;
      li.querySelector('[data-m]').addEventListener('click', () => { const q = lirePanier(); const x = q.find((y) => y.id === a.id); if (x) x.qte -= 1; ecrirePanier(q.filter((y) => y.qte > 0)); rendre(); });
      li.querySelector('[data-p]').addEventListener('click', () => { const q = lirePanier(); const x = q.find((y) => y.id === a.id); if (x) x.qte += 1; ecrirePanier(q); rendre(); });
      return li;
    }));
    const n = p.reduce((s, a) => s + a.qte, 0);
    const t = p.reduce((s, a) => s + a.qte * a.prix, 0) + (cadeau.checked && n ? 1 : 0);
    vide.hidden = n > 0; total.textContent = euros(t); nbs.forEach((x) => { x.textContent = n; });
  };
  let retour = null;
  const ouvrir = () => {
    retour = document.activeElement; boite.hidden = false; boutons.forEach((b) => b.setAttribute('aria-expanded', 'true')); msg.hidden = true;
    document.documentElement.classList.add('defilement-bloque'); suivre(boite);
    gsap && gsap.fromTo($('.panier-tiroir', boite), { xPercent: 100 }, { xPercent: 0, duration: 0.45, ease: 'power3.out' });
    $('.panier-x', boite).focus();
  };
  const fermer = () => {
    boite.hidden = true; boutons.forEach((b) => b.setAttribute('aria-expanded', 'false'));
    document.documentElement.classList.remove('defilement-bloque'); lacher(boite);
    (retour || bouton).focus();
  };
  boutons.forEach((b) => b.addEventListener('click', (e) => { bouton = e.currentTarget; ouvrir(); }));
  $$('[data-panier-fermer]', boite).forEach((b) => b.addEventListener('click', fermer));
  boite.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); fermer(); }
    if (e.key === 'Tab') {
      const f = $$('button, input, [href]', $('.panier-tiroir', boite)).filter((x) => !x.hidden && x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  cadeau.addEventListener('change', rendre);
  $('[data-panier-commander]', boite).addEventListener('click', (e) => {
    if (!lirePanier().length) return;
    e.currentTarget.disabled = true;
    ecrirePanier([]); rendre(); msg.hidden = false;
    setTimeout(() => { e.currentTarget.disabled = false; }, 1200);
  });
  window.addEventListener('storage', (e) => { if (e.key === CLE) rendre(); });
  document.addEventListener('panier', rendre);
  rendre();
}

/* ---------- Catalogue filtrable : filtres gardés dans l'adresse, recherche sans accents ni pluriels ---------- */
function catalogue(g) {
  const { gsap, ST, $, $$ } = g;
  const cat = $('[data-catalogue]');
  if (!cat) return;
  const produits = $$('.produit', cat), compte = $('[data-compte]', cat), vide = $('[data-vide]', cat);
  const recherche = $('[data-recherche]', cat), stock = $('[data-stock]', cat), region = $('[data-region]', cat);
  const etat = { type: '', prix: '', region: '', q: '', stock: false };
  const u = new URLSearchParams(location.search);
  ['type', 'prix', 'region', 'q'].forEach((k) => { if (u.get(k)) etat[k] = u.get(k); });
  etat.stock = u.get('stock') === '1';
  const appliquer = (deplacer) => {
    const mots = racine(etat.q);
    let n = 0;
    produits.forEach((p) => {
      const d = p.dataset, prix = +d.prix;
      const okPrix = !etat.prix || (etat.prix === '-10' ? prix < 10 : etat.prix === '10-20' ? prix >= 10 && prix <= 20 : prix > 20);
      const texte = racine(d.texte).join(' ');
      const ok = (!etat.type || d.type === etat.type) && okPrix && (!etat.region || d.region === etat.region)
        && (!etat.stock || d.statut === 'disponible') && mots.every((m) => texte.includes(m));
      p.classList.toggle('masque', !ok); if (ok) n++;
    });
    compte.textContent = n; vide.hidden = n > 0;
    $$('[data-filtre]', cat).forEach((b) => b.setAttribute('aria-pressed', String(etat[b.dataset.filtre] === b.dataset.valeur)));
    region.value = etat.region; stock.checked = etat.stock; recherche.value = etat.q;
    const q = new URLSearchParams();
    ['type', 'prix', 'region', 'q'].forEach((k) => etat[k] && q.set(k, etat[k]));
    if (etat.stock) q.set('stock', '1');
    history.replaceState(history.state, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash);
    if (gsap) gsap.fromTo(produits.filter((p) => !p.classList.contains('masque')).slice(0, 12), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.025, clearProps: 'opacity,transform' });
    ST() && ST().refresh();
    if (deplacer) { const r = cat.getBoundingClientRect(); if (r.top < 0) window.scrollTo({ top: window.scrollY + r.top - 80 }); }
  };
  $$('button[data-filtre]', cat).forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.filtre; etat[k] = etat[k] === b.dataset.valeur && b.dataset.valeur ? '' : b.dataset.valeur; appliquer(true);
  }));
  region.addEventListener('change', () => { etat.region = region.value; appliquer(true); });
  stock.addEventListener('change', () => { etat.stock = stock.checked; appliquer(true); });
  let t; recherche.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { etat.q = recherche.value.trim(); appliquer(false); }, 180); });
  $('[data-reinit]', cat).addEventListener('click', () => { Object.assign(etat, { type: '', prix: '', region: '', q: '', stock: false }); appliquer(true); });
  if (location.search) appliquer(false);
  /* Une bouteille au hasard : le dé roule, la page descend jusqu'à la bouteille tirée, qui s'illumine. */
  const hasard = $('[data-hasard]', cat);
  if (hasard) hasard.addEventListener('click', () => {
    let choix = produits.filter((p) => !p.classList.contains('masque') && p.dataset.statut === 'disponible');
    if (!choix.length) { Object.assign(etat, { type: '', prix: '', region: '', q: '', stock: false }); appliquer(false); choix = produits.filter((p) => p.dataset.statut === 'disponible'); }
    const p = choix[Math.floor(Math.random() * choix.length)];
    hasard.classList.remove('roule'); void hasard.offsetWidth; hasard.classList.add('roule');
    produits.forEach((x) => x.classList.remove('tire'));
    const annonce = $('[data-annonce]');
    if (annonce) annonce.textContent = `Bouteille tirée au hasard : ${$('.produit-app', p).textContent} ${$('.produit-nom', p).textContent}, ${$('.produit-prix', p).textContent}.`;
    const finir = () => { p.classList.add('tire'); if (gsap) gsap.fromTo(p, { scale: 0.94 }, { scale: 1, duration: 0.7, ease: 'elastic.out(1.1, .4)', clearProps: 'transform' }); };
    if (!gsap) { p.scrollIntoView({ block: 'center' }); finir(); return; }
    const o = { y: window.scrollY };
    gsap.to(o, { y: '+=1', duration: 0.9, ease: 'power2.inOut', onUpdate() {
      const cible = window.scrollY + p.getBoundingClientRect().top - window.innerHeight * 0.3;
      window.scrollTo(0, o.y + (cible - o.y) * this.progress());
    }, onComplete: finir });
  });
  /* Ajout au panier : la bouteille s'envole jusqu'au bouton du panier. */
  const annonce = $('[data-annonce]');
  $$('[data-ajout]', cat).forEach((b) => b.addEventListener('click', () => {
    const p = b.closest('.produit');
    const nom = `${$('.produit-app', p).textContent.split(' · ')[0]} ${$('.produit-nom', p).firstChild.textContent}`.trim();
    ajouterAuPanier({ id: p.dataset.id, nom, prix: +p.dataset.prix });
    if (annonce) annonce.textContent = `${nom} ajouté au panier.`;
    const cible = $$('[data-panier-ouvrir]').find((x) => x.offsetParent !== null);
    if (!gsap || !cible) return;
    document.documentElement.classList.remove('entete-cache');
    const a = b.getBoundingClientRect(), z = cible.getBoundingClientRect();
    const e = document.createElement('span'); e.className = 'envol'; e.setAttribute('aria-hidden', 'true'); e.setAttribute('data-ephemere', ''); e.setAttribute('data-audit-ignorer', '');
    e.style.left = `${a.left + a.width / 2 - 9}px`; e.style.top = `${a.top - 30}px`; document.body.append(e);
    gsap.timeline({ onComplete: () => e.remove() })
      .to(e, { x: z.left + z.width / 2 - (a.left + a.width / 2), y: z.top - a.top + 20, rotation: 200, scale: 0.4, duration: 0.75, ease: 'power2.in' })
      .fromTo(cible, { scale: 1 }, { scale: 1.12, duration: 0.15, yoyo: true, repeat: 1 }, '-=.05');
  }));
}

/* ---------- Carte cadeau : la carte suit le montant choisi ---------- */
function carteCadeau(g) {
  const { gsap, ST, $, $$ } = g;
  const f = $('[data-cc]');
  if (!f) return;
  const carte = $('[data-effet="carte-cadeau"]'), m = $('[data-cc-montant]'), q = $('[data-cc-qte]'), msg = $('[data-cc-msg]');
  const libre = $('#cc-libre'), qte = $('#cc-qte');
  const montant = () => { const l = +libre.value; return l >= 5 ? Math.min(l, 500) : +($('input[name="montant"]:checked', f)?.value || 40); };
  const maj = () => {
    const v = montant(); q.textContent = Math.max(1, Math.min(20, +qte.value || 1));
    if (gsap) gsap.fromTo(carte, { '--tourne': -30 }, { '--tourne': 0, duration: 0.6, ease: 'back.out(2)' });
    const depart = +m.textContent || 0, o = { v: depart };
    if (gsap) gsap.to(o, { v, duration: 0.5, ease: 'power2.out', onUpdate: () => { m.textContent = Math.round(o.v); } }); else m.textContent = v;
  };
  $$('input[name="montant"]', f).forEach((r) => r.addEventListener('change', () => { libre.value = ''; maj(); }));
  libre.addEventListener('input', maj); qte.addEventListener('input', maj);
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = montant();
    ajouterAuPanier({ id: `cheque-${v}`, nom: `Chèque cadeau ${v} €`, prix: v, qte: Math.max(1, Math.min(20, +qte.value || 1)) });
    msg.hidden = false;
  });
  if (gsap && ST()) {
    gsap.set(carte, { '--tourne': 60 });
    ST().create({ trigger: f.closest('section'), start: 'top 65%', onEnter: () => gsap.to(carte, { '--tourne': 0, duration: 1.1, ease: 'elastic.out(1, .6)' }) });
  }
}

/* ---------- Calendrier des quatorze prochains jours (contact) ---------- */
function calendrier(g) {
  const { gsap, ST, $ } = g;
  const ul = $('[data-jours]');
  if (!ul) return;
  const date = $('#r-date');
  const fmt = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', weekday: 'short', day: 'numeric' });
  const iso = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' });
  const maintenant = Date.now();
  for (let i = 0; i < 14; i++) {
    const d = new Date(maintenant + i * 864e5);
    const s = statutDuJour(new Date(d.setHours(12)));
    const etatJour = s === null ? 'confirmer' : s.ferme ? 'ferme' : 'ouvert';
    const [jour, num] = fmt.format(d).replace('.', '').split(' ');
    const li = document.createElement('li');
    const el = document.createElement(etatJour === 'ferme' ? 'span' : 'button');
    el.className = 'jour' + (i === 0 ? ' aujourdhui' : '');
    el.dataset.etat = etatJour;
    el.innerHTML = `<span></span><small></small>`;
    el.firstChild.textContent = `${jour} ${num}`;
    el.lastChild.textContent = etatJour === 'ferme' ? 'fermé' : etatJour === 'confirmer' ? 'à confirmer' : 'dès 11 h';
    if (el.tagName === 'BUTTON') {
      el.type = 'button'; el.setAttribute('aria-pressed', 'false');
      el.setAttribute('aria-label', `${jour} ${num} : ${el.lastChild.textContent}`);
      el.addEventListener('click', () => { ul.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === el))); date.value = iso.format(new Date(maintenant + i * 864e5)); });
    }
    li.append(el); ul.append(li);
  }
  if (gsap && ST()) {
    const jours = [...ul.querySelectorAll('.jour')];
    gsap.set(jours, { scale: 0.6, opacity: 0 });
    ST().create({ trigger: ul.closest('section'), start: 'top 70%', onEnter: () => gsap.to(jours, { scale: 1, opacity: 1, duration: 0.5, stagger: 0.04, ease: 'back.out(2)', clearProps: 'transform,opacity' }) });
  }
}

/* ---------- Petites animations ---------- */
function petites(g) {
  const { gsap, ST, $, $$ } = g;
  if (!gsap || !ST()) return;
  const surEntree = (el, debut, fn) => el && ST().create({ trigger: el.closest('section') || el, start: debut, onEnter: fn });
  /* Bar : la jauge de la soupe se remplit jusqu'à 40 %, le soleil se lève sur l'arrivage du matin. */
  const jauge = $('[data-effet="jauge-soupe"]');
  if (jauge) { gsap.set(jauge, { '--plein': 0 }); ST().create({ trigger: jauge, start: 'top 85%', onEnter: () => gsap.to(jauge, { '--plein': 1, duration: 1.4, ease: 'power2.out' }) }); }
  const matin = $('[data-effet="lever-du-jour"]');
  if (matin) { gsap.set(matin, { '--lever': 0 }); surEntree(matin, 'top 60%', () => gsap.to(matin, { '--lever': 1, duration: 1.6, ease: 'power1.out' })); }
  const parasol = $('[data-effet="parasol"]');
  if (parasol) { gsap.set(parasol, { '--ouvre': 0.08 }); surEntree(parasol, 'top 85%', () => gsap.to(parasol, { '--ouvre': 1, duration: 1, ease: 'elastic.out(1, .5)' })); }
  /* Cave : la frise des bouteilles face à la mer glisse au défilement (ordinateur), arrive en vague (téléphone). */
  const frise = $('[data-effet="frise"]');
  if (frise) {
    const mm = gsap.matchMedia(), boite = frise.parentElement;
    mm.add('(min-width: 761px)', () => {
      boite.removeAttribute('tabindex'); boite.removeAttribute('role');
      let course = 0; const setX = gsap.quickSetter(frise, 'x', 'px');
      /* clamp : la frise est visible dès l'arrivée, elle part donc de sa position de départ. */
      const st = ST().create({ trigger: boite, start: 'clamp(top bottom)', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true,
        onRefreshInit: () => { course = Math.max(0, frise.scrollWidth - boite.clientWidth); }, onUpdate: (x) => setX(-course * x.progress * 0.8) });
      return () => { st.kill(); gsap.set(frise, { clearProps: 'transform' }); boite.setAttribute('tabindex', '0'); boite.setAttribute('role', 'region'); };
    });
    mm.add('(max-width: 760px)', () => { const t = gsap.fromTo(frise.children, { y: 30, rotation: -2 }, { y: 0, rotation: 0, duration: 0.8, stagger: 0.07, ease: 'back.out(1.6)', scrollTrigger: { trigger: boite, start: 'top 92%' } }); return () => t.kill(); });
  }
  /* Cave : la bouteille descend dans son sac cadeau. */
  const sac = $('[data-effet="sac-cadeau"]');
  if (sac) { gsap.set(sac, { '--glisse': 0 }); surEntree(sac, 'top 60%', () => gsap.to(sac, { '--glisse': 1, duration: 0.9, ease: 'bounce.out', delay: 0.3 })); }
  /* Extras : les éléments du kit se cochent un à un ; la livraison file des Sables à La Roche-sur-Yon. */
  const coches = $$('[data-effet="kit-coche"] .coche');
  if (coches.length) { gsap.set(coches, { '--c': 0 }); surEntree(coches[0], 'top 60%', () => gsap.to(coches, { '--c': 1, duration: 0.5, stagger: 0.25, ease: 'back.out(3)' })); }
  const route = $('[data-effet="route"]');
  if (route) {
    const trait = $('.route-trait', route), camion = $('.route-camion', route), arrivee = $('.route-arrivee', route);
    const pts = [];
    const calculer = () => { const L = trait.getTotalLength(); for (let i = 0; i <= 40; i++) { const p = trait.getPointAtLength((L * i) / 40); pts.push([p.x, p.y]); } };
    const placer = (t) => { if (!pts.length) calculer(); const k = Math.min(40, Math.round(t * 40)); camion.setAttribute('transform', `translate(${pts[k][0]} ${pts[k][1] - 10})`); };
    camion.setAttribute('transform', 'translate(118 282)');
    gsap.set(arrivee, { scale: 0.4, transformOrigin: '50% 50%' });
    const o = { t: 0 };
    ST().create({ trigger: route, start: 'top 75%', end: 'bottom 35%', scrub: 0.6, onUpdate: (s) => { o.t = s.progress; placer(o.t); gsap.set(arrivee, { scale: 0.4 + 0.6 * o.t }); } });
  }
  /* Contact : l'enveloppe se ferme et reçoit son cachet. */
  const env = $('[data-effet="enveloppe"]');
  if (env) { gsap.set(env, { '--rabat': -1, '--cachet': 0 }); surEntree(env, 'top 65%', () => gsap.timeline().to(env, { '--rabat': 1, duration: 0.7, ease: 'power2.inOut' }).to(env, { '--cachet': 1, duration: 0.5, ease: 'back.out(3)' })); }
}

export function initPages(g) {
  try { panier(g); } catch (e) { console.error('[panier]', e); }
  try { catalogue(g); } catch (e) { console.error('[catalogue]', e); }
  try { carteCadeau(g); } catch (e) { console.error('[carte cadeau]', e); }
  try { calendrier(g); } catch (e) { console.error('[calendrier]', e); }
  try { petites(g); } catch (e) { console.error('[petites animations]', e); }
}
