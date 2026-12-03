/* Petits outils pour dessiner les schémas à compléter (SVG).
   Un schéma = { id, theme, titre, source, vb:[largeur, hauteur], fond:'…svg…', trous:[{ n:'nom attendu', alt:[autres écritures], x, y, w, px, py }] }
   x,y = centre de la case à remplir ; px,py = point du dessin désigné par la case (facultatif). */
window.IFSI = window.IFSI || { services: [] };
IFSI.schemas = IFSI.schemas || [];
IFSI.dessin = (() => {
  const T = (x, y, s, cls) => `<text x="${x}" y="${y}" text-anchor="middle" class="${cls || 't'}">${s}</text>`;
  const fleche = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), p = (d, k) => `${x2 - 9 * Math.cos(a) + k * 5 * Math.sin(a)},${y2 - 9 * Math.sin(a) - k * 5 * Math.cos(a)}`;
    return `<line x1="${x1}" y1="${y1}" x2="${x2 - 6 * Math.cos(a)}" y2="${y2 - 6 * Math.sin(a)}" stroke="#17323a" stroke-width="2"/><polygon points="${x2},${y2} ${p(0, 1)} ${p(0, -1)}" fill="#17323a"/>`; };
  // Tableau : cols = titres ; lignes = [[cellule, …]] ; une cellule qui commence par "=" est affichée, les autres sont à trouver.
  function tableau(o) {
    const larg = o.larg || o.cols.map(() => 190), haut = o.haut || 42, W = larg.reduce((a, b) => a + b, 0) + 20, H = (o.lignes.length + 1) * haut + 20;
    let fond = `<rect x="10" y="10" width="${W - 20}" height="${haut}" rx="8" fill="#d9eef0"/>`, trous = [], x = 10;
    const xs = larg.map(l => { const c = x + l / 2; x += l; return c; });
    o.cols.forEach((c, i) => { fond += T(xs[i], 10 + haut / 2 + 5, c); });
    o.lignes.forEach((l, r) => { const y = 10 + (r + 1) * haut + haut / 2;
      fond += `<line x1="10" y1="${y - haut / 2}" x2="${W - 10}" y2="${y - haut / 2}" stroke="#c8d6d8"/>`;
      l.forEach((c, i) => { if (String(c).startsWith('=')) fond += T(xs[i], y + 5, c.slice(1), i ? 'p' : 't'); else trous.push(Object.assign({ x: xs[i], y, w: larg[i] - 14, h: haut - 12 }, typeof c === 'string' ? { n: c } : c)); }); });
    return { vb: [W, H], fond, trous };
  }
  // Chaîne d'étapes reliées par des flèches : une étape { n, fixe:true } est affichée, les autres sont à trouver.
  function chaine(o) {
    const w = o.w || 150, pas = w + 34, n = o.etapes.length, parLigne = o.parLigne || n, lignes = Math.ceil(n / parLigne), W = parLigne * pas + 6, H = lignes * 96 + (o.titre ? 30 : 6);
    let fond = o.titre ? T(W / 2, 22, o.titre) : '', trous = [];
    o.etapes.forEach((e, i) => { const col = i % parLigne, lig = Math.floor(i / parLigne), x = 20 + col * pas + w / 2, y = (o.titre ? 30 : 6) + lig * 96 + 40;
      if (col < parLigne - 1 && i < n - 1) fond += fleche(x + w / 2 + 3, y, x + w / 2 + 31, y);
      if (e.sous) fond += T(x, y + 34, e.sous, 'p');
      if (e.fixe) fond += `<rect x="${x - w / 2}" y="${y - 17}" width="${w}" height="34" rx="9" fill="#d9eef0" stroke="#17323a" stroke-width="1.2"/>` + T(x, y + 5, e.n);
      else trous.push({ n: e.n, alt: e.alt, x, y, w, h: 34 }); });
    return { vb: [W, H], fond, trous };
  }
  // Pyramide : niveaux du sommet vers la base.
  function pyramide(o) {
    const W = 640, n = o.niveaux.length, h = 58, H = n * h + 30; let fond = '', trous = [];
    o.niveaux.forEach((v, i) => { const y = 15 + i * h, l1 = 90 + i * (460 / n), l2 = 90 + (i + 1) * (460 / n);
      fond += `<polygon points="${W / 2 - l1 / 2},${y} ${W / 2 + l1 / 2},${y} ${W / 2 + l2 / 2},${y + h} ${W / 2 - l2 / 2},${y + h}" fill="${o.couleurs[i % o.couleurs.length]}" stroke="#17323a" stroke-width="1.2"/>`;
      trous.push({ n: v.n || v, alt: v.alt, x: W / 2, y: y + h / 2, w: Math.max(150, Math.min(l1, 300)), h: 30 }); });
    return { vb: [W, H], fond, trous };
  }
  return { T, fleche, tableau, chaine, pyramide, ajouter: (meta, corps) => IFSI.schemas.push(Object.assign({}, corps, meta)) };
})();
