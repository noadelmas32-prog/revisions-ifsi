// Outils partagés par les fonctions du site : stockage privé Vercel Blob « revisions-ifsi-avis ».
export const jourParis = (d = new Date()) => d.toLocaleDateString('fr-CA', { timeZone: 'Europe/Paris' });
export const idValide = id => typeof id === 'string' && /^[a-z0-9]{8,40}$/.test(id);
export const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
export async function lireCorps(request, max = 4000) {
  const t = await request.text();
  if (t.length > max) throw new Error('trop long');
  return JSON.parse(t || '{}');
}
