/* Réussis ton IFSI — Fonctionnement du corps humain (2) : protéines, lipides, glucides. Notes réécrites pour le jeu. */
(() => {
  const L = IFSI.rtiL, CH = 'Fonctionnement du corps humain';

  IFSI.rti({ id: 'r-b1-proteines', chapitre: CH, cours: 'Les protéines', nom: 'Les protéines', icone: '🥚', couleur: '#e76f51', lieu: 'Laboratoire',
    fiche: [
      'Protéine : grande molécule faite d\'acides aminés reliés par des liaisons peptidiques.',
      'Acide aminé : un groupe amine (–NH₂, basique), un groupe carboxyle (–COOH, acide) et une chaîne latérale R propre à chacun.',
      '20 acides aminés, dont 9 essentiels (apportés par l\'alimentation) : histidine, leucine, isoleucine, valine, lysine, méthionine, thréonine, phénylalanine, tryptophane.',
      'Synthèse : transcription (ADN → ARN messager, dans le noyau) puis traduction (ribosomes + ARN de transfert → chaîne polypeptidique).',
      'Structure primaire : ordre des acides aminés. Secondaire : hélice alpha ou feuillet bêta (liaisons hydrogène). Tertiaire : repliement en 3D. Quaternaire : plusieurs chaînes assemblées (hémoglobine : 2 alpha + 2 bêta).',
      'Rôles : structure (collagène, actine, myosine), hormones (insuline), enzymes (amylase, lipase), transport (hémoglobine, albumine), défense (anticorps), signalisation (récepteurs).'
    ],
    questions: [
      { t: 'qcm', q: 'De quoi sont faites les protéines ?', c: ['D\'acides aminés', 'D\'acides gras', 'De glucose', 'De nucléotides'], r: 0, e: 'Reliés par des liaisons peptidiques.' },
      { t: 'qcm', q: 'Quelle liaison unit deux acides aminés ?', c: ['La liaison peptidique', 'La liaison osidique', 'La liaison ionique', 'La liaison ester'], r: 0, e: 'La liaison osidique unit deux sucres.' },
      { t: 'multi', q: 'Quels groupes trouve-t-on dans tout acide aminé ?', c: ['Un groupe amine', 'Un groupe carboxyle', 'Une chaîne latérale R', 'Un phosphate'], r: [0, 1, 2], e: 'La chaîne R fait la différence entre les acides aminés.' },
      { t: 'qcm', q: 'Combien d\'acides aminés différents forment nos protéines ?', c: ['20', '9', '4', '64'], r: 0, e: 'Dont 9 essentiels.' },
      { t: 'qcm', q: 'Que signifie « acide aminé essentiel » ?', c: ['L\'organisme ne sait pas le fabriquer : il doit venir de l\'alimentation', 'Il est le plus abondant', 'Il est toxique', 'Il ne sert à rien'], r: 0, e: 'Viande, poisson, œufs, produits laitiers, légumineuses.' },
      { t: 'multi', q: 'Lesquels sont des acides aminés essentiels ?', c: ['Lysine', 'Tryptophane', 'Leucine', 'Glucose'], r: [0, 1, 2], e: 'Le glucose est un sucre.' },
      { t: 'qcm', q: 'Quelle est la première étape de la synthèse d\'une protéine ?', c: ['La transcription de l\'ADN en ARN messager', 'La traduction', 'Le repliement', 'La glycosylation'], r: 0, e: 'Elle a lieu dans le noyau.' },
      { t: 'qcm', q: 'Où a lieu la traduction ?', c: ['Sur les ribosomes', 'Dans le noyau', 'Dans les lysosomes', 'Dans le sang'], r: 0, e: 'Les ARN de transfert y apportent les acides aminés.' },
      { t: 'qcm', q: 'Qu\'est-ce que la structure primaire d\'une protéine ?', c: ['L\'ordre des acides aminés', 'Le repliement en 3D', 'L\'assemblage de plusieurs chaînes', 'L\'hélice alpha'], r: 0, e: 'Elle est dictée par le code génétique.' },
      { t: 'multi', q: 'Quelles formes prend la structure secondaire ?', c: ['L\'hélice alpha', 'Le feuillet bêta', 'La double hélice', 'Le tétramère'], r: [0, 1], e: 'Stabilisées par des liaisons hydrogène.' },
      { t: 'qcm', q: 'Qu\'est-ce que la structure quaternaire ?', c: ['L\'assemblage de plusieurs chaînes en une protéine', 'L\'ordre des acides aminés', 'Une spirale', 'Une liaison peptidique'], r: 0, e: 'Toutes les protéines n\'en ont pas.' },
      { t: 'qcm', q: 'De combien de chaînes est faite l\'hémoglobine ?', c: ['4 : deux alpha et deux bêta', '1', '2', '20'], r: 0, e: 'C\'est un tétramère ; chaque chaîne porte un groupe hème.' },
      { t: 'qcm', q: 'Quelle protéine transporte l\'oxygène ?', c: ['L\'hémoglobine', 'L\'insuline', 'Le collagène', 'L\'amylase'], r: 0, e: 'L\'albumine transporte aussi de nombreuses molécules dans le sang.' },
      { t: 'qcm', q: 'Quelle est la fonction d\'une enzyme ?', c: ['Accélérer une réaction chimique', 'Transporter l\'oxygène', 'Donner sa forme à la peau', 'Neutraliser un virus'], r: 0, e: 'Exemple : l\'amylase digère l\'amidon.' },
      { t: 'qcm', q: 'Les anticorps sont :', c: ['Des protéines de défense', 'Des sucres', 'Des lipides', 'Des vitamines'], r: 0, e: 'On les appelle aussi immunoglobulines.' },
      { t: 'qcm', q: 'Quelle protéine donne sa résistance à la peau ?', c: ['Le collagène', 'L\'insuline', 'L\'albumine', 'La lipase'], r: 0, e: 'Actine et myosine, elles, font contracter le muscle.' },
      { t: 'qcm', q: 'L\'insuline est :', c: ['Une hormone protéique', 'Un lipide', 'Un sucre', 'Un ion'], r: 0, e: 'Elle fait baisser la glycémie.' }
    ],
    fiche_complete: {
      essentiel: ['Une protéine est une chaîne d\'<b>acides aminés</b>, repliée dans l\'espace.', 'Sa <b>forme</b> fait sa <b>fonction</b>.', 'Les protéines construisent, transportent, défendent, régulent et accélèrent les réactions.'],
      sections: [
        { h: 'Les acides aminés', l: ['Trois parties : groupe <b>amine</b> (–NH₂), groupe <b>carboxyle</b> (–COOH), chaîne <b>R</b> variable.', '<b>20</b> acides aminés : 11 non essentiels (fabriqués par le corps), <b>9 essentiels</b> (alimentation).', 'Les 9 essentiels : histidine (semi-essentielle chez l\'adulte), leucine, isoleucine, valine, lysine, méthionine, thréonine, phénylalanine, tryptophane.'] },
        { h: 'De l\'ADN à la protéine', l: ['<b>Transcription</b> dans le noyau : ADN → ARN messager.', '<b>Traduction</b> sur les ribosomes : les ARN de transfert apportent les acides aminés → chaîne polypeptidique.', '<b>Repliement</b>, parfois aidé par des protéines chaperonnes ; modifications et tri dans l\'appareil de Golgi.'] },
        { h: 'Les quatre niveaux de structure', tab: { h: ['Niveau', 'Ce que c\'est', 'Exemple de l\'hémoglobine'], r: [['Primaire', 'Ordre des acides aminés (liaisons peptidiques)', 'Séquence précise'], ['Secondaire', 'Hélice alpha ou feuillet bêta (liaisons hydrogène)', 'Hélices alpha'], ['Tertiaire', 'Repliement complet en 3D (ponts disulfures, liaisons hydrogène…)', 'Cavité qui accueille l\'hème'], ['Quaternaire', 'Plusieurs chaînes assemblées', '2 chaînes alpha + 2 bêta']] } },
        { h: 'Les rôles', tab: { h: ['Fonction', 'Exemples'], r: [['Structure', 'Collagène (peau), actine et myosine (muscle)'], ['Hormones', 'Insuline, hormone de croissance'], ['Enzymes', 'Amylase (amidon), lipase (lipides)'], ['Transport', 'Hémoglobine (oxygène), albumine'], ['Défense', 'Anticorps'], ['Signalisation', 'Récepteurs membranaires, kinases']] } }
      ],
      chiffres: [['20', 'acides aminés'], ['9', 'essentiels'], ['4', 'niveaux de structure'], ['4', 'chaînes de l\'hémoglobine']],
      pieges: ['Liaison <b>peptidique</b> (protéines) ≠ <b>osidique</b> (sucres).', 'Transcription (noyau) <b>avant</b> traduction (ribosome).', 'Toutes les protéines n\'ont pas de structure quaternaire.'],
      retenir: ['Acide aminé = amine + carboxyle + R.', '20 acides aminés, 9 essentiels.', 'Primaire, secondaire, tertiaire, quaternaire.', 'Structure, hormone, enzyme, transport, défense, signal.']
    },
    ouvertes: [
      { q: 'Explique les quatre niveaux de structure d\'une protéine avec l\'exemple de l\'hémoglobine.', attendu: 'La structure primaire est l\'enchaînement des acides aminés reliés par des liaisons peptidiques, propre à chaque protéine. La structure secondaire correspond à des repliements locaux en hélice alpha ou en feuillet bêta, stabilisés par des liaisons hydrogène ; l\'hémoglobine forme des hélices alpha. La structure tertiaire est le repliement complet en trois dimensions ; dans l\'hémoglobine il crée la cavité qui accueille l\'hème. La structure quaternaire est l\'assemblage de plusieurs chaînes : l\'hémoglobine en compte quatre, deux alpha et deux bêta.', cles: ['Primaire : séquence d\'acides aminés', 'Secondaire : hélice alpha, feuillet bêta', 'Liaisons hydrogène', 'Tertiaire : repliement 3D, cavité de l\'hème', 'Quaternaire : plusieurs chaînes', 'Hémoglobine : 2 alpha + 2 bêta'] },
      { q: 'Cite les grandes fonctions des protéines avec un exemple pour chacune.', attendu: 'Structure : collagène de la peau, actine et myosine du muscle. Hormones : insuline. Enzymes : amylase, lipase. Transport : hémoglobine pour l\'oxygène, albumine. Défense immunitaire : anticorps. Signalisation : récepteurs membranaires comme le récepteur à l\'insuline.', cles: ['Structure : collagène', 'Hormone : insuline', 'Enzyme : amylase', 'Transport : hémoglobine', 'Défense : anticorps', 'Signalisation : récepteurs'] }
    ],
    tableaux: [
      { titre: 'Les niveaux de structure', cols: ['Description', 'Niveau'], larg: [420, 200], lignes: [L('Ordre des acides aminés', 'Primaire'), L('Hélice alpha, feuillet bêta', 'Secondaire'), L('Repliement complet en 3D', 'Tertiaire'), L('Plusieurs chaînes assemblées', 'Quaternaire')] },
      { titre: 'À quoi sert cette protéine ?', cols: ['Protéine', 'Fonction'], larg: [280, 300], lignes: [L('Hémoglobine', 'Transport', ['transporter l\'oxygène']), L('Insuline', 'Hormone', ['hormonale']), L('Amylase', 'Enzyme', ['enzymatique']), L('Anticorps', 'Défense', ['immunitaire', 'défense immunitaire']), L('Collagène', 'Structure', ['structurale'])] },
      { titre: 'De l\'ADN à la protéine', chaine: [{ n: 'ADN', fixe: true }, { n: 'Transcription', sous: 'noyau' }, { n: 'ARN messager', alt: ['ARNm'] }, { n: 'Traduction', sous: 'ribosomes' }] }
    ]
  });

  IFSI.rti({ id: 'r-b1-lipides', chapitre: CH, cours: 'Les lipides', nom: 'Les lipides', icone: '🧈', couleur: '#f4a261', lieu: 'Laboratoire',
    fiche: [
      'Lipides : molécules insolubles dans l\'eau ; réserve d\'énergie, membranes, hormones stéroïdes, vitamines liposolubles.',
      'Lipides simples (C, H, O) : triglycérides = 1 glycérol + 3 acides gras, stockés dans le tissu adipeux. Leur dégradation s\'appelle la lipolyse.',
      'Acides gras saturés (sans double liaison, solides, origine animale) ; insaturés (doubles liaisons, huiles, poissons gras) ; essentiels : oméga-6 (linoléique) et oméga-3 (alpha-linolénique).',
      'Lipides complexes (avec phosphate, soufre ou sucre) : phospholipides (bicouche des membranes), glycolipides (abondants dans le système nerveux).',
      'Lipoprotéines : transportent les lipides dans le sang. HDL : ramène le cholestérol au foie. LDL : l\'apporte aux cellules, en excès il forme les plaques. VLDL : transporte les triglycérides vers le tissu adipeux.'
    ],
    questions: [
      { t: 'qcm', q: 'Quelle propriété ont les lipides ?', c: ['Ils sont insolubles dans l\'eau (hydrophobes)', 'Ils se dissolvent très bien dans l\'eau', 'Ils sont faits d\'acides aminés', 'Ils sont des ions'], r: 0, e: 'D\'où la nécessité de transporteurs dans le sang.' },
      { t: 'qcm', q: 'De quoi est fait un triglycéride ?', c: ['Un glycérol et trois acides gras', 'Trois glucoses', 'Un acide aminé et deux sucres', 'Un phosphate et une protéine'], r: 0, e: 'C\'est la forme de réserve des graisses.' },
      { t: 'qcm', q: 'Où sont stockés les triglycérides ?', c: ['Dans le tissu adipeux', 'Dans les os', 'Dans les neurones', 'Dans les globules rouges'], r: 0, e: 'Sous forme de gouttelettes.' },
      { t: 'qcm', q: 'Comment s\'appelle la dégradation des triglycérides en acides gras et glycérol ?', c: ['La lipolyse', 'La glycolyse', 'La protéolyse', 'L\'hydrolyse du lactose'], r: 0, e: 'Elle est activée pendant le jeûne et l\'effort, par les lipases.' },
      { t: 'multi', q: 'Quels rôles jouent les graisses sous la peau ?', c: ['Réserve d\'énergie', 'Isolation contre le froid', 'Protection contre les chocs', 'Transport de l\'oxygène'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Quelle est la particularité des acides gras saturés ?', c: ['Ils n\'ont pas de double liaison et sont solides à température ambiante', 'Ils ont plusieurs doubles liaisons', 'Ils sont liquides', 'Ils sont essentiels'], r: 0, e: 'Beurre, viandes grasses ; en excès, risque cardiovasculaire.' },
      { t: 'qcm', q: 'Où trouve-t-on surtout les acides gras insaturés ?', c: ['Huiles végétales, poissons gras, fruits à coque', 'Beurre', 'Sucre', 'Viandes grasses'], r: 0, e: 'Leurs doubles liaisons les rendent plus souples.' },
      { t: 'multi', q: 'Quels acides gras sont essentiels ?', c: ['L\'acide linoléique (oméga-6)', 'L\'acide alpha-linolénique (oméga-3)', 'L\'acide palmitique', 'L\'acide stéarique'], r: [0, 1], e: 'Le corps ne sait pas les fabriquer.' },
      { t: 'qcm', q: 'Quel lipide forme la bicouche des membranes cellulaires ?', c: ['Les phospholipides', 'Les triglycérides', 'Les VLDL', 'Le glycérol seul'], r: 0, e: 'Elle est à la fois stable et souple.' },
      { t: 'qcm', q: 'Où les glycolipides sont-ils particulièrement abondants ?', c: ['Dans le système nerveux', 'Dans les os', 'Dans le sang', 'Dans les ongles'], r: 0, e: 'Ils participent à la communication entre cellules.' },
      { t: 'qcm', q: 'Pourquoi les lipides circulent-ils sous forme de lipoprotéines ?', c: ['Parce qu\'ils ne sont pas solubles dans l\'eau', 'Pour être plus sucrés', 'Pour traverser les os', 'Ils circulent librement'], r: 0, e: 'Le plasma est surtout de l\'eau.' },
      { t: 'qcm', q: 'Quel est le rôle des HDL ?', c: ['Ramener l\'excès de cholestérol vers le foie', 'Apporter le cholestérol aux cellules', 'Stocker les triglycérides', 'Transporter l\'oxygène'], r: 0, e: 'D\'où leur surnom de « bon cholestérol ».' },
      { t: 'qcm', q: 'Quel est le risque d\'un excès de LDL ?', c: ['Le dépôt de cholestérol dans les artères : plaques d\'athérome', 'Une anémie', 'Une hypoglycémie', 'Aucun'], r: 0, e: 'C\'est le mécanisme de l\'athérosclérose.' },
      { t: 'qcm', q: 'Que transportent principalement les VLDL ?', c: ['Les triglycérides vers le tissu adipeux', 'Le cholestérol vers le foie', 'L\'oxygène', 'Le glucose'], r: 0, e: 'En se dégradant, elles donnent des IDL puis des LDL.' }
    ],
    fiche_complete: {
      essentiel: ['Les lipides sont <b>hydrophobes</b> : réserve d\'énergie, membranes, hormones.', 'Réserve = <b>triglycérides</b> ; membranes = <b>phospholipides</b> ; transport = <b>lipoprotéines</b>.'],
      sections: [
        { h: 'Lipides simples', l: ['Faits de carbone, hydrogène, oxygène.', '<b>Triglycéride</b> = glycérol + 3 acides gras ; stocké dans le tissu adipeux ; libéré par la <b>lipolyse</b> (lipases) pendant le jeûne ou l\'effort.', 'La graisse sous la peau isole du froid et amortit les chocs.'] },
        { h: 'Les acides gras', tab: { h: ['Type', 'Structure', 'Où', 'Exemples'], r: [['Saturés', 'Pas de double liaison ; solides', 'Beurre, viandes grasses', 'Palmitique, stéarique'], ['Insaturés', 'Une ou plusieurs doubles liaisons ; souples', 'Huiles, poissons gras, noix', 'Oléique (oméga-9), EPA (oméga-3)'], ['Essentiels', 'Non fabriqués par le corps', 'Alimentation', 'Linoléique (oméga-6), alpha-linolénique (oméga-3)']] } },
        { h: 'Lipides complexes', l: ['Contiennent aussi phosphate, soufre ou sucres.', '<b>Phospholipides</b> : bicouche des membranes, fluidité et passage contrôlé.', '<b>Glycolipides</b> : membranes, surtout du système nerveux ; communication cellulaire.'] },
        { h: 'Les lipoprotéines', tab: { h: ['Lipoprotéine', 'Rôle'], r: [['HDL', 'Récupère l\'excès de cholestérol et le ramène au foie (« bon »)'], ['LDL', 'Apporte le cholestérol aux cellules ; en excès, plaques d\'athérome (« mauvais »)'], ['VLDL', 'Transporte les triglycérides vers le tissu adipeux'], ['IDL', 'Intermédiaire entre VLDL et LDL']] } }
      ],
      pieges: ['HDL = vers le <b>foie</b> ; LDL = vers les <b>cellules</b>.', 'Saturé = <b>sans</b> double liaison.', 'Lipolyse = dégradation des graisses ; glycolyse = du glucose.'],
      retenir: ['Triglycéride = glycérol + 3 acides gras.', 'Phospholipides = membranes.', 'Oméga-3 et oméga-6 essentiels.', 'HDL bon, LDL mauvais, VLDL triglycérides.'],
      doutes: ['Ce cours appelle « MDL » les lipoprotéines de densité intermédiaire ; le sigle habituel est <b>IDL</b>.']
    },
    ouvertes: [
      { q: 'Décris le rôle des différentes lipoprotéines.', attendu: 'Les lipides n\'étant pas solubles dans l\'eau, ils circulent dans le sang liés à des protéines : les lipoprotéines. Les HDL récupèrent l\'excès de cholestérol dans les tissus et le ramènent au foie, où il est éliminé : elles protègent les artères. Les LDL apportent le cholestérol aux cellules ; en excès, il se dépose dans les artères et forme des plaques d\'athérome. Les VLDL transportent les triglycérides vers le tissu adipeux ; en se dégradant, elles donnent des IDL puis des LDL.', cles: ['Lipides insolubles : transport par lipoprotéines', 'HDL : cholestérol ramené au foie', 'LDL : cholestérol vers les cellules', 'LDL en excès : athérome', 'VLDL : triglycérides vers le tissu adipeux'] }
    ],
    tableaux: [
      { titre: 'Quelle lipoprotéine ?', cols: ['Rôle', 'Lipoprotéine'], larg: [420, 200], lignes: [L('Ramène le cholestérol au foie', 'HDL'), L('Apporte le cholestérol aux cellules', 'LDL'), L('Transporte les triglycérides', 'VLDL')] },
      { titre: 'Quel lipide ?', cols: ['Description', 'Lipide'], larg: [400, 220], lignes: [L('Glycérol + 3 acides gras, réserve', 'Triglycéride', ['triglycérides']), L('Bicouche des membranes', 'Phospholipide', ['phospholipides']), L('Abondant dans le système nerveux', 'Glycolipide', ['glycolipides'])] }
    ]
  });

  IFSI.rti({ id: 'r-b1-glucides', chapitre: CH, cours: 'Les glucides', nom: 'Les glucides', icone: '🍞', couleur: '#e9c46a', lieu: 'Laboratoire',
    fiche: [
      'Glucides : sources d\'énergie rapide ; faits de C, H, O ; le glucose est le carburant direct des cellules.',
      'Monosaccharides (sucres simples, absorbés sans digestion) : pentoses (ribose, désoxyribose de l\'ARN et l\'ADN) et hexoses (glucose, fructose, galactose, de même formule C₆H₁₂O₆).',
      'Disaccharides (deux sucres unis par une liaison osidique) : saccharose = glucose + fructose ; lactose = glucose + galactose (digéré par la lactase) ; maltose = glucose + glucose.',
      'Polysaccharides : amidon (réserve des plantes), glycogène (réserve animale, foie et muscles, jusqu\'à environ 600 g), cellulose (fibre non digestible).',
      'Glycogénogenèse : glucose → glycogène. Glycogénolyse : glycogène → glucose. Néoglucogenèse : fabrication de glucose à partir de lactate, acides aminés, glycérol.',
      'Glycoconjugués : glycoprotéines, glycolipides, antigènes des groupes sanguins ABO.'
    ],
    questions: [
      { t: 'qcm', q: 'Quel est le principal carburant des cellules ?', c: ['Le glucose', 'Le fructose', 'La cellulose', 'Le glycérol'], r: 0, e: 'Il est directement utilisable.' },
      { t: 'qcm', q: 'Qu\'est-ce qu\'un monosaccharide ?', c: ['Un sucre simple, absorbé sans être digéré', 'Une chaîne de 1 000 sucres', 'Un acide aminé', 'Une graisse'], r: 0, e: 'C\'est l\'unité de base des glucides.' },
      { t: 'multi', q: 'Lesquels sont des hexoses ?', c: ['Glucose', 'Fructose', 'Galactose', 'Ribose'], r: [0, 1, 2], e: 'Le ribose est un pentose (5 carbones).' },
      { t: 'qcm', q: 'Quels sucres entrent dans l\'ADN et l\'ARN ?', c: ['Désoxyribose et ribose', 'Glucose et fructose', 'Lactose et maltose', 'Amidon et glycogène'], r: 0, e: 'Ce sont des pentoses.' },
      { t: 'qcm', q: 'De quoi est fait le saccharose (sucre de table) ?', c: ['Glucose + fructose', 'Glucose + galactose', 'Glucose + glucose', 'Fructose + galactose'], r: 0, e: 'Canne à sucre, betterave, fruits.' },
      { t: 'qcm', q: 'De quoi est fait le lactose ?', c: ['Glucose + galactose', 'Glucose + fructose', 'Glucose + glucose', 'Galactose + fructose'], r: 0, e: 'C\'est le sucre du lait.' },
      { t: 'qcm', q: 'Quelle enzyme digère le lactose ?', c: ['La lactase', 'L\'amylase', 'La lipase', 'La pepsine'], r: 0, e: 'Son déficit provoque l\'intolérance au lactose.' },
      { t: 'qcm', q: 'Quelle liaison unit deux sucres ?', c: ['La liaison osidique', 'La liaison peptidique', 'La liaison ionique', 'Le pont disulfure'], r: 0, e: 'Elle se forme par condensation et se casse par hydrolyse.' },
      { t: 'qcm', q: 'Quelle est la forme de réserve du glucose chez l\'être humain ?', c: ['Le glycogène', 'L\'amidon', 'La cellulose', 'Le saccharose'], r: 0, e: 'L\'amidon est la réserve des plantes.' },
      { t: 'qcm', q: 'Où le glycogène est-il stocké ?', c: ['Dans le foie et les muscles', 'Dans les os', 'Dans le cerveau seulement', 'Dans la peau'], r: 0, e: 'Jusqu\'à environ 600 g selon le cours.' },
      { t: 'qcm', q: 'Pourquoi la cellulose n\'est-elle pas digérée par l\'être humain ?', c: ['Ses liaisons entre glucoses sont différentes', 'Elle n\'est pas faite de glucose', 'Elle est toxique', 'Elle est digérée'], r: 0, e: 'Elle sert de fibre pour le transit.' },
      { t: 'qcm', q: 'Qu\'est-ce que la glycogénolyse ?', c: ['La dégradation du glycogène en glucose', 'La fabrication du glycogène', 'La fabrication de glucose à partir d\'acides aminés', 'La digestion de l\'amidon'], r: 0, e: 'Entre les repas, pendant l\'effort.' },
      { t: 'qcm', q: 'Qu\'est-ce que la néoglucogenèse ?', c: ['La fabrication de glucose à partir de molécules non glucidiques', 'Le stockage du glucose', 'La digestion du lactose', 'La dégradation du glycogène'], r: 0, e: 'À partir de lactate, d\'acides aminés, de glycérol, pendant le jeûne prolongé.' },
      { t: 'qcm', q: 'Après un repas riche en sucres, que fait le foie ?', c: ['Il stocke l\'excès de glucose sous forme de glycogène', 'Il fabrique du glucose', 'Il détruit le glucose', 'Rien'], r: 0, e: 'C\'est la glycogénogenèse.' },
      { t: 'qcm', q: 'Que déterminent les oligosaccharides présents sur les globules rouges ?', c: ['Le groupe sanguin ABO', 'Le rhésus uniquement', 'La glycémie', 'La coagulation'], r: 0, e: 'Ce sont des glycoconjugués.' }
    ],
    fiche_complete: {
      essentiel: ['Les glucides donnent de l\'<b>énergie rapide</b> ; le <b>glucose</b> est le carburant de la cellule.', 'Simples (mono), doubles (di), longues chaînes (poly).', 'Le corps <b>stocke</b> (glycogène), <b>libère</b> et <b>fabrique</b> du glucose selon ses besoins.'],
      sections: [
        { h: 'Les familles', tab: { h: ['Famille', 'Définition', 'Exemples'], r: [['Monosaccharides', 'Sucres simples, absorbés directement', 'Glucose, fructose, galactose (hexoses) ; ribose, désoxyribose (pentoses)'], ['Disaccharides', '2 sucres unis par une liaison osidique', 'Saccharose (glucose + fructose), lactose (glucose + galactose), maltose (glucose + glucose)'], ['Polysaccharides', 'Longues chaînes, pas de goût sucré', 'Amidon (plantes), glycogène (animaux), cellulose (fibre)'], ['Glycoconjugués', 'Sucre associé à une protéine ou un lipide', 'Glycoprotéines, glycolipides, antigènes ABO']] } },
        { h: 'Stocker, libérer, fabriquer', tab: { h: ['Mot', 'Ce qui se passe', 'Quand'], r: [['Glycogénogenèse', 'Glucose → glycogène (foie, muscles)', 'Après un repas'], ['Glycogénolyse', 'Glycogène → glucose', 'Entre les repas, à l\'effort'], ['Néoglucogenèse', 'Lactate, acides aminés, glycérol → glucose', 'Jeûne prolongé, effort intense']] } }
      ],
      chiffres: [['C₆H₁₂O₆', 'formule des hexoses'], ['≈ 600 g', 'glycogène stocké']],
      pieges: ['<b>Genèse</b> = fabrication ; <b>lyse</b> = destruction.', 'Glycogène (animal) ≠ amidon (végétal).', 'Lactose = glucose + <b>galactose</b>.'],
      retenir: ['Glucose = carburant.', 'Saccharose, lactose, maltose.', 'Amidon, glycogène, cellulose.', 'Glycogénogenèse, glycogénolyse, néoglucogenèse.']
    },
    ouvertes: [
      { q: 'Explique comment l\'organisme stocke, libère et fabrique du glucose.', attendu: 'Après un repas, l\'excès de glucose est stocké sous forme de glycogène dans le foie et les muscles : c\'est la glycogénogenèse. Entre les repas ou pendant un effort, le glycogène est dégradé en glucose, libéré dans le sang : c\'est la glycogénolyse. En cas de jeûne prolongé ou d\'effort intense, le foie fabrique du glucose à partir de molécules non glucidiques (lactate, acides aminés, glycérol) : c\'est la néoglucogenèse.', cles: ['Glycogénogenèse : glucose → glycogène', 'Foie et muscles', 'Glycogénolyse : glycogène → glucose', 'Entre les repas, effort', 'Néoglucogenèse : à partir de lactate, acides aminés, glycérol', 'Jeûne prolongé'] }
    ],
    tableaux: [
      { titre: 'De quoi est fait ce sucre ?', cols: ['Disaccharide', 'Composition'], larg: [260, 340], lignes: [L('Saccharose', 'Glucose + fructose', ['glucose et fructose']), L('Lactose', 'Glucose + galactose', ['glucose et galactose']), L('Maltose', 'Glucose + glucose', ['deux glucoses', 'glucose et glucose'])] },
      { titre: 'Le métabolisme du glucose', cols: ['Ce qui se passe', 'Nom'], larg: [380, 240], lignes: [L('Glucose → glycogène', 'Glycogénogenèse', ['glycogenogenese']), L('Glycogène → glucose', 'Glycogénolyse', ['glycogenolyse']), L('Acides aminés, lactate → glucose', 'Néoglucogenèse', ['neoglucogenese'])] },
      { titre: 'Quel polysaccharide ?', cols: ['Description', 'Polysaccharide'], larg: [400, 220], lignes: [L('Réserve des plantes', 'Amidon'), L('Réserve du foie et des muscles', 'Glycogène', ['glycogene']), L('Fibre non digestible', 'Cellulose')] }
    ]
  });
})();
