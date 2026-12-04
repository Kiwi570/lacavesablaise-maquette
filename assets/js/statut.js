/* Statut d'ouverture de La Cave Sablaise, à l'heure de Paris : une seule fonction pour l'accueil, les pages et le calendrier.
   Fermé le lundi ; mardi ouvert seulement pendant les vacances scolaires (zone B) connues ; mercredi à dimanche dès 11 h.
   Aucune heure de fermeture (variable selon les réservations). Mardi hors vacances : null (pas de statut). */
const VACANCES_B = [['2026-10-17', '2026-11-02'], ['2026-12-19', '2027-01-04'], ['2027-02-20', '2027-03-08'], ['2027-07-03', '2027-08-31']];
export function statutDuJour(d = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', weekday: 'long', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' })
    .formatToParts(d).map((x) => [x.type, x.value]));
  const iso = `${p.year}-${p.month}-${p.day}`, heure = +p.hour, jour = p.weekday;
  const enVacances = VACANCES_B.some(([a, b]) => iso >= a && iso < b);
  if (jour === 'lundi') return { texte: 'Fermé le lundi, à bientôt dès 11 h', ferme: true };
  if (jour === 'mardi' && !enVacances) return null;
  return { texte: heure < 11 ? 'Ouvre aujourd’hui à 11 h' : 'Ouvert aujourd’hui dès 11 h', ferme: false };
}
