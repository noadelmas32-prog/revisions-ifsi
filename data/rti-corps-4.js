/* Réussis ton IFSI — Fonctionnement du corps humain (4) : morts cellulaires, communication intercellulaire, métabolisme. Notes réécrites pour le jeu. */
(() => {
  const L = IFSI.rtiL, CH = 'Fonctionnement du corps humain';

  IFSI.rti({ id: 'r-b1-mort', chapitre: CH, cours: 'Morts cellulaires', nom: 'Les morts cellulaires', icone: '🥀', couleur: '#6d597a', lieu: 'Laboratoire',
    fiche: [
      'La mort cellulaire est normale : elle élimine les cellules usées, inutiles, abîmées ou infectées et maintient l\'équilibre des tissus.',
      'Trop peu de mort cellulaire favorise le cancer ; trop en favorise les maladies neurodégénératives et inflammatoires.',
      'Apoptose : mort programmée, active, ordonnée, sans inflammation (« suicide cellulaire »).',
      'Voie intrinsèque (interne) : déclenchée par des dommages de l\'ADN (protéine p53), le stress oxydatif, une mitochondrie abîmée (libération du cytochrome c), un manque d\'énergie. Réglée par la famille Bcl-2 (Bcl-2 protège, Bax et Bak favorisent).',
      'Voie extrinsèque (externe) : un signal se fixe sur un récepteur de mort de la membrane (Fas-ligand des lymphocytes cytotoxiques, TNF-alpha, TRAIL) et active les caspases, enzymes exécutrices.',
      'Nécrose : mort accidentelle (infection, traumatisme, manque d\'oxygène), désordonnée ; la cellule gonfle et éclate, son contenu provoque une inflammation et abîme les tissus voisins.'
    ],
    questions: [
      { t: 'multi', q: 'À quoi sert la mort cellulaire normale ?', c: ['Éliminer les cellules usées ou abîmées', 'Éliminer les cellules infectées', 'Maintenir l\'équilibre des tissus', 'Augmenter la fièvre'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Que peut favoriser une apoptose insuffisante ?', c: ['Le développement d\'un cancer', 'Une maladie neurodégénérative', 'Une anémie', 'Rien'], r: 0, e: 'Des cellules qui auraient dû mourir continuent de se diviser.' },
      { t: 'qcm', q: 'Qu\'est-ce que l\'apoptose ?', c: ['Une mort cellulaire programmée, ordonnée, sans inflammation', 'Une mort accidentelle avec inflammation', 'Une division cellulaire', 'Une infection'], r: 0, e: 'On la surnomme suicide cellulaire.' },
      { t: 'qcm', q: 'Qu\'est-ce que la nécrose ?', c: ['Une mort accidentelle, désordonnée, avec inflammation', 'Une mort programmée sans inflammation', 'Un renouvellement normal de la peau', 'Une mitose'], r: 0, e: 'La membrane se rompt et le contenu se répand.' },
      { t: 'qcm', q: 'Quelle protéine détecte les dommages de l\'ADN et peut lancer l\'apoptose ?', c: ['p53', 'L\'insuline', 'L\'hémoglobine', 'La lactase'], r: 0, e: 'On l\'appelle parfois gardienne du génome.' },
      { t: 'qcm', q: 'Quel organite joue un rôle central dans la voie intrinsèque ?', c: ['La mitochondrie', 'Le lysosome', 'Le Golgi', 'Le nucléole'], r: 0, e: 'Elle libère le cytochrome c.' },
      { t: 'qcm', q: 'Quel est le rôle de la protéine Bcl-2 ?', c: ['Empêcher l\'apoptose', 'Déclencher l\'apoptose', 'Répliquer l\'ADN', 'Transporter l\'oxygène'], r: 0, e: 'Bax et Bak, au contraire, la favorisent.' },
      { t: 'qcm', q: 'Comment démarre la voie extrinsèque ?', c: ['Un signal externe se fixe sur un récepteur de mort de la membrane', 'Par un dommage de l\'ADN', 'Par un manque de glucose', 'Par la fièvre'], r: 0, e: 'Exemples : Fas-ligand, TNF-alpha, TRAIL.' },
      { t: 'qcm', q: 'Comment s\'appellent les enzymes qui exécutent l\'apoptose ?', c: ['Les caspases', 'Les lipases', 'Les amylases', 'Les kinases'], r: 0, e: '' },
      { t: 'qcm', q: 'Quelles cellules immunitaires utilisent le Fas-ligand pour tuer une cellule infectée ?', c: ['Les lymphocytes cytotoxiques', 'Les globules rouges', 'Les plaquettes', 'Les adipocytes'], r: 0, e: '' },
      { t: 'multi', q: 'Quels stress internes peuvent déclencher l\'apoptose ?', c: ['Dommages de l\'ADN (UV, rayons X)', 'Excès de radicaux libres', 'Manque d\'énergie (ATP)', 'Une bonne alimentation'], r: [0, 1, 2], e: '' },
      { t: 'vf', q: 'L\'apoptose provoque une forte inflammation des tissus voisins.', r: false, e: 'C\'est la nécrose qui provoque une inflammation.' }
    ],
    fiche_complete: {
      essentiel: ['Deux façons de mourir : l\'<b>apoptose</b> (programmée, propre) et la <b>nécrose</b> (accidentelle, inflammatoire).', 'L\'apoptose a une <b>voie interne</b> (mitochondrie) et une <b>voie externe</b> (récepteurs de mort), qui aboutissent aux <b>caspases</b>.'],
      sections: [
        { h: 'Apoptose ou nécrose', tab: { h: ['', 'Apoptose', 'Nécrose'], r: [['Nature', 'Programmée, active', 'Accidentelle, subie'], ['Déroulement', 'Ordonné : la cellule se démonte', 'Désordonné : la cellule gonfle et éclate'], ['Inflammation', 'Non', 'Oui, avec atteinte des tissus voisins'], ['Causes', 'Développement, renouvellement, cellules abîmées ou infectées', 'Infection, traumatisme, manque d\'oxygène, toxiques']] } },
        { h: 'Les deux voies de l\'apoptose', tab: { h: ['', 'Voie intrinsèque', 'Voie extrinsèque'], r: [['Signal', 'Interne : ADN abîmé, radicaux libres, mitochondrie lésée, manque d\'ATP', 'Externe : ligand sur un récepteur de mort'], ['Acteurs', 'p53, cytochrome c, famille Bcl-2 (Bcl-2 protège ; Bax, Bak tuent)', 'Fas-ligand (lymphocytes cytotoxiques), TNF-alpha, TRAIL'], ['Fin commune', 'Activation des caspases', 'Activation des caspases']] } },
        { h: 'Quand l\'équilibre se dérègle', l: ['<b>Pas assez</b> d\'apoptose : les cellules anormales survivent → cancer.', '<b>Trop</b> d\'apoptose : perte de cellules → maladies neurodégénératives, inflammatoires.', 'TRAIL cible plutôt les cellules tumorales : piste de traitement des cancers.'] }
      ],
      pieges: ['Apoptose = <b>sans</b> inflammation.', 'Bcl-2 <b>protège</b> la cellule.', 'Les caspases sont les <b>exécutrices</b>.'],
      retenir: ['Apoptose programmée, nécrose accidentelle.', 'Intrinsèque : mitochondrie, p53, Bcl-2.', 'Extrinsèque : récepteurs de mort.', 'Caspases.'],
      doutes: ['Le niveau de détail moléculaire de ce cours (Bcl-2, Bax, TRAIL…) dépasse probablement ce qui est attendu au partiel de première année ; retiens d\'abord la différence apoptose / nécrose.']
    },
    ouvertes: [
      { q: 'Compare l\'apoptose et la nécrose.', attendu: 'L\'apoptose est une mort cellulaire programmée et active : la cellule se démonte de façon ordonnée, sans inflammation ; elle sert au développement, au renouvellement et à l\'élimination des cellules abîmées ou infectées ; elle passe par une voie interne liée à la mitochondrie ou une voie externe liée à des récepteurs de mort, et aboutit à l\'activation des caspases. La nécrose est une mort accidentelle due à une agression (infection, traumatisme, manque d\'oxygène) : la cellule gonfle, sa membrane se rompt, son contenu se répand et déclenche une inflammation qui abîme les tissus voisins.', cles: ['Apoptose : programmée, active', 'Ordonnée, sans inflammation', 'Voie interne et externe, caspases', 'Nécrose : accidentelle', 'Rupture de la membrane', 'Inflammation, lésion des tissus voisins'] }
    ],
    tableaux: [
      { titre: 'Apoptose ou nécrose ?', cols: ['Caractéristique', 'Mort'], larg: [400, 220], lignes: [L('Programmée, sans inflammation', 'Apoptose'), L('Accidentelle, avec inflammation', 'Nécrose', ['necrose']), L('Activation des caspases', 'Apoptose'), L('La cellule gonfle et éclate', 'Nécrose', ['necrose'])] },
      { titre: 'Voie intrinsèque ou extrinsèque ?', cols: ['Déclencheur', 'Voie'], larg: [400, 220], lignes: [L('ADN abîmé, p53', 'Intrinsèque', ['interne']), L('Fas-ligand sur un récepteur de mort', 'Extrinsèque', ['externe']), L('Libération du cytochrome c', 'Intrinsèque', ['interne']), L('TNF-alpha', 'Extrinsèque', ['externe'])] }
    ]
  });

  IFSI.rti({ id: 'r-b1-communication', chapitre: CH, cours: 'La communication intercellulaire', nom: 'La communication entre cellules', icone: '📡', couleur: '#43aa8b', lieu: 'Laboratoire',
    fiche: [
      'Les cellules communiquent par des messagers chimiques (hormones, cytokines, neurotransmetteurs) ou par contact direct ; c\'est indispensable à l\'homéostasie.',
      'Autocrine : la cellule agit sur elle-même (exemple : l\'interleukine-2 des lymphocytes T).',
      'Paracrine : sur les cellules voisines, à courte distance (cytokines de l\'inflammation, VEGF qui fait pousser des vaisseaux près d\'une plaie).',
      'Endocrine : à distance, par le sang, avec des hormones (insuline du pancréas, adrénaline des surrénales).',
      'Juxtacrine : par contact direct des membranes ; permanent par des jonctions communicantes (gap), comme dans le cœur ; transitoire, comme la reconnaissance immunitaire.',
      'Ligand = messager ; il se fixe sur un récepteur (membranaire ou intracellulaire). Agoniste : active le récepteur (adrénaline). Antagoniste : le bloque (bêtabloquant).'
    ],
    questions: [
      { t: 'qcm', q: 'Comment appelle-t-on une communication où la cellule agit sur elle-même ?', c: ['Autocrine', 'Paracrine', 'Endocrine', 'Juxtacrine'], r: 0, e: 'Exemple : l\'interleukine-2 des lymphocytes T.' },
      { t: 'qcm', q: 'Comment appelle-t-on une communication vers les cellules voisines, à courte distance ?', c: ['Paracrine', 'Endocrine', 'Autocrine', 'Nerveuse'], r: 0, e: 'Exemple : les cytokines lors d\'une inflammation.' },
      { t: 'qcm', q: 'Comment appelle-t-on une communication à distance par le sang ?', c: ['Endocrine', 'Paracrine', 'Autocrine', 'Juxtacrine'], r: 0, e: 'Ce sont les hormones.' },
      { t: 'qcm', q: 'Comment appelle-t-on une communication par contact direct entre deux cellules ?', c: ['Juxtacrine', 'Endocrine', 'Paracrine', 'Autocrine'], r: 0, e: 'Exemple : les jonctions communicantes du cœur.' },
      { t: 'qcm', q: 'L\'insuline agit sur le foie, les muscles et la graisse. Quel mode de communication ?', c: ['Endocrine', 'Paracrine', 'Autocrine', 'Juxtacrine'], r: 0, e: 'Elle part du pancréas et voyage dans le sang.' },
      { t: 'qcm', q: 'À quoi servent les jonctions communicantes (gap) du muscle cardiaque ?', c: ['À propager l\'influx électrique pour une contraction coordonnée', 'À stocker le calcium', 'À produire des hormones', 'À fabriquer l\'ATP'], r: 0, e: 'Les cellules forment un syncytium fonctionnel.' },
      { t: 'qcm', q: 'Que fait le VEGF libéré près d\'une plaie ?', c: ['Il stimule la formation de nouveaux vaisseaux', 'Il fait coaguler le sang', 'Il tue les bactéries', 'Il calme la douleur'], r: 0, e: 'C\'est l\'angiogenèse ; communication paracrine.' },
      { t: 'qcm', q: 'Qu\'est-ce qu\'un ligand ?', c: ['Une molécule messagère qui se fixe sur un récepteur', 'Un organite', 'Un ion', 'Un tissu'], r: 0, e: '' },
      { t: 'qcm', q: 'Qu\'est-ce qu\'un agoniste ?', c: ['Une molécule qui active un récepteur', 'Une molécule qui bloque un récepteur', 'Une enzyme', 'Un anticorps'], r: 0, e: 'Exemple : l\'adrénaline sur le cœur.' },
      { t: 'qcm', q: 'Un bêtabloquant est un :', c: ['Antagoniste', 'Agoniste', 'Ligand naturel', 'Récepteur'], r: 0, e: 'Il bloque les récepteurs de l\'adrénaline.' },
      { t: 'qcm', q: 'Pourquoi la communication cellulaire est-elle vitale ?', c: ['Elle coordonne les organes et maintient l\'homéostasie', 'Elle fabrique l\'ADN', 'Elle remplace la respiration', 'Elle n\'est pas vitale'], r: 0, e: '' }
    ],
    fiche_complete: {
      essentiel: ['Quatre distances de communication : <b>sur soi</b> (autocrine), <b>voisins</b> (paracrine), <b>loin par le sang</b> (endocrine), <b>contact</b> (juxtacrine).', 'Un <b>ligand</b> agit sur un <b>récepteur</b> ; un médicament peut l\'imiter (agoniste) ou le bloquer (antagoniste).'],
      sections: [
        { h: 'Les modes de communication', tab: { h: ['Mode', 'Cible', 'Exemple'], r: [['Autocrine', 'La cellule elle-même', 'Interleukine-2 des lymphocytes T'], ['Paracrine', 'Cellules voisines', 'Cytokines de l\'inflammation, VEGF'], ['Endocrine', 'Cellules lointaines, par le sang', 'Insuline, adrénaline'], ['Juxtacrine', 'Cellule en contact', 'Jonctions gap du cœur, reconnaissance immunitaire']] } },
        { h: 'Messagers et récepteurs', l: ['<b>Messagers chimiques</b> : hormones, cytokines, neurotransmetteurs, facteurs de croissance.', '<b>Récepteurs</b> : sur la membrane ou dans la cellule ; chaque récepteur reconnaît un messager précis.', '<b>Agoniste</b> : active (adrénaline → le cœur accélère). <b>Antagoniste</b> : bloque (bêtabloquant).', 'C\'est la base de l\'action de nombreux médicaments.'] }
      ],
      pieges: ['Endo<b>crine</b> = par le <b>sang</b> ; para<b>crine</b> = à côté.', 'Antagoniste = <b>bloque</b>.'],
      retenir: ['Autocrine, paracrine, endocrine, juxtacrine.', 'Ligand + récepteur.', 'Agoniste active, antagoniste bloque.']
    },
    ouvertes: [
      { q: 'Décris les quatre modes de communication entre cellules avec un exemple.', attendu: 'Autocrine : la cellule libère un messager qui agit sur ses propres récepteurs, comme l\'interleukine-2 des lymphocytes T qui stimule leur prolifération. Paracrine : le messager diffuse à courte distance vers les cellules voisines, comme les cytokines lors d\'une inflammation ou le VEGF près d\'une plaie. Endocrine : une glande libère une hormone dans le sang qui agit à distance, comme l\'insuline ou l\'adrénaline. Juxtacrine : les cellules communiquent par contact direct, comme les jonctions communicantes du muscle cardiaque.', cles: ['Autocrine : sur elle-même', 'Paracrine : voisines', 'Endocrine : par le sang, hormones', 'Juxtacrine : contact direct', 'Un exemple pour chacun'] }
    ],
    tableaux: [
      { titre: 'Quel mode de communication ?', cols: ['Exemple', 'Mode'], larg: [400, 220], lignes: [L('Insuline libérée dans le sang', 'Endocrine'), L('Cytokines vers les cellules voisines', 'Paracrine'), L('La cellule stimule ses propres récepteurs', 'Autocrine'), L('Jonctions gap du cœur', 'Juxtacrine')] },
      { titre: 'Agoniste ou antagoniste ?', cols: ['Molécule', 'Effet sur le récepteur'], larg: [380, 240], lignes: [L('Adrénaline sur le cœur', 'Agoniste'), L('Bêtabloquant', 'Antagoniste')] }
    ]
  });

  IFSI.rti({ id: 'r-b1-metabolisme', chapitre: CH, cours: 'Le métabolisme cellulaire', nom: 'Le métabolisme cellulaire', icone: '🔥', couleur: '#f8961e', lieu: 'Laboratoire',
    fiche: [
      'Respiration cellulaire : glucose + 6 O₂ → 6 CO₂ + 6 H₂O + ATP. Carburant : glucose (aussi acides gras, acides aminés, corps cétoniques) ; comburant : oxygène.',
      'Trois étapes : glycolyse (cytoplasme, sans oxygène), cycle de Krebs (matrice de la mitochondrie), chaîne respiratoire (membrane interne de la mitochondrie).',
      'Glycolyse : 1 glucose → 2 pyruvates + 2 ATP.',
      'Avec oxygène : le pyruvate entre dans la mitochondrie (acétyl-CoA → cycle de Krebs). Sans oxygène : il devient acide lactique (fermentation lactique), peu d\'ATP, fatigue musculaire.',
      'Cycle de Krebs : produit du CO₂ et des transporteurs d\'électrons (NADH, FADH₂) et 2 ATP.',
      'Chaîne respiratoire : les électrons passent de complexe en complexe, un gradient de protons fait tourner l\'ATP synthase ; l\'oxygène reçoit les électrons et forme de l\'eau. Environ 32 ATP.',
      'Bilan selon le cours : environ 36 ATP par glucose en aérobie, contre 2 par la fermentation.',
      'Effort long et modéré : voie aérobie. Effort bref et explosif : fermentation lactique.'
    ],
    questions: [
      { t: 'qcm', q: 'Quel est le bilan global de la respiration cellulaire ?', c: ['Glucose + O₂ → CO₂ + H₂O + ATP', 'CO₂ + H₂O → glucose + O₂', 'Glucose → alcool', 'ATP → glucose'], r: 0, e: 'L\'inverse correspond à la photosynthèse.' },
      { t: 'qcm', q: 'Quel est le comburant de la respiration cellulaire ?', c: ['L\'oxygène', 'Le glucose', 'Le CO₂', 'L\'eau'], r: 0, e: 'Le glucose est le carburant.' },
      { t: 'qcm', q: 'Où se déroule la glycolyse ?', c: ['Dans le cytoplasme', 'Dans la matrice mitochondriale', 'Dans le noyau', 'Dans la membrane interne de la mitochondrie'], r: 0, e: 'Elle ne nécessite pas d\'oxygène.' },
      { t: 'qcm', q: 'Que produit la glycolyse à partir d\'un glucose ?', c: ['2 pyruvates et 2 ATP', '36 ATP', '6 CO₂', 'De l\'acétyl-CoA uniquement'], r: 0, e: '' },
      { t: 'qcm', q: 'Où se déroule le cycle de Krebs ?', c: ['Dans la matrice de la mitochondrie', 'Dans le cytoplasme', 'Dans le noyau', 'Dans le réticulum'], r: 0, e: '' },
      { t: 'qcm', q: 'Où se déroule la chaîne respiratoire ?', c: ['Dans la membrane interne de la mitochondrie', 'Dans le cytoplasme', 'Dans le lysosome', 'Dans la membrane plasmique'], r: 0, e: 'C\'est là que se forme la plus grande partie de l\'ATP.' },
      { t: 'qcm', q: 'Que devient le pyruvate en présence d\'oxygène ?', c: ['Il entre dans la mitochondrie sous forme d\'acétyl-CoA', 'Il devient acide lactique', 'Il devient éthanol', 'Il est éliminé dans les urines'], r: 0, e: '' },
      { t: 'qcm', q: 'Que devient le pyruvate dans un muscle qui manque d\'oxygène ?', c: ['De l\'acide lactique', 'De l\'acétyl-CoA', 'Du glycogène', 'De l\'urée'], r: 0, e: 'C\'est la fermentation lactique.' },
      { t: 'qcm', q: 'Quelle étape produit le plus d\'ATP ?', c: ['La chaîne respiratoire', 'La glycolyse', 'Le cycle de Krebs', 'La fermentation'], r: 0, e: 'Environ 32 ATP selon le cours.' },
      { t: 'qcm', q: 'Quel rôle joue l\'oxygène dans la chaîne respiratoire ?', c: ['Il capte les électrons en fin de chaîne et forme de l\'eau', 'Il produit le glucose', 'Il bloque l\'ATP synthase', 'Aucun'], r: 0, e: 'Sans oxygène, la chaîne s\'arrête.' },
      { t: 'qcm', q: 'Combien d\'ATP produit environ un glucose en respiration complète, selon le cours ?', c: ['36', '2', '4', '100'], r: 0, e: 'Contre 2 par la fermentation.' },
      { t: 'qcm', q: 'Quel type d\'effort utilise surtout la fermentation lactique ?', c: ['Un sprint', 'Un marathon', 'Le sommeil', 'La marche lente'], r: 0, e: 'Rapide mais limité, d\'où la fatigue rapide.' },
      { t: 'multi', q: 'Que produit la respiration cellulaire en plus de l\'ATP ?', c: ['Du CO₂', 'De l\'eau', 'De la chaleur', 'Du glucose'], r: [0, 1, 2], e: 'Le CO₂ est éliminé par les poumons.' }
    ],
    fiche_complete: {
      essentiel: ['La cellule « brûle » le glucose avec l\'oxygène pour fabriquer de l\'<b>ATP</b>.', 'Trois étapes : <b>glycolyse</b> (cytoplasme), <b>Krebs</b> (matrice), <b>chaîne respiratoire</b> (membrane interne).', 'Sans oxygène : <b>fermentation lactique</b>, peu d\'ATP.'],
      sections: [
        { h: 'Les trois étapes', tab: { h: ['Étape', 'Lieu', 'Oxygène', 'Produits'], r: [['Glycolyse', 'Cytoplasme', 'Non', '2 pyruvates, 2 ATP, NADH'], ['Cycle de Krebs', 'Matrice mitochondriale', 'Oui (indirectement)', 'CO₂, NADH, FADH₂, 2 ATP'], ['Chaîne respiratoire', 'Membrane interne de la mitochondrie', 'Oui', '≈ 32 ATP, eau']] }, note: 'Bilan donné par le cours : ≈ 36 ATP par glucose.' },
        { h: 'Avec ou sans oxygène', tab: { h: ['', 'Aérobie', 'Anaérobie'], r: [['Lieu', 'Cytoplasme puis mitochondrie', 'Cytoplasme seulement'], ['Devenir du pyruvate', 'Acétyl-CoA → cycle de Krebs', 'Acide lactique'], ['Rendement', 'Élevé (≈ 36 ATP)', 'Faible (2 ATP)'], ['Effort', 'Long et modéré (marathon)', 'Bref et explosif (sprint)'], ['Conséquence', 'CO₂ et eau éliminés', 'Acide lactique, fatigue rapide']] } }
      ],
      chiffres: [['2', 'ATP de la glycolyse'], ['≈ 32', 'ATP de la chaîne respiratoire'], ['≈ 36', 'ATP par glucose (cours)']],
      pieges: ['Glycolyse = <b>cytoplasme</b> ; Krebs et chaîne = <b>mitochondrie</b>.', 'L\'oxygène intervient à la <b>fin</b> de la chaîne respiratoire.', 'Fermentation = <b>2</b> ATP seulement.'],
      retenir: ['Glucose + O₂ → CO₂ + H₂O + ATP.', 'Glycolyse, Krebs, chaîne respiratoire.', 'Sans O₂ : acide lactique.'],
      doutes: ['Bilan en ATP : ce cours donne 36 ATP par glucose. Selon les manuels, on trouve 30, 32, 36 ou 38. Retiens le chiffre de tes formateurs.', 'Le détail enzymatique (hexokinase, phosphofructokinase…) dépasse sans doute ce qui est demandé en soins infirmiers.']
    },
    ouvertes: [
      { q: 'Décris les étapes de la respiration cellulaire et leur localisation.', attendu: 'La glycolyse se déroule dans le cytoplasme, sans oxygène : un glucose donne deux pyruvates et deux ATP. En présence d\'oxygène, le pyruvate entre dans la mitochondrie et devient acétyl-CoA, qui alimente le cycle de Krebs dans la matrice : il libère du CO₂ et produit des transporteurs d\'électrons (NADH, FADH₂) et un peu d\'ATP. Dans la membrane interne, la chaîne respiratoire utilise ces électrons pour créer un gradient de protons qui fait fonctionner l\'ATP synthase ; l\'oxygène capte les électrons et forme de l\'eau. La plus grande partie de l\'ATP est produite à cette étape.', cles: ['Glycolyse : cytoplasme, sans O₂', '2 pyruvates, 2 ATP', 'Cycle de Krebs : matrice, CO₂, NADH', 'Chaîne respiratoire : membrane interne', 'ATP synthase', 'O₂ → eau'] },
      { q: 'Qu\'arrive-t-il dans un muscle qui manque d\'oxygène ?', attendu: 'Sans oxygène, le pyruvate issu de la glycolyse ne peut pas entrer dans le cycle de Krebs : il est transformé en acide lactique, ce qui permet à la glycolyse de continuer. Cette fermentation lactique ne produit que deux ATP par glucose, beaucoup moins que la respiration aérobie. Elle permet des efforts brefs et intenses comme un sprint, mais l\'accumulation d\'acide lactique s\'accompagne d\'une fatigue rapide.', cles: ['Pyruvate → acide lactique', 'Fermentation lactique', '2 ATP seulement', 'Effort bref et intense', 'Fatigue rapide'] }
    ],
    tableaux: [
      { titre: 'Les étapes de la respiration cellulaire', chaine: [{ n: 'Glucose', fixe: true }, { n: 'Glycolyse', sous: 'cytoplasme' }, { n: 'Cycle de Krebs', alt: ['Krebs'], sous: 'matrice' }, { n: 'Chaîne respiratoire', alt: ['chaine respiratoire', 'phosphorylation oxydative'], sous: 'membrane interne' }] },
      { titre: 'Où se passe chaque étape ?', cols: ['Étape', 'Lieu'], larg: [300, 340], lignes: [L('Glycolyse', 'Cytoplasme'), L('Cycle de Krebs', 'Matrice mitochondriale', ['matrice', 'mitochondrie']), L('Chaîne respiratoire', 'Membrane interne', ['membrane interne de la mitochondrie'])] }
    ]
  });
})();
