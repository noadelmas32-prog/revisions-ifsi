/* UE B.1.a — thèmes écrits à partir des cours e-Notitia de l'IFSI (référentiel 2026). */
(() => {
  const CH = 'UE B.1.a · Fondamentaux du corps humain et hygiène';

  /* ───────────── 01 · Biochimie (1) : atomes, ions, liaisons, molécules ───────────── */
  IFSI.ifsi({ id: 'e-b1a-atomes-liaisons', chapitre: CH, nom: 'Atomes, ions et liaisons chimiques', icone: '⚛️', couleur: '#6a4c93', lieu: 'Laboratoire',
    sources: ['Chimie du vivant : atomes, ions, liaisons, molécules (I. Forfar)'],
    fiche: [
      'La matière existe sous 3 états : solide (très organisé), liquide (semi-organisé), gazeux (désorganisé).',
      'La matière est faite de molécules, elles-mêmes faites d’atomes reliés par des liaisons.',
      'Atome : un noyau (protons +, neutrons neutres) entouré d’électrons (–) qui forment le nuage électronique.',
      'Un atome est électriquement neutre : autant d’électrons que de protons.',
      'Z = numéro atomique = nombre de protons. A = nombre de masse = protons + neutrons. Neutrons = A – Z.',
      'Isotopes : même nombre de protons, nombre de neutrons différent (hydrogène, deutérium, tritium).',
      'Le tableau périodique classe les éléments par Z croissant : 7 périodes, 18 colonnes.',
      'Ion : atome qui a perdu (cation +) ou gagné (anion –) un ou plusieurs électrons.',
      'Colonne 1 : cations monovalents (Na+, K+). Colonne 2 : cations divalents (Mg2+, Ca2+). Colonne 17 : anions (Cl–).',
      'Liaisons fortes : covalente (mise en commun d’électrons) et ionique (transfert total d’un électron).',
      'Liaisons faibles : liaison hydrogène et interactions de Van der Waals.',
      'Liaison triple > double > simple en solidité.',
      'Dans les molécules du vivant : C fait 4 liaisons, N 3, O 2, H 1.',
      'Chimie organique : molécules à base de C et H. Isomères : mêmes atomes, molécules différentes.'
    ],
    fiche_complete: {
      essentiel: [
        'Un atome neutre a <b>autant de protons que d’électrons</b> ; Z = protons, A = protons + neutrons.',
        'Un <b>cation</b> a perdu des électrons (+), un <b>anion</b> en a gagné (–).',
        'Liaisons <b>fortes</b> : covalente et ionique. Liaisons <b>faibles</b> : hydrogène et Van der Waals.',
        'Le <b>carbone</b> établit toujours 4 liaisons covalentes : c’est la base de la chimie organique.'
      ],
      sections: [
        { h: 'La matière et ses états', l: ['Solide : état très organisé (ex. comprimés).', 'Liquide : état semi-organisé (ex. eau liquide).', 'Gazeux : état désorganisé (ex. air, vapeur d’eau pour les inhalations).', 'Passage direct solide → gaz : sublimation ; gaz → solide : déposition.'] },
        { h: 'Structure de l’atome', p: ['Le noyau contient les protons (charge +) et les neutrons (charge neutre). Les électrons (charge –) gravitent autour et forment le nuage électronique.'],
          def: [['Z (numéro atomique)', 'nombre de protons, donc aussi d’électrons dans l’atome neutre'], ['A (nombre de masse)', 'nombre de protons + nombre de neutrons'], ['N (neutrons)', 'N = A – Z']],
          note: 'Exemple : oxygène, Z = 8 et A = 16, donc 8 protons, 8 électrons et 8 neutrons.' },
        { h: 'Isotopes', p: ['Atomes d’un même élément : même nombre de protons, nombre de neutrons différent.'],
          tab: { h: ['Isotope', 'Protons', 'Neutrons', 'Particularité'], r: [['Hydrogène', '1', '0', 'Le plus abondant, stable'], ['Deutérium', '1', '1', 'Stable'], ['Tritium', '1', '2', 'Radioactif, marqueur en biologie']] } },
        { h: 'Classification périodique', l: ['Éléments rangés par Z croissant, de gauche à droite.', '7 périodes (lignes) et 18 colonnes.', 'Une case = un seul élément, repéré par sa période et sa colonne.', 'Ex. : Na (Z = 11) est en période 3, colonne 1, avec 3 couches électroniques ; l’électron de la couche externe fait ses propriétés chimiques.'] },
        { h: 'Les ions', def: [['Cation', 'atome qui a perdu un ou plusieurs électrons : charge +'], ['Anion', 'atome qui a gagné un ou plusieurs électrons : charge –'], ['Ion monoatomique', 'un seul élément (Na+, Ca2+, Cl–)'], ['Ion polyatomique', 'plusieurs éléments associés (CO3 2–, HCO3–, PO4 3–, NO3–, SO4 2–, NH4+)']],
          l: ['Mg (12 protons, 12 électrons) perd 2 électrons → Mg2+ (12 protons, 10 électrons).', 'Cl (17 protons, 17 électrons) gagne 1 électron → Cl– (17 protons, 18 électrons).', 'HCO3– : ion hydrogénocarbonate (bicarbonate).'] },
        { h: 'Les liaisons chimiques', tab: { h: ['Liaison', 'Principe', 'Force'], r: [
          ['Covalente', 'Mise en commun d’au moins 2 électrons des couches externes', 'Forte'],
          ['Ionique', 'Transfert total d’un électron d’un atome à l’autre (ex. NaCl)', 'Forte'],
          ['Hydrogène', 'Interaction entre un groupe NH ou OH et un atome O ou N', 'Faible'],
          ['Van der Waals', 'Interactions entre molécules', 'Faible']] },
          l: ['Covalente polaire : entre 2 atomes différents (O-H de l’eau). Apolaire : entre 2 atomes identiques (H2, O2, N2) ; C-H est considérée apolaire.', 'Liaison triple (N≡N) > double (O=O) > simple (H-H).', 'La liaison covalente est la plus fréquente dans le corps et ne se dissocie pas dans l’eau.', 'Composé ionique : neutre, cation écrit en premier (NaCl, MgCl2). Dans l’eau, ses ions se séparent.', 'Les liaisons H, faciles à rompre, tiennent la double hélice d’ADN.'] },
        { h: 'Les molécules du vivant', tab: { h: ['Atome', 'Liaisons covalentes'], r: [['Carbone (C)', '4'], ['Azote (N)', '3'], ['Oxygène (O)', '2'], ['Hydrogène (H)', '1']] },
          def: [['Groupe méthyle', 'CH3–'], ['Groupe alcool', '–OH'], ['Groupe acide', '–COOH (acide acétique du vinaigre)'], ['Groupe amine', '–NH2 (urée : H2N-CO-NH2)'], ['Isomères', 'mêmes atomes, molécules différentes (éthanol et éther diméthylique)']],
          note: 'Chimie organique : molécules contenant C et H. CO2 et CO restent des molécules inorganiques.' }
      ],
      chiffres: [['7 et 18', 'périodes et colonnes du tableau périodique'], ['4', 'liaisons covalentes du carbone'], ['N = A – Z', 'calcul du nombre de neutrons']],
      pieges: [
        'Confondre Z (protons) et A (protons + neutrons).',
        'Cation = perte d’électrons (et non gain) : il devient positif.',
        'La liaison hydrogène est une liaison faible, pas une liaison covalente.',
        'Une liaison entre deux atomes identiques est apolaire ; entre deux atomes différents, polaire.'
      ],
      retenir: [
        'Atome neutre : protons = électrons.',
        'Isotopes : même Z, neutrons différents.',
        'Colonne 1 → +, colonne 2 → 2+, colonne 17 → –.',
        'Covalente et ionique = fortes ; hydrogène et Van der Waals = faibles.',
        'C 4, N 3, O 2, H 1 liaisons.'
      ],
      doutes: [
        'Exemple du potassium : le cours écrit « Z = 19 soit 20 protons (donc 19 électrons) » ; Z = 19 signifie 19 protons. Aucune question posée sur ce point.'
      ]
    },
    questions: [
      { t: 'qcm', q: 'Quelle particule de l’atome porte une charge négative ?', c: ['Le proton', 'Le neutron', 'L’électron', 'Le noyau'], r: 2, e: 'Les électrons gravitent autour du noyau.' },
      { t: 'qcm', q: 'Que représente le numéro atomique Z ?', c: ['Le nombre de neutrons', 'Le nombre de protons', 'Le nombre de protons + neutrons', 'Le nombre de liaisons'], r: 1, e: 'A = protons + neutrons.' },
      { t: 'num', q: 'L’oxygène a Z = 8 et A = 16. Combien a-t-il de neutrons ?', r: 8, u: 'neutrons', e: 'N = A – Z = 16 – 8 = 8.' },
      { t: 'num', q: 'Le potassium a Z = 19 et A = 39. Combien a-t-il de neutrons ?', r: 20, u: 'neutrons', e: 'N = 39 – 19 = 20.' },
      { t: 'vf', q: 'Un atome est électriquement neutre : il a autant d’électrons que de protons.', r: true, e: "Z protons (+) compensés par Z électrons (–) : charge globale nulle. Un ion, lui, n’est pas neutre." },
      { t: 'qcm', q: 'Les isotopes d’un même élément ont :', c: ['Le même nombre de neutrons mais des protons différents', 'Le même nombre de protons mais des neutrons différents', 'Des électrons en plus', 'Une charge électrique'], r: 1, e: 'Ex. : hydrogène, deutérium, tritium.' },
      { t: 'qcm', q: 'Quel isotope de l’hydrogène est radioactif et sert de marqueur en biologie ?', c: ['Le deutérium', 'L’hydrogène', 'Le protium lourd', 'Le tritium'], r: 3, e: 'Il a 2 neutrons.' },
      { t: 'qcm', q: 'Un atome qui perd un ou plusieurs électrons devient :', c: ['Un anion', 'Un cation', 'Un isotope', 'Une molécule'], r: 1, e: 'Il devient positif.' },
      { t: 'qcm', q: 'Combien d’électrons possède l’ion Mg2+ (Z = 12) ?', c: ['12', '14', '10', '2'], r: 2, e: 'Il a perdu 2 électrons.' },
      { t: 'multi', q: 'Quels ions sont des cations ?', c: ['Na+', 'Cl–', 'Ca2+', 'NH4+'], r: [0, 2, 3], e: 'Cl– est un anion.' },
      { t: 'qcm', q: 'Quel est le nom de l’ion HCO3– ?', c: ['Carbonate', 'Hydrogénocarbonate (bicarbonate)', 'Phosphate', 'Nitrate'], r: 1, e: 'Le carbonate est CO3 2–.' },
      { t: 'qcm', q: 'Comment classe-t-on les éléments dans le tableau périodique ?', c: ['Par nombre de neutrons croissant', 'Par numéro atomique Z croissant', 'Par nombre de masse A décroissant', 'Par nombre d’électrons externes uniquement'], r: 1, e: '7 périodes, 18 colonnes.' },
      { t: 'multi', q: 'Quelles liaisons sont des liaisons fortes ?', c: ['La liaison covalente', 'La liaison hydrogène', 'La liaison ionique', 'Les interactions de Van der Waals'], r: [0, 2], e: "Covalente et ionique sont fortes ; hydrogène et Van der Waals sont faibles, faciles à rompre." },
      { t: 'qcm', q: 'La liaison ionique correspond à :', c: ['Une mise en commun d’électrons', 'Un transfert total d’un électron d’un atome vers un autre', 'Une interaction entre OH et O', 'Un partage de neutrons'], r: 1, e: 'Ex. : NaCl.' },
      { t: 'qcm', q: 'La liaison O-H de la molécule d’eau est :', c: ['Covalente apolaire', 'Ionique', 'Covalente polaire', 'Hydrogène'], r: 2, e: 'Deux atomes différents : deux pôles différents.' },
      { t: 'qcm', q: 'Quelle molécule contient une triple liaison covalente ?', c: ['O2', 'H2', 'CO2', 'N2'], r: 3, e: 'N≡N : l’azote a 5 électrons externes.' },
      { t: 'vf', q: 'Les liaisons hydrogène sont faibles mais importantes pour la structure de l’ADN.', r: true, e: 'Elles relient les deux brins de la double hélice.' },
      { t: 'qcm', q: 'Combien de liaisons covalentes l’azote établit-il dans les molécules du vivant ?', c: ['1', '2', '3', '4'], r: 2, e: 'C : 4, N : 3, O : 2, H : 1.' },
      { t: 'qcm', q: 'Quelle est la formule du chlorure de magnésium ?', c: ['MgCl', 'MgCl2', 'Mg2Cl', 'ClMg'], r: 1, e: 'Il faut 2 Cl– pour compenser Mg2+ ; le cation s’écrit en premier.' },
      { t: 'qcm', q: 'Le groupe –COOH est un groupe :', c: ['Alcool', 'Amine', 'Méthyle', 'Acide'], r: 3, e: 'Ex. : acide acétique (vinaigre).' },
      { t: 'vf', q: 'Les liaisons covalentes se dissocient quand la molécule est dissoute dans l’eau.', r: false, e: 'Ce sont les composés ioniques qui se séparent en ions.' },
      { t: 'qcm', q: 'Deux molécules formées des mêmes atomes mais différentes sont des :', c: ['Isotopes', 'Ions', 'Isomères', 'Polymères'], r: 2, e: 'Ex. : éthanol et éther diméthylique.' },
      { t: 'multi', q: "Concernant l’ion chlorure Cl– (le chlore a Z = 17), quelles propositions sont exactes ?", c: ["Il possède 17 protons", "Il provient d’un élément de la colonne 1", "C’est un anion", "Il possède 18 électrons", "Il possède 16 électrons"], r: [0, 2, 3], e: "Le chlore (colonne 17) capte un électron : 17 protons, 18 électrons, charge –. La colonne 1 donne des cations (Na+, K+)." },
      { t: 'qcm', q: "Laquelle de ces propositions sur les isotopes de l’hydrogène est FAUSSE ?", c: ["Le tritium est un isotope stable de l’hydrogène", "Les trois isotopes ont le même numéro atomique", "Le deutérium possède 1 proton et 1 neutron", "L’hydrogène est l’élément le plus abondant"], r: 0, e: "Le tritium (2 neutrons) est radioactif ; seuls l’hydrogène et le deutérium sont stables." },
      { t: 'num', q: "Un atome a pour numéro atomique Z = 11 et pour nombre de masse A = 23. Combien possède-t-il de neutrons ?", r: 12, u: "neutrons", e: "N = A – Z = 23 – 11 = 12. Ne pas confondre avec les 11 protons (Z)." },
      { t: 'qcm', q: "Un atome possède 12 protons et a perdu 2 électrons. Comment le décrire ?", c: ["Mg+, cation monovalent", "Mg2–, anion divalent", "Mg2+, cation divalent", "Mg, atome neutre isotope"], r: 2, e: "Perdre des électrons rend l’ion positif ; 2 électrons perdus = 2 charges + (cation divalent, colonne 2)." },
      { t: 'qcm', q: "Un élément de la 17e colonne du tableau périodique forme en général :", c: ["Un cation divalent", "Un cation monovalent en perdant un électron", "Un ion polyatomique positif", "Un anion en captant un électron"], r: 3, e: "Colonne 17 : F–, Cl–, Br–, I–. Les cations monovalents viennent de la colonne 1." },
      { t: 'qcm', q: "Quelle est la formule de l’ion phosphate ?", c: ["PO3 3–", "P2O4 –", "PO4 2–", "PO4 3–"], r: 3, e: "Phosphate = PO4 3– ; ne pas confondre avec sulfate SO4 2– ou carbonate CO3 2–." },
      { t: 'qcm', q: "L’ion ammonium NH4+ est :", c: ["Un isotope de l’azote", "Un anion polyatomique", "Un cation monoatomique", "Un cation polyatomique"], r: 3, e: "Il associe plusieurs éléments (N et H) et porte une charge + : cation polyatomique." },
      { t: 'multi', q: "Concernant la liaison covalente, quelles propositions sont exactes ?", c: ["Une liaison double est plus forte qu’une liaison simple", "C’est la liaison la plus fréquente dans les composés du corps humain", "Elle résulte de la mise en commun d’électrons des couches externes", "Elle se dissocie quand la molécule est dissoute dans l’eau", "Elle correspond au transfert total d’un électron"], r: [0, 1, 2], e: "Le transfert total définit la liaison ionique ; ce sont les composés ioniques, pas les liaisons covalentes, qui se dissocient dans l’eau." },
      { t: 'qcm', q: "Pourquoi le carbone établit-il 4 liaisons covalentes dans le méthane CH4 ?", c: ["Il possède 6 électrons sur sa couche externe", "Il possède 4 neutrons", "Il possède 4 électrons sur sa couche externe", "Il possède 4 protons"], r: 2, e: "Le carbone a 6 électrons au total, dont 4 sur la couche externe : il forme 4 liaisons." },
      { t: 'qcm', q: "Quelle est la structure de la molécule de CO2 ?", c: ["O-C-O : deux liaisons simples", "C=O=O : l’oxygène au centre", "O≡C-O : une triple et une simple", "O=C=O : deux doubles liaisons covalentes"], r: 3, e: "Le carbone fait 4 liaisons (2 avec chaque O) et chaque oxygène en fait 2 : deux doubles liaisons." },
      { t: 'qcm', q: "Que se passe-t-il quand on dissout du NaCl dans l’eau ?", c: ["Le sel reste à l’état solide au fond", "Les liaisons covalentes Na-Cl restent intactes", "Il se forme des molécules Na2Cl", "Les ions Na+ et Cl– se séparent et se mélangent aux molécules d’eau"], r: 3, e: "La liaison ionique est rompue en solution : on obtient une solution aqueuse ionique." },
      { t: 'qcm', q: "Laquelle de ces propositions sur la polarité est FAUSSE ?", c: ["La liaison O=O est polaire", "La liaison H-H est apolaire", "La liaison O-H est polaire", "La liaison C-H est considérée comme apolaire"], r: 0, e: "O=O relie deux atomes identiques : liaison apolaire. Polaire = deux atomes différents." },
      { t: 'multi', q: "Entre quelles paires une liaison hydrogène peut-elle s’établir ?", c: ["-CH … O", "-CH … C", "-NH … N", "-OH … O", "-OH … N"], r: [2, 3, 4], e: "Il faut un groupe NH ou OH d’un côté et un atome O ou N accessible de l’autre ; CH ne convient pas." },
      { t: 'qcm', q: "Une liaison hydrogène intramoléculaire s’établit :", c: ["Entre deux atomes de carbone", "Entre deux entités d’une même molécule", "Entre deux molécules différentes", "Entre un cation et un anion"], r: 1, e: "Entre deux molécules, elle est intermoléculaire (ex. les deux brins de l’ADN)." },
      { t: 'qcm', q: "Quelle molécule contenant du carbone appartient pourtant à la chimie inorganique ?", c: ["Le méthanol CH3-OH", "Le méthane CH4", "Le dioxyde de carbone CO2", "L’acide acétique CH3-COOH"], r: 2, e: "CO2 et CO sont des exceptions : sans liaison C-H, ils restent inorganiques." },
      { t: 'qcm', q: "Quels groupes fonctionnels contient l’urée H2N-CO-NH2 ?", c: ["Deux groupes alcool –OH", "Un groupe méthyle CH3–", "Deux groupes amine –NH2", "Un groupe acide –COOH"], r: 2, e: "L’urée associe C, N, O et H avec deux groupes amine." },
      { t: 'qcm', q: "Quelle proposition distingue correctement liaison ionique et liaison covalente ?", c: ["La covalente se rompt dans l’eau, pas l’ionique", "Ionique : transfert total d’un électron ; covalente : mise en commun d’électrons", "Ionique : mise en commun d’électrons ; covalente : transfert total", "Les deux sont des liaisons faibles"], r: 1, e: "Les deux sont fortes ; c’est le composé ionique qui se sépare en ions dans l’eau." },
      { t: 'qcm', q: "Où se situe le sodium (Z = 11) dans le tableau périodique ?", c: ["Période 2, colonne 1", "Période 3, colonne 1", "Période 1, colonne 11", "Période 3, colonne 11"], r: 1, e: "11 électrons répartis sur 3 couches (période 3), 1 électron sur la couche externe (colonne 1)." }
    ],
    ouvertes: [
      { q: 'Définis un ion, puis distingue cation et anion avec un exemple chacun.', attendu: 'Un ion est un atome qui a perdu ou gagné un ou plusieurs électrons ; il n’est plus électriquement neutre. S’il perd des électrons, il devient positif : c’est un cation (Na+, Mg2+). S’il en gagne, il devient négatif : c’est un anion (Cl–).', cles: ['perdu ou gagné des électrons', 'non neutre', 'cation positif', 'anion négatif', 'exemple'] },
      { q: 'Cite les différents types de liaisons chimiques et classe-les selon leur force.', attendu: 'Liaisons fortes : covalente (mise en commun d’électrons, polaire ou apolaire ; triple > double > simple) et ionique (transfert total d’un électron, ex. NaCl). Liaisons faibles : liaison hydrogène (entre NH/OH et O/N, ex. ADN) et interactions de Van der Waals.', cles: ['covalente', 'ionique', 'hydrogène', 'Van der Waals', 'fortes', 'faibles'] }
    ]
  });

  /* ───────────── 01 · Biochimie (2) : éléments majeurs et minéraux ───────────── */
  IFSI.ifsi({ id: 'e-b1a-elements-mineraux', chapitre: CH, nom: 'Éléments majeurs, macroéléments et oligoéléments', icone: '🧂', couleur: '#6a4c93', lieu: 'Diététique',
    sources: ['Chimie du vivant : éléments majeurs du vivant (I. Forfar)', 'Chimie du vivant : constituants minéraux (I. Forfar)'],
    fiche: [
      'Les 4 éléments majeurs (O, C, H, N) font environ 96 % de la masse des éléments du vivant.',
      'Oxygène ≈ 65 %, carbone ≈ 18 %, hydrogène ≈ 9,5 %, azote ≈ 3,2 % de la masse corporelle.',
      'H+ : sa concentration fixe le pH des liquides du corps. L’azote est dans les protéines et acides nucléiques.',
      'Macroéléments : plus de 5 g dans le corps et besoins de plus de 50 mg/jour (Ca, P, K, Na, Mg, S, Cl).',
      'Calcium : minéral le plus abondant (1 000 à 1 500 g) ; os, dents, contraction musculaire, coagulation ; besoins ≈ 10 mg/kg/j.',
      'Manque de calcium : décalcification, ostéoporose, tétanie. Excès : calculs rénaux.',
      'Sodium : prépondérant dans le sang et le liquide extracellulaire ; équilibre hydrique et pression artérielle ; excès → HTA.',
      'Potassium : conduction nerveuse, contraction musculaire ; besoins 2 à 4 g/j ; carence → troubles neuromusculaires et cardiaques.',
      'Magnésium : besoins 5 à 7 mg/kg/j ; carence → crampes, tétanie, fatigue.',
      'Oligoéléments : très petites quantités (≈ 1 mg/kg) mais rôle essentiel ; toxiques à forte dose.',
      'Rôles des oligoéléments : cofacteurs d’enzymes, structure de vitamines, signaux hormonaux, défense, solidité des tissus.',
      'Fer : hémoglobine et myoglobine ; carence → anémie. Pertes plus fortes chez la femme réglée.',
      'Iode : hormones thyroïdiennes. Fluor : dents et os (carence → caries). Cobalt : vitamine B12.',
      'Cuivre : maladie de Menkès (déficit) et maladie de Wilson (accumulation).'
    ],
    fiche_complete: {
      essentiel: [
        '<b>O, C, H, N</b> = éléments majeurs, ≈ 96 % de la masse des éléments du vivant.',
        '<b>Macroéléments</b> : &gt; 5 g dans le corps et besoins &gt; 50 mg/j. <b>Oligoéléments</b> : ≈ 1 mg/kg.',
        'Le <b>calcium</b> est le minéral le plus abondant du corps.',
        'Un oligoélément essentiel est mortel en cas d’absence comme d’apport massif : <b>l’effet dépend de la dose</b>.'
      ],
      sections: [
        { h: 'Constituants de l’organisme', l: ['Constituants minéraux (inorganiques, en général sans liaison C-H) : sels, ions minéraux (Na+, K+, Cl–, Fe2+, Zn2+), eau.', 'Molécules organiques (biomolécules) : glucides, lipides, protéines, vitamines, acides nucléiques ; carbone lié à H, O, N.', 'Entrées et sorties de matière s’équilibrent ; les besoins varient selon l’âge (croissance, senior) et les événements (grossesse, maladie).'] },
        { h: 'Les éléments majeurs', tab: { h: ['Élément', 'Part de la masse', 'À savoir'], r: [
          ['Oxygène (O)', '≈ 65 %', 'Molécules organiques (glucose) et inorganiques (eau, O2, CO2)'],
          ['Carbone (C)', '≈ 18 %', 'Principal constituant des molécules organiques'],
          ['Hydrogène (H)', '≈ 9,5 %', 'Dans toutes les molécules organiques ; H+ fixe le pH'],
          ['Azote (N)', '≈ 3,2 %', 'Protéines et acides nucléiques (≈ 15 %), acides aminés']] } },
        { h: 'Les macroéléments', p: ['Présents sous forme de sels solides (Ca2+ des os), d’ions circulants (Na+, K+, Cl–) ou dans des molécules (P des lipides membranaires, S de l’insuline).'],
          tab: { h: ['Élément', 'Rôles', 'Sources', 'Déséquilibre'], r: [
            ['Calcium', 'Os, dents, contraction musculaire, influx nerveux, coagulation, cœur', 'Laitages, fromages à pâte dure, amandes, fruits secs', 'Déficit : ostéoporose, tétanie ; excès : calculs rénaux'],
            ['Phosphore', 'Minéralisation du squelette avec le Ca, pH sanguin, phosphates', 'Lait, viande, poisson, céréales, œufs', 'Déficit rare : déminéralisation, fourmillements'],
            ['Potassium', 'Métabolisme, pression artérielle, conduction nerveuse, contraction musculaire', 'Fruits secs, légumineuses, chocolat, bananes', 'Carence : troubles neuromusculaires, cardiaques, confusion'],
            ['Sodium', 'Liquides du corps, équilibre hydrique, pression artérielle, contraction du cœur', 'Sel, charcuterie, eaux minérales', 'Excès : HTA ; dilution par excès d’eau : chute de TA, malaise'],
            ['Magnésium', 'Contraction musculaire, coagulation, anticorps, enzymes, os', 'Céréales complètes, noix, chocolat, bananes', 'Carence : crampes, tétanie, fatigue ; excès : troubles cardiaques, hypotension'],
            ['Chlore', 'Suc gastrique', 'Sel de table', 'Carence : troubles digestifs, crampes, apathie'],
            ['Soufre', 'Métabolisme, immunité', 'Céréales, œufs, choux, ail, oignon', 'Carence : infections, cheveux et ongles abîmés']] } },
        { h: 'Les oligoéléments', p: ['Présents en très petites quantités (≈ 1 mg/kg). Un oligoélément est dit essentiel s’il est présent à concentration constante, si sa carence provoque des anomalies, et si son seul apport les prévient ou les guérit.'],
          l: ['Cofacteurs d’enzymes : ils accélèrent les réactions (un métal est en général spécifique d’une enzyme).', 'Structure de vitamines : le cobalt est dans la vitamine B12.', 'Signaux hormonaux : le zinc intervient dans le métabolisme de la testostérone.', 'Défense et lutte contre les radicaux libres : fer, zinc, sélénium.', 'Rôle structural : fluor de l’émail dentaire.'] },
        { h: 'Principaux oligoéléments', tab: { h: ['Oligoélément', 'Rôle', 'Carence'], r: [
          ['Fer', 'Hémoglobine, myoglobine, enzymes', 'Anémie'],
          ['Iode', 'Hormones thyroïdiennes', 'Insuffisance thyroïdienne, retard mental du nourrisson'],
          ['Fluor', 'Dents et os', 'Caries'],
          ['Zinc', 'Métabolisme, antioxydant, régulation des gènes', 'Fatigue, troubles du goût et de l’odorat, retard de croissance'],
          ['Cuivre', 'Métabolisme, immunité, os et cartilages', 'Anémie, ostéoporose'],
          ['Manganèse', 'Métabolisme', 'Hausse du cholestérol, intolérance au glucose'],
          ['Sélénium', 'Antioxydant, immunité, thyroïde', 'Rare']] } },
        { h: 'Toxicité : l’exemple du cuivre', def: [['Maladie de Menkès', 'déficit des enzymes dépendant du cuivre : apport de médicaments à base de cuivre'], ['Maladie de Wilson', 'accumulation de cuivre (défaut d’excrétion) : médicaments qui piègent le cuivre']] }
      ],
      chiffres: [['≈ 96 %', 'part de O, C, H, N'], ['≈ 65 %', 'oxygène dans la masse corporelle'], ['> 5 g et > 50 mg/j', 'seuils des macroéléments'], ['1 000 à 1 500 g', 'calcium chez l’adulte'], ['≈ 10 mg/kg/j', 'besoins en calcium'], ['2 à 4 g/j', 'besoins en potassium'], ['1 à 2 g/j', 'besoins en sodium'], ['5 à 7 mg/kg/j', 'besoins en magnésium'], ['≈ 30 g', 'magnésium chez l’adulte'], ['15 et 12 mg/j', 'besoins en zinc (homme, femme)']],
      pieges: [
        'Le minéral le plus abondant est le calcium, pas le sodium.',
        'Le sodium est surtout extracellulaire ; son excès augmente le risque d’HTA.',
        'Oligoélément ne veut pas dire inutile : petite quantité, rôle essentiel.',
        'Menkès = manque de cuivre ; Wilson = accumulation de cuivre.'
      ],
      retenir: [
        'O, C, H, N ≈ 96 %.',
        'Calcium : os, contraction, coagulation ; carence → ostéoporose, tétanie.',
        'Fer → anémie ; iode → thyroïde ; fluor → caries.',
        'Oligoéléments : cofacteurs d’enzymes, effet dépendant de la dose.'
      ],
      doutes: [
        'La diapositive « soufre et chlore » indique « 3e élément minéral le plus abondant » sans préciser lequel des deux : pas de question posée.'
      ]
    },
    questions: [
      { t: 'multi', q: 'Quels sont les 4 éléments majeurs du vivant ?', c: ['Oxygène', 'Carbone', 'Calcium', 'Hydrogène', 'Azote'], r: [0, 1, 3, 4], e: 'Ils font ≈ 96 % de la masse des éléments du vivant.' },
      { t: 'qcm', q: 'Quel élément représente environ 65 % de la masse corporelle ?', c: ['Le carbone', 'L’hydrogène', 'L’oxygène', 'L’azote'], r: 2, e: 'Carbone ≈ 18 %, hydrogène ≈ 9,5 %.' },
      { t: 'qcm', q: 'Quel ion détermine le pH des liquides de l’organisme ?', c: ['Na+', 'H+', 'K+', 'Cl–'], r: 1, e: "La concentration en H+ fixe le pH ; Na+, K+ et Cl– sont des électrolytes sans ce rôle." },
      { t: 'qcm', q: 'Un macroélément est présent dans le corps à plus de :', c: ['5 g', '1 mg', '500 g', '50 mg'], r: 0, e: 'Et ses besoins dépassent 50 mg par jour.' },
      { t: 'qcm', q: 'Quel est l’élément minéral le plus abondant de l’organisme ?', c: ['Le sodium', 'Le fer', 'Le potassium', 'Le calcium'], r: 3, e: '1 000 à 1 500 g chez l’adulte.' },
      { t: 'multi', q: 'Quels sont des rôles du calcium ?', c: ['Solidité des os et des dents', 'Coagulation sanguine', 'Synthèse des hormones thyroïdiennes', 'Contraction musculaire'], r: [0, 1, 3], e: 'La thyroïde dépend de l’iode.' },
      { t: 'qcm', q: 'Quelle complication peut entraîner un excès de calcium ?', c: ['Une anémie', 'Des calculs rénaux', 'Des caries', 'Une tétanie'], r: 1, e: 'La tétanie est liée au déficit.' },
      { t: 'qcm', q: 'Quel ion est prépondérant dans le sang et le liquide extracellulaire ?', c: ['Le sodium', 'Le potassium', 'Le magnésium', 'Le fer'], r: 0, e: "Le sodium est surtout extracellulaire ; le potassium intervient dans la conduction nerveuse et la contraction." },
      { t: 'vf', q: 'Un apport excessif de sodium augmente le risque d’hypertension artérielle.', r: true, e: "Son élimination ou sa rétention par le rein participe à la régulation de la pression artérielle." },
      { t: 'qcm', q: 'Quels sont les besoins quotidiens en potassium d’un adulte ?', c: ['10 mg', '2 à 4 g', '50 g', '100 mg'], r: 1, e: 'Plus élevés chez le sportif.' },
      { t: 'qcm', q: 'Quel macroélément entre dans la composition du suc gastrique ?', c: ['Le soufre', 'Le chlore', 'Le phosphore', 'Le calcium'], r: 1, e: 'Sous forme de Cl–.' },
      { t: 'multi', q: 'Quels signes évoquent une carence en magnésium ?', c: ['Crampes', 'Crise de tétanie', 'Fatigue', 'Calculs rénaux'], r: [0, 1, 2], e: "Les calculs rénaux sont liés à un excès de calcium, pas à une carence en magnésium." },
      { t: 'qcm', q: 'Quelle quantité approximative correspond à un oligoélément dans le corps ?', c: ['≈ 1 g/kg', '≈ 1 mg/kg', '≈ 5 g au total', '≈ 50 mg/kg'], r: 1, e: "≈ 1 mg/kg pour un oligoélément ; un macroélément dépasse 5 g dans le corps." },
      { t: 'qcm', q: 'Quelle est la conséquence d’une carence en fer ?', c: ['Une anémie', 'Des caries', 'Une insuffisance thyroïdienne', 'Une ostéoporose'], r: 0, e: 'Le fer compose l’hémoglobine.' },
      { t: 'qcm', q: 'Quel oligoélément est nécessaire à la synthèse des hormones thyroïdiennes ?', c: ['Le zinc', 'Le fluor', 'L’iode', 'Le cuivre'], r: 2, e: 'Carence : insuffisance thyroïdienne, retard mental du nourrisson.' },
      { t: 'qcm', q: 'Quel oligoélément entre dans la structure de la vitamine B12 ?', c: ['Le fer', 'Le cobalt', 'Le sélénium', 'Le manganèse'], r: 1, e: "Exemple de rôle structural des oligoéléments dans les vitamines." },
      { t: 'qcm', q: 'La maladie de Wilson correspond à :', c: ['Un déficit en fer', 'Une accumulation de cuivre', 'Un déficit en cuivre', 'Un excès d’iode'], r: 1, e: 'La maladie de Menkès est un déficit des enzymes cupro-dépendantes.' },
      { t: 'multi', q: 'Quels sont des rôles des oligoéléments ?', c: ['Cofacteurs d’enzymes', 'Structure de vitamines', 'Source principale d’énergie', 'Lutte contre les radicaux libres'], r: [0, 1, 3], e: "Les oligoéléments ne sont pas une source d’énergie ; ils sont cofacteurs, entrent dans des vitamines, des signaux hormonaux, la défense." },
      { t: 'vf', q: 'Un oligoélément essentiel peut être mortel aussi bien en cas d’absence que d’apport massif.', r: true, e: 'Son effet dépend de la dose.' },
      { t: 'qcm', q: 'Quel est le principal effet d’une carence en fluor ?', c: ['Une anémie', 'Une sensibilité accrue aux caries', 'Des crampes', 'Une confusion'], r: 1, e: "Le fluor compose l’émail (fluoroapatite) ; l’anémie relève du fer ou du cuivre." },
      { t: 'qcm', q: "Mme L., 78 ans, consomme très peu de laitages depuis des années et se fracture le col du fémur après une chute minime. Quel déséquilibre minéral est le plus probable ?", c: ["Un excès de magnésium", "Un déficit en calcium (décalcification, ostéoporose)", "Un excès de sodium", "Un déficit en iode"], r: 1, e: "Les laitages sont la source principale de calcium ; son déficit donne décalcification et ostéoporose." },
      { t: 'qcm', q: "Un patient a bu massivement de l’eau pure. Il présente un malaise, une chute de tension et des troubles de la coordination. Quel mécanisme le cours décrit-il ?", c: ["Un excès de potassium", "Un excès de calcium", "Une dilution du sodium", "Une carence en fer"], r: 2, e: "Le cours cite la carence en sodium par dilution (ingestion massive d’eau pure), pouvant aller jusqu’à la mort." },
      { t: 'qcm', q: "Une jeune femme aux règles abondantes présente une anémie. Quel oligoélément est en cause en premier lieu ?", c: ["Le sélénium", "Le fer", "Le fluor", "Le manganèse"], r: 1, e: "Les pertes en fer sont plus fortes au moment des menstruations ; le fer compose l’hémoglobine. Le cuivre peut aussi donner une anémie, mais le contexte oriente vers le fer." },
      { t: 'qcm', q: "Un nourrisson vit dans une région où l’alimentation est très pauvre en iode. Quel est le risque ?", c: ["Calculs rénaux", "Insuffisance thyroïdienne et retard mental", "Intolérance au glucose", "Ostéoporose"], r: 1, e: "L’iode sert à la synthèse des hormones thyroïdiennes ; sa carence chez le nourrisson entraîne un retard mental." },
      { t: 'multi', q: "Quels sont les rôles du sodium selon le cours ?", c: ["Régulation de la pression artérielle par élimination ou rétention rénale", "Équilibre hydrique de l’organisme", "Synthèse des hormones thyroïdiennes", "Composition des liquides (plasma, larmes, sueur)", "Composition du suc gastrique"], r: [0, 1, 3], e: "Le suc gastrique dépend du chlore ; la thyroïde de l’iode. Le sodium intervient aussi dans la contraction musculaire, dont le cœur." },
      { t: 'qcm', q: "Laquelle de ces propositions sur le potassium est FAUSSE ?", c: ["C’est le minéral le plus abondant du corps", "Il est éliminé par voie urinaire", "Il intervient dans la conduction nerveuse", "Ses besoins sont de 2 à 4 g par jour"], r: 0, e: "Le minéral le plus abondant est le calcium (1 000 à 1 500 g)." },
      { t: 'qcm', q: "Quels sont les besoins quotidiens en calcium selon le cours ?", c: ["≈ 5 à 7 mg/kg/j", "≈ 50 mg/kg/j", "≈ 1 mg/kg/j", "≈ 10 mg/kg/j"], r: 3, e: "5 à 7 mg/kg/j correspond au magnésium ; ≈ 1 mg/kg est la quantité des oligoéléments dans le corps." },
      { t: 'qcm', q: "Quels sont les besoins quotidiens en magnésium chez l’adulte ?", c: ["1 à 2 g/j", "5 à 7 mg/kg/j", "2 à 4 g/j", "10 mg/kg/j"], r: 1, e: "1 à 2 g/j = sodium ; 10 mg/kg/j = calcium ; 2 à 4 g/j = potassium." },
      { t: 'qcm', q: "Quels sont les besoins quotidiens en sodium ?", c: ["10 mg/kg/j", "15 mg/j", "2 à 4 g/j", "1 à 2 g/j"], r: 3, e: "L’alimentation apporte souvent bien plus que ces besoins réels. 2 à 4 g/j = potassium ; 15 mg/j = zinc chez l’homme." },
      { t: 'qcm', q: "Quelle quantité de calcium contient le corps d’un adulte ?", c: ["1 000 à 1 500 g", "100 à 150 g", "5 g", "30 g"], r: 0, e: "≈ 30 g correspond au magnésium ; 5 g est le seuil minimal d’un macroélément." },
      { t: 'qcm', q: "Quelle part de la masse corporelle représente l’azote ?", c: ["≈ 3,2 %", "≈ 18 %", "≈ 65 %", "≈ 9,5 %"], r: 0, e: "9,5 % = hydrogène ; 18 % = carbone ; 65 % = oxygène." },
      { t: 'multi', q: "Quels critères définissent un oligoélément essentiel ?", c: ["Il est présent à plus de 5 g dans le corps", "Il est présent dans les tissus à concentration relativement constante", "L’apport du seul élément prévient ou guérit ces troubles", "Il est sans toxicité à forte dose", "Sa carence provoque des anomalies structurelles et physiologiques"], r: [1, 2, 4], e: "Plus de 5 g définit un macroélément ; tous les oligoéléments sont toxiques à dose trop élevée." },
      { t: 'qcm', q: "Quel traitement reçoit un patient atteint de maladie de Wilson ?", c: ["Une supplémentation en zinc et sélénium", "Des médicaments à base de cuivre", "Des médicaments qui piègent le cuivre en excès", "Une supplémentation en fer"], r: 2, e: "Wilson = accumulation de cuivre (défaut d’excrétion). Les médicaments à base de cuivre traitent la maladie de Menkès (déficit)." },
      { t: 'qcm', q: "Comment un oligoélément agit-il comme cofacteur d’enzyme ?", c: ["Il détruit l’enzyme après la réaction", "Il se lie à l’enzyme, change sa forme et accélère la réaction", "Il fournit l’énergie de la réaction", "Il remplace l’enzyme absente"], r: 1, e: "Sa seule présence permet des réactions plus rapides ; un métal est en général spécifique d’une enzyme." },
      { t: 'multi', q: "Quels oligoéléments le cours cite-t-il pour la défense de l’organisme ?", c: ["Fluor", "Sélénium", "Fer", "Zinc", "Iode"], r: [1, 2, 3], e: "Le fluor a un rôle structural (émail) ; l’iode sert aux hormones thyroïdiennes." },
      { t: 'qcm', q: "Laquelle de ces propositions sur les macroéléments est FAUSSE ?", c: ["Na+, K+ et Cl– circulent sous forme d’ions", "Le phosphore est absent des membranes cellulaires", "Le calcium des os est présent sous forme de sels solides", "Le soufre entre dans la composition de l’insuline"], r: 1, e: "Le phosphore est associé aux lipides des membranes cellulaires." },
      { t: 'qcm', q: "Quels signes évoquent un excès de magnésium ?", c: ["Crampes et crise de tétanie", "Fatigue et troubles du goût", "Troubles cardiaques, baisse de la tension artérielle, nausées", "Calculs rénaux"], r: 2, e: "Crampes et tétanie sont des signes de carence en magnésium ; les calculs rénaux sont liés à l’excès de calcium." },
      { t: 'qcm', q: "Quels signes évoquent une carence en zinc ?", c: ["Troubles du goût et de l’odorat, retard de croissance, baisse de l’immunité", "Hausse du cholestérol, intolérance au glucose", "Insuffisance thyroïdienne", "Anémie et ostéoporose"], r: 0, e: "Anémie + ostéoporose = cuivre ; cholestérol + intolérance au glucose = manganèse." },
      { t: 'qcm', q: "Laquelle n’est PAS un rôle du phosphore selon le cours ?", c: ["La synthèse des hormones thyroïdiennes", "La minéralisation du squelette avec le calcium", "Le maintien du pH sanguin", "La constitution des cellules"], r: 0, e: "Les hormones thyroïdiennes dépendent de l’iode." },
      { t: 'qcm', q: "Le chlore manque. Quels signes le cours décrit-il ?", c: ["Cheveux et ongles abîmés, infections", "Caries", "Troubles digestifs, crampes musculaires, apathie", "Anémie"], r: 2, e: "Cheveux et ongles abîmés, vulnérabilité aux infections : carence en soufre." }
    ],
    ouvertes: [
      { q: 'Distingue macroéléments et oligoéléments et donne deux exemples de chaque.', attendu: 'Les macroéléments sont présents à plus de 5 g dans le corps avec des besoins de plus de 50 mg/j (calcium, sodium, potassium, magnésium, phosphore, soufre, chlore). Les oligoéléments sont en très petites quantités (≈ 1 mg/kg) mais ont un rôle essentiel, souvent de cofacteurs d’enzymes (fer, iode, zinc, fluor, cuivre, sélénium).', cles: ['plus de 5 g', '50 mg par jour', '1 mg/kg', 'rôle essentiel', 'exemples'] },
      { q: 'Présente le calcium : rôles, sources, besoins et déséquilibres.', attendu: 'Minéral le plus abondant (1 000 à 1 500 g), sous forme Ca2+. Rôles : os et dents, contraction musculaire, influx nerveux, coagulation, cœur. Sources : laitages, fromages à pâte dure, amandes, fruits secs. Besoins ≈ 10 mg/kg/j ; pertes par urine, selles, sueur. Déficit : décalcification, ostéoporose, tétanie, troubles neurologiques ; excès : calculs rénaux.', cles: ['os et dents', 'contraction musculaire', 'coagulation', 'laitages', '10 mg/kg/j', 'ostéoporose', 'calculs rénaux'] }
    ]
  });

  /* ───────────── 03 · Tissus (1) : épithéliums et tissus conjonctifs ───────────── */
  IFSI.ifsi({ id: 'e-b1a-epitheliums-conjonctifs', chapitre: CH, nom: 'Tissus épithéliaux et conjonctifs', icone: '🧫', couleur: '#2a9d8f', lieu: 'Histologie',
    sources: ['Tissus épithéliaux (S. Poglio)', 'Tissus conjonctifs, plan et objectifs, parties 1 et 2 (S. Poglio)'],
    fiche: [
      'Quatre grands types de tissus : épithélial, conjonctif, musculaire, nerveux.',
      'L’épithélium repose sur une lame basale, au-dessus d’un tissu conjonctif ; il n’est pas vascularisé.',
      'Épithélium de revêtement : cellules jointives qui bordent une surface ou une cavité et protègent.',
      'On le nomme selon la forme des cellules (pavimenteux, cubique, prismatique) et le nombre de couches (simple, pseudostratifié, stratifié).',
      'Épiderme : pluristratifié pavimenteux kératinisé. Endothélium : pavimenteux simple. Trachée : pseudostratifié prismatique cilié.',
      'Glande exocrine : sécrétion vers l’extérieur ou par un canal. Endocrine : hormones dans le sang. Mixte : pancréas.',
      'Mucoviscidose : mutation (chromosome 7), mucus visqueux qui favorise les infections respiratoires.',
      'Tissu conjonctif : cellules + matrice extracellulaire (fibres, substance fondamentale, eau) ; vascularisé et innervé.',
      'Fibroblaste : cellule principale, fabrique la matrice. Fibrocyte : fibroblaste au repos.',
      'Fibres : collagène (≈ 25 % de la masse du corps) et fibres élastiques (élastine).',
      'Acide hyaluronique : grand GAG qui retient l’eau et hydrate les tissus.',
      'Tissu adipeux blanc : stockage d’énergie, protection, rôle endocrine. Brun : production de chaleur (nouveau-né).',
      'Sang : tissu conjonctif à matrice liquide (≈ 5 L chez l’adulte). La lymphe est un filtrat du plasma.',
      'Os : ostéoblastes (construisent), ostéoclastes (détruisent), ostéocytes (ostéoblastes emmurés).'
    ],
    fiche_complete: {
      essentiel: [
        'L’épithélium <b>n’est pas vascularisé</b> : il repose sur une lame basale et se nourrit grâce au tissu conjonctif sous-jacent.',
        'Un épithélium se nomme par le <b>nombre de couches</b> + la <b>forme des cellules superficielles</b> (+ kératinisé, cilié…).',
        'Le tissu conjonctif = <b>cellules + matrice extracellulaire</b> (fibres + substance fondamentale).',
        'Os : <b>ostéoblaste bâtit, ostéoclaste casse</b>, ostéocyte = ostéoblaste piégé dans sa matrice.'
      ],
      sections: [
        { h: 'Niveaux et types de tissus', l: ['Corps → systèmes → organes → tissus → cellules.', 'Tissus : épithélial, nerveux, musculaire et conjonctifs (commun ; spécialisés : adipeux, osseux, cartilagineux, sanguin).'] },
        { h: 'Épithéliums de revêtement', p: ['Ils bordent la surface du corps, une cavité ou une lumière. Les cellules sont jointives, séparées par un fin espace intercellulaire. Ils protègent les tissus sous-jacents.'],
          tab: { h: ['Critère', 'Possibilités'], r: [
            ['Forme des cellules superficielles', 'Pavimenteux (aplaties), cubique (aussi hautes que larges), prismatique ou cylindrique (plus hautes que larges)'],
            ['Nombre de couches', 'Simple (1 couche), pseudostratifié (toutes les cellules touchent la lame basale), stratifié (bistratifié = 2, pluristratifié > 2)'],
            ['Différenciations', 'Cils, microvillosités, replis basaux (tubes rénaux), kératinisation (peau)']] },
          l: ['Épiderme : pluristratifié pavimenteux kératinisé.', 'Épithélium vaginal : stratifié non kératinisé.', 'Épithélium trachéal : pseudostratifié prismatique cilié.', 'Endothélium (vaisseaux) : pavimenteux simple ; mésothélium : cavités comme le péricarde.'] },
        { h: 'Pathologie de l’épiderme : le carcinome épidermoïde', p: ['Cancer par prolifération anormale et locale de cellules immatures de l’épiderme. Facteurs de risque : soleil chronique, radiothérapie, cicatrices et inflammations chroniques, papillomavirus (régions génitales). Lésion infiltrée, souvent un nodule qui peut s’ulcérer.'] },
        { h: 'Épithéliums glandulaires', def: [['Glande exocrine', 'sécrétion déversée dans le milieu extérieur, directement ou par un canal excréteur (glande salivaire)'], ['Glande endocrine', 'hormone déversée dans le sang (ou la lymphe) via des capillaires ; elle a perdu son lien avec l’épithélium d’origine'], ['Glande mixte', 'exocrine et endocrine : le pancréas (acini → sucs digestifs ; îlots de Langerhans → insuline et glucagon)']],
          l: ['Formes exocrines : acineuse (grain de raisin, pancréas), tubuleuse (intestin, estomac), alvéolaire (glandes sébacées).', 'Sécrétion muqueuse (mucus : voies respiratoires, digestives, génitales), séreuse (protéines : parotide, glandes lacrymales, pancréas exocrine), mixte (certaines salivaires), lipidique (sébacées).', 'Cellule caliciforme : cellule à mucus isolée de l’intestin et des voies respiratoires.', 'Formes endocrines : folliculaire (thyroïde), fasciculée (corticosurrénale), réticulée (médullosurrénale).'],
          note: 'Mucoviscidose : mutation d’un gène du chromosome 7 ; mouvements d’ions et d’eau altérés, mucus visqueux qui s’accumule dans les voies respiratoires et favorise les infections.' },
        { h: 'Le tissu conjonctif : composition', l: ['Cellules non obligatoirement jointives ni polarisées.', 'Matrice extracellulaire (MEC, « ciment intercellulaire ») : fibres, substance fondamentale, eau.', 'En général vascularisé et innervé ; charpente des organes, relie les tissus, voie de passage des vaisseaux et nerfs.'],
          tab: { h: ['Cellules', 'Exemples', 'Rôle'], r: [
            ['Résidentes', 'Fibroblastes, fibrocytes, adipocytes, chondrocytes, ostéocytes', 'Fabriquent et entretiennent le tissu'],
            ['Mobiles', 'Macrophages, mastocytes, lymphocytes, polynucléaires, cellules dendritiques', 'Issues du sang, défense et réparation, infiltrent lors de l’inflammation']] },
          note: 'Fibroblaste = forme active qui synthétise la MEC ; fibrocyte = forme au repos, qui peut redevenir fibroblaste pour réparer un tissu.' },
        { h: 'La matrice extracellulaire', def: [['Collagène', 'fibres protéiques insolubles, ≈ 25 % de la masse du corps, plus de 20 types'], ['Fibres élastiques', 'élastine : reviennent à leur forme après déformation (poumons, vaisseaux, peau)'], ['GAG', 'longues chaînes de disaccharides répétés, non ramifiées'], ['Acide hyaluronique', 'très grand GAG non sulfaté, jamais lié à une protéine ; retient l’eau'], ['Protéoglycanes', 'noyau protéique + GAG ; retiennent l’eau, fixent des molécules'], ['Protéines d’adhérence', 'laminine, fibronectine : accrochent les cellules à la MEC']],
          p: ['La substance fondamentale est un gel hydrophile, transparent au microscope, entre cellules et fibres.'] },
        { h: 'Tissus conjonctifs communs', tab: { h: ['Type', 'Composition', 'Exemples'], r: [
          ['Lâche (aréolaire)', 'Substance fondamentale ++++, peu de fibres', 'Derme superficiel, muqueuses, vaisseaux'],
          ['Lâche muqueux', 'Riche en substance fondamentale', 'Cordon ombilical'],
          ['Dense fibreux', 'Collagène ++++', 'Derme moyen, périoste, tendons, ligaments, aponévroses'],
          ['Dense élastique', 'Fibres élastiques ++++', 'Paroi des artères'],
          ['Dense cellulaire', 'Cellules ++++', 'Endomètre'],
          ['Réticulaire', 'Réticuline (collagène en réseau)', 'Moelle osseuse, ganglions, tissu adipeux']] } },
        { h: 'Tissus conjonctifs spécialisés', l: ['Cartilage : matrice solide non minéralisée. Os : matrice solide minéralisée.', 'Tissu adipeux : 15 à 20 % de la masse chez l’homme, 20 à 25 % chez la femme. Blanc (uniloculaire) : réserve d’énergie (triglycérides), protection, sécrétion d’hormones. Brun (multiloculaire, interscapulaire chez le nouveau-né) : production de chaleur.', 'Sang : cellules + plasma (albumine, fibrinogène, immunoglobulines, lipides, hormones, vitamines, sels) ; ≈ 5 L chez l’adulte.', 'Lymphe : filtrat du plasma, jaunâtre (eau, protéines, graisses absorbées, globules blancs) ; filtrée par les ganglions ; circule grâce aux muscles et à la respiration.'] },
        { h: 'Le tissu osseux', l: ['Fonctions : mécanique (locomotion), protection (thorax, système nerveux, moelle), métabolique (réserve de calcium et phosphate).', 'Matrice minéralisée : rigide, solide, opaque aux rayons X.', 'Ostéoblastes : fabriquent la matrice ; ostéoclastes : détruisent l’os ; ostéocytes : ostéoblastes piégés dans la matrice.', 'Équilibre formation/destruction : ostéopétrose (« os de marbre ») d’un côté, ostéoporose (os fragile, fractures du sujet âgé) de l’autre.'] }
      ],
      chiffres: [['≈ 25 %', 'part du collagène dans la masse du corps'], ['≈ 5 L', 'volume de sang de l’adulte'], ['15-20 % / 20-25 %', 'tissu adipeux chez l’homme / la femme']],
      pieges: [
        'Pseudostratifié : semble avoir plusieurs couches, mais toutes les cellules touchent la lame basale.',
        'L’épithélium n’est pas vascularisé ; le tissu conjonctif l’est.',
        'Fibrocyte = fibroblaste au repos, pas une autre lignée.',
        'Ostéoblaste construit ; ostéoclaste détruit.',
        'Glande endocrine = sang ; exocrine = extérieur ou canal.'
      ],
      retenir: [
        'Nom d’un épithélium : couches + forme + particularité.',
        'Pancréas = glande mixte.',
        'Tissu conjonctif = cellules + fibres + substance fondamentale.',
        'Adipeux blanc = réserve ; brun = chaleur.',
        'Ostéoporose = fragilisation de l’os.'
      ],
      doutes: [
        'Le support associe « cils » à l’épithélium intestinal et « microvillosités » à l’épithélium respiratoire, alors qu’il décrit ensuite la trachée comme ciliée : l’association semble inversée (légendes d’images) ; aucune question sur ce point.',
        'Le classement des tissus denses fibreux « orienté : derme moyen, périoste » / « non orienté : ligaments, tendons » paraît inversé dans le texte extrait ; aucune question sur l’orientation.',
        'Le tissu adipeux brun est décrit comme produisant de la chaleur « sous forme d’ATP » : formulation ambiguë, non reprise.'
      ]
    },
    questions: [
      { t: 'vf', q: 'L’épithélium est un tissu vascularisé.', r: false, e: 'Il repose sur une lame basale au-dessus d’un tissu conjonctif vascularisé.' },
      { t: 'qcm', q: 'Sur quoi repose un épithélium ?', c: ['Une lame basale', 'Un os', 'Un muscle lisse', 'Une capsule'], r: 0, e: 'Sous la lame basale se trouve le tissu conjonctif (chorion).' },
      { t: 'qcm', q: 'Un épithélium dont les cellules sont plus hautes que larges est dit :', c: ['Pavimenteux', 'Cubique', 'Prismatique (cylindrique)', 'Kératinisé'], r: 2, e: 'Pavimenteux = aplaties ; cubique = aussi hautes que larges.' },
      { t: 'qcm', q: 'Qu’est-ce qu’un épithélium pseudostratifié ?', c: ['Un épithélium à 2 couches', 'Un épithélium qui paraît stratifié mais dont toutes les cellules touchent la lame basale', 'Un épithélium kératinisé', 'Un épithélium sans lame basale'], r: 1, e: "Visuellement stratifié, mais toutes les cellules sont en contact avec la lame basale (ex. trachée)." },
      { t: 'qcm', q: 'Comment qualifie-t-on l’épiderme ?', c: ['Pavimenteux simple', 'Pseudostratifié prismatique cilié', 'Cubique simple', 'Pluristratifié pavimenteux kératinisé'], r: 3, e: "Plusieurs couches, cellules superficielles aplaties, couche cornée en surface." },
      { t: 'qcm', q: 'Comment qualifie-t-on l’endothélium des vaisseaux ?', c: ['Pavimenteux simple', 'Pluristratifié kératinisé', 'Prismatique cilié', 'Cubique stratifié'], r: 0, e: "Une seule couche de cellules aplaties qui borde la cavité cardiovasculaire." },
      { t: 'qcm', q: 'Une glande qui déverse son produit dans le sang est une glande :', c: ['Exocrine', 'Endocrine', 'Sébacée', 'Muqueuse'], r: 1, e: 'Ex. : hormones.' },
      { t: 'qcm', q: 'Quel organe est l’exemple de glande mixte du cours ?', c: ['La thyroïde', 'La glande salivaire', 'Le pancréas', 'La glande sébacée'], r: 2, e: 'Acini exocrines, îlots de Langerhans endocrines.' },
      { t: 'qcm', q: 'Quelle est la cause de la mucoviscidose ?', c: ['Une infection virale', 'Une mutation d’un gène du chromosome 7', 'Un excès de calcium', 'Un cancer de l’épiderme'], r: 1, e: 'Le mucus devient visqueux et favorise les infections.' },
      { t: 'multi', q: 'Quels sont des facteurs de risque du carcinome épidermoïde ?', c: ['Expositions solaires chroniques', 'Antécédents de radiothérapie', 'Infections à papillomavirus', 'Carence en iode'], r: [0, 1, 2], e: 'Aussi : cicatrices et inflammations chroniques.' },
      { t: 'qcm', q: 'Quelle est la cellule principale du tissu conjonctif, qui fabrique la matrice ?', c: ['Le mastocyte', 'Le macrophage', 'Le fibroblaste', 'L’adipocyte'], r: 2, e: 'Le fibrocyte est sa forme au repos.' },
      { t: 'multi', q: 'Que contient la matrice extracellulaire ?', c: ['Des fibres', 'De la substance fondamentale', 'De l’eau', 'Une lame basale kératinisée'], r: [0, 1, 2], e: "La lame basale sépare l’épithélium du tissu conjonctif ; elle ne fait pas partie de la MEC décrite." },
      { t: 'qcm', q: 'Quelle part de la masse du corps représente le collagène ?', c: ['≈ 5 %', '≈ 25 %', '≈ 50 %', '≈ 75 %'], r: 1, e: "Plus de 20 types de collagène ; leur disposition suit les forces exercées sur le tissu." },
      { t: 'qcm', q: 'Quelle molécule de la substance fondamentale retient l’eau et hydrate la peau ?', c: ['L’acide hyaluronique', 'L’élastine', 'La laminine', 'Le collagène'], r: 0, e: 'Utilisée en cosmétologie.' },
      { t: 'multi', q: 'Quelles cellules sont des cellules mobiles du tissu conjonctif ?', c: ['Macrophages', 'Mastocytes', 'Fibroblastes', 'Lymphocytes'], r: [0, 1, 3], e: 'Elles viennent du sang.' },
      { t: 'qcm', q: 'Quel est le rôle du tissu adipeux brun ?', c: ['Stocker les triglycérides à long terme', 'Produire de la chaleur', 'Fabriquer du collagène', 'Produire de la lymphe'], r: 1, e: 'Présent chez le nouveau-né.' },
      { t: 'qcm', q: 'Quel est le volume moyen de sang chez l’adulte ?', c: ['≈ 1 L', '≈ 3 L', '≈ 5 L', '≈ 10 L'], r: 2, e: "Le sang est un tissu conjonctif spécialisé à matrice liquide (plasma)." },
      { t: 'qcm', q: 'Quelle cellule détruit l’os ?', c: ['L’ostéoblaste', 'L’ostéocyte', 'Le chondrocyte', 'L’ostéoclaste'], r: 3, e: 'L’ostéoblaste construit.' },
      { t: 'vf', q: 'La lymphe est un filtrat du plasma, filtré par les ganglions.', r: true, e: "Elle contient eau, protéines, graisses absorbées et globules blancs ; elle circule grâce aux muscles et à la respiration." },
      { t: 'qcm', q: 'Quel tissu conjonctif est riche en fibres élastiques ?', c: ['La paroi des artères', 'Le cordon ombilical', 'L’endomètre', 'La moelle osseuse'], r: 0, e: 'Tissu conjonctif dense élastique.' },
      { t: 'multi', q: "Lesquels sont des tissus conjonctifs spécialisés ?", c: ["Tissu osseux", "Tissu adipeux", "Tissu épithélial", "Tissu sanguin", "Tissu cartilagineux"], r: [0, 1, 3, 4], e: "L’épithélium est un tissu à part entière, non conjonctif." },
      { t: 'qcm', q: "Laquelle de ces propositions sur l’épithélium est FAUSSE ?", c: ["Il est richement vascularisé", "Ses cellules de revêtement sont jointives", "Il repose sur une lame basale", "Sous la lame basale se trouve un tissu conjonctif"], r: 0, e: "L’épithélium n’est pas vascularisé : c’est le tissu conjonctif sous-jacent qui l’est." },
      { t: 'qcm', q: "Un épithélium formé d’une seule couche de cellules aplaties se nomme :", c: ["Pavimenteux simple", "Pavimenteux stratifié", "Prismatique pseudostratifié", "Cubique simple"], r: 0, e: "Une couche = simple ; cellules aplaties = pavimenteux. C’est le cas de l’endothélium." },
      { t: 'qcm', q: "Sur une coupe, tu observes plusieurs couches de cellules, des cellules superficielles aplaties et une couche cornée en surface. De quel épithélium s’agit-il ?", c: ["Pluristratifié pavimenteux kératinisé (épiderme)", "Pavimenteux simple", "Stratifié non kératinisé (épithélium vaginal)", "Pseudostratifié prismatique cilié"], r: 0, e: "La couche cornée signe la kératinisation : c’est l’épiderme. L’épithélium vaginal est stratifié non kératinisé." },
      { t: 'qcm', q: "Qu’est-ce qui distingue l’épithélium vaginal de l’épiderme ?", c: ["Les deux sont kératinisés", "Le vaginal est non kératinisé, l’épiderme est kératinisé", "Le vaginal est simple, l’épiderme stratifié", "Le vaginal est pseudostratifié cilié"], r: 1, e: "Les deux sont stratifiés ; seule la kératinisation (couche cornée) les distingue." },
      { t: 'qcm', q: "M. R., 70 ans, ancien agriculteur très exposé au soleil, présente sur le visage un nodule infiltré qui s’ulcère. Que suspectes-tu d’après le cours ?", c: ["Une ostéopétrose", "Une hypertrophie de glande sébacée", "Une mucoviscidose", "Un carcinome épidermoïde"], r: 3, e: "Prolifération anormale de cellules immatures de l’épiderme ; facteur de risque principal : exposition solaire chronique." },
      { t: 'multi', q: "Dans la mucoviscidose, quelles propositions sont exactes ?", c: ["Le mucus devient plus visqueux", "Elle est due à une mutation du chromosome 21", "Ce mucus favorise les infections", "Le mucus s’accumule dans les voies respiratoires", "Les mouvements ioniques et hydriques des cellules épithéliales sont altérés"], r: [0, 2, 3, 4], e: "Le gène muté est porté par le chromosome 7." },
      { t: 'qcm', q: "Au cours de sa formation, une glande endocrine :", c: ["Garde un canal excréteur vers la surface", "N’a aucune origine épithéliale", "Perd sa connexion avec l’épithélium d’origine", "Déverse ses produits dans la lumière digestive"], r: 2, e: "Elle déverse ses hormones directement dans le sang ou la lymphe, sans canal." },
      { t: 'qcm', q: "La corticosurrénale est une glande endocrine de type :", c: ["Fasciculée", "Acineuse", "Folliculaire", "Réticulée"], r: 0, e: "Thyroïde = folliculaire ; médullosurrénale = réticulée ; acineuse = forme exocrine (pancréas)." },
      { t: 'multi', q: "Quelles glandes sont de nature séreuse (sécrétion protéique) ?", c: ["Les glandes lacrymales", "Les glandes sébacées", "Le pancréas exocrine", "La parotide", "Les cellules caliciformes"], r: [0, 2, 3], e: "Les glandes sébacées sécrètent des lipides ; les cellules caliciformes du mucus." },
      { t: 'qcm', q: "Qu’est-ce qu’une cellule caliciforme ?", c: ["Une cellule ciliée de la trachée", "Une cellule à mucus isolée de l’intestin et de l’épithélium respiratoire", "Une cellule endocrine des îlots de Langerhans", "Une cellule glandulaire de la glande sébacée"], r: 1, e: "C’est un exemple d’épithélium de revêtement à fonction glandulaire." },
      { t: 'qcm', q: "Les îlots de Langerhans du pancréas produisent :", c: ["Le mucus intestinal", "Les enzymes digestives, déversées dans le tube digestif", "L’insuline et le glucagon, déversés dans le sang", "Le suc gastrique"], r: 2, e: "Les acini (partie exocrine) produisent les enzymes digestives." },
      { t: 'qcm', q: "Après une plaie, quelles cellules du tissu conjonctif se réactivent pour réparer la matrice ?", c: ["Les chondrocytes", "Les ostéoclastes", "Les fibrocytes, qui redeviennent fibroblastes", "Les adipocytes"], r: 2, e: "Le fibrocyte est un fibroblaste au repos ; il se différencie en fibroblaste actif en cas de réparation tissulaire." },
      { t: 'qcm', q: "Laquelle de ces propositions sur l’acide hyaluronique est FAUSSE ?", c: ["Il est sulfaté et lié à un noyau protéique", "Il permet le complexage des protéoglycanes", "Il favorise la rétention d’eau", "C’est un très grand GAG"], r: 0, e: "L’acide hyaluronique n’est jamais relié à un corps protéique et ne contient pas de sulfate." },
      { t: 'qcm', q: "Quelles sont les protéines d’adhérence de la matrice extracellulaire ?", c: ["L’actine et la myosine", "La laminine et la fibronectine", "L’albumine et le fibrinogène", "Le collagène et l’élastine"], r: 1, e: "Collagène et élastine sont des protéines fibreuses ; albumine et fibrinogène sont plasmatiques." },
      { t: 'multi', q: "Où les fibres élastiques sont-elles particulièrement utiles selon le cours ?", c: ["Tendons", "Parois vasculaires", "Parois pulmonaires", "Cordon ombilical", "Peau"], r: [1, 2, 4], e: "Ces tissus subissent des déformations régulières. Les tendons sont riches en collagène ; le cordon ombilical est un tissu lâche muqueux." },
      { t: 'qcm', q: "Laquelle de ces propositions sur les tissus adipeux est FAUSSE ?", c: ["Le tissu adipeux blanc a un rôle endocrine", "Le tissu adipeux brun est la principale réserve énergétique de l’adulte", "Le tissu adipeux blanc stocke l’énergie sous forme de triglycérides", "Le tissu adipeux brun est multiloculaire, riche en mitochondries"], r: 1, e: "Le brun produit de la chaleur (surtout chez le nouveau-né) ; la réserve d’énergie est le rôle du blanc." },
      { t: 'qcm', q: "Quelle part de la masse corporelle représente le tissu adipeux chez la femme ?", c: ["5 à 10 %", "20 à 25 %", "15 à 20 %", "30 à 35 %"], r: 1, e: "15 à 20 % chez l’homme ; la répartition varie avec l’âge, le sexe et l’activité physique." },
      { t: 'qcm', q: "Mme Z., 80 ans, se fracture une vertèbre après une chute minime. Quel déséquilibre osseux le cours associe-t-il à cette situation ?", c: ["Ostéopétrose : « os de marbre »", "Ostéoporose : la destruction l’emporte, l’os se fragilise", "Excès de tissu adipeux brun", "Défaut de lame basale"], r: 1, e: "L’ostéoporose touche le sujet âgé (vertèbres, fémur). L’ostéopétrose donne fractures et insuffisance médullaire par excès d’os." },
      { t: 'qcm', q: "Où trouve-t-on du tissu conjonctif réticulaire ?", c: ["Paroi des artères", "Endomètre", "Moelle osseuse, ganglions, tissu adipeux", "Cordon ombilical"], r: 2, e: "Artères = dense élastique ; endomètre = dense cellulaire ; cordon = lâche muqueux." }
    ],
    ouvertes: [
      { q: 'Comment classe-t-on les épithéliums de revêtement ? Donne deux exemples nommés.', attendu: 'On les classe selon la forme des cellules superficielles (pavimenteux, cubique, prismatique), le nombre de couches (simple, pseudostratifié, stratifié) et les différenciations (cils, microvillosités, kératine). Ex. : l’épiderme est pluristratifié pavimenteux kératinisé ; l’épithélium trachéal est pseudostratifié prismatique cilié ; l’endothélium est pavimenteux simple.', cles: ['forme des cellules', 'nombre de couches', 'différenciations', 'épiderme', 'pluristratifié pavimenteux kératinisé'] },
      { q: 'Décris la composition d’un tissu conjonctif.', attendu: 'Il associe des cellules et une matrice extracellulaire. Cellules résidentes (fibroblastes qui fabriquent la matrice, fibrocytes, adipocytes…) et mobiles venues du sang (macrophages, mastocytes, lymphocytes). La MEC comprend des fibres (collagène, élastiques), une substance fondamentale (gel de GAG, protéoglycanes, acide hyaluronique, protéines d’adhérence) et de l’eau. Il est en général vascularisé et innervé.', cles: ['cellules', 'matrice extracellulaire', 'fibroblaste', 'collagène', 'substance fondamentale', 'vascularisé'] }
    ]
  });

  /* ───────────── 03 · Tissus (2) : tissus nerveux et musculaires ───────────── */
  IFSI.ifsi({ id: 'e-b1a-tissus-nerveux-musculaires', chapitre: CH, nom: 'Tissus nerveux et musculaires', icone: '🧠', couleur: '#2a9d8f', lieu: 'Histologie',
    sources: ['Les tissus : tissu nerveux (F. Billet)', 'Les tissus : tissus musculaires (F. Billet)'],
    fiche: [
      'Tissu nerveux : neurones et cellules gliales (névroglie).',
      'Neurone : dendrites (reçoivent), corps cellulaire (intègre et produit), axone (propage le signal).',
      'Neurones sensitifs (afférents), moteurs (efférents, du SNC vers muscles et glandes), interneurones (dans le SNC).',
      'Cellules gliales du SNC : oligodendrocytes, astrocytes, microglie, épendymocytes. Du SNP : cellules de Schwann, cellules satellites.',
      'Myéline : 70 % lipides, 30 % protéines ; isole l’axone ; faite par les cellules de Schwann (SNP) et les oligodendrocytes (SNC).',
      'Un oligodendrocyte myélinise plusieurs axones ; une cellule de Schwann un seul segment d’axone.',
      'Plus une fibre est grosse et myélinisée, plus elle conduit vite (Aα : 70-120 m/s ; C amyélinique : < 2,3 m/s).',
      '3 tissus musculaires : squelettique, cardiaque, lisse.',
      'Squelettique : strié, volontaire, plusieurs noyaux par cellule.',
      'Sarcomère : unité contractile, entre deux lignes Z ; filaments fins (actine) et épais (myosine).',
      'Cardiaque : strié, involontaire, un noyau, disques intercalaires riches en jonctions communicantes.',
      'Lisse : non strié, involontaire, cellules fusiformes à un noyau ; calmoduline au lieu de tropomyosine.'
    ],
    fiche_complete: {
      essentiel: [
        'Le neurone reçoit par les <b>dendrites</b>, intègre dans le <b>corps cellulaire</b> et transmet par l’<b>axone</b>.',
        'La <b>myéline</b> vient des cellules de Schwann (SNP) et des oligodendrocytes (SNC).',
        'Squelettique : <b>strié, volontaire, plurinucléé</b>. Cardiaque : <b>strié, involontaire, 1 noyau</b>. Lisse : <b>non strié, involontaire, 1 noyau</b>.'
      ],
      sections: [
        { h: 'Le système nerveux', l: ['SN central : encéphale (cerveau, cervelet, tronc cérébral) et moelle épinière.', 'SN périphérique : nerfs périphériques.', 'Rôle : communication rapide et précise entre les parties du corps (homéostasie, mouvements, perceptions, mémoire…).'] },
        { h: 'Le neurone', def: [['Dendrites', 'reçoivent les signaux d’autres neurones et les conduisent au corps cellulaire'], ['Corps cellulaire', 'intègre les signaux entrants et produit les signaux sortants'], ['Axone', 'propage le signal vers d’autres cellules, jusqu’aux boutons terminaux']],
          tab: { h: ['Type', 'Forme habituelle', 'Rôle'], r: [
            ['Sensitif (afférent)', 'Unipolaire, corps dans les ganglions des nerfs', 'Transmet l’information d’un récepteur vers le SNC'],
            ['Moteur (efférent)', 'Multipolaire', 'Transmet l’influx du SNC vers muscles et glandes'],
            ['Interneurone', 'Multipolaire, dans le SNC', 'Relie réseaux afférent et efférent']] } },
        { h: 'Cellules gliales et myéline', tab: { h: ['Localisation', 'Cellules gliales'], r: [['SNC', 'Oligodendrocytes, astrocytes, cellules microgliales, épendymocytes'], ['SNP', 'Cellules de Schwann, cellules satellites']] },
          l: ['Myéline : substance blanche, 70 % lipides et 30 % protéines, gaine qui protège et isole électriquement l’axone.', 'Interruptions de la gaine : nœuds de Ranvier.', 'Certaines fibres sont amyéliniques (fibres C).', 'Substance grise et substance blanche se distinguent sur les coupes du SNC.'] },
        { h: 'Classification des fibres nerveuses', tab: { h: ['Fibre', 'Diamètre', 'Vitesse', 'Myéline'], r: [['Aα', '12-20 µm', '70-120 m/s', 'Oui'], ['Aβ et Aγ', '5-12 µm', '30-70 m/s', 'Oui'], ['Aδ', '2-5 µm', '12-30 m/s', 'Oui'], ['B', '< 3 µm', '3-15 m/s', 'Oui'], ['C', '< 1,2 µm', '< 2,3 m/s', 'Non']] } },
        { h: 'Cellules contractiles isolées', l: ['Cellules myoépithéliales : expulsent les sécrétions de certaines glandes (glande sudoripare).', 'Péricytes : entourent les vaisseaux sanguins.', 'Myofibroblastes : fibroblastes activés en cas de lésion, importants dans la cicatrisation.'],
          note: 'Les cellules musculaires (myocytes) sont appelées « fibres musculaires » : à ne pas confondre avec les « fibres nerveuses ».' },
        { h: 'Les trois tissus musculaires', tab: { h: ['', 'Squelettique', 'Cardiaque', 'Lisse'], r: [
          ['Aspect', 'Strié', 'Strié', 'Non strié'],
          ['Contrôle', 'Volontaire, conscient', 'Involontaire (tissu nodal)', 'Involontaire'],
          ['Noyaux', 'Plusieurs', 'Un', 'Un'],
          ['Cellules', 'Grandes, allongées', 'Courtes, larges, ramifiées, disques intercalaires', 'Petites, fusiformes'],
          ['Contraction', 'Forte et brève', 'Rythmique', '« En tire-bouchon »'],
          ['Localisation', 'Squelette, œil, langue', 'Cœur', 'Organes creux, vaisseaux, voies aériennes']] } },
        { h: 'Vocabulaire du muscle squelettique', def: [['Sarcolemme', 'membrane plasmique'], ['Sarcoplasme', 'cytoplasme'], ['Réticulum sarcoplasmique', 'réticulum endoplasmique'], ['Myofibrille', 'faisceau de myofilaments fins (actine, troponine, tropomyosine) et épais (myosine)'], ['Sarcomère', 'unité contractile, entre deux lignes Z (bandes A, I, zone H, ligne M)']] },
        { h: 'Particularités du muscle lisse', l: ['Myofilaments intermédiaires en plus des fins et des épais, attachés à des corps denses.', 'Myofilaments orientés en diagonale.', 'Pas de tropomyosine : la calmoduline fixe le calcium.', 'Multi-unitaire (chaque cellule innervée) ou unitaire/viscéral (influx transmis de cellule à cellule par jonctions communicantes).'] }
      ],
      chiffres: [['70 % / 30 %', 'lipides / protéines de la myéline'], ['70-120 m/s', 'vitesse des fibres Aα'], ['< 2,3 m/s', 'vitesse des fibres C amyéliniques']],
      pieges: [
        'Afférent = sensitif (vers le SNC) ; efférent = moteur (depuis le SNC).',
        'Schwann = SNP ; oligodendrocyte = SNC.',
        'Le muscle cardiaque est strié mais involontaire.',
        'Fibre musculaire = cellule musculaire, pas une fibre nerveuse.'
      ],
      retenir: [
        'Dendrite → corps cellulaire → axone.',
        'Un oligodendrocyte myélinise plusieurs axones, une cellule de Schwann un seul segment.',
        'Myéline + gros diamètre = conduction rapide.',
        'Disques intercalaires = muscle cardiaque.',
        'Muscle lisse : calmoduline, cellules fusiformes.'
      ],
      doutes: [
        'Taille des cellules squelettiques : phrase incomplète dans le support (« peuvent s’étendre sur toute (10 à 100 µm) ») ; non reprise.'
      ]
    },
    questions: [
      { t: 'qcm', q: 'Quelle partie du neurone reçoit les signaux d’autres neurones ?', c: ['L’axone', 'Les dendrites', 'Les boutons terminaux', 'La gaine de myéline'], r: 1, e: "L’axone propage le signal ; les boutons terminaux le transmettent à d’autres cellules." },
      { t: 'qcm', q: 'Quel est le rôle de l’axone ?', c: ['Recevoir les signaux', 'Fabriquer la myéline', 'Propager le signal vers d’autres cellules', 'Stocker les lipides'], r: 2, e: "Les dendrites reçoivent ; la myéline est fabriquée par les cellules gliales." },
      { t: 'qcm', q: 'Un neurone moteur est un neurone :', c: ['Afférent', 'Efférent', 'Unipolaire sensitif', 'Glial'], r: 1, e: 'Il conduit l’influx du SNC vers les muscles et glandes.' },
      { t: 'qcm', q: 'Où se trouve le corps cellulaire des neurones sensitifs ?', c: ['Dans les ganglions des nerfs spinaux ou crâniens', 'Dans le muscle', 'Dans la myéline', 'Dans le cervelet uniquement'], r: 0, e: "Neurone sensitif (afférent), généralement unipolaire, avec récepteur distal." },
      { t: 'qcm', q: 'Quelle cellule fabrique la myéline dans le système nerveux périphérique ?', c: ['L’oligodendrocyte', 'L’astrocyte', 'La cellule de Schwann', 'La microglie'], r: 2, e: 'L’oligodendrocyte la fabrique dans le SNC.' },
      { t: 'multi', q: 'Quelles cellules gliales appartiennent au SNC ?', c: ['Oligodendrocytes', 'Astrocytes', 'Cellules satellites', 'Épendymocytes'], r: [0, 1, 3], e: 'Les cellules satellites sont dans le SNP.' },
      { t: 'qcm', q: 'De quoi est composée la myéline ?', c: ['70 % de protéines et 30 % de lipides', '70 % de lipides et 30 % de protéines', '100 % de protéines', 'D’eau et de sels'], r: 1, e: "Substance blanche riche en lipides, ce qui lui permet d’isoler l’axone." },
      { t: 'vf', q: 'Une cellule de Schwann peut myéliniser plusieurs axones.', r: false, e: 'Elle myélinise un seul segment d’axone ; c’est l’oligodendrocyte qui en myélinise plusieurs.' },
      { t: 'qcm', q: 'Quelles fibres nerveuses sont amyéliniques et les plus lentes ?', c: ['Aα', 'Aδ', 'B', 'C'], r: 3, e: 'Moins de 2,3 m/s.' },
      { t: 'qcm', q: 'Quelle est la vitesse de conduction des fibres Aα ?', c: ['70 à 120 m/s', '3 à 15 m/s', '< 2,3 m/s', '12 à 30 m/s'], r: 0, e: "Fibres les plus grosses (12-20 µm) et myélinisées, donc les plus rapides." },
      { t: 'multi', q: 'Quelles caractéristiques décrivent le muscle squelettique ?', c: ['Strié', 'Contraction volontaire', 'Plusieurs noyaux par cellule', 'Cellules fusiformes'], r: [0, 1, 2], e: 'Les cellules fusiformes sont celles du muscle lisse.' },
      { t: 'qcm', q: 'Quelle structure est propre au muscle cardiaque ?', c: ['Les corps denses', 'Les disques intercalaires', 'La calmoduline', 'Les plaques kératinisées'], r: 1, e: 'Riches en jonctions communicantes.' },
      { t: 'qcm', q: 'Comment appelle-t-on la membrane plasmique de la cellule musculaire ?', c: ['Le sarcoplasme', 'Le sarcomère', 'Le sarcolemme', 'La myofibrille'], r: 2, e: 'Sarcoplasme = cytoplasme.' },
      { t: 'qcm', q: 'Quelle est l’unité contractile de la cellule musculaire squelettique ?', c: ['La myofibrille', 'Le sarcomère', 'Le tubule transverse', 'La ligne M'], r: 1, e: 'Il est délimité par deux lignes Z.' },
      { t: 'qcm', q: 'Quel filament est le filament épais ?', c: ['L’actine', 'La troponine', 'La tropomyosine', 'La myosine'], r: 3, e: "Myosine = filament épais ; actine, troponine et tropomyosine forment le filament fin." },
      { t: 'vf', q: 'Le muscle cardiaque est strié mais sa contraction est involontaire.', r: true, e: 'Elle est contrôlée par le tissu nodal.' },
      { t: 'qcm', q: 'Dans le muscle lisse, quelle protéine remplace la tropomyosine pour fixer le calcium ?', c: ['La calmoduline', 'La myoglobine', 'La troponine C', 'L’élastine'], r: 0, e: "Le muscle lisse n’a pas de tropomyosine sur ses filaments fins." },
      { t: 'qcm', q: 'Où trouve-t-on du muscle lisse ?', c: ['Dans la langue', 'Dans la paroi des organes creux et des vaisseaux', 'Dans les muscles de l’œil', 'Dans le cœur'], r: 1, e: 'Aussi dans les voies aériennes.' },
      { t: 'qcm', q: 'Quelles cellules contractiles isolées sont importantes dans la cicatrisation ?', c: ['Les péricytes', 'Les myofibroblastes', 'Les cellules myoépithéliales', 'Les astrocytes'], r: 1, e: 'Ce sont des fibroblastes activés en cas de lésion.' },
      { t: 'multi', q: "Que comprend le système nerveux central ?", c: ["La moelle épinière", "Les nerfs périphériques", "Le tronc cérébral", "Le cerveau", "Le cervelet"], r: [0, 2, 3, 4], e: "Les nerfs périphériques forment le SNP." },
      { t: 'qcm', q: "Comment décrire les interneurones ?", c: ["Unipolaires, avec un corps cellulaire dans les ganglions", "Cellules gliales qui fabriquent la myéline", "Généralement multipolaires, situés dans le SNC, ils relient réseaux afférent et efférent", "Situés dans les muscles squelettiques"], r: 2, e: "Le neurone unipolaire à corps ganglionnaire est le neurone sensitif." },
      { t: 'qcm', q: "Un neurone a son corps cellulaire dans un ganglion spinal et un récepteur à son extrémité distale. De quel neurone s’agit-il ?", c: ["Un interneurone", "Un neurone sensitif afférent, généralement unipolaire", "Un neurone moteur efférent multipolaire", "Une cellule satellite"], r: 1, e: "Le neurone sensitif conduit l’information de la périphérie vers le SNC." },
      { t: 'qcm', q: "Laquelle de ces propositions sur la myéline est FAUSSE ?", c: ["Elle est composée majoritairement de lipides", "Elle isole électriquement l’axone", "Elle est interrompue au niveau des nœuds de Ranvier", "Tous les axones sont myélinisés"], r: 3, e: "Certaines fibres sont amyéliniques (fibres C)." },
      { t: 'qcm', q: "Quelle proposition compare correctement oligodendrocyte et cellule de Schwann ?", c: ["Aucune des deux ne fabrique de myéline", "L’oligodendrocyte (SNP) myélinise un seul segment ; la cellule de Schwann (SNC) plusieurs axones", "L’oligodendrocyte (SNC) myélinise plusieurs axones ; la cellule de Schwann (SNP) un seul segment d’axone", "Les deux sont dans le SNC"], r: 2, e: "Schwann = SNP ; oligodendrocyte = SNC." },
      { t: 'qcm', q: "Quelle est la vitesse de conduction des fibres Aδ ?", c: ["30 à 70 m/s", "3 à 15 m/s", "70 à 120 m/s", "12 à 30 m/s"], r: 3, e: "30-70 m/s = Aβ et Aγ ; 70-120 m/s = Aα ; 3-15 m/s = B." },
      { t: 'qcm', q: "Quel est le diamètre des fibres C ?", c: ["2 à 5 µm", "5 à 12 µm", "< 1,2 µm", "12 à 20 µm"], r: 2, e: "Fibres fines et amyéliniques, donc les plus lentes (< 2,3 m/s)." },
      { t: 'qcm', q: "Pourquoi les fibres Aα conduisent-elles plus vite que les fibres C ?", c: ["Elles sont plus fines et amyéliniques", "Elles n’ont pas de corps cellulaire", "Elles sont situées dans le SNC", "Elles ont un plus gros diamètre et sont myélinisées"], r: 3, e: "Aα : 12-20 µm, myélinisées, 70-120 m/s ; C : < 1,2 µm, amyéliniques, < 2,3 m/s." },
      { t: 'multi', q: "Quelles cellules gliales appartiennent au système nerveux périphérique ?", c: ["Cellules satellites", "Astrocytes", "Épendymocytes", "Cellules de Schwann", "Cellules microgliales"], r: [0, 3], e: "Astrocytes, microglie, épendymocytes et oligodendrocytes sont dans le SNC." },
      { t: 'multi', q: "Quelles cellules sont des unités contractiles unicellulaires (isolées) ?", c: ["Myofibroblastes", "Myocytes cardiaques", "Fibres musculaires squelettiques", "Péricytes", "Cellules myoépithéliales"], r: [0, 3, 4], e: "Les myocytes cardiaques et squelettiques se regroupent en tissus musculaires." },
      { t: 'qcm', q: "Laquelle de ces propositions sur le muscle squelettique est FAUSSE ?", c: ["Il mobilise aussi l’œil et la langue", "Il a une apparence striée", "Ses cellules ont un seul noyau", "Ses contractions sont fortes et brèves"], r: 2, e: "Les cellules squelettiques sont grandes et plurinucléées ; un seul noyau caractérise les muscles cardiaque et lisse." },
      { t: 'qcm', q: "Laquelle de ces propositions sur le muscle cardiaque est FAUSSE ?", c: ["Ses myocytes sont plus longs et plus fins que les squelettiques", "Ses contractions rythmiques sont contrôlées par le tissu nodal", "Ses cellules n’ont qu’un seul noyau", "Il constitue la majeure partie du cœur"], r: 0, e: "Les myocytes cardiaques sont plus courts mais plus larges que les squelettiques." },
      { t: 'multi', q: "Quelles particularités appartiennent au muscle lisse ?", c: ["Disques intercalaires", "Myofilaments intermédiaires en plus des fins et des épais", "Myofilaments attachés à des corps denses", "Calmoduline à la place de la tropomyosine", "Plusieurs noyaux par cellule"], r: [1, 2, 3], e: "Disques intercalaires = cardiaque ; plusieurs noyaux = squelettique." },
      { t: 'qcm', q: "Dans un muscle lisse unitaire (viscéral) :", c: ["L’influx passe de cellule à cellule par des jonctions communicantes", "Les myofibrilles forment une striation régulière", "La contraction est volontaire", "Chaque cellule possède sa propre innervation"], r: 0, e: "Chaque cellule innervée séparément = muscle lisse multi-unitaire." },
      { t: 'qcm', q: "Dans la cellule musculaire, le réticulum sarcoplasmique correspond :", c: ["Au cytoplasme", "À l’unité contractile", "Au réticulum endoplasmique", "À la membrane plasmique"], r: 2, e: "Sarcolemme = membrane plasmique ; sarcoplasme = cytoplasme ; sarcomère = unité contractile." },
      { t: 'multi', q: "Quelles protéines composent le filament fin du muscle squelettique ?", c: ["Troponine", "Tropomyosine", "Calmoduline", "Actine", "Myosine"], r: [0, 1, 3], e: "La myosine forme le filament épais ; la calmoduline est propre au muscle lisse." },
      { t: 'qcm', q: "Où se situe la zone H du sarcomère ?", c: ["Aux extrémités du sarcomère", "Au centre de la bande I, partagée par la strie Z", "Dans le réticulum sarcoplasmique", "Au centre de la bande A, partagée par la ligne M"], r: 3, e: "La strie Z partage la bande claire I, pas la zone H." },
      { t: 'qcm', q: "Dans un tissu cicatriciel après une lésion, quelles cellules contractiles trouve-t-on ?", c: ["Des myofibroblastes", "Des péricytes", "Des cellules satellites", "Des épendymocytes"], r: 0, e: "Les myofibroblastes sont des fibroblastes activés, importants pour la réparation tissulaire." },
      { t: 'qcm', q: "Qu’appelle-t-on « fibre musculaire » ?", c: ["Un faisceau de collagène", "Une cellule musculaire (myocyte), de forme allongée", "Un axone myélinisé", "Un filament d’actine isolé"], r: 1, e: "À ne pas confondre avec la fibre nerveuse." },
      { t: 'qcm', q: "Quel est le rôle du système nerveux selon le cours ?", c: ["Établir une communication rapide et précise entre les parties de l’organisme", "Stocker les réserves énergétiques", "Assurer une régulation lente par les hormones", "Transporter l’oxygène vers les tissus"], r: 0, e: "Il participe à l’homéostasie et contrôle mouvements, perceptions, comportements, mémoire." }
    ],
    ouvertes: [
      { q: 'Compare les trois types de tissus musculaires.', attendu: 'Le muscle squelettique est strié, à contraction volontaire, forte et brève, avec des cellules plurinucléées ; il mobilise le squelette. Le muscle cardiaque est strié mais involontaire (tissu nodal), à un noyau, avec des cellules ramifiées reliées par des disques intercalaires. Le muscle lisse est non strié, involontaire, fait de petites cellules fusiformes à un noyau, dans les organes creux, les vaisseaux et les voies aériennes.', cles: ['strié', 'volontaire', 'involontaire', 'plusieurs noyaux', 'disques intercalaires', 'fusiformes'] },
      { q: 'Qu’est-ce que la myéline et quel est son intérêt ?', attendu: 'La myéline est une substance blanche (70 % lipides, 30 % protéines) qui forme une gaine autour des axones, interrompue par les nœuds de Ranvier. Elle protège et isole électriquement l’axone, ce qui accélère la conduction. Elle est fabriquée par les cellules de Schwann dans le SNP (un segment d’axone chacune) et par les oligodendrocytes dans le SNC (plusieurs axones).', cles: ['gaine', 'isole', 'conduction plus rapide', 'cellules de Schwann', 'oligodendrocytes', 'nœuds de Ranvier'] }
    ]
  });

  /* ───────────── 04 · Anatomie (1) : organisation, repères, cartilage et os ───────────── */
  IFSI.ifsi({ id: 'e-b1a-organisation-os', chapitre: CH, nom: 'Organisation du corps, cartilage et tissu osseux', icone: '🦴', couleur: '#e76f51', lieu: 'Orthopédie',
    sources: ['Niveaux d’organisation du corps humain (F. Billet)', 'Le système locomoteur (M. Bildet)'],
    fiche: [
      'Niveaux : atomes → molécules → macromolécules → structures cellulaires → cellules → tissus → organes → systèmes → organisme.',
      'La cellule est la plus petite unité vivante capable de croître, se reproduire et s’adapter.',
      'Position anatomique : debout, bras le long du corps, mains en supination, membres inférieurs tendus.',
      'Plan sagittal : droite/gauche. Plan frontal : avant/arrière. Plan horizontal : haut/bas.',
      'Flexion-extension dans le plan sagittal ; abduction-adduction dans le plan frontal ; rotations dans le plan horizontal.',
      'Cartilage : chondrocytes + matrice, non vascularisé ; se nourrit par le liquide synovial et le périchondre.',
      'Cartilage hyalin (le plus répandu, surfaces articulaires), fibreux (disques, ménisques), élastique (oreille, épiglotte).',
      'Tissu osseux : minéralisé, vascularisé, innervé, en remodelage constant.',
      '4 fonctions de l’os : métabolique (99 % du calcium), protection, biomécanique, hématopoïèse.',
      'Ostéoblastes construisent, ostéoclastes résorbent, ostéocytes surveillent et régulent.',
      'Parathormone : stimule la résorption, hypercalcémiante. Vitamine D : hypercalcémiante et hyperphosphorémiante.',
      'Os compact (haversien) : ostéons autour d’un canal de Havers. Os spongieux : trabécules et moelle.',
      'Rachis : 7 cervicales (lordose), 12 thoraciques (cyphose), 5 lombaires (lordose), 5 sacrées, coccyx.',
      'Crâne : 9 pièces osseuses ; face : 14 pièces osseuses.'
    ],
    fiche_complete: {
      essentiel: [
        'Du plus petit au plus grand : <b>atome → molécule → cellule → tissu → organe → système → organisme</b>.',
        'Le <b>cartilage n’est pas vascularisé</b> ; l’os l’est.',
        'L’os stocke <b>99 % du calcium</b> et 90 % du phosphore.',
        'Rachis : <b>7 cervicales, 12 thoraciques, 5 lombaires</b>, 5 sacrées, coccyx.'
      ],
      sections: [
        { h: 'Niveaux d’organisation', l: ['La cellule : unité fondamentale ; comparée à une usine (fabrique des molécules, consomme nutriments, eau, O2 et énergie, rejette CO2 et déchets).', 'Constituants : membrane plasmique (limite), cytoplasme (organites, métabolisme), noyau (ADN), mitochondrie (énergie).', 'Polymères et monomères : glycogène/glucose, ADN/acide nucléique, protéines/acides aminés, lipides/acides gras.', 'Tissus : cellules d’un même type associées. Organes : plusieurs tissus pour une fonction. Système (appareil) : organes qui coopèrent.'],
          tab: { h: ['Système', 'Rôle'], r: [['Tégumentaire', 'Délimite et protège (interface avec l’extérieur)'], ['Digestif et respiratoire', 'Apportent nutriments et O2, éliminent le CO2'], ['Cardiovasculaire', 'Achemine nutriments et O2 à tous les tissus'], ['Urinaire', 'Élimine les déchets azotés, maintient la composition du sang']] } },
        { h: 'Repères anatomiques', def: [['Position anatomique', 'debout, bras pendants, avant-bras et mains en supination, membres inférieurs tendus'], ['Plan horizontal (transverse)', 'sépare haut et bas'], ['Plan sagittal', 'sépare droite et gauche'], ['Plan frontal (coronal)', 'sépare avant et arrière'], ['Dorsal / ventral', 'postérieur / antérieur'], ['Rostral / caudal', 'supérieur / inférieur']],
          tab: { h: ['Mouvement', 'Plan'], r: [['Flexion-extension', 'Sagittal'], ['Abduction-adduction', 'Frontal'], ['Rotation interne-externe', 'Horizontal']] },
          note: 'Vocabulaire actuel : omoplate = scapula, péroné = fibula, rotule = patella, cubitus = ulna (nerf cubital = nerf ulnaire), tendon d’Achille = tendon calcanéen.' },
        { h: 'Le cartilage', l: ['Tissu conjonctif élastique, solide, compact : chondrocytes (dans des logettes, les chondroplastes) + matrice riche en eau, protéines et collagène.', 'Rôle : support, facilite les mouvements, rôle primordial dans l’ossification.', 'Non vascularisé : nutrition par le liquide synovial, le périchondre et l’os sous-chondral.', 'Épaisseur proportionnelle à la pression : la tête fémorale supporte 4 fois le poids du corps, 6 fois à la marche, 10 fois à la course.'],
          tab: { h: ['Type', 'Composition', 'Localisation'], r: [
            ['Hyalin', 'Collagène de type 2 +++ ; le plus répandu', 'Surfaces articulaires, voies respiratoires, extrémités sternales des côtes, précurseur de l’os'],
            ['Fibreux (fibrocartilage)', 'Collagène de type 1, tissu fibreux', 'Disques intervertébraux, ménisques, symphyse pubienne, insertions tendineuses'],
            ['Élastique', 'Fibres élastiques, grande flexibilité', 'Oreille externe, ailes du nez, épiglotte, trompes d’Eustache, larynx']] } },
        { h: 'Le tissu osseux : généralités', l: ['Minéralisé, vascularisé, innervé, en remodelage constant.', 'Fonctions : métabolique (99 % du calcium, 90 % du phosphore), protection des organes vitaux, biomécanique, hématopoïèse.', 'Un os = tissu osseux (25 %), moelle (60 %), espaces conjonctivo-vasculaires (5 %), périoste, endoste et cartilage (10 %).', 'Périoste (enveloppe externe, fibreuse, vascularisée, innervée) ; endoste (enveloppe interne).'] },
        { h: 'Les cellules osseuses', def: [['Cellules bordantes', 'ostéoblastes au repos, aplatis, activables (contraintes, hormones)'], ['Ostéoblastes', 'à la surface, synthétisent la matrice organique (tissu ostéoïde) qui se minéralise : construction'], ['Ostéocytes', 'maintiennent la matrice, perçoivent les contraintes, régulent le remodelage et l’équilibre phosphocalcique'], ['Ostéoclastes', 'résorption osseuse']],
          note: 'Devenir de l’ostéoblaste : ostéocyte, cellule bordante ou mort par apoptose.' },
        { h: 'Matrice et remodelage', l: ['Matrice organique : collagène de type I (80 %), ni collagène II ni fibres élastiques.', 'Phase minérale : cristaux d’hydroxyapatite (70 % du poids sec).', 'Remodelage permanent : contrôle de l’équilibre phosphocalcique, adaptation aux contraintes, renouvellement de l’os.', 'Régulation : contraintes mécaniques, ions, vitamine D, hormones, facteurs de croissance.'],
          tab: { h: ['Facteur', 'Effet'], r: [['Parathormone', 'Stimule la résorption ; hypercalcémiante, hypophosphorémiante'], ['Vitamine D', 'Régule l’équilibre phosphocalcique et la croissance ; hypercalcémiante et hyperphosphorémiante']] } },
        { h: 'Types de tissu osseux', tab: { h: ['Type', 'Caractères', 'Où'], r: [
          ['Réticulaire (non lamellaire, primaire)', 'Collagène sans orientation, peu minéralisé, fragile, provisoire', 'Fœtus, cals de fracture, osselets, alvéoles dentaires'],
          ['Lamellaire compact (haversien, cortical)', 'Ostéons de lamelles concentriques autour du canal de Havers ; solide', 'Diaphyse, corticale, tables des os plats'],
          ['Lamellaire spongieux', 'Trabécules ramifiées, espaces occupés par moelle et vaisseaux', 'Épiphyses, métaphyses, diploé des os plats']] } },
        { h: 'Ostéologie', l: ['Extrémité céphalique : crâne (9 pièces, protège l’encéphale) et face (14 pièces).', 'Rachis : 7 cervicales (lordose), 12 dorsales ou thoraciques (cyphose), 5 lombaires (lordose), 5 sacrées, coccyx.', 'Canal rachidien : contient la moelle ; les racines sortent par les trous de conjugaison.', 'Ceinture pelvienne : sacrum + 2 ailes iliaques ; relie les membres inférieurs au squelette axial.', 'Ceinture scapulaire : scapula + clavicule ; relie le membre supérieur au tronc.', 'Membre supérieur : humérus, radius et ulna (membrane interosseuse), carpe. Membre inférieur : fémur, tibia, fibula, patella.'] }
      ],
      chiffres: [['99 %', 'du calcium stocké dans l’os'], ['70 %', 'hydroxyapatite dans le poids sec de la matrice'], ['80 %', 'collagène I de la matrice organique'], ['7 / 12 / 5 / 5', 'vertèbres cervicales / thoraciques / lombaires / sacrées'], ['9 et 14', 'pièces du crâne et de la face'], ['4, 6, 10 fois', 'poids supporté par la tête fémorale (repos, marche, course)']],
      pieges: [
        'Plan sagittal = droite/gauche ; plan frontal = avant/arrière.',
        'Le rachis thoracique est en cyphose, cervical et lombaire en lordose.',
        'Le cartilage hyalin est riche en collagène de type 2, l’os en collagène de type I.',
        'La parathormone augmente la calcémie en favorisant la résorption osseuse.'
      ],
      retenir: [
        'Position anatomique : mains en supination.',
        'Hyalin = articulations ; fibreux = disques, ménisques ; élastique = oreille, épiglotte.',
        'Os : métabolique, protection, mécanique, hématopoïèse.',
        'Compact = ostéons ; spongieux = trabécules + moelle.'
      ],
      doutes: []
    },
    questions: [
      { t: 'qcm', q: 'Quel est l’ordre croissant des niveaux d’organisation ?', c: ['Cellule → organe → tissu → système', 'Cellule → tissu → organe → système', 'Tissu → cellule → organe → système', 'Organe → tissu → cellule → système'], r: 1, e: "Les cellules s’assemblent en tissus, les tissus en organes, les organes en systèmes." },
      { t: 'qcm', q: 'Dans la position anatomique, les mains sont :', c: ['En pronation', 'En supination', 'Fermées', 'Sur les hanches'], r: 1, e: 'Sujet debout, bras pendants, membres inférieurs tendus.' },
      { t: 'qcm', q: 'Quel plan sépare le corps en partie droite et gauche ?', c: ['Le plan frontal', 'Le plan horizontal', 'Le plan sagittal', 'Le plan coronal'], r: 2, e: 'Le plan frontal (coronal) sépare l’avant de l’arrière.' },
      { t: 'qcm', q: 'Dans quel plan se font la flexion et l’extension ?', c: ['Sagittal', 'Frontal', 'Horizontal', 'Transverse'], r: 0, e: 'Abduction-adduction : plan frontal.' },
      { t: 'qcm', q: 'Quel est le nom actuel du péroné ?', c: ['La patella', 'La scapula', 'L’ulna', 'La fibula'], r: 3, e: "Omoplate = scapula ; rotule = patella ; cubitus = ulna." },
      { t: 'vf', q: 'Le cartilage est un tissu vascularisé.', r: false, e: 'Il se nourrit à partir du liquide synovial, du périchondre et de l’os sous-chondral.' },
      { t: 'qcm', q: 'Quel cartilage est le plus répandu et recouvre les surfaces articulaires ?', c: ['Le cartilage élastique', 'Le fibrocartilage', 'Le cartilage hyalin', 'Le cartilage réticulaire'], r: 2, e: 'Riche en collagène de type 2.' },
      { t: 'multi', q: 'Où trouve-t-on du fibrocartilage ?', c: ['Disques intervertébraux', 'Ménisques', 'Symphyse pubienne', 'Oreille externe'], r: [0, 1, 2], e: 'L’oreille externe est en cartilage élastique.' },
      { t: 'qcm', q: 'Quel cartilage forme l’épiglotte ?', c: ['Élastique', 'Hyalin', 'Fibreux', 'Osseux'], r: 0, e: "Comme l’oreille externe, les ailes du nez, le larynx et les trompes d’Eustache." },
      { t: 'multi', q: 'Quelles sont les fonctions du tissu osseux ?', c: ['Métabolique (réserve de calcium)', 'Protection des organes vitaux', 'Hématopoïèse', 'Sécrétion d’insuline'], r: [0, 1, 2], e: 'Et fonction biomécanique.' },
      { t: 'qcm', q: 'Quelle part du calcium de l’organisme est contenue dans l’os ?', c: ['50 %', '75 %', '90 %', '99 %'], r: 3, e: 'Et 90 % du phosphore.' },
      { t: 'qcm', q: 'Quelle cellule synthétise le tissu ostéoïde ?', c: ['L’ostéoblaste', 'L’ostéoclaste', 'Le chondrocyte', 'La cellule bordante au repos'], r: 0, e: 'Il se minéralise ensuite en matrice osseuse.' },
      { t: 'qcm', q: 'Quel est l’effet de la parathormone sur l’os ?', c: ['Elle stimule la formation osseuse', 'Elle stimule la résorption osseuse', 'Elle bloque la minéralisation', 'Elle n’a aucun effet'], r: 1, e: 'Elle est hypercalcémiante et hypophosphorémiante.' },
      { t: 'qcm', q: 'Quel tissu osseux forme les cals de fracture ?', c: ['L’os compact haversien', 'L’os spongieux', 'Le tissu osseux réticulaire (primaire)', 'Le cartilage élastique'], r: 2, e: 'Il est provisoire et mécaniquement fragile.' },
      { t: 'qcm', q: 'Comment s’appelle le canal central d’un ostéon ?', c: ['Le canal rachidien', 'Le canal de Havers', 'Le canal de conjugaison', 'Le diploé'], r: 1, e: "Canal rachidien = moelle épinière ; trous de conjugaison = sortie des racines ; diploé = os spongieux des os plats." },
      { t: 'qcm', q: 'Quel est le principal minéral de la matrice osseuse ?', c: ['L’hydroxyapatite', 'Le chlorure de sodium', 'La fluorine', 'Le carbonate de potassium'], r: 0, e: '70 % du poids sec.' },
      { t: 'num', q: 'Combien de vertèbres thoraciques (dorsales) compte le rachis ?', r: 12, u: 'vertèbres', e: '7 cervicales, 12 thoraciques, 5 lombaires, 5 sacrées.' },
      { t: 'qcm', q: 'Quelle courbure présente le rachis thoracique ?', c: ['Une lordose', 'Une scoliose', 'Une cyphose', 'Aucune'], r: 2, e: 'Cervical et lombaire sont en lordose.' },
      { t: 'qcm', q: 'Que contient le canal rachidien ?', c: ['La moelle', 'Le liquide synovial', 'Les disques intervertébraux uniquement', 'Le ligament interlamaire seul'], r: 0, e: 'Les racines sortent par les trous de conjugaison.' },
      { t: 'qcm', q: 'De quoi est formée la ceinture scapulaire ?', c: ['Sacrum et ailes iliaques', 'Scapula et clavicule', 'Humérus et radius', 'Sternum et côtes'], r: 1, e: 'Elle relie le membre supérieur au tronc.' },
      { t: 'multi', q: "Quelles associations constituant / rôle sont exactes ?", c: ["Membrane plasmique : délimite la cellule", "Mitochondrie : réactions énergétiques", "Noyau : contient l’information génétique (ADN)", "Membrane plasmique : contient l’ADN", "Cytoplasme : contient les organites"], r: [0, 1, 2, 4], e: "L’ADN est dans le noyau." },
      { t: 'qcm', q: "Quel est le monomère du glycogène ?", c: ["L’acide gras", "L’acide aminé", "Le glucose", "L’acide nucléique"], r: 2, e: "Acide aminé → protéines ; acide gras → lipides ; acide nucléique → ADN." },
      { t: 'qcm', q: "Quel est le rôle du système urinaire ?", c: ["Éliminer les déchets azotés et maintenir la composition du sang", "Acheminer les nutriments à tous les tissus", "Délimiter l’organisme de l’extérieur", "Apporter l’oxygène aux tissus"], r: 0, e: "Oxygène : respiratoire ; délimitation : tégumentaire ; acheminement : cardiovasculaire." },
      { t: 'qcm', q: "Dans quel plan se fait l’abduction du bras ?", c: ["Le plan frontal", "Le plan sagittal", "Le plan horizontal", "Le plan transverse"], r: 0, e: "Abduction-adduction : plan frontal ; flexion-extension : sagittal ; rotations : horizontal (transverse)." },
      { t: 'qcm', q: "Dans quel plan se font les rotations interne et externe ?", c: ["Le plan frontal", "Le plan coronal", "Le plan sagittal", "Le plan horizontal"], r: 3, e: "Le plan coronal est un autre nom du plan frontal." },
      { t: 'qcm', q: "Laquelle de ces correspondances de vocabulaire est FAUSSE ?", c: ["Nerf cubital = nerf ulnaire", "Omoplate = scapula", "Tendon d’Achille = tendon rotulien", "Rotule = patella"], r: 2, e: "Tendon d’Achille = tendon calcanéen." },
      { t: 'qcm', q: "Combien de fois le poids du corps la tête fémorale supporte-t-elle à la marche ?", c: ["2 fois", "4 fois", "10 fois", "6 fois"], r: 3, e: "4 fois au repos, 6 fois à la marche, 10 fois à la course." },
      { t: 'multi', q: "Comment le cartilage, non vascularisé, se nourrit-il ?", c: ["Par l’os sous-chondral", "Par ses propres capillaires", "Par la moelle osseuse rouge", "Par le périchondre", "Par le liquide synovial"], r: [0, 3, 4], e: "Le cartilage n’a pas de vaisseaux." },
      { t: 'qcm', q: "Quel collagène caractérise le cartilage hyalin et le fibrocartilage ?", c: ["Les deux : type 1", "Les deux : type 2", "Hyalin : type 1 ; fibrocartilage : type 2", "Hyalin : type 2 ; fibrocartilage : type 1"], r: 3, e: "L’os contient aussi du collagène de type I, sans type II." },
      { t: 'multi', q: "Où trouve-t-on du cartilage élastique ?", c: ["Oreille externe", "Ailes du nez", "Extrémités sternales des côtes", "Ménisques", "Épiglotte"], r: [0, 1, 4], e: "Ménisques = fibrocartilage ; extrémités sternales des côtes = cartilage hyalin." },
      { t: 'qcm', q: "Quelle part d’un os représente la moelle ?", c: ["60 %", "5 %", "10 %", "25 %"], r: 0, e: "Tissu osseux 25 %, périoste/endoste/cartilage 10 %, espaces conjonctivo-vasculaires 5 %." },
      { t: 'qcm', q: "Laquelle de ces propositions sur l’ostéoblaste est FAUSSE ?", c: ["Il peut devenir ostéocyte ou cellule bordante", "Il forme une monocouche là où se fait l’apposition osseuse", "Il est inclus dans le tissu osseux minéralisé", "Il synthétise le tissu ostéoïde"], r: 2, e: "L’ostéoblaste n’est jamais inclus dans le tissu osseux ; une fois piégé, il devient ostéocyte." },
      { t: 'multi', q: "Quels sont les rôles des ostéocytes ?", c: ["Percevoir les variations de contraintes mécaniques", "Synthétiser le tissu ostéoïde", "Résorber l’os", "Maintenir la matrice osseuse", "Maintenir l’équilibre phosphocalcique"], r: [0, 3, 4], e: "La résorption est le rôle des ostéoclastes ; la synthèse, celui des ostéoblastes." },
      { t: 'qcm', q: "Quelle proposition compare correctement parathormone et vitamine D ?", c: ["Toutes deux hypocalcémiantes", "La PTH est hypocalcémiante, la vitamine D hypercalcémiante", "Toutes deux hypophosphorémiantes", "Toutes deux hypercalcémiantes ; la PTH est hypophosphorémiante, la vitamine D hyperphosphorémiante"], r: 3, e: "La PTH stimule la résorption osseuse ; la vitamine D régule l’équilibre phosphocalcique et la croissance." },
      { t: 'qcm', q: "Quelle part du poids sec de la matrice minéralisée représente l’hydroxyapatite ?", c: ["70 %", "25 %", "99 %", "80 %"], r: 0, e: "80 % = collagène I de la matrice organique ; 99 % = part du calcium du corps stockée dans l’os." },
      { t: 'qcm', q: "Laquelle de ces propositions sur les types de tissu osseux est FAUSSE ?", c: ["Le tissu lamellaire a un collagène sans orientation privilégiée", "Le tissu réticulaire est primaire et faiblement minéralisé", "Le tissu réticulaire persiste dans les osselets de l’oreille moyenne", "Le tissu lamellaire est mécaniquement solide"], r: 0, e: "Le collagène sans orientation (os « tissé ») caractérise le tissu réticulaire ; le lamellaire a des fibres parallèles." },
      { t: 'qcm', q: "Où se trouve l’os spongieux dans un os long ?", c: ["Dans les épiphyses et les métaphyses", "Dans les tables interne et externe", "Dans la diaphyse", "Dans le périoste"], r: 0, e: "La diaphyse est en os compact ; les tables appartiennent aux os plats." },
      { t: 'qcm', q: "Qu’est-ce que le diploé ?", c: ["L’os compact de la diaphyse", "Le cartilage articulaire", "L’enveloppe externe de l’os", "L’os spongieux situé entre les deux tables d’os compact d’un os plat"], r: 3, e: "L’enveloppe externe est le périoste." },
      { t: 'qcm', q: "Combien de pièces osseuses forment la face ?", c: ["12", "14", "9", "7"], r: 1, e: "Le crâne en compte 9 ; 12 et 7 correspondent aux vertèbres thoraciques et cervicales." },
      { t: 'qcm', q: "Comment est organisé un ostéon (système de Havers) ?", c: ["Des fibres de collagène sans orientation", "Une seule lamelle sans canal", "Des trabécules ramifiées autour de la moelle", "4 à 20 lamelles concentriques autour d’un canal central"], r: 3, e: "Les trabécules définissent l’os spongieux ; les fibres sans orientation, l’os réticulaire." }
    ],
    ouvertes: [
      { q: 'Cite les trois types de cartilage avec leur composition et une localisation chacun.', attendu: 'Le cartilage hyalin, le plus répandu, riche en collagène de type 2, recouvre les surfaces articulaires (aussi voies respiratoires, extrémités sternales des côtes). Le fibrocartilage, riche en collagène de type 1, forme les disques intervertébraux, les ménisques, la symphyse pubienne. Le cartilage élastique, riche en fibres élastiques et très flexible, forme l’oreille externe, l’épiglotte, les ailes du nez. Le cartilage n’est pas vascularisé.', cles: ['hyalin', 'collagène 2', 'fibrocartilage', 'disques', 'élastique', 'oreille', 'non vascularisé'] },
      { q: 'Explique le remodelage osseux : cellules en jeu et rôles.', attendu: 'L’os est un tissu dynamique, sans cesse construit et résorbé. Les ostéoblastes synthétisent la matrice (tissu ostéoïde qui se minéralise), les ostéoclastes la résorbent, les ostéocytes perçoivent les contraintes et régulent le remodelage. Le remodelage contrôle l’équilibre phosphocalcique, adapte l’os aux contraintes et le renouvelle. Il est régulé par les contraintes mécaniques, la parathormone (résorption, hypercalcémiante), la vitamine D et d’autres hormones.', cles: ['ostéoblastes', 'ostéoclastes', 'ostéocytes', 'équilibre phosphocalcique', 'contraintes', 'parathormone', 'vitamine D'] }
    ]
  });

  /* ───────────── 04 · Anatomie (2) : articulations et muscles ───────────── */
  IFSI.ifsi({ id: 'e-b1a-articulations-muscles', chapitre: CH, nom: 'Articulations et muscles', icone: '🦵', couleur: '#e76f51', lieu: 'Rééducation',
    sources: ['Le système locomoteur (M. Bildet)'],
    fiche: [
      'Articulation : union de 2 os ou plus, avec capsule et ligaments ; elle peut s’enraidir (arthrose, infection, fracture).',
      'Diarthrose : très mobile (hanche, genou) ; amphiarthrose : semi-mobile (rachis) ; synarthrose : fixe (crâne).',
      'Diarthrose : capsule, ligaments, cavité tapissée de membrane synoviale.',
      '3 degrés de liberté : énarthrose, surface sphérique (épaule, hanche).',
      '2 degrés : condylarthrose (radio-carpienne), en selle (trapézo-métacarpienne), bicondylaire (fémoro-tibiale).',
      '1 degré : trochléenne en charnière (huméro-ulnaire), trochoïde à pivot (radio-ulnaire proximale), plane (acromio-claviculaire).',
      'Amphiarthroses : symphyse (symphyse pubienne), synchondrose (costo-sternale). Synarthroses : syndesmose, suture (crâne).',
      'Les muscles font ≈ 40 % du poids du corps ; plus de 600 muscles.',
      'Rôles : mouvement, posture, stabilité des articulations, chaleur.',
      'Sarcomère : 1 bande sombre A + 2 demi-bandes claires I ; la strie Z coupe la bande I.',
      'Contraction : les filaments fins (actine) glissent sur les épais (myosine) ; I et H raccourcissent, A ne change pas.',
      'Plaque motrice : acétylcholine ; le calcium se fixe sur la troponine C et libère le site de l’actine.',
      'Un motoneurone innerve plusieurs fibres musculaires.',
      'Muscle lisse : contraction involontaire, lente, durable ; phasique (tube digestif) ou tonique (sphincters, vaisseaux).'
    ],
    fiche_complete: {
      essentiel: [
        '<b>Diarthrose</b> = mobile, <b>amphiarthrose</b> = semi-mobile, <b>synarthrose</b> = fixe.',
        'Énarthrose = <b>3 degrés de liberté</b> (épaule, hanche).',
        'Contraction = <b>glissement de l’actine sur la myosine</b> ; la bande A ne change pas.',
        'Neurotransmetteur de la plaque motrice : <b>acétylcholine</b>.'
      ],
      sections: [
        { h: 'Les articulations', p: ['Union de deux os ou plus, avec la capsule articulaire et les ligaments. Elles permettent la mobilité et peuvent s’enraidir en cas d’arthrose, d’infection ou de fracture. Une articulation comprend un cartilage articulaire qui recouvre les extrémités osseuses, parfois des fibrocartilages, et une capsule.'],
          tab: { h: ['Type', 'Mobilité', 'Exemples'], r: [['Diarthrose', 'Grande', 'Hanche, genou, scapulo-thoracique'], ['Amphiarthrose', 'Restreinte (semi-mobile)', 'Rachis, symphyse pubienne'], ['Synarthrose', 'Aucune (fixe)', 'Crâne']] } },
        { h: 'Les diarthroses', l: ['Surfaces articulaires indépendantes, unies par capsule et ligaments.', 'Cavité articulaire tapissée de membrane synoviale.'],
          tab: { h: ['Degrés de liberté', 'Type', 'Exemple'], r: [
            ['3', 'Énarthrose (surface sphérique)', 'Scapulo-humérale, coxo-fémorale'],
            ['2', 'Condylarthrose (ellipsoïde)', 'Radio-carpienne'],
            ['2', 'En selle (emboîtement réciproque)', 'Trapézo-métacarpienne'],
            ['2', 'Bicondylaire', 'Fémoro-tibiale'],
            ['1', 'Trochléenne (en charnière)', 'Huméro-ulnaire (cubito-humérale)'],
            ['1', 'Trochoïde (à pivot)', 'Radio-ulnaire proximale'],
            ['1', 'Plane (arthrodie, glissement)', 'Médio-carpienne, acromio-claviculaire']] } },
        { h: 'Amphiarthroses et synarthroses', def: [['Symphyse', 'deux os réunis par du tissu cartilagineux ou conjonctif (symphyse pubienne)'], ['Synchondrose', 'deux os réunis uniquement par du cartilage (costo-sternale)'], ['Syndesmose', 'deux os réunis par du tissu conjonctif (radio-ulnaire distale)'], ['Suture', 'tissu conjonctif qui se solidifie progressivement (crâne)']] },
        { h: 'Le tissu musculaire', l: ['Organes actifs du mouvement : ≈ 40 % du poids du corps, plus de 600 muscles.', 'Rôles : produire le mouvement, maintenir la posture, stabiliser les articulations, dégager de la chaleur.', 'Strié squelettique : contraction volontaire, sous contrôle du système nerveux et de la conscience.', 'Lisse : involontaire, contrôlé par le système nerveux autonome et certaines hormones (viscères).', 'Cardiaque : strié, involontaire, contraction rythmique et continue du cœur.'],
          tab: { h: ['Fibres squelettiques', 'Caractères'], r: [['Rouges (type 1)', 'Profondes, peu volumineuses, peu fatigables'], ['Blanches (type 2)', 'Superficielles, volumineuses, très fatigables']] } },
        { h: 'Le sarcomère', l: ['Bande sombre A (≈ 1,5 µm), coupée par une zone plus claire H, elle-même partagée par la ligne M.', 'Bande claire I (≈ 0,8 µm), coupée par la strie Z.', 'Sarcomère = 1 bande A + 2 demi-bandes I, entre deux stries Z.'] },
        { h: 'La contraction du muscle strié', l: ['Un motoneurone innerve plusieurs fibres musculaires, via la plaque motrice.', 'Potentiel d’action → libération rapide de calcium ; neurotransmetteur : acétylcholine.', 'Le calcium se fixe sur la troponine C, ce qui libère le site de fixation : la tête de myosine se lie à l’actine et pivote.', 'Résultat : glissement des filaments fins sur les épais ; bandes I et H raccourcissent, bande A inchangée.'] },
        { h: 'Le muscle lisse', l: ['Contraction involontaire, lente et durable.', 'Phasique : tube digestif, système urogénital. Tonique : sphincters, vaisseaux, voies respiratoires.', 'Pas de myofibrille ni de disque Z : réseau de filaments fins et épais.'] }
      ],
      chiffres: [['≈ 40 %', 'part des muscles dans le poids du corps'], ['> 600', 'nombre de muscles'], ['≈ 1,5 µm / 0,8 µm', 'longueur des bandes A / I'], ['3, 2, 1', 'degrés de liberté : énarthrose, condylarthrose, trochléenne']],
      pieges: [
        'Pendant la contraction, la bande A ne se raccourcit pas ; ce sont I et H.',
        'Énarthrose (3 degrés) ≠ condylarthrose (2 degrés).',
        'Le rachis est une amphiarthrose, pas une synarthrose.',
        'Fibres rouges = peu fatigables ; fibres blanches = très fatigables.'
      ],
      retenir: [
        'Diarthrose / amphiarthrose / synarthrose = mobile / semi-mobile / fixe.',
        'Épaule et hanche : énarthroses.',
        'Acétylcholine + calcium + troponine C → liaison actine-myosine.',
        'Muscle lisse : lent, durable, involontaire.'
      ],
      doutes: [
        'Le support qualifie les fibres rouges (type 1) d’« anaérobies », comme les blanches : incohérent (les deux types auraient la même caractéristique) ; aucune question sur aérobie/anaérobie.',
        'Le sarcomère est appelé « unité motrice du muscle strié » dans un passage et « unité contractile » dans un autre : terme « unité motrice » non repris.',
        'Phrase « 300 fois moins d’énergique que muscle lisse » incompréhensible dans le support du muscle lisse ; non reprise.'
      ]
    },
    questions: [
      { t: 'qcm', q: 'Comment appelle-t-on une articulation fixe ?', c: ['Une diarthrose', 'Une amphiarthrose', 'Une synarthrose', 'Une énarthrose'], r: 2, e: 'Ex. : sutures du crâne.' },
      { t: 'qcm', q: 'Le rachis est un exemple de :', c: ['Diarthrose', 'Amphiarthrose', 'Synarthrose', 'Énarthrose'], r: 1, e: 'Mobilité restreinte.' },
      { t: 'multi', q: 'Quelles articulations sont des diarthroses ?', c: ['La hanche', 'Le genou', 'Les sutures du crâne', 'La scapulo-thoracique'], r: [0, 1, 3], e: "Les sutures du crâne sont des synarthroses (fixes)." },
      { t: 'qcm', q: 'Qu’est-ce qui tapisse la cavité articulaire d’une diarthrose ?', c: ['Le périoste', 'La membrane synoviale', 'Le périchondre', 'L’endoste'], r: 1, e: "Le périoste entoure l’os, le périchondre le cartilage." },
      { t: 'qcm', q: 'Combien de degrés de liberté possède une énarthrose ?', c: ['1', '2', '3', 'Aucun'], r: 2, e: 'Surface sphérique.' },
      { t: 'qcm', q: 'Quelle articulation est une énarthrose ?', c: ['La coxo-fémorale', 'La radio-carpienne', 'La huméro-ulnaire', 'L’acromio-claviculaire'], r: 0, e: 'Comme la scapulo-humérale.' },
      { t: 'qcm', q: 'L’articulation trapézo-métacarpienne est de type :', c: ['Trochoïde', 'En selle', 'Plane', 'Suture'], r: 1, e: '2 degrés de liberté, emboîtement réciproque.' },
      { t: 'qcm', q: 'Quel type d’articulation fonctionne « à pivot » ?', c: ['La trochléenne', 'La condylarthrose', 'La trochoïde', 'L’énarthrose'], r: 2, e: 'Ex. : radio-ulnaire proximale.' },
      { t: 'qcm', q: 'Quel type d’articulation réunit deux os uniquement par du cartilage ?', c: ['La syndesmose', 'La suture', 'La synchondrose', 'La diarthrose'], r: 2, e: 'Ex. : costo-sternale.' },
      { t: 'qcm', q: 'Quelle part du poids du corps représentent les muscles ?', c: ['≈ 10 %', '≈ 25 %', '≈ 40 %', '≈ 70 %'], r: 2, e: 'Plus de 600 muscles.' },
      { t: 'multi', q: 'Quels sont les rôles des muscles ?', c: ['Produire le mouvement', 'Maintenir la posture', 'Dégager de la chaleur', 'Produire les globules rouges'], r: [0, 1, 2], e: 'Aussi stabiliser les articulations.' },
      { t: 'qcm', q: 'Par quel système est contrôlé le muscle lisse ?', c: ['Le système nerveux autonome et certaines hormones', 'La volonté', 'Le cervelet uniquement', 'Le système lymphatique'], r: 0, e: "Le muscle strié squelettique est volontaire, contrôlé par le système nerveux spinal et la conscience." },
      { t: 'qcm', q: 'Quelles fibres musculaires squelettiques sont très fatigables ?', c: ['Les fibres rouges (type 1)', 'Les fibres blanches (type 2)', 'Les fibres cardiaques', 'Les fibres lisses'], r: 1, e: 'Elles sont superficielles et volumineuses.' },
      { t: 'qcm', q: 'Quelle strie partage la bande claire I ?', c: ['La ligne M', 'La zone H', 'La strie Z', 'La bande A'], r: 2, e: "La ligne M partage la zone H, au centre de la bande A." },
      { t: 'qcm', q: 'Pendant la contraction du muscle strié, quelle bande ne se modifie pas ?', c: ['La bande I', 'La zone H', 'La bande A', 'Toutes raccourcissent'], r: 2, e: 'I et H raccourcissent.' },
      { t: 'qcm', q: 'Quel neurotransmetteur agit à la plaque motrice ?', c: ['L’adrénaline', 'L’acétylcholine', 'La dopamine', 'La sérotonine'], r: 1, e: "Sa libération déclenche le potentiel d’action musculaire puis la libération de calcium." },
      { t: 'qcm', q: 'Sur quelle protéine se fixe le calcium pour déclencher la contraction ?', c: ['La troponine C', 'La myosine', 'Le collagène', 'L’élastine'], r: 0, e: 'Le site de fixation de l’actine est alors libéré.' },
      { t: 'vf', q: 'Un motoneurone innerve plusieurs fibres musculaires.', r: true, e: "Via la plaque motrice ; chaque fibre musculaire reçoit l’influx de ce motoneurone." },
      { t: 'qcm', q: 'Les sphincters sont des muscles lisses de type :', c: ['Phasique', 'Tonique', 'Strié', 'Cardiaque'], r: 1, e: 'Phasique : tube digestif, système urogénital.' },
      { t: 'qcm', q: "Mme T., 75 ans, a un genou raide et douloureux à cause de l’arthrose. Comment classer cette articulation ?", c: ["Amphiarthrose à mobilité restreinte", "Diarthrose bicondylaire (fémoro-tibiale), qui peut s’enraidir avec l’arthrose", "Syndesmose", "Synarthrose fixe"], r: 1, e: "Le genou est une diarthrose à 2 degrés de liberté ; arthrose, infection et fracture peuvent enraidir une articulation." },
      { t: 'qcm', q: "L’épaule permet flexion, abduction et rotation. Quel type d’articulation est-ce ?", c: ["Une trochléenne (1 degré)", "Une condylarthrose (2 degrés)", "Une synarthrose", "Une énarthrose (3 degrés de liberté)"], r: 3, e: "Énarthrose = surface sphérique, comme la coxo-fémorale." },
      { t: 'qcm', q: "L’articulation huméro-ulnaire ne permet que la flexion-extension. Elle est :", c: ["Trochléenne (en charnière), 1 degré de liberté", "Bicondylaire", "Une énarthrose", "En selle"], r: 0, e: "Un seul degré de liberté : charnière." },
      { t: 'multi', q: "Quelles articulations ont 2 degrés de liberté ?", c: ["Fémoro-tibiale", "Coxo-fémorale", "Radio-carpienne", "Acromio-claviculaire", "Trapézo-métacarpienne"], r: [0, 2, 4], e: "Coxo-fémorale : 3 degrés ; acromio-claviculaire : plane, 1 degré." },
      { t: 'qcm', q: "Laquelle de ces propositions est FAUSSE ?", c: ["La radio-ulnaire proximale est une trochoïde", "L’acromio-claviculaire est une articulation plane", "La symphyse pubienne est une diarthrose", "Les sutures du crâne sont des synarthroses"], r: 2, e: "La symphyse pubienne est une amphiarthrose (semi-mobile)." },
      { t: 'qcm', q: "Qu’est-ce qui distingue une symphyse d’une synchondrose ?", c: ["Symphyse : cartilage ou tissu conjonctif ; synchondrose : uniquement du cartilage", "Les deux sont des articulations fixes", "Les deux unissent les os par du tissu osseux", "Symphyse : uniquement du cartilage ; synchondrose : tissu conjonctif"], r: 0, e: "Toutes deux sont des amphiarthroses (semi-mobiles)." },
      { t: 'qcm', q: "Quelle union réunit deux os par un tissu conjonctif qui se solidifie progressivement ?", c: ["La syndesmose", "La symphyse", "La synchondrose", "La suture"], r: 3, e: "Ex. : crâne. La syndesmose réunit deux os par du tissu conjonctif sans solidification décrite." },
      { t: 'multi', q: "Quelles caractéristiques définissent une diarthrose ?", c: ["Surfaces articulaires indépendantes", "Cavité tapissée de membrane synoviale", "Absence totale de mobilité", "Union par capsule et ligaments", "Os réunis uniquement par du cartilage"], r: [0, 1, 3], e: "Union uniquement cartilagineuse = synchondrose ; absence de mobilité = synarthrose." },
      { t: 'qcm', q: "Combien de muscles compte le corps humain selon le cours ?", c: ["Plus de 2 000", "Plus de 200", "Environ 100", "Plus de 600"], r: 3, e: "Ils représentent ≈ 40 % du poids du corps." },
      { t: 'qcm', q: "Quelle est la longueur de la bande sombre A ?", c: ["≈ 1,5 µm", "≈ 15 µm", "≈ 0,8 µm", "≈ 0,15 µm"], r: 0, e: "0,8 µm = bande claire I." },
      { t: 'multi', q: "Pendant la contraction du muscle strié, que se passe-t-il ?", c: ["Les filaments fins glissent sur les filaments épais", "Les filaments d’actine raccourcissent eux-mêmes", "La bande I raccourcit", "La bande A raccourcit", "La zone H raccourcit"], r: [0, 2, 4], e: "Les filaments ne raccourcissent pas : ils glissent ; la bande A reste identique." },
      { t: 'qcm', q: "Quel est l’ordre des événements de la contraction ?", c: ["Libération de calcium → potentiel d’action → fixation sur la myosine", "Potentiel d’action → libération de calcium → fixation sur la troponine C → liaison myosine-actine", "Liaison myosine-actine → potentiel d’action → libération de calcium", "Fixation sur la troponine C → potentiel d’action → liaison actine-actine"], r: 1, e: "Le calcium libère le site de fixation de l’actine ; la tête de myosine s’y lie et pivote." },
      { t: 'qcm', q: "Laquelle de ces propositions sur le muscle lisse est FAUSSE ?", c: ["Il possède des myofibrilles et des disques Z", "Il est de type phasique dans le tube digestif", "Il est contrôlé par le système nerveux autonome et certaines hormones", "Sa contraction est involontaire, lente et durable"], r: 0, e: "Le muscle lisse n’a ni myofibrille ni disque Z : un réseau de filaments fins et épais." },
      { t: 'qcm', q: "Laquelle de ces propositions sur les fibres musculaires squelettiques est FAUSSE ?", c: ["Les fibres blanches sont superficielles et volumineuses", "Les fibres blanches (type 2) sont peu fatigables", "Les fibres rouges (type 1) sont dans les muscles profonds", "Les fibres rouges sont peu fatigables"], r: 1, e: "Les fibres blanches sont très fatigables." },
      { t: 'qcm', q: "Par quoi le muscle strié squelettique est-il contrôlé ?", c: ["Par le tissu nodal", "Par le système nerveux autonome seul", "Par le système nerveux spinal et la conscience", "Uniquement par des hormones"], r: 2, e: "SN autonome et hormones : muscle lisse ; tissu nodal : cœur." },
      { t: 'qcm', q: "Les muscles des voies respiratoires sont, selon le cours, des muscles :", c: ["Cardiaques", "Lisses de type phasique", "Lisses de type tonique", "Striés squelettiques"], r: 2, e: "Tonique : sphincters, vaisseaux, voies respiratoires ; phasique : tube digestif, système urogénital." },
      { t: 'multi', q: "Quelles causes peuvent enraidir une articulation selon le cours ?", c: ["Une infection", "La supination", "La lordose", "L’arthrose", "Une fracture"], r: [0, 3, 4], e: "Supination et lordose sont une position et une courbure normales." },
      { t: 'multi', q: "M. B. est alité depuis plusieurs semaines et perd de la masse musculaire. Quels rôles des muscles sont menacés ?", c: ["La production des cellules sanguines", "Le dégagement de chaleur", "La stabilisation des articulations", "Le maintien de la posture", "La production du mouvement"], r: [1, 2, 3, 4], e: "L’hématopoïèse est une fonction de l’os (moelle), pas du muscle." },
      { t: 'qcm', q: "Par quoi le sarcomère est-il délimité ?", c: ["Par deux bandes A", "Par deux zones H", "Par deux lignes M", "Par deux stries Z"], r: 3, e: "Sarcomère = 1 bande A + 2 demi-bandes I, entre deux stries Z." },
      { t: 'qcm', q: "Quelle articulation est une trochoïde (à pivot) ?", c: ["La radio-ulnaire distale", "La huméro-ulnaire", "La radio-ulnaire proximale", "La radio-carpienne"], r: 2, e: "Radio-ulnaire distale : syndesmose ; radio-carpienne : condylarthrose ; huméro-ulnaire : trochléenne." }
    ],
    ouvertes: [
      { q: 'Classe les articulations selon leur mobilité et donne un exemple pour chaque type.', attendu: 'Les diarthroses ont une grande mobilité (hanche, genou) : surfaces indépendantes, capsule, ligaments, membrane synoviale ; elles ont 1 à 3 degrés de liberté (énarthrose de la hanche : 3). Les amphiarthroses sont semi-mobiles (rachis, symphyse pubienne, costo-sternale). Les synarthroses sont fixes (sutures du crâne, syndesmose).', cles: ['diarthrose', 'amphiarthrose', 'synarthrose', 'mobile', 'semi-mobile', 'fixe', 'exemples'] },
      { q: 'Décris le mécanisme de la contraction du muscle strié squelettique.', attendu: 'Un motoneurone transmet un potentiel d’action à la fibre par la plaque motrice, grâce à l’acétylcholine. Le calcium est libéré rapidement et se fixe sur la troponine C, ce qui libère le site de fixation sur l’actine. La tête de myosine se lie à l’actine et pivote : les filaments fins glissent sur les filaments épais. Les bandes I et H raccourcissent, la bande A ne change pas : le sarcomère raccourcit.', cles: ['plaque motrice', 'acétylcholine', 'calcium', 'troponine C', 'actine', 'myosine', 'glissement'] }
    ]
  });

  /* ───────────── 06 · Microbiologie ───────────── */
  IFSI.ifsi({ id: 'e-b1a-microbiologie', chapitre: CH, nom: 'Le monde du vivant et les agents infectieux', icone: '🦠', couleur: '#588157', lieu: 'Laboratoire de bactériologie',
    sources: ['Biologie du vivant : le monde du vivant (G. Chemin)', 'Les agents infectieux : généralités (S. Hantz)'],
    fiche: [
      'La cellule est l’unité fondamentale de la vie : membrane plasmique, cytoplasme, organites.',
      'Procaryotes : pas de vrai noyau (bactéries, archées). Eucaryotes : vrai noyau entouré d’une double membrane.',
      'Chez les procaryotes, ADN dans le cytoplasme, pas d’organites ni de mitochondries, paroi de peptidoglycane.',
      'Bactéries : 0,2 à 6 µm ; classées par forme, mobilité, Gram, sporulation, besoins en O2…',
      'Gram – : membrane externe au-dessus du peptidoglycane ; Gram + : pas de membrane externe.',
      'Capsule (ex. pneumocoque) : protège des polynucléaires, favorise l’adhérence aux cathéters et prothèses.',
      'Virus : parasite intracellulaire obligatoire, un seul acide nucléique (ADN ou ARN) + capside, parfois une enveloppe.',
      'Champignons : eucaryotes, levures ou filamenteux. Parasites : protozoaires (toxoplasme) ou helminthes (ténia).',
      'Prions (ATNC) : protéine modifiée sans acide nucléique ; très résistants à la décontamination.',
      'Maladies à prion : Creutzfeldt-Jakob, kuru ; ESB chez la vache, tremblante chez le mouton.',
      'Risque infectieux : agent infectieux + mode de transmission + patient.',
      'Étapes : contamination → colonisation/incubation (pas de signe) → infection (signes et/ou réponse immunitaire).',
      'Défenses : barrières (peau, muqueuses), flore endogène, immunité innée et spécifique.'
    ],
    fiche_complete: {
      essentiel: [
        '<b>Procaryote</b> = pas de noyau (bactéries) ; <b>eucaryote</b> = noyau (champignons, parasites, cellules humaines).',
        'Le <b>virus</b> n’est pas une cellule : il a besoin d’une cellule hôte pour se multiplier.',
        'Le <b>prion</b> n’a ni cellule ni acide nucléique : c’est une protéine modifiée, très résistante.',
        'Infection = <b>contamination → colonisation → infection</b> ; le processus peut s’arrêter à chaque étape.'
      ],
      sections: [
        { h: 'Procaryotes et eucaryotes', tab: { h: ['', 'Procaryote', 'Eucaryote'], r: [
          ['Exemples', 'Bactéries, archées', 'Protistes, champignons, animaux, végétaux'],
          ['Taille', '≈ 1 à 10 µm', '≈ 10 à 100 µm'],
          ['Noyau', 'Pas de vrai noyau (nucléoïde)', 'Vrai noyau, double enveloppe'],
          ['ADN et synthèses', 'ADN dans le cytoplasme, tout s’y fait', 'Réplication et transcription dans le noyau, traduction dans le cytoplasme'],
          ['Organites', 'Ni organites, ni cytosquelette, ni mitochondries', 'Organites, mitochondries, cytosquelette'],
          ['Division', 'Simple', 'Mitose, méiose']] },
          note: 'Archéobactéries : milieux extrêmes (méthanogènes, halophiles, thermophiles).' },
        { h: 'Les bactéries', l: ['Très nombreuses : ≈ 10^12 sur la peau, 10^10 dans la bouche, 10^14 dans l’intestin ; la plupart non pathogènes ou bénéfiques.', 'Pathogènes : choléra, syphilis, peste, anthrax, tuberculose.', 'Classification par forme, mobilité, coloration de Gram, sporulation, température de croissance, besoins en O2, caractères biochimiques, ADN.', 'Deux noms : genre (Staphylococcus) + espèce (aureus).', 'Sporulation : quand les conditions sont défavorables (manque de nutriments, d’eau).'],
          def: [['Paroi', 'peptidoglycane ; recouverte d’une membrane externe chez les Gram –, absente chez les Gram +'], ['Capsule', 'inconstante, polysaccharidique : protège des polynucléaires et facilite l’adhérence aux tissus, cathéters, prothèses'], ['Pili (fimbriae)', 'aspect de cheveux, sexuels ou communs'], ['Flagelles', 'plus longs, donnent la mobilité']] },
        { h: 'Diagnostic bactériologique (pour information)', l: ['Direct : prélèvement au site de l’infection, examen direct (état frais, Gram), culture à 30-37 °C (≈ 48 h), biologie moléculaire.', 'Antibiogramme : sensibilité ou résistance aux antibiotiques, interprété par un biologiste.', 'Indirect : sérologie sur prélèvement sanguin.'] },
        { h: 'Les virus', l: ['Parasite intracellulaire obligatoire : utilise la machinerie de la cellule (ex. VIH et lymphocyte T).', 'Structure : acide nucléique (ADN ou ARN) + capside protéique (hélicoïdale ou icosaédrique) = nucléocapside ; parfois une enveloppe issue d’une membrane cellulaire.', 'Porte d’entrée : peau, sang, conjonctive, voies respiratoires, génitales.', 'Dissémination : voie lymphatique puis sanguine (virémie).', 'Évolution : éradication, infection chronique (hépatites B, C), voire cancer (EBV).', 'Réponse : lymphocytes T CD4, T CD8, lymphocytes B (IgM, IgG).'] },
        { h: 'Parasites et champignons', def: [['Parasite', 'vit aux dépens d’un hôte pendant tout ou partie de son cycle'], ['Protozoaires', 'unicellulaires : intestinaux (amibe, Giardia), sanguins (Plasmodium, trypanosome, leishmanie), tissulaires (toxoplasme)'], ['Helminthes (métazoaires)', 'vers : nématodes (ascaris), trématodes (douves), cestodes (ténias)'], ['Champignons', 'eucaryotes ; levures (rondes) ou filamenteux (mycélium) ; saprophytes ou parasites ; évolution parfois longue (aspergillose)']] },
        { h: 'Les prions (ATNC)', l: ['Agent transmissible non conventionnel : protéine modifiée, sans cellule ni acide nucléique, 15 à 40 nm.', 'Infectiosité conservée malgré UV, radiations, chaleur sèche ou humide, protéases : résistance à la décontamination +++.', 'La protéine normale (PrPc) change de forme au contact du prion (PrPsc), s’accumule dans les lysosomes qui éclatent : le cerveau devient spongieux.', 'Transmission : génétique, iatrogène (neurochirurgie, greffes de cornée ou dure-mère, hormone de croissance extractive), orale (farines animales, ESB).', 'Maladies : kuru, Creutzfeldt-Jakob et son nouveau variant (lié à l’ESB) ; incubation très longue, évolution mortelle en semaines ou mois.'] },
        { h: 'L’infection', def: [['Infection', 'invasion d’un organisme vivant par un agent infectieux'], ['Contagiosité', 'possibilité de transmission entre individus'], ['Contamination', 'contact avec l’agent infectieux'], ['Colonisation / incubation', 'multiplication sans signe clinique ni réponse immunitaire'], ['Infection', 'signes cliniques et/ou réponse immunitaire']],
          tab: { h: ['Infection', 'Organe cible', 'Incubation'], r: [['Localisée', 'La porte d’entrée', 'Courte'], ['Généralisée (diffusion sanguine, lymphatique, nerveuse)', 'Loin de la porte d’entrée', 'Longue']] },
          l: ['Risque infectieux = agent (nature, pouvoir pathogène, réservoir) + transmission + patient (immunité, pathologies).', 'Évolution : guérison, mort, chronicité, latence puis réactivation.', 'Défenses : peau, muqueuses (moins efficaces), flore endogène, immunité innée et spécifique (humorale et cellulaire).'] }
      ],
      chiffres: [['0,2 à 6 µm', 'taille des bactéries'], ['15 à 40 nm', 'taille des prions'], ['30-37 °C, ≈ 48 h', 'conditions et délai de culture bactérienne']],
      pieges: [
        'Le virus n’est pas une cellule et ne se multiplie pas seul.',
        'Les champignons sont des eucaryotes, pas des procaryotes.',
        'Gram – = avec membrane externe.',
        'Le prion résiste à la stérilisation habituelle (chaleur, UV).',
        'Colonisation ≠ infection : pas de signe ni de réponse immunitaire.'
      ],
      retenir: [
        'Bactérie = procaryote ; virus = parasite intracellulaire obligatoire.',
        'Prion = protéine sans acide nucléique.',
        'Trinôme : agent, transmission, patient.',
        'Infection localisée = incubation courte ; généralisée = incubation longue.'
      ],
      doutes: [
        'La comparaison bactéries/cellules humaines est tronquée dans le texte (« x10 bactéries que de cellules humaines ») : non reprise.',
        'Les protozoaires sont dits « à développement intracellulaire » alors que des exemples cités (amibe, Giardia) sont intestinaux : non repris.',
        'Le tableau ATC/ATNC est illisible dans le texte extrait ; seules les informations claires sont reprises.'
      ]
    },
    questions: [
      { t: 'qcm', q: 'Qu’est-ce qui distingue une cellule procaryote d’une cellule eucaryote ?', c: ['L’absence de vrai noyau', 'L’absence de membrane plasmique', 'L’absence d’ADN', 'L’absence de cytoplasme'], r: 0, e: "Les deux ont membrane, cytoplasme et ADN ; seul l’eucaryote a un noyau vrai." },
      { t: 'multi', q: 'Quelles caractéristiques sont celles des procaryotes ?', c: ['ADN dans le cytoplasme', 'Pas de mitochondries', 'Paroi de peptidoglycane', 'Division par mitose et méiose'], r: [0, 1, 2], e: 'Mitose et méiose concernent les eucaryotes.' },
      { t: 'qcm', q: 'Quelle est la taille des bactéries ?', c: ['15 à 40 nm', '0,2 à 6 µm', '1 mm', '100 à 500 µm'], r: 1, e: "15-40 nm = prions ; la cellule procaryote mesure environ 1 à 10 µm." },
      { t: 'qcm', q: 'Qu’est-ce qui caractérise une bactérie Gram – ?', c: ['L’absence de paroi', 'Une membrane externe au-dessus du peptidoglycane', 'L’absence de peptidoglycane', 'Un vrai noyau'], r: 1, e: 'Les Gram + n’ont pas de membrane externe.' },
      { t: 'qcm', q: 'Quel est le rôle de la capsule bactérienne ?', c: ['Donner la mobilité', 'Protéger des polynucléaires et favoriser l’adhérence aux cathéters', 'Permettre la photosynthèse', 'Fabriquer l’ADN'], r: 1, e: 'Ex. : pneumocoque.' },
      { t: 'qcm', q: 'Quelle structure donne la mobilité à la bactérie ?', c: ['La capsule', 'Les pili communs', 'Le flagelle', 'Le peptidoglycane'], r: 2, e: "La capsule protège et favorise l’adhérence ; les pili ont un aspect de cheveux." },
      { t: 'qcm', q: 'Un virus est :', c: ['Une cellule procaryote', 'Un parasite intracellulaire obligatoire', 'Un champignon microscopique', 'Une protéine sans acide nucléique'], r: 1, e: 'Il utilise la machinerie de la cellule hôte.' },
      { t: 'qcm', q: 'Comment appelle-t-on l’ensemble acide nucléique + capside ?', c: ['L’enveloppe', 'Le virion nu', 'La nucléocapside', 'Le nucléoïde'], r: 2, e: "L’enveloppe, présente chez certains virus seulement, entoure la nucléocapside." },
      { t: 'vf', q: 'Un virus contient à la fois de l’ADN et de l’ARN.', r: false, e: 'Un seul acide nucléique : ADN ou ARN.' },
      { t: 'qcm', q: 'Le toxoplasme est :', c: ['Un protozoaire', 'Un helminthe', 'Une bactérie', 'Un virus'], r: 0, e: 'Parasite unicellulaire tissulaire.' },
      { t: 'qcm', q: 'Le ténia est :', c: ['Un protozoaire', 'Une levure', 'Un cestode (helminthe)', 'Un prion'], r: 2, e: "Helminthe (ver) de type cestode ; les protozoaires sont unicellulaires." },
      { t: 'qcm', q: 'Les champignons sont des :', c: ['Procaryotes', 'Virus', 'Eucaryotes', 'Prions'], r: 2, e: 'Levures ou filamenteux.' },
      { t: 'qcm', q: 'Qu’est-ce qu’un prion ?', c: ['Un virus à ARN', 'Une protéine modifiée sans acide nucléique', 'Une bactérie sans paroi', 'Un champignon filamenteux'], r: 1, e: 'Agent transmissible non conventionnel (ATNC).' },
      { t: 'vf', q: 'Les prions résistent à la chaleur, aux UV et aux protéases.', r: true, e: 'D’où une résistance à la décontamination +++.' },
      { t: 'multi', q: 'Quelles sont des maladies à prion chez l’homme ?', c: ['Maladie de Creutzfeldt-Jakob', 'Kuru', 'Tuberculose', 'Nouveau variant de la MCJ'], r: [0, 1, 3], e: 'L’ESB touche la vache.' },
      { t: 'multi', q: 'Quels sont les 3 éléments du risque infectieux ?', c: ['L’agent infectieux', 'Le mode de transmission', 'Le patient', 'La durée prévue de l’hospitalisation'], r: [0, 1, 2], e: "Trinôme : agent (nature, pouvoir pathogène, réservoir), transmission, patient (immunité, pathologies)." },
      { t: 'qcm', q: 'Quelle étape correspond à une multiplication de l’agent sans signe clinique ni réponse immunitaire ?', c: ['La contamination', 'La colonisation / incubation', 'L’infection', 'La guérison'], r: 1, e: "Pas de signe ni de réponse immunitaire : ce n’est pas encore une infection." },
      { t: 'qcm', q: 'Une infection généralisée, avec organe cible loin de la porte d’entrée, a une incubation :', c: ['Courte', 'Longue', 'Nulle', 'Toujours de 48 h'], r: 1, e: 'Une infection localisée a une incubation courte.' },
      { t: 'qcm', q: 'Quelle barrière physique est la plus efficace ?', c: ['Les muqueuses', 'La peau', 'La salive', 'Le sang'], r: 1, e: 'Les muqueuses sont moins efficaces que la peau.' },
      { t: 'qcm', q: 'Quel examen étudie la sensibilité d’une bactérie aux antibiotiques ?', c: ['La sérologie', 'L’antibiogramme', 'L’examen à l’état frais', 'La coloration de Gram'], r: 1, e: 'Interprété par un biologiste.' },
      { t: 'qcm', q: "Le VIH infecte les lymphocytes T et utilise leurs ribosomes et leur énergie pour se multiplier. Cela illustre que le virus :", c: ["Possède ses propres ribosomes", "Est une cellule procaryote", "Est un parasite intracellulaire obligatoire", "Se divise seul par scissiparité"], r: 2, e: "Le virus n’a pas de machinerie propre : il a besoin d’une cellule hôte." },
      { t: 'qcm', q: "Laquelle de ces propositions sur les procaryotes est FAUSSE ?", c: ["Réplication, transcription et traduction ont lieu dans le cytoplasme", "Leur ADN est situé dans le cytoplasme", "Ils possèdent des mitochondries", "Ils n’ont pas de vrai noyau"], r: 2, e: "Les mitochondries sont absentes chez les procaryotes." },
      { t: 'qcm', q: "Chez un eucaryote, où se fait la traduction (synthèse des protéines) ?", c: ["Dans le cytoplasme", "Dans l’enveloppe nucléaire", "Dans le noyau", "Dans la paroi"], r: 0, e: "Réplication et transcription se font dans le noyau." },
      { t: 'qcm', q: "Quelle est la taille habituelle d’une cellule eucaryote ?", c: ["1 à 10 µm", "10 à 100 µm", "0,2 à 6 µm", "15 à 40 nm"], r: 1, e: "1-10 µm : procaryotes ; 0,2-6 µm : diamètre des bactéries ; 15-40 nm : prions." },
      { t: 'qcm', q: "Combien de bactéries habitent l’intestin selon le cours ?", c: ["10^12", "10^10", "10^14", "10^6"], r: 2, e: "10^12 sur la peau, 10^10 dans la bouche." },
      { t: 'multi', q: "Sur quels critères classe-t-on les bactéries ?", c: ["La présence d’un noyau vrai", "Les besoins en oxygène", "La forme", "La capacité à sporuler", "La coloration de Gram"], r: [1, 2, 3, 4], e: "Aucune bactérie n’a de noyau vrai : ce n’est pas un critère de classement entre elles." },
      { t: 'qcm', q: "Quand une bactérie sporule-t-elle ?", c: ["Uniquement à 37 °C", "Quand elle infecte une cellule", "Quand les conditions deviennent défavorables (carence en nutriments, manque d’eau)", "Quand elle se multiplie activement"], r: 2, e: "La spore est une forme de résistance." },
      { t: 'multi', q: "Pourquoi une bactérie capsulée (ex. pneumocoque) est-elle plus dangereuse ?", c: ["La capsule facilite son adhérence aux tissus", "La capsule facilite son adhérence aux cathéters et prothèses", "La capsule la protège de l’action des polynucléaires", "La capsule lui donne sa mobilité", "La capsule est présente chez toutes les bactéries"], r: [0, 1, 2], e: "La mobilité vient des flagelles ; la capsule est inconstante." },
      { t: 'qcm', q: "Dans « Staphylococcus aureus », que désignent les deux noms ?", c: ["Les deux désignent le genre", "Staphylococcus = famille ; aureus = genre", "Staphylococcus = genre ; aureus = espèce", "Staphylococcus = espèce ; aureus = genre"], r: 2, e: "Un 3e nom peut distinguer variétés ou sérotypes." },
      { t: 'qcm', q: "Quels sont les deux aspects possibles de la capside virale ?", c: ["Levure ou filament", "Sphérique ou spiralée", "Hélicoïdale ou icosaédrique", "Bacille ou coque"], r: 2, e: "Bacille/coque sont des formes de bactéries ; levure/filament des formes de champignons." },
      { t: 'qcm', q: "De quoi est faite l’enveloppe de certains virus ?", c: ["D’une structure glucido-lipido-protéique issue d’une membrane cellulaire", "De chitine", "De peptidoglycane", "D’ADN et d’ARN"], r: 0, e: "Peptidoglycane : paroi bactérienne ; chitine : paroi des champignons." },
      { t: 'qcm', q: "Quel est le trajet habituel d’un virus dans l’organisme ?", c: ["Virémie → porte d’entrée → ganglions", "Ganglions → porte d’entrée → peau", "Porte d’entrée → noyau des neurones uniquement", "Porte d’entrée → voie lymphatique (macrophages, ganglions) → diffusion sanguine (virémie)"], r: 3, e: "Le virus se multiplie dans les organes lymphoïdes avant la virémie." },
      { t: 'qcm', q: "Quelle association virus / évolution chronique est citée par le cours ?", c: ["VIH → hépatite chronique", "EBV → hépatite C", "VHB → lymphome", "VHB, VHC → hépatite chronique ; EBV → carcinome ou lymphome"], r: 3, e: "Certaines infections persistent et donnent des maladies chroniques voire des cancers." },
      { t: 'qcm', q: "Laquelle de ces propositions sur les prions est FAUSSE ?", c: ["Ils mesurent 15 à 40 nm", "Ils peuvent se transmettre par greffe de cornée ou de dure-mère", "Ils sont détruits par la chaleur humide habituelle", "Ils n’ont pas d’acide nucléique"], r: 2, e: "Leur infectiosité résiste à la chaleur humide ou sèche, aux UV, aux protéases." },
      { t: 'multi', q: "Quelles transmissions iatrogènes des prions le cours cite-t-il ?", c: ["Greffe de cornée", "Greffe de dure-mère", "Antibiothérapie intraveineuse", "Hormone de croissance extractive", "Neurochirurgie"], r: [0, 1, 3, 4], e: "L’antibiothérapie ne transmet pas de prion ; la voie orale (farines animales) est aussi citée." },
      { t: 'qcm', q: "Comment un prion détruit-il le cerveau ?", c: ["Il infecte les cellules de Schwann et détruit la myéline", "Il se multiplie dans le noyau des neurones", "Il sécrète une toxine bactérienne", "La protéine normale change de forme, résiste aux protéases, s’accumule dans les lysosomes qui éclatent et endommagent les neurones"], r: 3, e: "D’où l’aspect d’éponge du cerveau (encéphalopathie spongiforme)." },
      { t: 'qcm', q: "Une infection dont l’organe cible est la porte d’entrée est :", c: ["Toujours latente puis réactivée", "Toujours chronique", "Généralisée, avec une incubation longue", "Localisée, avec une incubation courte"], r: 3, e: "Si l’organe cible est loin de la porte d’entrée (diffusion), l’infection est généralisée et l’incubation longue." },
      { t: 'multi', q: "Quelles évolutions d’une infection le cours décrit-il ?", c: ["Latence puis réactivation", "Mort", "Infection chronique", "Transformation de la bactérie en prion", "Guérison"], r: [0, 1, 2, 4], e: "Une bactérie ne devient jamais un prion." },
      { t: 'qcm', q: "Laquelle de ces associations est FAUSSE ?", c: ["Le ténia est un protozoaire intestinal", "Les douves sont des trématodes", "L’ascaris est un nématode", "Plasmodium est un protozoaire sanguin"], r: 0, e: "Le ténia est un cestode, donc un helminthe (métazoaire pluricellulaire)." },
      { t: 'multi', q: "Quelles propositions sur les champignons sont exactes ?", c: ["Ils existent sous forme de levures ou de filaments", "Ce sont des eucaryotes", "Leur paroi est en peptidoglycane", "Ils se reproduisent par bourgeonnement ou scissiparité", "Ils sont saprophytes ou parasites"], r: [0, 1, 3, 4], e: "Leur paroi rigide est en chitine ; le peptidoglycane est bactérien." }
    ],
    ouvertes: [
      { q: 'Compare bactérie, virus et prion.', attendu: 'La bactérie est un organisme unicellulaire procaryote (sans noyau), avec une paroi de peptidoglycane, qui se divise seule ; elle est sensible aux antibiotiques. Le virus n’est pas une cellule : un seul acide nucléique (ADN ou ARN) dans une capside, parfois une enveloppe ; il doit parasiter une cellule pour se multiplier. Le prion n’a ni cellule ni acide nucléique : c’est une protéine modifiée qui transforme la protéine normale ; il est très résistant à la décontamination.', cles: ['procaryote', 'peptidoglycane', 'acide nucléique', 'capside', 'parasite intracellulaire', 'protéine modifiée', 'résistant'] },
      { q: 'Décris les étapes de l’infection et les défenses de l’organisme.', attendu: 'Contamination (contact avec l’agent par une porte d’entrée), colonisation ou incubation (multiplication sans signe ni réponse immunitaire), puis infection (signes cliniques et/ou réponse immunitaire). Le processus peut s’arrêter à chaque étape. L’infection peut être localisée (incubation courte) ou généralisée (diffusion sanguine, lymphatique ou nerveuse, incubation longue). Défenses : peau et muqueuses, flore endogène, immunité innée puis spécifique (anticorps et cellulaire).', cles: ['contamination', 'colonisation', 'incubation', 'infection', 'localisée', 'généralisée', 'peau', 'flore', 'immunité'] }
    ]
  });

  /* ───────────── 07 · Précautions (1) : précautions standards ───────────── */
  IFSI.ifsi({ id: 'e-b1a-precautions-standards', chapitre: CH, nom: 'Précautions standards', icone: '🧴', couleur: '#1d70a2', lieu: 'Service d’hygiène',
    sources: ['PS : champ d’application, hygiène des mains, EPI, hygiène respiratoire, excrétas, environnement (E. Couvé-Deacon)'],
    fiche: [
      'Précautions standards (PS) : nées en France en 1998, version actuelle 2017.',
      'À appliquer lors de tout soin, par tout soignant, pour tout patient, quel que soit son statut infectieux.',
      'But : éviter la transmission croisée (patient-patient, patient-soignant, soignant-patient) et la diffusion des BMR.',
      'Le manuportage est le mode essentiel de transmission croisée.',
      'Prérequis : manches courtes, ongles courts sans vernis ni faux ongles, aucun bijou (pas d’alliance), cheveux attachés.',
      'SHA : avant et après contact patient, avant un soin propre, entre deux soins, avant et après les gants.',
      'Friction SHA seulement sur des mains visiblement propres et sèches.',
      'Lavage au savon : mains sales ou souillées, contact avec sang ou liquide biologique, C. difficile, gale.',
      'Gants : 1 paire = 1 geste = 1 patient ; ils ne remplacent pas l’hygiène des mains.',
      'Masque chirurgical : protège de l’émission ; APR (FFP1, FFP2, FFP3) : protège de l’inhalation.',
      'Masque chirurgical ≤ 3 h ; APR : port continu < 1 h, 3-4 h maximum.',
      'Matériel critique (vasculaire, cavité stérile) : stérilisation ; semi-critique (muqueuse) : désinfection intermédiaire ; non critique (peau saine) : bas niveau.',
      'On ne stérilise ou ne désinfecte bien que ce qui est propre.'
    ],
    fiche_complete: {
      essentiel: [
        'Les PS s’appliquent <b>à tout patient, pour tout soin, par tout soignant</b>.',
        'La <b>friction hydro-alcoolique</b> est la technique de référence ; le lavage reste obligatoire si mains sales, contact avec sang/liquides biologiques, C. difficile ou gale.',
        'Les mains doivent être <b>sans bijou, ongles courts sans vernis</b>, avec une tenue à manches courtes.',
        '<b>Le gant ne remplace pas l’hygiène des mains</b> : SHA avant et après.'
      ],
      sections: [
        { h: 'Le cycle de l’infection', p: ['Agent biologique → réservoir → source (porte de sortie) → transmission → porte d’entrée → hôte réceptif. Les PS agissent pour rompre ce cycle.'] },
        { h: 'Champ d’application', l: ['Créées en 1998 (circulaire DGS/DH n° 98/249 du 20 avril 1998), actualisées en 2017.', 'Lors de tout contact avec du sang, des liquides biologiques ou tout produit d’origine humaine.', 'Systématiques : tout soin, tout soignant, tout patient quel que soit son statut infectieux.', 'Objectifs : éviter la transmission croisée et maîtriser la diffusion des bactéries multirésistantes (BMR).', 'Cadre : Code de la santé publique, Code du travail, politique de l’établissement.'],
          note: 'Les 7 volets des PS : champ d’application, hygiène des mains, EPI, hygiène respiratoire, prévention des AES, gestion des excrétas, gestion de l’environnement.' },
        { h: 'Hygiène du personnel et tenue', l: ['Douche quotidienne avant la prise de poste, linge de corps changé.', 'Hygiène des mains avant de mettre et après avoir retiré la tenue.', 'Blouse dédiée, de l’hôpital, à manches courtes, propre, entretenue par la blanchisserie ; ne pas rentrer chez soi avec.', 'Cheveux propres et attachés, barbe courte.'] },
        { h: 'Hygiène des mains', tab: { h: ['Technique', 'Quand'], r: [
          ['Friction avec SHA (référence)', 'Avant et après tout contact patient ; avant et après un soin propre ou invasif ; entre deux soins chez le même patient ; avant de mettre et après avoir retiré des gants'],
          ['Lavage au savon doux', 'Mains visiblement sales ou souillées ; après contact avec du sang ou des liquides biologiques ; cas particuliers (C. difficile, gale)']] },
          l: ['SHA uniquement sur mains visiblement propres et sèches.', 'Le lavage est une action mécanique, moins efficace que la SHA.', 'Prérequis : manches courtes, ongles courts sans vernis ni faux ongles, aucun bijou aux mains et poignets (alliance interdite).'] },
        { h: 'Équipements de protection individuelle', l: ['Gants : 1 paire = 1 geste = 1 patient ; SHA avant de les mettre et après les avoir retirés.', 'Ne pas porter de gants si la peau du patient est saine et sans risque de contact avec des liquides biologiques, sans portage de BMR et sans infection transmissible par contact.', 'Protection de la tenue (tablier) et du visage (masque, lunettes) si risque de projection.'],
          tab: { h: ['Masque', 'Protège contre', 'Types', 'Durée'], r: [
            ['Masque à usage médical (chirurgical)', 'L’émission de micro-organismes', 'I, II, IR, IIR (plus ou moins filtrant, résistant aux éclaboussures)', '≤ 3 h'],
            ['Appareil de protection respiratoire (APR)', 'L’inhalation de micro-organismes (tuberculose, rougeole, varicelle)', 'FFP1, FFP2, FFP3 (filtration et étanchéité croissantes)', 'Port continu < 1 h ; 3-4 h maximum']] },
          note: 'Bon usage : bien ajusté sur nez, bouche et menton ; SHA avant et après manipulation ; ne plus le toucher, ne pas le porter en collier ; le changer s’il est souillé, mouillé ou mal placé ; le jeter à la fin du soin.' },
        { h: 'Hygiène respiratoire et excrétas', l: ['Hygiène respiratoire : éviter la transmission de micro-organismes portés par les gouttelettes (grosses particules) émises autour du malade, notamment les virus respiratoires hivernaux.', 'Gestion des excrétas : la flore digestive se transmet beaucoup pendant les soins (enjeu des BHRe).'] },
        { h: 'Gestion de l’environnement et du matériel', tab: { h: ['Risque', 'Matériel', 'Usage', 'Traitement'], r: [
          ['Haut', 'Critique', 'Système vasculaire ou cavité stérile', 'Stérilisation ou désinfection de haut niveau'],
          ['Médian', 'Semi-critique', 'Muqueuse ou peau lésée', 'Désinfection de niveau intermédiaire'],
          ['Bas', 'Non critique', 'Peau intacte', 'Désinfection de bas niveau']] },
          l: ['Gants indispensables ; masque, lunettes, tablier si risque de projection.', 'Privilégier le matériel à usage unique.', 'Matériel immergeable : bain détergent-désinfectant (pré-désinfection), rincer, sécher.', 'Matériel non immergeable : essuyage humide avec une lavette à usage unique imprégnée de détergent-désinfectant, sans rincer.', 'Matériel immergeable, 6 étapes : pré-désinfection, nettoyage, rinçage, séchage, stérilisation ou désinfection, traçabilité et stockage.'] }
      ],
      chiffres: [['1998 / 2017', 'création / version actuelle des PS'], ['≤ 3 h', 'durée d’un masque chirurgical'], ['< 1 h', 'port continu d’un APR'], ['6', 'étapes de traitement du matériel immergeable']],
      pieges: [
        'La SHA ne s’utilise pas sur des mains visiblement sales ou mouillées.',
        'Le masque chirurgical protège les autres (émission) ; le FFP protège le porteur (inhalation).',
        'L’alliance est interdite.',
        'Porter des gants sans indication est un mésusage.',
        'Après contact avec du sang : lavage des mains, pas seulement SHA.'
      ],
      cas: [{ t: 'Tu viens de faire une toilette chez un patient porteur de C. difficile.', r: ['SHA après le retrait des gants ne suffit pas : lavage des mains au savon (cas particulier C. difficile), puis friction SHA.', 'Appliquer les précautions contact spécifiques (PCC+) : bionettoyage de la chambre à l’eau de javel.'] }],
      retenir: [
        'PS = tout patient, tout soin, tout soignant.',
        'SHA = référence ; lavage si mains sales, sang, C. difficile, gale.',
        '1 paire de gants = 1 geste = 1 patient.',
        'Critique → stérilisation ; semi-critique → intermédiaire ; non critique → bas niveau.',
        'On ne désinfecte bien que ce qui est propre.'
      ],
      doutes: [
        'Hygiène respiratoire : taille des gouttelettes tronquée et distance « 1,5 m à 6 m » autour du malade peu claire dans le texte extrait : non reprises.',
        'Les PDF « hygiène respiratoire » et « gestion des excrétas » sont presque entièrement en images : leur contenu détaillé n’a pas pu être utilisé.'
      ]
    },
    questions: [
      { t: 'qcm', q: 'À quels patients s’appliquent les précautions standards ?', c: ['Uniquement aux patients infectés', 'À tous les patients, quel que soit leur statut infectieux', 'Uniquement aux patients porteurs de BMR', 'Uniquement en réanimation'], r: 1, e: 'Tout soin, tout soignant, tout patient.' },
      { t: 'qcm', q: 'En quelle année sont nées les précautions standards en France ?', c: ['1988', '1998', '2009', '2017'], r: 1, e: 'Actualisées en 2017.' },
      { t: 'qcm', q: 'Quel est le mode essentiel de la transmission croisée ?', c: ['L’air', 'L’eau', 'Le manuportage', 'L’alimentation'], r: 2, e: 'D’où l’importance de l’hygiène des mains.' },
      { t: 'multi', q: 'Quels sont des prérequis à l’hygiène des mains ?', c: ['Manches courtes', 'Ongles courts sans vernis', 'Pas de bijou aux mains ni aux poignets', 'Alliance autorisée si lisse'], r: [0, 1, 2], e: 'L’alliance est interdite.' },
      { t: 'qcm', q: 'Sur quelles mains peut-on utiliser une SHA ?', c: ['Des mains visiblement propres et sèches', 'Des mains souillées de sang', 'Des mains mouillées', 'Des mains gantées souillées'], r: 0, e: "Sur mains souillées ou mouillées, il faut d’abord un lavage puis un séchage." },
      { t: 'multi', q: 'Dans quels cas faut-il se laver les mains au savon ?', c: ['Mains visiblement sales', 'Après contact avec du sang', 'Patient atteint de gale ou de C. difficile', 'Avant tout contact avec un patient propre'], r: [0, 1, 2], e: 'Dans les autres cas, on utilise la SHA.' },
      { t: 'vf', q: 'Le lavage des mains au savon doux est plus efficace que la friction hydro-alcoolique.', r: false, e: 'Il est moins efficace : c’est une action mécanique.' },
      { t: 'qcm', q: 'Quelle règle s’applique au port de gants ?', c: ['1 paire par patient pour toute la journée', '1 paire = 1 geste = 1 patient', '1 paire pour deux patients voisins', 'Les gants dispensent de la SHA'], r: 1, e: 'SHA avant de les mettre et après les avoir retirés.' },
      { t: 'vf', q: 'Il faut porter des gants pour tout contact avec la peau saine d’un patient sans infection ni BMR.', r: false, e: 'C’est un mésusage : sans risque, pas de gants.' },
      { t: 'qcm', q: 'Contre quoi protège le masque chirurgical ?', c: ['L’inhalation de micro-organismes', 'L’émission de micro-organismes', 'Les produits chimiques', 'Les rayonnements'], r: 1, e: 'L’APR (FFP) protège de l’inhalation.' },
      { t: 'qcm', q: 'Quel équipement protège le soignant de l’inhalation de micro-organismes ?', c: ['Le masque chirurgical de type I', 'L’APR de type FFP', 'La charlotte', 'Le tablier'], r: 1, e: 'FFP1, FFP2, FFP3 : filtration croissante.' },
      { t: 'qcm', q: 'Quelle est la durée maximale d’utilisation d’un masque chirurgical ?', c: ['1 h', '3 h', '8 h', '24 h'], r: 1, e: "Au-delà, ou s’il est mouillé ou souillé, on le change." },
      { t: 'multi', q: 'Quelles sont les règles de bon usage du masque ?', c: ['Couvrir nez, bouche et menton', 'Ne plus le toucher une fois en place', 'Le changer s’il est mouillé ou souillé', 'Le garder en collier entre deux soins'], r: [0, 1, 2], e: "Ne jamais le porter en collier ni le repositionner." },
      { t: 'qcm', q: 'Un matériel introduit dans le système vasculaire est classé :', c: ['Non critique', 'Semi-critique', 'Critique', 'Sans risque'], r: 2, e: 'Il doit être stérilisé (ou désinfecté de haut niveau).' },
      { t: 'qcm', q: 'Quel niveau de traitement pour un matériel en contact avec une muqueuse ?', c: ['Désinfection de bas niveau', 'Désinfection de niveau intermédiaire', 'Aucun traitement', 'Simple rinçage'], r: 1, e: 'Matériel semi-critique.' },
      { t: 'qcm', q: 'Comment entretient-on un matériel non immergeable ?', c: ['Essuyage humide avec un détergent-désinfectant, sans rincer', 'Trempage dans l’eau de javel pure', 'Passage à l’autoclave', 'Rinçage à l’eau seule'], r: 0, e: 'Avec une lavette à usage unique.' },
      { t: 'qcm', q: 'Quelle est la première étape du traitement d’un matériel immergeable ?', c: ['La stérilisation', 'Le séchage', 'La pré-désinfection', 'Le stockage'], r: 2, e: 'Puis nettoyage, rinçage, séchage, stérilisation ou désinfection, traçabilité et stockage.' },
      { t: 'vf', q: 'On ne stérilise ou ne désinfecte bien que ce qui est propre.', r: true, e: 'Aucune étape ne doit être négligée.' },
      { t: 'qcm', q: 'Concernant la tenue professionnelle, quelle affirmation est juste ?', c: ['On peut rentrer chez soi avec sa blouse', 'Elle est à manches courtes et entretenue par la blanchisserie de l’hôpital', 'Un gilet personnel peut se porter par-dessus', 'Elle se change une fois par semaine'], r: 1, e: "Blouse de l’hôpital, dédiée, propre, entretenue par la blanchisserie ; on ne rentre pas chez soi avec." },
      { t: 'qcm', q: "Tu viens de prendre la tension d’un patient (peau saine, sans BMR ni infection transmissible), sans gants. Avant d’aller voir le patient suivant :", c: ["Tu te laves obligatoirement les mains au savon", "Aucune hygiène des mains n’est nécessaire pour un contact bref", "Tu fais une friction hydro-alcoolique", "Tu mets des gants pour le patient suivant sans hygiène des mains"], r: 2, e: "SHA après tout contact direct avec un patient ; le lavage est réservé aux mains sales, au sang, à C. difficile et à la gale." },
      { t: 'qcm', q: "Après avoir vidé un bassin et retiré tes gants, tes mains sont visiblement souillées. Que fais-tu ?", c: ["Une friction SHA directement", "Un lavage des mains au savon doux", "Une nouvelle paire de gants", "Un essuyage avec une compresse sèche"], r: 1, e: "La SHA ne s’applique que sur des mains visiblement propres et sèches." },
      { t: 'qcm', q: "Tu viens de te laver les mains et elles sont encore humides. Pour la friction SHA :", c: ["Tu la remplaces par des gants", "Tu l’appliques tout de suite sur les mains humides", "Tu les rinces à nouveau à l’eau", "Tu les sèches d’abord : la SHA s’applique sur mains propres et sèches"], r: 3, e: "La friction n’est efficace que sur des mains sèches." },
      { t: 'qcm', q: "Une collègue garde son alliance et porte un vernis à ongles transparent. Qu’en penses-tu ?", c: ["Ce n’est pas conforme : ni bijou ni vernis", "C’est conforme car le vernis est transparent", "C’est conforme si l’alliance est lisse", "C’est conforme si elle porte des gants"], r: 0, e: "Prérequis : ongles courts sans vernis ni faux ongles, aucun bijou aux mains et aux poignets (alliance interdite)." },
      { t: 'qcm', q: "Laquelle de ces propositions sur les précautions standards est FAUSSE ?", c: ["Elles ne concernent que les patients au statut infectieux connu", "Elles visent à maîtriser la diffusion des BMR", "Elles s’appliquent à tout patient", "Elles concernent tout contact avec du sang ou des liquides biologiques"], r: 0, e: "Elles s’appliquent quel que soit le statut infectieux du patient." },
      { t: 'multi', q: "Quelles transmissions croisées les PS cherchent-elles à éviter ?", c: ["De soignant à patient", "Uniquement par voie sanguine", "De patient à patient", "De patient à soignant", "Uniquement par voie aérienne"], r: [0, 2, 3], e: "La transmission croisée passe surtout par les mains (manuportage)." },
      { t: 'multi', q: "Quand une friction SHA est-elle indiquée ?", c: ["Avant de mettre et après avoir retiré des gants", "Uniquement en fin de poste", "Avant un contact direct avec le patient", "Après un contact direct avec le patient", "Entre deux soins chez un même patient"], r: [0, 2, 3, 4], e: "Aussi avant et après tout soin propre ou acte invasif." },
      { t: 'qcm', q: "Tu poses un brassard à tension sur la peau saine d’un patient sans BMR ni infection transmissible par contact. Pour les gants :", c: ["Pas de gants, hygiène des mains avant et après", "Gants obligatoires", "Double paire de gants", "Gants stériles"], r: 0, e: "Porter des gants sans risque de contact avec des liquides biologiques est un mésusage." },
      { t: 'qcm', q: "Tu entres dans la chambre d’un patient atteint de rougeole. Quel masque te protège ?", c: ["Un masque chirurgical de type I", "Un appareil de protection respiratoire (APR, type FFP)", "Aucun masque, le tablier suffit", "Un masque chirurgical de type IIR"], r: 1, e: "Le masque chirurgical protège de l’émission ; contre l’inhalation (tuberculose, rougeole, varicelle), il faut un APR." },
      { t: 'qcm', q: "Quelle est la durée de port continu recommandée pour un APR ?", c: ["3 à 4 h", "Moins de 1 h", "3 h maximum", "8 h"], r: 1, e: "3 à 4 h est la durée maximale d’utilisation donnée par le fabricant ; 3 h correspond au masque chirurgical." },
      { t: 'qcm', q: "Comment évoluent les APR FFP1, FFP2 et FFP3 ?", c: ["Ce sont des masques chirurgicaux", "Filtration décroissante de FFP1 à FFP3", "Ils ne protègent que des éclaboussures", "Filtration et étanchéité croissantes de FFP1 à FFP3"], r: 3, e: "Les types I, II, IR, IIR sont les masques chirurgicaux." },
      { t: 'qcm', q: "Pour un masque chirurgical de type IIR, que signifie le « R » ?", c: ["Résistant aux éclaboussures", "Renforcé pour plus de 3 h", "Respiratoire (protège de l’inhalation)", "Réutilisable"], r: 0, e: "Un masque chirurgical reste un masque anti-émission, même de type IIR." },
      { t: 'qcm', q: "Laquelle de ces règles d’usage du masque est FAUSSE ?", c: ["Le jeter dans un sac à déchets à la fin du soin", "Faire une hygiène des mains avant et après l’avoir manipulé", "Le repositionner régulièrement pendant le soin", "Couvrir nez, bouche et menton"], r: 2, e: "Une fois en place, on ne le touche plus et on ne le repositionne pas ; on le change s’il est mal placé." },
      { t: 'qcm', q: "Un dispositif réutilisable entre en contact avec une muqueuse. Quel traitement ?", c: ["Stérilisation (critique)", "Désinfection de bas niveau (non critique)", "Aucun traitement si visuellement propre", "Désinfection de niveau intermédiaire (semi-critique)"], r: 3, e: "Semi-critique = contact avec muqueuse ou peau lésée." },
      { t: 'qcm', q: "Un brassard à tension (contact avec la peau intacte) est classé :", c: ["Critique : stérilisation", "Critique : désinfection de haut niveau", "Semi-critique : désinfection intermédiaire", "Non critique : désinfection de bas niveau"], r: 3, e: "Peau intacte = risque bas." },
      { t: 'qcm', q: "Un instrument introduit dans une cavité stérile doit subir :", c: ["Une désinfection de niveau intermédiaire", "Un simple nettoyage", "Une désinfection de bas niveau", "Une stérilisation ou une désinfection de haut niveau"], r: 3, e: "Matériel critique = haut risque." },
      { t: 'qcm', q: "Quel est l’ordre des étapes de traitement d’un matériel immergeable ?", c: ["Pré-désinfection, nettoyage, rinçage, séchage, stérilisation ou désinfection, traçabilité et stockage", "Nettoyage, stérilisation, pré-désinfection, rinçage, séchage, stockage", "Rinçage, séchage, pré-désinfection, nettoyage, stérilisation, stockage", "Stérilisation, nettoyage, rinçage, séchage, pré-désinfection, stockage"], r: 0, e: "On ne stérilise bien que ce qui est propre : nettoyage avant stérilisation." },
      { t: 'qcm', q: "Laquelle de ces propositions sur l’entretien d’un matériel non immergeable est FAUSSE ?", c: ["Il faut rincer après l’essuyage", "On utilise un détergent-désinfectant de surface", "On réalise un essuyage humide", "On utilise une chiffonnette à usage unique"], r: 0, e: "Le cours précise : ne pas rincer." },
      { t: 'multi', q: "Quelles règles d’hygiène du personnel le cours impose-t-il ?", c: ["Douche quotidienne avant la prise de poste", "Linge de corps changé après la douche", "Blouse lavée à domicile", "Hygiène des mains avant de revêtir la tenue professionnelle", "Hygiène des mains après avoir enlevé la tenue"], r: [0, 1, 3, 4], e: "La blouse est entretenue par la blanchisserie de l’hôpital ; on ne rentre pas chez soi avec." },
      { t: 'qcm', q: "Pourquoi la gestion des excrétas fait-elle partie des précautions standards ?", c: ["Parce qu’elle ne concerne que les patients diarrhéiques connus", "Parce qu’elle remplace l’hygiène des mains", "Parce que les excrétas transmettent surtout des virus respiratoires", "Parce que la flore digestive se transmet beaucoup pendant les soins, notamment les BHRe"], r: 3, e: "Les PS concernent tout patient, pas seulement ceux dont on connaît la diarrhée." }
    ],
    ouvertes: [
      { q: 'Quand dois-tu réaliser une friction hydro-alcoolique, et quand dois-tu te laver les mains au savon ?', attendu: 'Friction SHA (référence, sur mains propres et sèches) : avant et après tout contact avec un patient, avant et après un soin propre ou invasif, entre deux soins chez le même patient, avant de mettre et après avoir retiré des gants. Lavage au savon : mains visiblement sales ou souillées, après contact avec du sang ou des liquides biologiques, et dans des cas particuliers comme C. difficile ou la gale. Prérequis : manches courtes, ongles courts sans vernis, aucun bijou.', cles: ['avant et après contact', 'gants', 'mains propres et sèches', 'mains sales', 'sang', 'C. difficile', 'gale', 'sans bijou'] },
      { q: 'Explique le classement du matériel selon le risque infectieux.', attendu: 'Matériel critique (haut risque) : introduit dans le système vasculaire ou une cavité stérile ; stérilisation ou désinfection de haut niveau. Semi-critique (risque médian) : contact avec une muqueuse ou une peau lésée ; désinfection de niveau intermédiaire. Non critique (risque bas) : contact avec la peau intacte ; désinfection de bas niveau. On privilégie l’usage unique, et on ne désinfecte bien que ce qui est propre.', cles: ['critique', 'stérilisation', 'semi-critique', 'muqueuse', 'intermédiaire', 'non critique', 'peau intacte', 'bas niveau'] }
    ]
  });

  /* ───────────── 07 · Précautions (2) : précautions complémentaires ───────────── */
  IFSI.ifsi({ id: 'e-b1a-precautions-complementaires', chapitre: CH, nom: 'Précautions complémentaires et isolement protecteur', icone: '🚪', couleur: '#1d70a2', lieu: 'Service d’hygiène',
    sources: ['PC : généralités et contact (E. Couvé-Deacon)', 'PC spécifiques et isolement protecteur (E. Couvé-Deacon)', 'Précautions complémentaires respiratoires (M. Coppry)'],
    fiche: [
      'Les précautions complémentaires s’ajoutent aux PS, selon le mode de transmission de l’agent, dès la suspicion.',
      'But : rompre la chaîne de transmission et faire barrière avant la sortie de la chambre.',
      'PC contact : BMR, plaies, infections urinaires, entériques, herpès, gale…',
      'PC contact : chambre individuelle, tablier à usage unique pour tout soin contact, matériel dédié.',
      'PC contact spécifiques (PCC+) : gale, Clostridium difficile, BHRe.',
      'C. difficile : bionettoyage à l’eau de javel + lavage des mains puis SHA.',
      'Gale : linge traité par acaricide + lavage des mains puis SHA.',
      'BHRe : EPC (entérobactéries productrices de carbapénémase) et ERV (entérocoques résistants à la vancomycine).',
      'Patient rapatrié de l’étranger : dépistage rectal + précautions contact en attendant le résultat.',
      'PcR simples (grippe, Covid, VRS) : masque à usage médical ; FFP2 si geste générant des aérosols.',
      'PcR renforcées (tuberculose sensible, varicelle, rougeole) : FFP2 mis avant d’entrer et retiré après la sortie.',
      'PcR maximales (tuberculose XDR) : chambre en pression négative, air traité à 6 volumes/h minimum.',
      'Isolement protecteur : patients immunodéprimés, sur prescription médicale ; protège le patient.',
      'Isolement protecteur : air filtré HEPA (aspergillose), eau filtrée (légionellose), pas de plantes ni fleurs.'
    ],
    fiche_complete: {
      essentiel: [
        'Précautions complémentaires = <b>en plus des PS</b>, selon le mode de transmission, <b>dès la suspicion</b>.',
        'Contact → <b>tablier</b> ; respiratoire simple → <b>masque à usage médical</b> ; renforcée → <b>FFP2</b>.',
        'C. difficile et gale : <b>lavage des mains au savon puis SHA</b>.',
        'L’isolement protecteur <b>empêche les germes d’entrer</b> chez un patient immunodéprimé.'
      ],
      sections: [
        { h: 'Principe', l: ['Rompre la chaîne : réservoir → porte de sortie → transmission → porte d’entrée (inhalation, ingestion, peau, muqueuses) → hôte réceptif.', 'Hôte réceptif (terrain) : âge, comorbidités, grossesse, immunosuppresseurs. Agent : virulence, pathogénicité, inoculum.', 'Mises en place à la découverte d’un agent pathogène, choisies selon sa transmission, dès la suspicion, toujours en complément des PS.'],
          tab: { h: ['Type', 'Objectif'], r: [
            ['Contact (PCC)', 'Transmission par contact direct ou indirect'],
            ['Gouttelettes (PCG)', 'Particules > 5 µm (salive, sécrétions respiratoires hautes)'],
            ['Air (PCA)', 'Fines particules < 5 µm (droplet nuclei, poussières)'],
            ['Contact spécifiques (PCC+)', 'Gale, C. difficile, BHRe'],
            ['Isolement protecteur', 'Protéger un patient immunodéprimé']] },
          note: 'Le cours le plus récent regroupe gouttelettes et air sous le nom de précautions complémentaires respiratoires (PcR), à 3 niveaux.' },
        { h: 'Précautions contact', p: ['Éviter la transmission lors d’un contact physique avec le patient (y compris peau saine) ou son environnement.'],
          l: ['Indications : BMR (colonisation ou infection), infections urinaires, bronchiques, plaies, escarres, infections entériques, infections cutanées (panaris), herpès, zona (+ air chez l’immunodéprimé), varicelle (+ air), bronchiolite à VRS (+ gouttelettes).', 'Chambre individuelle.', 'Pas de protection systématique à l’entrée ; tablier plastique à usage unique pour tout soin contact ; masque chirurgical si localisation respiratoire.', 'Matériel à usage unique ou dédié ; déplacements limités.', 'Visiteurs : pas de protection sur la tenue civile, FHA avant et après la visite.', 'Pas de mesure particulière pour déchets, linge, vaisselle, entretien.'] },
        { h: 'Précautions contact spécifiques', tab: { h: ['Situation', 'Mesures en plus'], r: [
          ['Clostridium difficile', 'Bionettoyage à l’eau de javel ; lavage des mains + SHA'],
          ['Gale', 'Linge traité avec un acaricide ; lavage des mains + SHA'],
          ['BHRe (EPC, ERV)', 'Chambre individuelle (± regroupement), surblouse + tablier + gants à chaque entrée, SHA avant et après contact, sorties limitées, matériel dédié, gestion des excrétas +++, bionettoyage renforcé (vapeur), informer les services d’accueil']] },
          l: ['Découverte d’une BHRe dans un service : dépistage prioritaire des patients contacts.', 'Patient rapatrié de l’étranger : dépistage digestif (écouvillonnage rectal ou coproculture) pour EPC, ERV, BLSE, avec précautions contact en attendant le résultat.'] },
        { h: 'Précautions complémentaires respiratoires', p: ['Objectif : éviter la transmission de micro-organismes véhiculés dans l’air. Elle dépend du pathogène (virulence, dose infectante, survie), de l’individu source, de l’environnement (température, humidité, ventilation) et de l’hôte. Les gestes générant des aérosols (PGA) augmentent le risque.'],
          tab: { h: ['Niveau', 'Exemples', 'Professionnels', 'Chambre', 'Sorties et visites'], r: [
            ['Simples', 'Grippe, Covid, VRS, méningocoque, streptocoques A et B', 'Masque à usage médical mis avant d’entrer, retiré après ; FFP2 si PGA', 'Individuelle, porte fermée ; patient masqué quand quelqu’un entre', 'Possibles et encadrées, avec masque à usage médical'],
            ['Renforcées', 'Tuberculose à germe sensible, varicelle (VZV), rougeole', 'APR FFP2 mis avant d’entrer, retiré après la sortie', 'Individuelle, porte fermée, air traité à 6 volumes/h ou aération régulière', 'Sorties au strict nécessaire avec FFP2 ; visites limitées avec FFP2'],
            ['Maximales', 'Tuberculose XDR (très résistante)', 'APR FFP2 mis avant d’entrer, retiré après la sortie', 'Individuelle, porte fermée, ≥ 6 volumes/h, pression négative, suivi du CO2', 'Sorties au strict nécessaire avec FFP2 ; visites limitées avec FFP2']] } },
        { h: 'Isolement protecteur', p: ['Barrière pour que les micro-organismes n’entrent pas chez un patient immunodéprimé, dès l’entrée dans la chambre. C’est une prescription médicale.'],
          l: ['Indications : onco-hématologie (aplasie, neutropénie), grands brûlés, prématurés, greffés (rein, moelle osseuse ++++).', 'Patient : signalisation sur la porte, chambre individuelle porte fermée, équipements réduits, air filtré HEPA (aspergillose), eau à filtration terminale (légionellose), visites et déplacements limités.', 'Alimentation : aliments à risque aspergillaire exclus, eau embouteillée, vaisselle lavée à plus de 60 °C ou stérilisée ; linge stérile ou emballé individuellement ; pas de plantes ni de fleurs coupées.', 'Personnel : PS +++, masque chirurgical, charlotte, surblouse et gants dès l’entrée ; surblouse stérile pour les gestes invasifs ; pas de surchaussures ; matériel dédié nettoyé après chaque usage.'],
          def: [['Aspergillose', 'risque lié à l’air (Aspergillus fumigatus) : travaux, cartons, poussières'], ['Légionellose', 'risque lié à l’eau (Legionella pneumophila)']] }
      ],
      chiffres: [['> 5 µm / < 5 µm', 'gouttelettes / fines particules aériennes'], ['6 volumes/h', 'traitement d’air des PcR renforcées et maximales'], ['> 60 °C', 'lavage de la vaisselle en isolement protecteur']],
      pieges: [
        'L’isolement protecteur protège le patient ; les autres précautions protègent l’entourage.',
        'En PC contact, pas de protection systématique à l’entrée : tablier pour les soins contact.',
        'FFP2 : mis avant d’entrer, retiré après être sorti.',
        'En isolement protecteur, pas de surchaussures.',
        'Les précautions se mettent en place dès la suspicion, sans attendre le résultat.'
      ],
      cas: [{ t: 'Un patient est admis après une hospitalisation à l’étranger.', r: ['Dépistage digestif (écouvillonnage rectal ou coproculture) à la recherche d’EPC, ERV, BLSE.', 'Précautions complémentaires contact en attendant les résultats.'] },
        { t: 'Tu dois entrer dans la chambre d’un patient suspect de tuberculose pulmonaire sensible.', r: ['PcR renforcées : chambre individuelle porte fermée.', 'Mettre un APR FFP2 avant d’entrer, le retirer après être sorti.', 'Le patient porte un masque à usage médical quand quelqu’un entre.'] }],
      retenir: [
        'PC = PS + mesures selon la transmission, dès la suspicion.',
        'Contact : tablier, matériel dédié, chambre seule.',
        'Grippe = PcR simples ; tuberculose, rougeole, varicelle = PcR renforcées.',
        'BHRe = EPC + ERV.',
        'Isolement protecteur : HEPA, eau filtrée, pas de fleurs.'
      ],
      doutes: [
        'Le cours de 2019 classe les gouttelettes et l’air séparément (PCG, PCA), le cours plus récent en PcR à 3 niveaux : les questions suivent le cours le plus récent pour les indications respiratoires.'
      ]
    },
    questions: [
      { t: 'qcm', q: 'Quand mettre en place des précautions complémentaires ?', c: ['Uniquement après confirmation du laboratoire', 'Dès la suspicion, en complément des PS', 'À la place des PS', 'Seulement à la demande de la famille'], r: 1, e: "On n’attend pas le résultat : elles s’ajoutent aux PS dès que l’on suspecte l’agent." },
      { t: 'qcm', q: 'Les gouttelettes ont une taille :', c: ['> 5 µm', '< 5 µm', '< 0,1 µm', 'Variable sans importance'], r: 0, e: 'Les fines particules aériennes font moins de 5 µm.' },
      { t: 'multi', q: 'Quelles situations relèvent des précautions contact ?', c: ['Colonisation à BMR', 'Escarre infectée', 'Infection entérique', 'Grippe sans autre atteinte'], r: [0, 1, 2], e: 'La grippe relève des précautions respiratoires.' },
      { t: 'qcm', q: 'En précautions contact, quelle protection porte le soignant pour un soin au contact du patient ?', c: ['Un APR FFP2', 'Un tablier plastique à usage unique', 'Une surblouse stérile', 'Des surchaussures'], r: 1, e: 'Pas de protection systématique à l’entrée.' },
      { t: 'qcm', q: 'Quelles infections relèvent des précautions contact spécifiques (PCC+) ?', c: ['Grippe, Covid, VRS', 'Gale, C. difficile, BHRe', 'Tuberculose, rougeole', 'Légionellose, aspergillose'], r: 1, e: "Grippe, Covid, VRS : PcR simples ; tuberculose, rougeole : PcR renforcées." },
      { t: 'qcm', q: 'Quel produit pour le bionettoyage d’une chambre de patient porteur de C. difficile ?', c: ['L’eau de javel', 'Le savon doux seul', 'L’eau chaude seule', 'Un acaricide'], r: 0, e: 'L’acaricide concerne le linge en cas de gale.' },
      { t: 'qcm', q: 'Que signifie BHRe ?', c: ['Bactéries hautement résistantes émergentes', 'Bacilles hospitaliers résistants', 'Bactéries hémolytiques rares', 'Bactéries hautement répandues'], r: 0, e: 'EPC et ERV.' },
      { t: 'multi', q: 'Quelles bactéries sont des BHRe ?', c: ['Entérobactéries productrices de carbapénémase (EPC)', 'Entérocoques résistants à la vancomycine (ERV)', 'Staphylocoque doré sensible', 'Pneumocoque'], r: [0, 1], e: "BHRe = EPC et ERV, dépistées par écouvillonnage rectal ou coproculture." },
      { t: 'qcm', q: 'Un patient est rapatrié d’un hôpital étranger. Que fais-tu ?', c: ['Précautions standards seules, sans dépistage', 'Dépistage digestif et précautions contact en attendant le résultat', 'Isolement protecteur', 'PcR maximales'], r: 1, e: 'Écouvillonnage rectal ou coproculture.' },
      { t: 'qcm', q: 'Pour un patient grippé (PcR simples), quel masque porte le soignant en dehors des gestes à risque d’aérosols ?', c: ['Un APR FFP3', 'Un masque à usage médical', 'Aucun masque', 'Un FFP2 en continu'], r: 1, e: 'FFP2 si procédure générant des aérosols.' },
      { t: 'multi', q: 'Quelles infections relèvent des PcR renforcées ?', c: ['Tuberculose à germe sensible', 'Rougeole', 'Varicelle', 'Grippe'], r: [0, 1, 2], e: 'La grippe relève des PcR simples.' },
      { t: 'qcm', q: 'En PcR renforcées, quand mettre l’APR FFP2 ?', c: ['Après être entré dans la chambre', 'Avant d’entrer, et le retirer après être sorti', 'Seulement pendant les soins', 'Seulement si le patient tousse'], r: 1, e: "Le retirer après être sorti, pour être protégé pendant tout le séjour dans la chambre." },
      { t: 'qcm', q: 'Quelle mesure caractérise les PcR maximales ?', c: ['Une chambre double', 'Une chambre en pression négative', 'L’absence de masque', 'Des visites libres'], r: 1, e: 'Pour la tuberculose XDR.' },
      { t: 'vf', q: 'En PcR, le patient porte un masque à usage médical dès qu’une personne entre dans sa chambre.', r: true, e: "Il limite l’émission de micro-organismes vers la personne qui entre." },
      { t: 'qcm', q: 'Quel est l’objectif de l’isolement protecteur ?', c: ['Protéger les autres patients du malade', 'Empêcher les micro-organismes d’atteindre un patient immunodéprimé', 'Limiter la diffusion d’une BMR portée par le patient', 'Protéger les soignants d’une infection aéroportée'], r: 1, e: "L’isolement protecteur protège le patient immunodéprimé ; les autres précautions protègent l’entourage." },
      { t: 'multi', q: 'Quels patients peuvent relever d’un isolement protecteur ?', c: ['Patient en aplasie', 'Grand brûlé', 'Greffé de moelle osseuse', 'Patient grippé'], r: [0, 1, 2], e: 'Aussi les prématurés.' },
      { t: 'qcm', q: 'Pourquoi filtrer l’air (filtre HEPA) en isolement protecteur ?', c: ['Pour limiter le risque d’aspergillose', 'Pour limiter la légionellose', 'Pour éviter la gale', 'Pour réduire le bruit'], r: 0, e: 'L’eau est filtrée contre la légionellose.' },
      { t: 'vf', q: 'L’isolement protecteur peut être décidé par l’infirmier seul.', r: false, e: 'C’est une prescription médicale.' },
      { t: 'multi', q: 'Quelles mesures s’appliquent en isolement protecteur ?', c: ['Pas de plantes ni de fleurs coupées', 'Eau de boisson embouteillée', 'Masque chirurgical dès l’entrée', 'Surchaussures obligatoires'], r: [0, 1, 2], e: 'Pas de surchaussures.' },
      { t: 'qcm', q: 'En précautions contact, que doivent faire les visiteurs ?', c: ['Porter une surblouse et des gants', 'Faire une friction hydro-alcoolique avant et après la visite', 'Porter un FFP2', 'Porter un tablier plastique à usage unique'], r: 1, e: 'Pas de protection sur la tenue civile.' },
      { t: 'qcm', q: "Mme D., 82 ans, a une escarre sacrée colonisée par une BMR. Quelles précautions ?", c: ["Isolement protecteur", "Précautions standards seules", "Précautions contact : chambre individuelle, tablier pour les soins contact, matériel dédié", "PcR renforcées avec APR FFP2"], r: 2, e: "BMR, plaies, escarres sont des indications de précautions contact, en plus des PS." },
      { t: 'qcm', q: "Un nourrisson est hospitalisé pour une bronchiolite à VRS. Quelles précautions le cours de 2019 associe-t-il ?", c: ["Contact + gouttelettes", "Isolement protecteur", "Air seul", "Contact seul"], r: 0, e: "VRS bronchiolite : précautions contact [+ gouttelettes]." },
      { t: 'qcm', q: "Un enfant a la varicelle. Quelles précautions le cours de 2019 associe-t-il ?", c: ["Contact seul", "Contact + air", "Isolement protecteur", "Contact + gouttelettes"], r: 1, e: "Varicelle : contact [+ air]. Le cours récent la classe en PcR renforcées." },
      { t: 'qcm', q: "Un patient immunodéprimé présente un zona. Quelles précautions ?", c: ["Contact + air", "Précautions standards seules", "Gouttelettes seules", "Contact seul"], r: 0, e: "Zona : contact [+ air] chez le patient immunodéprimé." },
      { t: 'multi', q: "Un patient a la gale. Quelles mesures s’appliquent ?", c: ["SHA seule, suffisante", "Précautions contact spécifiques (PCC+)", "Traitement du linge avec un produit acaricide", "Bionettoyage à l’eau de javel", "Lavage des mains puis SHA"], r: [1, 2, 4], e: "La SHA seule ne suffit pas ; l’eau de javel est la mesure propre à C. difficile." },
      { t: 'qcm', q: "Pour un patient porteur de C. difficile, laquelle de ces mesures est FAUSSE ?", c: ["La SHA seule suffit, sans lavage", "Bionettoyage à l’eau de javel", "Lavage des mains puis SHA", "Précautions contact spécifiques"], r: 0, e: "C. difficile fait partie des cas particuliers où le lavage des mains est impératif." },
      { t: 'multi', q: "Quels équipements portes-tu à chaque entrée dans la chambre d’un patient porteur de BHRe ?", c: ["APR FFP2", "Surchaussures", "Gants", "Tablier", "Surblouse"], r: [2, 3, 4], e: "La BHRe se transmet par contact (flore digestive), pas par l’air." },
      { t: 'qcm', q: "Laquelle de ces mesures BHRe est FAUSSE ?", c: ["Bionettoyage allégé de la chambre", "Chambre individuelle +/- cohorting", "Limiter les sorties du patient", "Informer les services d’accueil du statut de portage"], r: 0, e: "Le bionettoyage est renforcé (intérêt de la vapeur)." },
      { t: 'qcm', q: "Comment dépiste-t-on le portage d’EPC ou d’ERV ?", c: ["Par hémoculture", "Par sérologie", "Par écouvillonnage rectal ou coproculture", "Par écouvillonnage nasal"], r: 2, e: "Ce sont des bactéries de la flore digestive." },
      { t: 'qcm', q: "Quelle protection respiratoire portes-tu pour un patient atteint de tuberculose sensible, puis pour un patient grippé (hors geste à aérosols) ?", c: ["Aucune / masque à usage médical", "APR FFP2 / APR FFP2", "APR FFP2 / masque à usage médical", "Masque à usage médical / APR FFP2"], r: 2, e: "Tuberculose sensible : PcR renforcées ; grippe : PcR simples." },
      { t: 'qcm', q: "Tu dois réaliser chez un patient grippé un soin qui génère des aérosols. Quelle protection ?", c: ["Aucun masque si le patient est masqué", "Le masque à usage médical suffit toujours", "Un isolement protecteur", "Un APR FFP2 pour ce geste"], r: 3, e: "En PcR simples, l’APR FFP2 est requis pour les procédures générant des aérosols (PGA)." },
      { t: 'qcm', q: "Quel traitement d’air est requis en PcR renforcées et maximales ?", c: ["2 volumes par heure", "12 volumes par jour", "6 volumes par heure", "60 volumes par heure"], r: 2, e: "En PcR renforcées, une aération régulière par la fenêtre est une alternative ; en maximales, 6 volumes/h minimum." },
      { t: 'qcm', q: "Laquelle de ces mesures ne fait PAS partie des PcR maximales ?", c: ["Un monitorage du taux de CO2", "Une chambre en pression négative", "Un traitement d’air d’au moins 6 volumes/h", "Des visites libres sans protection"], r: 3, e: "Les visites sont limitées, strictement encadrées, avec APR FFP2." },
      { t: 'multi', q: "De quoi dépend la transmission d’un micro-organisme par l’air ?", c: ["De la virulence du pathogène", "De la ventilation des locaux", "De la dose infectante", "Du groupe sanguin du soignant", "Du stade de la maladie de l’individu source"], r: [0, 1, 2, 4], e: "Comptent aussi la survie dans l’environnement, la température, l’hygrométrie et l’immunité de l’hôte." },
      { t: 'multi', q: "Quels éléments définissent le terrain de l’hôte réceptif ?", c: ["La grossesse", "L’inoculum de l’agent", "Les traitements immunosuppresseurs", "Les comorbidités", "L’âge"], r: [0, 2, 3, 4], e: "L’inoculum, comme la virulence, est une caractéristique de l’agent biologique." },
      { t: 'qcm', q: "Quelle proposition distingue correctement isolement protecteur et précautions complémentaires ?", c: ["Isolement protecteur : protège l’entourage ; PC : protègent le patient immunodéprimé", "Les deux reposent sur les mêmes indications", "Les deux protègent uniquement les soignants", "Isolement protecteur : barrière dès l’entrée pour protéger le patient ; PC : barrière avant la sortie pour protéger l’entourage"], r: 3, e: "L’isolement protecteur empêche les micro-organismes d’entrer chez un patient immunodéprimé." },
      { t: 'qcm', q: "La famille d’un patient greffé de moelle osseuse apporte un bouquet de fleurs. Que fais-tu ?", c: ["Tu les acceptes si la porte reste fermée", "Tu les acceptes si l’eau est changée chaque jour", "Tu les acceptes dans un vase désinfecté", "Tu refuses les fleurs coupées dans la chambre"], r: 3, e: "En isolement protecteur : pas de plantes vertes ni de fleurs coupées." },
      { t: 'multi', q: "Quelles protections porte le personnel en isolement protecteur ?", c: ["Surblouse et gants", "Surblouse stérile pour les gestes invasifs", "Surchaussures", "Masque chirurgical dès l’entrée", "Charlotte"], r: [0, 1, 3, 4], e: "Le cours précise : pas de surchaussures." },
      { t: 'qcm', q: "Des travaux de démolition ont lieu près du service d’hématologie. Quel risque menace les patients en aplasie ?", c: ["L’aspergillose (Aspergillus fumigatus)", "La légionellose", "Clostridium difficile", "La gale"], r: 0, e: "Travaux, cartons et poussières exposent au risque aspergillaire (air) ; la légionellose est liée à l’eau." },
      { t: 'qcm', q: "En isolement protecteur, comment la vaisselle est-elle traitée ?", c: ["Lavée à plus de 30 °C", "Simplement rincée à l’eau embouteillée", "Lavée en lave-vaisselle à plus de 60 °C ou stérilisée", "Lavée à la main à l’eau tiède"], r: 2, e: "Avec eau de boisson embouteillée et exclusion des aliments à risque aspergillaire." }
    ],
    ouvertes: [
      { q: 'Présente les trois niveaux de précautions complémentaires respiratoires avec une indication et les mesures pour les soignants.', attendu: 'PcR simples (grippe, Covid, VRS, méningocoque) : chambre individuelle porte fermée, masque à usage médical pour le soignant mis avant d’entrer, FFP2 si geste générant des aérosols. PcR renforcées (tuberculose sensible, rougeole, varicelle) : APR FFP2 mis avant d’entrer et retiré après la sortie, air traité à 6 volumes/h ou aération, sorties et visites limitées avec FFP2. PcR maximales (tuberculose XDR) : mêmes mesures + pression négative, ≥ 6 volumes/h, suivi du CO2. Dans tous les cas, le patient porte un masque à usage médical quand quelqu’un entre.', cles: ['simples', 'renforcées', 'maximales', 'masque à usage médical', 'FFP2', 'tuberculose', 'pression négative'] },
      { q: 'Quelles mesures mets-tu en place pour un patient porteur de BHRe ?', attendu: 'Les BHRe sont les EPC et ERV. Précautions contact spécifiques : chambre individuelle (± regroupement), surblouse, tablier et gants à chaque entrée, SHA impérative avant et après contact, sorties limitées, matériel dédié, gestion rigoureuse des excrétas, bionettoyage renforcé, information des services d’accueil sur le portage. Dépistage prioritaire des patients contacts du service.', cles: ['EPC', 'ERV', 'chambre individuelle', 'surblouse', 'SHA', 'matériel dédié', 'excrétas', 'dépistage des contacts'] }
    ]
  });
})();
