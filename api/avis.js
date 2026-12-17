// Réponse au questionnaire de satisfaction : une par appareil (la dernière remplace la précédente).
import { put } from '@vercel/blob';
import { idValide, json, lireCorps } from './_commun.js';

const USAGES = ['Quiz', 'Fiches de cours', 'Schémas', 'Questions ouvertes', 'Partiel blanc', 'Séance du jour', 'Jeu de l\'hôpital'];
const FACILE = ['Très facile', 'Plutôt facile', 'Pas facile'];
const RECO = ['Oui', 'Peut-être', 'Non'];
const ANNEE = ['1re année', '2e année', '3e année', 'Autre'];
const un = (v, l) => (l.includes(v) ? v : '');

export async function POST(request) {
  try {
    const b = await lireCorps(request);
    if (!idValide(b.id)) return json({ ok: false }, 400);
    const note = Math.round(Number(b.note));
    if (!(note >= 1 && note <= 5)) return json({ ok: false, erreur: 'note' }, 400);
    const avis = {
      date: new Date().toISOString(),
      note,
      usages: Array.isArray(b.usages) ? b.usages.filter(u => USAGES.includes(u)).slice(0, USAGES.length) : [],
      facile: un(b.facile, FACILE),
      reco: un(b.reco, RECO),
      annee: un(b.annee, ANNEE),
      ameliorer: String(b.ameliorer || '').slice(0, 1000).trim(),
      appareil: b.tel ? 'téléphone' : 'ordinateur'
    };
    await put(`avis/${b.id}.json`, JSON.stringify(avis), { access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json' });
    return json({ ok: true });
  } catch (e) {
    return json({ ok: false }, 500);
  }
}
