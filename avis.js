/* Compteur de visites anonyme et questionnaire de satisfaction (s'ouvre une seule fois par appareil).
   Les données partent vers /api/visite et /api/avis (stockage privé Vercel), uniquement sur le site en ligne. */
(() => {
  'use strict';
  const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const lire = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* navigation privée */ } };
  const jour = () => new Date().toLocaleDateString('fr-CA', { timeZone: 'Europe/Paris' });
  let id = lire('ifsi-appareil');
  if (!id || !/^[a-z0-9]{8,40}$/.test(id)) { id = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => 'abcdefghijklmnopqrstuvwxyz0123456789'[b % 36]).join(''); ecrire('ifsi-appareil', id); }
  const envoyer = (url, data) => LOCAL ? Promise.resolve({ ok: true, local: true }) : fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data), keepalive: true }).then(r => r.json()).catch(() => ({ ok: false }));

  // 1. Une visite par appareil et par jour
  if (lire('ifsi-visite-jour') !== jour()) envoyer('/api/visite', { id }).then(r => { if (r.ok) ecrire('ifsi-visite-jour', jour()); });

  // 2. Le questionnaire
  const USAGES = ['Quiz', 'Fiches de cours', 'Schémas', 'Questions ouvertes', 'Partiel blanc', 'Séance du jour', 'Jeu de l\'hôpital'];
  const choix = (nom, l, multi) => `<div class="av-choix" data-nom="${nom}" data-multi="${multi ? 1 : 0}">${l.map(v => `<button type="button" class="chip" data-v="${v}">${v}</button>`).join('')}</div>`;
  function ouvrir() {
    if (document.getElementById('avis')) return;
    ecrire('ifsi-avis-v1', 'vu');
    const d = document.createElement('div'); d.id = 'avis'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'av-titre');
    d.innerHTML = `<div class="av-boite">
      <button class="av-fermer" type="button" aria-label="Fermer" data-av="fermer">✕</button>
      <h2 id="av-titre">💬 Ton avis sur le site</h2>
      <p class="av-sous">5 questions, 1 minute. C'est <b>anonyme</b> et ce questionnaire ne s'ouvrira qu'une fois.</p>
      <div class="av-q"><b>1. Ta note globale</b><div class="av-etoiles" role="radiogroup">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-note="${n}" aria-label="${n} sur 5">★</button>`).join('')}</div></div>
      <div class="av-q"><b>2. Ce que tu utilises le plus</b> <small>plusieurs choix possibles</small>${choix('usages', USAGES, true)}</div>
      <div class="av-q"><b>3. C'est facile à utiliser ?</b>${choix('facile', ['Très facile', 'Plutôt facile', 'Pas facile'])}</div>
      <div class="av-q"><b>4. Tu le conseillerais à quelqu'un de ta promo ?</b>${choix('reco', ['Oui', 'Peut-être', 'Non'])}</div>
      <div class="av-q"><b>5. Tu es en…</b>${choix('annee', ['1re année', '2e année', '3e année', 'Autre'])}</div>
      <div class="av-q"><b>Qu'est-ce qu'il faudrait améliorer ou ajouter ?</b> <small>facultatif</small><textarea id="av-texte" rows="3" maxlength="1000" placeholder="Un cours qui manque, un bug, une idée…"></textarea></div>
      <p class="av-erreur" id="av-erreur" hidden></p>
      <div class="actions"><button class="btn" type="button" data-av="envoyer">Envoyer mon avis</button><button class="btn second" type="button" data-av="fermer">Non merci</button></div>
    </div>`;
    document.body.appendChild(d); document.body.classList.add('av-ouvert');
    const etat = { note: 0, usages: [] };
    d.addEventListener('click', e => {
      const t = e.target.closest('button'); if (!t || !d.contains(t)) { if (e.target === d) fermer(); return; }
      if (t.dataset.note) { etat.note = +t.dataset.note; d.querySelectorAll('[data-note]').forEach(b => b.classList.toggle('on', +b.dataset.note <= etat.note)); }
      else if (t.dataset.v) { const g = t.parentNode, nom = g.dataset.nom;
        if (g.dataset.multi === '1') { t.classList.toggle('on'); etat[nom] = [...g.querySelectorAll('.on')].map(b => b.dataset.v); }
        else { g.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', b === t)); etat[nom] = t.dataset.v; } }
      else if (t.dataset.av === 'fermer') fermer();
      else if (t.dataset.av === 'envoyer') {
        const err = d.querySelector('#av-erreur');
        if (!etat.note) { err.textContent = 'Choisis au moins une note avec les étoiles.'; err.hidden = false; return; }
        t.disabled = true; t.textContent = 'Envoi…';
        envoyer('/api/avis', Object.assign({ id, ameliorer: d.querySelector('#av-texte').value, tel: !!(window.JEU && JEU.TEL) }, etat)).then(r => {
          if (!r.ok) { t.disabled = false; t.textContent = 'Réessayer'; err.textContent = 'L\'envoi n\'a pas marché. Vérifie ta connexion et réessaie.'; err.hidden = false; return; }
          ecrire('ifsi-avis-v1', 'envoye');
          d.querySelector('.av-boite').innerHTML = '<h2>🙏 Merci !</h2><p class="av-sous">Ton avis a bien été envoyé. Il sert à améliorer le site.</p><div class="actions"><button class="btn" type="button" data-av="fermer">Fermer</button></div>';
        });
      }
    });
    document.addEventListener('keydown', echap);
  }
  function echap(e) { if (e.key === 'Escape') fermer(); }
  function fermer() { const d = document.getElementById('avis'); if (d) d.remove(); document.body.classList.remove('av-ouvert'); document.removeEventListener('keydown', echap); }

  // Ouverture automatique : une seule fois par appareil, jamais pendant un quiz ou la visite de l'hôpital
  if (!lire('ifsi-avis-v1')) {
    const essai = () => { const e = window.JEU && JEU.ecran; if (e === 'garde' || e === 'salle' || e === 'partiel') return setTimeout(essai, 20000); ouvrir(); };
    setTimeout(essai, 2500);
  }
  // Pour le rouvrir volontairement (onglet Suivi)
  if (window.JEU) { JEU.ouvrirAvis = ouvrir; JEU.actions = Object.assign(JEU.actions || {}, { avis: ouvrir }); }
})();
