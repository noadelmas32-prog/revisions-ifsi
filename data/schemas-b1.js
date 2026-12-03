/* Schémas à compléter de l'UE B.1, dessinés à partir de ce que les cours décrivent. */
(() => {
  const D = IFSI.dessin, T = D.T;
  // Cœur schématique : trait extérieur = péricarde, bande épaisse = myocarde, trait intérieur = endocarde.
  const coeur = `<ellipse cx="300" cy="230" rx="150" ry="165" fill="#f3b3ad" stroke="#5c1a22" stroke-width="3.5"/>
    <ellipse cx="300" cy="230" rx="138" ry="153" fill="none" stroke="#d9605a" stroke-width="20"/>
    <ellipse cx="300" cy="230" rx="126" ry="141" fill="#fde8e5" stroke="#8c2f39" stroke-width="2.5"/>
    <line x1="300" y1="91" x2="300" y2="369" stroke="#8c2f39" stroke-width="5"/><line x1="177" y1="205" x2="423" y2="205" stroke="#8c2f39" stroke-width="4" stroke-dasharray="14 8"/>`;

  D.ajouter({ id: 's-b1-cellule', theme: 'c-b1-cellule', titre: 'La cellule et ses organites', source: 'Révisions 1 Biologie fondamentale' }, {
    vb: [780, 440],
    fond: `<ellipse cx="390" cy="220" rx="215" ry="160" fill="#fdf3d8" stroke="#c98b2b" stroke-width="5"/>
      <circle cx="330" cy="215" r="62" fill="#d6c7ef" stroke="#6d4fa3" stroke-width="3"/><circle cx="345" cy="225" r="16" fill="#8f6fc9"/>
      <ellipse cx="490" cy="150" rx="46" ry="22" fill="#f6a65a" stroke="#b5651d" stroke-width="2.5" transform="rotate(-20 490 150)"/><path d="M455 160 l12 -14 l10 14 l10 -14 l10 14 l10 -14 l10 14" fill="none" stroke="#b5651d" stroke-width="2" transform="rotate(-20 490 150)"/>
      <path d="M392 262 q40 14 60 50 M402 250 q44 12 66 52 M412 238 q46 12 70 54" fill="none" stroke="#4d908e" stroke-width="5"/><g fill="#17323a"><circle cx="420" cy="283" r="3"/><circle cx="440" cy="296" r="3"/><circle cx="452" cy="270" r="3"/><circle cx="470" cy="290" r="3"/></g>
      <path d="M500 232 q30 -8 60 0 M496 246 q34 -8 68 0 M500 260 q30 -8 60 0" fill="none" stroke="#e76f51" stroke-width="6" stroke-linecap="round"/><circle cx="574" cy="246" r="5" fill="#e76f51"/>
      <circle cx="260" cy="320" r="17" fill="#8fd19e" stroke="#2f8552" stroke-width="2.5"/>
      <g fill="#17323a"><circle cx="300" cy="120" r="4"/><circle cx="318" cy="110" r="4"/><circle cx="290" cy="104" r="4"/></g>`,
    trous: [
      { n: 'Membrane plasmique', alt: ['membrane', 'membrane cellulaire'], x: 90, y: 60, px: 215, py: 128 },
      { n: 'Ribosome', alt: ['ribosomes'], x: 90, y: 130, px: 296, py: 112 },
      { n: 'Noyau', x: 90, y: 215, px: 290, py: 195 },
      { n: 'Nucléole', alt: ['nucleole'], x: 90, y: 290, px: 345, py: 225 },
      { n: 'Lysosome', alt: ['lysosomes'], x: 90, y: 380, px: 260, py: 320 },
      { n: 'Mitochondrie', alt: ['mitochondries'], x: 690, y: 70, px: 500, py: 140 },
      { n: 'Appareil de Golgi', alt: ['golgi'], x: 690, y: 190, px: 548, py: 246 },
      { n: 'Réticulum endoplasmique granuleux', alt: ['reticulum endoplasmique', 'reticulum granuleux', 'REG', 'reticulum'], x: 665, y: 330, w: 216, px: 462, py: 292 },
      { n: 'Cytosol', alt: ['cytoplasme'], x: 690, y: 400, px: 540, py: 320 }
    ]
  });

  D.ajouter({ id: 's-b1-membrane', theme: 'c-b1-cellule', titre: 'La membrane plasmique', source: 'Révisions 1 Biologie fondamentale' }, {
    vb: [760, 380],
    fond: (() => { let s = `<rect x="150" y="0" width="460" height="120" fill="#e8f4fb"/><rect x="150" y="260" width="460" height="120" fill="#fdf3d8"/>`;
      for (let x = 170; x <= 590; x += 30) { if (x > 345 && x < 440) continue; s += `<line x1="${x}" y1="140" x2="${x}" y2="185" stroke="#c98b2b" stroke-width="3"/><circle cx="${x}" cy="130" r="11" fill="#f6c453" stroke="#b5851d" stroke-width="2"/><line x1="${x}" y1="195" x2="${x}" y2="240" stroke="#c98b2b" stroke-width="3"/><circle cx="${x}" cy="250" r="11" fill="#f6c453" stroke="#b5851d" stroke-width="2"/>`; }
      return s + `<rect x="352" y="100" width="80" height="180" rx="34" fill="#b9a2e0" stroke="#6d4fa3" stroke-width="3"/><ellipse cx="245" cy="168" rx="9" ry="16" fill="#e76f51" stroke="#9c3d27" stroke-width="2"/><ellipse cx="515" cy="212" rx="9" ry="16" fill="#e76f51" stroke="#9c3d27" stroke-width="2"/>`; })(),
    trous: [
      { n: 'Milieu extérieur', alt: ['liquide interstitiel', 'milieu extracellulaire', 'exterieur'], x: 75, y: 50, w: 140, px: 190, py: 50 },
      { n: 'Phospholipide', alt: ['phospholipides', 'bicouche de phospholipides'], x: 75, y: 190, w: 140, px: 170, py: 132 },
      { n: 'Cytoplasme', alt: ['cytosol', 'interieur de la cellule', 'milieu interieur'], x: 75, y: 330, w: 140, px: 190, py: 330 },
      { n: 'Protéine membranaire', alt: ['proteine', 'proteine de transport', 'proteines membranaires'], x: 685, y: 90, w: 146, px: 425, py: 150 },
      { n: 'Cholestérol', alt: ['cholesterol'], x: 685, y: 230, w: 146, px: 520, py: 212 }
    ]
  });

  D.ajouter({ id: 's-b1-proteine', theme: 'c-b1-cellule', titre: 'De l\'ADN à la protéine', source: 'Révisions 1 Biologie fondamentale' },
    D.chaine({ parLigne: 4, w: 170, etapes: [
      { n: 'ADN (gène)', fixe: true, sous: 'dans le noyau' }, { n: 'Transcription', sous: 'étape 1' }, { n: 'ARN messager', alt: ['ARNm', 'arn m'], sous: 'quitte le noyau' }, { n: 'Traduction', sous: 'étape 2' },
      { n: 'Ribosome', alt: ['ribosomes'], sous: 'lieu de la traduction' }, { n: 'Protéine', alt: ['chaine polypeptidique'], sous: 'chaîne d\'acides aminés' }, { n: 'Réticulum granuleux', alt: ['REG', 'reticulum endoplasmique granuleux', 'reticulum'], sous: 'repliement, 1re maturation' }, { n: 'Appareil de Golgi', alt: ['golgi'], sous: '2e maturation, emballage' }] }));

  D.ajouter({ id: 's-b1-coeur', theme: 'c-b1-cardio', titre: 'Le cœur : 4 cavités et 3 tuniques', source: 'Le SCA (rappels anatomiques). Schéma de face : le cœur droit est à gauche du dessin.' }, {
    vb: [780, 440],
    fond: `<g transform="translate(90 0)">${coeur}<path d="M335 76 Q345 15 405 20 Q450 26 452 84" fill="none" stroke="#c0392b" stroke-width="18" stroke-linecap="round"/></g>`,
    trous: [
      { n: 'Oreillette droite', x: 85, y: 110, px: 325, py: 150 },
      { n: 'Ventricule droit', x: 85, y: 250, px: 330, py: 280 },
      { n: 'Endocarde', x: 85, y: 380, px: 294, py: 321 },
      { n: 'Aorte', x: 695, y: 30, px: 495, py: 20 },
      { n: 'Oreillette gauche', x: 695, y: 110, px: 455, py: 150 },
      { n: 'Ventricule gauche', x: 695, y: 200, px: 450, py: 280 },
      { n: 'Péricarde', alt: ['pericarde'], x: 695, y: 290, px: 535, py: 273 },
      { n: 'Myocarde', x: 695, y: 395, px: 479, py: 347 }
    ]
  });

  D.ajouter({ id: 's-b1-conduction', theme: 'c-b1-cardio', titre: 'Le circuit électrique du cœur', source: 'Le SCA (système de conduction électrique)' }, {
    vb: [780, 440],
    fond: `<g transform="translate(90 0)">${coeur}<circle cx="225" cy="120" r="13" fill="#f5b700" stroke="#17323a" stroke-width="2"/><circle cx="300" cy="205" r="13" fill="#f5b700" stroke="#17323a" stroke-width="2"/>
      <path d="M233 131 Q265 165 292 196" fill="none" stroke="#f5b700" stroke-width="4" stroke-dasharray="6 5"/><path d="M300 218 L300 345 M300 262 Q250 305 242 338 M300 262 Q350 305 358 338" fill="none" stroke="#f5b700" stroke-width="5"/></g>`,
    trous: [
      { n: 'Nœud sinusal', alt: ['noeud sinusal'], x: 90, y: 70, w: 160, px: 315, py: 120 },
      { n: 'Oreillette droite', x: 90, y: 200, w: 160, px: 335, py: 170 },
      { n: 'Nœud auriculo-ventriculaire', alt: ['noeud auriculo ventriculaire', 'NAV', 'noeud atrio ventriculaire'], x: 678, y: 130, w: 190, px: 390, py: 205 },
      { n: 'Faisceau de His', alt: ['faisceau de hiss', 'his'], x: 690, y: 260, w: 160, px: 390, py: 300 },
      { n: 'Ventricules', alt: ['ventricule'], x: 690, y: 380, w: 160, px: 448, py: 338 }
    ]
  });

  D.ajouter({ id: 's-b1-artere', theme: 'c-b1-cardio', titre: 'La paroi d\'une artère', source: 'Le SCA (la pathologie coronarienne, rappels)' }, {
    vb: [780, 400],
    fond: `<circle cx="250" cy="200" r="170" fill="#f3d9b1" stroke="#a9772c" stroke-width="3"/><circle cx="250" cy="200" r="128" fill="#e9a3a0" stroke="#a23b3b" stroke-width="3"/><circle cx="250" cy="200" r="82" fill="#f7d6e0" stroke="#b5527a" stroke-width="3"/><circle cx="250" cy="200" r="66" fill="#c0392b"/>${T(250, 205, 'sang', 'p')}
      ${T(610, 30, 'De l\'intérieur vers l\'extérieur')}${T(520, 250, 'Son rôle ou sa composition :', 'p')}`,
    trous: [
      { n: 'Intima', x: 610, y: 70, px: 318, py: 172 }, { n: 'Média', alt: ['media'], x: 610, y: 120, px: 350, py: 140 }, { n: 'Adventice', x: 610, y: 170, px: 385, py: 108 },
      { n: 'Endothélium lisse et étanche', alt: ['endothelium', 'endothelium continu', 'etancheite'], x: 610, y: 285, w: 250 },
      { n: 'Fibres musculaires et élastiques', alt: ['fibres musculaires', 'muscle et fibres elastiques'], x: 610, y: 325, w: 250 },
      { n: 'Fibres conjonctives', alt: ['tissu conjonctif'], x: 610, y: 365, w: 250 }
    ]
  });

  D.ajouter({ id: 's-b1-stades', theme: 'c-b1-cardio', titre: 'Les 4 stades de la maladie coronarienne', source: 'Le SCA (les différents stades de l\'insuffisance coronarienne)' },
    D.tableau({ cols: ['Stade', 'Douleur', 'ECG', 'Troponine'], larg: [170, 210, 210, 150], lignes: [
      ['=Angor stable', '=à l\'effort, cède à l\'arrêt', { n: 'Normal hors crise', alt: ['normal', 'normal en dehors de la crise'] }, { n: 'Normale', alt: ['pas d elevation', 'non elevee', 'negative'] }],
      ['=Angor instable', '=au repos comme à l\'effort', { n: 'Normal hors crise', alt: ['normal', 'normal en dehors des crises'] }, { n: 'Normale', alt: ['pas d elevation', 'non elevee', 'negative'] }],
      ['=SCA non ST+', '=au repos comme à l\'effort', { n: 'Sous-décalage de ST', alt: ['sous decalage', 'sous decalage du segment st', 'onde t negative'] }, { n: 'Élevée', alt: ['elevee', 'positive', 'augmentee'] }],
      ['=SCA ST+', '=intense, plus de 30 min', { n: 'Sus-décalage de ST', alt: ['sus decalage', 'sus decalage du segment st'] }, { n: 'Élevée', alt: ['elevee', 'positive', 'augmentee'] }]] }));

  D.ajouter({ id: 's-b1-embolie', theme: 'c-b1-cardio', titre: 'De la thrombose à l\'embolie pulmonaire', source: 'CM Thrombose veineuse et embolie pulmonaire : rôle infirmier' },
    D.chaine({ parLigne: 3, w: 200, titre: 'Le trajet du caillot (thrombus)', etapes: [
      { n: 'Thrombose veineuse profonde', alt: ['thrombose veineuse', 'TVP', 'phlebite'], sous: 'caillot dans une veine' }, { n: 'Migration du thrombus', alt: ['migration', 'migration du caillot'], sous: 'lever non autorisé…' }, { n: 'Oreillette droite', sous: '1re cavité atteinte' },
      { n: 'Ventricule droit', sous: '2e cavité' }, { n: 'Artère pulmonaire', alt: ['arteres pulmonaires'], sous: 'le caillot s\'y bloque' }, { n: 'Embolie pulmonaire', alt: ['EP'], sous: 'urgence vitale' }] }));

  D.ajouter({ id: 's-b1-anticoagulants', theme: 'c-b1-cardio', titre: 'Anticoagulants : surveillance et antidote', source: 'CM Thrombose veineuse et embolie pulmonaire : rôle infirmier' },
    D.tableau({ cols: ['Anticoagulant', 'Surveillance biologique', 'Antidote'], larg: [220, 240, 240], lignes: [
      ['=HBPM', { n: 'NFS et plaquettes', alt: ['nfs plaquettes', 'plaquettes', 'nfs + plaquettes'] }, '=(non précisé dans le cours)'],
      ['=Héparine sodique', { n: 'TCA et plaquettes', alt: ['tca', 'tca + plaquettes', 'tca plaquettes'] }, { n: 'Sulfate de protamine', alt: ['protamine'] }],
      ['=AVK', { n: 'INR' }, { n: 'Vitamine K', alt: ['vit k'] }],
      ['=Anticoagulants oraux directs', { n: 'Aucune en particulier', alt: ['aucune', 'pas de surveillance', 'pas de surveillance particuliere', 'rien'] }, { n: 'Aucun (sauf Pradaxa)', alt: ['aucun', 'pas d antidote', 'aucun sauf pradaxa'] }]] }));

  D.ajouter({ id: 's-b1-conversions', theme: 'c-b1-calculs', titre: 'Conversions et équivalences à connaître', source: 'Introduction aux calculs de dose · Concentration, dilution, O2' },
    D.tableau({ cols: ['Ce que j\'ai', 'Ce que ça vaut'], larg: [330, 250], haut: 40, lignes: [
      ['=1 g', { n: '1 000 mg', alt: ['1000 mg', '1000'] }], ['=1 cg', { n: '10 mg', alt: ['10'] }], ['=1 L', { n: '1 000 mL', alt: ['1000 ml', '1000'] }], ['=1 cL', { n: '10 mL', alt: ['10'] }],
      ['=1 mL (en volume)', { n: '1 cm³', alt: ['1 cm3', '1cm3', 'cm3'] }], ['=1 L (en volume)', { n: '1 dm³', alt: ['1 dm3', '1dm3', 'dm3'] }],
      ['=Solution à 1 %', { n: '1 g pour 100 mL', alt: ['1 g / 100 ml', '1g/100ml', '10 g par litre', '1 g 100 ml'] }],
      ['=1 mL avec un perfuseur standard', { n: '20 gouttes', alt: ['20', 'XX gouttes'] }], ['=1 mL avec une tubulure à sang', { n: '15 gouttes', alt: ['15', 'XV gouttes'] }], ['=1 mL avec un perfuseur pédiatrique', { n: '60 gouttes', alt: ['60', 'LX gouttes'] }]] }));
})();
