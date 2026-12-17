/* Stage à l'hôpital — moteur du jeu. Les questions sont dans data/. */
(() => {
  'use strict';

  // On ne garde que tes cours : un thème général disparaît dès que son UE est couverte par tes supports.
  const TOUS = (window.IFSI && window.IFSI.services) || [], COUVERTES = new Set(TOUS.filter(s => s.cours).map(s => s.code));
  const SERVICES = TOUS.filter(s => s.cours || !COUVERTES.has(s.code)).sort((a, b) => a.code.localeCompare(b.code) || (b.cours ? 1 : 0) - (a.cours ? 1 : 0));
  const DOM = (window.IFSI && window.IFSI.domaines) || {};
  const DOMS = Object.keys(DOM).filter(d => SERVICES.some(s => s.domaine === d));
  const CLE = 'ifsi-stage-v1';
  // Téléphone : le jeu de l'hôpital en 3D n'y est pas proposé (trop petit, commandes clavier et souris).
  const TEL = (window.matchMedia && matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 700) || /iPhone|Android.+Mobile/.test(navigator.userAgent) || /[?&]tel=1\b/.test(location.search);
  if (TEL) document.documentElement.classList.add('tel');
  const app = document.getElementById('app');
  const barre = document.getElementById('barre');

  // ---------- Outils ----------
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const alea = n => Math.floor(Math.random() * n);
  const pioche = a => a[alea(a.length)];
  const melange = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = alea(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const nb = n => Number(n).toLocaleString('fr-FR', { maximumFractionDigits: 2 });
  const jour = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  // ---------- Sauvegarde ----------
  const vide = () => ({ xp: 0, q: {}, best: {}, gardes: 0, badges: {}, serie: 0, jour: '', calculs: 0, justes: 0, comboMax: 0, son: true, sch: {}, ouv: {}, lu: {}, dates: {}, partiels: [], sel: {}, filtre: 'tout', ferme: {} });
  let S = vide();
  try { S = Object.assign(vide(), JSON.parse(localStorage.getItem(CLE) || '{}')); } catch (e) { /* sauvegarde illisible : on repart de zéro */ }
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) { /* navigation privée */ } };

  // ---------- Ce que Noa a choisi de réviser ----------
  // Rien de coché = tout le programme. Sinon, séance, quiz, partiel, schémas, questions ouvertes et gardes portent sur la sélection.
  const choisis = () => SERVICES.filter(s => (S.sel || {})[s.id]);
  const perim = () => { const l = choisis(); return l.length ? l : SERVICES; };
  const chapitre = s => s.origine ? (s.chapitre || 'Autres cours') : '';
  function groupes(l) {
    const g = [], ifsi = l.filter(s => !s.origine && !s.chapitre);
    if (ifsi.length) g.push({ k: 'ifsi', t: '📘 Mes cours de l\'IFSI', l: ifsi });
    [...new Set(l.filter(s => !s.origine && s.chapitre).map(s => s.chapitre))].forEach(c => g.push({ k: 'ifsi:' + c, t: '📘 Mes cours · ' + c, l: l.filter(s => !s.origine && s.chapitre === c) }));
    [...new Set(l.filter(s => s.origine).map(chapitre))].forEach(c => g.push({ k: 'rti:' + c, t: '📙 Réussis ton IFSI · ' + c, l: l.filter(s => s.origine && chapitre(s) === c) }));
    return g;
  }
  const visibles = () => SERVICES.filter(s => S.filtre === 'ifsi' ? !s.origine : S.filtre === 'rti' ? !!s.origine : true);

  // ---------- Niveaux, étoiles, badges ----------
  const TITRES = ['Nouvelle recrue', 'Stagiaire en observation', 'Stagiaire de confiance', 'Pilier du service', 'Bras droit de l\'équipe', 'Référence du service', 'Future blouse diplômée', 'Major de promo'];
  const seuil = n => 50 * n * (n + 1);
  const niveau = xp => { let n = 0; while (xp >= seuil(n + 1)) n++; return n; };
  const titre = n => TITRES[Math.min(n, TITRES.length - 1)];
  const nbEtoiles = p => p === undefined ? 0 : p >= 1 ? 3 : p >= 0.75 ? 2 : p >= 0.5 ? 1 : 0;
  const etoiles = n => '<span class="etoiles">' + [1, 2, 3].map(i => `<span class="${i <= n ? '' : 'off'}">⭐</span>`).join('') + '</span>';
  const maitrise = s => s.questions.filter((_, i) => (S.q[s.id + '#' + i] || {}).b > 0).length / s.questions.length;
  const domaineOk = d => SERVICES.filter(s => s.domaine === d).every(s => nbEtoiles(S.best[s.id]) >= 2);

  const BADGES = [
    { id: 'premiere', e: '🩺', n: 'Première garde', d: 'Terminer une garde', t: () => S.gardes >= 1 },
    { id: 'sansfaute', e: '💯', n: 'Sans faute', d: 'Finir une garde à 100 %', t: b => b && b.pct === 1 },
    { id: 'combo', e: '🔥', n: 'En feu', d: '8 bonnes réponses d\'affilée', t: () => S.comboMax >= 8 },
    { id: 'calcul', e: '🧮', n: 'As du calcul de dose', d: '20 calculs justes', t: () => S.calculs >= 20 },
    { id: 'cent', e: '📚', n: 'Cent réponses justes', d: '100 bonnes réponses au total', t: () => S.justes >= 100 },
    { id: 'assidu', e: '📅', n: 'Assiduité', d: 'Réviser 3 jours de suite', t: () => S.serie >= 3 },
    { id: 'semaine', e: '🗓️', n: 'Semaine complète', d: 'Réviser 7 jours de suite', t: () => S.serie >= 7 },
    { id: 'nuit', e: '🌙', n: 'Oiseau de nuit', d: 'Réussir une garde de nuit (75 %)', t: b => b && b.mode === 'nuit' && b.pct >= 0.75 },
    { id: 'domaine', e: '🥈', n: 'Domaine validé', d: '2 étoiles dans tous les thèmes d\'un domaine', t: () => DOMS.some(domaineOk) },
    { id: 'hopital', e: '🥇', n: 'Tout l\'hôpital', d: '2 étoiles dans les 5 domaines', t: () => DOMS.every(domaineOk) }
  ];

  // ---------- Son et fête ----------
  let audio;
  function bip(ok) {
    if (!S.son) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
      o.connect(g); g.connect(audio.destination);
      o.frequency.setValueAtTime(ok ? 660 : 200, t);
      if (ok) o.frequency.setValueAtTime(880, t + 0.09);
      g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      o.start(t); o.stop(t + 0.3);
    } catch (e) { /* pas de son, pas grave */ }
  }
  function fete() {
    const f = document.getElementById('fete');
    f.innerHTML = Array.from({ length: 26 }, () => `<span style="left:${alea(100)}%;animation-delay:${Math.random() * 0.6}s">${pioche(['⭐', '🎉', '💊', '🩺', '❤️', '✨'])}</span>`).join('');
    setTimeout(() => { f.innerHTML = ''; }, 2600);
  }

  // ---------- Calculs de doses tirés au hasard ----------
  const CALCULS = [
    () => { const v = pioche([250, 500, 1000]), h = pioche([2, 4, 6, 8, 12]); const x = v * 20 / (h * 60);
      return { q: `Tu dois passer ${nb(v)} mL de soluté en ${h} heures avec un perfuseur standard. Quel débit en gouttes par minute (arrondi à la goutte) ?`, r: Math.round(x), u: 'gouttes/min', tol: 0.6,
        e: `${nb(v)} × 20 = ${nb(v * 20)} gouttes. ${h} h = ${h * 60} minutes. ${nb(v * 20)} ÷ ${h * 60} = ${nb(x)}, soit ${Math.round(x)} gouttes par minute.` }; },
    () => { const m = pioche([{ n: 'furosémide', c: 20, v: 2, d: [10, 30, 40] }, { n: 'amoxicilline', c: 1000, v: 10, d: [250, 500, 750] }, { n: 'paracétamol', c: 1000, v: 100, d: [500, 750] }, { n: 'morphine (10 mg ramenés à 10 mL)', c: 10, v: 10, d: [2, 3, 5] }, { n: 'tramadol', c: 100, v: 2, d: [50, 75] }]); const d = pioche(m.d); const x = d * m.v / m.c;
      return { q: `Prescription : ${nb(d)} mg de ${m.n}. Tu disposes de ${nb(m.c)} mg dans ${nb(m.v)} mL. Combien de mL prélèves-tu ?`, r: x, u: 'mL',
        e: `Produit en croix : ${nb(d)} × ${nb(m.v)} ÷ ${nb(m.c)} = ${nb(x)} mL.` }; },
    () => { const v = pioche([48, 50]), h = pioche(v === 48 ? [4, 6, 8, 12, 24] : [2, 4, 5, 10]); const x = v / h;
      return { q: `Une seringue électrique de ${v} mL doit passer en ${h} heures. Quel débit règles-tu en mL par heure ?`, r: x, u: 'mL/h', tol: 0.06,
        e: `${v} mL ÷ ${h} h = ${nb(x)} mL par heure.` }; },
    () => { const p = pioche([{ n: 'glucosé à 5 %', k: 5 }, { n: 'glucosé à 10 %', k: 10 }, { n: 'sérum physiologique à 0,9 %', k: 0.9 }]), v = pioche([250, 500, 1000]); const x = p.k * v / 100;
      return { q: `Combien de grammes de produit actif contient une poche de ${nb(v)} mL de ${p.n} ?`, r: x, u: 'g',
        e: `${nb(p.k)} % = ${nb(p.k)} g pour 100 mL. Pour ${nb(v)} mL : ${nb(p.k)} × ${nb(v / 100)} = ${nb(x)} g.` }; },
    () => { const g = pioche([0.25, 0.5, 1.5, 2, 0.075]);
      return { q: `Convertis ${nb(g)} g en milligrammes.`, r: g * 1000, u: 'mg', e: `1 g = 1 000 mg, donc ${nb(g)} × 1 000 = ${nb(g * 1000)} mg.` }; },
    () => { const kg = pioche([12, 18, 24, 30]), d = pioche([10, 15]); const x = kg * d;
      return { q: `Un enfant de ${kg} kg doit recevoir du paracétamol à ${d} mg par kg et par prise. Combien de mg par prise ?`, r: x, u: 'mg', e: `${kg} kg × ${d} mg = ${nb(x)} mg par prise.` }; }
  ];
  const calculAuHasard = serv => Object.assign({ t: 'num', gen: true, sid: serv.id }, pioche(CALCULS)());

  // ---------- Composition d'une garde ----------
  const PERSOS = [['👩‍⚕️', 'Ta tutrice de stage'], ['👨‍⚕️', 'L\'infirmier du service'], ['🧑‍🏫', 'Ta formatrice de l\'IFSI'], ['👩‍💼', 'La cadre de santé'], ['🧑‍⚕️', 'L\'interne de garde']];
  const toutes = serv => serv.questions.map((q, i) => Object.assign({}, q, { id: serv.id + '#' + i, sid: serv.id }));
  const urgence = q => { const st = S.q[q.id]; return (st ? st.b + 1 : 0) + Math.random() * 0.9; }; // jamais vue, puis les moins bien sues

  function preparer(q) {
    q = Object.assign({}, q);
    q.perso = pioche(PERSOS);
    if (q.t === 'qcm') q.opts = melange(q.c.map((t, i) => ({ t, ok: i === q.r })));
    if (q.t === 'multi') q.opts = melange(q.c.map((t, i) => ({ t, ok: q.r.includes(i) })));
    if (q.t === 'vf') q.opts = [{ t: 'Vrai', ok: q.r === true }, { t: 'Faux', ok: q.r === false }];
    return q;
  }
  function composer(mode, serv) {
    let l;
    if (mode === 'service') {
      const n = serv.questions.length >= 25 ? 15 : 8;
      l = toutes(serv).sort((a, b) => urgence(a) - urgence(b)).slice(0, n);
      if (serv.calculs) l = l.slice(0, 5).concat([1, 2, 3].map(() => calculAuHasard(serv)));
    } else if (mode === 'erreurs') {
      l = perim().flatMap(toutes).filter(q => (S.q[q.id] || {}).ko > 0 && S.q[q.id].b < 2);
      l = melange(l).slice(0, 10);
    } else {
      l = melange(perim().flatMap(toutes)).slice(0, 13);
      const calc = perim().find(s => s.calculs);
      if (calc) l = l.concat([calculAuHasard(calc), calculAuHasard(calc)]);
    }
    return melange(l).map(preparer);
  }
  const nbErreurs = () => perim().flatMap(toutes).filter(q => (S.q[q.id] || {}).ko > 0 && S.q[q.id].b < 2).length;

  // Recherche en direct : les résultats changent à chaque lettre, sans recharger la page
  const sansAccent = t => String(t || '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const correspond = (texte, q) => { const h = sansAccent(texte); return sansAccent(q).split(' ').filter(Boolean).every(m => h.includes(m)); };
  const champRech = (q, ph) => `<div class="rl"><span class="rl-ico">🔎</span><input type="search" class="rl-in" placeholder="${esc(ph)}" value="${esc(q || '')}" autocomplete="off" enterkeyhint="search"><button type="button" class="rl-x" aria-label="Effacer la recherche" ${q ? '' : 'hidden'}>✕</button></div>`;
  function brancherRech(boite, lancer) {
    const inp = boite && boite.querySelector('.rl-in'), x = boite && boite.querySelector('.rl-x'); if (!inp) return;
    let t = null; const go = () => { x.hidden = !inp.value; lancer(inp.value.trim()); };
    inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(go, 110); });
    inp.addEventListener('keydown', e => { if (e.key === 'Escape' && inp.value) { e.stopPropagation(); inp.value = ''; go(); } if (e.key === 'Enter') inp.blur(); });
    x.addEventListener('click', () => { inp.value = ''; go(); inp.focus(); });
    if (inp.value) go();
  }
  const texteTheme = s => [s.nom, s.ue, s.code, s.lieu, (DOM[s.domaine] || {}).nom, (s.fiche || []).join(' ')].join(' ');

  // Profil (prénom et photo), gardé sur l'appareil avec la progression
  const prof = () => S.profil || (S.profil = {});
  const prenom = () => (prof().nom || '').trim();
  const avatar = (cls = '') => prof().photo ? `<img class="avatar ${cls}" src="${prof().photo}" alt="">` : `<span class="avatar avatar-ini ${cls}">${prenom() ? esc(prenom()[0].toUpperCase()) : '👤'}</span>`;
  function choisirPhoto(fichier) {
    if (!fichier || !/^image\//.test(fichier.type)) return;
    const lire = new FileReader();
    lire.onload = () => { const img = new Image(); img.onload = () => {
      const c = document.createElement('canvas'), t = 200, cote = Math.min(img.width, img.height); c.width = c.height = t;
      c.getContext('2d').drawImage(img, (img.width - cote) / 2, (img.height - cote) / 2, cote, cote, 0, 0, t, t);
      prof().photo = c.toDataURL('image/jpeg', 0.82); sauver(); badges(); }; img.src = lire.result; };
    lire.readAsDataURL(fichier);
  }
  document.addEventListener('change', e => { if (e.target && e.target.id === 'photo-moi') choisirPhoto(e.target.files[0]); });
  let tNom = null; document.addEventListener('input', e => { if (!e.target || e.target.id !== 'nom-moi') return; clearTimeout(tNom); const v = e.target.value; tNom = setTimeout(() => { prof().nom = v.trim().slice(0, 24); sauver(); majBarre(); }, 300); });

  // Fenêtre de confirmation aux couleurs de l'appli (remplace la fenêtre grise du navigateur)
  function demander(o) {
    return new Promise(fin => {
      const f = document.createElement('div'); f.className = 'fenetre-fond';
      f.innerHTML = `<div class="fenetre" role="dialog" aria-modal="true"><div class="fenetre-ico ${o.danger ? 'danger' : ''}">${o.ico || (o.danger ? '⚠️' : '👋')}</div>
        <h2>${esc(o.titre)}</h2>${o.texte ? `<p>${esc(o.texte)}</p>` : ''}
        <div class="fenetre-btns"><button class="btn second" data-f="non">${esc(o.non || 'Annuler')}</button><button class="btn ${o.danger ? 'danger' : ''}" data-f="oui">${esc(o.oui || 'OK')}</button></div></div>`;
      const fermer = v => { document.removeEventListener('keydown', clavier, true); f.classList.add('sort'); setTimeout(() => f.remove(), 160); fin(v); };
      const clavier = e => { e.stopPropagation(); if (e.key === 'Escape') { e.preventDefault(); fermer(false); } else if (e.key === 'Enter') { e.preventDefault(); fermer(true); } };
      f.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('[data-f]'); if (b) fermer(b.dataset.f === 'oui'); else if (e.target === f) fermer(false); });
      document.addEventListener('keydown', clavier, true);
      document.body.appendChild(f); setTimeout(() => f.querySelector('[data-f="oui"]').focus(), 30);
    });
  }

  // ---------- Écrans ----------
  let G = null;      // garde en cours
  let R = null;      // salle en cours (visite du service)
  let ecran = 'accueil';

  function majBarre() {
    const n = niveau(S.xp), a = seuil(n), b = seuil(n + 1);
    barre.innerHTML = `<div class="barre-in">
      <button class="logo" data-a="accueil">🏥 <span>Stage à l'hôpital</span></button>
      <div class="niv"><small><b>Niv. ${n + 1} · ${esc(titre(n))}</b><span>${S.xp} / ${b} pts</span></small>
        <div class="jauge"><i style="width:${Math.round((S.xp - a) / (b - a) * 100)}%"></i></div></div>
      <span class="pc-espace"></span>
      <button class="pastille pc-seul ${ecran === 'accueil' ? 'pc-on' : ''}" data-a="accueil" title="Revenir aux cases de l'accueil">🏠 <span>Accueil</span></button>
      <button class="pastille pc-seul ${ecran === 'choisir' ? 'pc-on' : ''}" data-a="onglet" data-o="choisir" title="Choisir les thèmes à réviser">🎯 <span>Mes thèmes</span></button>
      <button class="pastille pc-seul ${onglet === 'suivi' && ecran !== 'accueil' && ecran !== 'badges' ? 'pc-on' : ''}" data-a="onglet" data-o="suivi" title="Ta progression et tes partiels">📊 <span>Suivi</span></button>
      <button class="pastille pc-seul pc-niv ${ecran === 'badges' ? 'pc-on' : ''}" data-a="badges" title="${S.xp} / ${b} points · ${S.serie} jour(s) d'affilée">${avatar('mini')} <span>${prenom() ? esc(prenom()) + ' · ' : ''}Niv. ${n + 1}</span>${S.serie ? ' · 🔥 ' + S.serie : ''}</button>
      <span class="pastille" title="Jours de révision d'affilée">🔥 ${S.serie}</span>
      <button class="pastille" data-a="badges" title="Badges et progression">🏅</button>
      <button class="pastille" data-a="son" title="Son">${S.son ? '🔊' : '🔇'}</button>
    </div>`;
    majNav();
  }

  function porte(s) {
    return `<button class="porte" style="--c:${s.couleur}" data-a="service" data-id="${s.id}">
      <span class="ico">${s.icone}</span><span class="code">${esc(s.code)}${(S.sel || {})[s.id] ? ' · 🎯' : ''}</span>
      <span class="nom">${esc(s.nom)}</span><span class="lieu">${esc(s.lieu)}</span>
      <span class="bas"><span class="mini"><i style="width:${Math.round(maitrise(s) * 100)}%"></i></span>${etoiles(nbEtoiles(S.best[s.id]))}</span>
    </button>`;
  }
  // ---------- Barre d'onglets en bas : une page par usage, pour ne pas tout mettre au même endroit ----------
  const ONGLETS = [['accueil', '🏠', 'Accueil'], ['badges', '', 'Moi']]; // le reste est dans les cases de l'accueil et la page Moi
  let onglet = 'accueil';
  let domActif = '', coursDom = '', coursUE = '', coursCh = '', rechCours = '', rechThemes = '';
  const MOB = () => !(window.matchMedia && matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)').matches);
  let themeRetour = ''; // thème d'où l'on vient : les « retour » y ramènent
  const TOUCHE = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  const PC = () => true; // même interface partout (ordinateur, tablette, téléphone) ; la mise en page s'adapte en CSS
  function majNav() {
    const n = document.getElementById('onglets'); if (!n) return;
    const cache = ['garde', 'salle', 'partiel'].includes(ecran);
    n.hidden = cache; document.body.classList.toggle('avec-onglets', !cache);
    n.innerHTML = ONGLETS.map(o => `<button data-a="onglet" data-o="${o[0]}" class="${onglet === o[0] ? 'on' : ''}" aria-current="${onglet === o[0] ? 'page' : 'false'}"><span class="i">${o[0] === 'badges' ? avatar('mini') : o[1]}</span><span class="t">${o[2]}</span></button>`).join('');
  }
  const setOnglet = o => { onglet = o; majNav(); };

  // Accueil : seulement l'essentiel du jour
  function accueil() {
    themeRetour = ''; rechCours = ''; rechThemes = ''; if (window.JEU) window.JEU.seance = null; // revenir à l'accueil arrête la séance en cours
    ecran = 'accueil'; G = null; R = null; onglet = 'accueil';
    app.innerHTML = (window.JEU && JEU.accueilResume ? JEU.accueilResume(prenom() ? 'Bonjour ' + esc(prenom()) + ' 👋' : S.gardes || Object.keys(S.q).length ? 'Bon retour 👋' : 'Bienvenue 👋') : '');
    majBarre(); window.scrollTo(0, 0);
  }

  // Affiche le niveau de Mes cours retenu et le note dans l'historique (le retour du téléphone y revient aussi)
  function allerNiveau() { programme(); const st = { ifsi: 1, a: 'coursNiv', ds: { d: coursDom, u: coursUE, c: coursCh } }; etatActuel = st; try { history.pushState(st, ''); } catch (e) { /* rien */ } }

  // Téléphone et tablette : Mes cours en grandes cases, niveau par niveau (domaines → UE → thèmes)
  function coursTuiles(V, F) {
    const m = l => Math.round(l.reduce((n, s) => n + maitrise(s), 0) / Math.max(1, l.length) * 100);
    const barre = p => `<span class="ct-barre"><i style="width:${p}%"></i></span>`;
    let titre = '📚 Mes cours', chip = V.length + ' thèmes', corps = '', haut = '';
    if (coursDom && !V.some(s => s.domaine === coursDom)) { coursDom = ''; coursUE = ''; }
    if (!coursDom) {
      haut = `<div class="rl-boite">${champRech(rechCours, 'Chercher un thème, une UE, un mot…')}</div>
        <div class="cpc-filtres">${[['tout', 'Tout'], ['ifsi', 'Cours IFSI'], ['rti', 'Réussis ton IFSI']].map(c => `<button class="${F === c[0] ? 'on' : ''}" data-a="filtre" data-f="${c[0]}">${c[1]}</button>`).join('')}</div>`;
      corps = DOMS.filter(d => V.some(s => s.domaine === d)).map(d => { const l = V.filter(s => s.domaine === d), ues = new Set(l.map(s => s.code)).size;
        return `<button class="case ct-case" data-a="coursDom" data-d="${d}" style="--c:${DOM[d].couleur}"><span class="case-i ct-lettre">${d}</span><b>${esc(DOM[d].nom)}</b><small>${ues} UE · ${l.length} thèmes</small>${barre(m(l))}</button>`; }).join('');
    } else if (!coursUE) {
      const l = V.filter(s => s.domaine === coursDom), ues = [...new Set(l.map(s => s.code))];
      titre = `<span class="ct-pastille" style="--c:${DOM[coursDom].couleur}">${coursDom}</span> ${esc(DOM[coursDom].nom)}`; chip = ues.length + ' UE';
      corps = ues.map(code => { const t = l.filter(s => s.code === code);
        return `<button class="case ct-case" data-a="coursUE" data-d="${coursDom}" data-u="${esc(code)}" style="--c:${DOM[coursDom].couleur}"><span class="case-i ct-lettre ct-ue">${esc(code.replace(/^UE\s*/, ''))}</span><b>${esc(t[0].ue)}</b><small>${t.length} thème${t.length > 1 ? 's' : ''}</small>${barre(m(t))}</button>`; }).join('');
    } else if (!coursCh && groupes(V.filter(s => s.domaine === coursDom && s.code === coursUE)).length > 1) {
      const t = V.filter(s => s.domaine === coursDom && s.code === coursUE), gr = groupes(t);
      titre = `<span class="ct-pastille" style="--c:${DOM[coursDom].couleur}">${esc(coursUE.replace(/^UE\s*/, ''))}</span> ${esc(t[0].ue)}`; chip = gr.length + ' chapitres';
      corps = gr.map(g => { const nom = g.t.replace(/^📘 Mes cours · |^📙 Réussis ton IFSI · /, ''), rti = g.k.startsWith('rti');
        return `<button class="case ct-case" data-a="coursCh" data-d="${coursDom}" data-u="${esc(coursUE)}" data-c="${esc(g.k)}" style="--c:${rti ? '#b8860b' : DOM[coursDom].couleur}"><span class="case-i">${rti ? '📙' : '📘'}</span><b>${esc(nom)}</b><small>${rti ? 'Réussis ton IFSI · ' : ''}${g.l.length} thème${g.l.length > 1 ? 's' : ''}</small>${barre(m(g.l))}</button>`; }).join('')
        + `<button class="ct-viser" data-a="viser" data-ids="${t.map(s => s.id).join(',')}">🎯 Réviser toute cette UE</button>`;
    } else {
      let t = V.filter(s => s.domaine === coursDom && s.code === coursUE);
      const gch = coursCh ? groupes(t).find(g => g.k === coursCh) : null; if (gch) t = gch.l;
      titre = `<span class="ct-pastille" style="--c:${DOM[coursDom].couleur}">${esc(coursUE.replace(/^UE\s*/, ''))}</span> ${esc(gch ? gch.t.replace(/^📘 Mes cours · |^📙 Réussis ton IFSI · /, '') : (t[0] || {}).ue || coursUE)}`; chip = t.length + ' thème' + (t.length > 1 ? 's' : '');
      corps = t.map(s => `<button class="case ct-case ct-theme" data-a="service" data-id="${s.id}" style="--c:${s.couleur}"><span class="case-i">${s.icone}</span><b>${esc(s.nom.replace(' (Réussis ton IFSI)', ''))}</b><small>${s.questions.length} questions${(S.lu || {})[s.id] ? ' · lu' : ''}</small>${barre(Math.round(maitrise(s) * 100))}</button>`).join('')
        + `<button class="ct-viser" data-a="viser" data-ids="${t.map(s => s.id).join(',')}">🎯 Réviser ${gch ? 'ce chapitre' : 'toute cette UE'}</button>`;
    }
    app.innerHTML = `<div class="ct"><div class="tete-mob ct-tete"><button class="tm-retour" data-a="coursHaut" aria-label="Revenir en arrière">←</button><h1>${titre}</h1><span class="tm-chip">${chip}</span></div>
      ${haut}<div class="ct-zone"><div class="ct-grille cpc-anim">${corps}</div></div></div>`;
    if (!coursDom) {
      const zone = document.querySelector('.ct-zone'), origine = zone.innerHTML;
      brancherRech(document.querySelector('.ct .rl-boite'), q => { rechCours = q;
        if (!q) { zone.innerHTML = origine; return; }
        const r = V.filter(s => correspond(texteTheme(s), q));
        zone.innerHTML = `<p class="rl-compte">${r.length} thème${r.length > 1 ? 's' : ''} pour « ${esc(q)} »</p><div class="ct-grille cpc-anim">${r.map(s => `<button class="case ct-case ct-theme" data-a="service" data-id="${s.id}" style="--c:${s.couleur}"><span class="case-i">${s.icone}</span><b>${esc(s.nom.replace(' (Réussis ton IFSI)', ''))}</b><small>${esc(s.code)}</small></button>`).join('') || '<p class="rl-vide">Aucun thème ne correspond. Essaie un autre mot.</p>'}</div>`; });
    }
    majBarre(); window.scrollTo(0, 0);
  }

  // Mes cours : tout le programme, rangé par domaine, UE et chapitre
  function programme() {
    themeRetour = '';
    ecran = 'cours'; G = null; R = null; onglet = 'cours';
    const V = visibles(), F = S.filtre || 'tout', ferme = S.ferme || {};
    if (MOB()) return coursTuiles(V, F);
    if (PC()) {
      const doms = DOMS.filter(d => V.some(s => s.domaine === d));
      if (!doms.includes(coursDom)) coursDom = doms[0] || '';
      const d = coursDom, l = V.filter(s => s.domaine === d), ues = [...new Set(l.map(s => s.code))];
      const et = x => x.reduce((n, s) => n + nbEtoiles(S.best[s.id]), 0);
      const carte = s => { const m = Math.round(maitrise(s) * 100), lu = (S.lu || {})[s.id]; return `<button class="cpc-carte" data-a="service" data-id="${s.id}" style="--t:${s.couleur}">
        <span class="cpc-ico">${s.icone}</span><span class="cpc-txt"><b>${esc(s.nom.replace(' (Réussis ton IFSI)', ''))}</b><small>${s.questions.length} questions${lu ? ' · fiche lue' : ''}${(S.sel || {})[s.id] ? ' · 🎯' : ''}</small>
        <span class="cpc-bas"><span class="cpc-barre"><i style="width:${m}%"></i></span>${etoiles(nbEtoiles(S.best[s.id]))}</span></span></button>`; };
      app.innerHTML = `<div class="tete-mob"><button class="tm-retour" data-a="retourPrec" aria-label="Revenir à la page d'avant">←</button><h1>📚 Mes cours</h1><span class="tm-chip">${V.length} thèmes</span></div>
      <div class="selpc cpc" style="--c:${d ? DOM[d].couleur : 'var(--marque)'}">
        <aside class="selpc-gauche">
          <h1>📚 Mes cours</h1>
          <div class="rl-boite">${champRech(rechCours, 'Chercher un thème, une UE, un mot…')}</div>
          <div class="cpc-filtres">${[['tout', 'Tout'], ['ifsi', 'Cours IFSI'], ['rti', 'Réussis ton IFSI']].map(c => `<button class="${F === c[0] ? 'on' : ''}" data-a="filtre" data-f="${c[0]}">${c[1]}</button>`).join('')}</div>
          <nav class="selpc-doms">${doms.map(x => { const lx = V.filter(s => s.domaine === x), mx = Math.round(lx.reduce((n, s) => n + maitrise(s), 0) / lx.length * 100);
            return `<button class="selpc-dom ${x === d ? 'on' : ''}" data-a="coursDom" data-d="${x}" style="--c:${DOM[x].couleur}"><span class="dom-lettre">${x}</span><span class="selpc-dt"><b>${esc(DOM[x].nom)}</b><small>${lx.length} thèmes · ${et(lx)} / ${lx.length * 3} ⭐</small></span><em class="cpc-pct">${mx} %</em></button>`; }).join('')}</nav>
        </aside>
        <section class="selpc-droite cpc-droite">
          ${d ? `<header class="selpc-tete"><span class="dom-lettre">${d}</span><div><h2>${esc(DOM[d].nom)}</h2><small>Domaine ${d} · ${ues.length} UE · ${l.length} thèmes · ${et(l)} / ${l.length * 3} ⭐</small></div></header>
          <div class="cpc-anim">${ues.map(code => { const t = l.filter(s => s.code === code), gr = groupes(t), m = Math.round(t.reduce((n, s) => n + maitrise(s), 0) / t.length * 100);
            return `<div class="selpc-ue"><div class="selpc-uet"><div><b class="cpc-uen">${esc(code)} · ${esc(t[0].ue)}</b><span class="cpc-uei">${t.length} thème${t.length > 1 ? 's' : ''} · maîtrise ${m} %</span></div>
              <button class="cpc-viser" data-a="viser" data-ids="${t.map(s => s.id).join(',')}">🎯 Réviser cette UE</button></div>
              ${gr.map(x => `${gr.length > 1 || x.k !== 'ifsi' ? `<div class="selpc-gr">${esc(x.t)}</div>` : ''}<div class="cpc-grille">${x.l.map(carte).join('')}</div>`).join('')}</div>`; }).join('')}</div>` : '<p class="sous" style="padding:24px">Aucun thème avec ce filtre.</p>'}
        </section></div>`;
      const droite = document.querySelector('.cpc-droite'), origine = droite.innerHTML;
      brancherRech(document.querySelector('.cpc .rl-boite'), q => { rechCours = q;
        if (!q) { droite.innerHTML = origine; return; }
        const r = V.filter(s => correspond(texteTheme(s), q));
        droite.innerHTML = `<header class="selpc-tete rl-tete"><span class="dom-lettre">🔎</span><div><h2>${r.length} résultat${r.length > 1 ? 's' : ''}</h2><small>pour « ${esc(q)} » dans tous les domaines</small></div></header>
          <div class="selpc-ue cpc-anim">${r.length ? `<div class="cpc-grille">${r.map(carte).join('')}</div>` : '<p class="rl-vide">Aucun thème ne correspond. Essaie un autre mot.</p>'}
          <button class="lien rl-plein" data-a="cours">Chercher « ${esc(q)} » dans le texte complet des fiches →</button></div>`; });
      majBarre(); window.scrollTo(0, 0); return;
    }
    const chips = `<div class="filtres"><span>Afficher</span>${[['tout', 'Tout'], ['ifsi', '📘 Mes cours de l\'IFSI'], ['rti', '📙 Réussis ton IFSI']].map(c => `<button class="chip ${F === c[0] ? 'on' : ''}" data-a="filtre" data-f="${c[0]}">${c[1]}</button>`).join('')}
      <span class="sep"></span><button class="chip" data-a="replier">Tout replier</button><button class="chip" data-a="deplier">Tout déplier</button></div>`;
    const viser = (l, txt) => `<button class="lien viser" data-a="viser" data-ids="${l.map(s => s.id).join(',')}">🎯 ${txt}</button>`;
    app.innerHTML = `<h1 class="titre-page">📚 Mes cours</h1>
      <p class="sous">Rangés par domaine, puis par UE et par chapitre. Touche un thème pour ouvrir sa fiche, son quiz et ses schémas.</p>
      <button class="btn second recherche" data-a="cours">🔎 Chercher un mot dans toutes les fiches</button>` + chips +
      DOMS.map(d => { const l = V.filter(s => s.domaine === d); if (!l.length) return '';
        const et = l.reduce((n, s) => n + nbEtoiles(S.best[s.id]), 0), ues = [...new Set(l.map(s => s.code))];
        return `<details class="dom" data-dom="${d}" style="--c:${DOM[d].couleur}" ${ferme[d] ? '' : 'open'}>
          <summary class="etage"><span class="lettre">${d}</span><div><h2>${esc(DOM[d].nom)}</h2><span>Domaine ${d} · ${ues.length} UE · ${l.length} thème${l.length > 1 ? 's' : ''} · ${et} / ${l.length * 3} ⭐</span></div><span class="fleche">▾</span></summary>
          ${ues.map(code => { const t = l.filter(s => s.code === code), gr = groupes(t), m = Math.round(t.reduce((n, s) => n + maitrise(s), 0) / t.length * 100);
            return `<div class="ue-bloc"><div class="ue-tete"><h3>${esc(code)} · ${esc(t[0].ue)}</h3><small>${t.length} thème${t.length > 1 ? 's' : ''} · questions maîtrisées ${m} %</small>${viser(t, 'Réviser cette UE')}</div>
              ${gr.map(x => `${gr.length > 1 || x.k !== 'ifsi' ? `<div class="groupe-tete"><span>${esc(x.t)}</span>${gr.length > 1 ? viser(x.l, 'Réviser ce chapitre') : ''}</div>` : ''}<div class="grille">${x.l.map(porte).join('')}</div>`).join('')}</div>`; }).join('')}
        </details>`; }).join('');
    majBarre(); window.scrollTo(0, 0);
  }

  // Page « Choisir quoi réviser » : un arbre domaine → UE → chapitre → thème, avec des cases à cocher.
  function choisir() {
    themeRetour = '';
    const ouverts = new Set([...document.querySelectorAll('.arbre details[open]')].map(x => x.dataset.d)), y = ecran === 'choisir' ? window.scrollY : 0;
    ecran = 'choisir'; G = null; R = null; onglet = 'choisir';
    const sel = S.sel || (S.sel = {}), ch = choisis(), I = window.IFSI || {};
    const nbQ = ch.reduce((n, s) => n + s.questions.length, 0), nbS = (I.schemas || []).filter(x => sel[x.theme]).length, nbO = (I.ouvertes || []).filter(x => sel[x.theme]).length;
    const ids = l => l.map(s => s.id);
    const boite = (l, html, cls) => { const n = l.filter(i => sel[i]).length; return `<label class="coche ${cls}"><input type="checkbox" data-sel="${l.join(',')}" ${n && n === l.length ? 'checked' : ''} ${n && n < l.length ? 'data-mixte="1"' : ''}><span>${html}</span></label>`; };
    const nbT = l => l.filter(s => sel[s.id]).length;
    if (PC()) {
      const panneau = document.querySelector('.selpc-droite'), yp = ecran === 'choisir' && panneau ? panneau.scrollTop : 0;
      if (!DOMS.includes(domActif)) domActif = DOMS.find(d => nbT(SERVICES.filter(s => s.domaine === d))) || DOMS[0];
      const d = domActif, l = SERVICES.filter(s => s.domaine === d), ues = [...new Set(l.map(s => s.code))];
      app.innerHTML = `<div class="tete-mob"><button class="tm-retour" data-a="retourPrec" aria-label="Revenir à la page d'avant">←</button><h1>🎯 Mes thèmes</h1>${ch.length ? `<button class="tm-chip" data-a="viderSel">${ch.length} choisi${ch.length > 1 ? 's' : ''} ✕</button>` : '<span class="tm-chip">Tout coché</span>'}</div>
      <div class="selpc mt-pc" style="--c:${DOM[d].couleur}">
        <aside class="selpc-gauche">
          <h1>🎯 Mes thèmes</h1>
          <div class="selpc-compte"><b>${ch.length || 'Tout'}</b><span>${ch.length ? 'thème' + (ch.length > 1 ? 's' : '') + ' choisi' + (ch.length > 1 ? 's' : '') + `<small>${nbQ} questions · ${nbS} schémas · ${nbO} questions ouvertes</small>` : `le programme<small>Rien de coché = tout le programme (${SERVICES.length} thèmes)</small>`}</span></div>
          <div class="rl-boite">${champRech(rechThemes, 'Chercher un thème à cocher…')}</div>
          <nav class="selpc-doms">${DOMS.map(x => { const lx = SERVICES.filter(s => s.domaine === x), n = nbT(lx);
            return `<button class="selpc-dom ${x === d ? 'on' : ''}" data-a="domSel" data-d="${x}" style="--c:${DOM[x].couleur}"><span class="dom-lettre">${x}</span><span class="selpc-dt"><b>${esc(DOM[x].nom)}</b><small>${lx.length} thèmes</small></span>${n ? `<em>${n === lx.length ? 'Tout' : n}</em>` : ''}</button>`; }).join('')}</nav>
          <div class="selpc-btns"><button class="btn" data-a="jour">📅 Séance du jour</button><button class="btn second" data-a="nuit">⚡ Quiz rapide</button>
          ${ch.length ? '<button class="lien" data-a="viderSel">✖ Tout décocher</button>' : ''}</div>
        </aside>
        <section class="selpc-droite">
          <header class="selpc-tete"><span class="dom-lettre">${d}</span><div><h2>${esc(DOM[d].nom)}</h2><small>Domaine ${d} · ${ues.length} UE · ${l.length} thèmes</small></div>
            ${boite(ids(l), '<b>Tout le domaine</b>', 'selpc-tout')}</header>
          ${ues.map(code => { const t = l.filter(s => s.code === code), gr = groupes(t), m = nbT(t);
            return `<div class="selpc-ue"><div class="selpc-uet">${boite(ids(t), `<b>${esc(code)}</b> · ${esc(t[0].ue)}`, 'n2l')}<span>${m ? m + ' / ' + t.length + ' choisis' : t.length + ' thème' + (t.length > 1 ? 's' : '')}</span></div>
              ${gr.map(x => `${gr.length > 1 ? `<div class="selpc-gr">${boite(ids(x.l), esc(x.t), 'n3l')}</div>` : ''}<div class="selpc-grille">${x.l.map(s => boite([s.id], `<i>${s.icone}</i><span><b>${esc(s.nom.replace(' (Réussis ton IFSI)', ''))}</b><small>${s.questions.length} questions</small></span>`, 'n4l')).join('')}</div>`).join('')}</div>`; }).join('')}
        </section></div>`;
      document.querySelectorAll('[data-mixte]').forEach(i => { i.indeterminate = true; });
      const droiteT = document.querySelector('.selpc-droite'), origineT = droiteT.innerHTML;
      brancherRech(document.querySelector('.selpc .rl-boite'), q => { rechThemes = q;
        if (!q) { droiteT.innerHTML = origineT; document.querySelectorAll('[data-mixte]').forEach(i => { i.indeterminate = true; }); return; }
        const r = SERVICES.filter(s => correspond(texteTheme(s), q));
        droiteT.innerHTML = `<header class="selpc-tete rl-tete"><span class="dom-lettre">🔎</span><div><h2>${r.length} thème${r.length > 1 ? 's' : ''} trouvé${r.length > 1 ? 's' : ''}</h2><small>pour « ${esc(q)} » · coche ceux à réviser</small></div>${r.length > 1 ? boite(ids(r), '<b>Tout cocher</b>', 'selpc-tout') : ''}</header>
          <div class="selpc-ue cpc-anim">${r.length ? `<div class="selpc-grille">${r.map(s => boite([s.id], `<i>${s.icone}</i><span><b>${esc(s.nom.replace(' (Réussis ton IFSI)', ''))}</b><small>${esc(s.code)} · ${s.questions.length} questions</small></span>`, 'n4l')).join('')}</div>` : '<p class="rl-vide">Aucun thème ne correspond. Essaie un autre mot.</p>'}</div>`;
        document.querySelectorAll('[data-mixte]').forEach(i => { i.indeterminate = true; }); });
      majBarre(); window.scrollTo(0, 0); const p2 = document.querySelector('.selpc-droite'); if (p2) p2.scrollTop = yp;
      return;
    }
    app.innerHTML = `<button class="lien retour" data-a="accueil">🏠 Retour à l'accueil</button>
      <div class="sel-page">
        <aside class="sel-cote carte">
          <h1>🎯 Mes thèmes</h1>
          <p class="sous">Coche ce que tu veux réviser : un domaine entier, une UE ou quelques thèmes. Rien de coché = tout le programme.</p>
          <div class="sel-compte"><b>${ch.length || 'Tout'}</b><span>${ch.length ? 'thème' + (ch.length > 1 ? 's' : '') + ' choisi' + (ch.length > 1 ? 's' : '') : 'le programme (' + SERVICES.length + ' thèmes)'}</span></div>
          ${ch.length ? `<p class="sel-detail">${nbQ} questions · ${nbS} schémas · ${nbO} questions ouvertes</p>` : ''}
          <div class="sel-btns"><button class="btn" data-a="jour">📅 Séance du jour</button><button class="btn second" data-a="nuit">⚡ Quiz rapide</button>
          ${ch.length ? '<button class="btn second" data-a="viderSel">✖ Tout décocher</button>' : ''}</div>
        </aside>
        <div class="arbre">${DOMS.map(d => { const l = SERVICES.filter(s => s.domaine === d), ues = [...new Set(l.map(s => s.code))], n = nbT(l);
          return `<details class="carte dom-sel" data-d="${d}" style="--c:${DOM[d].couleur}" ${ouverts.has(d) || (!ouverts.size && (n || d === DOMS[0])) ? 'open' : ''}><summary>
            <span class="dom-lettre">${d}</span>${boite(ids(l), `<b>${esc(DOM[d].nom)}</b><small>Domaine ${d} · ${ues.length} UE · ${l.length} thèmes${n ? ' · <em>' + n + ' choisi' + (n > 1 ? 's' : '') + '</em>' : ''}</small>`, 'n1')}</summary>
            ${ues.map(code => { const t = l.filter(s => s.code === code), gr = groupes(t), m = nbT(t);
              return `<div class="n2">${boite(ids(t), `<b>${esc(code)}</b> · ${esc(t[0].ue)}${m ? ` <em>${m}/${t.length}</em>` : ''}`, 'n2l')}
                ${gr.map(x => `<div class="n3">${gr.length > 1 ? boite(ids(x.l), esc(x.t), 'n3l') : ''}<div class="n4">${x.l.map(s => boite([s.id], `<i>${s.icone}</i><span><b>${esc(s.nom.replace(' (Réussis ton IFSI)', ''))}</b><small>${s.questions.length} questions</small></span>`, 'n4l')).join('')}</div></div>`).join('')}</div>`; }).join('')}
          </details>`; }).join('')}</div>
      </div>`;
    document.querySelectorAll('[data-mixte]').forEach(i => { i.indeterminate = true; });
    majBarre(); window.scrollTo(0, y);
  }

  function service(id) {
    const s = SERVICES.find(x => x.id === id); if (!s) return accueil();
    ecran = 'service'; G = null; R = null; themeRetour = s.id;
    // On retient où se trouve ce thème dans Mes cours : le retour y ramènera (domaine, UE, chapitre)
    coursDom = s.domaine; coursUE = s.code; { const gr = groupes(visibles().filter(x => x.domaine === s.domaine && x.code === s.code)); const g = gr.length > 1 ? gr.find(x => x.l.some(y => y.id === s.id)) : null; coursCh = g ? g.k : ''; }
    const vues = s.questions.filter((_, i) => S.q[s.id + '#' + i]).length;
    if (PC()) {
      coursDom = s.domaine;
      const I = window.IFSI || {}, sc = (I.schemas || []).filter(x => x.theme === s.id).length, ou = (I.ouvertes || []).filter(x => x.theme === s.id).length;
      const complet = !!(I.cours || {})[s.id], lu = (S.lu || {})[s.id], m = Math.round(maitrise(s) * 100), nq = s.questions.length >= 25 ? 15 : 8;
      const etape = (n, a, ico, t, d, etat, extra) => `<button class="th-etape" data-a="${a}" data-id="${s.id}" ${extra || ''}><span class="th-num">${n}</span><span class="th-ico">${ico}</span><span class="th-et"><b>${t}</b><small>${d}</small></span>${etat ? `<em>${etat}</em>` : ''}<span class="th-go">→</span></button>`;
      const etapes = [etape(1, 'fiche', '📖', 'Lire le cours', complet ? 'La fiche complète, rangée en parties, avec les pièges et l\'essentiel.' : 'La fiche mémo du thème.', lu ? '✔ Lue' : '')];
      etapes.push(etape(2, 'garde', '⚡', 'Faire le quiz', nq + ' questions tirées parmi les ' + s.questions.length + ' de ce thème.', m ? m + ' % maîtrisé' : ''));
      if (sc) etapes.push(etape(etapes.length + 1, 'schemas', '🧩', 'Compléter les schémas', sc + ' schéma' + (sc > 1 ? 's' : '') + ' à légender.', ''));
      if (ou) etapes.push(etape(etapes.length + 1, 'ouvertes', '✍️', 'Questions ouvertes', ou + ' question' + (ou > 1 ? 's' : '') + ' rédigée' + (ou > 1 ? 's' : '') + ' comme au partiel.', ''));
      if (!TEL) etapes.push(etape(etapes.length + 1, 'salle', '🚶', 'Visite du service', 'Le cas pratique en 3D : tu soignes les patients du service.', etoiles(nbEtoiles(S.best[s.id]))));
      app.innerHTML = `<div class="th-pc" style="--c:${s.couleur}">
        <header class="th-tete"><button class="th-retour" data-a="retourCours">← Mes cours</button>
          <span class="th-grosico">${s.icone}</span><div class="th-titre"><small>Domaine ${esc(s.domaine)} · ${esc(s.code)} ${esc(s.ue)}</small><h1>${esc(s.nom.replace(' (Réussis ton IFSI)', ''))}</h1></div>
          <div class="th-chiffres"><div><b>${m} %</b><span>maîtrisé</span></div><div><b>${vues} / ${s.questions.length}</b><span>questions vues</span></div><div><b>${etoiles(nbEtoiles(S.best[s.id]))}</b><span>meilleure note</span></div></div></header>
        <div class="th-corps">
          <section class="th-gauche"><h2>Comment réviser ce thème</h2><p class="sous">Suis les étapes dans l'ordre, ou va directement à ce dont tu as besoin.</p>
            <div class="th-etapes">${etapes.join('')}</div>
            ${TEL ? '' : `<div class="th-vue"><span>🎮 Vue de la visite</span><div class="pb-seg">${[['dessus', 'Vue du dessus'], ['personne', 'Première personne']].map(v => `<button type="button" data-a="vueSet" data-v="${v[0]}" class="${(S.vue === 'dessus' ? 'dessus' : 'personne') === v[0] ? 'on' : ''}">${v[1]}</button>`).join('')}</div></div>`}</section>
          <aside class="th-droite"><h2>📌 À retenir</h2><p class="th-src">${s.origine ? '📙 ' + esc(s.origine) : s.sources ? '📘 Tes cours : ' + s.sources.map(esc).join(' · ') : ''}</p>
            <ul class="th-memo">${s.fiche.map(f => `<li>${esc(f)}</li>`).join('')}</ul></aside>
        </div></div>`;
      majBarre(); window.scrollTo(0, 0); return;
    }
    app.innerHTML = `<button class="lien retour" data-a="programme">← Mes cours</button>
      <div class="carte tete" style="--c:${s.couleur}"><span class="ico">${s.icone}</span>
        <div><div class="code">Domaine ${esc(s.domaine)} · ${esc(s.code)} ${esc(s.ue)}</div><h1>${esc(s.nom)}</h1><div class="lieu">📍 ${esc(s.lieu)}</div></div></div>
      <div class="chiffres">
        <div class="chiffre"><b>${etoiles(nbEtoiles(S.best[s.id]))}</b><span>Meilleure garde</span></div>
        <div class="chiffre"><b>${Math.round(maitrise(s) * 100)} %</b><span>Questions maîtrisées</span></div>
        <div class="chiffre"><b>${vues} / ${s.questions.length}</b><span>Questions déjà vues</span></div>
      </div>
      <div class="actions">${TEL ? `<button class="btn" data-a="garde" data-id="${s.id}">⚡ Quiz sur ce thème</button><button class="btn second off-tel" data-a="salle" data-id="${s.id}">🖥️ Visite du service : sur ordinateur</button>` : `<button class="btn" data-a="salle" data-id="${s.id}">🚶 Entrer dans le service (visite des patients)</button>`}
        <button class="btn second" data-a="garde" data-id="${s.id}">⚡ Quiz rapide (${s.questions.length >= 25 ? 15 : 8} questions)</button></div>
      ${window.JEU && JEU.serviceExtra ? JEU.serviceExtra(s) : ''}
      ${s.origine ? `<p class="sources">📙 ${esc(s.origine)}</p>` : s.sources ? `<p class="sources">📘 Écrit à partir de tes cours : ${s.sources.map(esc).join(' · ')}</p>` : ''}
      <div class="carte fiche"><h3>📌 Fiche mémo à relire avant la garde</h3><ul>${s.fiche.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>`;
    majBarre(); window.scrollTo(0, 0);
  }

  function lancer(mode, serv) {
    const perso = Array.isArray(serv);
    const liste = perso ? serv.map(preparer) : composer(mode, serv);
    if (perso) serv = null;
    if (!liste.length) return accueil();
    G = { mode, serv, liste, i: 0, bons: 0, combo: 0, pts: 0, erreurs: [], repondu: false, minuteur: null };
    ecran = 'garde'; question();
  }

  function question() {
    const q = G.liste[G.i], s = SERVICES.find(x => x.id === q.sid);
    G.repondu = false;
    let zone;
    if (q.t === 'num') {
      zone = `<div class="saisie"><input id="champ" inputmode="decimal" autocomplete="off" placeholder="Ta réponse"><span>${esc(q.u || '')}</span></div>
        <div class="valider"><button class="btn" data-a="valider">Valider</button></div>`;
    } else {
      zone = `<div class="choix ${q.t === 'vf' ? 'vf' : ''}">${q.opts.map((o, i) => `<button data-a="rep" data-i="${i}">${q.t === 'vf' ? '' : `<kbd>${i + 1}</kbd>`}<span>${esc(o.t)}</span></button>`).join('')}</div>` +
        (q.t === 'multi' ? '<div class="valider"><button class="btn" data-a="valider">Valider</button></div>' : '');
    }
    (G.cible || app).innerHTML = `<div class="garde ${G.cible ? 'dlg-in' : ''}">
      ${G.cible ? '' : `<div class="g-haut"><button class="x" data-a="quitter" title="Quitter la garde">✕</button>
        <div class="prog"><i style="width:${G.i / G.liste.length * 100}%"></i></div>
        <span class="combo">${G.combo >= 2 ? '🔥 ×' + G.combo : (G.i + 1) + ' / ' + G.liste.length}</span></div>`}
      ${G.mode === 'nuit' ? '<div class="chrono" id="chrono"><i style="animation-duration:' + (q.t === 'num' ? 75 : 30) + 's"></i></div>' : ''}
      <div class="scene"><div class="perso">${q.perso[0]}</div>
        <div class="bulle"><small>${esc(q.perso[1])} · ${esc(s.code)} ${esc(s.nom)}</small><p>${esc(q.q)}</p></div></div>
      ${q.t === 'multi' ? '<p class="consigne">Plusieurs bonnes réponses : coche-les toutes, puis valide.</p>' : ''}
      ${zone}<div id="verdict"></div></div>`;
    const champ = document.getElementById('champ'); if (champ) champ.focus();
    if (G.mode === 'nuit') G.minuteur = setTimeout(() => conclure(false, true), (q.t === 'num' ? 75 : 30) * 1000);
    majBarre(); if (!G.cible) window.scrollTo(0, 0);
  }

  function repondre(i) {
    if (G.repondu) return;
    const q = G.liste[G.i], btns = [...app.querySelectorAll('.choix button')];
    if (q.t === 'multi') { btns[i].classList.toggle('sel'); return; }
    btns.forEach((b, k) => { if (q.opts[k].ok) b.classList.add('juste'); });
    if (!q.opts[i].ok) btns[i].classList.add('faux');
    conclure(q.opts[i].ok);
  }
  function valider() {
    if (G.repondu) return;
    const q = G.liste[G.i];
    if (q.t === 'multi') {
      const btns = [...app.querySelectorAll('.choix button')];
      if (!btns.some(b => b.classList.contains('sel'))) return;
      let ok = true;
      btns.forEach((b, k) => {
        const sel = b.classList.contains('sel');
        if (sel !== q.opts[k].ok) ok = false;
        if (q.opts[k].ok) b.classList.add('juste'); else if (sel) b.classList.add('faux');
        b.classList.remove('sel');
      });
      conclure(ok);
    } else if (q.t === 'num') {
      const champ = document.getElementById('champ');
      const v = parseFloat(champ.value.replace(/\s/g, '').replace(',', '.'));
      if (isNaN(v)) { champ.focus(); return; }
      conclure(Math.abs(v - q.r) <= (q.tol === undefined ? 0.011 : q.tol));
    }
  }
  const bonneReponse = q => q.t === 'num' ? nb(q.r) + ' ' + (q.u || '') : q.opts.filter(o => o.ok).map(o => o.t).join(' · ');

  function conclure(ok, tempsEcoule) {
    if (G.repondu) return;
    G.repondu = true; clearTimeout(G.minuteur);
    const q = G.liste[G.i];
    const chrono = document.getElementById('chrono'); if (chrono) chrono.classList.add('stop');
    app.querySelectorAll('.choix button, #champ, [data-a="valider"]').forEach(b => { b.disabled = true; });
    let gain = 0;
    if (ok) {
      G.bons++; G.combo++; gain = 10 + Math.min(G.combo - 1, 5) * 2;
      G.pts += gain; S.xp += gain; S.justes++; if (q.t === 'num') S.calculs++;
      S.comboMax = Math.max(S.comboMax, G.combo);
    } else { G.combo = 0; G.erreurs.push(q); }
    if (q.id) {
      const st = S.q[q.id] || (S.q[q.id] = { b: 0, ok: 0, ko: 0 });
      if (ok) { st.ok++; st.b = Math.min(3, st.b + 1); } else { st.ko++; st.b = 0; }
      st.d = jour();
    }
    sauver(); bip(ok);
    const dernier = G.mode !== 'salle' && G.i === G.liste.length - 1;
    document.getElementById('verdict').innerHTML = `<div class="verdict ${ok ? 'ok' : 'ko'}">
      <h3>${ok ? pioche(['Exact !', 'Bien joué !', 'Parfait !', 'C\'est ça !']) + ' +' + gain + ' pts' : (tempsEcoule ? '⏰ Temps écoulé' : 'Pas tout à fait')}</h3>
      <p>${ok ? '' : '<b>Bonne réponse : ' + esc(bonneReponse(q)) + '</b><br>'}${esc(q.e || '')}</p>
      <button class="btn" data-a="suite" id="suite">${dernier ? 'Voir le bilan' : 'Continuer'} →</button></div>`;
    document.getElementById('suite').focus();
    majBarre();
  }

  function suite() {
    if (!G || !G.repondu) return;
    if (G.mode === 'salle') return salleSuite();
    if (G.i < G.liste.length - 1) { G.i++; question(); } else bilan();
  }

  function bilan() {
    const enSalle = G.mode === 'salle', complet = !enSalle || R.objets.filter(o => o.type === 'patient').every(o => o.fait);
    const total = enSalle ? G.posees : G.liste.length, pct = G.bons / total, n = nbEtoiles(pct), avant = niveau(S.xp - G.pts);
    const hygiene = enSalle && complet && R.oublis === 0 ? 20 : 0;
    const prime = (pct === 1 ? 50 : pct >= 0.75 ? 20 : 0) + hygiene;
    S.xp += prime; S.gardes++;
    if ((G.mode === 'service' || (enSalle && complet)) && G.serv) S.best[G.serv.id] = Math.max(S.best[G.serv.id] || 0, pct);
    const auj = jour(), hier = jour(new Date(Date.now() - 864e5));
    if (S.jour !== auj) { S.serie = S.jour === hier ? S.serie + 1 : 1; S.jour = auj; }
    const gagnes = BADGES.filter(b => !S.badges[b.id] && b.t({ pct, mode: G.mode }));
    gagnes.forEach(b => { S.badges[b.id] = auj; });
    sauver();
    const monte = niveau(S.xp) > avant;
    if (n >= 2 || monte || gagnes.length) fete();
    const mode = G.mode, sid = G.serv && G.serv.id, erreurs = G.erreurs;
    ecran = 'bilan';
    app.innerHTML = `<div class="bilan">
      <div class="gros">${pct === 1 ? '🏆' : n >= 2 ? '🎉' : n === 1 ? '💪' : '📖'}</div>
      <h1>${pct === 1 ? 'Garde parfaite !' : n >= 2 ? 'Très belle garde !' : n === 1 ? 'Garde terminée, ça progresse' : 'Garde difficile : relis la fiche et retente'}</h1>
      ${etoiles(n)}
      <div class="gains"><div class="chiffre"><b>${G.bons} / ${total}</b><span>Bonnes réponses</span></div>
        <div class="chiffre"><b>+${G.pts + prime}</b><span>Points gagnés${prime ? ' (dont prime ' + prime + ')' : ''}</span></div>
        <div class="chiffre"><b>🔥 ${S.serie}</b><span>Jour${S.serie > 1 ? 's' : ''} d'affilée</span></div></div>
      ${hygiene ? '<div class="nouveau">🧴 Hygiène des mains parfaite : +20 pts</div><br>' : ''}
      ${monte ? `<div class="nouveau">⬆️ Niveau ${niveau(S.xp) + 1} : ${esc(titre(niveau(S.xp)))}</div><br>` : ''}
      ${gagnes.map(b => `<div class="nouveau">${b.e} Nouveau badge : ${esc(b.n)}</div><br>`).join('')}
      <div class="actions" style="justify-content:center">
        ${window.JEU && JEU.suiteBilan ? JEU.suiteBilan(mode) : ''}
        <button class="btn ${window.JEU && JEU.seance ? 'second' : ''}" data-a="${mode === 'service' ? 'garde' : mode}" data-id="${sid || ''}">↻ Rejouer</button>
        ${themeRetour ? `<button class="btn" data-a="service" data-id="${themeRetour}">← Retour au thème</button>` : mode === 'service' || mode === 'salle' ? `<button class="btn second" data-a="service" data-id="${sid}">📌 Relire la fiche</button>` : ''}
        <button class="btn second" data-a="accueil">🏠 Retour à l'accueil</button></div>
      ${enSalle ? debrief() : ''}
      ${erreurs.length ? `<div class="carte corrige"><h3>À revoir</h3>${erreurs.map(q => `<div class="err"><b>${esc(q.q)}</b><span>✔ ${esc(bonneReponse(q))}</span><small>${esc(q.e || '')}</small></div>`).join('')}</div>` : ''}
    </div>`;
    G = null; R = null; majBarre(); window.scrollTo(0, 0);
  }

  function badges() {
    themeRetour = '';
    ecran = 'badges'; G = null; R = null; onglet = 'badges';
    const totalQ = SERVICES.reduce((n, s) => n + s.questions.length, 0);
    const sues = SERVICES.reduce((n, s) => n + Math.round(maitrise(s) * s.questions.length), 0);
    if (PC()) {
      const n = niveau(S.xp), a = seuil(n), b = seuil(n + 1), ok = BADGES.filter(x => S.badges[x.id]).length, fr = d => d.split('-').reverse().join('/');
      app.innerHTML = `<div class="selpc prog-pc">
        <aside class="selpc-gauche">
          <div class="moi-carte"><label class="moi-photo" title="Choisir une photo">${avatar('grand')}<span class="moi-cam">📷</span><input type="file" id="photo-moi" accept="image/*" hidden></label>
            <div class="moi-id"><small>Ton prénom</small><input id="nom-moi" class="moi-nom" maxlength="24" placeholder="Écris ton prénom" value="${esc(prenom())}" autocomplete="given-name" data-share-edit="prenom">
            ${prof().photo ? '<button class="lien moi-sans" data-a="sansPhoto">Retirer la photo</button>' : '<small class="moi-aide">Touche le rond pour mettre une photo</small>'}</div></div>
          <div class="prog-niv"><span class="prog-nivn">${n + 1}</span><div><small>Niveau</small><b>${esc(titre(n))}</b></div></div>
          <div class="prog-xp"><div class="jauge"><i style="width:${Math.round((S.xp - a) / (b - a) * 100)}%"></i></div><small>${S.xp} / ${b} points · encore ${b - S.xp} pour le niveau ${n + 2}</small></div>
          <div class="suivi-stats">
            <div class="suivi-stat"><b>${S.gardes}</b><span>Séances terminées</span></div>
            <div class="suivi-stat"><b>${S.justes}</b><span>Bonnes réponses</span></div>
            <div class="suivi-stat"><b>${sues} / ${totalQ}</b><span>Questions maîtrisées</span></div>
            <div class="suivi-stat"><b>${S.comboMax}</b><span>Meilleure série de bonnes réponses</span></div>
            <div class="suivi-stat"><b>🔥 ${S.serie}</b><span>Jours d'affilée</span></div>
            <div class="suivi-stat"><b>${ok} / ${BADGES.length}</b><span>Badges obtenus</span></div>
          </div>
          <div class="suivi-liens moi-liens"><button class="btn second" data-a="onglet" data-o="suivi">📊 Mon suivi par UE</button><button class="btn second" data-a="onglet" data-o="choisir">🎯 Mes thèmes</button><button class="btn second" data-a="avis">💬 Donner mon avis</button><button class="btn second" type="button" onclick="window.verifierMaj && verifierMaj(this)">🔄 Mettre à jour</button><button class="lien prog-raz" data-a="raz">Effacer toute ma progression</button></div>
        </aside>
        <section class="selpc-droite prog-droite">
          <div class="suivi-bloc"><h2>🏅 Badges <small>${ok} sur ${BADGES.length} obtenus</small></h2>
            <div class="prog-badges">${BADGES.map(x => { const d = S.badges[x.id]; return `<div class="prog-badge ${d ? 'gagne' : 'off'}"><div class="e">${x.e}</div><b>${esc(x.n)}</b><small>${esc(x.d)}</small><em>${d ? '✔ Obtenu le ' + fr(d) : '🔒 À débloquer'}</em></div>`; }).join('')}</div></div>
        </section></div>`;
      majBarre(); window.scrollTo(0, 0); return;
    }
    app.innerHTML = `<button class="lien retour" data-a="accueil">🏠 Retour à l'accueil</button>
      <h1>Ta progression</h1>
      <div class="chiffres">
        <div class="chiffre"><b>${S.gardes}</b><span>Gardes terminées</span></div>
        <div class="chiffre"><b>${S.justes}</b><span>Bonnes réponses</span></div>
        <div class="chiffre"><b>${sues} / ${totalQ}</b><span>Questions maîtrisées</span></div>
        <div class="chiffre"><b>${S.comboMax}</b><span>Meilleure série</span></div>
      </div>
      <h2>Badges</h2>
      <div class="badges">${BADGES.map(b => `<div class="badge ${S.badges[b.id] ? '' : 'off'}"><div class="e">${b.e}</div><b>${esc(b.n)}</b><small>${esc(b.d)}</small></div>`).join('')}</div>
      <button class="lien" data-a="raz">Effacer toute ma progression</button>`;
    majBarre(); window.scrollTo(0, 0);
  }

  // ---------- Clics et clavier ----------
  const ACTIONS = {
    accueil, badges, suite, valider,
    service: el => service(el.dataset.id),
    garde: el => lancer('service', SERVICES.find(s => s.id === el.dataset.id)),
    salle: el => salle(SERVICES.find(s => s.id === el.dataset.id)),
    dlg: el => R && R.boutons[+el.dataset.i] && R.boutons[+el.dataset.i](),
    agir: () => R && interagir(),
    aller: el => R && allerA(patients()[+el.dataset.i]),
    memo: () => R && !R.dlg && interagir(R.objets.find(o => o.type === 'dossier')),
    conseil: () => R && !R.dlg && interagir(R.objets.find(o => o.type === 'tutrice')),
    vue: () => { S.vue = S.vue === 'dessus' ? 'personne' : 'dessus'; sauver(); sansFPS = false; JEU.actions.entrainer(); },
    domSel: el => { domActif = el.dataset.d; choisir(); },
    retourPrec: () => { if (history.state && history.state.ifsi && history.length > 1 && etatActuel) history.back(); else badges(); },
    sansPhoto: () => { delete prof().photo; sauver(); badges(); },
    vueSet: el => { S.vue = el.dataset.v; sauver(); sansFPS = false; if (ecran === 'service' && themeRetour) service(themeRetour); },
    coursDom: el => { coursDom = el.dataset.d; coursUE = ''; coursCh = ''; programme(); },
    coursUE: el => { coursDom = el.dataset.d; coursUE = el.dataset.u; coursCh = ''; programme(); },
    coursCh: el => { coursDom = el.dataset.d; coursUE = el.dataset.u; coursCh = el.dataset.c; programme(); },
    coursHaut: () => { if (coursCh) coursCh = ''; else if (coursUE) coursUE = ''; else if (coursDom) coursDom = ''; else return accueil(); allerNiveau(); }, // remonte toujours d'un niveau, quel que soit le chemin
    coursNiv: el => { coursDom = el.dataset.d || ''; coursUE = el.dataset.u || ''; coursCh = el.dataset.c || ''; programme(); },
    retourCours: () => allerNiveau(), // retour sur le domaine, l'UE et le chapitre du thème
    nuit: () => lancer('nuit'),
    onglet: el => ({ accueil, cours: () => { if (MOB()) { coursDom = ''; coursUE = ''; coursCh = ''; } programme(); }, entrainer: () => JEU.actions.entrainer(), choisir: () => { ecran = ''; choisir(); }, suivi: () => JEU.actions.bord(), badges })[el.dataset.o](),
    programme: () => { if (MOB()) { coursDom = ''; coursUE = ''; coursCh = ''; } programme(); },
    choisir: () => choisir(),
    viser: el => { S.sel = {}; el.dataset.ids.split(',').forEach(i => { S.sel[i] = true; }); sauver(); window.scrollTo(0, 0); ecran = ''; choisir(); },
    viderSel: () => { S.sel = {}; sauver(); choisir(); },
    filtre: el => { S.filtre = el.dataset.f; sauver(); programme(); },
    replier: () => { S.ferme = {}; DOMS.forEach(d => { S.ferme[d] = true; }); sauver(); programme(); },
    deplier: () => { S.ferme = {}; sauver(); programme(); },
    erreurs: () => lancer('erreurs'),
    rep: el => repondre(+el.dataset.i),
    son: () => { S.son = !S.son; sauver(); majBarre(); },
    quitter: () => demander({ titre: 'Quitter la séance ?', texte: 'Tes points déjà gagnés sont gardés.', oui: 'Quitter', non: 'Continuer', ico: '🚪' }).then(ok => { if (ok && G) { clearTimeout(G.minuteur); if (themeRetour) service(themeRetour); else accueil(); } }),
    raz: () => demander({ titre: 'Effacer toute ta progression ?', texte: 'Points, étoiles, badges et dates de partiels seront supprimés. Impossible de revenir en arrière.', oui: 'Tout effacer', non: 'Garder ma progression', danger: true }).then(ok => { if (ok) { S = vide(); sauver(); accueil(); } })
  };
  // Historique : le bouton « retour » du téléphone, du navigateur ou le geste de balayage ramène à la page d'avant dans l'appli
  const PAGES = ['accueil', 'programme', 'onglet', 'service', 'fiche', 'schemas', 'schema', 'ouvertes', 'ouverte', 'partiel', 'badges', 'bord', 'cours', 'choisir', 'coursDom', 'coursUE', 'coursCh', 'domSel', 'ouvUE', 'jour'];
  let enRetour = false, etatActuel = null, sortieVoulue = false;
  const lancerAction = (a, el) => (ACTIONS[a] || ((window.JEU || {}).actions || {})[a] || (() => {}))(el);
  try { history.replaceState({ ifsi: 1, a: 'accueil', ds: {} }, ''); } catch (e) { /* rien */ }
  window.addEventListener('popstate', e => {
    const st = e.state && e.state.ifsi ? e.state : { a: 'accueil', ds: {} };
    const enCours = (G && (ecran === 'garde' || ecran === 'salle')) || (window.JEU && JEU.ecran === 'partiel');
    const aller = () => { enRetour = true; try { lancerAction(st.a, { dataset: Object.assign({}, st.ds) }); } finally { enRetour = false; } etatActuel = st; };
    if (enCours && !sortieVoulue) {
      try { history.pushState(etatActuel || { ifsi: 1, a: 'accueil', ds: {} }, ''); } catch (err) { /* rien */ }
      demander({ titre: 'Quitter maintenant ?', texte: 'Tes points déjà gagnés sont gardés.', oui: 'Quitter', non: 'Continuer', ico: '🚪' }).then(ok => { if (!ok) return; if (G) clearTimeout(G.minuteur); sortieVoulue = true; history.back(); });
      return;
    }
    sortieVoulue = false; aller();
  });
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-a]');
    if (!el || el.disabled) return;
    if (G && (ecran === 'garde' || ecran === 'salle') && (el.dataset.a === 'accueil' || el.dataset.a === 'badges')) return ACTIONS.quitter();
    lancerAction(el.dataset.a, el);
    if (!enRetour && PAGES.includes(el.dataset.a)) { const st = { ifsi: 1, a: el.dataset.a, ds: Object.assign({}, el.dataset) }; etatActuel = st; try { history.pushState(st, ''); } catch (err) { /* rien */ } }
  });
  document.addEventListener('keydown', e => {
    if (ecran === 'salle' && R && !R.enQuestion) return toucheSalle(e);
    if ((ecran !== 'garde' && ecran !== 'salle') || !G) return;
    if (e.key === 'Enter') { e.preventDefault(); G.repondu ? suite() : valider(); return; }
    if (G.repondu || e.target.tagName === 'INPUT') return;
    const q = G.liste[G.i], k = parseInt(e.key, 10);
    if (q.t === 'vf') { if (e.key.toLowerCase() === 'v') repondre(0); if (e.key.toLowerCase() === 'f') repondre(1); }
    else if (q.opts && k >= 1 && k <= q.opts.length) repondre(k - 1);
  });

  document.addEventListener('keyup', e => { delete touches[e.key.toLowerCase()]; });
  document.addEventListener('change', e => { const v = e.target.dataset && e.target.dataset.sel; if (v === undefined || ecran !== 'choisir') return; S.sel = S.sel || {}; v.split(',').forEach(i => { if (e.target.checked) S.sel[i] = true; else delete S.sel[i]; }); sauver(); choisir(); });
  document.addEventListener('toggle', e => { const d = e.target.dataset && e.target.dataset.dom; if (!d || ecran !== 'cours') return; S.ferme = S.ferme || {}; if (e.target.open) delete S.ferme[d]; else S.ferme[d] = true; sauver(); }, true);

  // ---------- La salle : visite du service avec ton personnage ----------
  const T = 48, COLS = 12, ROWS = 8, MUR = 44, LARG = COLS * T, HAUT = ROWS * T + MUR;
  const touches = {};
  const DIRS = { arrowup: [0, -1], arrowdown: [0, 1], arrowleft: [-1, 0], arrowright: [1, 0], z: [0, -1], w: [0, -1], s: [0, 1], q: [-1, 0], a: [-1, 0], d: [1, 0] };
  const PATIENTS = [['👵', 'Mme Lacaze'], ['👴', 'M. Rouquette'], ['🧔', 'M. Nguyen'], ['👩‍🦱', 'Mme Benali'], ['👨‍🦳', 'M. Marty'], ['👩‍🦳', 'Mme Sabathé'],
    ['👨‍🦱', 'M. Delpech'], ['👨', 'M. Castaing'], ['👨‍🦲', 'M. Lafforgue'], ['👩', 'Mme Daurat'], ['👩‍🦰', 'Mme Fontan'], ['🧓', 'Mme Peyret']];
  const ACCUEILS = ['Ah, bonjour ! C\'est vous qui êtes en stage ? On m\'a dit que vous étiez très sérieux.', 'Vous tombez bien, j\'allais sonner. Vous venez pour mes soins ?', 'Bonjour ! Prenez votre temps, je ne bouge pas d\'ici de toute façon.', 'Tiens, une nouvelle tête ! Votre tutrice vous surveille du coin de l\'œil, on dirait.', 'Bonjour. J\'espère que vous avez bien révisé, parce qu\'elle pose beaucoup de questions, votre tutrice.', 'Ah, enfin quelqu\'un ! Je commençais à trouver le temps long.'];
  const TUTRICE = ['👩‍⚕️', 'Ta tutrice de stage'];

  let sansFPS = false; // passe à vrai si la vue à la première personne ne peut pas s'afficher
  const statut = o => o.fait ? (o.bons === o.total ? '💚' : o.bons > 0 ? '💛' : '💔') : o.urgent ? '🚨' : o.attente ? '⏳' : '❗';
  const patients = () => R.objets.filter(o => o.type === 'patient');

  // Le générateur de gardes : lieu, équipe, cas et imprévu changent à chaque fois, selon ton niveau et tes dates de partiels.
  function scenario(serv) {
    const TOUSCAS = (window.IFSI || {}).cas || [], P = perim(), danP = c => c.themes.some(id => P.find(s => s.id === id));
    const CAS = TOUSCAS.some(c => !c.evenement && danP(c)) ? TOUSCAS.filter(danP) : TOUSCAS.filter(c => c.themes.some(id => SERVICES.find(s => s.id === id)));
    const LIEUX = (window.IFSI || {}).lieux || [];
    const moy = SERVICES.reduce((n, s) => n + maitrise(s), 0) / (SERVICES.length || 1), ref = serv ? maitrise(serv) : moy;
    const nb = ref > 0.7 ? 5 : ref > 0.3 ? 4 : 3;
    const proche = code => { const d = (S.dates || {})[code]; if (!d) return 1; const j = (new Date(d) - new Date(jour())) / 864e5; return j >= 0 && j < 30 ? 1.8 : 1; };
    const poids = c => { const ts = c.themes.map(id => SERVICES.find(s => s.id === id)).filter(Boolean); let p = (1.3 - Math.min(...ts.map(maitrise))) * Math.max(...ts.map(t => proche(t.code)));
      if (serv) p *= c.themes.includes(serv.id) ? 8 : ts.some(t => t.code === serv.code) ? 2.5 : 0.25; return p; };
    const tirer = (l, n) => { l = l.slice(); const out = []; while (out.length < n && l.length) { let r = Math.random() * l.reduce((a, c) => a + poids(c), 0), i = 0; while (i < l.length - 1 && (r -= poids(l[i])) > 0) i++; out.push(l.splice(i, 1)[0]); } return out; };
    // Entrée dans un service précis : uniquement les cas de CE thème (les patients sans cas posent les questions du thème).
    const duTheme = c => !serv || c.themes.includes(serv.id);
    const cas = tirer((serv ? TOUSCAS : CAS).filter(c => !c.evenement && duTheme(c)), nb);
    const note = l => cas.filter(c => !c.lieux || c.lieux.includes(l.id)).length + Math.random();
    const lieu = LIEUX.slice().sort((a, b) => note(b) - note(a))[0] || { nom: 'Service de soins', noms: ['Hôpital'], couleur: '#2a9d8f', decor: {} };
    const moment = pioche(['matin', 'matin', 'après-midi', 'nuit']), effectif = Math.random();
    return { cas, lieu, nb, moment, hopital: pioche(lieu.noms), evt: Math.random() < 0.8 ? tirer((serv ? TOUSCAS : CAS).filter(c => c.evenement && duTheme(c)), 1)[0] || null : null,
      equipe: { as: effectif > 0.35, medecin: moment !== 'nuit' && effectif > 0.55 } };
  }

  function pasSurTel(serv) {
    ecran = 'tel'; G = null; R = null;
    app.innerHTML = `<button class="lien retour" data-a="accueil">🏠 Retour à l'accueil</button>
      <div class="bilan"><div class="gros">🖥️</div><h1>Le jeu de l'hôpital n'est pas disponible sur téléphone</h1>
      <p class="sous">La visite du service en 3D (se déplacer, parler aux patients, appeler le médecin) se joue <b>uniquement sur ordinateur</b>, au clavier et à la souris.</p>
      <p class="sous">Sur ton téléphone, tu as tout le reste : fiches de cours, quiz, schémas à compléter, questions ouvertes, partiel blanc et séance du jour.</p>
      <div class="actions" style="justify-content:center">${serv ? `<button class="btn" data-a="garde" data-id="${serv.id}">⚡ Quiz sur ce thème</button><button class="btn second" data-a="fiche" data-id="${serv.id}">📖 Fiche de cours</button>` : '<button class="btn" data-a="jour">📅 Séance du jour</button><button class="btn second" data-a="nuit">⚡ Quiz rapide</button>'}
        <button class="btn second" data-a="accueil">🏥 Accueil</button></div></div>`;
    majBarre(); window.scrollTo(0, 0);
  }
  function salle(serv) {
    if (TEL) return pasSurTel(serv);
    serv = serv || null;
    const sc = scenario(serv), ref = serv || SERVICES.find(s => sc.cas[0] && s.id === sc.cas[0].themes[0]) || SERVICES[0];
    const liste = [], ajouter = (q, perso) => { q = preparer(q); q.perso = perso; liste.push(q); return liste.length - 1; };
    const deTheme = id => { const s = SERVICES.find(x => x.id === id) || ref; return toutes(s).filter(q => !liste.some(x => x.id === q.id)).sort((a, b) => urgence(a) - urgence(b))[0]; };
    const hommes = melange(PATIENTS.filter(p => p[1].startsWith('M.'))), femmes = melange(PATIENTS.filter(p => p[1].startsWith('Mme')));
    const xs = { 3: [2, 5, 8], 4: [1, 4, 7, 10], 5: [1, 3, 5, 7, 9] }[sc.nb], objets = [];
    for (let i = 0; i < sc.nb; i++) {
      const c = sc.cas[i] || null, p = (c ? (c.f ? femmes : hommes) : (femmes.length >= hommes.length ? femmes : hommes)).pop() || hommes.pop() || femmes.pop();
      const tut = ['👩‍⚕️', 'Ta tutrice, pendant le soin de ' + p[1]], qs = [];
      if (c) { qs.push(ajouter(Object.assign({}, c.q, { id: 'cas#' + c.id, sid: c.themes[0] }), [p[0], p[1] + ' · ' + c.titre])); const t = deTheme(serv ? serv.id : c.themes[0]); if (t) qs.push(ajouter(t, tut)); }
      else [0, 1].forEach(() => { const t = deTheme(ref.id); if (t) qs.push(ajouter(t, tut)); });
      objets.push({ type: 'patient', e: p[0], nom: p[1], tiles: [[xs[i], 0], [xs[i], 1]], cas: c, qs, etape: 0, fait: false, bons: 0, total: 0, action: 'soigner ' + p[1] });
    }
    const bonus = ajouter(ref.calculs ? calculAuHasard(ref) : deTheme(ref.id) || calculAuHasard(ref), ['🧰', 'Défi du chariot de soins']);
    G = { mode: 'salle', serv, liste, i: 0, bons: 0, combo: 0, pts: 0, erreurs: [], repondu: false, minuteur: null, posees: 0, cible: null };
    if (window.THREE && S.vue !== 'dessus' && !sansFPS) { const ok = salleFPS({ serv, sc, ref, objets, bonus, deTheme, ajouter }); if (ok) return; sansFPS = true; return salle(serv); }
    const miroir = Math.random() < 0.5, X = x => miroir ? 11 - x : x;
    objets.push(
      { type: 'sha', e: '🧴', nom: 'Désinfectant', tiles: [[X(11), 4]], action: 'te désinfecter les mains' },
      { type: 'tutrice', e: '👩‍⚕️', nom: 'Tutrice', tiles: [[X(6), 4]], action: 'parler à ta tutrice' },
      { type: 'chariot', e: '🧰', nom: 'Chariot', tiles: [[X(9), 5]], action: 'ouvrir le chariot de soins' },
      { type: 'dossier', e: '🗂️', nom: 'Dossiers', tiles: [[X(4), 7]], action: 'lire la fiche mémo' },
      { type: 'cadre', e: '👩‍💼', nom: 'Cadre', tiles: [[X(8), 7]], action: 'faire tes transmissions à la cadre' },
      { type: 'telephone', e: '📞', nom: 'Téléphone', tiles: [[X(2), 7]], action: 'appeler le médecin' },
      { type: 'porte', e: '🚪', nom: 'Sortie', tiles: [[X(0), 6]], action: 'sortir du service' },
      { type: 'deco', e: '🪴', nom: '', tiles: [[X(11), 7]] }, { type: 'deco', e: '🪴', nom: '', tiles: [[X(0), 3]] });
    if (sc.equipe.as) objets.push({ type: 'as', e: '🧑‍🦰', nom: 'Aide-soignante', tiles: [[X(3), 4]], action: 'parler à l\'aide-soignante' });
    if (sc.equipe.medecin) objets.push({ type: 'medecin', e: '🧑‍⚕️', nom: 'Médecin', tiles: [[X(10), 6]], action: 'parler au médecin' });
    const equipe = 'Équipe : tutrice, cadre' + (sc.equipe.as ? ', aide-soignante' : ' · pas d\'aide-soignante aujourd\'hui') + (sc.equipe.medecin ? ', médecin dans le service' : ' · médecin joignable par téléphone');
    ecran = 'salle';
    app.innerHTML = `<div class="salle">
      <div class="g-haut"><button class="x" data-a="quitter" title="Quitter le service">✕</button>
        <b>🏥 ${esc(sc.hopital)} · ${esc(sc.lieu.nom)}</b><span class="etat" id="etat"></span><button class="x plein" data-a="plein" title="Plein écran">⛶</button></div>
      <p class="equipe">${sc.moment === 'nuit' ? '🌙 Garde de nuit' : sc.moment === 'matin' ? '🌅 Poste du matin' : '☀️ Poste d\'après-midi'} · ${esc(equipe)}</p>
      <div class="plateau"><canvas id="cv" width="${LARG * 2}" height="${window.THREE ? LARG * 1.25 : HAUT * 2}"></canvas><div id="dlg"></div></div>
      <p class="aide" id="aide"></p></div>`;
    let cv = document.getElementById('cv'), ctx = null;
    nettoyer3D();
    const decor = Object.assign({}, ref, { couleur: sc.lieu.couleur, decor: sc.lieu.decor, moment: sc.moment });
    if (window.THREE) { try { T3 = creer3D(cv, decor, objets); } catch (e) { console.warn('3D indisponible, salle en 2D', e); T3 = null; const c2 = cv.cloneNode(); c2.height = HAUT * 2; cv.replaceWith(c2); cv = c2; } }
    if (!T3) { ctx = cv.getContext('2d'); ctx.scale(2, 2); }
    const dx = X(2);
    R = { serv: decor, vrai: serv, objets, ctx, j: { x: dx, y: 5, px: dx, py: 5, dir: [0, -1], dep: null }, mains: false, oublis: 0, chemin: [], auto: null, dlg: false, enQuestion: false, boutons: [], bonusFait: false, bonus, msg: '', msgFin: 0, aide: '', etat: '',
      equipe: sc.equipe, evt: sc.evt, evtFait: false, priorites: 0, enUrgence: false, nbP: sc.nb, lieu: sc.lieu, hopital: sc.hopital, moment: sc.moment, tut: ['👩‍⚕️', 'Ta tutrice'], deTheme, ajouter };
    G.cible = document.getElementById('dlg');
    cv.addEventListener('pointerdown', clicSalle);
    Object.keys(touches).forEach(k => delete touches[k]);
    majBarre(); window.scrollTo(0, 0);
    dire(TUTRICE, `Bienvenue ! Lieu du jour : ${sc.hopital}, ${sc.lieu.nom.toLowerCase()}. Tu as ${sc.nb} patients ce ${sc.moment === 'nuit' ? 'soir' : sc.moment}. ${sc.equipe.as ? 'Une aide-soignante travaille avec toi.' : 'Pas d\'aide-soignante aujourd\'hui : il faudra t\'organiser.'} ${sc.equipe.medecin ? 'Le médecin est dans le service.' : 'Le médecin est joignable par le téléphone du poste de soins.'} Lis bien chaque situation, désinfecte-toi les mains avant chaque patient, et finis par tes transmissions à la cadre.`, [['C\'est parti', fermer]]);
    requestAnimationFrame(boucle);
  }

  const objetEn = (x, y) => R.objets.find(o => o.tiles.some(t => t[0] === x && t[1] === y));
  const libre = (x, y) => x >= 0 && y >= 0 && x < COLS && y < ROWS && !objetEn(x, y);
  const touche = (o, x, y) => o.tiles.some(t => Math.abs(t[0] - x) + Math.abs(t[1] - y) === 1);
  function voisin() {
    if (R.fps) return R.cand;
    const j = R.j, l = R.objets.filter(o => o.type !== 'deco' && touche(o, j.x, j.y));
    return l.find(o => o.tiles.some(t => t[0] === j.x + j.dir[0] && t[1] === j.y + j.dir[1])) || l[0];
  }
  function chemin(buts) {
    const cle = (x, y) => x + ',' + y, cibles = new Set(buts.map(b => cle(b[0], b[1]))), j = R.j, vus = {}, file = [[j.x, j.y]];
    vus[cle(j.x, j.y)] = null;
    while (file.length) {
      const [x, y] = file.shift();
      if (cibles.has(cle(x, y))) { const p = []; let c = [x, y]; while (vus[cle(c[0], c[1])]) { p.unshift(c); c = vus[cle(c[0], c[1])]; } return p; }
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (libre(nx, ny) && !(cle(nx, ny) in vus)) { vus[cle(nx, ny)] = [x, y]; file.push([nx, ny]); }
      }
    }
    return null;
  }
  function clicSalle(e) {
    if (!R || R.dlg || R.fps) return;
    const r = e.currentTarget.getBoundingClientRect();
    let x, y, o;
    if (T3) { const v = viser(e, r); if (!v) return; o = v.o; x = v.x; y = v.y; if (!o) o = objetEn(x, y); }
    else { x = Math.floor((e.clientX - r.left) / r.width * COLS); y = Math.floor(((e.clientY - r.top) / r.height * HAUT - MUR) / T); o = objetEn(x, Math.max(0, y)); }
    if (o && o.type !== 'deco') {
      const buts = []; o.tiles.forEach(t => [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(d => { if (libre(t[0] + d[0], t[1] + d[1])) buts.push([t[0] + d[0], t[1] + d[1]]); }));
      const p = chemin(buts); if (p) { R.chemin = p; R.auto = () => interagir(o); }
    } else if (libre(x, y)) { const p = chemin([[x, y]]); if (p) { R.chemin = p; R.auto = null; } }
  }
  function toucheSalle(e) {
    const k = e.key.toLowerCase();
    if (R.fps && !R.dlg) {   // raccourcis : 1 à 5 = aller au patient, Tab = patient suivant, F = fiche mémo
      const ps = patients();
      if (/^[1-9]$/.test(k) && ps[+k - 1]) { e.preventDefault(); return allerA(ps[+k - 1]); }
      if (k === 'tab') { e.preventDefault(); return allerA(ps.find(p => p.urgent) || ps.find(p => !p.fait) || ps[0]); }
      if (k === 'f') { e.preventDefault(); return ACTIONS.memo(); }
      if (k === 'm') { e.preventDefault(); return document.getElementById('carte').classList.toggle('grand'); }
    }
    if (R.dlg) {   // un seul bouton : Entrée, Espace ou E ; plusieurs boutons : touches 1, 2… pour ne pas choisir à l'aveugle
      if (/^[1-9]$/.test(k) && R.boutons.length > 1 && R.boutons[+k - 1]) { e.preventDefault(); R.boutons[+k - 1](); }
      else if ((k === 'enter' || k === ' ' || k === 'e') && R.boutons.length === 1) { e.preventDefault(); R.boutons[0](); }
      return; }
    if (DIRS[k]) { e.preventDefault(); touches[k] = DIRS[k]; R.chemin = []; R.auto = null; }
    else if (k === 'e' || k === ' ' || k === 'enter') { e.preventDefault(); interagir(); }
  }

  function dire(qui, texte, boutons, html) {
    R.dlg = true; R.enQuestion = false; R.boutons = boutons.map(b => b[1]); lacher();
    Object.keys(touches).forEach(k => delete touches[k]);
    document.getElementById('dlg').innerHTML = `<div class="garde dlg-in"><div class="scene"><div class="perso">${qui[0]}</div>
      <div class="bulle"><small>${esc(qui[1])}</small><p>${esc(texte)}</p>${html || ''}</div></div>
      <div class="actions">${boutons.map((b, i) => `<button class="btn ${i && boutons.length > 1 ? 'second' : ''}" data-a="dlg" data-i="${i}">${boutons.length > 1 ? `<kbd>${i + 1}</kbd> ` : ''}${esc(b[0])}</button>`).join('')}</div></div>`;
  }
  function fermer() { if (!R) return; R.dlg = false; R.enQuestion = false; R.boutons = []; document.getElementById('dlg').innerHTML = ''; reprendre(); }
  function poser(i) {
    R.dlg = true; R.enQuestion = true; R.boutons = []; lacher();
    Object.keys(touches).forEach(k => delete touches[k]);
    G.i = i; G.posees++; question();
  }
  const restants = () => R.objets.filter(o => o.type === 'patient' && !o.fait).length;

  function interagir(o) {
    o = o || voisin();
    if (!o || R.dlg || (!R.fps && !touche(o, R.j.x, R.j.y))) return;
    if (R.appel) { R.msg = R.appel + ' arrive, patiente un instant…'; R.msgFin = performance.now() + 2500; return; }
    if (!R.fps) { const t = o.tiles.find(c => Math.abs(c[0] - R.j.x) + Math.abs(c[1] - R.j.y) === 1); R.j.dir = [t[0] - R.j.x, t[1] - R.j.y]; }
    const n = restants(), urgent = patients().find(p => p.urgent), dit = (c, p) => c.dossier.replace(/\{nom\}/g, p.nom);
    const info = txt => { R.msg = txt; R.msgFin = performance.now() + 4000; };
    if (o.type === 'sha') { R.mains = true; info('🧴 Friction 20 à 30 secondes, jusqu\'au séchage… Mains propres !'); }
    else if (o.type === 'patient') {
      if (urgent && urgent !== o) { R.priorites = 1; dire(TUTRICE, 'Priorise ! ' + urgent.nom + ' a besoin de toi tout de suite.', [['J\'y vais', fermer]]); }
      else if (o.attente) dire(TUTRICE, o.attente === 'medecin' ? 'Avant de continuer avec ' + o.nom + ', tu dois prévenir le médecin' + (R.equipe.medecin ? ' : il est dans le service.' : ' : appelle-le avec le téléphone du poste de soins.') : 'Va d\'abord voir l\'aide-soignante pour organiser le soin de ' + o.nom + '.', [['D\'accord', fermer]]);
      else if (o.urgent) { R.patient = o; dire([o.e, o.nom + ' · 🚨 ' + R.evt.titre], dit(R.evt, o), [['Intervenir', () => { R.enUrgence = true; poser(o.evtQ); }]]); }
      else if (o.fait) dire([o.e, o.nom], o.bons === o.total ? 'Merci, vous vous êtes très bien occupé de moi !' : 'Merci pour le soin. Vous ferez encore mieux la prochaine fois !', [['Bonne journée', fermer]]);
      else if (!R.mains) {   // le gel est à portée de main : la décision reste à prendre, sans avoir à traverser le service
        const friction = () => { R.mains = true; fermer(); interagir(o); };
        dire(TUTRICE, 'Tu arrives auprès de ' + o.nom + '. Que fais-tu avant de le toucher ?', melange([['🧴 Friction hydroalcoolique', friction], ['Je commence le soin', () => { R.oublis++; dire(TUTRICE, 'Stop ! On ne touche pas un patient sans hygiène des mains. Friction hydroalcoolique : 20 à 30 secondes, jusqu\'au séchage.', [['🧴 Je fais ma friction', friction]]); }]]));
      }
      else { R.patient = o;
        o.vu = true;
        if (o.etape === 0) dire([o.e, o.nom + (o.cas ? ' · ' + o.cas.titre : '')], o.cas ? dit(o.cas, o) : pioche(ACCUEILS), [[o.cas ? 'Prendre en soin' : 'Commencer le soin', () => poser(o.qs[0])]]);
        else dire([o.e, o.nom], 'Vous revoilà ! On peut continuer.', [['Reprendre le soin', () => poser(o.qs[o.etape])]]); }
    }
    else if (o.type === 'medecin' || o.type === 'telephone') {
      const ps = patients().filter(x => x.attente === 'medecin'), p = ps.find(x => x.urgent) || ps[0];
      const qui = o.type === 'medecin' ? ['🧑‍⚕️', 'Le médecin du service'] : ['📞', 'Au téléphone · le médecin de garde'];
      if (p) { const c = p.urgent ? R.evt : p.cas; dire(qui, c.transmis || 'Tu transmets la situation au médecin, qui te donne sa conduite à tenir.', [['Merci docteur', () => { p.attente = null; if (p.urgent) p.urgent = false; else p.actionFaite = true; fermer(); info(p.fait || p.etape >= p.qs.length ? 'Transmission faite pour ' + p.nom + '.' : 'Retourne auprès de ' + p.nom + ' pour finir le soin (pense à tes mains).'); finPatient(p); }]]); }
      else dire(qui, 'Rien à me signaler pour l\'instant ? Appelez-moi si un patient vous inquiète ou si une prescription n\'est pas claire.', [['D\'accord', fermer]]);
    }
    else if (o.type === 'as') {
      const p = patients().find(x => x.attente === 'as');
      if (p) dire(['🧑‍🦰', 'L\'aide-soignante'], p.cas.transmis || 'Vous organisez le soin ensemble. Tu restes responsable de ce que tu lui confies.', [['Merci', () => { p.attente = null; p.actionFaite = true; fermer(); info('Retourne auprès de ' + p.nom + ' pour finir le soin (pense à tes mains).'); }]]);
      else dire(['🧑‍🦰', 'L\'aide-soignante'], 'Je m\'occupe des toilettes et des repas. Dis-moi si tu as besoin d\'un coup de main, on travaille ensemble.', [['Merci', fermer]]);
    }
    else if (o.type === 'tutrice') dire(TUTRICE, urgent ? 'Une urgence t\'attend auprès de ' + urgent.nom + ' !' : n ? 'Il te reste ' + n + ' patient' + (n > 1 ? 's' : '') + ' à voir. Un rappel pour la route : ' + pioche(R.serv.fiche) : 'Tous tes patients sont vus, bravo. Tu peux faire tes transmissions.', n || urgent ? [['Merci', fermer]] : [['📋 Faire mes transmissions', finSalle], ['Merci', fermer]]);
    else if (o.type === 'dossier') dire(['🗂️', 'Fiche mémo · ' + R.serv.code], R.serv.nom, [['Refermer le dossier', fermer]], '<ul class="memo">' + R.serv.fiche.map(f => '<li>' + esc(f) + '</li>').join('') + '</ul>');
    else if (o.type === 'chariot') {
      if (R.bonusFait) dire(['🧰', 'Chariot de soins'], 'Le chariot est rangé et vérifié. Plus de défi pour cette garde.', [['OK', fermer]]);
      else dire(['🧰', 'Chariot de soins'], 'Un défi bonus se cache dans le chariot. Tu le tentes ?', [['Je tente', () => { R.bonusFait = true; R.patient = null; poser(R.bonus); }], ['Plus tard', fermer]]);
    }
    else if (o.type === 'cadre') {
      if (n || patients().some(p => p.attente || p.urgent)) dire(['👩‍💼', 'La cadre de santé'], 'Les transmissions, c\'est quand tout est réglé. ' + (n ? 'Il te reste ' + n + ' patient' + (n > 1 ? 's' : '') + ' à voir.' : 'Tu as encore quelqu\'un à prévenir.'), [['D\'accord', fermer]]);
      else dire(['👩‍💼', 'La cadre de santé'], 'Tous les patients sont vus ? Parfait, je t\'écoute pour les transmissions.', [['Faire mes transmissions', finSalle]]);
    }
    else if (o.type === 'porte') dire(['🚪', 'Sortie du service'], n ? 'Tu veux partir maintenant ? Il te reste ' + n + ' patient' + (n > 1 ? 's' : '') + ' à voir.' : 'Tu as fini ta garde. Tu sors du service ?', [['Rester', fermer], ['Sortir', finSalle]]);
  }
  // Le soin d'un patient est terminé quand toutes ses questions sont faites et que plus rien n'est en attente.
  function finPatient(o) {
    if (o.fait || o.attente || o.urgent || o.etape < o.qs.length) return;
    o.fait = true; R.mains = false;
    const reste = patients().filter(p => !p.fait && !p.attente && !p.urgent);
    if (R.evt && !R.evtFait && reste.length) {
      R.evtFait = true;
      const cible = pioche(reste.filter(p => p.etape === 0).length ? reste.filter(p => p.etape === 0) : reste);
      cible.urgent = true; cible.evtQ = R.ajouter(Object.assign({}, R.evt.q, { id: 'cas#' + R.evt.id, sid: R.evt.themes[0] }), [cible.e, cible.nom + ' · 🚨 ' + R.evt.titre]);
      return dire(['🚨', 'Imprévu dans le service'], R.evt.alerte.replace(/\{nom\}/g, cible.nom), [['J\'y cours', () => { fermer(); allerA(cible); }]]);
    }
    if (!restants()) dire(TUTRICE, 'Tous tes patients sont vus, bravo. Tu peux faire tes transmissions à la cadre.', [['📋 Faire mes transmissions', finSalle], ['Rester dans le service', fermer]]);
    else if (!R.dlg) { R.msg = 'Soin terminé ' + statut(o) + ' — pense à tes mains avant le patient suivant.'; R.msgFin = performance.now() + 3500; }
  }
  function salleSuite() {
    const juste = !G.erreurs.includes(G.liste[G.i]), o = R.patient;
    if (!o) return fermer();                                  // défi du chariot
    o.total++; if (juste) o.bons++;
    if (R.enUrgence) {                                        // on vient de répondre à l'imprévu
      R.enUrgence = false; R.patient = null; R.mains = false; fermer();
      if (R.evt.action === 'medecin') return dire(TUTRICE, 'Maintenant, préviens le médecin sans attendre.', [['📞 Appeler le médecin', () => appeler('medecin', o, R.evt.transmis || 'Tu transmets la situation.', () => { o.urgent = false; fermer(); finPatient(o); })]]);
      o.urgent = false; return finPatient(o);
    }
    o.etape++;
    const c = o.cas;
    if (o.etape === 1 && c && c.action && !o.actionFaite) {
      if (c.action === 'as' && !R.equipe.as) {              // personne pour aider : une étape de plus
        o.actionFaite = true; const t = R.deTheme(G.serv ? G.serv.id : c.themes[0]); if (t) o.qs.push(R.ajouter(t, ['👩‍⚕️', 'Ta tutrice, pendant le soin de ' + o.nom]));
        fermer(); return dire(TUTRICE, 'Pas d\'aide-soignante aujourd\'hui : tu réalises ce soin seul, cela te prend plus de temps.', [['Je continue', () => poser(o.qs[o.etape])]]);
      }
      fermer();
      const med = c.action === 'medecin', qui = med ? ['📞', 'Au téléphone · le médecin'] : ['🧑‍🦰', 'L\'aide-soignante'];
      return dire(TUTRICE, med ? 'Cette situation ne se règle pas seul : préviens le médecin avec ton téléphone de service.' : 'Ce soin se fait à deux : appelle l\'aide-soignante.',
        [[med ? '📞 Appeler le médecin' : '🧑‍🦰 Appeler l\'aide-soignante', () => appeler(med ? 'medecin' : 'as', o, c.transmis || 'Tu transmets la situation de façon claire et structurée.', () => { o.actionFaite = true; fermer(); if (o.etape < o.qs.length) poser(o.qs[o.etape]); else { R.patient = null; finPatient(o); } })]]);
    }
    if (o.etape < o.qs.length) return poser(o.qs[o.etape]);
    R.patient = null; fermer(); finPatient(o);
  }
  function debrief() {
    return `<div class="carte corrige"><h3>🩺 Débriefing avec ta tutrice</h3>
      <p class="sources">${esc(R.hopital)} · ${esc(R.lieu.nom)} · ${esc(R.moment)} · ${R.equipe.as ? 'avec' : 'sans'} aide-soignante · médecin ${R.equipe.medecin ? 'présent' : 'joignable par téléphone'}</p>
      ${patients().map(o => `<div class="err ${o.fait && o.bons === o.total ? 'bon' : ''}"><b>${statut(o)} ${esc(o.nom)}${o.cas ? ' · ' + esc(o.cas.titre) : ''}</b><small>${o.total ? o.bons + ' / ' + o.total + ' bonnes décisions' : 'non vu'}${o.cas && !(o.fait && o.bons === o.total) ? ` · <button class="lien" data-a="fiche" data-id="${o.cas.themes[0]}">revoir la fiche</button>` : ''}</small></div>`).join('')}
      <div class="err ${R.oublis ? '' : 'bon'}"><b>🧴 Hygiène des mains</b><small>${R.oublis ? R.oublis + ' oubli' + (R.oublis > 1 ? 's' : '') + ' avant de toucher un patient' : 'Aucun oubli'}</small></div>
      ${R.evt && R.evtFait ? `<div class="err ${R.priorites ? '' : 'bon'}"><b>🚨 Imprévu : ${esc(R.evt.titre)}</b><small>${R.priorites ? 'Tu es allé voir un autre patient avant l\'urgence : pense à prioriser.' : 'Tu as bien donné la priorité à l\'urgence.'}</small></div>` : ''}</div>`;
  }
  function finSalle() { if (!G.posees) return R.vrai ? service(R.vrai.id) : accueil(); bilan(); }

  function boucle(t) {
    if (!R || ecran !== 'salle') return nettoyer3D();
    if (R.fps) return boucleFPS(t);
    const j = R.j;
    if (!j.dep && !R.dlg) {
      let d = Object.values(touches)[0];
      if (!d && R.chemin.length) { const n = R.chemin.shift(); d = [n[0] - j.x, n[1] - j.y]; }
      if (d) { j.dir = d; if (libre(j.x + d[0], j.y + d[1])) { j.dep = { fx: j.x, fy: j.y, t0: t }; j.x += d[0]; j.y += d[1]; } else R.chemin = []; }
      else if (R.auto) { const f = R.auto; R.auto = null; f(); }
    }
    if (j.dep) { const k = Math.min(1, (t - j.dep.t0) / 130); j.px = j.dep.fx + (j.x - j.dep.fx) * k; j.py = j.dep.fy + (j.y - j.dep.fy) * k; if (k >= 1) j.dep = null; }
    else { j.px = j.x; j.py = j.y; }
    if (!R) return nettoyer3D();
    if (T3) dessiner3D(t); else dessiner(t);
    const v = R.dlg ? null : voisin();
    const aide = performance.now() < R.msgFin ? R.msg : v ? 'E ou Espace : ' + v.action : 'Flèches ou ZQSD pour te déplacer · E ou Espace pour interagir · tu peux aussi cliquer dans la salle';
    if (aide !== R.aide) { R.aide = aide; const ea = document.getElementById('aide'); ea.classList.remove('re'); void ea.offsetWidth; ea.classList.add('re'); ea.textContent = aide; }
    const etat = (R.mains ? '🧴 Mains propres' : '🖐️ Mains à désinfecter') + ' · 🛏️ ' + (R.nbP - restants()) + ' / ' + R.nbP;
    if (etat !== R.etat) { R.etat = etat; const el = document.getElementById('etat'); el.textContent = etat; el.classList.toggle('ok', R.mains); }
    requestAnimationFrame(boucle);
  }

  function rond(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }
  function emoji(c, e, x, y, taille) { c.font = taille + 'px serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#000'; c.fillText(e, x, y); }
  function dessiner(t) {
    const c = R.ctx, v = R.dlg ? null : voisin();
    c.clearRect(0, 0, LARG, HAUT);
    c.fillStyle = '#cfe9e5'; c.fillRect(0, 0, LARG, MUR);
    c.fillStyle = '#9fd0ca'; c.fillRect(0, MUR - 7, LARG, 7);
    [2.5, 5.5, 8.5].forEach(x => { c.fillStyle = '#eaf7ff'; rond(c, x * T + 6, 7, T - 12, 24, 5); c.fillStyle = '#b9dff2'; c.fillRect(x * T + T / 2 - 1, 7, 2, 24); });
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { c.fillStyle = (x + y) % 2 ? '#f4efe4' : '#ebe4d6'; c.fillRect(x * T, MUR + y * T, T, T); }
    R.objets.forEach(o => {
      const [x, y] = o.tiles[0], cx = x * T + T / 2, cy = MUR + y * T + T / 2;
      if (o.type === 'patient') {
        c.fillStyle = 'rgba(0,0,0,.12)'; rond(c, x * T + 5, MUR + 8, T - 6, 2 * T - 10, 9);
        c.fillStyle = '#fff'; rond(c, x * T + 3, MUR + 4, T - 6, 2 * T - 10, 9);
        c.fillStyle = R.serv.couleur; rond(c, x * T + 3, MUR + T * 0.8, T - 6, T * 1.05, 9);
        c.fillStyle = '#e8eef0'; rond(c, x * T + 9, MUR + 8, T - 18, 20, 6);
        emoji(c, o.e, cx, MUR + 22, 28);
        emoji(c, statut(o), x * T + T - 4, MUR - 12 + (o.fait ? 0 : Math.sin(t / 250 + x) * 3), 18);
      } else {
        c.fillStyle = 'rgba(0,0,0,.13)'; c.beginPath(); c.ellipse(cx, cy + 17, 15, 5, 0, 0, 7); c.fill();
        emoji(c, o.e, cx, cy - 1, 32);
      }
      if (o.nom && o.type !== 'patient') { c.font = 'bold 9px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#4a6368'; const w = c.measureText(o.nom).width / 2 + 3; c.fillText(o.nom, Math.max(w, Math.min(LARG - w, cx)), cy + 27 > HAUT - 4 ? cy - 22 : cy + 27); }
      if (o.type === 'patient') { c.font = 'bold 9px system-ui'; c.textAlign = 'center'; c.fillStyle = '#fff'; c.fillText(o.nom, cx, MUR + T * 1.35, T - 12); }
    });
    const j = R.j, jx = j.px * T + T / 2, jy = MUR + j.py * T + T / 2;
    c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(jx, jy + 17, 14, 5, 0, 0, 7); c.fill();
    emoji(c, '🧑‍⚕️', jx, jy - 2 - (j.dep ? Math.abs(Math.sin(t / 60)) * 3 : 0), 34);
    if (R.mains) emoji(c, '✨', jx + 15, jy - 16, 13);
    if (v) {
      const [x, y] = v.tiles[v.tiles.length - 1], bx = x * T + T / 2, by = MUR + y * T - 6 + Math.sin(t / 200) * 2;
      c.fillStyle = '#17323a'; rond(c, bx - 11, by - 11, 22, 20, 6);
      c.font = 'bold 12px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText('E', bx, by);
    }
  }

  // ---------- La salle en 3D (three.js) ----------
  let T3 = null;
  const LOOKS = { '👵': ['#f0c8a0', '#e9e9ee'], '👴': ['#e8b98f', '#d5d5da'], '🧔': ['#d9a57a', '#3b2a1e'], '👩‍🦱': ['#b9825a', '#2a1a12'], '👨‍🦳': ['#f0c8a0', '#f4f4f4'], '👩‍🦳': ['#eec39a', '#f1f1f1'], '👨‍🦱': ['#c68f63', '#241812'], '👨': ['#f0c8a0', '#5a3a22'], '👨‍🦲': ['#e8b98f', '#e8b98f'], '👩': ['#f0c8a0', '#8a5a2b'], '👩‍🦰': ['#f3d0b0', '#b5532a'], '🧓': ['#eec39a', '#cfcfd6'] };
  function nettoyer3D() { if (T3) { try { T3.rendu.dispose(); T3.rendu.forceContextLoss(); } catch (e) { /* rien */ } T3 = null; } }

  function creer3D(cv, serv, objets, plan) {
    const THREE = window.THREE, dc = serv.decor || {}, nuit = serv.moment === 'nuit';
    const rendu = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    rendu.shadowMap.enabled = true; rendu.shadowMap.type = THREE.PCFSoftShadowMap;
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, 1.6, 0.1, 100);
    scene.add(new THREE.HemisphereLight(nuit ? 0xa9bcf0 : 0xffffff, 0xaebdbb, nuit ? 1.3 : 2.1));
    const soleil = new THREE.DirectionalLight(nuit ? 0xffd9a0 : 0xfff1dc, nuit ? 0.9 : 2.0); soleil.position.set(2.5, 11, 9.5); soleil.target.position.set(6, 0, 4);
    soleil.castShadow = true; soleil.shadow.mapSize.set(2048, 2048); soleil.shadow.bias = -0.0006;
    Object.assign(soleil.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 32 });
    scene.add(soleil, soleil.target);

    const mat = c => plan ? new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, metalness: 0 }) : new THREE.MeshLambertMaterial({ color: c });
    const forme = (geo, c, x, y, z, parent) => { const m = new THREE.Mesh(geo, mat(c)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; (parent || scene).add(m); return m; };
    const bloc = (w, h, d, c, x, y, z, parent) => forme(new THREE.BoxGeometry(w, h, d), c, x, y, z, parent);
    const boule = (r, c, x, y, z, parent) => forme(new THREE.SphereGeometry(r, 20, 16), c, x, y, z, parent);
    const tube = (r1, r2, h, c, x, y, z, parent) => forme(new THREE.CylinderGeometry(r1, r2, h, 18), c, x, y, z, parent);

    // Étiquettes et pictos (dessinés dans une petite image puis affichés face à la caméra)
    const cache = {};
    const image = (txt, nu, fond) => {
      const cle = txt + '|' + nu + '|' + fond; if (cache[cle]) return cache[cle];
      const c = document.createElement('canvas'), g = c.getContext('2d'), police = nu ? '80px serif' : 'bold 44px ui-rounded, system-ui, sans-serif';
      g.font = police; c.width = Math.ceil(nu ? 112 : g.measureText(txt).width + 44); c.height = nu ? 112 : 68;
      if (!nu) { g.fillStyle = fond || 'rgba(23,50,58,.82)'; g.beginPath(); g.roundRect(0, 0, c.width, c.height, 22); g.fill(); }
      g.font = police; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, c.width / 2, c.height / 2 + 3);
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      return (cache[cle] = { tex, ratio: c.width / c.height });
    };
    const pancarte = (txt, haut, nu, fond) => {
      const i = image(txt, nu, fond), s = new THREE.Sprite(new THREE.SpriteMaterial({ map: i.tex, depthTest: plan ? !nu : false, transparent: true }));
      s.scale.set(haut * i.ratio, haut, 1); s.renderOrder = 10; return s;
    };

    if (plan) construirePlan(THREE, scene, plan, dc, nuit, serv, { bloc, boule, tube, pancarte });
    else {
    // Sol, murs, fenêtres
    const tc = document.createElement('canvas'); tc.width = tc.height = 128;
    const g2 = tc.getContext('2d'); g2.fillStyle = (dc.sol || [])[0] || '#f4efe5'; g2.fillRect(0, 0, 128, 128); g2.fillStyle = (dc.sol || [])[1] || '#e7dfd0'; g2.fillRect(0, 0, 64, 64); g2.fillRect(64, 64, 64, 64);
    const dalle = new THREE.CanvasTexture(tc); dalle.wrapS = dalle.wrapT = THREE.RepeatWrapping; dalle.repeat.set(COLS / 2, ROWS / 2); dalle.colorSpace = THREE.SRGBColorSpace; dalle.magFilter = THREE.NearestFilter;
    const sol = new THREE.Mesh(new THREE.PlaneGeometry(COLS, ROWS), new THREE.MeshLambertMaterial({ map: dalle }));
    sol.rotation.x = -Math.PI / 2; sol.position.set(COLS / 2, 0, ROWS / 2); sol.receiveShadow = true; scene.add(sol);
    bloc(COLS + 0.4, 0.3, ROWS + 0.4, '#cfc6b4', COLS / 2, -0.16, ROWS / 2).castShadow = false;
    bloc(COLS + 0.4, 2.5, 0.2, dc.mur || '#e3f1ef', COLS / 2, 1.25, -0.1);
    bloc(0.2, 2.5, ROWS + 0.2, dc.cote || '#d6e9e6', -0.1, 1.25, ROWS / 2 - 0.1);
    bloc(0.2, 2.5, ROWS + 0.2, dc.cote || '#d6e9e6', COLS + 0.1, 1.25, ROWS / 2 - 0.1);
    bloc(COLS, 0.14, 0.03, serv.couleur, COLS / 2, 1.02, 0.015).castShadow = false;
    bloc(COLS, 0.16, 0.04, '#b9cfcc', COLS / 2, 0.08, 0.02).castShadow = false;
    [3, 6, 9].forEach(x => {
      bloc(1.3, 1.0, 0.05, '#ffffff', x, 1.75, 0.02).castShadow = false;
      const vitre = new THREE.Mesh(new THREE.PlaneGeometry(1.14, 0.84), new THREE.MeshBasicMaterial({ color: nuit ? '#1f2d55' : '#bfe6fb' })); vitre.position.set(x, 1.75, 0.05); scene.add(vitre);
      bloc(0.05, 0.84, 0.03, '#ffffff', x, 1.75, 0.06).castShadow = false;
    });

    }

    // Petit personnage tout en volumes simples
    const perso = (peau, cheveux, haut, bas) => {
      const g = new THREE.Group();
      tube(0.17, 0.15, 0.34, bas, 0, 0.19, 0, g);
      forme(new THREE.CapsuleGeometry(0.2, 0.3, 6, 14), haut, 0, 0.6, 0, g);
      boule(0.23, peau, 0, 1.1, 0, g);
      const ch = forme(new THREE.SphereGeometry(0.245, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), cheveux, 0, 1.11, -0.02, g); ch.rotation.x = -0.75;
      boule(0.034, '#1d2a30', -0.085, 1.13, 0.205, g); boule(0.034, '#1d2a30', 0.085, 1.13, 0.205, g);
      g.userData.bras = [-1, 1].map(c => { const b = new THREE.Group(); b.position.set(c * 0.255, 0.8, 0); forme(new THREE.CapsuleGeometry(0.06, 0.24, 4, 10), haut, 0, -0.18, 0, b); boule(0.06, peau, 0, -0.38, 0, b); g.add(b); return b; });
      return g;
    };

    const cibles = [], ke = plan ? 0.72 : 1;
    if (plan) {   // intérieur : lumières de plafond, rendu filmique, léger brouillard de profondeur
      soleil.castShadow = false; soleil.intensity = 0; scene.children.forEach(l => { if (l.isHemisphereLight) l.intensity = nuit ? 0.16 : 0.3; });
      scene.add(new THREE.AmbientLight(0xffffff, nuit ? 0.05 : 0.1));
      plan.lampes.forEach(l => { const pl = new THREE.PointLight(nuit ? 0xffd7a0 : 0xfff1dc, nuit ? 3.2 : 5.5, 12, 1.5); pl.position.set(l[0], 2.4, l[1]); scene.add(pl); });
      rendu.toneMapping = THREE.ACESFilmicToneMapping; rendu.toneMappingExposure = nuit ? 0.95 : 1.0;
      scene.background = new THREE.Color(nuit ? '#0d1420' : '#e3ecec'); scene.fog = new THREE.Fog(scene.background, 14, 38);
      cam.fov = 72; cam.near = 0.05; cam.updateProjectionMatrix();
      const oc = document.createElement('canvas'); oc.width = oc.height = 64; const og = oc.getContext('2d'), gr = og.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(0,0,0,.42)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); og.fillStyle = gr; og.fillRect(0, 0, 64, 64);
      plan.ombre = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(oc), transparent: true, depthWrite: false });
    }
    objets.forEach(o => {
      const [x, y] = o.tiles[0], g = new THREE.Group(); g.position.set(x + 0.5, 0, y + 0.5); if (o.p) { g.position.set(o.p[0], 0, o.p[1]); g.rotation.y = o.rot || 0; } g.userData.o = o; o.g = g; scene.add(g);
      if (plan && o.type !== 'porte' && o.type !== 'sha') { const om = new THREE.Mesh(new THREE.CircleGeometry(1, 28), plan.ombre); om.rotation.x = -Math.PI / 2; om.position.y = 0.012; om.scale.set(o.type === 'patient' ? 0.85 : 0.5, o.type === 'patient' ? 1.45 : 0.5, 1); g.add(om); }
      if (o.type !== 'deco') cibles.push(g);
      let hautEtiquette = 1.55;
      if (o.type === 'patient') {
        const look = LOOKS[o.e] || ['#f0c8a0', '#555'];
        if (!o.p) g.position.z = 1.0;
        bloc(0.86, 0.28, 1.84, '#e6ecee', 0, 0.24, 0, g); bloc(0.8, 0.12, 1.76, '#ffffff', 0, 0.44, 0, g);
        bloc(0.9, 0.78, 0.07, '#c5d3d6', 0, 0.5, -0.93, g); bloc(0.9, 0.46, 0.07, '#c5d3d6', 0, 0.38, 0.93, g);
        bloc(0.58, 0.1, 0.36, '#f7fbff', 0, 0.55, -0.62, g);
        bloc(0.84, 0.1, 1.12, serv.couleur, 0, 0.52, 0.3, g);
        o.corps = forme(new THREE.CapsuleGeometry(0.2, 0.7, 6, 12), serv.couleur, 0, 0.55, 0.22, g); o.corps.rotation.x = Math.PI / 2;
        boule(0.19, look[0], 0, 0.74, -0.6, g);
        forme(new THREE.SphereGeometry(0.205, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), look[1], 0, 0.74, -0.63, g).rotation.x = -1.1;
        boule(0.024, '#1d2a30', -0.07, 0.86, -0.47, g); boule(0.024, '#1d2a30', 0.07, 0.86, -0.47, g);
        if (plan) {   // un vrai lit médicalisé : barrières, roulettes, pancarte de pied de lit, sonnette
          [-0.47, 0.47].forEach(sx => { [0.6, 0.72].forEach(h => bloc(0.03, 0.03, 1.1, '#b9c4c7', sx, h, 0.1, g)); [-0.44, 0.1, 0.64].forEach(sz => bloc(0.03, 0.22, 0.03, '#b9c4c7', sx, 0.6, sz, g)); });
          [[-0.36, -0.8], [0.36, -0.8], [-0.36, 0.8], [0.36, 0.8]].forEach(q => { bloc(0.05, 0.1, 0.05, '#8f9ca0', q[0], 0.11, q[1], g); boule(0.06, '#2b3438', q[0], 0.06, q[1], g); });
          bloc(0.34, 0.24, 0.02, '#ffffff', 0, 0.42, 0.975, g); bloc(0.26, 0.03, 0.025, '#3a86ff', 0, 0.5, 0.985, g); bloc(0.26, 0.015, 0.025, '#9aa9ad', 0, 0.42, 0.985, g); bloc(0.26, 0.015, 0.025, '#9aa9ad', 0, 0.37, 0.985, g);
          bloc(0.07, 0.03, 0.11, '#e63946', 0.3, 0.585, -0.28, g);
        }
        o.s3 = pancarte('❗', 0.55 * ke, true); o.s3.position.set(0, 1.7, -0.6); g.add(o.s3); o.e3 = '❗';
        const n = pancarte(o.nom, 0.19 * ke); n.position.set(0, 0.98, 0.95); g.add(n);
        return;
      }
      if (o.type === 'as') { o.pnj = perso('#e8b98f', '#7a4a21', '#f6bdd0', '#ffffff'); o.pnj.rotation.y = 0.3; g.add(o.pnj); }
      else if (o.type === 'medecin') { o.pnj = perso('#f0c8a0', '#3a3a3a', '#ffffff', '#3d5a80'); o.pnj.rotation.y = -0.3; g.add(o.pnj); }
      else if (o.type === 'telephone') { bloc(0.62, 0.7, 0.5, '#c89b6d', 0, 0.35, 0, g); bloc(0.32, 0.07, 0.24, '#22303a', 0, 0.74, 0, g); bloc(0.28, 0.05, 0.07, '#3c4a52', 0, 0.8, -0.05, g); hautEtiquette = 1.2; }
      else if (o.type === 'tutrice') { o.pnj = perso('#f0c8a0', '#6b3f1d', '#ffffff', '#2a9d8f'); g.add(o.pnj); }
      else if (o.type === 'cadre') { o.pnj = perso('#d9a57a', '#1f1a17', '#27364a', '#27364a'); o.pnj.rotation.y = -0.35; g.add(o.pnj); }
      else if (o.type === 'sha') {
        if (plan) {   // distributeur mural, à l'entrée de la chambre
          bloc(0.3, 0.42, 0.03, '#dfe6e8', 0, 1.18, 0.265, g); bloc(0.22, 0.32, 0.13, '#ffffff', 0, 1.2, 0.2, g); bloc(0.14, 0.16, 0.02, '#6ecbff', 0, 1.24, 0.13, g); bloc(0.12, 0.03, 0.1, '#9aa9ad', 0, 1.02, 0.17, g); hautEtiquette = 1.62;
        } else {
          tube(0.22, 0.24, 0.05, '#9aa9ad', 0, 0.025, 0, g); tube(0.035, 0.035, 1.0, '#b7c3c6', 0, 0.52, 0, g);
          bloc(0.28, 0.38, 0.2, '#ffffff', 0, 1.15, 0, g); bloc(0.17, 0.2, 0.02, '#6ecbff', 0, 1.17, 0.105, g); bloc(0.2, 0.03, 0.12, '#9aa9ad', 0, 0.94, 0.06, g);
        }
      } else if (o.type === 'chariot') {
        bloc(0.72, 0.5, 0.46, '#d64545', 0, 0.5, 0, g); bloc(0.8, 0.05, 0.54, '#eceff1', 0, 0.78, 0, g);
        [0.36, 0.5, 0.64].forEach(h => { bloc(0.62, 0.02, 0.01, '#a93232', 0, h - 0.07, 0.235, g); bloc(0.16, 0.03, 0.03, '#eceff1', 0, h, 0.245, g); });
        [[-0.3, -0.18], [0.3, -0.18], [-0.3, 0.18], [0.3, 0.18]].forEach(p => { tube(0.025, 0.025, 0.2, '#8b979b', p[0], 0.16, p[1], g); boule(0.065, '#2b3438', p[0], 0.065, p[1], g); });
        bloc(0.22, 0.1, 0.16, '#ffffff', -0.2, 0.86, 0, g); tube(0.05, 0.05, 0.16, '#6ecbff', 0.18, 0.89, 0.05, g); hautEtiquette = 1.25;
      } else if (o.type === 'dossier') {
        bloc(0.94, 0.06, 0.64, '#c89b6d', 0, 0.74, 0, g);
        [[-0.4, -0.25], [0.4, -0.25], [-0.4, 0.25], [0.4, 0.25]].forEach(p => bloc(0.06, 0.72, 0.06, '#a37a50', p[0], 0.36, p[1], g));
        ['#ef476f', '#ffd166', '#06a77d', '#3a86ff'].forEach((c, i) => { bloc(0.38, 0.045, 0.28, c, -0.2, 0.795 + i * 0.047, 0.05, g).rotation.y = (i - 1.5) * 0.12; });
        bloc(0.36, 0.25, 0.03, '#22303a', 0.22, 1.0, -0.12, g); bloc(0.05, 0.12, 0.03, '#59666b', 0.22, 0.83, -0.12, g); hautEtiquette = 1.38;
      } else if (o.type === 'porte') {
        const k = x === 0 ? -1 : 1;
        bloc(0.08, 2.0, 0.98, '#f4f8f8', k * 0.47, 1.0, 0, g).castShadow = false; bloc(0.08, 1.9, 0.84, '#a06e45', k * 0.44, 0.95, 0, g);
        boule(0.05, '#e9c46a', k * 0.38, 0.95, 0.3, g); bloc(0.75, 0.02, 0.75, '#5a8f7b', -k * 0.02, 0.011, 0, g).castShadow = false; hautEtiquette = 2.15;
      } else {
        tube(0.2, 0.15, 0.3, '#c9744a', 0, 0.15, 0, g);
        boule(0.2, '#3f9d63', 0, 0.55, 0, g); boule(0.16, '#57b877', 0.13, 0.72, 0.05, g); boule(0.15, '#2f8552', -0.12, 0.7, -0.04, g); boule(0.13, '#57b877', 0, 0.88, 0, g);
      }
      if (o.nom) { const n = pancarte(o.nom, 0.2 * ke); n.position.set(o.type === 'porte' ? (x === 0 ? -0.25 : 0.25) : 0, hautEtiquette, 0); g.add(n); }
    });

    const joueur = perso('#f0c8a0', '#4a2f1b', '#2ec4b6', '#1f8f85'); scene.add(joueur); joueur.visible = !plan;
    const eclat = pancarte('✨', 0.3, true); eclat.position.set(0.3, 1.38, 0); joueur.add(eclat);
    const indice = pancarte('E', 0.3, false, '#17323a'); scene.add(indice);
    return { rendu, scene, cam, joueur, eclat, indice, cibles, image, plan, w: 0, h: 0, ray: new THREE.Raycaster(), plan: new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), v2: new THREE.Vector2(), v3: new THREE.Vector3() };
  }

  function viser(e, r) {
    T3.v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height * 2 - 1));
    T3.ray.setFromCamera(T3.v2, T3.cam);
    const touchee = T3.ray.intersectObjects(T3.cibles, true)[0];
    if (touchee) { let n = touchee.object; while (n && !n.userData.o) n = n.parent; if (n) return { o: n.userData.o }; }
    return T3.ray.ray.intersectPlane(T3.plan, T3.v3) ? { x: Math.floor(T3.v3.x), y: Math.floor(T3.v3.z) } : null;
  }

  function dessiner3D(t) {
    const cv = T3.rendu.domElement, w = cv.clientWidth, j = R.j, p = T3.joueur;
    if (w && w !== T3.w) { T3.w = w; T3.rendu.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); T3.rendu.setSize(w, Math.round(w / 1.6), false); }
    p.position.set(j.px + 0.5, j.dep ? Math.abs(Math.sin(t / 70)) * 0.07 : 0, j.py + 0.5);
    let d = Math.atan2(j.dir[0], j.dir[1]) - p.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); p.rotation.y += d * 0.25;
    p.userData.bras.forEach((b, i) => { b.rotation.x = j.dep ? Math.sin(t / 70) * 0.7 * (i ? 1 : -1) : 0; });
    T3.eclat.visible = R.mains;
    R.objets.forEach(o => {
      if (o.type === 'patient') {
        const e = statut(o);
        if (o.e3 !== e) { o.e3 = e; o.s3.material.map = T3.image(e, true).tex; o.s3.material.needsUpdate = true; }
        o.s3.position.y = 1.7 + (o.fait ? 0 : Math.sin(t / 250 + o.tiles[0][0]) * 0.07);
      } else if (o.pnj) o.pnj.scale.y = 1 + Math.sin(t / 700 + o.tiles[0][0]) * 0.012;
    });
    const v = R.dlg ? null : voisin();
    T3.indice.visible = !!v;
    if (v) { const c = v.tiles[v.tiles.length - 1]; T3.indice.position.set(c[0] + 0.5, (v.type === 'patient' ? 1.35 : v.type === 'porte' ? 1.75 : 1.85) + Math.sin(t / 200) * 0.04, c[1] + 0.5); }
    T3.cam.position.set(6 + (j.px - 5.5) * 0.12, 9.2, 15.4); T3.cam.lookAt(6 + (j.px - 5.5) * 0.06, 0.55, 3.7);
    T3.rendu.render(T3.scene, T3.cam);
  }

  // ---------- L'hôpital à la première personne ----------
  // Plan en mètres : 5 chambres au nord, un couloir au milieu, poste de soins, bureau et hall au sud.
  function planHopital() {
    const P = { w: 26, d: 18, murs: [], linteaux: [], fenetres: [], lampes: [], panneaux: [], meubles: [], obstacles: [] }, pas = 5.2;
    const mur = (x1, z1, x2, z2, c) => P.murs.push({ x1, z1, x2, z2, c });
    mur(0, -0.2, 26, 0); mur(0, 18, 26, 18.2); mur(-0.2, 0, 0, 18, 'cote'); mur(26, 0, 26.2, 18, 'cote');
    let x = 0;
    for (let k = 0; k < 5; k++) { const cx = pas * (k + 0.5); mur(x, 6.9, cx - 0.8, 7.1); P.linteaux.push({ x1: cx - 0.8, z1: 6.9, x2: cx + 0.8, z2: 7.1 }); x = cx + 0.8;
      if (k) mur(pas * k - 0.1, 0, pas * k + 0.1, 6.9, 'cote');
      P.fenetres.push({ x: cx + 1.5, z: 0.02 }); P.lampes.push([cx, 3.4]); P.panneaux.push({ x: cx, y: 2.38, z: 7.24, txt: 'Chambre ' + (k + 1) });
      P.meubles.push({ t: 'chambre', cx });
      [[cx - 0.1, 0.5, 0.3, 0.3], [cx + 1.9, 1.1, 0.36, 0.36], [cx - 1.75, 0.55, 0.18, 0.18], [cx + 2.3, 3.6, 0.3, 0.58], [cx - 2.3, 4.3, 0.3, 0.32], [cx + 2.2, 6.0, 0.22, 0.45]].forEach(q => P.obstacles.push({ x1: q[0] - q[2], z1: q[1] - q[3], x2: q[0] + q[2], z2: q[1] + q[3] })); }
    mur(x, 6.9, 26, 7.1);
    [[0, 4], [6, 13], [15, 20], [24, 26]].forEach(s => mur(s[0], 10.9, s[1], 11.1));
    [[4, 6], [13, 15], [20, 24]].forEach(s => P.linteaux.push({ x1: s[0], z1: 10.9, x2: s[1], z2: 11.1 }));
    mur(9.9, 11.1, 10.1, 18, 'cote'); mur(17.9, 11.1, 18.1, 18, 'cote');
    [2.2, 6.5, 10.8, 15.2, 19.5, 23.8].forEach(v => P.lampes.push([v, 9])); [5, 14, 22].forEach(v => P.lampes.push([v, 14.5]));
    P.panneaux.push({ x: 5, y: 2.38, z: 10.76, txt: 'Poste de soins' }, { x: 14, y: 2.38, z: 10.76, txt: 'Bureau · Cadre et médecin' }, { x: 22, y: 2.38, z: 10.76, txt: 'Accueil · Sortie' });
    [3, 8, 13, 16, 21].forEach(v => P.fenetres.push({ x: v, z: 17.98 }));
    P.meubles.push({ t: 'comptoir', x: 7.4, z: 17.1, w: 3.6 }, { t: 'comptoir', x: 14.6, z: 17.1, w: 3 }, { t: 'banc', x: 21, z: 17.35 }, { t: 'banc', x: 23.6, z: 17.35 });
    [[7.4, 17.1, 1.8, 0.34], [14.6, 17.1, 1.5, 0.34], [21, 17.35, 0.9, 0.3], [23.6, 17.35, 0.9, 0.3]].forEach(q => P.obstacles.push({ x1: q[0] - q[2], z1: q[1] - q[3], x2: q[0] + q[2], z2: q[1] + q[3] }));
    return P;
  }
  function construirePlan(THREE, scene, plan, dc, nuit, serv, H) {
    const { bloc, boule, tube, pancarte } = H;
    const std = (o) => new THREE.MeshStandardMaterial(o), W = plan.w, D = plan.d;
    // Sol : grandes dalles lisses avec de fins joints, légèrement brillantes (fini le damier)
    const tc = document.createElement('canvas'); tc.width = tc.height = 256; const g2 = tc.getContext('2d');
    g2.fillStyle = (dc.sol || [])[0] || '#efeae0'; g2.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) { g2.fillStyle = 'rgba(' + (Math.random() < 0.5 ? '255,255,255' : '0,0,0') + ',' + (Math.random() * 0.035) + ')'; g2.fillRect(Math.random() * 256, Math.random() * 256, 2, 2); }
    g2.strokeStyle = 'rgba(0,0,0,.10)'; g2.lineWidth = 3; g2.strokeRect(0, 0, 256, 256);
    const dalle = new THREE.CanvasTexture(tc); dalle.wrapS = dalle.wrapT = THREE.RepeatWrapping; dalle.repeat.set(W / 1.2, D / 1.2); dalle.colorSpace = THREE.SRGBColorSpace; dalle.anisotropy = 8;
    const sol = new THREE.Mesh(new THREE.PlaneGeometry(W, D), std({ map: dalle, roughness: 0.32, metalness: 0.05 })); sol.rotation.x = -Math.PI / 2; sol.position.set(W / 2, 0, D / 2); scene.add(sol);
    const bande = new THREE.Mesh(new THREE.PlaneGeometry(W, 0.28), std({ color: serv.couleur, roughness: 0.4 })); bande.rotation.x = -Math.PI / 2; bande.position.set(W / 2, 0.006, 9); scene.add(bande);
    // Plafond en dalles
    const pc = document.createElement('canvas'); pc.width = pc.height = 128; const pg = pc.getContext('2d'); pg.fillStyle = nuit ? '#c4cad8' : '#f7f7f3'; pg.fillRect(0, 0, 128, 128); pg.strokeStyle = 'rgba(0,0,0,.09)'; pg.lineWidth = 2; pg.strokeRect(0, 0, 128, 128);
    const pt = new THREE.CanvasTexture(pc); pt.wrapS = pt.wrapT = THREE.RepeatWrapping; pt.repeat.set(W / 0.6, D / 0.6); pt.colorSpace = THREE.SRGBColorSpace;
    const plafond = new THREE.Mesh(new THREE.PlaneGeometry(W, D), std({ map: pt, roughness: 0.95 })); plafond.rotation.x = Math.PI / 2; plafond.position.set(W / 2, 2.7, D / 2); scene.add(plafond);
    // Murs, plinthes, main courante
    const cMur = dc.mur || '#e3f1ef', cCote = dc.cote || '#d6e9e6';
    plan.murs.forEach(m => { const lx = m.x2 - m.x1, lz = m.z2 - m.z1, cx = (m.x1 + m.x2) / 2, cz = (m.z1 + m.z2) / 2;
      bloc(lx, 2.7, lz, m.c === 'cote' ? cCote : cMur, cx, 1.35, cz); bloc(lx + 0.04, 0.12, lz + 0.04, '#8d999c', cx, 0.06, cz);
      if (lz < 0.3 && m.z1 > 1 && m.z1 < 17) bloc(lx, 0.09, lz + 0.1, serv.couleur, cx, 0.95, cz); });
    plan.linteaux.forEach(m => { const lx = m.x2 - m.x1, cz = (m.z1 + m.z2) / 2; bloc(lx, 0.55, m.z2 - m.z1, cMur, (m.x1 + m.x2) / 2, 2.425, cz);
      [m.x1, m.x2].forEach(px => bloc(0.09, 2.15, 0.3, '#f6f8f8', px, 1.075, cz)); bloc(lx + 0.09, 0.09, 0.3, '#f6f8f8', (m.x1 + m.x2) / 2, 2.15, cz); });
    // Fenêtres lumineuses
    plan.fenetres.forEach(f => { bloc(1.6, 1.2, 0.07, '#ffffff', f.x, 1.6, f.z); const v = new THREE.Mesh(new THREE.PlaneGeometry(1.44, 1.04), new THREE.MeshBasicMaterial({ color: nuit ? '#17223f' : '#d6f0ff', side: THREE.DoubleSide })); v.position.set(f.x, 1.6, f.z + (f.z < 9 ? 0.045 : -0.045)); scene.add(v);
      bloc(0.05, 1.04, 0.09, '#ffffff', f.x, 1.6, f.z); });
    // Luminaires
    plan.lampes.forEach(l => { const m = bloc(1.2, 0.03, 0.6, '#ffffff', l[0], 2.685, l[1]); m.material = new THREE.MeshBasicMaterial({ color: nuit ? '#ffe2a8' : '#ffffff' }); bloc(1.3, 0.02, 0.7, '#cfd6d8', l[0], 2.695, l[1]); });
    // Mobilier : chaque chambre est équipée comme une vraie chambre d'hôpital
    const lum = (m, c) => { m.material = new THREE.MeshBasicMaterial({ color: c }); return m; };
    (plan.meubles || []).forEach(q => {
      if (q.t === 'chambre') { const cx = q.cx, lx = cx - 0.9;
        // Tête de lit : bandeau technique avec prises de fluides (oxygène blanc, vide jaune, air noir), prises électriques, liseuse
        bloc(2.2, 0.18, 0.08, '#eef2f3', lx, 1.5, 0.05); bloc(2.2, 0.02, 0.09, '#b9c4c7', lx, 1.4, 0.05);
        [['#ffffff', -0.9], ['#f5c518', -0.72], ['#2b2b2b', -0.54]].forEach(f => { tube(0.035, 0.035, 0.05, f[0], lx + f[1], 1.5, 0.11).rotation.x = Math.PI / 2; tube(0.05, 0.05, 0.015, '#9aa9ad', lx + f[1], 1.5, 0.095).rotation.x = Math.PI / 2; });
        [0.35, 0.52, 0.69].forEach(d => bloc(0.09, 0.09, 0.02, '#d5dcde', lx + d, 1.5, 0.1));
        lum(bloc(1.0, 0.07, 0.16, '#ffffff', lx, 1.88, 0.1), nuit ? '#ffe2a8' : '#fffdf5'); bloc(1.04, 0.03, 0.18, '#cfd6d8', lx, 1.925, 0.1);
        // Table de chevet avec tiroir et téléphone
        bloc(0.45, 0.6, 0.42, '#f3f5f6', cx - 0.1, 0.3, 0.5); bloc(0.49, 0.04, 0.46, '#c9d3d6', cx - 0.1, 0.62, 0.5); bloc(0.3, 0.03, 0.02, '#9aa9ad', cx - 0.1, 0.44, 0.72); bloc(0.4, 0.01, 0.01, '#c9d3d6', cx - 0.1, 0.3, 0.715);
        bloc(0.16, 0.05, 0.2, '#22303a', cx - 0.18, 0.665, 0.48); tube(0.035, 0.03, 0.09, '#dff2ff', cx + 0.03, 0.685, 0.6);
        // Adaptable : la table à roulettes qui passe au-dessus du lit, avec carafe et verre
        bloc(0.9, 0.035, 0.42, '#e6d5bb', lx, 0.99, 2.02); bloc(0.05, 0.96, 0.05, '#b9c4c7', lx + 0.58, 0.5, 2.02); bloc(0.2, 0.04, 0.05, '#b9c4c7', lx + 0.5, 0.97, 2.02); bloc(0.07, 0.04, 0.6, '#b9c4c7', lx + 0.58, 0.04, 2.02);
        const car = tube(0.055, 0.05, 0.18, '#cfeeff', lx - 0.2, 1.1, 2.02); car.material = new THREE.MeshStandardMaterial({ color: '#cfeeff', roughness: 0.15, transparent: true, opacity: 0.75 }); tube(0.03, 0.025, 0.08, '#ffffff', lx + 0.05, 1.05, 2.08);
        // Pied à perfusion avec sa poche
        bloc(0.04, 1.85, 0.04, '#b9c4c7', cx - 1.75, 0.925, 0.55); bloc(0.36, 0.03, 0.03, '#b9c4c7', cx - 1.75, 1.85, 0.55); bloc(0.34, 0.03, 0.34, '#8f9ca0', cx - 1.75, 0.03, 0.55);
        const poche = bloc(0.14, 0.22, 0.05, '#e9f6ff', cx - 1.63, 1.68, 0.55); poche.material = new THREE.MeshStandardMaterial({ color: '#dff2ff', roughness: 0.2, transparent: true, opacity: 0.8 }); bloc(0.008, 0.9, 0.008, '#dff2ff', cx - 1.63, 1.12, 0.55);
        // Fenêtre : rideaux et radiateur
        [-0.92, 0.92].forEach(d => bloc(0.26, 1.5, 0.07, serv.couleur, cx + 1.5 + d, 1.62, 0.09)); bloc(2.2, 0.05, 0.06, '#9aa9ad', cx + 1.5, 2.4, 0.09);
        bloc(1.2, 0.52, 0.09, '#f4f6f6', cx + 1.5, 0.44, 0.08); for (let i = -5; i <= 5; i++) bloc(0.02, 0.46, 0.02, '#d5dcde', cx + 1.5 + i * 0.1, 0.44, 0.135);
        // Fauteuil de repos
        bloc(0.62, 0.14, 0.6, serv.couleur, cx + 1.9, 0.42, 1.1); bloc(0.62, 0.66, 0.12, serv.couleur, cx + 1.9, 0.8, 0.84); [-0.3, 0.3].forEach(d => bloc(0.07, 0.24, 0.6, '#55636a', cx + 1.9 + d, 0.58, 1.1)); [[-0.26, 0.24], [0.26, 0.24], [-0.26, -0.24], [0.26, -0.24]].forEach(d => bloc(0.05, 0.36, 0.05, '#55636a', cx + 1.9 + d[0], 0.18, 1.1 + d[1]));
        // Télévision murale
        bloc(0.05, 0.5, 0.86, '#161d21', cx + 2.47, 1.95, 1.7); lum(bloc(0.01, 0.42, 0.78, '#243746', cx + 2.44, 1.95, 1.7), '#1e3a4f'); bloc(0.08, 0.1, 0.1, '#55636a', cx + 2.5, 1.95, 1.7);
        // Placard du patient
        bloc(0.55, 2.05, 1.1, '#cdb08a', cx + 2.25, 1.025, 3.6); bloc(0.012, 1.95, 0.012, '#8b6f4b', cx + 1.972, 1.03, 3.6); [-0.08, 0.08].forEach(d => bloc(0.03, 0.14, 0.02, '#8f9ca0', cx + 1.96, 1.05, 3.6 + d));
        // Point d'eau : lavabo, miroir, savon et essuie-mains ; porte de la salle d'eau
        bloc(0.42, 0.14, 0.5, '#ffffff', cx - 2.27, 0.86, 4.3); bloc(0.3, 0.02, 0.36, '#dfe8ea', cx - 2.25, 0.935, 4.3); bloc(0.12, 0.8, 0.3, '#eef2f3', cx - 2.4, 0.4, 4.3);
        tube(0.015, 0.015, 0.16, '#b9c4c7', cx - 2.4, 1.0, 4.3); bloc(0.12, 0.02, 0.02, '#b9c4c7', cx - 2.35, 1.07, 4.3);
        lum(bloc(0.02, 0.62, 0.46, '#cfe9f5', cx - 2.47, 1.5, 4.3), nuit ? '#5d7f93' : '#d6effa'); bloc(0.03, 0.68, 0.52, '#b9c4c7', cx - 2.485, 1.5, 4.3);
        bloc(0.09, 0.18, 0.09, '#ffffff', cx - 2.44, 1.22, 3.92); bloc(0.12, 0.3, 0.26, '#f2f4f5', cx - 2.43, 1.3, 4.72);
        bloc(0.06, 2.0, 0.86, '#b98f63', cx - 2.47, 1.0, 5.65); bloc(0.08, 2.08, 0.06, '#f6f8f8', cx - 2.47, 1.04, 5.19); bloc(0.08, 2.08, 0.06, '#f6f8f8', cx - 2.47, 1.04, 6.11); boule(0.035, '#b9c4c7', cx - 2.42, 1.0, 5.32);
        const se = pancarte('Salle d\'eau', 0.11); se.position.set(cx - 2.4, 1.75, 5.65); scene.add(se);
        // Poubelles : noire pour les déchets ordinaires, jaune pour les DASRI
        tube(0.17, 0.15, 0.44, '#2b3033', cx + 2.2, 0.22, 6.25); tube(0.18, 0.18, 0.03, '#3d4448', cx + 2.2, 0.455, 6.25);
        tube(0.17, 0.15, 0.44, '#f5c518', cx + 2.2, 0.22, 5.78); tube(0.18, 0.18, 0.03, '#d9ac0a', cx + 2.2, 0.455, 5.78);
        // Horloge au-dessus de la porte
        tube(0.16, 0.16, 0.03, '#ffffff', cx, 2.42, 6.86).rotation.x = Math.PI / 2; bloc(0.012, 0.1, 0.01, '#22303a', cx, 2.45, 6.84); bloc(0.07, 0.012, 0.01, '#22303a', cx + 0.03, 2.42, 6.84);
      }
      else if (q.t === 'comptoir') { bloc(q.w, 1.0, 0.6, '#f3f5f6', q.x, 0.5, q.z); bloc(q.w + 0.08, 0.05, 0.68, '#c89b6d', q.x, 1.03, q.z); bloc(q.w, 0.1, 0.02, serv.couleur, q.x, 0.82, q.z - 0.31); }
      else if (q.t === 'banc') { bloc(1.8, 0.1, 0.5, serv.couleur, q.x, 0.45, q.z); bloc(1.8, 0.5, 0.08, serv.couleur, q.x, 0.78, q.z + 0.24); [-0.8, 0.8].forEach(d => bloc(0.06, 0.42, 0.44, '#55636a', q.x + d, 0.21, q.z)); } });
    plan.panneaux.forEach(q => { const s = pancarte(q.txt, 0.2); s.position.set(q.x, q.y, q.z); scene.add(s); });
  }
  // Aller directement auprès d'un patient (ou d'un autre repère) : fini les allers-retours.
  function allerA(o) {
    if (!R || !R.fps || !o || R.dlg || R.appel) return;
    const F = R.fps, pt = o.type === 'patient' ? [o.p[0] + 1.75, o.p[1] + 1.55] : [o.p[0], o.p[1] + (o.p[1] > 11 ? -1.2 : 1.2)];
    F.x = pt[0]; F.z = pt[1]; F.yaw = Math.atan2(-(o.p[0] - F.x), -(o.p[1] - F.z)); F.pitch = o.type === 'patient' ? -0.2 : -0.05;
    const f = document.getElementById('fondu'); if (f) { f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); }
  }
  const lacher = () => { if (R && R.fps) { R.fps.stick = null; try { if (document.pointerLockElement) document.exitPointerLock(); } catch (e) { /* rien */ } } };
  const reprendre = () => {}; // la souris n'est plus capturée : elle reste visible pour répondre aux questions
  function libreFPS(x, z) { const r = 0.28; return !R.fps.boites.some(b => x > b.x1 - r && x < b.x2 + r && z > b.z1 - r && z < b.z2 + r); }

  function salleFPS(c) {
    const { serv, sc, ref, objets, bonus, deTheme, ajouter } = c, plan = planHopital(), pas = 5.2;
    objets.forEach((o, i) => { const cx = pas * (i + 0.5); o.p = [cx - 0.9, 1.35]; o.tiles = [[Math.floor(cx), 1]]; });
    const obj = (type, e, nom, x, z, action, rot) => objets.push({ type, e, nom, p: [x, z], rot: rot || 0, tiles: [[Math.floor(x), Math.floor(z)]], action });
    for (let k = 0; k < 5; k++) { obj('sha', '🧴', 'Désinfectant', pas * (k + 0.5) + 1.25, 6.62, 'te désinfecter les mains'); if (k >= sc.nb) obj('deco', '🪴', '', pas * (k + 0.5) - 1.2, 1.2); }
    obj('tutrice', '👩‍⚕️', 'Tutrice', 5, 13.2, 'parler à ta tutrice', Math.PI);
    obj('dossier', '🗂️', 'Dossiers', 1.2, 15, 'lire la fiche mémo', Math.PI / 2);
    obj('telephone', '📞', 'Téléphone', 3.4, 17.3, 'appeler le médecin');
    obj('chariot', '🧰', 'Chariot', 8.6, 12.4, 'ouvrir le chariot de soins', Math.PI);
    obj('cadre', '👩‍💼', 'Cadre', 14.6, 15.6, 'faire tes transmissions à la cadre', Math.PI);
    obj('porte', '🚪', 'Sortie', 25.5, 14.5, 'sortir du service');
    if (sc.equipe.as) obj('as', '🧑‍🦰', 'Aide-soignante', 12.4, 9.7, 'parler à l\'aide-soignante', Math.PI);
    if (sc.equipe.medecin) obj('medecin', '🧑‍⚕️', 'Médecin', 12, 13.4, 'parler au médecin', Math.PI);
    [[0.6, 8.2], [25.4, 7.7], [19, 17.2], [16.8, 17.2], [9.2, 17.2]].forEach(q => obj('deco', '🪴', '', q[0], q[1]));
    const equipe = (sc.moment === 'nuit' ? '🌙 Nuit' : sc.moment === 'matin' ? '🌅 Matin' : '☀️ Après-midi') + (sc.equipe.as ? ' · aide-soignante présente' : ' · sans aide-soignante') + (sc.equipe.medecin ? ' · médecin au bureau' : ' · médecin par téléphone');
    ecran = 'salle';
    app.innerHTML = `<div class="salle fps">
      <div class="g-haut"><button class="x" data-a="quitter" title="Quitter le service">✕</button>
        <b>🏥 ${esc(sc.hopital)} · ${esc(sc.lieu.nom)}<small>${esc(equipe)}</small></b><span class="etat" id="etat"></span><button class="x plein" data-a="plein" title="Plein écran">⛶</button></div>
      <div class="plateau"><canvas id="cv"></canvas><div class="viseur"></div><div id="fondu"></div>
        <canvas id="carte" width="520" height="380" title="Clique sur une pièce pour y aller · M pour agrandir"></canvas>
        <div class="hud-objectif" id="objectif"></div>
        <div class="hud-liste" id="liste"></div>
        <div class="hud-outils"><button data-a="memo" title="Fiche mémo (F)">🗂️ <span>Fiche mémo</span> <kbd>F</kbd></button><button data-a="conseil" title="Demander un conseil à ta tutrice">💡 <span>Conseil</span></button></div>
        <button class="agir" id="agir" data-a="agir" hidden></button><p class="aide" id="aide"></p><div id="dlg"></div></div></div>`;
    const cv = document.getElementById('cv');
    nettoyer3D();
    const decor = Object.assign({}, ref, { couleur: sc.lieu.couleur, decor: sc.lieu.decor, moment: sc.moment });
    try { T3 = creer3D(cv, decor, objets, plan); } catch (e) { console.warn('Vue à la première personne indisponible', e); T3 = null; return false; }
    const boites = plan.murs.map(m => ({ x1: m.x1, z1: m.z1, x2: m.x2, z2: m.z2 }));
    plan.obstacles.forEach(b => boites.push(b));
    objets.forEach(o => { const [x, z] = o.p; if (o.type === 'patient') boites.push({ x1: x - 0.5, z1: z - 1.05, x2: x + 0.5, z2: z + 1.05 }); else if (!['porte', 'sha', 'as', 'medecin', 'tutrice', 'cadre'].includes(o.type)) { const d = o.type === 'dossier' ? 0.5 : 0.3; boites.push({ x1: x - d, z1: z - d, x2: x + d, z2: z + d }); } });
    R = { serv: decor, vrai: serv, objets, ctx: null, j: { x: 0, y: 0, px: 0, py: 0, dir: [0, -1], dep: null }, mains: false, oublis: 0, chemin: [], auto: null, dlg: false, enQuestion: false, boutons: [], bonusFait: false, bonus, msg: '', msgFin: 0, aide: '', etat: '',
      equipe: sc.equipe, evt: sc.evt, evtFait: false, priorites: 0, enUrgence: false, nbP: sc.nb, lieu: sc.lieu, hopital: sc.hopital, moment: sc.moment, deTheme, ajouter, cand: null,
      fps: { x: 22, z: 15.2, yaw: 0.3, pitch: -0.04, boites, plan, stick: null, t0: 0, pas: 0, verrou: false, doigts: {}, img: 0 } };
    G.cible = document.getElementById('dlg');
    Object.keys(touches).forEach(k => delete touches[k]);
    // Souris : un clic dans la scène capture le pointeur ; sinon on regarde en glissant. Tactile : moitié gauche pour marcher, moitié droite pour regarder.
    cv.addEventListener('pointerdown', e => { if (!R || !R.fps || R.dlg) return; const F = R.fps, r = cv.getBoundingClientRect();
      F.doigts[e.pointerId] = { x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, marche: e.pointerType === 'touch' && e.clientX - r.left < r.width / 2, bouge: 0 };
      try { cv.setPointerCapture(e.pointerId); } catch (err) { /* rien */ } });
    cv.addEventListener('pointermove', e => { if (!R || !R.fps || R.dlg) return; const F = R.fps, d = F.doigts[e.pointerId];
      if (document.pointerLockElement === cv) { F.yaw -= e.movementX * 0.0023; F.pitch = Math.max(-1.1, Math.min(1.1, F.pitch - e.movementY * 0.0023)); return; }
      if (!d) return;
      const dx = e.clientX - d.x, dy = e.clientY - d.y; d.x = e.clientX; d.y = e.clientY; d.bouge += Math.abs(dx) + Math.abs(dy);
      if (d.marche) F.stick = { x: Math.max(-1, Math.min(1, (e.clientX - d.x0) / 55)), y: Math.max(-1, Math.min(1, (e.clientY - d.y0) / 55)) };
      else { if (d.bouge > 6) cv.classList.add('tire'); F.yaw -= dx * 0.0042; F.pitch = Math.max(-1.1, Math.min(1.1, F.pitch - dy * 0.0042)); } });
    const fin = e => { if (!R || !R.fps) return; const F = R.fps, d = F.doigts[e.pointerId]; if (!d) return; delete F.doigts[e.pointerId]; if (d.marche) F.stick = null;
      cv.classList.remove('tire');
      if (d.bouge < 6 && !R.dlg && R.cand) interagir(); };
    cv.addEventListener('pointerup', fin); cv.addEventListener('pointercancel', fin);
    objets.forEach(o => { o.poste = o.p.slice(); });
    document.getElementById('carte').addEventListener('click', e => { if (!R || !R.fps || R.dlg) return; const r = e.currentTarget.getBoundingClientRect(), wx = (e.clientX - r.left) / r.width * 26, wz = ((e.clientY - r.top) / r.height * 380 - 10) / 20;
      const ps = patients(); allerA(wz < 7 ? ps[Math.floor(wx / 5.2)] : wz > 11 ? R.objets.find(o => o.type === (wx < 10 ? 'tutrice' : wx < 18 ? 'cadre' : 'porte')) : null); });
    majBarre(); window.scrollTo(0, 0);
    dire(TUTRICE, `Bienvenue ! Lieu du jour : ${sc.hopital}, ${sc.lieu.nom.toLowerCase()}. Tu as ${sc.nb} patients, dans les chambres 1 à ${sc.nb}, le long du couloir. ${sc.equipe.as ? 'Une aide-soignante travaille dans le couloir.' : 'Pas d\'aide-soignante aujourd\'hui.'} ${sc.equipe.medecin ? 'Le médecin est dans le bureau.' : 'Le médecin est joignable par le téléphone du poste de soins.'} Désinfecte-toi les mains à l\'entrée de chaque chambre, et finis par tes transmissions à la cadre, dans le bureau.`, [['C\'est parti', fermer]]);
    requestAnimationFrame(boucle);
    return true;
  }

  function boucleFPS(t) {
    const F = R.fps, dt = Math.min(0.05, (t - (F.t0 || t)) / 1000); F.t0 = t;
    const k = n => n in touches, fx = -Math.sin(F.yaw), fz = -Math.cos(F.yaw);
    if (!R.dlg) {
      let av = (k('z') || k('w') || k('arrowup') ? 1 : 0) - (k('s') || k('arrowdown') ? 1 : 0), lat = (k('d') ? 1 : 0) - (k('q') || k('a') ? 1 : 0);
      F.yaw += ((k('arrowleft') ? 1 : 0) - (k('arrowright') ? 1 : 0)) * 2.3 * dt;
      if (F.stick) { av -= F.stick.y; lat += F.stick.x; }
      const n = Math.hypot(av, lat);
      if (n > 0.05) { const v = 3.3 * dt / Math.max(1, n), nx = F.x + (fx * av + Math.cos(F.yaw) * lat) * v, nz = F.z + (fz * av - Math.sin(F.yaw) * lat) * v;
        if (libreFPS(nx, F.z)) F.x = nx; if (libreFPS(F.x, nz)) F.z = nz; F.pas += dt * 9; }
      let best = null, bd = 9;
      R.objets.forEach(o => { if (o.type === 'deco') return; const dx = o.p[0] - F.x, dz = o.p[1] - F.z, d = Math.hypot(dx, dz); if (d > (o.type === 'patient' ? 2.9 : 2.0)) return;
        const dot = d < 0.6 ? 1 : (dx * fx + dz * fz) / d; if (dot > 0.45 && d - dot < bd) { bd = d - dot; best = o; } });
      R.cand = best;
    } else R.cand = null;
    animerPNJ(dt, t);
    // Affichage
    const cv = T3.rendu.domElement, w = cv.clientWidth, h = cv.clientHeight;
    if (w && h && (w !== T3.w || h !== T3.h)) { T3.w = w; T3.h = h; T3.rendu.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); T3.rendu.setSize(w, h, false); T3.cam.aspect = w / h; T3.cam.updateProjectionMatrix(); }
    T3.cam.rotation.order = 'YXZ'; T3.cam.position.set(F.x, 1.6 + Math.sin(F.pas) * 0.025, F.z); T3.cam.rotation.set(F.pitch, F.yaw, 0);
    R.objets.forEach(o => { if (o.type === 'patient') { const e = statut(o); if (o.e3 !== e) { o.e3 = e; o.s3.material.map = T3.image(e, true).tex; o.s3.material.needsUpdate = true; } o.s3.position.y = 1.75 + (o.fait ? 0 : Math.sin(t / 250 + o.p[0]) * 0.07); if (o.corps) o.corps.scale.z = 1 + Math.sin(t / 950 + o.p[0]) * 0.07; }
      else if (o.pnj) o.pnj.scale.y = 1 + Math.sin(t / 700 + o.p[0]) * 0.012; });
    T3.indice.visible = false; T3.eclat.visible = false;
    T3.rendu.render(T3.scene, T3.cam);
    if (++F.img % 3 === 0) carteFPS(t);
    const v = R.cand, aide = performance.now() < R.msgFin ? R.msg : v ? 'E, Espace ou clic : ' + v.action : 'ZQSD ou flèches pour marcher · clique dans la scène puis bouge la souris pour regarder · E pour interagir';
    if (aide !== R.aide) { R.aide = aide; const ea = document.getElementById('aide'); ea.classList.remove('re'); void ea.offsetWidth; ea.classList.add('re'); ea.textContent = performance.now() < R.msgFin ? R.msg : v ? '' : (TOUCHE ? 'Gauche : marcher · droite : regarder · touche une personne pour lui parler' : 'ZQSD : marcher · glisser : regarder · clic : parler · 1 à ' + R.nbP + ' : patient'); const b = document.getElementById('agir'); b.hidden = !v; if (v) b.innerHTML = '<kbd>E</kbd> ' + esc(v.action.charAt(0).toUpperCase() + v.action.slice(1)); }
    const ps = patients(), urg = ps.find(p => p.urgent), suiv = ps.find(p => !p.fait), sig = ps.map(p => statut(p) + (p.vu ? 1 : 0)).join('') + (v ? v.nom : '');
    if (sig !== F.sig) { F.sig = sig;
      document.getElementById('liste').innerHTML = ps.map((p, i) => `<button class="pcarte ${p.urgent ? 'urgent' : p.fait ? 'fait' : ''} ${v === p ? 'ici' : ''}" data-a="aller" data-i="${i}"><kbd>${i + 1}</kbd><span><b>${esc(p.nom)}</b><small>Chambre ${i + 1}${p.vu && p.cas ? ' · ' + esc(p.cas.titre) : ''}</small></span><i>${statut(p)}</i></button>`).join('');
      document.getElementById('objectif').innerHTML = urg ? '🚨 <b>Urgence</b> : ' + esc(urg.nom) + ', chambre ' + (ps.indexOf(urg) + 1) : suiv ? '🎯 À voir : <b>' + esc(suiv.nom) + '</b>, chambre ' + (ps.indexOf(suiv) + 1) + ' <kbd>Tab</kbd>' : '📋 <b>Transmissions</b> : parle à ta tutrice ou à la cadre'; }
    const etat = (R.mains ? '🧴 Mains propres' : '🖐️ Mains à désinfecter') + ' · 🛏️ ' + (R.nbP - restants()) + ' / ' + R.nbP;
    if (etat !== R.etat) { R.etat = etat; const el = document.getElementById('etat'); el.textContent = etat; el.classList.toggle('ok', R.mains); }
    requestAnimationFrame(boucle);
  }
  // ---------- Les personnages bougent ----------
  const porteDe = x => x < 10 ? 5 : x < 18 ? 14 : 22;
  function routeVers(o, patient) {   // du poste du personnage jusqu'au pied du lit
    const cx = 5.2 * (patients().indexOf(patient) + 0.5), r = [];
    if (o.p[1] > 11) r.push([porteDe(o.p[0]), o.p[1]], [porteDe(o.p[0]), 9]);
    else if (o.p[1] < 6.9) { const c0 = 5.2 * (Math.floor(o.p[0] / 5.2) + 0.5); r.push([c0, 6], [c0, 9]); }
    r.push([cx, 9], [cx, 5.6], [patient.p[0] + 0.15, patient.p[1] + 1.75]);
    return r;
  }
  function routeRetour(o) {
    const c0 = 5.2 * (Math.floor(o.p[0] / 5.2) + 0.5), r = o.p[1] < 6.9 ? [[c0, 5.6], [c0, 9]] : [];
    if (o.poste[1] > 11) r.push([porteDe(o.poste[0]), 9], [porteDe(o.poste[0]), o.poste[1]]);
    r.push(o.poste.slice()); return r;
  }
  // Appeler le médecin ou l'aide-soignante : s'ils sont dans le service, ils viennent jusqu'à toi ; sinon c'est un appel téléphonique.
  function appeler(type, patient, texte, suite) {
    const pnj = R.fps ? R.objets.find(x => x.type === type) : null;
    const qui = type === 'as' ? ['🧑‍🦰', 'L\'aide-soignante'] : pnj ? ['🧑‍⚕️', 'Le médecin du service'] : ['📞', 'Au téléphone · le médecin de garde'];
    const parler = () => { R.appel = null; R.msgFin = 0; dire(qui, texte, [[type === 'as' ? 'Merci' : 'Merci docteur', () => { if (pnj) { pnj.v = 2.4; pnj.trajet = routeRetour(pnj); pnj.apres = () => { pnj.occupe = false; pnj.g.rotation.y = pnj.rot || 0; }; } suite(); }]]); };
    if (!pnj) return parler();
    fermer(); pnj.occupe = true; pnj.v = 4.2; R.appel = type === 'as' ? 'L\'aide-soignante' : 'Le médecin';
    R.msg = (type === 'as' ? '🧑‍🦰 L\'aide-soignante' : '🧑‍⚕️ Le médecin') + ' arrive…'; R.msgFin = performance.now() + 20000;
    pnj.trajet = routeVers(pnj, patient); pnj.apres = () => { if (R) parler(); };
  }
  function animerPNJ(dt, t) {
    const F = R.fps;
    R.objets.forEach(o => {
      if (!o.pnj) return;
      const bras = o.pnj.userData.bras;
      if (o.trajet && o.trajet.length) {
        const c = o.trajet[0], dx = c[0] - o.p[0], dz = c[1] - o.p[1], d = Math.hypot(dx, dz), pas = (o.v || 3) * dt;
        if (d <= pas) { o.p[0] = c[0]; o.p[1] = c[1]; o.trajet.shift(); if (!o.trajet.length) { o.trajet = null; const f = o.apres; o.apres = null; if (f) f(); } }
        else { o.p[0] += dx / d * pas; o.p[1] += dz / d * pas; let a = Math.atan2(dx, dz) - o.g.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a)); o.g.rotation.y += a * 0.3; }
        o.g.position.set(o.p[0], Math.abs(Math.sin(t / 90)) * 0.045, o.p[1]);
        bras.forEach((b, i) => { b.rotation.x = Math.sin(t / 90) * 0.75 * (i ? 1 : -1); });
        return;
      }
      o.g.position.y = 0; bras.forEach(b => { b.rotation.x *= 0.8; });
      if (o.type === 'as' && !o.occupe && !R.dlg) {   // l'aide-soignante fait sa tournée dans le couloir
        o.pause = (o.pause || 2 + Math.random() * 3) - dt;
        if (o.pause <= 0) { o.pause = 4 + Math.random() * 5; o.v = 1.25; o.trajet = [[3 + Math.random() * 20, 9.6]]; o.apres = null; return; }
      }
      const dx = F.x - o.p[0], dz = F.z - o.p[1];   // les autres se tournent vers toi quand tu approches
      if (Math.hypot(dx, dz) < 6) { let a = Math.atan2(dx, dz) - o.g.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a)); o.g.rotation.y += a * 0.08; }
    });
  }
  // ---------- Mini-carte ----------
  function carteFPS(t) {
    const c = document.getElementById('carte'); if (!c) return;
    const g = c.getContext('2d'), F = R.fps, k = 20, oy = 10, ps = patients(), pas = 5.2, Y = z => z * k + oy;
    g.clearRect(0, 0, 520, 380); g.fillStyle = 'rgba(8, 20, 26, .82)'; g.beginPath(); g.roundRect(0, 0, 520, 380, 30); g.fill();
    const zone = (x1, z1, x2, z2, col) => { g.fillStyle = col; g.fillRect(x1 * k, Y(z1), (x2 - x1) * k, (z2 - z1) * k); };
    for (let i = 0; i < 5; i++) { const p = ps[i]; zone(i * pas, 0, (i + 1) * pas, 6.9, !p ? 'rgba(255,255,255,.05)' : p.urgent ? 'rgba(230,57,70,.5)' : p.fait ? 'rgba(31,157,107,.38)' : 'rgba(58,134,255,.32)'); }
    zone(0, 7.1, 26, 10.9, 'rgba(255,255,255,.16)'); zone(0, 11.1, 9.9, 18, 'rgba(42,157,143,.34)'); zone(10.1, 11.1, 17.9, 18, 'rgba(224,159,62,.32)'); zone(18.1, 11.1, 26, 18, 'rgba(255,255,255,.09)');
    g.fillStyle = '#e6efef'; F.plan.murs.forEach(m => g.fillRect(m.x1 * k, Y(m.z1), Math.max(4, (m.x2 - m.x1) * k), Math.max(4, (m.z2 - m.z1) * k)));
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(255,255,255,.92)'; g.font = 'bold 18px system-ui';
    g.fillText('Soins', 5 * k, Y(15.6)); g.fillText('Bureau', 14 * k, Y(15.6)); g.fillText('Sortie', 22 * k, Y(15.6));
    g.font = '24px serif'; g.fillText('🩺', 5 * k, Y(13.9)); g.fillText('📋', 14 * k, Y(13.9)); g.fillText('🚪', 22 * k, Y(13.9));
    g.font = 'bold 14px system-ui'; for (let i = 0; i < 5; i++) { g.fillStyle = 'rgba(255,255,255,.6)'; g.fillText(ps[i] ? 'Ch. ' + (i + 1) : 'libre', (i + 0.5) * pas * k, Y(6.05)); }
    R.objets.forEach(o => { if (!o.pnj) return; g.fillStyle = o.type === 'as' ? '#ff9ec4' : o.type === 'medecin' ? '#ffffff' : o.type === 'tutrice' ? '#5eead4' : '#c4b5fd'; g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 2; g.beginPath(); g.arc(o.p[0] * k, Y(o.p[1]), 7, 0, 7); g.fill(); g.stroke(); });
    const cible = ps.find(p => p.urgent) || ps.find(p => !p.fait);
    ps.forEach((p, i) => { const x = (i + 0.5) * pas * k, y = Y(3.1);
      if (p === cible) { g.strokeStyle = p.urgent ? '#ff8080' : '#ffd166'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 25 + Math.sin(t / 180) * 4, 0, 7); g.stroke(); }
      g.fillStyle = p.fait ? '#1f9d6b' : p.urgent ? '#e63946' : '#3a86ff'; g.beginPath(); g.arc(x, y, 17, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.font = 'bold 19px system-ui'; g.fillText(p.fait ? '✓' : p.urgent ? '!' : String(i + 1), x, y + 1); });
    const px = F.x * k, pz = Y(F.z), a = F.yaw, pt = (ang, d) => [px - Math.sin(ang) * d, pz - Math.cos(ang) * d];
    g.fillStyle = 'rgba(255, 209, 102, .28)'; g.beginPath(); g.moveTo(px, pz); g.arc(px, pz, 80, -a - Math.PI / 2 - 0.62, -a - Math.PI / 2 + 0.62); g.closePath(); g.fill();
    g.fillStyle = '#ffd166'; g.strokeStyle = '#17323a'; g.lineWidth = 2.5; g.beginPath(); [[a, 17], [a + 2.45, 12], [a + Math.PI, 4], [a - 2.45, 12]].forEach((q, i) => { const v = pt(q[0], q[1]); if (i) g.lineTo(v[0], v[1]); else g.moveTo(v[0], v[1]); }); g.closePath(); g.fill(); g.stroke();
  }

  // Passerelle vers les modes ajoutés dans plus.js (cours, schémas, questions ouvertes, partiel blanc, séance du jour)
  window.JEU = Object.assign(window.JEU || {}, { champRech, brancherRech, correspond, themeRetour: () => themeRetour, oublierTheme: () => { themeRetour = ''; }, demander, partie: () => G, TEL, setOnglet, majNav, nbErreurs, programme, SERVICES, DOM, DOMS, perim, choisis, choisir, groupes, app, esc, melange, pioche, jour, nb, etoiles, nbEtoiles, maitrise, majBarre, accueil, service, salle, lancer, toutes, preparer, sauver, bip, fete, niveau });
  Object.defineProperty(window.JEU, 'S', { get: () => S, configurable: true });
  Object.defineProperty(window.JEU, 'R', { get: () => R, configurable: true }); // état de la salle, utile pour les tests
  Object.defineProperty(window.JEU, 'ecran', { get: () => ecran, set: v => { ecran = v; G = null; R = null; }, configurable: true });

  accueil();
})();
