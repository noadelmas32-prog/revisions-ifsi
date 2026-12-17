// Une visite = un appareil (identifiant anonyme tiré au hasard dans le navigateur) un jour donné.
import { put } from '@vercel/blob';
import { jourParis, idValide, json, lireCorps } from './_commun.js';

export async function POST(request) {
  try {
    const { id } = await lireCorps(request, 200);
    if (!idValide(id)) return json({ ok: false }, 400);
    await put(`visites/${jourParis()}/${id}.json`, '{}', { access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json' });
    return json({ ok: true });
  } catch (e) {
    return json({ ok: false }, 500);
  }
}
