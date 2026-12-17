/* Modes ajoutés au jeu : Cours, Schémas à compléter, Questions ouvertes, Partiel blanc, Séance du jour, Tableau de bord.
   Le contenu (fiches, schémas, questions) est dans data/plus-*.js. */
(() => {
  'use strict';
  const J = window.JEU = window.JEU || {};
  const I = window.IFSI = window.IFSI || { services: [] };
  I.cours = I.cours || {}; I.schemas = I.schemas || []; I.ouvertes = I.ouvertes || [];

  // ---------- Outils ----------
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const E = k => (J.S[k] = J.S[k] || (k === 'partiels' ? [] : {}));
  // Si l'on vient de la page d'un thème, chaque page garde un bouton qui y ramène
  const avecRetourTheme = html => {
    const id = J.themeRetour && J.themeRetour(), t = id && J.SERVICES.find(x => x.id === id); if (!t) return html;
    const b = `<button class="lien retour retour-theme" data-a="service" data-id="${t.id}">← ${esc(t.nom.replace(' (Réussis ton IFSI)', ''))}</button>`;
    html = html.replace(RETOUR, '').replace('<button class="lien retour" data-a="cours">← Toutes les fiches</button>', '')
      .replace('data-a="schemas">← Tous les schémas', `data-a="schemas" data-id="${t.id}">← Les schémas du thème`)
      .replace('data-a="ouvertes">← Toutes les questions', `data-a="ouvertes" data-id="${t.id}">← Les questions du thème`);
    return `<div class="retours">${b}</div>` + html;
  };
  const bandeauSeance = () => { const se = J.seance; if (!se || se.i < 0 || !se.etapes[se.i]) return ''; const nom = { qcm: 'QCM', schema: 'Schéma', ouvertes: 'Questions ouvertes' };
    return `<div class="seance-band">📅 Séance du jour · <b>étape ${se.i + 1} / ${se.etapes.length}</b> : ${nom[se.etapes[se.i].t] || ''}<span>${se.etapes.map((e, k) => `<i class="${k < se.i ? 'fait' : k === se.i ? 'ici' : ''}"></i>`).join('')}</span></div>`; };
  const page = html => { clearInterval(chrono); J.ecran = 'plus'; J.app.innerHTML = bandeauSeance() + avecRetourTheme(html); J.majBarre(); window.scrollTo(0, 0); };
  const RETOUR = '<button class="lien retour" data-a="accueil">🏠 Retour à l\'accueil</button>';
  const theme = id => J.SERVICES.find(s => s.id === id);
  const P = () => J.perim();
  const dansP = id => P().some(s => s.id === id);
  const UES = () => [...new Set(P().map(s => s.code))];
  const UEStout = () => [...new Set(J.SERVICES.map(s => s.code))];
  const duTheme = (liste, id) => liste.filter(x => x.theme === id);
  const jours = d => Math.round((new Date(d + 'T00:00:00') - new Date(J.jour() + 'T00:00:00')) / 864e5);
  const pct = x => Math.round(x * 100) + ' %';
  const moy = a => a.length ? a.reduce((n, x) => n + x, 0) / a.length : 0;
  function distance(a, b) { // nombre de fautes de frappe entre deux mots
    const m = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) m[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return m[a.length][b.length];
  }
  const memeMot = (saisi, t) => { const v = norm(saisi); if (!v) return false; return [t.n].concat(t.alt || []).some(x => { const n = norm(x); return n === v || (n.length > 5 && distance(n, v) <= 1); }); };
  let chrono = null, ouvUE = '', rechOuv = '', rechSch = '', suiviVue = 'prio';
  const PCm = () => true; // même interface partout, adaptée en CSS

  // ---------- Maîtrise et planning ----------
  const mQcm = s => J.maitrise(s);
  const mSch = s => { const l = duTheme(I.schemas, s.id); return l.length ? moy(l.map(x => (E('sch')[x.id] || {}).best || 0)) : null; };
  const mOuv = s => { const l = duTheme(I.ouvertes, s.id); return l.length ? moy(l.map(x => (E('ouv')[x.id] || {}).p || 0)) : null; };
  function mTheme(s) { const a = mQcm(s), b = mSch(s), c = mOuv(s); let t = a * 0.6, p = 0.6; if (b !== null) { t += b * 0.2; p += 0.2; } if (c !== null) { t += c * 0.2; p += 0.2; } return t / p; }
  const urgence = code => { const d = E('dates')[code]; if (!d) return 1; const j = jours(d); return j < 0 ? 0.2 : 1 + 30 / (j + 4); };
  const aReviser = () => P().map(s => ({ s, score: (1 - mTheme(s)) * urgence(s.code) })).sort((a, b) => b.score - a.score);
  function prochain() { const l = Object.entries(E('dates')).filter(e => e[1] && jours(e[1]) >= 0).sort((a, b) => jours(a[1]) - jours(b[1])); return l[0]; }

  // ---------- Accueil et page d'un thème ----------
  const banniereSel = () => { const ch = J.choisis(); return ch.length ? `<div class="carte selbanniere"><span>🎯 <b>Ta sélection : ${ch.length} thème${ch.length > 1 ? 's' : ''}</b> — tout ce que tu lances porte dessus.</span><span><button class="lien" data-a="choisir">Modifier</button> · <button class="lien" data-a="viderSel">Revenir à tout le programme</button></span></div>` : ''; };
  // Onglet Accueil : de grandes cases de couleur, une par façon de réviser (comme l'appli du CIS)
  const ICO = {
    cal: '<rect x="3" y="4.5" width="18" height="16" rx="3"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/><path d="m9 15 2 2 4-4"/>',
    livre: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20v-3"/><path d="M9 7.5h7M9 11h5"/>',
    eclair: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    pansement: '<rect x="2.5" y="8" width="19" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="M10 10h.01M14 14h.01M12 12h.01M10 14h.01M14 10h.01"/>',
    puzzle: '<path d="M10 3h4v3a2 2 0 1 0 4 0V3h3v7h-3a2 2 0 1 0 0 4h3v7h-7v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V3z"/>',
    stylo: '<path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/><path d="M14 6l3 3M4 22h16"/>',
    copie: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v3h6V3M9 11h6M9 15h4"/><circle cx="17.5" cy="17.5" r="3.5" fill="currentColor" stroke="none" opacity=".35"/>',
    courbe: '<path d="M3 3v18h18"/><path d="m7 15 4-5 3 3 5-7"/>',
    hopital: '<path d="M4 21V7l8-4 8 4v14"/><path d="M10 21v-5h4v5M12 7v5M9.5 9.5h5"/>',
    chev: '<path d="m9 6 6 6-6 6"/>'
  };
  const ic = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
  const caseG = (a, k, col, t, sub, badge, extra) => `<button class="case case-grande" data-a="${a}" ${extra || ''} style="--c:${col}">${badge ? `<em class="case-b">${badge}</em>` : ''}<span class="case-i">${ic(k)}</span><span class="case-t"><b>${t}</b><small>${sub}</small></span><span class="case-f">${ic('chev')}</span></button>`;
  const caseP = (a, k, col, t, sub, badge, extra) => `<button class="case" data-a="${a}" ${extra || ''} style="--c:${col}">${badge ? `<em class="case-b">${badge}</em>` : ''}<span class="case-i">${ic(k)}</span><b>${t}</b><small>${sub}</small></button>`;
  J.accueilResume = (salut) => {
    const p = prochain(), top = aReviser()[0], fait = E('seance').d === J.jour(), err = J.nbErreurs(), sel = J.choisis().length;
    const info = p ? `⏳ <b>${esc(p[0])}</b> dans <b>${jours(p[1])} jour${jours(p[1]) > 1 ? 's' : ''}</b>` : (top ? `🎯 À revoir : <button class="lien" data-a="service" data-id="${top.s.id}">${esc(top.s.nom)}</button>` : '');
    return `<div class="tete-accueil"><div class="tete-salut"><h1 class="salut">${salut || 'Bienvenue 👋'}</h1><p class="salut-sous">Qu'est-ce qu'on révise aujourd'hui ?</p></div>
      <div class="tete-infos">${sel ? `<button class="bandeau-sel" data-a="choisir">🎯 <span class="bs-t">Mes thèmes : <b>${sel} choisi${sel > 1 ? 's' : ''}</b></span><span class="bs-m">Modifier</span></button>` : ''}
      ${info ? `<p class="info-jour">${info}</p>` : ''}</div></div>
      <div class="cases">
        ${caseG('jour', 'cal', '#0a93a6', 'Séance du jour', fait ? 'Faite aujourd\'hui · tu peux en refaire une' : '20 minutes : QCM, schéma, questions', fait ? '✔' : '')}
        <div class="cases-carres">
          ${caseP('programme', 'livre', '#2f6fd6', 'Mes cours', 'Fiches par UE')}
          ${caseP('nuit', 'eclair', '#e07b1a', 'Quiz rapide', '15 questions')}
          ${caseP('schemas', 'puzzle', '#1f9d6b', 'Schémas', 'À compléter')}
          ${caseP('ouvertes', 'stylo', '#7a4fd6', 'Questions ouvertes', 'Type partiel')}
          ${caseP('partiel', 'copie', '#36495a', 'Partiel blanc', 'Noté sur 20')}
          ${err ? caseP('erreurs', 'pansement', '#d64545', 'Mes erreurs', err + ' à revoir', err > 99 ? '99+' : err) : caseP('onglet', 'courbe', '#b8860b', 'Ma progression', 'Notes et partiels', '', 'data-o="suivi"')}
          ${J.TEL ? '' : caseP('surprise', 'hopital', '#c2416b', 'Garde à l\'hôpital', 'Jeu en 3D')}
        </div>
      </div>`;
  };
  // L'accueil occupe tout l'écran, sans défiler : on le repère dès qu'il est affiché
  { const app = document.getElementById('app'); const maj = () => document.body.classList.toggle('accueil-plein', !!(app && app.querySelector(':scope > .cases')));
    if (app) new MutationObserver(maj).observe(app, { childList: true }); maj(); }
  // Rangées de domaines qui glissent : après chaque affichage, le domaine choisi reste visible (centré), sans revenir au début
  { const app = document.getElementById('app'), centrer = () => document.querySelectorAll('.selpc-doms').forEach(nav => { const b = nav.querySelector('.on'); if (!b || nav.scrollWidth <= nav.clientWidth) return;
      nav.scrollLeft += b.getBoundingClientRect().left - nav.getBoundingClientRect().left - (nav.clientWidth - b.offsetWidth) / 2; });
    if (app) new MutationObserver(() => requestAnimationFrame(centrer)).observe(app, { childList: true }); }
  // Geste de balayage depuis le bord de l'écran (retour / avance de l'iPhone et d'Android) : bloqué, il cassait l'appli.
  // On garde les boutons « ← » de l'appli pour revenir en arrière.
  document.addEventListener('touchstart', e => { const t = e.touches[0]; if (!t || e.touches.length > 1) return; const bord = 22;
    if ((t.clientX < bord || t.clientX > window.innerWidth - bord) && !(e.target.closest && e.target.closest('button, a, input, label, select, textarea, canvas, .selpc-doms, .fpc-som'))) e.preventDefault(); }, { passive: false });
  window.addEventListener('pageshow', e => { if (e.persisted) location.reload(); }); // revenu sur une page gardée en mémoire : on la recharge proprement
  // Barre du bas : elle se cache quand on descend pour lire, et revient dès qu'on remonte
  { let y0 = window.scrollY; window.addEventListener('scroll', () => { const y = window.scrollY, n = document.getElementById('onglets'); if (!n) return;
      if (y > y0 + 8 && y > 80) n.classList.add('cache'); else if (y < y0 - 8 || y < 80) n.classList.remove('cache'); y0 = y; }, { passive: true }); }
  // Onglet S'entraîner : toutes les façons de réviser, au même endroit
  function entrainer() {
    J.oublierTheme && J.oublierTheme(); J.setOnglet('entrainer');
    const pour = J.choisis().length ? ' · sur ta sélection' : '', err = J.nbErreurs();
    page(`<h1 class="titre-page">⚡ S'entraîner</h1><p class="sous">Choisis une façon de réviser${J.choisis().length ? ' : tout porte sur ta sélection' : ''}.</p>${banniereSel()}
      <div class="modes">
        <button class="mode" data-a="nuit"><b>⚡ Quiz rapide</b><span>15 questions tirées au sort${pour}</span></button>
        <button class="mode" data-a="erreurs" ${err ? '' : 'disabled'}><b>🩹 Mes erreurs</b><span>${err ? err + ' question' + (err > 1 ? 's' : '') + ' à revoir' : 'Aucune erreur à revoir'}</span></button>
        <button class="mode" data-a="schemas"><b>🧩 Schémas</b><span>${I.schemas.filter(x => dansP(x.theme)).length} schémas à compléter</span></button>
        <button class="mode" data-a="ouvertes"><b>✍️ Questions ouvertes</b><span>${I.ouvertes.filter(x => dansP(x.theme)).length} questions type partiel</span></button>
        <button class="mode" data-a="partiel"><b>📝 Partiel blanc</b><span>Chronométré, note sur 20${pour}</span></button>
        <button class="mode" data-a="cours"><b>📖 Fiches de cours</b><span>${P().filter(s => I.cours[s.id]).length} fiches · recherche</span></button>
        ${J.TEL ? '<button class="mode off-tel" data-a="surprise"><b>🖥️ Jeu de l\'hôpital</b><span>Disponible uniquement sur ordinateur</span></button>' : '<button class="mode" data-a="surprise"><b>🎲 Garde à l\'hôpital</b><span>Visite en 3D : hôpital, équipe et cas tirés au sort</span></button>'}
      </div>
      <p class="conseil no-tel">🎮 Vue de la garde : ${J.S.vue === 'dessus' ? 'vue du dessus' : 'vue à la première personne'} · <button class="lien" data-a="vue">${J.S.vue === 'dessus' ? 'passer à la première personne' : 'passer à la vue du dessus'}</button></p>`);
  }
  J.serviceExtra = s => {
    const sc = duTheme(I.schemas, s.id), ou = duTheme(I.ouvertes, s.id);
    return `<div class="actions"><button class="btn second" data-a="fiche" data-id="${s.id}">📖 ${I.cours[s.id] ? 'Fiche de cours complète' : 'Fiche de cours'}</button>
      ${sc.length ? `<button class="btn second" data-a="schemas" data-id="${s.id}">🧩 Schémas (${sc.length})</button>` : ''}
      ${ou.length ? `<button class="btn second" data-a="ouvertes" data-id="${s.id}">✍️ Questions ouvertes (${ou.length})</button>` : ''}</div>`;
  };

  // ---------- Mode Cours ----------
  const texteFiche = s => { const c = I.cours[s.id]; return norm([s.nom, s.ue, (s.fiche || []).join(' '), c ? JSON.stringify(c) : ''].join(' ')); };
  function listeCours(q) {
    const mots = norm(q || '').split(' ').filter(Boolean);
    const l = (mots.length ? J.SERVICES : P()).filter(s => !mots.length || mots.every(m => texteFiche(s).includes(m)));
    if (!l.length) return '<p class="conseil">Aucune fiche ne contient ces mots.</p>';
    return UEStout().map(code => { const t0 = l.filter(s => s.code === code); if (!t0.length) return '';
      return `<h3 class="ue-titre">${esc(code)} · ${esc(t0[0].ue)}</h3>` + J.groupes(t0).map(gr => { const t = gr.l; return `${J.groupes(t0).length > 1 || gr.k !== 'ifsi' ? `<p class="groupe-tete"><span>${esc(gr.t)}</span></p>` : ''}<div class="liste">${t.map(s => `<button class="ligne" data-a="fiche" data-id="${s.id}">
        <span class="ico">${s.icone}</span><span><b>${esc(s.nom)}</b><small>${I.cours[s.id] ? 'Fiche complète' : 'Fiche mémo (fiche complète à venir)'}${E('lu')[s.id] ? ' · lue le ' + E('lu')[s.id].split('-').reverse().join('/') : ''}</small></span></button>`).join('')}</div>`; }).join(''); }).join('');
  }
  function cours() {
    page(`${RETOUR}<h1>📖 Cours</h1><p class="sous">Tes fiches, rangées par UE puis par chapitre${J.choisis().length ? ' — seulement ta sélection (la recherche, elle, fouille tout)' : ''}.</p>
      <input id="rech" class="rech" type="search" placeholder="Chercher un mot dans toutes les fiches (ex. : troponine, rôle propre, Fawcett)" autocomplete="off">
      <div id="resultats">${listeCours('')}</div>`);
  }
  const liste = a => a && a.length ? '<ul>' + a.map(x => '<li>' + x + '</li>').join('') + '</ul>' : '';
  function fiche(id) {
    const s = theme(id); if (!s) return cours();
    const c = I.cours[id];
    let corps;
    if (!c) corps = `<p class="conseil">La fiche complète de ce thème arrive. En attendant, voici la fiche mémo.</p><div class="carte fiche">${liste(s.fiche.map(esc))}</div>`;
    else corps = `
      <section class="bloc essentiel"><h2>L'essentiel en quelques lignes</h2>${liste(c.essentiel)}</section>
      ${c.sections.map(x => `<section class="bloc"><h2>${x.h}</h2>${(x.p || []).map(p => '<p>' + p + '</p>').join('')}
        ${x.def ? '<dl>' + x.def.map(d => `<dt>${d[0]}</dt><dd>${d[1]}</dd>`).join('') + '</dl>' : ''}${liste(x.l)}
        ${x.tab ? `<div class="tabwrap"><table><thead><tr>${x.tab.h.map(h => '<th>' + h + '</th>').join('')}</tr></thead><tbody>${x.tab.r.map(r => '<tr>' + r.map(v => '<td>' + v + '</td>').join('') + '</tr>').join('')}</tbody></table></div>` : ''}
        ${x.note ? '<p class="note">' + x.note + '</p>' : ''}</section>`).join('')}
      ${c.chiffres ? `<section class="bloc"><h2>Chiffres et dates à connaître</h2><div class="chiffres">${c.chiffres.map(x => `<div class="chiffre"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div></section>` : ''}
      ${c.pieges ? `<section class="bloc pieges"><h2>⚠️ Pièges classiques</h2>${liste(c.pieges)}</section>` : ''}
      ${c.cas ? `<section class="bloc"><h2>Cas concrets du cours</h2>${c.cas.map(x => `<details><summary>${x.t}</summary>${liste(x.r)}</details>`).join('')}</section>` : ''}
      <section class="bloc retenir"><h2>À retenir</h2>${liste(c.retenir)}</section>
      ${c.doutes ? `<section class="bloc doutes"><h2>Points à vérifier avec tes formateurs</h2>${liste(c.doutes)}</section>` : ''}`;
    if (PCm()) {
      const lu = E('lu')[id];
      page(`<div class="fpc" style="--c:${s.couleur}">
        <aside class="fpc-cote">
          <div class="code">${esc(s.code)} · ${esc(s.ue)}</div><h1><span>${s.icone}</span> ${esc(s.nom.replace(' (Réussis ton IFSI)', ''))}</h1>
          <p class="sources">${s.origine ? '📙 ' + esc(s.origine) : 'Sources : ' + (s.sources || []).map(esc).join(' · ')}</p>
          <p class="fpc-somt">Sommaire</p><nav class="fpc-som"></nav>
          <div class="fpc-btns"><button class="btn" data-a="lu" data-id="${id}" ${lu ? 'disabled' : ''}>${lu ? '✔ Fiche lue' : '✔ J\'ai lu cette fiche'}</button>
            <button class="btn second" data-a="garde" data-id="${id}">⚡ Faire le quiz</button><button class="lien" data-a="imprimer">🖨️ Imprimer</button></div>
        </aside>
        <article class="cours fpc-contenu">${corps}</article></div>`);
      const cont = document.querySelector('.fpc-contenu'), nav = document.querySelector('.fpc-som'), secs = [...cont.querySelectorAll('section.bloc, .carte.fiche')];
      nav.innerHTML = secs.map((x, i) => `<button type="button" data-sec="${i}">${esc((x.querySelector('h2, h3') || {}).textContent || 'Fiche mémo')}</button>`).join('');
      const cadre = () => cont.scrollHeight > cont.clientHeight + 2 && getComputedStyle(cont).overflowY !== 'visible'; // ordinateur : le cours défile dans son cadre ; téléphone : avec la page
      nav.addEventListener('click', e => { const b = e.target.closest('[data-sec]'); if (!b) return; const x = secs[+b.dataset.sec];
        if (cadre()) cont.scrollTo({ top: x.offsetTop - 16, behavior: 'smooth' }); else window.scrollTo(0, x.getBoundingClientRect().top + window.scrollY - 130); });
      const actif = () => { let k = 0; secs.forEach((x, i) => { if (cadre() ? x.offsetTop - 60 <= cont.scrollTop : x.getBoundingClientRect().top < 160) k = i; }); nav.querySelectorAll('button').forEach((b, i) => { const on = i === k; if (on && !b.classList.contains('on') && !cadre()) nav.scrollLeft = b.offsetLeft - nav.clientWidth / 2 + b.offsetWidth / 2; b.classList.toggle('on', on); }); };
      cont.addEventListener('scroll', actif, { passive: true }); window.addEventListener('scroll', () => { if (document.body.contains(cont)) actif(); }, { passive: true }); actif();
      return;
    }
    page(`<div class="noprint"><button class="lien retour" data-a="cours">← Toutes les fiches</button></div>
      <article class="cours" style="--c:${s.couleur}"><header><div class="code">${esc(s.code)} · ${esc(s.ue)}</div><h1>${s.icone} ${esc(s.nom)}</h1>
        <p class="sources">Sources : ${(s.sources || []).map(esc).join(' · ')}</p></header>${corps}</article>
      <div class="actions noprint"><button class="btn" data-a="lu" data-id="${id}">✔ J'ai lu cette fiche</button><button class="btn second" data-a="imprimer">🖨️ Imprimer</button>
        <button class="btn second" data-a="service" data-id="${id}">🎮 M'entraîner sur ce thème</button></div>`);
  }

  // ---------- Schémas à compléter ----------
  function svgSchema(sc, st) {
    const [w, h] = sc.vb;
    let fils = '', cases = '';
    sc.trous.forEach((t, i) => {
      const tw = t.w || 150, th = t.h || 28, vu = st.tout || st.rempli[i];
      if (t.px !== undefined) fils += `<line x1="${t.x}" y1="${t.y}" x2="${t.px}" y2="${t.py}" class="fil"/><circle cx="${t.px}" cy="${t.py}" r="4" class="pt"/>`;
      cases += `<g class="trou ${vu ? 'ok' : ''} ${st.faux === i ? 'faux' : ''}" data-a="trou" data-i="${i}"><rect x="${t.x - tw / 2}" y="${t.y - th / 2}" width="${tw}" height="${th}" rx="8"/>
        <text x="${t.x}" y="${t.y + 4.5}" text-anchor="middle">${vu ? esc(t.n) : i + 1}</text></g>`;
    });
    return `<svg viewBox="0 0 ${w} ${h}" class="schema" xmlns="http://www.w3.org/2000/svg">${sc.fond || ''}${fils}${cases}</svg>`;
  }
  let SC = null;
  function schemas(id) {
    const l = id ? duTheme(I.schemas, id) : I.schemas.filter(x => dansP(x.theme));
    if (PCm() && l.length) {
      const fait = l.filter(x => (E('sch')[x.id] || {}).best !== undefined).length;
      const carteS = x => { const b = (E('sch')[x.id] || {}).best, th = theme(x.theme) || {}, p = b === undefined ? null : Math.round(b * 100);
        return `<button class="ov-carte" data-a="schema" data-id="${x.id}" style="--t:${th.couleur || 'var(--marque)'}"><span class="ov-type">🧩 ${x.trous.length} éléments</span><b>${esc(x.titre)}</b><small>${esc((th.nom || '').replace(' (Réussis ton IFSI)', ''))}</small>
          <em class="${p === null ? '' : p >= 80 ? 'ok' : p >= 50 ? 'moyen' : 'ko'}">${p === null ? 'Pas encore fait' : 'Meilleur score : ' + p + ' %'}</em></button>`; };
      page(`<div class="liste-pc"><div class="liste-pc-tete"><div><h1>🧩 Schémas à compléter</h1><p class="sous">Trois façons de jouer : placer les étiquettes, écrire les noms, cliquer la bonne case.</p></div>
        <div class="suivi-stat"><b>${fait} / ${l.length}</b><span>schémas déjà faits</span></div></div>
        <div class="rl-boite rl-large">${J.champRech(rechSch, 'Chercher un schéma : cœur, rein, frise, cellule…')}</div><div class="liste-res">
        ${UES().map(code => { const t = l.filter(x => (theme(x.theme) || {}).code === code); if (!t.length) return '';
          return `<h3 class="ue-titre">${esc(code)} · ${esc((theme(t[0].theme) || {}).ue || '')}</h3><div class="ov-grille">${t.map(x => { const b = (E('sch')[x.id] || {}).best, th = theme(x.theme) || {}, p = b === undefined ? null : Math.round(b * 100);
            return `<button class="ov-carte" data-a="schema" data-id="${x.id}" style="--t:${th.couleur || 'var(--marque)'}"><span class="ov-type">🧩 ${x.trous.length} éléments</span><b>${esc(x.titre)}</b><small>${esc((th.nom || '').replace(' (Réussis ton IFSI)', ''))}</small>
              <em class="${p === null ? '' : p >= 80 ? 'ok' : p >= 50 ? 'moyen' : 'ko'}">${p === null ? 'Pas encore fait' : 'Meilleur score : ' + p + ' %'}</em></button>`; }).join('')}</div>`; }).join('')}</div></div>`);
      const zr = document.querySelector('.liste-res'), origS = zr.innerHTML;
      J.brancherRech(document.querySelector('.liste-pc .rl-boite'), q => { rechSch = q;
        if (!q) { zr.innerHTML = origS; return; }
        const r = l.filter(x => { const t = theme(x.theme) || {}; return J.correspond([x.titre, t.nom, t.code, x.trous.map(y => y.n).join(' ')].join(' '), q); });
        zr.innerHTML = `<p class="rl-compte">${r.length} schéma${r.length > 1 ? 's' : ''} pour « ${esc(q)} »</p>${r.length ? `<div class="ov-grille cpc-anim">${r.map(carteS).join('')}</div>` : '<p class="rl-vide">Aucun schéma ne correspond. Essaie un autre mot.</p>'}`; });
      return;
    }
    page(`${RETOUR}<h1>🧩 Schémas à compléter</h1><p class="sous">Trois façons de jouer : placer les étiquettes, écrire les noms, cliquer la bonne case.</p>
      ${!l.length ? '<p class="conseil">Pas encore de schéma pour ce thème.</p>' : UES().map(code => { const t = l.filter(x => (theme(x.theme) || {}).code === code); if (!t.length) return '';
        return `<h3 class="ue-titre">${esc(code)}</h3><div class="liste">${t.map(x => { const b = (E('sch')[x.id] || {}).best; return `<button class="ligne" data-a="schema" data-id="${x.id}"><span class="ico">🧩</span>
          <span><b>${esc(x.titre)}</b><small>${x.trous.length} éléments · ${b === undefined ? 'jamais fait' : 'meilleur score ' + pct(b)}</small></span></button>`; }).join('')}</div>`; }).join('')}`);
  }
  function schema(id, mode) {
    const sc = I.schemas.find(x => x.id === id); if (!sc) return schemas();
    if (!mode) {
      return page(`<button class="lien retour" data-a="schemas">← Tous les schémas</button>
        <div class="sc-pc"><div class="sc-gauche"><h1>${esc(sc.titre)}</h1><p class="sources">Source : ${esc(sc.source || '')}</p><div class="sc-zone">${svgSchema(sc, { rempli: {}, tout: false })}</div></div>
        <div class="sc-outils"><h2 class="sc-ot">Choisis un mode</h2><p class="conseil">Observe bien le schéma : les numéros remplacent les noms.</p>
        <div class="actions sc-modes"><button class="btn" data-a="schema" data-id="${id}" data-m="placer">🏷️ Placer les étiquettes<small>Glisse chaque nom sur sa case</small></button>
        <button class="btn second" data-a="schema" data-id="${id}" data-m="ecrire">⌨️ Écrire les noms<small>Tape le nom de chaque numéro</small></button>
        <button class="btn second" data-a="schema" data-id="${id}" data-m="cliquer">👆 Cliquer la bonne case<small>Trouve où se trouve chaque élément</small></button></div></div></div>`);
    }
    SC = { sc, mode, rempli: {}, erreurs: 0, faux: null, choix: null, ordre: J.melange(sc.trous.map((_, i) => i)), k: 0, fini: false };
    dessinerSchema();
  }
  function dessinerSchema() {
    const { sc, mode } = SC, reste = SC.ordre.filter(i => !SC.rempli[i]);
    let outil = '';
    if (mode === 'placer') outil = `<p class="consigne">Fais glisser une étiquette sur sa case, ou touche l'étiquette puis la case.</p><div class="etiquettes">${reste.map(i => `<button class="etiq ${SC.choix === i ? 'sel' : ''}" draggable="true" data-a="etiq" data-i="${i}">${esc(sc.trous[i].n)}</button>`).join('')}</div>`;
    else if (mode === 'cliquer') outil = reste.length ? `<p class="demande">Où se trouve : <b>${esc(sc.trous[reste[0]].n)}</b> ?</p>` : '';
    else outil = `<p class="consigne">Écris le nom de chaque case numérotée, puis vérifie.</p><div class="saisies">${sc.trous.map((t, i) => `<label><span>${i + 1}</span><input data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false"></label>`).join('')}</div>
        <div class="actions"><button class="btn" data-a="verifier">Vérifier</button></div>`;
    page(`<button class="lien retour" data-a="schema" data-id="${sc.id}">← Changer de mode</button>
      <div class="sc-pc"><div class="sc-gauche"><h1>${esc(sc.titre)}</h1><div class="sc-zone">${svgSchema(sc, SC)}</div></div>
      <div class="sc-outils">${outil}<div id="sc-fin"></div></div></div>`);
    if (!reste.length && mode !== 'ecrire') finSchema();
  }
  function poser(i, cible) { // i = étiquette choisie, cible = case visée
    const { sc } = SC;
    if (SC.rempli[cible]) return;
    if (norm(sc.trous[i].n) === norm(sc.trous[cible].n)) { SC.rempli[cible] = true; SC.faux = null; SC.choix = null; J.bip(true); }
    else { SC.erreurs++; SC.faux = cible; J.bip(false); }
    dessinerSchema();
  }
  function verifierSchema() {
    const { sc } = SC; let bons = 0;
    document.querySelectorAll('.saisies input').forEach(inp => { const i = +inp.dataset.i, ok = memeMot(inp.value, sc.trous[i]); if (ok) bons++; inp.disabled = true; inp.parentNode.classList.add(ok ? 'juste' : 'faux'); if (!ok) inp.value = (inp.value ? inp.value + ' → ' : '→ ') + sc.trous[i].n; });
    SC.erreurs = sc.trous.length - bons; SC.tout = true;
    document.querySelector('.sc-zone').innerHTML = svgSchema(sc, SC);
    document.querySelector('[data-a="verifier"]').remove();
    finSchema();
  }
  function finSchema() {
    if (SC.fini) return; SC.fini = true;
    const { sc } = SC, p = Math.max(0, 1 - SC.erreurs / sc.trous.length), st = E('sch')[sc.id] || (E('sch')[sc.id] = { best: 0, n: 0 });
    st.best = Math.max(st.best, p); st.n++; st.d = J.jour();
    const gain = Math.round(p * 30); J.S.xp += gain; J.sauver(); J.majBarre(); if (p >= 0.8) J.fete();
    document.getElementById('sc-fin').innerHTML = `<div class="verdict ${p >= 0.6 ? 'ok' : 'ko'}"><h3>${p === 1 ? 'Schéma parfait !' : p >= 0.6 ? 'Schéma complété' : 'À retravailler'} · ${pct(p)} · +${gain} pts</h3>
      <p>${SC.erreurs ? SC.erreurs + ' erreur' + (SC.erreurs > 1 ? 's' : '') + '. Regarde bien le schéma complet ci-dessus.' : 'Aucune erreur.'}</p>
      <div class="actions">${J.seance ? '<button class="btn" data-a="etape">Suite de la séance →</button>' : ''}<button class="btn ${J.seance ? 'second' : ''}" data-a="schema" data-id="${sc.id}">↻ Refaire dans un autre mode</button>
      <button class="btn second" data-a="schemas">Autres schémas</button></div></div>`;
  }

  // ---------- Questions ouvertes ----------
  let OU = null;
  function ouvertes(id) {
    const l = id ? duTheme(I.ouvertes, id) : I.ouvertes.filter(x => dansP(x.theme));
    if (PCm()) {
      const codes = UES().filter(c => l.some(x => (theme(x.theme) || {}).code === c));
      if (ouvUE && !codes.includes(ouvUE)) ouvUE = '';
      const vis = ouvUE ? l.filter(x => (theme(x.theme) || {}).code === ouvUE) : l;
      const faites = l.filter(x => E('ouv')[x.id]), m = faites.length ? Math.round(moy(faites.map(x => E('ouv')[x.id].p)) * 100) : null;
      const idA = id ? ` data-id="${id}"` : '';
      const carte = x => { const st = E('ouv')[x.id], t = theme(x.theme) || {}, p = st ? Math.round(st.p * 100) : null;
        return `<button class="ov-carte" data-a="ouverte" data-id="${x.id}" style="--t:${t.couleur || 'var(--marque)'}"><span class="ov-type">${x.cas ? '🩺 Situation' : '✍️ Question'}</span>
          <b>${esc(x.q)}</b><small>${esc(t.code || '')} · ${esc((t.nom || '').replace(' (Réussis ton IFSI)', ''))}</small>
          <em class="${p === null ? '' : p >= 70 ? 'ok' : p >= 40 ? 'moyen' : 'ko'}">${p === null ? 'Pas encore faite' : 'Ton auto-évaluation : ' + p + ' %'}</em></button>`; };
      page(`<div class="selpc ovpc">
        <aside class="selpc-gauche">
          <h1>✍️ Questions ouvertes</h1>
          <div class="rl-boite">${J.champRech(rechOuv, 'Chercher une question, un thème…')}</div>
          <ol class="ov-etapes"><li><span><b>Rédige</b> ta réponse comme au partiel.</span></li><li><span><b>Compare</b> avec la réponse attendue.</span></li><li><span><b>Coche</b> les éléments que tu avais.</span></li></ol>
          <div class="suivi-stats"><div class="suivi-stat"><b>${faites.length} / ${l.length}</b><span>Questions faites</span></div><div class="suivi-stat"><b>${m === null ? '—' : m + ' %'}</b><span>Moyenne</span></div></div>
          ${l.length ? `<div class="ov-series"><button class="btn" data-a="serie" data-n="3"${idA}>▶ Série de 3 questions</button><button class="btn second" data-a="serie" data-n="5"${idA}>Série de 5</button></div>` : ''}
          ${codes.length > 1 ? `<p class="fpc-somt">Par UE</p><nav class="selpc-doms ov-ues"><button class="selpc-dom ${ouvUE ? '' : 'on'}" data-a="ouvUE" data-ue=""${idA}><span class="selpc-dt"><b>Toutes les UE</b></span><em class="cpc-pct">${l.length}</em></button>
            ${codes.map(c => { const n = l.filter(x => (theme(x.theme) || {}).code === c).length; return `<button class="selpc-dom ${ouvUE === c ? 'on' : ''}" data-a="ouvUE" data-ue="${esc(c)}"${idA}><span class="selpc-dt"><b>${esc(c)}</b></span><em class="cpc-pct">${n}</em></button>`; }).join('')}</nav>` : ''}
        </aside>
        <section class="selpc-droite ov-droite">
          ${vis.length ? `<div class="ov-grille cpc-anim">${vis.map(carte).join('')}</div>` : '<p class="conseil" style="margin:24px">Pas encore de question ouverte pour ce thème.</p>'}
        </section></div>`);
      const dr = document.querySelector('.ov-droite'), orig = dr.innerHTML;
      J.brancherRech(document.querySelector('.ovpc .rl-boite'), q => { rechOuv = q;
        if (!q) { dr.innerHTML = orig; return; }
        const r = l.filter(x => { const t = theme(x.theme) || {}; return J.correspond([x.q, x.cas || '', t.nom, t.code, t.ue].join(' '), q); });
        dr.innerHTML = `<p class="rl-compte">${r.length} question${r.length > 1 ? 's' : ''} pour « ${esc(q)} »${ouvUE ? ' (toutes les UE)' : ''}</p>${r.length ? `<div class="ov-grille cpc-anim">${r.map(carte).join('')}</div>` : '<p class="rl-vide">Aucune question ne correspond. Essaie un autre mot.</p>'}`; });
      return;
    }
    page(`${RETOUR}<h1>✍️ Questions ouvertes</h1><p class="sous">Tu rédiges, puis tu compares avec la réponse attendue et tu coches toi-même les éléments que tu avais.</p>
      ${l.length ? `<div class="actions"><button class="btn" data-a="serie" data-id="${id || ''}">▶ Série de 3 questions</button></div>` : '<p class="conseil">Pas encore de question ouverte pour ce thème.</p>'}
      ${UES().map(code => { const t = l.filter(x => (theme(x.theme) || {}).code === code); if (!t.length) return '';
        return `<h3 class="ue-titre">${esc(code)}</h3><div class="liste">${t.map(x => { const st = E('ouv')[x.id]; return `<button class="ligne" data-a="ouverte" data-id="${x.id}"><span class="ico">${x.cas ? '🩺' : '✍️'}</span>
          <span><b>${esc(x.q.length > 110 ? x.q.slice(0, 110) + '…' : x.q)}</b><small>${esc((theme(x.theme) || {}).nom || '')} · ${st ? 'auto-évaluation ' + pct(st.p) : 'jamais faite'}</small></span></button>`; }).join('')}</div>`; }).join('')}`);
  }
  const choisirOuvertes = (n, id) => { const l = id ? duTheme(I.ouvertes, id) : I.ouvertes.filter(x => dansP(x.theme)); return J.melange(l).sort((a, b) => ((E('ouv')[a.id] || {}).p || -1) - ((E('ouv')[b.id] || {}).p || -1)).slice(0, n).map(x => x.id); };
  function ouverte(id) {
    const o = I.ouvertes.find(x => x.id === id); if (!o) return ouvertes();
    const s = theme(o.theme) || {};
    page(`<button class="lien retour" data-a="ouvertes">← Toutes les questions</button>
      <div class="carte ouverte"><div class="ou-q"><div class="code">${esc(s.code || '')} · ${esc(s.nom || '')}${OU ? ' · question ' + (OU.i + 1) + ' / ' + OU.ids.length : ''}</div>
        ${o.cas ? `<p class="situation">${o.cas}</p>` : ''}<h2>${esc(o.q)}</h2></div><div class="ou-rep">
        <textarea id="rep" rows="7" placeholder="Rédige ta réponse comme le jour du partiel…"></textarea>
        <div class="actions"><button class="btn" data-a="corriger" data-id="${id}">Voir la réponse attendue</button></div><div id="corrige"></div></div></div>`);
    document.getElementById('rep').focus();
  }
  function corriger(id) {
    const o = I.ouvertes.find(x => x.id === id); if (!o) return;
    document.getElementById('rep').readOnly = true; document.querySelector('[data-a="corriger"]').remove();
    document.getElementById('corrige').innerHTML = `<div class="attendu"><h3>Réponse attendue</h3><p>${o.attendu}</p><p class="sources">Source : ${esc(o.src || '')}</p>
      <h3>Coche les éléments présents dans ta réponse</h3><div class="cles">${o.cles.map((c, i) => `<label><input type="checkbox" data-k="${i}"> <span>${c}</span></label>`).join('')}</div>
      <div class="actions"><button class="btn" data-a="noter" data-id="${id}">Enregistrer mon auto-évaluation</button></div></div>`;
  }
  function noter(id) {
    const o = I.ouvertes.find(x => x.id === id), n = document.querySelectorAll('.cles input:checked').length, p = n / o.cles.length;
    const st = E('ouv')[id] || (E('ouv')[id] = { n: 0 }); st.p = p; st.n++; st.d = J.jour();
    const gain = Math.round(p * 20); J.S.xp += gain; J.sauver(); J.majBarre();
    const suivant = OU && OU.i < OU.ids.length - 1;
    document.querySelector('[data-a="noter"]').parentNode.innerHTML = `<p class="note"><b>${n} / ${o.cles.length} éléments · +${gain} pts.</b> ${p < 0.6 ? 'Relis la fiche de cours, puis refais cette question dans quelques jours.' : 'Bien. Elle reviendra plus tard pour vérifier que ça tient.'}</p>
      ${suivant ? '<button class="btn" data-a="ouvsuiv">Question suivante →</button>' : J.seance ? '<button class="btn" data-a="etape">Suite de la séance →</button>' : '<button class="btn" data-a="ouvertes">Autres questions</button>'}
      <button class="btn second" data-a="fiche" data-id="${o.theme}">📖 Revoir la fiche</button>`;
  }

  // ---------- Partiel blanc ----------
  let PB = null;
  function partiel() {
    PB = null;
    const h = E('partiels');
    if (PCm()) {
      const seg = (nom, vals, def, aff) => `<div class="pb-seg" data-pour="${nom}">${vals.map(v => `<button type="button" data-v="${v}" class="${v === def ? 'on' : ''}">${aff(v)}</button>`).join('')}</div><input type="hidden" id="${nom}" value="${def}">`;
      const der = h.slice(-10), moyN = der.length ? (der.reduce((n, x) => n + x.note, 0) / der.length).toFixed(1).replace('.', ',') : null;
      page(`<div class="selpc pbpc">
        <aside class="selpc-gauche">
          <h1>📝 Partiel blanc</h1>
          <p class="sous" style="margin:0">Comme le jour J : pas de correction pendant l'épreuve, note sur 20 et corrigé détaillé à la fin.</p>
          <label class="pb-lab">UE<select id="pb-ue"><option value="">${J.choisis().length ? 'Toute ma sélection' : 'Toutes les UE'}</option>${UES().map(c => `<option>${esc(c)}</option>`).join('')}</select></label>
          <div class="pb-lab">Nombre de questions${seg('pb-n', [10, 20, 30, 40], 20, v => v)}</div>
          <div class="pb-lab">Durée${seg('pb-d', [10, 20, 30, 45], 20, v => v + ' min')}</div>
          <button class="btn pb-go" data-a="pbgo">▶ Commencer l'épreuve</button>
        </aside>
        <section class="selpc-droite pb-droite">
          <div class="suivi-bloc"><h2>📈 Tes derniers partiels blancs</h2>
          ${der.length ? `<div class="pb-moy"><b>${moyN} / 20</b><span>moyenne des ${der.length} dernier${der.length > 1 ? 's' : ''}</span></div>
            <div class="pb-graph">${der.map(x => `<div class="pb-col"><span class="pb-n">${x.note}</span><i style="height:${Math.max(4, x.note / 20 * 100)}%" class="${x.note >= 10 ? 'ok' : 'ko'}"></i><small>${x.d.split('-').reverse().slice(0, 2).join('/')}</small></div>`).join('')}</div>
            <div class="tabwrap"><table><thead><tr><th>Date</th><th>UE</th><th>Note</th></tr></thead><tbody>${der.slice().reverse().map(x => `<tr><td>${x.d.split('-').reverse().join('/')}</td><td>${esc(x.ue || 'Toutes')}</td><td><b>${x.note} / 20</b></td></tr>`).join('')}</tbody></table></div>`
          : `<div class="pb-vide"><div class="gros">📝</div><b>Pas encore de partiel blanc</b><p>Lance ton premier à gauche : ta note et ta progression s'afficheront ici.</p>
            <ul><li>⏱️ Le chrono tourne : quand il est fini, la copie est rendue.</li><li>🙈 Aucune correction pendant l'épreuve.</li><li>📋 À la fin : note sur 20 et corrigé de chaque question.</li></ul></div>`}</div>
        </section></div>`);
      document.querySelectorAll('.pb-seg').forEach(g => g.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; g.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); document.getElementById(g.dataset.pour).value = b.dataset.v; }));
      return;
    }
    page(`${RETOUR}<h1>📝 Partiel blanc</h1><p class="sous">Comme le jour J : pas de correction pendant l'épreuve, note sur 20 et corrigé détaillé à la fin.</p>
      <div class="carte reglages"><label>UE<select id="pb-ue"><option value="">${J.choisis().length ? 'Toute ma sélection' : 'Toutes les UE'}</option>${UES().map(c => `<option>${esc(c)}</option>`).join('')}</select></label>
        <label>Nombre de questions<select id="pb-n"><option>10</option><option selected>20</option><option>30</option><option>40</option></select></label>
        <label>Durée<select id="pb-d"><option value="10">10 minutes</option><option value="20" selected>20 minutes</option><option value="30">30 minutes</option><option value="45">45 minutes</option></select></label>
        <button class="btn" data-a="pbgo">Commencer l'épreuve</button></div>
      ${h.length ? `<h3 class="ue-titre">Tes derniers partiels blancs</h3><div class="tabwrap"><table><thead><tr><th>Date</th><th>UE</th><th>Note</th></tr></thead><tbody>${h.slice(-8).reverse().map(x => `<tr><td>${x.d.split('-').reverse().join('/')}</td><td>${esc(x.ue || 'Toutes')}</td><td><b>${x.note} / 20</b></td></tr>`).join('')}</tbody></table></div>` : ''}`);
  }
  function pbGo() {
    const ue = document.getElementById('pb-ue').value, n = +document.getElementById('pb-n').value, d = +document.getElementById('pb-d').value;
    const banque = P().filter(s => !ue || s.code === ue).flatMap(J.toutes);
    const qs = J.melange(banque).slice(0, n).map(J.preparer);
    if (!qs.length) return;
    PB = { ue, qs, i: 0, rep: {}, fin: Date.now() + d * 60000 };
    pbQuestion();
    chrono = setInterval(() => { const el = document.getElementById('pb-temps'); if (J.ecran !== 'partiel') { PB = null; return clearInterval(chrono); } if (!el || !PB) return clearInterval(chrono); const r = Math.max(0, PB.fin - Date.now()); el.textContent = Math.floor(r / 60000) + ':' + String(Math.floor(r / 1000) % 60).padStart(2, '0'); el.classList.toggle('urgent', r < 120000); if (!r) pbFin(); }, 500);
  }
  function pbGarder() { const q = PB.qs[PB.i], inp = document.getElementById('pb-num'); if (q.t === 'num' && inp) { if (inp.value.trim()) PB.rep[PB.i] = inp.value; else delete PB.rep[PB.i]; } }
  function pbQuestion() {
    const q = PB.qs[PB.i], s = theme(q.sid) || {}, r = PB.rep[PB.i];
    const zone = q.t === 'num' ? `<div class="saisie"><input id="pb-num" inputmode="decimal" autocomplete="off" value="${esc(r || '')}" placeholder="Ta réponse"><span>${esc(q.u || '')}</span></div>`
      : `<div class="choix ${q.t === 'vf' ? 'vf' : ''}">${q.opts.map((o, k) => `<button data-a="pbrep" data-k="${k}" class="${(q.t === 'multi' ? (r || []).includes(k) : r === k) ? 'sel' : ''}"><span>${esc(o.t)}</span></button>`).join('')}</div>`;
    const html = `<div class="garde"><div class="g-haut"><b>Question ${PB.i + 1} / ${PB.qs.length}</b><span class="etat" id="pb-temps">…</span></div>
      <div class="grille-pb">${PB.qs.map((_, k) => `<button data-a="pbva" data-k="${k}" class="${k === PB.i ? 'ici' : ''} ${PB.rep[k] !== undefined && !(Array.isArray(PB.rep[k]) && !PB.rep[k].length) ? 'fait' : ''}">${k + 1}</button>`).join('')}</div>
      <div class="carte"><small class="sources">${esc(s.code || '')} · ${esc(s.nom || '')}</small><h2 class="pb-q">${esc(q.q)}</h2>${q.t === 'multi' ? '<p class="consigne">Plusieurs bonnes réponses.</p>' : ''}${zone}</div>
      <div class="actions"><button class="btn second" data-a="pbva" data-k="${PB.i - 1}" ${PB.i ? '' : 'disabled'}>← Précédente</button>
        ${PB.i < PB.qs.length - 1 ? `<button class="btn" data-a="pbva" data-k="${PB.i + 1}">Suivante →</button>` : ''}<button class="btn ${PB.i < PB.qs.length - 1 ? 'second' : ''}" data-a="pbfin">Rendre ma copie</button></div></div>`;
    J.ecran = 'partiel'; J.app.innerHTML = html; J.majBarre();
  }
  const pbJuste = (q, r) => { if (r === undefined) return false; if (q.t === 'num') { const v = parseFloat(String(r).replace(/\s/g, '').replace(',', '.')); return Math.abs(v - q.r) <= (q.tol === undefined ? 0.011 : q.tol); } if (q.t === 'multi') return q.opts.every((o, k) => o.ok === r.includes(k)); return !!(q.opts[r] && q.opts[r].ok); };
  const bonne = q => q.t === 'num' ? J.nb(q.r) + ' ' + (q.u || '') : q.opts.filter(o => o.ok).map(o => o.t).join(' · ');
  function pbFin() {
    if (!PB) return; pbGarder(); clearInterval(chrono);
    const P = PB; PB = null;
    const res = P.qs.map((q, k) => ({ q, r: P.rep[k], ok: pbJuste(q, P.rep[k]) })), bons = res.filter(x => x.ok).length, note = Math.round(bons / P.qs.length * 200) / 10;
    res.forEach(x => { if (!x.q.id) return; const st = J.S.q[x.q.id] || (J.S.q[x.q.id] = { b: 0, ok: 0, ko: 0 }); if (x.ok) { st.ok++; st.b = Math.min(3, st.b + 1); } else { st.ko++; st.b = 0; } st.d = J.jour(); });
    E('partiels').push({ d: J.jour(), ue: P.ue, note, n: P.qs.length }); J.S.xp += bons * 8; J.sauver(); if (note >= 14) J.fete();
    const dit = x => x.r === undefined ? 'pas de réponse' : x.q.t === 'num' ? x.r : x.q.t === 'multi' ? x.r.map(k => x.q.opts[k].t).join(' · ') || 'pas de réponse' : x.q.opts[x.r].t;
    page(`${RETOUR}<div class="bilan"><div class="gros">${note >= 14 ? '🏆' : note >= 10 ? '💪' : '📖'}</div><h1>${note} / 20</h1><p class="sous">${bons} bonnes réponses sur ${P.qs.length}${P.ue ? ' · ' + esc(P.ue) : ''} · +${bons * 8} pts</p>
      <div class="actions" style="justify-content:center"><button class="btn" data-a="partiel">↻ Nouveau partiel blanc</button><button class="btn second" data-a="bord">📊 Tableau de bord</button></div>
      <div class="carte corrige"><h3>Corrigé détaillé</h3>${res.map((x, k) => `<div class="err ${x.ok ? 'bon' : ''}"><b>${k + 1}. ${esc(x.q.q)}</b>
        <small>Ta réponse : ${esc(dit(x))} ${x.ok ? '✔' : '✘'}</small>${x.ok ? '' : `<span>✔ ${esc(bonne(x.q))}</span>`}<small>${esc(x.q.e || '')}</small></div>`).join('')}</div></div>`);
  }

  // ---------- Séance du jour ----------
  const delai = b => [1, 2, 5, 12][b] || 1;
  function prioriteQ(q) { const st = J.S.q[q.id], s = theme(q.sid) || {}; let p = Math.random() * 0.8 + urgence(s.code) * 0.6; if (!st) return p + 1.2; const age = st.d ? -jours(st.d) : 30; return p + (age >= delai(st.b) ? 2 + (3 - st.b) * 0.3 : -1); }
  function seanceDuJour() {
    const qcm = P().flatMap(J.toutes).map(q => ({ q, p: prioriteQ(q) })).sort((a, b) => b.p - a.p).slice(0, 12).map(x => x.q);
    const sc = J.melange(I.schemas.filter(x => dansP(x.theme))).sort((a, b) => ((E('sch')[a.id] || {}).best || -1) - ((E('sch')[b.id] || {}).best || -1))[0];
    const etapes = [{ t: 'qcm', l: qcm }]; if (sc) etapes.push({ t: 'schema', id: sc.id }); const ou = choisirOuvertes(2); if (ou.length) etapes.push({ t: 'ouvertes', ids: ou });
    J.seance = { etapes, i: -1 };
    page(`${RETOUR}<div class="bilan"><div class="gros">📅</div><h1>Ta séance du jour</h1>
      <p class="sous">Le jeu a choisi ce que tu as raté, pas encore vu, ou pas revu depuis longtemps, en tenant compte des dates de tes partiels${J.choisis().length ? ', <b>dans ta sélection</b>' : ''}.</p>
      <div class="gains"><div class="chiffre"><b>${qcm.length}</b><span>QCM</span></div>${sc ? '<div class="chiffre"><b>1</b><span>Schéma</span></div>' : ''}${ou.length ? `<div class="chiffre"><b>${ou.length}</b><span>Questions ouvertes</span></div>` : ''}</div>
      <div class="actions" style="justify-content:center"><button class="btn" data-a="etape">▶ Commencer</button></div></div>`);
  }
  function suite() {
    const se = J.seance; if (!se) return J.accueil();
    se.i++;
    const e = se.etapes[se.i];
    if (!e) {
      J.seance = null; OU = null; E('seance').d = J.jour(); J.S.xp += 40; J.sauver(); J.fete();
      return page(`${RETOUR}<div class="bilan"><div class="gros">🎉</div><h1>Séance du jour terminée !</h1><p class="sous">+40 pts de prime. Reviens demain : les questions ratées aujourd'hui reviendront en premier.</p>
        <div class="actions" style="justify-content:center"><button class="btn" data-a="accueil">🏠 Retour à l'accueil</button><button class="btn second" data-a="bord">📊 Tableau de bord</button></div></div>`);
    }
    if (e.t === 'qcm') return J.lancer('jour', e.l);
    if (e.t === 'schema') return schema(e.id, 'placer');
    OU = { ids: e.ids, i: 0 }; ouverte(e.ids[0]);
  }
  J.suiteBilan = mode => J.seance && mode === 'jour' ? '<button class="btn" data-a="etape">Suite de la séance →</button>' : '';

  // ---------- Tableau de bord ----------
  const barre = (v, c) => v === null ? '<span class="vide">—</span>' : `<span class="mini" style="--c:${c}"><i style="width:${Math.round(v * 100)}%"></i></span><small>${pct(v)}</small>`;
  function bord() {
    J.oublierTheme && J.oublierTheme(); J.setOnglet('suivi');
    const plan = J.SERVICES.map(s => ({ s, score: (1 - mTheme(s)) * urgence(s.code) })).sort((a, b) => b.score - a.score).slice(0, 4), totalQ = J.SERVICES.reduce((n, s) => n + s.questions.length, 0);
    return bordPC(plan, totalQ);
    page(`${RETOUR}<h1 class="titre-page">📊 Suivi</h1><p class="sous">Ta progression, les dates de tes partiels et ce qu'il faut revoir. <button class="lien" data-a="badges">🏅 Voir mes badges</button> · <button class="lien" data-a="avis">💬 Donner mon avis</button></p>
      <div class="chiffres"><div class="chiffre"><b>${pct(moy(J.SERVICES.map(mTheme)))}</b><span>Maîtrise globale</span></div>
        <div class="chiffre"><b>${Object.keys(J.S.q).length} / ${totalQ}</b><span>QCM déjà vus</span></div>
        <div class="chiffre"><b>${Object.keys(E('sch')).length} / ${I.schemas.length}</b><span>Schémas faits</span></div>
        <div class="chiffre"><b>${Object.keys(E('ouv')).length} / ${I.ouvertes.length}</b><span>Questions ouvertes faites</span></div>
        <div class="chiffre"><b>🔥 ${J.S.serie}</b><span>Jours d'affilée</span></div></div>
      <div class="carte"><h3>🗓️ À réviser en priorité</h3><div class="liste">${plan.map(x => { const d = E('dates')[x.s.code]; return `<button class="ligne" data-a="service" data-id="${x.s.id}"><span class="ico">${x.s.icone}</span>
        <span><b>${esc(x.s.nom)}</b><small>${esc(x.s.code)} · maîtrise ${pct(mTheme(x.s))}${d && jours(d) >= 0 ? ' · partiel dans ' + jours(d) + ' j' : ''}</small></span></button>`; }).join('')}</div></div>
      <h3 class="ue-titre">Dates de tes partiels et maîtrise par UE</h3>
      ${UEStout().map(code => { const t = J.SERVICES.filter(s => s.code === code), d = E('dates')[code] || '';
        return `<details class="carte ue" ${d && jours(d) >= 0 && jours(d) < 21 ? 'open' : ''}><summary><b>${esc(code)}</b> <span class="ue-nom">${esc(t[0].ue)}</span>
          <span class="droite">${barre(moy(t.map(mTheme)), t[0].couleur)}</span></summary>
          <label class="date">Date du partiel <input type="date" data-ue="${esc(code)}" value="${d}"> ${d ? (jours(d) >= 0 ? '<b>dans ' + jours(d) + ' jour' + (jours(d) > 1 ? 's' : '') + '</b>' : 'passé') : ''}</label>
          <div class="tabwrap"><table><thead><tr><th>Thème</th><th>QCM</th><th>Schémas</th><th>Questions ouvertes</th><th>Fiche</th></tr></thead><tbody>
          ${t.map(s => `<tr><td><button class="lien" data-a="service" data-id="${s.id}">${esc(s.nom)}</button></td><td>${barre(mQcm(s), s.couleur)}</td><td>${barre(mSch(s), s.couleur)}</td><td>${barre(mOuv(s), s.couleur)}</td><td>${E('lu')[s.id] ? '✔ lue' : I.cours[s.id] ? 'à lire' : '—'}</td></tr>`).join('')}</tbody></table></div></details>`; }).join('')}`);
  }

  // Suivi sur ordinateur : pleine page, résumé à gauche, partiels et UE à droite
  function bordPC(plan, totalQ) {
    const p0 = document.querySelector('.suivi-droite'), y = p0 ? p0.scrollTop : 0;
    const ouverts = new Set([...document.querySelectorAll('.suivi-ue details[open]')].map(x => x.dataset.code));
    const g = moy(J.SERVICES.map(mTheme)), pr = prochain(), err = J.nbErreurs();
    const anneau = `<svg viewBox="0 0 120 120" class="anneau"><circle cx="60" cy="60" r="50" class="fond-a"/><circle cx="60" cy="60" r="50" class="val-a" style="stroke-dasharray:${Math.round(g * 314)} 314"/></svg>`;
    const stat = (v, t) => `<div class="suivi-stat"><b>${v}</b><span>${t}</span></div>`;
    const dans = d => d ? (jours(d) >= 0 ? `dans <b>${jours(d)} jour${jours(d) > 1 ? 's' : ''}</b>` : 'passé') : 'pas de date';
    page(`<div class="tete-mob"><button class="tm-retour" data-a="retourPrec" aria-label="Revenir à la page d'avant">←</button><h1>📊 Mon suivi</h1><span class="tm-chip">${pct(g)} maîtrisé</span></div>
      <div class="selpc suivi-pc vue-${suiviVue}">
      <aside class="selpc-gauche">
        <h1>📊 Suivi</h1>
        <div class="suivi-glob">${anneau}<div class="suivi-pct"><b>${pct(g)}</b><span>maîtrise globale</span></div></div>
        <div class="suivi-stats">${stat(Object.keys(J.S.q).length + ' / ' + totalQ, 'QCM vus')}${stat(Object.keys(E('sch')).length + ' / ' + I.schemas.length, 'Schémas faits')}${stat(Object.keys(E('ouv')).length + ' / ' + I.ouvertes.length, 'Questions ouvertes')}${stat('🔥 ' + J.S.serie, 'Jours d\'affilée')}</div>
        <div class="suivi-proch">${pr ? `⏳ Prochain partiel : <b>${esc(pr[0])}</b><br>dans <b>${jours(pr[1])} jour${jours(pr[1]) > 1 ? 's' : ''}</b>` : '🗓️ Ajoute la date de tes partiels à droite pour avoir un planning.'}</div>
        <div class="suivi-liens">${err ? `<button class="btn" data-a="erreurs">🩹 Revoir mes ${err} erreur${err > 1 ? 's' : ''}</button>` : ''}<button class="btn second" data-a="badges">🏅 Mes badges</button><button class="lien" data-a="avis">💬 Donner mon avis</button></div>
      </aside>
      <section class="selpc-droite suivi-droite">
        <div class="suivi-onglets"><button data-a="suiviVue" data-v="prio" class="${suiviVue === 'prio' ? 'on' : ''}">🎯 Priorités</button><button data-a="suiviVue" data-v="ue" class="${suiviVue === 'ue' ? 'on' : ''}">🗓️ Mes UE et partiels</button></div>
        <div class="suivi-bloc sb-prio"><h2>🎯 À réviser en priorité</h2>
          <div class="suivi-prio">${plan.map(x => { const d = E('dates')[x.s.code], m = mTheme(x.s); return `<button class="suivi-carte" data-a="service" data-id="${x.s.id}" style="--c:${x.s.couleur}"><span class="ico">${x.s.icone}</span><b>${esc(x.s.nom.replace(' (Réussis ton IFSI)', ''))}</b>
            <small>${esc(x.s.code)}${d && jours(d) >= 0 ? ' · partiel dans ' + jours(d) + ' j' : ''}</small><span class="suivi-barre"><i style="width:${Math.round(m * 100)}%"></i></span><small>maîtrise ${pct(m)}</small></button>`; }).join('')}</div></div>
        <div class="suivi-bloc sb-ue"><h2>🗓️ Mes partiels et mes UE</h2><p class="sous">Mets la date de chaque partiel : la séance du jour donnera la priorité aux UE les plus proches.</p>
          ${UEStout().map(code => { const t = J.SERVICES.filter(s => s.code === code), d = E('dates')[code] || '', m = moy(t.map(mTheme)), proche = d && jours(d) >= 0 && jours(d) < 21;
            return `<div class="suivi-ue ${proche ? 'proche' : ''}" style="--c:${t[0].couleur}">
              <div class="suivi-uel"><div class="suivi-uen"><b>${esc(code)}</b><span>${esc(t[0].ue)}</span></div>
                <div class="suivi-uem"><span class="suivi-barre"><i style="width:${Math.round(m * 100)}%"></i></span><small>${pct(m)}</small></div>
                <label class="suivi-date"><input type="date" data-ue="${esc(code)}" value="${d}"><small>${dans(d)}</small></label></div>
              <details data-code="${esc(code)}" ${ouverts.has(code) ? 'open' : ''}><summary>Voir les ${t.length} thème${t.length > 1 ? 's' : ''}</summary>
                <div class="tabwrap"><table><thead><tr><th>Thème</th><th>QCM</th><th>Schémas</th><th>Questions ouvertes</th><th>Fiche</th></tr></thead><tbody>
                ${t.map(s => `<tr><td><button class="lien" data-a="service" data-id="${s.id}">${esc(s.nom)}</button></td><td>${barre(mQcm(s), s.couleur)}</td><td>${barre(mSch(s), s.couleur)}</td><td>${barre(mOuv(s), s.couleur)}</td><td>${E('lu')[s.id] ? '✔ lue' : I.cours[s.id] ? 'à lire' : '—'}</td></tr>`).join('')}</tbody></table></div></details></div>`; }).join('')}</div>
      </section></div>`);
    const p2 = document.querySelector('.suivi-droite'); if (p2) p2.scrollTop = y;
  }

  // ---------- Actions ----------
  J.actions = {
    cours, fiche: el => fiche(el.dataset.id), imprimer: () => window.print(),
    lu: el => { E('lu')[el.dataset.id] = J.jour(); J.S.xp += 5; J.sauver(); J.majBarre(); el.textContent = '✔ Fiche lue'; el.disabled = true; },
    schemas: el => schemas(el.dataset.id), schema: el => schema(el.dataset.id, el.dataset.m),
    etiq: el => { SC.choix = +el.dataset.i; SC.faux = null; dessinerSchema(); },
    trou: el => { if (!SC || SC.fini) return; const c = +el.dataset.i; if (SC.mode === 'placer') { if (SC.choix !== null) poser(SC.choix, c); } else if (SC.mode === 'cliquer') { const r = SC.ordre.filter(i => !SC.rempli[i]); if (r.length) { if (norm(SC.sc.trous[r[0]].n) === norm(SC.sc.trous[c].n) && !SC.rempli[c]) { SC.rempli[c] = true; SC.faux = null; J.bip(true); } else { SC.erreurs++; SC.faux = c; J.bip(false); } dessinerSchema(); } } },
    verifier: verifierSchema,
    suiviVue: el => { suiviVue = el.dataset.v; const p = document.querySelector('.suivi-pc'); if (p) { p.classList.remove('vue-prio', 'vue-ue'); p.classList.add('vue-' + suiviVue); } document.querySelectorAll('.suivi-onglets button').forEach(b => b.classList.toggle('on', b.dataset.v === suiviVue)); const d = document.querySelector('.suivi-droite'); if (d) d.scrollTop = 0; },
    ouvUE: el => { ouvUE = el.dataset.ue; ouvertes(el.dataset.id || undefined); },
    ouvertes: el => { OU = null; ouvertes(el.dataset.id); }, ouverte: el => { OU = null; ouverte(el.dataset.id); },
    serie: el => { const ids = choisirOuvertes(+el.dataset.n || 3, el.dataset.id); if (ids.length) { OU = { ids, i: 0 }; ouverte(ids[0]); } },
    ouvsuiv: () => { OU.i++; ouverte(OU.ids[OU.i]); }, corriger: el => corriger(el.dataset.id), noter: el => noter(el.dataset.id),
    partiel, pbgo: pbGo, pbfin: () => { if (!PB) return; pbGarder(); const vides = PB.qs.length - Object.keys(PB.rep).length; if (!vides) return pbFin(); J.demander({ titre: 'Rendre ta copie ?', texte: 'Il reste ' + vides + ' question' + (vides > 1 ? 's' : '') + ' sans réponse.', oui: 'Rendre ma copie', non: 'Continuer le partiel', ico: '📝' }).then(ok => { if (ok) pbFin(); }); },
    pbva: el => { pbGarder(); PB.i = Math.max(0, Math.min(PB.qs.length - 1, +el.dataset.k)); pbQuestion(); },
    pbrep: el => { const q = PB.qs[PB.i], k = +el.dataset.k; if (q.t === 'multi') { const r = PB.rep[PB.i] || []; PB.rep[PB.i] = r.includes(k) ? r.filter(x => x !== k) : r.concat(k); } else PB.rep[PB.i] = PB.rep[PB.i] === k ? undefined : k; if (PB.rep[PB.i] === undefined) delete PB.rep[PB.i]; pbQuestion(); },
    jour: seanceDuJour, etape: suite, bord, entrainer, surprise: () => J.salle(),
    plein: () => { const el = document.querySelector('.salle'); if (!el) return; if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else (el.requestFullscreen || el.webkitRequestFullscreen).call(el); }
  };
  document.addEventListener('input', e => { if (e.target.id === 'rech') document.getElementById('resultats').innerHTML = listeCours(e.target.value); });
  document.addEventListener('change', e => { const ue = e.target.dataset && e.target.dataset.ue; if (ue && e.target.type === 'date') { if (e.target.value) E('dates')[ue] = e.target.value; else delete E('dates')[ue]; J.sauver(); bord(); } });
  // Glisser-déposer des étiquettes sur le schéma
  document.addEventListener('dragstart', e => { const el = e.target.closest && e.target.closest('.etiq'); if (el && SC) { e.dataTransfer.setData('text/plain', el.dataset.i); SC.choix = +el.dataset.i; } });
  document.addEventListener('dragover', e => { if (e.target.closest && e.target.closest('.trou')) e.preventDefault(); });
  document.addEventListener('drop', e => { const el = e.target.closest && e.target.closest('.trou'); if (el && SC && SC.mode === 'placer') { e.preventDefault(); const i = parseInt(e.dataTransfer.getData('text/plain'), 10); if (!isNaN(i)) poser(i, +el.dataset.i); } });
})();
