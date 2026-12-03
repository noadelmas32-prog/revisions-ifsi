/* Complément « Réussis ton IFSI » — Les diurétiques (UE B.1).
   Notes de révision, questions et tableaux écrits pour le jeu après lecture du cours en ligne (version du 10 août 2023).
   Ce n'est PAS un cours de l'IFSI de Noa : le thème est marqué à part. */
(() => {
  const SRC = 'Réussis ton IFSI — Les diurétiques';
  const C = IFSI.cours = IFSI.cours || {}, O = IFSI.ouvertes = IFSI.ouvertes || [], D = IFSI.dessin, ID = 'r-b1-diuretiques';

  IFSI.services.push({
    id: ID, domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales', cours: true, chapitre: 'Système cardiaque', origine: 'Complément hors IFSI : notes écrites à partir du cours « Les diurétiques » de Réussis ton IFSI',
    nom: 'Les diurétiques (Réussis ton IFSI)', lieu: 'Cardiologie', icone: '💧', couleur: '#0096c7',
    sources: [SRC],
    fiche: [
      'Le néphron filtre le sang dans le glomérule, puis les tubules réabsorbent l\'essentiel de l\'eau et des électrolytes ; le reste forme l\'urine.',
      'Un diurétique empêche la réabsorption du sodium : le sodium reste dans l\'urine, l\'eau le suit, la diurèse augmente.',
      'Indications : hypertension, insuffisance cardiaque, œdèmes, insuffisance rénale, OAP.',
      'Diurétiques de l\'anse (furosémide, bumétanide) : anse de Henlé, très puissants, action rapide.',
      'Thiazidiques (hydrochlorothiazide, indapamide) : tubule distal, surtout dans l\'hypertension.',
      'Anse et thiazidiques font perdre du potassium : hypokaliémie, à surveiller et à compenser.',
      'Épargneurs de potassium (spironolactone, amiloride) : tubule collecteur ; risque inverse, l\'hyperkaliémie ; gynécomastie sous spironolactone.',
      'Effets communs : déshydratation, hypovolémie, hypotension orthostatique, hyponatrémie, insuffisance rénale ; hyperglycémie et hyperuricémie (goutte).',
      'Surveillance : poids, diurèse, pression artérielle, kaliémie, natrémie, fonction rénale ; glycémie chez le diabétique.',
      'Prise le matin ou le midi ; prudence chez la personne âgée (chutes) ; interactions : AINS, lithium, digitaliques.'
    ],
    questions: [
      { t: 'qcm', q: 'Quelle est l\'unité fonctionnelle du rein ?', c: ['Le néphron', 'L\'alvéole', 'Le lobule', 'L\'uretère'], r: 0, e: 'Il comprend un glomérule, qui filtre, et des tubules, qui réabsorbent.' },
      { t: 'qcm', q: 'Où le sang est-il filtré ?', c: ['Dans le glomérule', 'Dans l\'anse de Henlé', 'Dans la vessie', 'Dans le tubule collecteur'], r: 0, e: 'Le filtrat passe ensuite dans les tubules.' },
      { t: 'qcm', q: 'Comment un diurétique augmente-t-il le volume d\'urine ?', c: ['Il augmente la filtration du sang', 'Il empêche la réabsorption du sodium : l\'eau suit le sodium dans l\'urine', 'Il fait boire davantage', 'Il contracte la vessie'], r: 1, e: 'Plus de sodium dans l\'urine, donc plus d\'eau éliminée.' },
      { t: 'multi', q: 'Dans quelles situations prescrit-on un diurétique ?', c: ['Hypertension artérielle', 'Insuffisance cardiaque', 'Œdèmes', 'Déshydratation'], r: [0, 1, 2], e: 'La déshydratation en est au contraire un effet indésirable.' },
      { t: 'qcm', q: 'Où agissent les diurétiques de l\'anse ?', c: ['Sur la branche ascendante de l\'anse de Henlé', 'Sur le glomérule', 'Sur le tubule collecteur', 'Sur la vessie'], r: 0, e: 'Ils y bloquent la réabsorption du sodium, du potassium et du chlore.' },
      { t: 'multi', q: 'Lesquels sont des diurétiques de l\'anse ?', c: ['Furosémide (Lasilix)', 'Bumétanide (Burinex)', 'Spironolactone (Aldactone)', 'Hydrochlorothiazide (Esidrex)'], r: [0, 1], e: 'Ce sont les plus puissants.' },
      { t: 'qcm', q: 'Où agissent les diurétiques thiazidiques ?', c: ['Sur le tubule contourné distal', 'Sur l\'anse de Henlé', 'Sur le glomérule', 'Sur l\'uretère'], r: 0, e: 'Ils y bloquent la réabsorption du chlorure de sodium.' },
      { t: 'qcm', q: 'Quelle est l\'indication principale des thiazidiques ?', c: ['L\'hypertension artérielle', 'L\'OAP en urgence', 'L\'hyperkaliémie', 'L\'infection urinaire'], r: 0, e: 'Ils sont souvent associés à un autre antihypertenseur dans le même comprimé.' },
      { t: 'qcm', q: 'Quel trouble du potassium provoquent les diurétiques de l\'anse et les thiazidiques ?', c: ['Une hypokaliémie', 'Une hyperkaliémie', 'Aucun', 'Les deux à la fois'], r: 0, e: 'C\'est l\'effet indésirable à connaître par cœur.' },
      { t: 'qcm', q: 'Comment limite-t-on le risque d\'hypokaliémie sous furosémide ?', c: ['Par un apport de potassium, souvent prescrit en complément', 'En supprimant les fruits', 'En doublant le diurétique', 'En arrêtant de boire'], r: 0, e: 'On favorise aussi les aliments riches en potassium : bananes, fruits secs, chocolat.' },
      { t: 'qcm', q: 'Où agissent les diurétiques épargneurs de potassium ?', c: ['Sur les tubules collecteurs', 'Sur le glomérule', 'Sur l\'anse de Henlé', 'Sur le foie'], r: 0, e: 'Ils bloquent l\'échange du sodium contre le potassium.' },
      { t: 'multi', q: 'Lesquels sont des épargneurs de potassium ?', c: ['Spironolactone', 'Amiloride', 'Furosémide', 'Indapamide'], r: [0, 1], e: 'On les associe souvent à un autre diurétique pour éviter l\'hypokaliémie.' },
      { t: 'qcm', q: 'Quel est le risque principal des épargneurs de potassium ?', c: ['L\'hyperkaliémie', 'L\'hypokaliémie', 'La toux', 'La surdité'], r: 0, e: 'Surtout en cas d\'insuffisance rénale ou d\'association à un IEC.' },
      { t: 'qcm', q: 'Quel effet indésirable est particulier à la spironolactone ?', c: ['Une gynécomastie', 'Une toux sèche', 'Une bradycardie', 'Des œdèmes des chevilles'], r: 0, e: 'C\'est un développement des seins chez l\'homme.' },
      { t: 'multi', q: 'Quels effets indésirables sont communs aux diurétiques de l\'anse et aux thiazidiques ?', c: ['Déshydratation', 'Hypotension orthostatique', 'Hyponatrémie', 'Insuffisance rénale'], r: [0, 1, 2, 3], e: 'Tous découlent de la perte d\'eau et de sel.' },
      { t: 'qcm', q: 'Quel effet métabolique surveilles-tu chez un diabétique sous diurétique ?', c: ['Une hyperglycémie', 'Une hypoglycémie sévère', 'Une hypothyroïdie', 'Une anémie'], r: 0, e: 'La surveillance glycémique est renforcée.' },
      { t: 'qcm', q: 'Pourquoi un diurétique peut-il déclencher une crise de goutte ?', c: ['Il augmente l\'acide urique dans le sang', 'Il diminue le calcium', 'Il augmente le fer', 'Il n\'y a aucun lien'], r: 0, e: 'On parle d\'hyperuricémie.' },
      { t: 'qcm', q: 'Quel effet rare touche l\'oreille sous diurétique de l\'anse ?', c: ['Une ototoxicité', 'Une otite', 'Des vertiges positionnels', 'Aucun'], r: 0, e: 'Surtout à forte dose.' },
      { t: 'qcm', q: 'À quel moment de la journée donne-t-on un diurétique ?', c: ['Le matin ou le midi', 'Au coucher', 'La nuit', 'Peu importe'], r: 0, e: 'Pour éviter les levers nocturnes, et les chutes qui vont avec.' },
      { t: 'multi', q: 'Que surveilles-tu sous diurétique ?', c: ['Le poids', 'La diurèse', 'La kaliémie et la natrémie', 'La fonction rénale'], r: [0, 1, 2, 3], e: 'Et la pression artérielle, à la recherche d\'une hypotension.' },
      { t: 'multi', q: 'Avec quels médicaments les diurétiques interagissent-ils ?', c: ['Les anti-inflammatoires non stéroïdiens', 'Le lithium', 'Les digitaliques', 'Le paracétamol'], r: [0, 1, 2], e: 'Les AINS réduisent leur efficacité et fragilisent le rein ; l\'hypokaliémie augmente la toxicité des digitaliques.' },
      { t: 'qcm', q: 'Pourquoi être particulièrement vigilant chez la personne âgée ?', c: ['Elle se déshydrate vite et les mictions fréquentes exposent aux chutes', 'Le médicament n\'agit pas', 'Elle est toujours allergique', 'Il n\'y a pas de raison'], r: 0, e: 'Hypotension orthostatique et levers répétés se cumulent.' },
      { t: 'qcm', q: 'Sous diurétique de l\'anse, quel signe clinique évoque une hypokaliémie ?', c: ['Des crampes et une grande fatigue musculaire', 'Une toux', 'Une rougeur du visage', 'Une prise de poids'], r: 0, e: 'Le risque le plus grave est le trouble du rythme cardiaque.' },
      { t: 'qcm', q: 'Un patient sous furosémide perd 2 kg en 24 heures, a la bouche sèche et la pression basse. À quoi penses-tu ?', c: ['À une déshydratation', 'À une rétention d\'eau', 'À une infection', 'À une allergie'], r: 0, e: 'Le poids est le meilleur reflet du bilan d\'eau.' }
    ]
  });

  C[ID] = {
    essentiel: ['Un diurétique fait <b>éliminer le sodium</b> ; <b>l\'eau suit</b>.',
      'Trois familles, trois étages du néphron : <b>anse</b> de Henlé, tubule <b>distal</b> (thiazidiques), tubule <b>collecteur</b> (épargneurs de potassium).',
      'Le piège, c\'est le <b>potassium</b> : il <b>baisse</b> avec l\'anse et les thiazidiques, il <b>monte</b> avec les épargneurs.',
      'On surveille <b>poids, diurèse, pression, ionogramme, rein</b>.'],
    sections: [
      { h: 'Le rein en trois lignes', l: ['Le <b>glomérule</b> filtre le sang : eau, sel et déchets passent dans le tubule.', 'Les <b>tubules</b> réabsorbent la plus grande partie de l\'eau et des électrolytes (sodium, potassium, chlore).', 'Ce qui n\'est pas réabsorbé devient l\'<b>urine</b>.'] },
      { h: 'Les trois familles', tab: { h: ['', 'Diurétiques de l\'anse', 'Thiazidiques', 'Épargneurs de potassium'], r: [['Site d\'action', 'Branche ascendante de l\'anse de Henlé', 'Tubule contourné distal', 'Tubules collecteurs'], ['Mécanisme', 'Bloquent la réabsorption du sodium, du potassium et du chlore', 'Bloquent la réabsorption du chlorure de sodium', 'Bloquent l\'échange sodium contre potassium'], ['Médicaments', 'Furosémide (Lasilix), bumétanide (Burinex)', 'Hydrochlorothiazide (Esidrex), indapamide (Fludex)', 'Spironolactone, amiloride, triamtérène'], ['Puissance', 'Très puissants', 'Modérés', 'Faibles, souvent en association'], ['Indications', 'Œdèmes, insuffisance cardiaque, OAP, insuffisance rénale, hypertension', 'Hypertension, œdèmes', 'Insuffisance cardiaque, hypertension, prévention de l\'hypokaliémie, hyperaldostéronisme'], ['Potassium', 'Baisse', 'Baisse', 'Monte']] } },
      { h: 'Les effets indésirables', tab: { h: ['Effet', 'Anse et thiazidiques', 'Épargneurs de potassium'], r: [['Eau et volume', 'Déshydratation, hypovolémie, hypotension orthostatique', 'Plus modérés'], ['Potassium', 'Hypokaliémie', 'Hyperkaliémie'], ['Sodium', 'Hyponatrémie', ''], ['Rein', 'Insuffisance rénale, surtout si déshydratation', 'Risque accru d\'hyperkaliémie si le rein est insuffisant'], ['Métabolisme', 'Hyperglycémie, hyperuricémie (goutte), hausse des lipides', ''], ['Autres', 'Ototoxicité rare (anse)', 'Gynécomastie (spironolactone), nausées, étourdissements']] } },
      { h: 'Surveillance infirmière', l: ['<b>Poids</b> quotidien dans les mêmes conditions ; <b>diurèse</b> ; bilan entrées-sorties.', '<b>Pression artérielle</b>, couché puis debout : hypotension orthostatique.', '<b>Signes de déshydratation</b> : soif, bouche sèche, pli cutané, confusion chez la personne âgée.', '<b>Ionogramme</b> (potassium, sodium) et <b>fonction rénale</b> sur prescription ; glycémie renforcée chez le diabétique.', '<b>Signes d\'hypokaliémie</b> : crampes, fatigue musculaire, troubles du rythme.'] },
      { h: 'Conseils et précautions', l: ['Prise <b>le matin ou le midi</b>, pour ne pas se lever la nuit.', 'Boire selon les consignes médicales ; se lever en deux temps.', 'Sous anse ou thiazidique : apport de potassium souvent prescrit ; aliments riches en potassium (bananes, fruits secs, chocolat).', 'Sous épargneur de potassium : au contraire, pas de supplément de potassium sans avis.', 'Interactions : <b>AINS</b>, <b>lithium</b>, <b>digitaliques</b>, autres médicaments agissant sur le potassium.', 'Personne âgée ou peu mobile : risque de chute ; une sonde urinaire peut être discutée pour quantifier.'] }
    ],
    chiffres: [['3', 'familles de diurétiques'], ['1', 'règle : l\'eau suit le sodium'], ['Matin ou midi', 'moment de la prise']],
    pieges: ['Anse et thiazidiques : <b>hypo</b>kaliémie. Épargneurs : <b>hyper</b>kaliémie. Ne pas donner le même conseil alimentaire aux deux.', 'IEC + épargneur de potassium : le potassium monte <b>deux fois</b>.', 'Une perte de poids rapide sous diurétique, c\'est de l\'<b>eau</b> : attention à la déshydratation.', 'Les AINS <b>diminuent</b> l\'effet des diurétiques et abîment le rein.', 'Le diurétique ne se donne <b>pas le soir</b>.'],
    cas: [{ t: 'M. O., 83 ans, est sous furosémide depuis une semaine. Ce matin : crampes dans les mollets, grande fatigue, kaliémie à 2,9 mmol/L.', r: ['C\'est une hypokaliémie, effet attendu du diurétique de l\'anse.', 'Je préviens le médecin tout de suite : le risque est le trouble du rythme.', 'Je prépare ce qui sera prescrit (apport de potassium), je surveille le pouls et un ECG si demandé.'] },
      { t: 'Mme E., 78 ans, sous spironolactone et ramipril, a une kaliémie à 5,9 mmol/L.', r: ['Les deux médicaments font monter le potassium : c\'est une hyperkaliémie.', 'J\'alerte le médecin sans attendre et je ne donne pas les prises suivantes sans avis.', 'Je vérifie qu\'elle ne prend pas de supplément de potassium ni de sel de régime.'] }],
    retenir: ['Sodium éliminé, eau qui suit.', 'Anse : Henlé, furosémide, puissant.', 'Thiazidique : tubule distal, hypertension.', 'Épargneur : collecteur, spironolactone.', 'Potassium : baisse, baisse, monte.', 'Poids, diurèse, pression, ionogramme, rein.'],
    doutes: ['Ce thème vient du site Réussis ton IFSI ; tes cours de l\'IFSI n\'ont pas encore de chapitre sur les diurétiques.', 'Calcium : le tableau du cours cite l\'hypocalcémie parmi les effets communs aux diurétiques de l\'anse et aux thiazidiques. Pour les thiazidiques, on décrit d\'habitude plutôt une tendance à l\'<b>hyper</b>calcémie. Je n\'ai pas mis de question sur le calcium.', 'Les valeurs de kaliémie des mini-cas (2,9 et 5,9 mmol/L) sont des exemples que j\'ai choisis pour illustrer ; les normes et seuils d\'alerte ne sont pas donnés dans ce cours. À vérifier dans ton cours de biologie.', 'Le « sel de régime » riche en potassium, cité dans le mini-cas, est un piège classique que j\'ai ajouté ; il n\'est pas dans le cours.']
  };

  O.push(
    { id: 'o-rti-diu-1', theme: ID, q: 'Explique comment un diurétique augmente la diurèse.', src: SRC,
      attendu: 'Le rein filtre le sang dans le glomérule, puis les tubules réabsorbent la plus grande partie de l\'eau et des électrolytes. Un diurétique bloque la réabsorption du sodium à un étage du néphron : le sodium reste dans l\'urine, et l\'eau le suit par osmose. Le volume d\'urine augmente, le volume sanguin et la pression artérielle diminuent.',
      cles: ['Filtration dans le glomérule', 'Réabsorption dans les tubules', 'Blocage de la réabsorption du sodium', 'L\'eau suit le sodium', 'Diurèse augmentée', 'Volémie et pression diminuées'] },
    { id: 'o-rti-diu-2', theme: ID, q: 'Compare les trois familles de diurétiques : site d\'action, exemple, effet sur le potassium.', src: SRC,
      attendu: 'Diurétiques de l\'anse : branche ascendante de l\'anse de Henlé ; furosémide ; très puissants ; font baisser le potassium. Thiazidiques : tubule contourné distal ; hydrochlorothiazide ; surtout pour l\'hypertension ; font baisser le potassium. Épargneurs de potassium : tubules collecteurs ; spironolactone ; font monter le potassium.',
      cles: ['Anse : anse de Henlé', 'Anse : furosémide, hypokaliémie', 'Thiazidique : tubule distal', 'Thiazidique : hydrochlorothiazide, hypokaliémie', 'Épargneur : tubule collecteur', 'Épargneur : spironolactone, hyperkaliémie'] },
    { id: 'o-rti-diu-3', theme: ID, cas: 'Mme N., 80 ans, débute du furosémide pour une insuffisance cardiaque.', q: 'Quelle surveillance mets-tu en place et quels conseils lui donnes-tu ?', src: SRC,
      attendu: 'Je surveille le poids chaque jour, la diurèse, la pression artérielle couchée et debout, les signes de déshydratation, et sur prescription le ionogramme (potassium, sodium) et la fonction rénale. Je recherche des signes d\'hypokaliémie : crampes, fatigue. Je lui conseille de prendre le traitement le matin ou le midi, de se lever en deux temps, de boire selon les consignes, de prendre le potassium s\'il est prescrit, de ne pas prendre d\'anti-inflammatoire sans avis. Je sécurise ses déplacements pour prévenir les chutes.',
      cles: ['Poids quotidien, diurèse', 'Pression artérielle, hypotension orthostatique', 'Signes de déshydratation', 'Ionogramme, fonction rénale', 'Signes d\'hypokaliémie', 'Prise le matin ou le midi', 'Prévention des chutes, pas d\'AINS'] },
    { id: 'o-rti-diu-4', theme: ID, q: 'Pourquoi le conseil alimentaire sur le potassium n\'est-il pas le même selon le diurétique ?', src: SRC,
      attendu: 'Les diurétiques de l\'anse et les thiazidiques font éliminer le potassium : le risque est l\'hypokaliémie, on favorise donc les aliments riches en potassium et un apport est souvent prescrit. Les épargneurs de potassium, eux, le retiennent : le risque est l\'hyperkaliémie, surtout en cas d\'insuffisance rénale ou d\'association à un IEC ; on évite alors les suppléments de potassium.',
      cles: ['Anse et thiazidiques : perte de potassium', 'Risque d\'hypokaliémie', 'Aliments riches en potassium, supplément prescrit', 'Épargneurs : rétention de potassium', 'Risque d\'hyperkaliémie', 'Aggravé par insuffisance rénale ou IEC'] }
  );

  const S = (id, titre, corps) => D.ajouter({ id, theme: ID, titre, source: SRC + ' (tableau écrit pour le jeu)' }, corps);
  S('s-rti-diu-sites', 'Où agit chaque famille ?', D.tableau({ cols: ['Site du néphron', 'Famille'], larg: [300, 320], lignes: [
    ['=Anse de Henlé', { n: 'Diurétiques de l\'anse', alt: ['anse', 'diurétique de l\'anse'] }], ['=Tubule contourné distal', { n: 'Thiazidiques', alt: ['thiazidique', 'diurétiques thiazidiques'] }], ['=Tubule collecteur', { n: 'Épargneurs de potassium', alt: ['épargneur de potassium', 'epargneurs de potassium', 'anti-aldostérone'] }]] }));
  S('s-rti-diu-nephron', 'Le trajet du filtrat dans le néphron', D.chaine({ titre: 'Du sang à l\'urine', w: 165, parLigne: 4, etapes: [
    { n: 'Glomérule', alt: ['glomerule'], sous: 'filtration' }, { n: 'Anse de Henlé', alt: ['anse de henle', 'anse'], sous: 'furosémide' }, { n: 'Tubule distal', alt: ['tubule contourné distal'], sous: 'thiazidiques' }, { n: 'Tubule collecteur', alt: ['tube collecteur', 'collecteur'], sous: 'spironolactone' }] }));
  S('s-rti-diu-potassium', 'Potassium : baisse ou monte ?', D.tableau({ cols: ['Médicament', 'Le potassium…'], larg: [320, 220], lignes: [
    ['=Furosémide', 'Baisse'], ['=Hydrochlorothiazide', 'Baisse'], ['=Spironolactone', 'Monte'], ['=IEC (rappel)', 'Monte']] }));
  S('s-rti-diu-medicaments', 'Range chaque médicament dans sa famille', D.tableau({ cols: ['Médicament', 'Famille'], larg: [300, 320], lignes: [
    ['=Lasilix, Burinex', { n: 'Anse', alt: ['diurétique de l\'anse', 'diurétiques de l\'anse'] }], ['=Esidrex, Fludex', { n: 'Thiazidique', alt: ['thiazidiques'] }], ['=Spironolactone, amiloride', { n: 'Épargneur de potassium', alt: ['épargneurs de potassium', 'epargneur de potassium'] }]] }));
  S('s-rti-diu-surveillance', 'Ce que je surveille, et pourquoi', D.tableau({ cols: ['Risque', 'Surveillance'], larg: [340, 300], lignes: [
    ['=Déshydratation', { n: 'Poids', alt: ['poids et diurèse', 'poids quotidien'] }], ['=Hypotension orthostatique', { n: 'Pression artérielle', alt: ['tension', 'PA couché debout'] }], ['=Hypokaliémie ou hyperkaliémie', { n: 'Ionogramme', alt: ['kaliémie', 'potassium'] }], ['=Insuffisance rénale', { n: 'Créatinine', alt: ['fonction rénale', 'urée et créatinine'] }]] }));
})();
