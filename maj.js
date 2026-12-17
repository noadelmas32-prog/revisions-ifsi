/* Mise à jour automatique : quand une nouvelle version du site est publiée, les pages déjà ouvertes la récupèrent.
   Sur l'accueil (ou une page calme), on recharge tout de suite ; pendant un quiz, un partiel ou la visite, on propose un bandeau. */
(() => {
  'use strict';
  let actuelle = null, bandeau = null;
  const lire = () => fetch('/version.json?t=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.json() : null).then(j => j && j.v).catch(() => null);
  const occupe = () => !!document.querySelector('.fenetre-fond, #avis'); // une fenêtre est ouverte
  function montrer() {
    if (bandeau) return;
    bandeau = document.createElement('div'); bandeau.className = 'maj-bandeau';
    bandeau.innerHTML = '<span>✨ Une nouvelle version du site est disponible.</span><button class="btn" type="button">Mettre à jour</button><button class="maj-plus-tard" type="button" aria-label="Plus tard">✕</button>';
    bandeau.querySelector('.btn').onclick = () => location.reload();
    bandeau.querySelector('.maj-plus-tard').onclick = () => { bandeau.remove(); bandeau = null; };
    document.body.appendChild(bandeau);
  }
  async function verifier() {
    const v = await lire(); if (!v) return;
    if (!actuelle) { actuelle = v; return; }
    if (v === actuelle) return;
    if (!occupe() && document.visibilityState === 'visible' && window.JEU && JEU.ecran === 'accueil') location.reload();
    else montrer();
  }
  // Bouton « Mettre à jour » : vérifie tout de suite ; recharge s'il y a mieux, sinon le dit
  window.verifierMaj = async bouton => {
    if (bouton) { bouton.disabled = true; bouton.textContent = '🔄 Vérification…'; }
    const v = await lire();
    if (v && actuelle && v !== actuelle) { location.reload(); return; }
    try { const r = await navigator.serviceWorker?.getRegistrations?.(); (r || []).forEach(x => x.update && x.update()); } catch (e) { /* rien */ }
    if (bouton) { bouton.textContent = v ? '✓ Tu as la dernière version' : '✓ À jour (hors ligne ?)'; setTimeout(() => { bouton.disabled = false; bouton.textContent = '🔄 Mettre à jour'; }, 2500); }
  };
  verifier();
  setInterval(verifier, 3 * 60 * 1000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') verifier(); });
  window.addEventListener('focus', verifier);
})();
