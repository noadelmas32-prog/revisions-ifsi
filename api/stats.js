// Statistiques pour Noa : protégées par le code ADMIN_CODE (variable d'environnement Vercel).
import { list, get } from '@vercel/blob';
import { json, lireCorps } from './_commun.js';

async function tout(prefix) {
  const out = []; let cursor;
  do { const r = await list({ prefix, cursor, limit: 1000 }); out.push(...r.blobs); cursor = r.hasMore ? r.cursor : undefined; } while (cursor);
  return out;
}

export async function POST(request) {
  try {
    const { code, essais } = await lireCorps(request, 200);
    if (!process.env.ADMIN_CODE || code !== process.env.ADMIN_CODE) return json({ ok: false, erreur: 'code' }, 401);
    // Les essais techniques (identifiant commençant par « test ») ne sont pas comptés.
    const vrai = b => essais === true || !/\/test[a-z0-9]*\.json$/.test(b.pathname);
    const visites = (await tout('visites/')).filter(vrai);
    const parJour = {}, premier = {};
    for (const b of visites) {
      const m = b.pathname.match(/^visites\/(\d{4}-\d{2}-\d{2})\/([a-z0-9]+)\.json$/); if (!m) continue;
      parJour[m[1]] = (parJour[m[1]] || 0) + 1;
      if (!premier[m[2]] || m[1] < premier[m[2]]) premier[m[2]] = m[1];
    }
    const nouveaux = {};
    Object.values(premier).forEach(d => { nouveaux[d] = (nouveaux[d] || 0) + 1; });
    const fichiersAvis = (await tout('avis/')).filter(vrai);
    const avis = [];
    for (const b of fichiersAvis) {
      try { const r = await get(b.pathname, { access: 'private', useCache: false }); if (r && r.statusCode === 200) avis.push(JSON.parse(await new Response(r.stream).text())); } catch (e) { /* réponse illisible : ignorée */ }
    }
    avis.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    return json({ ok: true, appareils: Object.keys(premier).length, parJour, nouveaux, avis });
  } catch (e) {
    return json({ ok: false, erreur: 'serveur' }, 500);
  }
}
