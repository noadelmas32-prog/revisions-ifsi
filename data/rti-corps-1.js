/* Réussis ton IFSI — Fonctionnement du corps humain (1) : introduction au vivant, atomes et molécules. Notes réécrites pour le jeu. */
(() => {
  const L = IFSI.rtiL, CH = 'Fonctionnement du corps humain';

  IFSI.rti({ id: 'r-b1-vivant', chapitre: CH, cours: 'Introduction au vivant', nom: 'Introduction au vivant', icone: '🦠', couleur: '#52b788', lieu: 'Laboratoire',
    fiche: [
      'La cellule est l\'unité de base du vivant ; les virus ne sont pas des cellules et doivent parasiter une cellule pour se reproduire.',
      'Caractéristiques du vivant : organisation en cellules, échanges avec le milieu (nutrition, énergie, déchets), croissance, reproduction, adaptation (homéostasie).',
      'Reproduction asexuée : un seul parent, des clones. Sexuée : deux parents, diversité génétique.',
      'Procaryote (« avant le noyau ») : pas de vrai noyau, ADN libre dans le cytoplasme (nucléoïde), pas d\'organites à membrane ; exemple : bactérie, 1 à 5 µm.',
      'Eucaryote (« vrai noyau ») : noyau entouré d\'une double membrane, organites (mitochondries, réticulum, lysosomes) ; cellule humaine 10 à 30 µm, environ 200 types spécialisés.',
      'Autotrophe : fabrique sa matière organique à partir de matière minérale (plantes, photosynthèse). Hétérotrophe : se nourrit de matière organique (animaux, champignons).',
      'L\'énergie de la cellule est l\'ATP, produite par la fermentation (dégradation incomplète, peu d\'ATP) ou la respiration (complète, beaucoup d\'ATP).',
      'Photosynthèse : 6 CO₂ + 6 H₂O → glucose + 6 O₂, dans les chloroplastes. Cellule végétale : paroi de cellulose.',
      'Évolution : sélection naturelle ; elle explique aussi la résistance des bactéries aux antibiotiques.'
    ],
    questions: [
      { t: 'qcm', q: 'Quelle est l\'unité de base du vivant ?', c: ['La cellule', 'La molécule', 'L\'organe', 'Le tissu'], r: 0, e: 'Tout organisme vivant est fait d\'une ou de plusieurs cellules.' },
      { t: 'vf', q: 'Un virus est une cellule.', r: false, e: 'Il n\'a pas de structure cellulaire et doit utiliser une cellule hôte pour se reproduire.' },
      { t: 'multi', q: 'Quelles sont des caractéristiques du vivant ?', c: ['Organisation en cellules', 'Échanges avec le milieu extérieur', 'Reproduction', 'Immobilité totale'], r: [0, 1, 2], e: 'Aussi : croissance, développement, adaptation aux stimuli.' },
      { t: 'qcm', q: 'Que produit la reproduction asexuée ?', c: ['Des clones issus d\'un seul parent', 'Des individus variés issus de deux parents', 'Des virus', 'Rien'], r: 0, e: 'La reproduction sexuée, elle, favorise la diversité génétique.' },
      { t: 'qcm', q: 'Que signifie « procaryote » ?', c: ['Avant le noyau', 'Vrai noyau', 'Sans membrane', 'Grande cellule'], r: 0, e: 'Pro = avant ; karyon = noyau.' },
      { t: 'qcm', q: 'Où se trouve l\'ADN d\'une bactérie ?', c: ['Libre dans le cytoplasme, dans le nucléoïde', 'Dans un noyau à double membrane', 'Dans les mitochondries uniquement', 'Hors de la cellule'], r: 0, e: 'Les procaryotes n\'ont pas de vrai noyau.' },
      { t: 'qcm', q: 'Quelle cellule possède un noyau entouré d\'une double membrane ?', c: ['La cellule eucaryote', 'La cellule procaryote', 'Le virus', 'Aucune'], r: 0, e: 'Eu = vrai ; karyon = noyau.' },
      { t: 'multi', q: 'Quels organites trouve-t-on dans une cellule eucaryote ?', c: ['Mitochondries', 'Réticulum endoplasmique', 'Lysosomes', 'Nucléoïde'], r: [0, 1, 2], e: 'Le nucléoïde est propre aux procaryotes.' },
      { t: 'qcm', q: 'Quelle taille fait environ une cellule humaine ?', c: ['10 à 30 µm', '1 mm', '1 à 5 nm', '1 cm'], r: 0, e: 'Une bactérie mesure 1 à 5 µm ; un neurone peut être très long.' },
      { t: 'qcm', q: 'Combien de types de cellules spécialisées compte environ l\'être humain ?', c: ['Environ 200', 'Environ 5', 'Environ 20 000', 'Une seule'], r: 0, e: 'Neurones, globules rouges, cellules musculaires…' },
      { t: 'qcm', q: 'Qu\'est-ce qu\'un organisme hétérotrophe ?', c: ['Il se nourrit de matière organique déjà existante', 'Il fabrique sa matière organique à partir de lumière', 'Il ne se nourrit pas', 'Il vit sans eau'], r: 0, e: 'C\'est le cas des animaux et des champignons.' },
      { t: 'qcm', q: 'Comment les plantes fabriquent-elles leur matière organique ?', c: ['Par la photosynthèse', 'Par la fermentation', 'En mangeant', 'Par la mitose'], r: 0, e: 'Elles sont autotrophes.' },
      { t: 'qcm', q: 'Sous quelle forme la cellule utilise-t-elle l\'énergie ?', c: ['L\'ATP', 'Le glucose directement', 'L\'oxygène', 'Le CO₂'], r: 0, e: 'Adénosine triphosphate.' },
      { t: 'qcm', q: 'Quelle voie produit le plus d\'ATP ?', c: ['La respiration cellulaire', 'La fermentation', 'La photosynthèse', 'La mitose'], r: 0, e: 'La fermentation dégrade le substrat de façon incomplète.' },
      { t: 'qcm', q: 'Que donne la photosynthèse ?', c: ['Du glucose et du dioxygène', 'Du CO₂ et de l\'eau', 'De l\'ATP seulement', 'Des protéines'], r: 0, e: '6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.' },
      { t: 'qcm', q: 'Où se déroule la photosynthèse ?', c: ['Dans les chloroplastes', 'Dans les mitochondries', 'Dans le noyau', 'Dans les lysosomes'], r: 0, e: 'Ils contiennent la chlorophylle.' },
      { t: 'qcm', q: 'Qu\'est-ce qui donne sa rigidité à la cellule végétale ?', c: ['Une paroi de cellulose', 'Un squelette osseux', 'Le noyau', 'Le mucus'], r: 0, e: 'Les cellules animales n\'en ont pas.' },
      { t: 'qcm', q: 'Quel exemple médical illustre l\'évolution ?', c: ['La résistance des bactéries aux antibiotiques', 'La cicatrisation', 'La fièvre', 'La digestion'], r: 0, e: 'Les bactéries résistantes sont sélectionnées par l\'usage massif des antibiotiques.' }
    ],
    fiche_complete: {
      essentiel: ['La <b>cellule</b> est la brique du vivant ; le <b>virus</b> n\'en est pas une.', 'Deux grands types de cellules : <b>procaryotes</b> (sans noyau) et <b>eucaryotes</b> (avec noyau et organites).', 'Toute cellule a besoin d\'énergie : l\'<b>ATP</b>.'],
      sections: [
        { h: 'Ce qui caractérise le vivant', tab: { h: ['Caractéristique', 'Explication'], r: [['Organisation cellulaire', 'Unicellulaire (bactérie) ou pluricellulaire (plante, animal)'], ['Échanges avec le milieu', 'Nutrition, production d\'énergie, élimination des déchets'], ['Croissance et développement', 'Jusqu\'à la maturité'], ['Reproduction', 'Asexuée (clones) ou sexuée (diversité)'], ['Adaptation', 'Réponse aux stimuli, homéostasie'], ['Durée limitée', 'Naître, se développer, mourir']] } },
        { h: 'Procaryote ou eucaryote', tab: { h: ['', 'Procaryote', 'Eucaryote'], r: [['Sens du mot', 'Avant le noyau', 'Vrai noyau'], ['ADN', 'Libre dans le cytoplasme (nucléoïde)', 'Dans un noyau à double membrane'], ['Organites à membrane', 'Aucun', 'Mitochondries, réticulum, Golgi, lysosomes…'], ['Taille', '1 à 5 µm', '10 à 30 µm (cellule humaine)'], ['Exemples', 'Bactéries', 'Animaux, plantes, champignons']] } },
        { h: 'Se nourrir et produire de l\'énergie', l: ['<b>Autotrophes</b> : matière organique fabriquée à partir de matière minérale (photosynthèse des plantes).', '<b>Hétérotrophes</b> : matière organique prélevée dans le milieu (animaux, champignons).', '<b>ATP</b> renouvelé par la <b>fermentation</b> (incomplète, peu rentable) ou la <b>respiration</b> (complète, très rentable).', '<b>Photosynthèse</b> : 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂ dans les chloroplastes ; elle fournit aussi l\'oxygène que nous respirons.'] }
      ],
      chiffres: [['1-5 µm', 'bactérie'], ['10-30 µm', 'cellule humaine'], ['≈ 200', 'types de cellules humaines']],
      pieges: ['Virus ≠ cellule.', 'Pro = <b>avant</b> le noyau ; eu = <b>vrai</b> noyau.', 'Fermentation = <b>peu</b> d\'ATP ; respiration = <b>beaucoup</b>.'],
      retenir: ['Cellule = unité du vivant.', 'Procaryote sans noyau, eucaryote avec.', 'ATP = énergie de la cellule.', 'Plantes autotrophes, animaux hétérotrophes.'],
      doutes: ['Tes cours de l\'IFSI (biologie fondamentale) rangent les virus parmi les procaryotes : c\'est l\'erreur déjà signalée. Ce cours-ci dit correctement que le virus n\'est pas une cellule.', 'Ce cours qualifie l\'ATP produit par la respiration de « seule source d\'énergie de la cellule » ; c\'est la principale monnaie énergétique, mais pas la seule molécule énergétique.']
    },
    ouvertes: [
      { q: 'Compare cellule procaryote et cellule eucaryote.', attendu: 'La cellule procaryote, comme la bactérie, n\'a pas de vrai noyau : son ADN est libre dans le cytoplasme, dans le nucléoïde, et elle n\'a pas d\'organites entourés d\'une membrane ; elle mesure 1 à 5 µm. La cellule eucaryote, comme la cellule humaine, possède un noyau délimité par une double membrane et des organites spécialisés (mitochondries, réticulum, lysosomes) ; elle est plus grande, 10 à 30 µm, et peut se spécialiser.', cles: ['Procaryote : pas de vrai noyau', 'ADN dans le nucléoïde', 'Pas d\'organites à membrane', 'Eucaryote : noyau à double membrane', 'Organites spécialisés', 'Tailles différentes'] },
      { q: 'Quelles sont les caractéristiques du vivant ?', attendu: 'Un être vivant est fait de cellules ; il échange avec son milieu (nutrition, production d\'énergie, élimination des déchets) ; il croît et se développe ; il se reproduit, de façon asexuée ou sexuée ; il s\'adapte et réagit aux stimuli, notamment par l\'homéostasie ; sa vie est limitée dans le temps.', cles: ['Organisation cellulaire', 'Échanges avec le milieu', 'Croissance, développement', 'Reproduction', 'Adaptation, homéostasie', 'Durée limitée'] }
    ],
    tableaux: [
      { titre: 'Procaryote ou eucaryote ?', cols: ['Caractéristique', 'Type'], larg: [400, 220], lignes: [L('ADN libre dans le nucléoïde', 'Procaryote'), L('Noyau à double membrane', 'Eucaryote'), L('Possède des mitochondries', 'Eucaryote'), L('Bactérie', 'Procaryote'), L('Cellule humaine', 'Eucaryote')] },
      { titre: 'Autotrophe ou hétérotrophe ?', cols: ['Organisme', 'Mode de nutrition'], larg: [340, 260], lignes: [L('Plante verte', 'Autotrophe'), L('Être humain', 'Hétérotrophe'), L('Champignon', 'Hétérotrophe')] }
    ]
  });

  IFSI.rti({ id: 'r-b1-atomes', chapitre: CH, cours: 'Les atomes, molécules et liaisons chimiques', nom: 'Atomes, molécules et liaisons', icone: '⚛️', couleur: '#4895ef', lieu: 'Laboratoire',
    fiche: [
      'Atome : noyau (protons positifs + neutrons neutres) entouré d\'électrons négatifs.',
      'Numéro atomique = nombre de protons ; il définit l\'élément (6 = carbone, 8 = oxygène). Isotopes : même nombre de protons, neutrons différents.',
      'Macro-éléments (> 0,01 % de la masse) : O, C, H, N, Ca, P, K, S, Na, Cl, Mg. Oligo-éléments (< 0,01 %) : fer, iode, zinc, cuivre, sélénium, manganèse, fluor.',
      'Liaison covalente : partage d\'électrons, forte (eau). Ionique : attraction entre ions de charges opposées (NaCl). Hydrogène : faible, stabilise l\'ADN et les protéines.',
      'Ion : atome qui a perdu (cation, +) ou gagné (anion, −) des électrons. Na⁺ cation, Cl⁻ anion.',
      'Mole : quantité de matière (constante d\'Avogadro ≈ 6,022 × 10²³). Masse molaire propre à chaque molécule.',
      'Glycémie normale : 0,70 à 1,20 g/L, soit environ 3,85 à 6,6 mmol/L ; 1 g/L de glucose ≈ 5,5 mmol/L. Toujours vérifier l\'unité.',
      'Eau : 60 % du corps, molécule polaire, solvant, régule la température, participe aux réactions (hydrolyse).'
    ],
    questions: [
      { t: 'qcm', q: 'Quelle est la charge d\'un proton ?', c: ['Positive', 'Négative', 'Neutre', 'Variable'], r: 0, e: 'Les neutrons sont neutres, les électrons négatifs.' },
      { t: 'qcm', q: 'Où se trouvent les électrons ?', c: ['Autour du noyau', 'Dans le noyau', 'Dans les neutrons', 'Nulle part'], r: 0, e: 'Dans des zones appelées orbitales.' },
      { t: 'qcm', q: 'Que définit le numéro atomique ?', c: ['Le nombre de protons, donc l\'élément', 'Le nombre de neutrons', 'La masse de l\'atome', 'Le nombre de molécules'], r: 0, e: '6 protons = carbone ; 8 protons = oxygène.' },
      { t: 'qcm', q: 'Qu\'est-ce qu\'un isotope ?', c: ['Un atome du même élément avec un nombre différent de neutrons', 'Un atome avec un électron en moins', 'Une molécule d\'eau', 'Un ion négatif'], r: 0, e: 'Même nombre de protons, neutrons différents.' },
      { t: 'qcm', q: 'Quel est l\'élément le plus abondant dans le corps, en masse ?', c: ['L\'oxygène', 'Le carbone', 'Le fer', 'Le sodium'], r: 0, e: 'Environ 61 %, devant le carbone et l\'hydrogène.' },
      { t: 'multi', q: 'Lesquels sont des oligo-éléments ?', c: ['Fer', 'Iode', 'Zinc', 'Carbone'], r: [0, 1, 2], e: 'Le carbone est un macro-élément.' },
      { t: 'qcm', q: 'À quoi sert l\'iode ?', c: ['À fabriquer les hormones thyroïdiennes', 'À transporter l\'oxygène', 'À solidifier les dents', 'À coaguler le sang'], r: 0, e: 'T3 et T4.' },
      { t: 'qcm', q: 'À quoi sert le fer ?', c: ['Il entre dans l\'hémoglobine et transporte l\'oxygène', 'Il fabrique les hormones thyroïdiennes', 'Il protège les dents', 'Il fait uriner'], r: 0, e: 'Il entre aussi dans la myoglobine du muscle.' },
      { t: 'qcm', q: 'Quelle liaison consiste à partager des électrons ?', c: ['La liaison covalente', 'La liaison ionique', 'La liaison hydrogène', 'Aucune'], r: 0, e: 'C\'est une liaison forte, comme dans la molécule d\'eau.' },
      { t: 'qcm', q: 'Quelle liaison unit le sodium et le chlore dans le sel ?', c: ['Ionique', 'Covalente', 'Hydrogène', 'Peptidique'], r: 0, e: 'Na⁺ et Cl⁻ s\'attirent.' },
      { t: 'qcm', q: 'Quelle liaison faible stabilise la double hélice d\'ADN ?', c: ['La liaison hydrogène', 'La liaison ionique', 'La liaison covalente', 'La liaison peptidique'], r: 0, e: 'Elle explique aussi la cohésion de l\'eau.' },
      { t: 'qcm', q: 'Qu\'est-ce qu\'un cation ?', c: ['Un ion chargé positivement, qui a perdu des électrons', 'Un ion négatif', 'Un atome neutre', 'Une molécule d\'eau'], r: 0, e: 'Exemple : Na⁺, K⁺, Ca²⁺.' },
      { t: 'qcm', q: 'Qu\'est-ce qu\'un anion ?', c: ['Un ion chargé négativement, qui a gagné des électrons', 'Un ion positif', 'Un proton', 'Un isotope'], r: 0, e: 'Exemple : Cl⁻, HCO₃⁻.' },
      { t: 'qcm', q: 'Le dioxygène O₂ est une molécule :', c: ['Simple (homonucléaire)', 'Complexe (hétéroatomique)', 'Ionique', 'Protéique'], r: 0, e: 'Deux atomes du même élément.' },
      { t: 'qcm', q: 'Quelle est la valeur normale de la glycémie à jeun en g/L, selon le cours ?', c: ['0,70 à 1,20 g/L', '2 à 3 g/L', '0,1 à 0,3 g/L', '5 à 7 g/L'], r: 0, e: 'Soit environ 3,85 à 6,6 mmol/L.' },
      { t: 'num', q: 'Une glycémie est à 1 g/L. Combien de mmol/L environ ?', r: 5.5, tol: 0.1, u: 'mmol/L', e: '1 g de glucose ≈ 5,5 mmol.' },
      { t: 'num', q: 'Une glycémie est à 11 mmol/L. Combien de g/L environ ?', r: 2, tol: 0.05, u: 'g/L', e: '11 ÷ 5,5 = 2 g/L : c\'est une hyperglycémie.' },
      { t: 'qcm', q: 'Quelle part du corps humain l\'eau représente-t-elle environ ?', c: ['60 %', '10 %', '90 %', '30 %'], r: 0, e: 'C\'est la molécule la plus abondante.' },
      { t: 'multi', q: 'Quelles propriétés a l\'eau ?', c: ['Elle dissout de nombreuses substances', 'Elle stabilise la température', 'Elle participe aux réactions comme l\'hydrolyse', 'Elle est apolaire'], r: [0, 1, 2], e: 'Elle est au contraire polaire.' }
    ],
    fiche_complete: {
      essentiel: ['L\'atome : <b>protons</b> (+) et <b>neutrons</b> dans le noyau, <b>électrons</b> (−) autour.', 'Les atomes s\'assemblent en molécules par des <b>liaisons</b> covalentes, ioniques ou hydrogène.', 'En soins, la chimie sert surtout à lire les <b>unités</b> : g/L ou mmol/L.'],
      sections: [
        { h: 'L\'atome', tab: { h: ['Particule', 'Charge', 'Place'], r: [['Proton', 'Positive', 'Noyau'], ['Neutron', 'Neutre', 'Noyau'], ['Électron', 'Négative', 'Autour du noyau (orbitales)']] }, l: ['<b>Numéro atomique</b> = nombre de protons = identité de l\'élément.', '<b>Masse atomique</b> ≈ protons + neutrons.', '<b>Isotopes</b> : même élément, nombre de neutrons différent.', 'Tableau périodique : éléments rangés par numéro atomique ; colonnes = propriétés voisines.'] },
        { h: 'Les éléments du corps', tab: { h: ['Catégorie', 'Éléments', 'Rôles'], r: [['Macro-éléments (> 0,01 %)', 'Oxygène (≈ 61 %), carbone (≈ 23 %), hydrogène (10 %), azote, calcium, phosphore, potassium, soufre, sodium, chlore, magnésium', 'Grandes fonctions'], ['Fer', 'Oligo-élément', 'Hémoglobine, myoglobine'], ['Iode', 'Oligo-élément', 'Hormones thyroïdiennes'], ['Zinc', 'Oligo-élément', 'Enzymes, immunité, réparation'], ['Cuivre', 'Oligo-élément', 'Transport du fer, collagène'], ['Sélénium', 'Oligo-élément', 'Antioxydant'], ['Manganèse', 'Oligo-élément', 'Os, énergie'], ['Fluor', 'Oligo-élément', 'Dents et os']] } },
        { h: 'Les liaisons', tab: { h: ['Liaison', 'Principe', 'Force', 'Exemple'], r: [['Covalente', 'Partage d\'électrons', 'Forte', 'H₂O'], ['Ionique', 'Attraction entre ions de charges opposées', 'Forte', 'NaCl'], ['Hydrogène', 'Attraction entre un H et un atome électronégatif', 'Faible', 'ADN, protéines, cohésion de l\'eau']] } },
        { h: 'Ions, mole et unités', l: ['<b>Cation</b> (+) : a perdu des électrons (Na⁺, K⁺). <b>Anion</b> (−) : en a gagné (Cl⁻).', '<b>Mole</b> : ≈ 6,022 × 10²³ entités (constante d\'Avogadro) ; la <b>masse molaire</b> dépend de la molécule.', '<b>Glycémie</b> : 0,70 à 1,20 g/L ≈ 3,85 à 6,6 mmol/L ; 1 g/L ≈ 5,5 mmol/L.', 'Toujours vérifier l\'unité d\'un résultat ou d\'une prescription.'] },
        { h: 'L\'eau', l: ['≈ 60 % du corps ; 2 hydrogènes + 1 oxygène en liaison covalente.', 'Molécule <b>polaire</b> : jusqu\'à 4 liaisons hydrogène.', '<b>Solvant</b> des ions et molécules polaires ; transport des nutriments, gaz et déchets.', '<b>Régulation thermique</b> : capacité thermique élevée.', 'Réactifs : <b>hydrolyse</b> (casse des molécules), <b>condensation</b> (en produit).'] }
      ],
      chiffres: [['≈ 61 %', 'oxygène'], ['≈ 60 %', 'eau du corps'], ['0,70-1,20 g/L', 'glycémie normale'], ['× 5,5', 'g/L → mmol/L pour le glucose']],
      pieges: ['Cation = <b>+</b> (perd des électrons) ; anion = <b>−</b>.', 'Covalente = partage ; ionique = transfert puis attraction.', 'g/L et mmol/L : un facteur 5,5 pour le glucose.'],
      retenir: ['Protons +, neutrons 0, électrons −.', 'Numéro atomique = protons.', 'Covalente, ionique, hydrogène.', 'Fer, iode, zinc, cuivre, sélénium, manganèse, fluor = oligo-éléments.'],
      doutes: ['Ce cours écrit que les atomes sont « les molécules élémentaires de la matière » : un atome n\'est pas une molécule, c\'est l\'inverse (les molécules sont faites d\'atomes).', 'Glycémie : vérifie les normes que donnent tes formateurs (à jeun, postprandiale).']
    },
    ouvertes: [
      { q: 'Décris les trois types de liaisons chimiques avec un exemple chacun.', attendu: 'Liaison covalente : deux atomes partagent une ou plusieurs paires d\'électrons ; elle est forte ; exemple, la molécule d\'eau. Liaison ionique : un atome cède des électrons à un autre, les ions de charges opposées s\'attirent ; exemple, le chlorure de sodium. Liaison hydrogène : attraction faible entre un hydrogène lié à un atome électronégatif et un autre atome électronégatif ; exemple, la double hélice d\'ADN ou la cohésion de l\'eau.', cles: ['Covalente : partage d\'électrons', 'Exemple : H₂O', 'Ionique : attraction entre ions', 'Exemple : NaCl', 'Hydrogène : faible', 'Exemple : ADN, eau'] }
    ],
    tableaux: [
      { titre: 'Les particules de l\'atome', cols: ['Description', 'Particule'], larg: [400, 220], lignes: [L('Positive, dans le noyau', 'Proton'), L('Neutre, dans le noyau', 'Neutron'), L('Négative, autour du noyau', { n: 'Électron', alt: ['electron'] }.n, ['electron'])] },
      { titre: 'Quelle liaison ?', cols: ['Exemple', 'Liaison'], larg: [380, 240], lignes: [L('Molécule d\'eau H₂O', 'Covalente'), L('Sel NaCl', 'Ionique'), L('Double hélice d\'ADN', 'Hydrogène')] },
      { titre: 'À quoi sert cet oligo-élément ?', cols: ['Rôle', 'Oligo-élément'], larg: [400, 220], lignes: [L('Hormones thyroïdiennes', 'Iode'), L('Hémoglobine', 'Fer'), L('Dents et os', 'Fluor'), L('Antioxydant', { n: 'Sélénium' }.n, ['selenium'])] }
    ]
  });
})();
