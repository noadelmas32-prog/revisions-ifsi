/* UE B.1.c — Parasites, auto-immunité, traitements anti-inflammatoires et anti-infectieux, peau. Thèmes écrits à partir des cours e-Notitia de l'IFSI (référentiel 2026). */
(() => {
  const CH = 'UE B.1.c · Parasites, auto-immunité, traitements, peau';

  /* ===================== 08 — Infections parasitaires (1/2) : mycoses et paludisme ===================== */
  IFSI.ifsi({ id: 'e-b1c2-mycoses-paludisme', chapitre: CH, nom: 'Mycoses et paludisme', icone: '🦟', couleur: '#6a994e', lieu: 'Maladies infectieuses',
    sources: ['Les infections fongiques (Dr Puges)', 'Le paludisme d\'importation en France (Dr Duvignaud)'],
    fiche: [
      'Champignons : levures (Candida surtout, Cryptococcus plus rare) et champignons filamenteux (Aspergillus, dermatophytes, Mucorales).',
      'Candida cutanéomuqueux : très fréquent, peu grave. Favorisé par les antibiotiques, l\'immunodépression (VIH) et la macération.',
      'Muguet buccal : langue blanche, ou rouge dépapillée et cuisante ; chez le sujet âgé parfois seulement anorexie, dysgueusie, brûlures.',
      'Dysphagie chez un immunodéprimé avec muguet : penser à l\'œsophagite candidosique.',
      'Candidémie : Candida dans le sang, 40 % de mortalité. Une levure dans une hémoculture n\'est JAMAIS une contamination : appel urgent du médecin.',
      'Mycose buccale : bain de bouche au bicarbonate, on crache, puis bain de bouche antifongique (amphotéricine B) à avaler ; ne jamais mélanger les deux.',
      'Traitement : local imidazolé pour peau et muqueuses, fluconazole oral pour l\'œsophagite, échinocandine IV en urgence pour la candidémie.',
      'Paludisme : Plasmodium (P. falciparum le plus fréquent et le plus grave), transmis la nuit par l\'anophèle femelle ; incubation 7 à 21 jours.',
      'Toute fièvre au retour d\'un pays tropical est un paludisme jusqu\'à preuve du contraire. Toujours demander : « avez-vous voyagé ? ».',
      'Diagnostic en urgence, résultat en moins de 2 heures : goutte épaisse (diagnostic) et frottis mince (espèce et parasitémie).',
      'Voyageurs « VFR » (visite à la famille) : les plus touchés et les moins protégés.',
      'Accès grave (~18 % des cas) : troubles de conscience, détresse respiratoire, choc, hypoglycémie, insuffisance rénale, anémie, ictère → réanimation, artésunate IV.',
      'Prévention : moustiquaire imprégnée, répulsifs, vêtements couvrants, chimioprophylaxie bien suivie, consulter vite en cas de fièvre au retour.'
    ],
    fiche_complete: {
      essentiel: [
        'Une <b>levure dans une hémoculture</b> = candidémie, jamais une contamination : on appelle le médecin en urgence.',
        'Mycose buccale : <b>bicarbonate d\'abord, on crache</b>, puis antifongique avalé ; les deux ne se mélangent pas.',
        '<b>Fièvre au retour des tropiques = paludisme</b> jusqu\'à preuve du contraire, résultat biologique en <b>moins de 2 h</b>.',
        'P. falciparum : 85 à 88 % des cas importés, le seul vraiment pourvoyeur d\'accès graves.'
      ],
      sections: [
        { h: 'Les champignons en pathologie', l: ['Levures : Candida (le plus fréquent), Cryptococcus (plus rare).', 'Filamenteux : infections souvent graves, sur immunodépression ou diabète.', 'Aspergillus : le plus fréquent des filamenteux, souvent grave (poumon, ORL, cerveau).', 'Dermatophytes : fréquents mais peu graves, atteinte de la peau.', 'Mucorales, Scedosporium : rares mais graves. Champignons dimorphiques : Histoplasma.'] },
        { h: 'Candidoses superficielles', p: ['Fréquentes et peu graves. Diagnostic clinique ; écouvillon mycologique en cas de doute ou de résistance.'],
          l: ['Facteurs favorisants : antibiotiques, immunodépression (VIH), macération.', 'Bouche : muguet, glossite, ± perlèche (coin des lèvres). Langue blanche, rouge dépapillée cuisante, ou noire.', 'Sujet âgé : tableau trompeur (anorexie, dysgueusie, brûlures).', 'Œsophagite associée : dysphagie, surtout chez l\'immunodéprimé.', 'Génital : vulve, vagin, anus, gland.', 'Peau : intertrigo des grands plis surtout ; plus rarement des petits plis (doigts, orteils) ; onyxis et périonyxis.'] },
        { h: 'Candidémie', l: ['Candida dans le sang, très grave : 40 % de mortalité.', 'Facteurs de risque : neutropénie, cathéter central (surtout avec alimentation parentérale), infection digestive haute.', 'Une levure dans un flacon d\'hémoculture n\'est jamais une contamination : appel urgent du médecin.', 'Localisations secondaires : endocardite, œil, articulations, artères.', 'Traitement urgent dès l\'identification : échinocandine IV.'] },
        { h: 'Traiter une candidose', tab: { h: ['Localisation', 'Traitement'], r: [
          ['Intertrigo, vulvite, balanite, anite', 'Imidazolé local en crème ou poudre (éconazole, kétoconazole) + lutte contre la macération'],
          ['Vaginite', 'Ovule imidazolé'],
          ['Mycose buccale', 'Bain de bouche bicarbonate (craché), puis bain de bouche amphotéricine B avalé, 5 min, 3 fois par jour ; ou comprimé de miconazole collé sur la gencive (pratique chez le sujet âgé)'],
          ['Œsophagite, mycose étendue', 'Triazolé oral : fluconazole'],
          ['Candidémie', 'Échinocandine IV, en urgence']] } },
        { h: 'Paludisme : l\'essentiel', def: [['Agent', 'Plasmodium (5 espèces) ; P. falciparum le plus fréquent et le plus virulent'], ['Vecteur', 'Anophèle femelle, active surtout la nuit'], ['Incubation', '7 à 21 jours le plus souvent, exceptionnellement plus de 2 mois'], ['Paludisme d\'importation', 'Contracté en zone d\'endémie, diagnostiqué en France au retour']],
          l: ['Zone à risque : surtout Afrique subsaharienne (85 à 90 % des cas), aussi Asie et Amérique du Sud.', 'En France, transmission active seulement en Guyane et ponctuellement à Mayotte.', '87 % des cas : personnes originaires d\'Afrique subsaharienne ; 66 à 79 % rendaient visite à leur famille (VFR).', 'Moins de 50 % des voyageurs connaissaient le risque avant de partir.'] },
        { h: 'Reconnaître un accès palustre', l: ['Fièvre souvent élevée et brutale, frissons, sueurs profuses.', 'Céphalées, myalgies, grande fatigue, troubles digestifs.', 'Aucun signe n\'est spécifique : peut ressembler à une grippe.', 'Peut survenir plusieurs mois après le retour, et même sous chimioprophylaxie.'] },
        { h: 'Accès grave', l: ['Troubles de la conscience, convulsions.', 'Détresse respiratoire.', 'Hypotension, choc, acidose, hyperlactatémie.', 'Hypoglycémie, insuffisance rénale.', 'Hémorragies, anémie sévère, ictère.'],
          note: 'Terrains à risque : âges extrêmes, grossesse, comorbidités, immunodéprimés et splénectomisés. L\'accès grave relève de la réanimation.' },
        { h: 'Diagnostic et traitement', l: ['Goutte épaisse (ou PCR) en urgence : affirme le diagnostic.', 'Frottis mince (ou PCR) : donne l\'espèce et la parasitémie.', '± test de diagnostic rapide (TDR) en complément.', 'Accès simple : combinaison à base de dérivé de l\'artémisinine par voie orale (ex. arténimol-pipéraquine).', 'Accès simple avec vomissements incoercibles : quinine IV.', 'Accès grave : artésunate IV.'] },
        { h: 'Rôle infirmier', l: ['Surveiller température, conscience, constantes, diurèse.', 'Administrer l\'antipaludique (oral ou IV).', 'Repérer tôt une aggravation et alerter.', 'Informer le patient, organiser le suivi.', 'Avant le voyage : évaluer le risque (destination, durée, hébergement, saison), conseiller la protection anti-vectorielle, expliquer l\'observance de la chimioprophylaxie, rappeler de consulter sans délai en cas de fièvre au retour.'] }
      ],
      chiffres: [['40 %', 'mortalité de la candidémie'], ['7 à 21 j', 'incubation habituelle du paludisme'], ['3 000 à 5 000', 'cas de paludisme importés par an en France métropolitaine'], ['85 à 88 %', 'part de P. falciparum'], ['~18 %', 'accès évoluant vers la gravité'], ['< 2 h', 'délai du résultat biologique'], ['+62 %', 'hausse des cas déclarés entre 2012 et 2024']],
      pieges: [
        'Mélanger bicarbonate et antifongique dans le même bain de bouche : non, bicarbonate d\'abord et craché, antifongique ensuite et avalé.',
        'Croire qu\'une levure dans une hémoculture est une souillure : c\'est toujours une candidémie.',
        'Écarter le paludisme parce que le patient prenait sa chimioprophylaxie ou parce que le retour date de plusieurs semaines.',
        'Penser que les personnes originaires d\'un pays d\'endémie sont protégées : les VFR sont justement les plus touchés.',
        'Goutte épaisse = diagnostic ; frottis = espèce et parasitémie.'
      ],
      cas: [{ t: 'Fièvre à 39,5 °C chez un homme rentré du Mali il y a 3 semaines.', r: ['Penser paludisme et le signaler au médecin.', 'Goutte épaisse et frottis en urgence, résultat en moins de 2 h.', 'Rechercher des signes de gravité : conscience, respiration, tension, glycémie, diurèse, ictère.', 'Surveiller et administrer le traitement prescrit.'] }],
      retenir: ['Candida : fréquent et bénin sur peau et muqueuses, grave dans le sang.', 'Candidémie = urgence thérapeutique (échinocandine IV).', 'Fièvre au retour des tropiques = paludisme jusqu\'à preuve du contraire.', 'Résultat biologique en moins de 2 h ; accès grave = réanimation et artésunate IV.', 'Prévention : protection anti-vectorielle + chimioprophylaxie.'],
      doutes: []
    },
    questions: [
      { t: 'qcm', q: 'Quel est le champignon le plus fréquemment en cause dans les mycoses ?', c: ['Aspergillus', 'Candida', 'Cryptococcus', 'Histoplasma'], r: 1, e: 'Candida est une levure, la plus fréquente.' },
      { t: 'multi', q: 'Quels facteurs favorisent les candidoses cutanéomuqueuses ?', c: ['Une antibiothérapie', 'L\'immunodépression (VIH)', 'La macération', 'Une alimentation riche en fibres'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Un patient immunodéprimé avec un muguet se plaint de difficultés à avaler. Que suspecter ?', c: ['Une angine bactérienne', 'Une perlèche', 'Une œsophagite candidosique', 'Un paludisme'], r: 2, e: 'La dysphagie fait penser à l\'extension à l\'œsophage.' },
      { t: 'vf', q: 'Une levure retrouvée dans un flacon d\'hémoculture peut être considérée comme une simple contamination.', r: false, e: 'Jamais : c\'est une candidémie, on appelle le médecin en urgence.' },
      { t: 'qcm', q: 'Quelle est la mortalité de la candidémie selon le cours ?', c: ['1 %', '10 %', '40 %', '90 %'], r: 2, e: '' },
      { t: 'multi', q: 'Quels sont les facteurs de risque de candidémie ?', c: ['Neutropénie', 'Cathéter central avec alimentation parentérale', 'Infection digestive haute', 'Vaccination récente'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Comment se déroule le soin de bouche pour une mycose buccale ?', c: ['Bicarbonate et antifongique mélangés dans le même verre', 'Bain de bouche au bicarbonate craché, puis antifongique (amphotéricine B) avalé', 'Antifongique craché puis bicarbonate avalé', 'Bicarbonate seul'], r: 1, e: 'On ne mélange jamais les deux.' },
      { t: 'qcm', q: 'Quel traitement pour une candidémie ?', c: ['Crème d\'éconazole', 'Ovule imidazolé', 'Échinocandine IV en urgence', 'Simple surveillance'], r: 2, e: '' },
      { t: 'qcm', q: 'Quel traitement pour une œsophagite à Candida ?', c: ['Fluconazole par voie orale', 'Poudre d\'éconazole', 'Bicarbonate seul', 'Amoxicilline'], r: 0, e: 'C\'est un triazolé systémique oral.' },
      { t: 'qcm', q: 'Quel champignon filamenteux est le plus fréquent et souvent grave (poumon, ORL, cerveau) ?', c: ['Dermatophyte', 'Candida', 'Aspergillus', 'Cryptococcus'], r: 2, e: '' },
      { t: 'qcm', q: 'Quel insecte transmet le paludisme ?', c: ['L\'anophèle femelle, surtout la nuit', 'L\'aedes, le jour', 'La puce', 'La tique'], r: 0, e: '' },
      { t: 'qcm', q: 'Quelle espèce de Plasmodium est la plus fréquente et la plus virulente ?', c: ['P. vivax', 'P. falciparum', 'P. ovale', 'P. malariae'], r: 1, e: '85 à 88 % des cas importés.' },
      { t: 'qcm', q: 'Quelle est l\'incubation habituelle du paludisme ?', c: ['24 heures', '2 à 3 jours', '7 à 21 jours', '6 mois toujours'], r: 2, e: 'Exceptionnellement plus de 2 mois.' },
      { t: 'vf', q: 'Toute fièvre au retour d\'un séjour en zone tropicale doit faire évoquer un paludisme.', r: true, e: 'Jusqu\'à preuve du contraire.' },
      { t: 'qcm', q: 'Dans quel délai maximal le résultat biologique du paludisme doit-il être obtenu ?', c: ['2 heures', '24 heures', '48 heures', '1 semaine'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel groupe de voyageurs est le plus touché et le moins protégé ?', c: ['Les touristes', 'Les voyageurs d\'affaires', 'Les VFR (visite à la famille et aux amis)', 'Les militaires'], r: 2, e: 'Ils se croient à tort protégés.' },
      { t: 'qcm', q: 'Quel examen affirme le diagnostic de paludisme ?', c: ['La goutte épaisse (ou PCR)', 'L\'ECBU', 'La radiographie de thorax', 'La sérologie à 3 semaines'], r: 0, e: 'Le frottis mince donne l\'espèce et la parasitémie.' },
      { t: 'multi', q: 'Quels sont des signes de gravité d\'un accès palustre ?', c: ['Troubles de la conscience, convulsions', 'Hypoglycémie', 'Insuffisance rénale', 'Prurit isolé'], r: [0, 1, 2], e: 'Aussi : détresse respiratoire, choc, anémie sévère, ictère.' },
      { t: 'qcm', q: 'Quel traitement pour un accès palustre grave ?', c: ['Arténimol-pipéraquine par voie orale', 'Artésunate IV', 'Paracétamol seul', 'Métronidazole'], r: 1, e: 'Et hospitalisation en réanimation.' },
      { t: 'vf', q: 'Un accès palustre peut survenir même chez un voyageur qui a pris sa chimioprophylaxie.', r: true, e: '' },
      { t: 'multi', q: 'Quels sont des terrains à risque d\'accès grave ?', c: ['Âges extrêmes', 'Grossesse', 'Splénectomie', 'Adulte jeune en bonne santé'], r: [0, 1, 2], e: 'Aussi les immunodéprimés et les comorbidités.' },
      { t: 'multi', q: 'Quelles mesures font partie de la protection anti-vectorielle ?', c: ['Moustiquaire imprégnée', 'Répulsifs cutanés', 'Vêtements longs et couvrants', 'Antibiotique préventif'], r: [0, 1, 2], e: '' }
    ],
    ouvertes: [
      { q: 'Une levure pousse dans l\'hémoculture d\'un patient porteur d\'un cathéter central. Que fais-tu et pourquoi ?', attendu: 'Une levure dans une hémoculture n\'est jamais une contamination : c\'est une candidémie, grave (40 % de mortalité). J\'appelle le médecin en urgence. Le cathéter central (surtout avec alimentation parentérale) est un facteur de risque. Le traitement IV par échinocandine doit débuter dès l\'identification ; on recherche des localisations secondaires (cœur, œil, articulations).', cles: ['jamais une contamination', 'candidémie', 'appel urgent du médecin', '40 %', 'cathéter central', 'échinocandine IV'] },
      { q: 'Décris le rôle infirmier dans la prévention et la prise en soins du paludisme d\'importation.', attendu: 'Avant le voyage : évaluer le risque (destination, durée, hébergement, saison), conseiller moustiquaire imprégnée, répulsifs et vêtements couvrants, expliquer l\'observance de la chimioprophylaxie, rappeler de consulter vite en cas de fièvre au retour, même tardive. En soins : penser au paludisme devant toute fièvre au retour des tropiques, faire réaliser goutte épaisse et frottis en urgence (résultat < 2 h), surveiller température, conscience, constantes et diurèse, administrer le traitement, repérer les signes de gravité et alerter.', cles: ['moustiquaire', 'répulsifs', 'chimioprophylaxie', 'fièvre au retour', 'goutte épaisse', 'moins de 2 heures', 'signes de gravité', 'surveillance'] }
    ]
  });

  /* ===================== 08 — Infections parasitaires (2/2) : parasites digestifs et toxoplasmose ===================== */
  IFSI.ifsi({ id: 'e-b1c2-parasites-toxo', chapitre: CH, nom: 'Parasites digestifs et toxoplasmose', icone: '🪱', couleur: '#6a994e', lieu: 'Maladies infectieuses',
    sources: ['Parasitoses digestives : oxyurose, ténia, giardia, amibiase (Dr Radjabaly)', 'La toxoplasmose (M. Lefranc)'],
    fiche: [
      'Parasite : organisme qui se nourrit aux dépens d\'un hôte d\'une autre espèce, en permanence ou pendant une phase de son cycle.',
      'Protozoaires (une cellule) : amibe (Entamoeba histolytica), Giardia. Helminthes (vers) : ténias, oxyure → hyperéosinophilie.',
      'Parasite digestif : symptômes digestifs, transmission féco-orale, diagnostic par examen parasitologique des selles (EPS) répété 3 fois, acheminé vite.',
      'Oxyurose : enfant, crèche, famille ; prurit anal le soir et la nuit ; diagnostic au scotch-test ; traiter tout l\'entourage, couper les ongles, changer la literie.',
      'Ténia saginata : bœuf mal cuit. Ténia solium : porc mal cuit (pays tropicaux non musulmans) ; anneaux dans les selles ou la literie ; praziquantel.',
      'Cysticercose (T. solium) : kystes sous la peau, dans les muscles, l\'œil, le cerveau (épilepsie) ; EPS négatif, diagnostic par imagerie et sérologie.',
      'Giardiase : diarrhée chronique, malabsorption (retard de croissance chez l\'enfant) ; métronidazole.',
      'Amibiase : dysenterie (diarrhée glairo-sanglante, ténesme, épreintes, SANS fièvre) ou abcès du foie (douleur, fièvre).',
      'Amibiase : métronidazole (amœbicide tissulaire) + paromomycine (amœbicide de contact) ; drainage d\'un abcès hépatique.',
      'Toxoplasme : protozoaire ; le chat est l\'hôte définitif. Contamination par viande mal cuite (kystes), crudités mal lavées (oocystes), mère-fœtus (tachyzoïtes), greffe.',
      'Immunocompétent : asymptomatique dans 80 % des cas, sinon fièvre, ganglions cervicaux, fatigue ; pas de traitement en général.',
      'Grossesse : sérologie obligatoire au 1er trimestre, puis mensuelle si séronégative, et contrôle après l\'accouchement.',
      'Plus la grossesse est avancée, moins les formes congénitales sont graves. Immunodéprimé : abcès cérébral, mortel sans traitement.',
      'Traitement curatif : pyriméthamine + sulfadiazine + acide folinique, prolongé.'
    ],
    fiche_complete: {
      essentiel: [
        'Parasite digestif = transmission <b>féco-orale</b>, diagnostic par <b>EPS répété 3 fois</b> (ou PCR).',
        'Vers (helminthes) → <b>hyperéosinophilie</b> possible.',
        'Oxyurose : <b>scotch-test</b> et traitement de <b>tout l\'entourage</b>.',
        'Toxoplasmose : sérologie <b>obligatoire</b> chez la femme enceinte, <b>mensuelle</b> si elle est séronégative.'
      ],
      sections: [
        { h: 'Classification', tab: { h: ['Groupe', 'Parasite', 'Maladie'], r: [
          ['Protozoaire (unicellulaire)', 'Entamoeba histolytica', 'Amibiase'],
          ['Protozoaire', 'Giardia intestinalis', 'Giardiase'],
          ['Protozoaire', 'Toxoplasma gondii', 'Toxoplasmose'],
          ['Helminthe (ver)', 'Tænia saginata / solium', 'Téniase (et cysticercose pour solium)'],
          ['Helminthe', 'Enterobius vermicularis', 'Oxyurose']] } },
        { h: 'Examen parasitologique des selles (EPS)', l: ['Microscopie : examen direct, concentration, coloration.', 'Sensibilité limitée : acheminement rapide au laboratoire et 3 examens.', 'PCR : très sensible.', 'Indication large de l\'EPS devant des troubles digestifs dans un contexte évocateur.'] },
        { h: 'Oxyurose', l: ['Ver cosmopolite, enfants, crèches, entourage familial.', 'Souvent asymptomatique ; prurit anal vespéral et nocturne ; vulvovaginite ; troubles de la concentration, fatigue, irritabilité.', 'Diagnostic : scotch-test surtout, EPS, vers visibles sur la marge anale ou la literie.', 'Traitement : flubendazole, albendazole ou pyrantel en dose unique à répéter ; traiter l\'entourage ; couper les ongles ; changer le linge de lit.'] },
        { h: 'Téniase et cysticercose', l: ['T. saginata : cosmopolite, rare en France, bœuf mal cuit.', 'T. solium : pays tropicaux non musulmans, porc mal cuit.', 'Clinique : souvent rien ; troubles digestifs chroniques (douleurs, anorexie, nausées, amaigrissement), urticaire.', 'Diagnostic : EPS, scotch-test (œufs), anneaux dans les selles, les sous-vêtements, la literie.', 'Traitement : praziquantel ou niclosamide en dose unique.', 'Cysticercose (T. solium) : kystes sous-cutanés, musculaires, oculaires, cérébraux (épilepsie) ; imagerie et sérologie, EPS négatif ; praziquantel, albendazole, corticoïdes.'] },
        { h: 'Giardiase et amibiase', tab: { h: ['', 'Giardiase', 'Amibiase'], r: [
          ['Où', 'Cosmopolite ; régions tropicales, enfants, HSH', 'Pays tropicaux'],
          ['Clinique', 'Diarrhée chronique, dyspepsie, malabsorption (retard de croissance)', 'Dysenterie : diarrhée aiguë glairo-sanglante, ténesme, épreintes, pas de fièvre ; ou amibiase hépatique : douleur du foie, fièvre, abcès'],
          ['Diagnostic', 'EPS', 'EPS (dysenterie) ; sérologie et PCR sur ponction (foie), EPS pas forcément positif'],
          ['Traitement', 'Métronidazole (sinon albendazole, nitazoxanide)', 'Métronidazole + paromomycine ; ponction ou drainage de l\'abcès']] } },
        { h: 'Toxoplasma gondii', p: ['Protozoaire à multiplication intracellulaire obligatoire. Environ un tiers de l\'humanité est infecté ; la prévalence baisse en France.'],
          def: [['Hôte définitif', 'Chat et félidés : cycle complet dans l\'intestin'], ['Hôtes intermédiaires', 'Homme, mammifères, oiseaux'], ['Kyste', 'Forme latente dans les tissus (cerveau, muscles, rétine) ; contamine par la viande crue, fumée, saumurée ou mal cuite, ou par une greffe'], ['Oocyste', 'Émis dans les selles du chat ; contamine par fruits et légumes mal lavés ou eau'], ['Tachyzoïte', 'Forme de multiplication de la phase aiguë ; passe de la mère au fœtus']] },
        { h: 'Les trois formes cliniques', l: ['Immunocompétent : asymptomatique dans 80 % des cas ; sinon fièvre, ganglions cervicaux, asthénie ; atteinte oculaire possible ; formes graves très rares (souches d\'Amérique du Sud). Diagnostic par sérologie (IgM, IgG).', 'Congénitale : plus le terme avance, plus le risque de forme grave baisse au profit de formes bénignes ou latentes. Forme grave : mort fœtale, hydrocéphalie, calcifications intracrâniennes, atteinte oculaire. Forme latente : 80 % des cas en France. Diagnostic prénatal par PCR sur liquide amniotique.', 'Immunodéprimé : abcès cérébral, atteinte oculaire ou pulmonaire, forme disséminée ; décès dans 100 % des cas sans traitement (sauf atteinte oculaire isolée). PCR sur sang, LCR. Concerne le VIH avec CD4 < 100, les greffes, les cancers.'] },
        { h: 'Obligations légales et traitement', l: ['Femme enceinte : dépistage au 1er trimestre, suivi mensuel si séronégative, contrôle après l\'accouchement.', 'Dépistage obligatoire du donneur et du receveur pour tout prélèvement de cellules, tissus ou organes ; bilan initial du VIH.', 'Immunocompétent : en général pas de traitement, guérison spontanée.', 'Traitement curatif : pyriméthamine + sulfadiazine + acide folinique, prolongé (plusieurs mois chez l\'immunodéprimé, entretien tant que dure l\'immunodépression ; débuté in utero puis pendant la première année de vie pour la forme congénitale).'] }
      ],
      chiffres: [['3', 'nombre d\'EPS à faire'], ['80 %', 'toxoplasmoses asymptomatiques chez l\'immunocompétent'], ['80 %', 'toxoplasmoses congénitales latentes en France'], ['CD4 < 100', 'seuil de réactivation de la toxoplasmose dans le VIH'], ['1/3', 'part de la population mondiale infectée par le toxoplasme']],
      pieges: [
        'Amibiase intestinale = dysenterie SANS fièvre ; l\'abcès du foie, lui, donne de la fièvre.',
        'Dans la cysticercose, l\'EPS est négatif : on fait imagerie et sérologie.',
        'L\'oxyurose se traite pour toute la famille, pas seulement l\'enfant.',
        'Toxoplasmose congénitale : c\'est en début de grossesse que les formes sont les plus graves (la transmission augmente avec le terme, la gravité diminue).',
        'Le chat est l\'hôte définitif ; l\'homme n\'est qu\'un hôte intermédiaire.'
      ],
      cas: [{ t: 'Enfant de 5 ans en crèche qui se gratte l\'anus le soir.', r: ['Penser à l\'oxyurose.', 'Scotch-test le matin.', 'Antiparasitaire en dose unique à répéter, pour toute la famille.', 'Couper les ongles, changer et laver le linge de lit.'] }],
      retenir: ['Parasites digestifs : féco-oral, EPS × 3.', 'Helminthes : hyperéosinophilie possible.', 'Métronidazole : giardiase et amibiase (+ paromomycine pour l\'amibe).', 'Toxoplasmose : grave chez le fœtus et l\'immunodéprimé, bénigne sinon.', 'Sérologie toxo obligatoire en début de grossesse, mensuelle si négative.'],
      doutes: ['Le cours écrit « Nitazoxamide » ; le nom habituel est nitazoxanide.']
    },
    questions: [
      { t: 'qcm', q: 'Quel est le mode de transmission des parasites digestifs ?', c: ['Respiratoire', 'Féco-orale', 'Sanguine', 'Par piqûre de moustique'], r: 1, e: '' },
      { t: 'qcm', q: 'Combien de fois répète-t-on l\'examen parasitologique des selles en microscopie ?', c: ['1 fois', '2 fois', '3 fois', '10 fois'], r: 2, e: 'Sa sensibilité est limitée ; acheminement rapide au labo.' },
      { t: 'qcm', q: 'Quelle anomalie biologique évoque une infection par un ver (helminthe) ?', c: ['Hyperéosinophilie', 'Neutropénie', 'Hyperkaliémie', 'Thrombopénie'], r: 0, e: '' },
      { t: 'multi', q: 'Lesquels sont des protozoaires ?', c: ['Entamoeba histolytica', 'Giardia intestinalis', 'Enterobius vermicularis', 'Toxoplasma gondii'], r: [0, 1, 3], e: 'L\'oxyure est un helminthe.' },
      { t: 'qcm', q: 'Quel est le signe typique de l\'oxyurose ?', c: ['Diarrhée sanglante', 'Prurit anal le soir et la nuit', 'Fièvre élevée', 'Ictère'], r: 1, e: '' },
      { t: 'qcm', q: 'Quel est l\'examen de choix pour diagnostiquer une oxyurose ?', c: ['Scotch-test', 'Hémoculture', 'Goutte épaisse', 'Échographie'], r: 0, e: '' },
      { t: 'multi', q: 'Quelles mesures accompagnent le traitement d\'une oxyurose ?', c: ['Traiter l\'entourage', 'Couper les ongles', 'Changer le linge de lit', 'Isolement en chambre seule à l\'hôpital'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Comment contracte-t-on Tænia solium ?', c: ['Viande de bœuf mal cuite', 'Viande de porc mal cuite', 'Piqûre de moustique', 'Contact avec un chat'], r: 1, e: 'T. saginata : bœuf mal cuit.' },
      { t: 'qcm', q: 'Dans la cysticercose, quel résultat attendre à l\'EPS ?', c: ['Positif à coup sûr', 'Négatif', 'Plein de levures', 'Sanglant'], r: 1, e: 'Diagnostic par imagerie et sérologie.' },
      { t: 'qcm', q: 'Quelle localisation de la cysticercose peut donner une épilepsie ?', c: ['Sous-cutanée', 'Musculaire', 'Cérébrale', 'Hépatique'], r: 2, e: '' },
      { t: 'qcm', q: 'Quel est le traitement de première intention de la giardiase ?', c: ['Praziquantel', 'Métronidazole', 'Fluconazole', 'Amoxicilline'], r: 1, e: '' },
      { t: 'qcm', q: 'Quel tableau évoque une dysenterie amibienne ?', c: ['Diarrhée glairo-sanglante, ténesme, épreintes, sans fièvre', 'Fièvre à 40 °C et toux', 'Prurit anal nocturne', 'Diarrhée aqueuse avec fièvre élevée'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel traitement pour une amibiase ?', c: ['Métronidazole seul', 'Métronidazole + paromomycine', 'Praziquantel', 'Pyriméthamine'], r: 1, e: 'Amœbicide tissulaire + amœbicide de contact.' },
      { t: 'qcm', q: 'Quel est l\'hôte définitif de Toxoplasma gondii ?', c: ['L\'homme', 'Le chat', 'Le moustique', 'Le porc'], r: 1, e: 'Le cycle complet se fait dans l\'intestin du chat.' },
      { t: 'multi', q: 'Comment l\'homme peut-il se contaminer par le toxoplasme ?', c: ['Viande crue, fumée ou mal cuite (kystes)', 'Crudités mal lavées (oocystes)', 'Transmission de la mère au fœtus (tachyzoïtes)', 'Piqûre de moustique'], r: [0, 1, 2], e: 'Aussi par greffe d\'organe.' },
      { t: 'qcm', q: 'Chez l\'immunocompétent, la toxoplasmose est asymptomatique dans environ :', c: ['10 % des cas', '50 % des cas', '80 % des cas', '100 % des cas'], r: 2, e: '' },
      { t: 'vf', q: 'Chez une femme enceinte séronégative pour la toxoplasmose, la sérologie est contrôlée chaque mois.', r: true, e: 'Puis contrôle après l\'accouchement.' },
      { t: 'vf', q: 'Plus la contamination survient tard dans la grossesse, plus la toxoplasmose congénitale est grave.', r: false, e: 'C\'est l\'inverse : le risque de forme grave diminue avec le terme.' },
      { t: 'qcm', q: 'Comment fait-on le diagnostic prénatal de toxoplasmose congénitale ?', c: ['PCR sur le liquide amniotique', 'Scotch-test', 'EPS de la mère', 'Radiographie'], r: 0, e: '' },
      { t: 'qcm', q: 'Chez quel patient VIH craint-on une réactivation de toxoplasmose ?', c: ['CD4 > 500', 'CD4 < 100', 'Tous, quel que soit le taux', 'Aucun'], r: 1, e: 'Elle donne surtout un abcès cérébral.' },
      { t: 'qcm', q: 'Quel est le traitement curatif de la toxoplasmose ?', c: ['Pyriméthamine + sulfadiazine + acide folinique', 'Métronidazole + paromomycine', 'Fluconazole', 'Praziquantel'], r: 0, e: 'Traitement prolongé.' },
      { t: 'vf', q: 'Une toxoplasmose disséminée de l\'immunodéprimé est mortelle dans 100 % des cas sans traitement.', r: true, e: 'Sauf la forme oculaire isolée.' }
    ],
    ouvertes: [
      { q: 'Une femme enceinte de 8 semaines est séronégative pour la toxoplasmose. Quels conseils et quelle surveillance ?', attendu: 'Elle n\'est pas immunisée : risque de contamination et de toxoplasmose congénitale, d\'autant plus grave que la grossesse est précoce. Surveillance obligatoire : sérologie mensuelle jusqu\'à l\'accouchement puis contrôle après. Conseils : ne manger que de la viande bien cuite (pas crue, fumée, saumurée), bien laver fruits et légumes crus, éviter le contact avec les selles de chat (le chat est l\'hôte définitif), boire une eau sûre.', cles: ['séronégative', 'sérologie mensuelle', 'post-partum', 'viande bien cuite', 'laver fruits et légumes', 'chat', 'toxoplasmose congénitale'] },
      { q: 'Compare la dysenterie amibienne et l\'amibiase hépatique (clinique, diagnostic, traitement).', attendu: 'Dysenterie : diarrhée aiguë glairo-sanglante, ténesme, épreintes, sans fièvre ; diagnostic par EPS. Amibiase hépatique : douleur du foie, fièvre, syndrome inflammatoire, abcès à l\'imagerie ; diagnostic par sérologie et PCR sur ponction, l\'EPS peut être négatif. Traitement commun : métronidazole (amœbicide tissulaire) + paromomycine (amœbicide de contact), plus ponction ou drainage de l\'abcès hépatique.', cles: ['glairo-sanglante', 'sans fièvre', 'fièvre', 'abcès', 'EPS', 'sérologie', 'métronidazole', 'paromomycine', 'drainage'] }
    ]
  });

  /* ===================== 10 — Maladies auto-immunes (1/2) : tolérance, auto-anticorps, PR, lupus ===================== */
  IFSI.ifsi({ id: 'e-b1c2-autoimmunite-pr-lupus', chapitre: CH, nom: 'Auto-immunité, polyarthrite et lupus', icone: '🦋', couleur: '#7b2cbf', lieu: 'Médecine interne',
    sources: ['Rupture de tolérance immunitaire (Pr Martin)', 'Polyarthrite rhumatoïde et lupus érythémateux systémique (Pr Martin)'],
    fiche: [
      'Soi : cellules et molécules de l\'organisme, normalement tolérées. Non-soi : éléments étrangers (microbes, greffon). La réponse dépend aussi des signaux de « danger ».',
      'Tolérance immunologique : élimination ou contrôle des lymphocytes B et T auto-réactifs, centrale (moelle, thymus) puis périphérique (LT régulateurs…).',
      'L\'auto-immunité physiologique existe : des auto-anticorps naturels éliminent les auto-antigènes dégradés.',
      'Rupture de tolérance ou auto-anticorps ≠ maladie auto-immune (MAI). Une MAI associe facteurs génétiques, épigénétiques et environnementaux.',
      'Auto-anticorps : immunoglobuline (surtout IgG) dirigée contre un constituant normal du corps ; c\'est surtout un marqueur diagnostique.',
      'Exemples : anti-récepteur de la TSH (Basedow, hyperthyroïdie), anti-récepteur de l\'acétylcholine (myasthénie), anti-TPO (Hashimoto).',
      'Dépistage d\'une MAI systémique : anticorps antinucléaires (AAN) par immunofluorescence, positifs à partir de 1/160e, puis typage (ELISA, immunoblot).',
      'Polyarthrite rhumatoïde (PR) : 0,25 à 1 % de la population, femmes surtout, après 40 ans ; arthrite bilatérale et symétrique des poignets, MCP et IPP (respecte les IPD), destructrice.',
      'PR : facteur rhumatoïde et anti-CCP ; échographie et IRM pour voir tôt ; méthotrexate (+ corticoïdes au début), puis biothérapies si pas de rémission en 3 à 6 mois.',
      'Lupus (LES) : 45/100 000, femmes de 10 à 40 ans (9 femmes pour 1 homme), plus fréquent et grave chez les Antillais.',
      'Lupus : arthrites non destructrices, éruption en vespertilio (« ailes de papillon »), atteinte rénale fréquente et silencieuse, péricardite, pleurésie.',
      'Lupus : AAN positifs dans 100 % des cas ; surveiller BU, créatinine et tension ; l\'athérosclérose est la 1re cause de morbi-mortalité après 5 ans.',
      'Lupus : hydroxychloroquine pour tous, photoprotection, pas d\'œstrogènes, grossesse programmée en lupus calme, corticoïdes au plus court.'
    ],
    fiche_complete: {
      essentiel: [
        '<b>Auto-anticorps ≠ maladie auto-immune</b> : il faut une concordance avec la clinique.',
        'Dépistage d\'une MAI systémique : <b>AAN</b> (seuil 1/160e) puis identification de l\'auto-anticorps.',
        'PR : arthrite <b>bilatérale, symétrique, destructrice</b> (poignets, MCP, IPP) ; traitement de fond = <b>méthotrexate</b>, tôt.',
        'Lupus : AAN+ dans 100 %, <b>dépister l\'atteinte rénale</b>, <b>hydroxychloroquine</b> pour tous, photoprotection.'
      ],
      sections: [
        { h: 'Soi, non-soi, tolérance', def: [['Soi', 'Cellules et molécules de l\'organisme, normalement tolérées'], ['Non-soi', 'Éléments étrangers reconnus par le système immunitaire : bactéries, virus, parasites, champignons, greffon'], ['Signaux danger', 'La réponse dépend du contexte et pas seulement du soi / non-soi'], ['Tolérance immunologique', 'Élimination ou contrôle des LB et LT auto-réactifs'], ['Tolérance centrale', 'Dans la moelle (LB) et le thymus (LT) : délétion (apoptose), édition du récepteur, anergie, ignorance'], ['Tolérance périphérique', 'Contrôle des cellules auto-réactives ayant échappé : LT et LB régulateurs, récepteurs et cytokines inhibiteurs']] },
        { h: 'Comment la tolérance se rompt', l: ['Hyperactivation du récepteur BCR/TCR (auto-antigène en excès, libération d\'auto-antigènes de sites protégés, aide d\'un LT auto-réactif).', 'Anomalies de la co-stimulation (cytokines pro-inflammatoires, anomalies des récepteurs inhibiteurs, immunothérapies).', 'Dérèglement de la signalisation dans la cellule.', 'Anomalies de la tolérance centrale ou périphérique, souvent génétiques.'],
          note: 'Rupture de tolérance ne veut pas dire maladie : il faut en plus des facteurs génétiques, épigénétiques et environnementaux.' },
        { h: 'Auto-anticorps', p: ['Immunoglobuline (surtout IgG) produite par les plasmocytes et dirigée contre un auto-antigène. Ce sont des marqueurs de MAI, mais ils ne suffisent pas à l\'affirmer. Les auto-anticorps naturels sont utiles (élimination des débris, transport d\'antigènes).'],
          tab: { h: ['Mécanisme pathologique', 'Exemple'], r: [
            ['Destruction de cellules cibles (opsonisation, complément)', 'Cytopénies auto-immunes'],
            ['Fixation sur un tissu → inflammation', 'Thyroïdite d\'Hashimoto (anti-TPO / TG) : goitre'],
            ['Activation d\'un récepteur', 'Maladie de Basedow (anti-récepteur de la TSH) : hyperthyroïdie'],
            ['Blocage d\'un récepteur', 'Myasthénie (anti-récepteur de l\'acétylcholine)'],
            ['Dépôts de complexes immuns', 'Lupus, PR, Sjögren, hépatite C']] } },
        { h: 'Rechercher des auto-anticorps', l: ['MAI spécifique d\'organe : on cherche directement l\'anticorps (anti-TPO, anti-récepteur TSH, anti-récepteur ACh…).', 'MAI systémique : dépistage par anticorps antinucléaires (AAN), en immunofluorescence indirecte sur cellules HEp-2.', 'Titre = inverse de la dernière dilution positive ; seuil de positivité 1/160e.', 'Aspects : homogène, moucheté, nucléolaire, centromérique.', 'Confirmation et typage par ELISA ou immunoblot (anti-ADN natif → lupus ; Scl70, centromère → sclérodermie ; SSA, SSB…).'] },
        { h: 'Polyarthrite rhumatoïde', l: ['0,25 à 1 % de la population ; pic après 40 ans ; 2 à 3 femmes pour 1 homme.', 'Arthralgies inflammatoires bilatérales et symétriques : poignets, MCP, IPP (respect des IPD), toute articulation synoviale possible.', 'Évolution vers érosions osseuses, destruction et déformations.', 'Maladie systémique : nodules sous-cutanés, pneumopathie interstitielle, anémie, neutropénie, adénopathies ; plus rarement vascularite, neuropathie, pleurésie, péricardite, atteinte rénale, oculaire, musculaire.', 'Biologie : facteur rhumatoïde et anti-peptides cycliques citrullinés (anti-CCP), pas les AAN.', 'Échographie et IRM : dépistent les atteintes précoces et suivent le traitement.', 'Il existe des critères de classification mais pas de critères diagnostiques.'] },
        { h: 'Traitement de la PR', l: ['Traiter tôt pour éviter la destruction articulaire ; objectif : rémission clinique et échographique.', '1re ligne : méthotrexate, avec corticoïdes au début (puis épargne cortisonique).', 'Sans rémission à 3 à 6 mois : biothérapie (bDMARD) ou thérapie ciblée (tsDMARD), puis rotation si besoin.'] },
        { h: 'Lupus érythémateux systémique', l: ['45/100 000 ; pic entre 10 et 40 ans ; 9 femmes pour 1 homme ; plus fréquent et plus sévère chez les Antillais ; polygénique.', 'Arthralgies comme la PR mais non érosives, non destructrices (rhumatisme de Jaccoud, déformations réductibles).', 'Peau : lupus aigu (vespertilio, érythème en loup), subaigu, chronique (discoïde, engelures, panniculite) ; aussi alopécie, urticaire…', 'Rein : 30 à 40 %, insidieux et sans symptôme → BU, créatinine, tension ; biopsie rénale.', 'Cœur-poumon : pleurésie 25 %, péricardite 30 %, myocardite 8 à 15 %, athérosclérose accélérée (1re cause de morbi-mortalité après 5 ans).', 'Autres : adénopathies, splénomégalie, cytopénies, atteintes neuropsychiatriques et digestives.', 'AAN positifs dans 100 % des cas ; anti-ADN inconstants.'] },
        { h: 'Prise en charge du lupus', l: ['Photoprotection.', 'Prévention des facteurs de risque cardiovasculaire (le lupus en est un).', 'Grossesse programmée en lupus calme, avec suivi obstétrical.', 'Éviction des œstrogènes.', 'Hydroxychloroquine pour tous.', 'Corticoïdes en cure courte, objectif < 5 mg/j ou arrêt rapide.', 'Selon la sévérité : méthotrexate, azathioprine, mycophénolate, bélimumab, anifrolumab, cyclophosphamide, rituximab.'] }
      ],
      chiffres: [['1/160e', 'seuil de positivité des AAN'], ['0,25 à 1 %', 'prévalence de la PR'], ['45/100 000', 'prévalence du lupus'], ['9 F / 1 H', 'sex-ratio du lupus'], ['30 à 40 %', 'lupus avec atteinte rénale'], ['100 %', 'lupus avec AAN positifs'], ['< 5 mg/j', 'objectif de corticoïdes dans le lupus']],
      pieges: [
        'Des AAN ou un auto-anticorps positifs ne suffisent pas à poser une maladie auto-immune.',
        'PR : on cherche facteur rhumatoïde et anti-CCP, pas les AAN.',
        'PR et lupus touchent les mêmes articulations, mais seule la PR détruit l\'articulation.',
        'Le respect des IPD (interphalangiennes distales) est typique de la PR.',
        'L\'atteinte rénale du lupus est silencieuse : il faut la chercher (BU, créatinine, TA).'
      ],
      retenir: ['Tolérance = contrôle des lymphocytes auto-réactifs, centrale puis périphérique.', 'Auto-anticorps = marqueur, pas preuve.', 'AAN pour dépister une MAI systémique (≥ 1/160e).', 'PR : méthotrexate précoce pour éviter la destruction.', 'Lupus : hydroxychloroquine, photoprotection, rein et cœur à surveiller, grossesse programmée.'],
      doutes: []
    },
    questions: [
      { t: 'qcm', q: 'Qu\'est-ce que la tolérance immunologique ?', c: ['L\'élimination ou le contrôle des lymphocytes B et T auto-réactifs', 'La destruction de tous les microbes', 'La production d\'anticorps contre soi', 'L\'absence de lymphocytes'], r: 0, e: '' },
      { t: 'multi', q: 'Que fait partie du non-soi ?', c: ['Bactéries et virus', 'Parasites et champignons', 'Un greffon', 'Les protéines des tissus du patient'], r: [0, 1, 2], e: '' },
      { t: 'vf', q: 'La présence d\'un auto-anticorps suffit à affirmer une maladie auto-immune.', r: false, e: 'Il faut la concordance avec la clinique ; il existe des auto-anticorps naturels.' },
      { t: 'qcm', q: 'Dans la maladie de Basedow, l\'auto-anticorps :', c: ['Bloque le récepteur de l\'acétylcholine', 'Active le récepteur de la TSH et provoque une hyperthyroïdie', 'Détruit les globules rouges', 'Se dépose dans le rein'], r: 1, e: '' },
      { t: 'qcm', q: 'Quelle maladie est due à un auto-anticorps dirigé contre le récepteur de l\'acétylcholine ?', c: ['Le lupus', 'La myasthénie', 'La goutte', 'Le Basedow'], r: 1, e: 'L\'anticorps bloque le récepteur.' },
      { t: 'qcm', q: 'Quel examen de dépistage pour une maladie auto-immune systémique ?', c: ['Les anticorps antinucléaires (AAN)', 'L\'anti-TPO', 'L\'ECBU', 'La goutte épaisse'], r: 0, e: 'Puis identification de l\'auto-anticorps.' },
      { t: 'qcm', q: 'À partir de quel titre les AAN sont-ils considérés positifs ?', c: ['1/10e', '1/40e', '1/160e', '1/10 000e'], r: 2, e: '' },
      { t: 'qcm', q: 'Quelles articulations la PR touche-t-elle typiquement ?', c: ['Poignets, MCP et IPP, de façon bilatérale et symétrique', 'Le gros orteil seul', 'La colonne et le bassin', 'Les IPD surtout'], r: 0, e: 'Elle respecte les IPD.' },
      { t: 'multi', q: 'Quels auto-anticorps sont associés à la PR ?', c: ['Facteur rhumatoïde', 'Anti-peptides cycliques citrullinés (anti-CCP)', 'Anti-récepteur de la TSH', 'Anti-ADN natif'], r: [0, 1], e: '' },
      { t: 'qcm', q: 'Quel est le traitement de fond de 1re ligne de la PR ?', c: ['Méthotrexate (+ corticoïdes au début)', 'Hydroxychloroquine seule', 'Colchicine', 'Anti-TNFα d\'emblée chez tous'], r: 0, e: 'Biothérapie si pas de rémission à 3 à 6 mois.' },
      { t: 'vf', q: 'La PR est une maladie systémique qui peut toucher le poumon, la peau ou le sang.', r: true, e: 'Nodules sous-cutanés, pneumopathie interstitielle, anémie…' },
      { t: 'qcm', q: 'Quel est l\'âge de prédilection du lupus ?', c: ['Femme de 10 à 40 ans', 'Homme de plus de 70 ans', 'Nourrisson', 'Homme de 40 à 60 ans'], r: 0, e: '9 femmes pour 1 homme.' },
      { t: 'qcm', q: 'Qu\'est-ce qui distingue l\'atteinte articulaire du lupus de celle de la PR ?', c: ['Elle est non érosive et non destructrice', 'Elle touche une seule articulation', 'Elle est asymétrique', 'Elle ne touche que les IPD'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel est l\'aspect cutané typique du lupus aigu ?', c: ['Vespertilio (« ailes de papillon » sur le visage)', 'Tophus', 'Plaque de psoriasis', 'Purpura des membres inférieurs'], r: 0, e: '' },
      { t: 'multi', q: 'Comment dépister l\'atteinte rénale du lupus ?', c: ['Bandelette urinaire (± protéinurie)', 'Créatinine', 'Pression artérielle', 'Attendre l\'apparition d\'œdèmes'], r: [0, 1, 2], e: 'Elle est insidieuse et sans symptôme.' },
      { t: 'qcm', q: 'Après 5 ans d\'évolution, quelle est la 1re cause de morbi-mortalité du lupus ?', c: ['La cardiopathie ischémique et l\'athérosclérose accélérée', 'Les infections urinaires', 'L\'alopécie', 'Les arthrites'], r: 0, e: 'D\'où la prévention des facteurs de risque CV.' },
      { t: 'qcm', q: 'Les AAN sont positifs dans le lupus dans :', c: ['30 % des cas', '50 % des cas', '100 % des cas', 'Seulement dans les formes rénales'], r: 2, e: 'Les anti-ADN sont inconstants.' },
      { t: 'multi', q: 'Quelles mesures non médicamenteuses dans le lupus ?', c: ['Photoprotection', 'Éviction des œstrogènes', 'Grossesse programmée en lupus calme', 'Exposition solaire régulière'], r: [0, 1, 2], e: 'Et prévention des facteurs de risque CV.' },
      { t: 'qcm', q: 'Quel médicament est donné à tous les patients lupiques ?', c: ['Hydroxychloroquine', 'Colchicine', 'Allopurinol', 'Méthotrexate obligatoire'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel est l\'objectif de la corticothérapie dans le lupus ?', c: ['Cure courte, moins de 5 mg/j ou arrêt rapide', 'Fortes doses à vie', '1 mg/kg pendant 5 ans', 'Aucune corticothérapie jamais'], r: 0, e: '' }
    ],
    ouvertes: [
      { q: 'Explique pourquoi un auto-anticorps positif ne signifie pas forcément une maladie auto-immune.', attendu: 'Il existe une auto-immunité physiologique : des auto-anticorps naturels éliminent les auto-antigènes dégradés et des antigènes proches du soi. Une rupture de tolérance n\'entraîne pas forcément une maladie : il faut des facteurs génétiques, épigénétiques et environnementaux. L\'auto-anticorps est un marqueur diagnostique, qui doit concorder avec la clinique ; il ne suffit pas à affirmer une MAI.', cles: ['auto-anticorps naturels', 'auto-immunité physiologique', 'rupture de tolérance', 'génétique', 'environnement', 'marqueur', 'concordance clinique'] },
      { q: 'Quels conseils et quelle surveillance infirmière pour une jeune femme qui débute un lupus ?', attendu: 'Photoprotection (écran, vêtements), éviter les œstrogènes (contraception adaptée), programmer toute grossesse en période de lupus calme avec un suivi obstétrical, prévenir les facteurs de risque cardiovasculaire (tabac, tension, lipides) car le lupus augmente l\'athérosclérose. Bien prendre l\'hydroxychloroquine au long cours ; corticoïdes au plus court. Surveiller le rein (BU, créatinine, tension) car l\'atteinte est silencieuse, ainsi que les signes de péricardite ou de pleurésie.', cles: ['photoprotection', 'œstrogènes', 'grossesse programmée', 'facteurs de risque cardiovasculaire', 'hydroxychloroquine', 'bandelette urinaire', 'créatinine', 'tension'] }
    ]
  });

  /* ===================== 10 — Maladies auto-immunes (2/2) : Crohn, rhumatismes, SEP, vascularites ===================== */
  IFSI.ifsi({ id: 'e-b1c2-crohn-goutte-sep', chapitre: CH, nom: 'Crohn, spondyloarthrite, goutte, SEP, vascularites', icone: '🦴', couleur: '#7b2cbf', lieu: 'Médecine interne',
    sources: ['Maladie de Crohn, spondyloarthrites, arthrites microcristallines (Pr Martin)', 'Sclérose en plaques, artérite à cellules géantes, vascularite à IgA (Pr Martin)'],
    fiche: [
      'Crohn : MICI pouvant toucher tout le tube digestif (surtout iléon terminal et côlon proximal), pic entre 18 et 35 ans.',
      'Crohn, facteurs de risque : parent au 1er degré avec MICI, tabac, antibiotiques dans l\'enfance, alimentation ultra-transformée, sexe féminin après 14 ans.',
      'Crohn : diagnostic par iléo-coloscopie avec biopsies (ulcérations, granulomes) ; calprotectine fécale pour le suivi ; traitement précoce (azathioprine, méthotrexate, anti-TNFα).',
      'Spondyloarthrite : formes axiale (sacro-iliite, colonne « bambou ») et périphérique (arthrite, enthésite) ; début vers 26 ans ; HLA B27 dans plus de 50 % des cas.',
      'Arthrites microcristallines : 1re cause d\'arthrite aiguë. Urate → goutte ; pyrophosphate de calcium → chondrocalcinose ; apatite → rhumatisme apatitique.',
      'Goutte : hyperuricémie, homme, âge, insuffisance rénale, diurétiques, purines, alcool, sodas, obésité. L\'uricémie peut être normale pendant la crise.',
      'Goutte chronique : tophus et érosions osseuses ; traitement de fond hypo-uricémiant si crises répétées, tophus, insuffisance rénale ou uricémie très haute.',
      'En cas de doute avec une arthrite septique : ponction articulaire.',
      'SEP : maladie auto-immune du système nerveux central (LT auto-réactifs) ; diagnostic vers 32 ans ; forme rémittente dans 85 % des cas.',
      'SEP : LCR avec synthèse intrathécale d\'IgG sans leucocytes ; bolus de méthylprednisolone en poussée + traitement de fond dès la 1re poussée.',
      'Vascularite : inflammation de la paroi des vaisseaux ; classée selon leur taille (gros, moyens, petits).',
      'Artérite à cellules géantes (Horton) : âge moyen 75 ans ; céphalées, cuir chevelu douloureux, claudication de la mâchoire, troubles visuels ; risque de cécité → corticoïdes sans attendre la biopsie.',
      'Vascularite à IgA (purpura rhumatoïde) : enfant de 3 à 15 ans ; purpura, douleurs articulaires et abdominales ; pronostic à court terme digestif, à long terme rénal.'
    ],
    fiche_complete: {
      essentiel: [
        'Crohn : tout le tube digestif, diagnostic par <b>iléo-coloscopie + biopsies</b>, traiter <b>tôt</b>.',
        'Goutte : cristaux d\'<b>urate</b> ; uricémie parfois <b>normale en crise</b> ; doute avec arthrite septique = ponction.',
        'Fièvre prolongée inexpliquée après 50 ans → penser à <b>l\'artérite à cellules géantes</b> ; corticoïdes sans retarder, risque de <b>cécité</b>.',
        'SEP : traitement <b>dès la 1re poussée</b>, bolus de méthylprednisolone.'
      ],
      sections: [
        { h: 'Maladie de Crohn', l: ['Plus fréquente en Europe et au Canada ; pic entre 18 et 35 ans.', 'Facteurs de risque : apparenté au 1er degré avec une MICI, sexe féminin après 14 ans, tabac, antibiotiques pendant l\'enfance, alimentation ultra-transformée, altération de la barrière intestinale et du microbiote.', 'Localisation : de l\'iléon terminal et du côlon proximal à l\'ensemble du tube digestif.', 'Diagnostic : éliminer une cause infectieuse ; calprotectine fécale (exclusion et suivi) ; entéro-IRM, vidéocapsule ; iléo-coloscopie avec biopsies (ulcérations, inflammation focale, granulomes épithélioïdes dans moins de 20 % des cas).', 'Traitement précoce avec réévaluations (scores, calprotectine, endoscopies) : azathioprine ou méthotrexate, anti-TNFα, chirurgie des complications.'] },
        { h: 'Spondyloarthrites', l: ['Trois formes : axiale, périphérique articulaire, périphérique enthésitique (enthèse = zone d\'ancrage dans l\'os des tendons, ligaments, capsules).', 'Prévalence 0,35 % ; début des symptômes vers 26 ans.', 'HLA B27 présent dans plus de 50 % des cas (6 à 8 % dans la population générale).', 'Radio : sacro-iliite, colonne « bambou » (en rail de chemin de fer).'] },
        { h: 'Arthrites microcristallines', p: ['Dépôts de microcristaux dans ou autour des articulations ; 1re cause d\'arthrite aiguë.'],
          tab: { h: ['Cristal', 'Maladie', 'Points clés'], r: [
            ['Urate monosodique', 'Goutte', 'Hyperuricémie ; toute articulation ; tophus et érosions si chronique'],
            ['Pyrophosphate de calcium', 'Rhumatisme à PPC (chondrocalcinose)', 'Âgé (> 50 % après 80 ans à la radio) ; genoux, poignets ; associé aux AVC et infarctus → dépister les FRCV'],
            ['Apatite (calcium + phosphate)', 'Rhumatisme apatitique', 'Tendons, gaines, tissus sous-cutanés ; traumatisme, diabète']] } },
        { h: 'Goutte', l: ['Facteurs de risque : hyperuricémie (surtout génétique), homme (× 2 à 6), âge, insuffisance rénale chronique, diurétiques (thiazidiques, de l\'anse), purines, alcool, sodas, obésité.', 'Atteinte mono-, oligo- ou polyarticulaire, par poussées.', 'Uricémie normale ou basse possible pendant la crise.', 'Doute avec une arthrite septique : ponction articulaire.', 'Formes chroniques : tophus, érosions osseuses.', 'Traitement de fond hypo-uricémiant si crises répétées, tophus ou érosions, insuffisance rénale, uricémie très élevée ; au début, il expose à des poussées (traitement préventif associé).'] },
        { h: 'Sclérose en plaques', l: ['2,8 millions de malades dans le monde ; âge moyen au diagnostic 32 ans.', 'Activation de LT auto-réactifs → inflammation du système nerveux central.', 'Forme rémittente (par poussées) dans 85 % des cas, dont la moitié devient progressive ; forme progressive d\'emblée dans 15 %.', 'Diagnostic : critères de McDonald 2017 ; LCR avec synthèse intrathécale d\'IgG et sans leucocytes ; IRM.', 'Traitement dès la 1re poussée : bolus de méthylprednisolone + traitement de fond ; prise en charge pluridisciplinaire, traitement symptomatique, handicap.'] },
        { h: 'Classification des vascularites', tab: { h: ['Taille des vaisseaux', 'Exemples'], r: [
          ['Gros vaisseaux', 'Maladie de Takayasu, artérite à cellules géantes'],
          ['Moyens vaisseaux', 'Périartérite noueuse, maladie de Kawasaki'],
          ['Petits vaisseaux (ANCA)', 'Micropolyangéite, granulomatose avec polyangéite, granulomatose éosinophilique'],
          ['Petits vaisseaux (complexes immuns)', 'Vascularite à IgA, cryoglobulinémique, anti-membrane basale glomérulaire']] } },
        { h: 'Artérite à cellules géantes (ACG)', l: ['Vascularite la plus fréquente de l\'adulte (1/10 000 en France) ; âge moyen 75 ans.', 'Signes généraux : fatigue, amaigrissement, fièvre ; toute fièvre prolongée inexpliquée après 50 ans doit la faire évoquer.', 'Signes céphaliques (60 à 70 %) : céphalées, hyperesthésie du cuir chevelu, claudication de la mâchoire.', 'Signes ophtalmiques (20 %) : baisse de vision, amaurose fugace, diplopie, cécité (neuropathie optique ischémique : pronostique).', 'Pseudo-polyarthrite rhizomélique dans 40 à 60 % (douleurs des épaules et du bassin).', 'Examens : syndrome inflammatoire, pas d\'auto-immunité ; biopsie de l\'artère temporale (référence, mais normale dans 33 % et ne doit pas retarder le traitement) ; échographie (signe du halo) ; TEP-scanner.', 'Traitement : corticoïdes 0,7 mg/kg ; bolus ou 1 mg/kg si atteinte ophtalmique.'] },
        { h: 'Vascularite à IgA (purpura rhumatoïde)', l: ['Vascularite la plus fréquente tous âges confondus ; 90 % entre 3 et 15 ans ; chez l\'adulte vers 50 ans ; variations saisonnières (infections ?).', 'Clinique : purpura, arthralgies, douleurs abdominales, ± protéinurie.', 'Bilan auto-immun négatif, IgA parfois élevées, dépôts d\'IgA à la biopsie (peau surtout).', 'Évolution par poussées, guérison le plus souvent ; à court terme risque digestif (perforation), à long terme risque rénal (insuffisance rénale chronique).', 'Prise en charge : repos (efficace sur le purpura) ; antalgiques et jeûne si atteinte digestive non sévère ; colchicine si formes cutanées récidivantes ; corticoïdes seulement si atteinte rénale ou digestive sévère.'] }
      ],
      chiffres: [['18-35 ans', 'pic de la maladie de Crohn'], ['> 50 %', 'spondyloarthrites HLA B27+ (6 à 8 % dans la population)'], ['32 ans', 'âge moyen au diagnostic de SEP'], ['85 %', 'SEP rémittentes'], ['75 ans', 'âge moyen de l\'ACG'], ['33 %', 'biopsies d\'artère temporale normales dans l\'ACG'], ['0,7 mg/kg', 'corticothérapie de l\'ACG'], ['3-15 ans', '90 % des vascularites à IgA']],
      pieges: [
        'Une uricémie normale pendant une crise n\'élimine pas la goutte.',
        'Biopsie d\'artère temporale normale n\'élimine pas l\'ACG, et elle ne doit jamais retarder les corticoïdes.',
        'Dans la SEP, le LCR montre des IgG produites sur place mais pas de leucocytes.',
        'Vascularite à IgA : les corticoïdes ne sont pas systématiques (seulement atteinte rénale ou digestive sévère).',
        'HLA B27 est fréquent dans la spondyloarthrite mais existe chez 6 à 8 % des gens sains.'
      ],
      cas: [{ t: 'Femme de 78 ans : céphalées récentes, douleur en se coiffant, douleur de la mâchoire en mangeant, vision floue depuis ce matin.', r: ['Penser à l\'artérite à cellules géantes : urgence (risque de cécité).', 'Alerter le médecin sans délai.', 'Corticothérapie à débuter sans attendre la biopsie (dose plus forte ou bolus si atteinte ophtalmique).', 'Surveiller la vision et les effets de la corticothérapie.'] }],
      retenir: ['Crohn : tout le tube digestif, traitement précoce, calprotectine pour le suivi.', 'Microcristaux : urate (goutte), pyrophosphate, apatite.', 'SEP : LT auto-réactifs, traitement dès la 1re poussée.', 'ACG : après 50 ans, céphalées et risque de cécité, corticoïdes en urgence.', 'Vascularite à IgA : enfant, purpura, surveiller digestif puis rein.'],
      doutes: ['Le cours indique « En cas d\'attente digestive non sévère : ATG + jeun » pour la vascularite à IgA ; interprété comme « atteinte digestive non sévère : antalgiques + jeûne ».', 'Plusieurs diapositives (traitements de la crise de goutte, de la chondrocalcinose, des spondyloarthrites ; clinique du Crohn et de la vascularite à IgA) sont des images dont le texte n\'a pas été extrait : non utilisées.']
    },
    questions: [
      { t: 'qcm', q: 'Quel est le pic d\'âge de la maladie de Crohn ?', c: ['5-10 ans', '18-35 ans', '50-60 ans', 'Après 75 ans'], r: 1, e: '' },
      { t: 'multi', q: 'Quels sont des facteurs de risque de maladie de Crohn ?', c: ['Tabagisme', 'Parent au 1er degré avec une MICI', 'Antibiotiques dans l\'enfance', 'Alimentation riche en légumes frais'], r: [0, 1, 2], e: 'Aussi l\'alimentation ultra-transformée.' },
      { t: 'vf', q: 'La maladie de Crohn peut toucher l\'ensemble du tube digestif.', r: true, e: 'Surtout iléon terminal et côlon proximal.' },
      { t: 'qcm', q: 'Quel examen confirme le diagnostic de maladie de Crohn ?', c: ['Iléo-coloscopie avec biopsies', 'Scotch-test', 'Ponction lombaire', 'Uricémie'], r: 0, e: 'La calprotectine fécale sert au tri et au suivi.' },
      { t: 'qcm', q: 'Quel marqueur génétique est présent dans plus de la moitié des spondyloarthrites ?', c: ['HLA B27', 'Facteur rhumatoïde', 'Anti-CCP', 'Anti-ADN'], r: 0, e: '' },
      { t: 'qcm', q: 'Qu\'est-ce qu\'une enthèse ?', c: ['La zone d\'ancrage dans l\'os des tendons et ligaments', 'Un cristal d\'urate', 'Une lésion de la peau', 'Un ganglion'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel est le cristal responsable de la goutte ?', c: ['Urate monosodique', 'Pyrophosphate de calcium', 'Apatite', 'Oxalate de calcium'], r: 0, e: '' },
      { t: 'qcm', q: 'Quelle est la 1re cause d\'arthrite aiguë ?', c: ['Les arthrites microcristallines (goutte en tête)', 'Le lupus', 'La SEP', 'Le Crohn'], r: 0, e: '' },
      { t: 'multi', q: 'Quels sont des facteurs de risque de goutte ?', c: ['Sexe masculin', 'Diurétiques thiazidiques ou de l\'anse', 'Alcool et sodas', 'Insuffisance rénale chronique'], r: [0, 1, 2, 3], e: 'Aussi l\'âge, les purines, l\'obésité.' },
      { t: 'vf', q: 'Pendant une crise de goutte, l\'uricémie peut être normale ou basse.', r: true, e: 'Elle n\'élimine donc pas le diagnostic.' },
      { t: 'qcm', q: 'Que faire en cas de doute entre une crise de goutte et une arthrite septique ?', c: ['Une ponction articulaire', 'Attendre 1 semaine', 'Donner un hypo-uricémiant', 'Une coloscopie'], r: 0, e: '' },
      { t: 'multi', q: 'Quand discute-t-on un traitement de fond hypo-uricémiant ?', c: ['Crises répétées', 'Tophus ou érosions osseuses', 'Insuffisance rénale chronique', 'Une seule crise il y a 10 ans sans autre anomalie'], r: [0, 1, 2], e: 'Aussi si l\'uricémie est très élevée.' },
      { t: 'qcm', q: 'À quoi la chondrocalcinose (rhumatisme à pyrophosphate) est-elle associée, justifiant un dépistage ?', c: ['Aux facteurs de risque cardiovasculaire (AVC, infarctus)', 'Au paludisme', 'Au lupus', 'À la toxoplasmose'], r: 0, e: '' },
      { t: 'qcm', q: 'Quelle est la forme évolutive la plus fréquente de la SEP ?', c: ['Rémittente, par poussées (85 %)', 'Progressive d\'emblée (85 %)', 'Aiguë mortelle', 'Asymptomatique'], r: 0, e: '' },
      { t: 'qcm', q: 'Que montre le LCR dans la SEP ?', c: ['Une synthèse intrathécale d\'IgG sans leucocytes', 'Beaucoup de polynucléaires', 'Une forte lymphocytose', 'Des IgG normales et des leucocytes nombreux'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel traitement lors d\'une poussée de SEP ?', c: ['Bolus de méthylprednisolone', 'Colchicine', 'Hydroxychloroquine', 'Rituximab en 1re intention'], r: 0, e: 'Avec un traitement de fond dès la 1re poussée.' },
      { t: 'qcm', q: 'Quelle est la vascularite la plus fréquente de l\'adulte ?', c: ['L\'artérite à cellules géantes', 'La maladie de Kawasaki', 'La vascularite à IgA', 'La maladie de Takayasu'], r: 0, e: 'Âge moyen 75 ans.' },
      { t: 'multi', q: 'Quels signes évoquent une artérite à cellules géantes ?', c: ['Claudication de la mâchoire', 'Douleur du cuir chevelu', 'Baisse brutale de la vision', 'Prurit anal'], r: [0, 1, 2], e: '' },
      { t: 'vf', q: 'Il faut attendre le résultat de la biopsie d\'artère temporale avant de débuter les corticoïdes.', r: false, e: 'Elle ne doit pas retarder le traitement (et elle est normale dans 33 % des cas).' },
      { t: 'qcm', q: 'Quelle est la principale complication à redouter dans l\'artérite à cellules géantes ?', c: ['La cécité', 'La perforation digestive', 'La goutte', 'L\'épilepsie'], r: 0, e: '' },
      { t: 'qcm', q: 'Qui touche surtout la vascularite à IgA ?', c: ['Les enfants de 3 à 15 ans', 'Les sujets de plus de 75 ans', 'Les nourrissons de moins de 1 mois', 'Les femmes enceintes'], r: 0, e: '90 % des cas.' },
      { t: 'qcm', q: 'Quel est le risque à long terme de la vascularite à IgA ?', c: ['L\'insuffisance rénale chronique', 'La cécité', 'La cirrhose', 'La surdité'], r: 0, e: 'À court terme : la perforation digestive.' },
      { t: 'qcm', q: 'Dans la vascularite à IgA, quand donne-t-on des corticoïdes ?', c: ['Seulement si atteinte rénale et/ou digestive sévère', 'Systématiquement', 'Jamais', 'Pour le purpura isolé'], r: 0, e: 'Le repos suffit pour le purpura.' }
    ],
    ouvertes: [
      { q: 'Un patient de 55 ans arrive avec un gros orteil rouge, chaud et très douloureux. Quels facteurs de risque rechercher, quels examens et quels pièges ?', attendu: 'Évoquer une crise de goutte (arthrite microcristalline, 1re cause d\'arthrite aiguë). Rechercher : sexe masculin, âge, insuffisance rénale chronique, diurétiques thiazidiques ou de l\'anse, alimentation riche en purines, alcool, sodas, obésité. Pièges : l\'uricémie peut être normale pendant la crise ; en cas de doute avec une arthrite septique, faire une ponction articulaire. Rechercher des tophus et érosions (forme chronique) qui, avec les crises répétées ou l\'insuffisance rénale, font discuter un traitement de fond hypo-uricémiant.', cles: ['goutte', 'urate', 'diurétiques', 'alcool', 'purines', 'insuffisance rénale', 'uricémie normale en crise', 'arthrite septique', 'ponction', 'hypo-uricémiant'] },
      { q: 'Présente l\'artérite à cellules géantes : terrain, signes, examens et urgence thérapeutique.', attendu: 'Vascularite des gros vaisseaux, la plus fréquente de l\'adulte, âge moyen 75 ans. Signes généraux (fatigue, amaigrissement, fièvre prolongée), signes céphaliques (céphalées, hyperesthésie du cuir chevelu, claudication de la mâchoire), signes ophtalmiques (baisse de vision, amaurose fugace, diplopie, cécité), pseudo-polyarthrite rhizomélique. Examens : syndrome inflammatoire, biopsie d\'artère temporale (référence mais normale dans un tiers des cas), écho-doppler (halo), TEP-scanner. Urgence : corticoïdes 0,7 mg/kg, plus forts en cas d\'atteinte oculaire, sans attendre la biopsie, pour éviter la cécité.', cles: ['plus de 50 ans', 'céphalées', 'claudication de la mâchoire', 'cuir chevelu', 'cécité', 'biopsie d\'artère temporale', 'syndrome inflammatoire', 'corticoïdes sans attendre'] }
    ]
  });

  /* ===================== 11 — Thérapeutique (1/4) : corticoïdes, AINS, immunosuppresseurs ===================== */
  IFSI.ifsi({ id: 'e-b1c2-corticoides-ains-is', chapitre: CH, nom: 'Corticoïdes, AINS et immunosuppresseurs', icone: '💊', couleur: '#d1495b', lieu: 'Pharmacie',
    sources: ['Anti-inflammatoires stéroïdiens (glucocorticoïdes) (Pr Martin)', 'Anti-inflammatoires non stéroïdiens (Pr Martin)', 'Immunomodulateurs, immunosuppresseurs (Pr Martin)'],
    fiche: [
      'Glucocorticoïdes : effet anti-inflammatoire et immunosuppresseur (prednisone, prednisolone, méthylprednisolone, dexaméthasone). Minéralocorticoïdes : équilibre de l\'eau et du sel (aldostérone, fludrocortisone).',
      'Corticoïdes : dose minimale efficace, la plus courte possible, par voie orale si possible, en 1 prise le matin.',
      'Bilan avant : tension, poids, kaliémie, natrémie, bilan lipidique, glycémie à jeun (HbA1c si diabétique). Contre-indiqués en cas d\'infection active (sauf méningite bactérienne, COVID-19).',
      'Effets indésirables même à faible dose et même en cures courtes : infections, phlébite, fractures, HTA, diabète, troubles psychiques. Dose cumulée ≤ 0,5 g par an.',
      'Corticothérapie prolongée : prise de poids et aspect cushingoïde, myopathie, ostéoporose, hypokaliémie, insuffisance surrénalienne (corticotrope) → jamais d\'arrêt brutal.',
      'Au-delà de 21 jours : alimentation hypocalorique et pauvre en sucres (le régime sans sel strict est inutile), exercice, dépistage du diabète, prévention de l\'ostéoporose, vaccins.',
      'Vaccins vivants atténués contre-indiqués si corticoïdes ≥ 10 mg/j d\'équivalent prednisone.',
      'Consulter en urgence sous corticoïdes : fièvre, signe d\'infection, douleurs abdominales.',
      'AINS : inhibent les COX donc les prostaglandines ; effets anti-inflammatoire, antalgique, antiagrégant.',
      'AINS, principales contre-indications : infection, ulcère ou saignement digestif, maladie hémorragique, insuffisance rénale, grossesse ≥ 24 SA, insuffisance cardiaque ou hépatique sévère, allergie.',
      'AINS + IPP si au moins 1 critère : > 65 ans, antécédent d\'ulcère compliqué, antiagrégant, corticoïde, anticoagulant.',
      'Immunosuppresseurs : réduisent la réponse immunitaire (azathioprine, mycophénolate, cyclophosphamide…). Immunomodulateurs : la modifient de façon ciblée (anti-TNFα, anti-CD20, anti-JAK…).',
      'Méthotrexate : 1 fois PAR SEMAINE, avec acide folique ; hydroxychloroquine : contrôle ophtalmologique (maculopathie).',
      'Sous immunosuppresseurs : vaccins vivants contre-indiqués ; vacciner si possible avant de commencer.'
    ],
    fiche_complete: {
      essentiel: [
        'Corticoïdes : <b>dose minimale, durée minimale, le matin</b> ; <b>jamais d\'arrêt brutal</b> après une corticothérapie prolongée.',
        'Pas de supplémentation systématique en calcium, vitamine D ou potassium ; pas de régime sans sel strict.',
        'AINS : contre-indiqués si <b>infection, saignement, insuffisance rénale, grossesse ≥ 24 SA</b> ; IPP selon les critères.',
        'Méthotrexate = <b>1 prise par semaine</b> ; <b>vaccins vivants interdits</b> sous immunosuppresseurs.'
      ],
      sections: [
        { h: 'Glucocorticoïdes et minéralocorticoïdes', tab: { h: ['Famille', 'Rôle', 'Molécules'], r: [
          ['Glucocorticoïdes', 'Anti-inflammatoire et immunosuppresseur', 'Cortisol (hydrocortisone), prednisone, prednisolone, méthylprednisolone, dexaméthasone, bétaméthasone'],
          ['Minéralocorticoïdes', 'Équilibre hydro-électrolytique : réabsorption du sodium, excrétion du potassium, volémie, tension', 'Aldostérone, fludrocortisone']] },
          l: ['Pic plasmatique en 1 h environ ; diffusion dans tous les tissus sauf la graisse.', 'Grossesse et allaitement : privilégier prednisone ou prednisolone (faible passage).', 'Effets antalgique, antipyrétique, anti-inflammatoire, immunosuppresseur.'] },
        { h: 'Effets indésirables', l: ['Même à faible dose et en cures courtes : une cure de 5 jours augmente le risque de sepsis, de thrombose veineuse et de fractures, et déséquilibre diabète, HTA, insuffisance cardiaque, troubles psychiques, glaucome.', 'Précoces : HTA, diabète, infections, troubles neuropsychiques.', 'Tardifs (hypercorticisme) : prise de poids et lipodystrophie (66 % dès 3 mois, le plus mal vécu, nuit à l\'observance), diabète, dyslipidémie, ostéoporose, myopathie (faiblesse des muscles proximaux), hypokaliémie, sarcopénie.', 'Insuffisance corticotrope : les surrénales s\'atrophient → arrêt progressif.', 'Ulcère : pas de sur-risque sauf antécédent d\'ulcère ou antiagrégant associé.', 'Attention aux corticoïdes inhalés (30 à 40 % déglutis) et aux dermocorticoïdes : effets systémiques possibles.'] },
        { h: 'Règles de bonne pratique', l: ['Dose minimale efficace, la plus courte possible ; voie orale ; 1 prise le matin.', 'Contre-indication : infection active (sauf méningite bactérienne, COVID-19).', 'Bilan préalable : TA, poids (IMC), K+, Na+, bilan lipidique, glycémie à jeun (HbA1c si diabète).', 'Ne pas dépasser une dose cumulée de 0,5 g par an.'],
          tab: { h: ['', 'Durée ≤ 21 jours', 'Durée > 21 jours'], r: [
            ['But', 'Antalgique et anti-inflammatoire', 'Anti-inflammatoire au long cours (MAI, maladies inflammatoires)'],
            ['Calcium, vit D, K+', 'Pas de supplémentation systématique', 'Non systématiques ; prévention de l\'ostéoporose si besoin (calcium, vitamine D, bisphosphonates)'],
            ['Diététique', 'Inutile', 'Hypocalorique (30 kcal/kg) et pauvre en sucres, sel < 5 g/j, si > 10 mg/j'],
            ['Arrêt', 'Arrêt brutal possible', 'Jamais d\'arrêt brutal (insuffisance corticotrope)']] } },
        { h: 'Corticothérapie > 21 jours : surveillance', l: ['Glycémies capillaires post-prandiales, HbA1c tous les 3 mois, bilan lipidique, kaliémie.', 'Infections : prévenir l\'anguillulose maligne, la réactivation de tuberculose et d\'hépatite B ; vacciner (zona, grippe, COVID, pneumocoque) ; vaccins vivants contre-indiqués si ≥ 10 mg/j.', 'Éducation : pas d\'arrêt brutal, connaître les effets indésirables, consulter en urgence si fièvre, signe d\'infection, douleurs abdominales.', 'Insuffisance corticotrope : pas de risque si < 1 mois, faible de 1 à 6 mois, imprévisible au-delà de 6 mois. En situation de stress sous 5 à 7,5 mg/j : doubler la dose (ou hydrocortisone × 2).'] },
        { h: 'AINS', p: ['Ils inhibent les cyclo-oxygénases (COX-1 constitutive, COX-2 inductible), donc la synthèse des prostaglandines : effet anti-inflammatoire, vasoconstriction (rein), antiagrégant plaquettaire.'],
          l: ['Exemples : ibuprofène, kétoprofène, aspirine (anti-inflammatoire > 500 mg/j), indométacine, piroxicam, méloxicam, diclofénac, célécoxib (coxib).', 'Contre-indications : allergie, infection active, ulcère actif ou antécédent d\'ulcère / hémorragie digestive, maladie hémorragique, syndrome de Fernand-Widal, insuffisance rénale aiguë ou chronique, grossesse ≥ 24 SA, insuffisance hépatique ou cardiaque sévère.', 'Durée la plus courte, dose minimale efficace.', 'Risque d\'insuffisance rénale aiguë : sujet âgé, IEC ou ARA II, néphropathie.', 'IPP si au moins 1 : > 65 ans, antécédent d\'ulcère compliqué, antiagrégant, corticoïde, anticoagulant.'] },
        { h: 'Immunosuppresseurs, immunomodulateurs, DMARDs', def: [['Immunosuppresseur', 'Réduit la réponse immunitaire, action dans la cellule : glucocorticoïdes, cyclophosphamide, azathioprine, mycophénolate, anti-calcineurines, sirolimus'], ['Immunomodulateur', 'Modifie la réponse de façon ciblée, hors de la cellule : hydroxychloroquine, immunoglobulines, anti-TNFα, anti-CD20, anti-IL6, anti-IFN-R, anti-JAK'], ['DMARD', 'Traitement de fond qui modifie l\'évolution d\'une MAI : csDMARD (hydroxychloroquine, méthotrexate, azathioprine), bDMARD (biothérapies : anti-TNFα, anti-CD20…), tsDMARD (anti-JAK). Les corticoïdes ne sont pas des DMARDs.']] },
        { h: 'Principales molécules', tab: { h: ['Molécule', 'Usage', 'À savoir'], r: [
          ['Hydroxychloroquine', 'Lupus, rhumatismes inflammatoires', 'Maculopathie : bilan ophtalmo au début, à 5 ans puis tous les ans'],
          ['Azathioprine', 'Nombreuses MAI, épargne cortisonique', '2 prises/j, effet en 4 à 6 semaines, de moins en moins utilisée'],
          ['Méthotrexate', 'MAI, rhumatismes inflammatoires', '1 fois par semaine, oral ou sous-cutané, avec acide folique ; effet en 4 à 6 semaines'],
          ['Anti-CD20 (rituximab)', 'MAI sévères', 'IV ; réaction allergique → méthylprednisolone + antihistaminique à chaque cure ; hypogammaglobulinémie, infections, pneumocystose, cytopénies'],
          ['Anifrolumab (anti-IFN-R)', 'Lupus modéré à sévère', 'IV mensuel, effet en 6 mois maximum'],
          ['Anti-JAK', 'MAI et maladies inflammatoires', 'Prise quotidienne, action en 1 à 2 semaines ; risques de thrombose, cancer, cardiovasculaire, herpès/zona ; à éviter après 65 ans, chez le fumeur']] } },
        { h: 'Vaccins et grossesse sous immunosuppresseurs', l: ['Vaccins vivants contre-indiqués ; vaccins inertes possibles.', 'Vacciner si possible avant de débuter (au moins 2 mois avant pour un vaccin vivant ; sous anti-CD20, attendre plus de 5 mois après).', 'Grossesse : contre-indiqués sauf azathioprine, hydroxychloroquine et corticoïdes.', 'Délai d\'action de plusieurs semaines à mois ; intérêt : épargne cortisonique ; effets indésirables souvent cumulatifs.'] }
      ],
      chiffres: [['≤ 0,5 g/an', 'dose cumulée de corticoïdes à ne pas dépasser'], ['21 jours', 'limite entre corticothérapie courte et prolongée'], ['10 mg/j', 'équivalent prednisone : vaccins vivants contre-indiqués au-delà'], ['30 kcal/kg', 'apport calorique conseillé sous corticoïdes prolongés'], ['66 %', 'prise de poids / lipodystrophie dès 3 mois'], ['24 SA', 'AINS contre-indiqués à partir de ce terme'], ['4 à 6 sem', 'délai d\'action du méthotrexate et de l\'azathioprine']],
      pieges: [
        'Méthotrexate tous les jours au lieu d\'une fois par semaine : erreur grave.',
        'Régime sans sel strict sous corticoïdes : inutile ; c\'est l\'apport calorique et les sucres qu\'il faut limiter.',
        'Arrêter brutalement une corticothérapie prolongée : risque d\'insuffisance surrénalienne.',
        'Calcium, vitamine D et potassium ne sont pas systématiques sous corticoïdes.',
        'Les corticoïdes ne sont pas des DMARDs.',
        'IPP sous corticoïdes seuls : seulement si antécédent d\'ulcère ou antiagrégant associé.'
      ],
      cas: [{ t: 'Patient sous prednisone 20 mg/j depuis 3 mois pour une maladie de Horton, fièvre à 38,8 °C.', r: ['Consultation médicale urgente : les corticoïdes masquent et favorisent les infections.', 'Ne pas arrêter les corticoïdes (risque d\'insuffisance surrénalienne).', 'Surveiller glycémie et tension, rechercher un foyer infectieux.'] }],
      retenir: ['Corticoïdes : dose et durée minimales, le matin, bilan préalable, jamais d\'arrêt brutal si prolongés.', 'Effets indésirables même en cures courtes ; dose cumulée ≤ 0,5 g/an.', 'AINS : bloquent les prostaglandines ; attention rein, estomac, saignement, grossesse.', 'Méthotrexate hebdomadaire + acide folique ; hydroxychloroquine = surveillance ophtalmo.', 'Immunosuppresseurs : pas de vaccin vivant, vacciner avant.'],
      doutes: ['Le tableau des classes d\'AINS est mal extrait : la place du diclofénac (anti-COX-2 préférentiel ou sélectif) n\'est pas claire ; aucune question n\'est posée sur ce classement.']
    },
    questions: [
      { t: 'qcm', q: 'Quelle molécule est un minéralocorticoïde ?', c: ['Prednisone', 'Dexaméthasone', 'Fludrocortisone', 'Méthylprednisolone'], r: 2, e: 'Avec l\'aldostérone.' },
      { t: 'qcm', q: 'À quel moment de la journée prend-on les corticoïdes ?', c: ['En 1 prise le matin', 'Le soir au coucher', 'En 4 prises', 'La nuit'], r: 0, e: '' },
      { t: 'multi', q: 'Que comprend le bilan avant une corticothérapie ?', c: ['Tension artérielle et poids', 'Kaliémie et natrémie', 'Glycémie à jeun et bilan lipidique', 'Scotch-test'], r: [0, 1, 2], e: 'HbA1c si diabétique.' },
      { t: 'vf', q: 'Une cure courte de corticoïdes (5 jours, moins de 20 mg/j) est sans aucun risque.', r: false, e: 'Elle augmente déjà le risque de sepsis, de thrombose et de fractures.' },
      { t: 'qcm', q: 'Quelle dose cumulée annuelle de corticoïdes ne faut-il pas dépasser ?', c: ['0,5 g', '5 g', '50 mg', '10 g'], r: 0, e: 'Soit environ 2 cures.' },
      { t: 'qcm', q: 'Pourquoi ne faut-il jamais arrêter brutalement une corticothérapie prolongée ?', c: ['Risque d\'insuffisance surrénalienne (corticotrope)', 'Risque d\'hyperkaliémie', 'Risque d\'allergie', 'Risque de goutte'], r: 0, e: 'Les surrénales sont mises au repos et s\'atrophient.' },
      { t: 'qcm', q: 'Quel effet indésirable des corticoïdes est le plus mal vécu et nuit à l\'observance ?', c: ['La prise de poids et la lipodystrophie', 'L\'hypokaliémie', 'La myopathie', 'L\'insomnie'], r: 0, e: '66 % dès 3 mois.' },
      { t: 'qcm', q: 'Sous corticothérapie prolongée, quel conseil alimentaire est le plus utile ?', c: ['Alimentation hypocalorique et pauvre en sucres', 'Régime strictement sans sel', 'Régime riche en sucres rapides', 'Régime hyperprotidique systématique'], r: 0, e: 'Le régime sans sel strict est inutile.' },
      { t: 'vf', q: 'Une supplémentation en calcium, vitamine D et potassium est systématique sous corticoïdes.', r: false, e: 'Elle n\'est pas systématique.' },
      { t: 'qcm', q: 'À partir de quelle dose (équivalent prednisone) les vaccins vivants sont-ils contre-indiqués ?', c: ['≥ 10 mg/j', '≥ 1 mg/j', '≥ 100 mg/j', 'Jamais'], r: 0, e: '' },
      { t: 'multi', q: 'Sous corticothérapie prolongée, quand le patient doit-il consulter en urgence ?', c: ['Fièvre', 'Signe d\'infection', 'Douleurs abdominales', 'Prise de poids progressive'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Comment agissent les AINS ?', c: ['Ils inhibent les cyclo-oxygénases et la synthèse des prostaglandines', 'Ils bloquent le récepteur de l\'aldostérone', 'Ils détruisent les lymphocytes B', 'Ils inhibent la paroi bactérienne'], r: 0, e: '' },
      { t: 'multi', q: 'Quelles sont des contre-indications des AINS ?', c: ['Ulcère gastro-duodénal actif', 'Insuffisance rénale', 'Grossesse ≥ 24 SA', 'Hypertension artérielle contrôlée'], r: [0, 1, 2], e: 'Aussi infection active, maladie hémorragique, IC ou IH sévère.' },
      { t: 'qcm', q: 'Un patient de 72 ans sous aspirine antiagrégante doit prendre un AINS. Que faut-il associer ?', c: ['Un IPP', 'Du potassium', 'Un diurétique', 'Rien'], r: 0, e: 'Il a 2 critères (> 65 ans, antiagrégant).' },
      { t: 'multi', q: 'Quels facteurs augmentent le risque d\'insuffisance rénale aiguë sous AINS ?', c: ['Sujet âgé', 'Traitement par IEC ou ARA II', 'Néphropathie', 'Traitement par paracétamol'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Quelle est la posologie habituelle du méthotrexate dans les MAI ?', c: ['1 fois par semaine, avec de l\'acide folique', '1 fois par jour', '3 fois par jour', '1 fois par an'], r: 0, e: '' },
      { t: 'qcm', q: 'Quelle surveillance impose l\'hydroxychloroquine ?', c: ['Ophtalmologique (maculopathie)', 'Auditive', 'Dentaire', 'Aucune'], r: 0, e: 'Bilan initial, à 5 ans, puis tous les ans.' },
      { t: 'qcm', q: 'Lequel est un immunomodulateur et non un immunosuppresseur ?', c: ['Anti-TNFα', 'Azathioprine', 'Cyclophosphamide', 'Mycophénolate'], r: 0, e: 'Action ciblée, hors de la cellule.' },
      { t: 'vf', q: 'Les corticoïdes font partie des DMARDs.', r: false, e: 'Les glucocorticoïdes ne sont pas des DMARDs.' },
      { t: 'qcm', q: 'Avant chaque perfusion d\'anti-CD20 (rituximab), que donne-t-on ?', c: ['Méthylprednisolone + antihistaminique', 'Un antibiotique', 'De l\'insuline', 'Du potassium'], r: 0, e: 'Pour prévenir la réaction immuno-allergique.' },
      { t: 'vf', q: 'Sous immunosuppresseurs, les vaccins vivants sont contre-indiqués.', r: true, e: 'D\'où l\'intérêt de vacciner avant.' },
      { t: 'multi', q: 'Quels traitements restent possibles pendant la grossesse ?', c: ['Azathioprine', 'Hydroxychloroquine', 'Corticoïdes', 'Méthotrexate'], r: [0, 1, 2], e: 'Les autres immunosuppresseurs sont contre-indiqués.' }
    ],
    ouvertes: [
      { q: 'Quelles informations donnes-tu à un patient qui débute une corticothérapie prévue pour 6 mois ?', attendu: 'Prendre le traitement en 1 prise le matin, ne jamais l\'arrêter brutalement (risque d\'insuffisance surrénalienne), en cas de stress ou maladie la dose peut devoir être augmentée. Alimentation hypocalorique et pauvre en sucres, pas besoin de régime sans sel strict ; activité physique. Effets possibles : prise de poids, diabète, HTA, ostéoporose, fragilité musculaire, infections, troubles de l\'humeur. Surveillance : glycémies, HbA1c, tension, poids, kaliémie, lipides. Vaccinations à jour, pas de vaccin vivant si ≥ 10 mg/j. Consulter en urgence en cas de fièvre, d\'infection ou de douleurs abdominales.', cles: ['matin', 'pas d\'arrêt brutal', 'insuffisance surrénalienne', 'hypocalorique', 'sucres', 'activité physique', 'diabète', 'ostéoporose', 'infection', 'vaccin vivant', 'fièvre'] },
      { q: 'Cite les principales contre-indications des AINS et les situations où l\'on associe un IPP.', attendu: 'Contre-indications : allergie, infection active, ulcère gastro-duodénal actif ou antécédent d\'ulcère ou d\'hémorragie digestive, maladie hémorragique, syndrome de Fernand-Widal, insuffisance rénale aiguë ou chronique, grossesse à partir de 24 SA, insuffisance hépatique ou cardiaque sévère. On prescrit la dose minimale efficace sur la durée la plus courte. IPP si au moins un critère : plus de 65 ans, antécédent d\'ulcère compliqué, antiagrégant, corticoïde ou anticoagulant associé.', cles: ['infection', 'ulcère', 'hémorragie', 'insuffisance rénale', '24 SA', 'insuffisance cardiaque', 'IPP', '65 ans', 'antiagrégant', 'anticoagulant', 'corticoïde'] }
    ]
  });

  /* ===================== 11 — Thérapeutique (2/4) : antibiotiques ===================== */
  IFSI.ifsi({ id: 'e-b1c2-antibiotiques', chapitre: CH, nom: 'Les antibiotiques', icone: '🧫', couleur: '#d1495b', lieu: 'Pharmacie',
    sources: ['Pharmacologie des anti-infectieux : antibiotiques, capsule 1/3 (C. Lafay-Chebassier)'],
    fiche: [
      'Antibiotique : substance naturelle ou synthétique qui limite la multiplication des bactéries, voire les détruit.',
      'Résistance naturelle (intrinsèque) ou acquise : enzyme qui détruit l\'antibiotique, cible modifiée, paroi imperméable, pompe d\'efflux.',
      '4 cibles : paroi (bêta-lactamines, glycopeptides), acides nucléiques (quinolones, sulfamides, rifampicine), membrane (polymyxines), protéines (macrolides, aminosides, cyclines).',
      'Bactéricide : tue les bactéries (CMB). Bactériostatique : bloque leur croissance (CMI, donnée par l\'antibiogramme).',
      'Concentration-dépendants (aminosides, fluoroquinolones) : fortes doses, peu de prises. Temps-dépendants (bêta-lactamines, glycopeptides) : concentrations maintenues longtemps.',
      'Bêta-lactamines (pénicillines, céphalosporines, carbapénèmes) : allergie = effet indésirable le plus fréquent ; allergie croisée pénicillines-céphalosporines 10 à 20 %.',
      'Amoxicilline + acide clavulanique : l\'inhibiteur de bêta-lactamase élargit le spectre ; diarrhées et mycoses plus fréquentes.',
      'Vancomycine : Gram + dont SARM, perfusion lente ou continue, surveillance rénale et taux résiduel ; « red man syndrome ».',
      'Aminosides (gentamicine, amikacine) : toujours en association ; toxiques pour le rein (réversible) et l\'oreille (irréversible) ; dosage du pic et du taux résiduel.',
      'Cyclines : photosensibilisation, coloration des dents → contre-indiquées chez la femme enceinte et l\'enfant < 8 ans.',
      'Fluoroquinolones : tendinopathie, rupture du tendon d\'Achille, photosensibilisation ; contre-indiquées avant 15 ans.',
      'Antituberculeux (isoniazide, rifampicine, pyrazinamide, éthambutol) : 1 prise le matin à jeun ; hépatotoxiques ; rifampicine colore les urines en orange.',
      'Évaluer l\'efficacité à 48-72 h ; surveiller les allergies ; poursuivre le traitement même si le patient va mieux.'
    ],
    fiche_complete: {
      essentiel: [
        'Évaluer l\'efficacité d\'une antibiothérapie <b>à 48-72 h</b> (température, état général, symptômes).',
        '<b>Aminosides</b> : néphrotoxiques (réversible) et <b>ototoxiques (irréversible)</b>, index thérapeutique étroit, dosages pic et résiduel.',
        'Allergie grave à une bêta-lactamine = risque élevé avec les autres (croisée pénicilline-céphalosporine <b>10 à 20 %</b>).',
        'Cyclines : CI <b>grossesse et enfant < 8 ans</b> ; fluoroquinolones : CI <b>enfant < 15 ans</b> ; éviter le soleil pour les deux.'
      ],
      sections: [
        { h: 'Résistance et bon usage', l: ['Pour agir, l\'antibiotique doit atteindre sa cible.', 'Résistance naturelle (intrinsèque) ou acquise : production d\'une enzyme qui détruit l\'antibiotique, modification de la cible, imperméabilisation de la paroi, pompe d\'efflux.', 'Bon usage, pour des raisons économiques et écologiques : est-ce une infection ? bactérienne ? quelle bactérie probable ? ses résistances ? y a-t-il urgence ? quels risques à traiter ou non ?', 'Ne jamais oublier les traitements non antibiotiques.'] },
        { h: 'Mécanismes d\'action', tab: { h: ['Cible', 'Familles'], r: [
          ['Synthèse de la paroi', 'Bêta-lactamines (pénicillines, céphalosporines, carbapénèmes, monobactames), glycopeptides (vancomycine)'],
          ['Synthèse des acides nucléiques', 'Quinolones (ADN gyrase), sulfamides et triméthoprime (folates), rifampicine (ARN polymérase)'],
          ['Membrane cytoplasmique', 'Polymyxines (colistine)'],
          ['Synthèse des protéines, sous-unité 50S', 'Macrolides, clindamycine, streptogramines, linézolide'],
          ['Synthèse des protéines, sous-unité 30S', 'Aminosides, cyclines']] } },
        { h: 'Pharmacologie', def: [['Bactéricide', 'Entraîne la mort des bactéries ; CMB = plus faible concentration laissant moins de 0,1 à 0,01 % de survivantes en 24 h'], ['Bactériostatique', 'Freine la croissance : le nombre de bactéries reste égal ; CMI = plus faible concentration empêchant l\'augmentation en 24 h'], ['Antibiogramme', 'Mesure la sensibilité de la bactérie (CMI) ; prélèvement fait de préférence avant le début du traitement'], ['Spectre', 'Ensemble des germes sur lesquels l\'antibiotique est actif'], ['Concentration-dépendant', 'Bactéricidie qui augmente avec la concentration : aminosides, fluoroquinolones → fortes doses'], ['Temps-dépendant', 'Bactéricidie liée au temps passé au-dessus de la CMB : bêta-lactamines, glycopeptides'], ['Effet post-antibiotique', 'Inhibition qui persiste après la disparition de l\'antibiotique (aminosides sur Gram −) → moins de prises']],
          note: 'Bêta-lactamines et aminosides sont synergiques sur certaines bactéries.' },
        { h: 'Bêta-lactamines', l: ['Bactéricides, temps-dépendants ; nombreuses indications.', 'Pénicilline G (IV/IM, Extencilline) : érysipèle, syphilis, prévention du RAA. Pénicilline V orale : prophylaxie.', 'Pénicillines A : amoxicilline (± acide clavulanique) : infections ORL, broncho-pulmonaires, urinaires, Lyme, endocardite.', 'Pénicillines M (oxacilline, cloxacilline) : staphylocoque méti-S.', 'Pipéracilline-tazobactam, ticarcilline, carbapénèmes (imipénème, méropénème, ertapénème), aztréonam, C3G injectables (ceftriaxone, céfotaxime, ceftazidime), céfépime : hôpital, infections sévères.', 'C1G, C2G, C3G orales (céfixime, cefpodoxime) : infections ORL et urinaires.', 'Résistance : bêta-lactamases (pénicillinase, céphalosporinase, carbapénémase) → associer un inhibiteur (acide clavulanique, tazobactam, sulbactam, avibactam).'] },
        { h: 'Effets indésirables des bêta-lactamines', l: ['Allergie : le plus fréquent ; éruption cutanée le plus souvent, mais anaphylaxie possible, parfois mortelle (moins avec les céphalosporines).', 'Allergie grave à une bêta-lactamine = risque élevé avec les autres ; croisée pénicillines-céphalosporines 10 à 20 %, aztréonam < 1 %.', 'Troubles digestifs, surtout avec les larges spectres ; candidose (surtout amoxicilline-acide clavulanique) ; colite pseudomembraneuse à Clostridium difficile.', 'Injections IM douloureuses ; neurotoxicité si concentrations élevées (et troubles neuropsychiques en cas de surdosage en carbapénèmes).'] },
        { h: 'Autres familles', tab: { h: ['Famille', 'Exemples', 'À retenir'], r: [
          ['Glycopeptides', 'Vancomycine, teicoplanine', 'Gram + dont SARM ; bactéricide, temps-dépendant ; perfusion lente ou continue ; fonction rénale et taux résiduel ; red man syndrome, néphrotoxicité'],
          ['Macrolides et apparentés', 'Érythromycine, spiramycine, clarithromycine, azithromycine, clindamycine, pristinamycine', 'Bactériostatiques ; alternative en cas d\'allergie aux pénicillines ; germes intracellulaires (chlamydia, légionelle, mycoplasme) ; interactions (CYP3A4) ; bien tolérés'],
          ['Oxazolidinones', 'Linézolide', 'Gram + résistants ; toxicité hématologique → NFS ; syndrome sérotoninergique'],
          ['Aminosides', 'Gentamicine, amikacine, tobramycine', 'Bactéricides, concentration-dépendants, effet post-antibiotique ; infections sévères, toujours en association ; pas de résorption digestive ; reins (réversible), oreille interne (irréversible)'],
          ['Cyclines', 'Doxycycline, minocycline', 'Bactériostatiques, large spectre ; génito-urinaire, respiratoire, acné, prévention du paludisme ; dents, photosensibilisation ; CI grossesse et < 8 ans'],
          ['Fluoroquinolones', 'Ciprofloxacine, ofloxacine, lévofloxacine', 'Bactéricides, concentration-dépendants ; urinaire, os, poumon ; tendinopathie, photosensibilisation, convulsions, cœur ; CI < 15 ans'],
          ['Sulfamides', 'Cotrimoxazole (Bactrim)', 'Pneumocystose (traitement et prévention chez l\'immunodéprimé), infections urinaires, toxoplasmose ; allergie, toxicité sanguine → NFS'],
          ['Polymyxines', 'Colistine', 'Bacilles Gram − résistants ; néphro- et neurotoxiques']] } },
        { h: 'Antituberculeux', l: ['Tuberculose : bacille de Koch ; > 8 millions de cas par an dans le monde, létalité ~25 % sans traitement ; en France 6 000 cas et 700 décès évitables par an ; déclaration obligatoire ; prévention par la vaccination.', 'Tuberculose maladie : traitement systématique, quadrithérapie puis bithérapie, après prélèvements répétés (examen direct, culture, antibiogramme).', '1 prise par jour, le matin à jeun.', 'Isoniazide : neuropathie → vitamine B6. Rifampicine : liquides colorés en orange, inducteur enzymatique (interactions). Éthambutol : troubles oculaires → bilan ophtalmo avant et pendant. Pyrazinamide : arthralgies.', 'Tous : hépatotoxicité (surtout l\'association isoniazide + pyrazinamide) → bilan hépatique régulier.'] },
        { h: 'Conduire une antibiothérapie', l: ['Curative : probabiliste (bactérie non isolée) ou documentée (choix guidé par l\'antibiogramme, permet de réduire le spectre).', 'Prophylactique : chez un patient non infecté mais exposé (chirurgie, médecine).', 'Voie : IV pour os, méninges, cœur ; locale pour peau, œil, vagin ; parentérale obligatoire pour les aminosides.', 'Respecter les solutés de reconstitution (incompatibilités), la durée et le rythme d\'administration.', 'Durée habituelle 7 à 14 jours ; prise unique possible (cystite) ; prolongée pour endocardite et infection ostéo-articulaire.', 'Associations : élargir le spectre, accélérer la bactéricidie, éviter les mutants résistants ; à réserver aux infections graves, sur une période limitée.'] },
        { h: 'Surveillance et éducation', l: ['Efficacité à 48-72 h : température, état général, symptômes.', 'Effets indésirables : allergie (éruption, œdème, choc anaphylactique, œdème de Quincke), troubles digestifs, effets propres à chaque famille.', 'Biologie : prélèvements, antibiogramme, CRP, NFS, ± dosages, bilan hépatique ou rénal.', 'Éducation : rechercher une allergie connue, poursuivre le traitement même si on va mieux, respecter horaires et mode de prise, consulter si inefficace ou effet indésirable.'] }
      ],
      chiffres: [['48-72 h', 'réévaluation de l\'antibiothérapie'], ['10 à 20 %', 'allergie croisée pénicillines-céphalosporines'], ['< 1 %', 'allergie croisée avec l\'aztréonam'], ['7 à 14 j', 'durée habituelle d\'une antibiothérapie'], ['< 8 ans', 'âge de contre-indication des cyclines'], ['< 15 ans', 'âge de contre-indication des fluoroquinolones'], ['3 mg/kg/j', 'dose de gentamicine prescrite dans l\'exemple du cours']],
      pieges: [
        'Aminosides : la toxicité rénale est réversible, celle de l\'oreille ne l\'est pas.',
        'Les aminosides ne passent pas la barrière digestive : jamais per os pour une infection générale.',
        'Arrêter l\'antibiotique dès que la fièvre tombe : non, on va au bout du traitement.',
        'Macrolides : bactériostatiques ; bêta-lactamines : bactéricides.',
        'Rifampicine et urines orange : effet attendu, prévenir le patient.',
        'Médicament hors dotation : suivre la procédure et appeler le pharmacien, ne pas se servir dans un autre service.'
      ],
      cas: [{ t: 'Erreur du cours : gentamicine prescrite oralement à 2 g (23 mg/kg) au lieu de 3 mg/kg/j ; l\'IDE prend 25 ampoules de 80 mg dans un autre service sans appeler le pharmacien.', r: ['Surdosage d\'environ 7,8 fois la dose d\'un médicament néphro- et ototoxique → insuffisance rénale aiguë, dialyse.', 'Causes : prescription orale erronée, non-respect de la procédure hors dotation.', 'Mesures : arrêt, dosage du taux résiduel, déclaration de pharmacovigilance, sécurisation du circuit, rappel de la procédure.'] }],
      retenir: ['4 cibles : paroi, acides nucléiques, membrane, protéines.', 'Bêta-lactamines : allergie fréquente, croisée 10-20 %.', 'Aminosides : rein + oreille, dosages, toujours en association.', 'Cyclines et fluoroquinolones : soleil, enfants.', 'Réévaluer à 48-72 h et éduquer le patient.'],
      doutes: ['La daptomycine est rangée par le cours avec les glycopeptides (c\'est en réalité un lipopeptide) : aucune question posée sur ce point.', 'Le cours donne pour Monsieur PH un surdosage de 7,8 fois la dose ; le calcul 23 ÷ 3 donne 7,7 (écart d\'arrondi).']
    },
    questions: [
      { t: 'multi', q: 'Quels sont des mécanismes de résistance acquise aux antibiotiques ?', c: ['Enzyme qui détruit l\'antibiotique', 'Modification de la cible', 'Pompe d\'efflux', 'Augmentation de la perméabilité de la paroi'], r: [0, 1, 2], e: 'C\'est l\'imperméabilisation de la paroi.' },
      { t: 'qcm', q: 'Sur quelle cible agissent les bêta-lactamines ?', c: ['La synthèse des protéines', 'La synthèse de la paroi', 'L\'ADN gyrase', 'La membrane cytoplasmique'], r: 1, e: '' },
      { t: 'qcm', q: 'Quelle famille agit sur l\'ADN gyrase ?', c: ['Les macrolides', 'Les aminosides', 'Les quinolones', 'Les cyclines'], r: 2, e: '' },
      { t: 'qcm', q: 'Que mesure l\'antibiogramme ?', c: ['La sensibilité de la bactérie (CMI)', 'La quantité de globules blancs', 'La fonction rénale', 'Le taux d\'anticorps'], r: 0, e: 'Prélèvement de préférence avant le début du traitement.' },
      { t: 'qcm', q: 'Lesquels sont des antibiotiques concentration-dépendants ?', c: ['Bêta-lactamines', 'Glycopeptides', 'Aminosides et fluoroquinolones', 'Macrolides'], r: 2, e: 'On les donne à fortes doses, en peu de prises.' },
      { t: 'qcm', q: 'Quel est l\'effet indésirable le plus fréquent des pénicillines et céphalosporines ?', c: ['L\'allergie', 'La surdité', 'La coloration des dents', 'La rupture tendineuse'], r: 0, e: 'Le plus souvent une éruption cutanée.' },
      { t: 'qcm', q: 'Quel est le risque d\'allergie croisée entre pénicillines et céphalosporines ?', c: ['< 1 %', '10 à 20 %', '50 %', '100 %'], r: 1, e: 'Avec l\'aztréonam : < 1 %.' },
      { t: 'qcm', q: 'À quoi sert l\'acide clavulanique associé à l\'amoxicilline ?', c: ['Inhiber les bêta-lactamases et élargir le spectre', 'Diminuer les allergies', 'Protéger le rein', 'Accélérer l\'absorption'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel antibiotique est actif sur le SARM et impose une surveillance rénale et du taux résiduel ?', c: ['Vancomycine', 'Amoxicilline', 'Doxycycline', 'Pénicilline V'], r: 0, e: 'Perfusion lente ou continue.' },
      { t: 'multi', q: 'Quelles toxicités des aminosides faut-il surveiller ?', c: ['Rénale (réversible)', 'Cochléo-vestibulaire (irréversible)', 'Coloration des dents', 'Urines orange'], r: [0, 1], e: '' },
      { t: 'vf', q: 'Les aminosides peuvent être donnés par voie orale pour traiter une infection générale.', r: false, e: 'Ils ne sont pas résorbés par le tube digestif : voie parentérale.' },
      { t: 'qcm', q: 'Pour quelle famille dose-t-on le pic (efficacité) et le taux résiduel (toxicité) ?', c: ['Aminosides', 'Macrolides', 'Pénicillines A', 'Cyclines'], r: 0, e: 'Index thérapeutique étroit.' },
      { t: 'num', q: 'Dans l\'erreur du cours, 2 g de gentamicine sont préparés avec des ampoules de 80 mg. Combien d\'ampoules ?', r: 25, u: 'ampoules', e: '2 000 mg ÷ 80 mg = 25 ampoules.' },
      { t: 'num', q: 'Un patient de 80 kg doit recevoir de la gentamicine à 3 mg/kg/j. Quelle dose par jour ?', r: 240, u: 'mg', e: '3 × 80 = 240 mg/j.' },
      { t: 'multi', q: 'Chez qui les cyclines sont-elles contre-indiquées ?', c: ['La femme enceinte', 'L\'enfant de moins de 8 ans', 'L\'adulte avec de l\'acné', 'Le voyageur sous prophylaxie antipaludique'], r: [0, 1], e: 'Coloration des dents, hypoplasie de l\'émail.' },
      { t: 'qcm', q: 'Quel effet indésirable est typique des fluoroquinolones ?', c: ['Rupture du tendon d\'Achille', 'Coloration orange des urines', 'Red man syndrome', 'Coloration des dents'], r: 0, e: 'Aussi photosensibilisation et convulsions ; CI avant 15 ans.' },
      { t: 'qcm', q: 'Quelle famille est une alternative en cas d\'allergie aux pénicillines et agit sur les germes intracellulaires ?', c: ['Les macrolides', 'Les aminosides', 'Les polymyxines', 'Les carbapénèmes'], r: 0, e: 'Chlamydia, légionelle, mycoplasme.' },
      { t: 'qcm', q: 'Pour quelle indication le cotrimoxazole (Bactrim) est-il utilisé chez l\'immunodéprimé ?', c: ['Pneumocystose (traitement et prévention)', 'Paludisme grave', 'Candidémie', 'Tuberculose'], r: 0, e: 'Surveiller la NFS.' },
      { t: 'qcm', q: 'Comment prend-on les antituberculeux ?', c: ['1 prise par jour, le matin à jeun', '3 prises pendant les repas', 'Le soir au coucher', '1 fois par semaine'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel antituberculeux colore les urines en orange ?', c: ['Rifampicine', 'Isoniazide', 'Éthambutol', 'Pyrazinamide'], r: 0, e: 'C\'est aussi un inducteur enzymatique.' },
      { t: 'qcm', q: 'Quel antituberculeux impose un bilan ophtalmologique ?', c: ['Éthambutol', 'Rifampicine', 'Isoniazide', 'Pyrazinamide'], r: 0, e: 'Avant et pendant le traitement.' },
      { t: 'qcm', q: 'Que donne-t-on pour prévenir la neuropathie liée à l\'isoniazide ?', c: ['Vitamine B6', 'Vitamine C', 'Fer', 'Potassium'], r: 0, e: '' },
      { t: 'qcm', q: 'Quand faut-il évaluer l\'efficacité d\'une antibiothérapie ?', c: ['Après 48 à 72 heures', 'Après 1 heure', 'À la fin du traitement seulement', 'Après 3 semaines'], r: 0, e: 'Température, état général, symptômes.' },
      { t: 'vf', q: 'Le patient peut arrêter son antibiotique dès qu\'il se sent mieux.', r: false, e: 'Il doit poursuivre le traitement jusqu\'au bout.' }
    ],
    ouvertes: [
      { q: 'Quelle surveillance infirmière mets-tu en place lors d\'une antibiothérapie IV ?', attendu: 'Rechercher une allergie connue avant la première dose. Respecter reconstitution, solutés compatibles, durée et rythme de perfusion. Surveiller l\'efficacité à 48-72 h (température, état général, disparition des symptômes). Dépister les effets indésirables : réaction allergique (éruption, œdème, choc anaphylactique, œdème de Quincke), troubles digestifs, effets propres (rein et audition pour aminosides et vancomycine, NFS pour linézolide et cotrimoxazole). Surveillance biologique : prélèvements, antibiogramme, CRP, NFS, dosages (pic, résiduel), bilan rénal ou hépatique. Éduquer le patient : aller au bout du traitement, consulter si effet indésirable.', cles: ['allergie', '48-72 h', 'température', 'reconstitution', 'choc anaphylactique', 'fonction rénale', 'dosage', 'CRP', 'NFS', 'poursuivre le traitement'] },
      { q: 'Analyse l\'erreur médicamenteuse du cours (gentamicine chez Monsieur PH) : erreurs, risques et mesures.', attendu: 'Erreurs : prescription orale de 2 g (23 mg/kg) au lieu de 3 mg/kg/j, soit environ 7,8 fois la dose ; l\'IDE se sert dans la dotation d\'un autre service sans appeler le pharmacien d\'astreinte, en violation de la procédure. Risques : la gentamicine (aminoside) a un index thérapeutique étroit et est néphrotoxique et ototoxique ; ici insuffisance rénale aiguë avec anurie puis dialyse. Mesures : arrêt, dosage du taux résiduel, déclaration de pharmacovigilance, retrait du produit du service, sécurisation du circuit et rappel de la procédure hors dotation.', cles: ['prescription orale', 'surdosage', '7,8 fois', 'procédure hors dotation', 'pharmacien', 'néphrotoxique', 'ototoxique', 'insuffisance rénale', 'pharmacovigilance', 'taux résiduel'] }
    ]
  });

  /* ===================== 11 — Thérapeutique (3/4) : antiviraux ===================== */
  IFSI.ifsi({ id: 'e-b1c2-antiviraux', chapitre: CH, nom: 'Les antiviraux', icone: '🦠', couleur: '#d1495b', lieu: 'Pharmacie',
    sources: ['Pharmacologie des anti-infectieux : antiviraux, capsule 2/3 (C. Lafay-Chebassier)'],
    fiche: [
      'Les virus vivent strictement dans les cellules et ne se répliquent pas seuls : les antiviraux visent les étapes de leur cycle et sont surtout virustatiques (sauf contre l\'hépatite C).',
      'Deux obstacles : toxicité pour les cellules de l\'hôte et grande variabilité génétique des virus.',
      'Herpès et zona (HSV, VZV) : aciclovir, valaciclovir ; inhibent l\'ADN polymérase ; toxicité rénale, digestive, neurologique, surtout si insuffisance rénale.',
      'Encéphalite herpétique et zona grave : aciclovir IV.',
      'CMV (immunodéprimés) : ganciclovir et valganciclovir (toxicité sanguine : neutropénie, anémie) ; foscarnet et cidofovir (toxicité rénale, hydratation IV).',
      'Grippe : prévention par la vaccination annuelle avant l\'épidémie ; traitement symptomatique (repos, hydratation, antipyrétique) ; pas d\'antibiotique préventif ; oseltamivir (Tamiflu) = antineuraminidase.',
      'VIH : cycle = fixation (CD4, CCR5/CXCR4), fusion, transcription inverse, intégration (intégrase), assemblage (protéase), libération.',
      'Antirétroviraux : inhibiteurs de la transcriptase inverse (INTI, INNTI), de la protéase (IP), de l\'intégrase (INI), de fusion, anti-CCR5.',
      'Traitement initial : trithérapie, le plus souvent 2 INTI + 1 inhibiteur d\'intégrase ; recommandé pour tout patient VIH+, même avec CD4 > 500/mm³.',
      'Abacavir : génotypage HLA B*57:01 obligatoire (hypersensibilité). Ténofovir : surveiller le rein.',
      'Ritonavir et IP inhibent le CYP3A4 : nombreuses interactions (ex. surdosage en docétaxel).',
      'Au long cours : lipodystrophie, troubles des lipides et du glucose, risque cardiovasculaire ; observance et éducation essentielles.',
      'Hépatite B : vaccination ; interféron (syndrome grippal, dépression, cytopénies) ou analogues (ténofovir, entécavir).',
      'Hépatite C : antiviraux directs (sofosbuvir…) qui guérissent ; ARN indétectable 12 semaines après la fin = guérison. Sofosbuvir + amiodarone = bradycardie.'
    ],
    fiche_complete: {
      essentiel: [
        'Antiviraux : <b>virustatiques</b> (sauf VHC), ciblent une étape du cycle viral.',
        'Aciclovir : <b>toxicité rénale</b>, surtout chez l\'insuffisant rénal ; IV pour l\'encéphalite herpétique.',
        'VIH : trithérapie dès le diagnostic, le plus souvent <b>2 INTI + 1 INI</b> ; <b>observance</b> au long cours.',
        '<b>Ritonavir / IP</b> = inhibiteurs du CYP3A4 → <b>interactions médicamenteuses</b> dangereuses.'
      ],
      sections: [
        { h: 'Difficultés et cibles', l: ['Parasitisme intracellulaire strict, incapacité à se répliquer seul, grande diversité (virus à ADN, à ARN).', 'Infections aiguës (grippe), latentes avec réactivations (herpès), chroniques (VIH, VHB, VHC).', 'Cibles : fixation, fusion, synthèse des acides nucléiques, intégration, maturation, libération des virions.', 'Obstacles : toxicité pour les cellules (cytotoxicité) et variabilité génétique (résistances).'] },
        { h: 'Herpès simplex et varicelle-zona', tab: { h: ['Molécule', 'Indications', 'Toxicité'], r: [
          ['Aciclovir (oral, IV, crème, pommade ophtalmique)', 'HSV : herpès génital, labial, kératite ; encéphalite (IV). VZV : prévention des douleurs et complications du zona ophtalmique, zona de l\'immunodéprimé, infections sévères (IV)', 'Digestive, rénale, neurologique, surtout si insuffisance rénale'],
          ['Valaciclovir, famciclovir (oral)', 'Mêmes indications par voie orale', 'Idem']] },
          note: 'But : réduire la fréquence et l\'intensité des signes (encéphalite, rétinite, douleur du zona, lésions cutanéomuqueuses).' },
        { h: 'Cytomégalovirus (CMV)', l: ['Réactivation chez l\'immunodéprimé : rétinite du SIDA, greffes d\'organe ou de moelle.', 'Ganciclovir (IV) et valganciclovir (oral) : toxicité hématologique (neutropénie, anémie).', 'Foscarnet (IV, avec hydratation) et cidofovir : toxicité rénale.', 'Letermovir : prévention de la réactivation après greffe de moelle.'] },
        { h: 'Grippe', l: ['Prévention : vaccination annuelle, avant l\'arrivée de l\'épidémie (injectable, ou pulvérisation nasale).', 'Traitement symptomatique : repos, hydratation abondante, antipyrétiques ; pas d\'antibiothérapie préventive.', 'Traitement spécifique : antineuraminidases, qui empêchent la sortie du virus de la cellule : oseltamivir (oral), zanamivir (injectable).'] },
        { h: 'VIH : cycle et familles', tab: { h: ['Étape du cycle', 'Antirétroviraux'], r: [
          ['Fixation (CD4 + corécepteur CCR5 ou CXCR4)', 'Anti-CCR5 : maraviroc'],
          ['Fusion des membranes', 'Inhibiteur de fusion : enfuvirtide (SC)'],
          ['Transcription de l\'ARN en ADN (transcriptase inverse)', 'INTI : zidovudine, lamivudine, abacavir, ténofovir, emtricitabine ; INNTI : névirapine, efavirenz, rilpivirine'],
          ['Intégration de l\'ADN viral (intégrase)', 'INI : raltégravir, dolutégravir, bictégravir, elvitégravir'],
          ['Assemblage (protéase)', 'IP : atazanavir, darunavir, ritonavir (booster)']] } },
        { h: 'Effets indésirables des antirétroviraux', l: ['INTI : troubles digestifs ; lamivudine (foie), abacavir (hypersensibilité si HLA B*57:01 → génotypage obligatoire), ténofovir (atteinte du tubule rénal → surveiller le rein), emtricitabine (cytopénie).', 'INNTI : réactions cutanées ; efavirenz (troubles neurologiques, hépatite), rilpivirine (hypersensibilité, QT long).', 'IP : interactions (inhibiteurs du CYP3A4) ; atazanavir (bilirubine élevée, ictère), darunavir (digestif, allergie).', 'Au long cours : lipoatrophie (visage, membres), lipohypertrophie (tronc, cou, « bosse de bison »), hypertriglycéridémie (pancréatite), hypercholestérolémie, diabète, infarctus (4e cause de décès des patients VIH+).'] },
        { h: 'Conduite du traitement VIH', l: ['Objectifs : améliorer les symptômes, baisser la charge virale, préserver les CD4, réduire la transmission (sexuelle, sanguine, mère-enfant).', 'Initiation : 2 INTI + 1 INI (ex. ténofovir/emtricitabine + dolutégravir), ou 2 INTI + 1 INNTI, ou 2 INTI + 1 IP boosté par ritonavir ; choix selon charge virale et fonction rénale.', 'Systématique si symptômes ; recommandé chez tout VIH+ asymptomatique, même avec CD4 > 500/mm³.', 'Traitement continu, à vie, contraignant (horaires, alimentation), suivi biologique, résistances possibles.', 'Observance et éducation thérapeutique : traitement, effets indésirables, transmission, prévention des complications ; dosages possibles.'] },
        { h: 'Hépatites B et C', l: ['VHB : objectif = éviter cirrhose, cancer du foie et décès par une virosuppression prolongée. Vaccination. Interféron pégylé (1 injection SC par semaine) : syndrome pseudo-grippal, fatigue, dépression, cytopénies, hypothyroïdie. Analogues (entécavir, ténofovir…) : rein pour le ténofovir.', 'VHC : antiviraux directs depuis 2014, plus efficaces et mieux tolérés (sofosbuvir + inhibiteur NS5A, glécaprévir + pibrentasvir…), par voie orale.', 'Guérison = réponse virologique soutenue : ARN du VHC indétectable au moins 12 semaines après la fin du traitement.', 'Bonne tolérance (fatigue, céphalées, insomnie, nausées) ; sofosbuvir + amiodarone = bradycardie ; ribavirine = anémie.', 'Éducation : observance, ne pas partager rasoirs ni brosses à dents, réduction des risques chez les usagers de drogues, prise en charge de l\'alcool, du diabète, de l\'obésité.'] }
      ],
      chiffres: [['CD4 > 500/mm³', 'le traitement VIH reste recommandé même au-dessus'], ['12 semaines', 'ARN VHC indétectable après la fin = guérison'], ['1/semaine', 'injection SC d\'interféron pégylé (VHB)'], ['4e', 'rang de l\'infarctus dans les causes de décès des patients VIH+']],
      pieges: [
        'Grippe : pas d\'antibiotique préventif.',
        'Les antiviraux ne « tuent » pas le virus (virustatiques), sauf les antiviraux directs du VHC qui permettent la guérison.',
        'Vérifier les interactions avant d\'ajouter un traitement chez un patient sous ritonavir ou atazanavir.',
        'L\'abacavir ne se prescrit qu\'après génotypage HLA B*57:01.',
        'Aciclovir chez l\'insuffisant rénal : risque de toxicité accru.'
      ],
      cas: [{ t: 'Femme de 58 ans sous ritonavir + atazanavir pour un VIH ; 10 jours après une première cure de docétaxel : pancytopénie, agranulocytose fébrile, éruption.', r: ['Surdosage en docétaxel par interaction : le ritonavir et l\'atazanavir inhibent le CYP3A4 qui élimine le docétaxel.', 'Toujours vérifier les interactions des antirétroviraux avant toute nouvelle prescription.'] }],
      retenir: ['Antiviraux = blocage d\'une étape du cycle viral.', 'Herpès : aciclovir/valaciclovir, attention au rein.', 'Grippe : vaccin annuel, oseltamivir, pas d\'antibiotique.', 'VIH : trithérapie à vie, observance, interactions des IP.', 'VHC : on guérit (ARN indétectable à 12 semaines).'],
      doutes: ['Le cours liste parmi les schémas d\'initiation « 2 INTI + 1 INTI », probablement une coquille : non repris.']
    },
    questions: [
      { t: 'multi', q: 'Pourquoi est-il difficile de traiter les virus ?', c: ['Parasitisme intracellulaire strict', 'Grande variabilité génétique', 'Risque de toxicité pour les cellules de l\'hôte', 'Ils ont une paroi épaisse'], r: [0, 1, 2], e: '' },
      { t: 'vf', q: 'La plupart des antiviraux sont virustatiques.', r: true, e: 'Sauf les antiviraux directs du VHC.' },
      { t: 'qcm', q: 'Quel est le mécanisme de l\'aciclovir ?', c: ['Inhibition de l\'ADN polymérase virale', 'Inhibition de la neuraminidase', 'Inhibition de la protéase', 'Blocage de CCR5'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel traitement pour une encéphalite herpétique ?', c: ['Aciclovir IV', 'Oseltamivir', 'Amoxicilline', 'Fluconazole'], r: 0, e: '' },
      { t: 'qcm', q: 'Chez quel patient la toxicité de l\'aciclovir est-elle majorée ?', c: ['L\'insuffisant rénal', 'Le sportif', 'L\'enfant en bonne santé', 'Le patient sous vitamine D'], r: 0, e: 'Toxicité rénale, digestive et neurologique.' },
      { t: 'qcm', q: 'Quelle toxicité est surtout à surveiller sous ganciclovir ou valganciclovir ?', c: ['Hématologique (neutropénie, anémie)', 'Tendineuse', 'Dentaire', 'Auditive'], r: 0, e: 'Foscarnet et cidofovir : toxicité rénale.' },
      { t: 'multi', q: 'Que comprend la prise en charge d\'une grippe ?', c: ['Repos, hydratation, antipyrétique', 'Antineuraminidase (oseltamivir) si indiqué', 'Antibiotique préventif systématique', 'Vaccination annuelle en prévention'], r: [0, 1, 3], e: 'Pas d\'antibiothérapie préventive.' },
      { t: 'qcm', q: 'Comment agit l\'oseltamivir (Tamiflu) ?', c: ['Il empêche la sortie du virus de la cellule (antineuraminidase)', 'Il bloque l\'intégrase', 'Il détruit la paroi', 'Il bloque l\'ADN polymérase'], r: 0, e: '' },
      { t: 'qcm', q: 'Quelle enzyme du VIH transforme l\'ARN viral en ADN ?', c: ['La transcriptase inverse', 'L\'intégrase', 'La protéase', 'La neuraminidase'], r: 0, e: 'Ciblée par les INTI et INNTI.' },
      { t: 'qcm', q: 'Quel est le schéma le plus recommandé pour débuter un traitement du VIH ?', c: ['2 INTI + 1 inhibiteur d\'intégrase', '1 seul antirétroviral', '3 inhibiteurs de protéase', 'Aciclovir + oseltamivir'], r: 0, e: 'Ex. ténofovir/emtricitabine + dolutégravir.' },
      { t: 'vf', q: 'Un patient VIH+ asymptomatique avec plus de 500 CD4/mm³ n\'a pas besoin de traitement.', r: false, e: 'Le traitement est recommandé quel que soit le taux de CD4.' },
      { t: 'qcm', q: 'Quel examen est obligatoire avant de prescrire de l\'abacavir ?', c: ['Génotypage HLA B*57:01', 'ECG', 'Fond d\'œil', 'Scotch-test'], r: 0, e: 'Risque d\'hypersensibilité.' },
      { t: 'qcm', q: 'Quel antirétroviral impose une surveillance de la fonction rénale ?', c: ['Ténofovir', 'Efavirenz', 'Darunavir', 'Maraviroc'], r: 0, e: 'Tubulopathie proximale.' },
      { t: 'qcm', q: 'Pourquoi le ritonavir expose-t-il à des interactions ?', c: ['C\'est un inhibiteur du CYP3A4', 'C\'est un diurétique', 'Il détruit les plaquettes', 'Il accélère l\'élimination rénale'], r: 0, e: 'Il augmente les concentrations d\'autres médicaments (ex. docétaxel).' },
      { t: 'multi', q: 'Quels effets au long cours des antirétroviraux faut-il surveiller ?', c: ['Lipodystrophie', 'Hypertriglycéridémie et hypercholestérolémie', 'Diabète et risque cardiovasculaire', 'Coloration orange des urines'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Quel effet indésirable de l\'atazanavir peut colorer la peau en jaune ?', c: ['Hyperbilirubinémie (ictère)', 'Anémie', 'Hypokaliémie', 'Photosensibilisation'], r: 0, e: '' },
      { t: 'multi', q: 'Quels effets indésirables de l\'interféron utilisé dans l\'hépatite B ?', c: ['Syndrome pseudo-grippal', 'Syndrome dépressif', 'Cytopénies, hypothyroïdie', 'Rupture du tendon d\'Achille'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Comment définit-on la guérison de l\'hépatite C ?', c: ['ARN du VHC indétectable au moins 12 semaines après la fin du traitement', 'Disparition de la fièvre', 'Anticorps négatifs', 'Transaminases normales à 1 semaine'], r: 0, e: 'Réponse virologique soutenue.' },
      { t: 'qcm', q: 'Quelle association est dangereuse avec le sofosbuvir ?', c: ['L\'amiodarone (bradycardie)', 'Le paracétamol', 'La vitamine D', 'L\'oméprazole'], r: 0, e: '' },
      { t: 'multi', q: 'Quels conseils pour éviter de transmettre le VHC ?', c: ['Ne pas partager les rasoirs', 'Ne pas partager les brosses à dents', 'Matériel d\'injection personnel', 'Utiliser une serviette commune lavée chaque semaine'], r: [0, 1, 2], e: '' }
    ],
    ouvertes: [
      { q: 'Quels éléments d\'éducation thérapeutique proposer à un patient qui débute un traitement antirétroviral ?', attendu: 'Traitement continu, à vie : importance de l\'observance (horaires, contraintes alimentaires) pour éviter les résistances. Connaître les effets indésirables (digestifs, cutanés, rénaux, troubles des graisses, du glucose et des lipides, risque cardiovasculaire) et le suivi biologique régulier. Signaler tout nouveau médicament (interactions, surtout avec les IP et le ritonavir). Comprendre la maladie : modes de transmission, prévention, intérêt d\'une charge virale indétectable, prévention des complications et comorbidités.', cles: ['observance', 'à vie', 'résistances', 'effets indésirables', 'interactions', 'suivi biologique', 'transmission', 'risque cardiovasculaire'] },
      { q: 'Compare la prise en charge médicamenteuse de l\'herpès et de la grippe.', attendu: 'Herpès (HSV) et zona (VZV) : aciclovir ou valaciclovir, qui inhibent l\'ADN polymérase ; voie orale ou IV pour les formes graves (encéphalite) ; surveiller la fonction rénale (toxicité rénale, digestive, neurologique). Grippe : prévention par vaccination annuelle avant l\'épidémie ; traitement symptomatique (repos, hydratation, antipyrétique) sans antibiotique préventif ; antineuraminidase (oseltamivir) qui empêche la sortie du virus.', cles: ['aciclovir', 'ADN polymérase', 'IV', 'encéphalite', 'rein', 'vaccination annuelle', 'symptomatique', 'pas d\'antibiotique', 'oseltamivir', 'antineuraminidase'] }
    ]
  });

  /* ===================== 11 — Thérapeutique (4/4) : antifongiques ===================== */
  IFSI.ifsi({ id: 'e-b1c2-antifongiques', chapitre: CH, nom: 'Les antifongiques', icone: '🍄', couleur: '#d1495b', lieu: 'Pharmacie',
    sources: ['Pharmacologie des anti-infectieux : antifongiques, capsule 3/3 (C. Lafay-Chebassier)'],
    fiche: [
      'Champignons : filamenteux (Aspergillus, dermatophytes, Pityriasis versicolor) et levures (Candida, Cryptococcus).',
      'Mycoses superficielles (dermatophytes : intertrigo, teigne, onyxis), cutanéomuqueuses (candidoses) et systémiques (immunodéprimés, diabétiques).',
      'Les mycoses systémiques augmentent avec les antibiotiques à large spectre, la chimiothérapie, les greffes et les gestes invasifs.',
      '4 classes systémiques : polyènes, azolés, échinocandines, antimétabolites.',
      'Amphotéricine B (polyène) : fongicide ; toxicité rénale, hypokaliémie, hypomagnésémie, réactions à la perfusion → perfusion lente, prémédication, hydratation, surveillance rénale.',
      'Azolés (fluconazole, voriconazole…) : fongistatiques ; inhibiteurs du CYP3A4 → interactions ; toxicité hépatique ; dosages conseillés.',
      'Échinocandines (caspofungine) : fongicides, agissent sur la paroi ; surveillance hépatique.',
      'Flucytosine (avec amphotéricine B) : surveiller hémogramme et bilan hépatique.',
      'Mycoses superficielles : traitement local (crème, poudre, ovule, gel buccal) ; voie orale (terbinafine, griséofulvine) pour les formes étendues, les teignes, les onyxis.',
      'Même en gel buccal, le miconazole passe dans le sang : contre-indiqué avec les AVK, et il peut surdoser le tacrolimus.',
      'Mycoses profondes : 6 à 12 semaines de traitement ou plus. Onyxis : plusieurs mois.',
      'Conseils : lutter contre les facteurs favorisants, respecter l\'application et la durée du traitement.'
    ],
    fiche_complete: {
      essentiel: [
        'Amphotéricine B IV : <b>rein</b>, K+ et Mg2+ ; perfusion lente, hyperhydratation, dose cumulée < 5 g.',
        'Azolés : <b>inhibiteurs du CYP3A4</b> → interactions, foie.',
        '<b>Miconazole gel buccal + AVK = contre-indiqué</b> (passage systémique).',
        'Traitements longs : mycoses profondes 6 à 12 semaines, onyxis plusieurs mois.'
      ],
      sections: [
        { h: 'Les mycoses', l: ['Superficielles : surtout dermatophytes (intertrigo des plis et des orteils, teignes des cheveux, onyxis).', 'Cutanéomuqueuses : surtout candidoses (muguet, digestives, génitales, intertrigo des grands plis).', 'Systémiques et profondes : Candida, Aspergillus, Cryptococcus ; infections opportunistes chez l\'immunodéprimé sévère ou le diabétique ; morbidité et mortalité importantes.', 'Favorisées par les antibiotiques à large spectre, la chimiothérapie, les greffes, la chirurgie invasive.'] },
        { h: 'Antifongiques systémiques', tab: { h: ['Classe', 'Molécules', 'Action', 'Toxicité et surveillance'], r: [
          ['Polyènes', 'Amphotéricine B (conventionnelle, liposomale)', 'Fongicide : se lie à l\'ergostérol de la membrane', 'Rein (facteur limitant), hypokaliémie, hypomagnésémie, réactions à la perfusion, anémie hémolytique → perfusion lente, prémédication, dose test, fonction rénale, NFS'],
          ['Azolés', 'Fluconazole, itraconazole, voriconazole, posaconazole, isavuconazole', 'Fongistatique : bloque la synthèse de l\'ergostérol', 'Inhibiteurs du CYP3A4 (interactions), marge étroite, digestif, foie → dosages'],
          ['Échinocandines', 'Caspofungine, micafungine, anidulafungine (injectables)', 'Fongicide : bloque la synthèse de la paroi (glucanes)', 'Digestif, phlébite, foie'],
          ['Antimétabolites', 'Flucytosine (avec amphotéricine B)', 'Bloque le cycle cellulaire', 'Digestif, foie, sang → hémogramme, bilan hépatique']] } },
        { h: 'Principales indications systémiques', l: ['Amphotéricine B : candidoses, cryptococcose, mucormycoses, aspergillose (2e ligne), neutropénie fébrile (traitement empirique).', 'Fluconazole : candidoses (selon l\'espèce).', 'Voriconazole : aspergillose invasive en 1re ligne, candidoses invasives en 2e ligne.'] },
        { h: 'Mycoses superficielles', l: ['Voie locale : crème, poudre, spray, gel moussant, solution filmogène, ovule, gel buccal ; azolés (kétoconazole, miconazole, éconazole), polyènes, terbinafine, ciclopiroxolamine.', 'Voie orale pour dermatophytoses étendues ou rebelles, teignes, onyxis : terbinafine, griséofulvine.', 'Attention : passage systémique possible même par voie locale → interactions.'],
          tab: { h: ['Mycose', 'Traitement'], r: [
            ['Intertrigo à dermatophytes', 'Azolés, terbinafine ou ciclopiroxolamine en local'],
            ['Dermatophytose rebelle', 'Griséofulvine ou terbinafine per os'],
            ['Teigne', 'Griséofulvine per os'],
            ['Intertrigo candidosique', 'Azolés ou amphotéricine B en local'],
            ['Onyxis à dermatophytes', 'Vernis (amorolfine, ciclopiroxolamine), urée + bifonazole ; plusieurs mois'],
            ['Pityriasis versicolor', 'Gel moussant de kétoconazole'],
            ['Candidose buccale', 'Polyènes ou azolés en suspension, fluconazole per os selon le contexte ; chercher antibiothérapie ou immunosuppression'],
            ['Candidose génitale', 'Formes gynécologiques de polyènes ou d\'azolés']] } },
        { h: 'Surveillance et éducation', l: ['Efficacité : disparition des lésions ou des signes ; mycoses profondes 6 à 12 semaines ou plus.', 'Amphotéricine B IV : dose totale cumulée < 5 g, hyperhydratation, créatinine, ionogramme.', 'Azolés : fonction hépatique, ± cœur, ± neuropathie (itraconazole), ± rein et peau (voriconazole).', 'Caspofungine : fonction hépatique. Flucytosine : hémogramme et bilan hépatique.', 'Éducation : facteurs favorisants des mycoses cutanées, modalités d\'application et durée du traitement.'] }
      ],
      chiffres: [['< 5 g', 'dose totale cumulée d\'amphotéricine B IV'], ['6 à 12 sem', 'durée de traitement d\'une mycose profonde'], ['4', 'classes d\'antifongiques systémiques']],
      pieges: [
        'Un antifongique local n\'est pas sans risque : le miconazole buccal passe dans le sang (AVK, tacrolimus).',
        'Polyènes et échinocandines sont fongicides ; azolés fongistatiques.',
        'Amphotéricine B : on la perfuse lentement, avec prémédication, et on surveille le rein et la kaliémie.',
        'Arrêter un traitement d\'onyxis dès l\'amélioration : il dure plusieurs mois.'
      ],
      cas: [{ t: 'Patient greffé sous tacrolimus à qui l\'on prescrit du miconazole gel buccal pour un muguet.', r: ['Interaction : le miconazole, même local, passe dans le sang et inhibe le métabolisme du tacrolimus → surdosage.', 'Signaler au médecin et au pharmacien avant administration ; même risque avec les AVK (contre-indiqué).'] }],
      retenir: ['4 classes systémiques : polyènes, azolés, échinocandines, antimétabolites.', 'Amphotéricine B = rein, K+, perfusion lente.', 'Azolés = interactions (CYP3A4) et foie.', 'Local ne veut pas dire sans passage systémique.', 'Traitements longs : observance.'],
      doutes: []
    },
    questions: [
      { t: 'multi', q: 'Lesquels sont des champignons filamenteux ?', c: ['Aspergillus', 'Dermatophytes', 'Candida', 'Cryptococcus'], r: [0, 1], e: 'Candida et Cryptococcus sont des levures.' },
      { t: 'multi', q: 'Quels facteurs favorisent les mycoses systémiques ?', c: ['Antibiotiques à large spectre', 'Chimiothérapie', 'Greffe d\'organe ou de cellules', 'Activité physique'], r: [0, 1, 2], e: 'Aussi les gestes chirurgicaux invasifs.' },
      { t: 'qcm', q: 'Quelles sont les 4 classes d\'antifongiques systémiques ?', c: ['Polyènes, azolés, échinocandines, antimétabolites', 'Pénicillines, céphalosporines, carbapénèmes, monobactames', 'INTI, INNTI, IP, INI', 'Corticoïdes, AINS, IPP, AVK'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel est le facteur limitant de l\'amphotéricine B ?', c: ['La toxicité rénale', 'La toxicité tendineuse', 'La coloration des dents', 'L\'ototoxicité'], r: 0, e: '' },
      { t: 'multi', q: 'Quelles précautions lors d\'une perfusion d\'amphotéricine B ?', c: ['Perfusion lente', 'Prémédication et dose test', 'Surveillance de la créatinine et de la kaliémie', 'Perfusion rapide en 5 minutes'], r: [0, 1, 2], e: 'Hypokaliémie et hypomagnésémie possibles.' },
      { t: 'qcm', q: 'Quelle dose totale cumulée d\'amphotéricine B IV ne faut-il pas dépasser ?', c: ['5 g', '50 mg', '500 g', '0,5 mg'], r: 0, e: 'Avec hyperhydratation.' },
      { t: 'qcm', q: 'Comment agissent les azolés ?', c: ['Ils bloquent la synthèse de l\'ergostérol (fongistatiques)', 'Ils détruisent la paroi bactérienne', 'Ils inhibent l\'ADN polymérase virale', 'Ils bloquent les COX'], r: 0, e: '' },
      { t: 'qcm', q: 'Pourquoi les azolés exposent-ils à des interactions ?', c: ['Ils inhibent le CYP3A4', 'Ils sont éliminés par les poumons', 'Ils sont diurétiques', 'Ils bloquent l\'absorption du fer'], r: 0, e: 'Marge thérapeutique étroite : dosages recommandés.' },
      { t: 'qcm', q: 'Quel est l\'antifongique de 1re ligne de l\'aspergillose invasive ?', c: ['Voriconazole', 'Fluconazole', 'Griséofulvine', 'Kétoconazole gel'], r: 0, e: '' },
      { t: 'qcm', q: 'Sur quoi agissent les échinocandines (caspofungine) ?', c: ['La paroi du champignon (synthèse des glucanes)', 'L\'ergostérol membranaire', 'Le cycle cellulaire', 'L\'ADN gyrase'], r: 0, e: 'Elles sont fongicides.' },
      { t: 'qcm', q: 'Quelle surveillance sous flucytosine ?', c: ['Hémogramme et bilan hépatique', 'Audiogramme', 'Fond d\'œil seul', 'Aucune'], r: 0, e: '' },
      { t: 'vf', q: 'Un antifongique appliqué localement ne peut jamais passer dans le sang.', r: false, e: 'Le miconazole gel buccal passe dans le sang (interactions).' },
      { t: 'qcm', q: 'Quelle association est contre-indiquée ?', c: ['Miconazole et AVK', 'Terbinafine et paracétamol', 'Éconazole crème et eau', 'Kétoconazole gel et savon doux'], r: 0, e: 'Risque de surdosage en AVK, donc de saignement.' },
      { t: 'qcm', q: 'Quel traitement pour une teigne ?', c: ['Griséofulvine per os', 'Crème seule 3 jours', 'Amphotéricine B IV', 'Gel moussant de kétoconazole seul'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel traitement pour un pityriasis versicolor ?', c: ['Gel moussant de kétoconazole', 'Amphotéricine B IV', 'Caspofungine', 'Doxycycline'], r: 0, e: '' },
      { t: 'qcm', q: 'Combien de temps dure le traitement d\'un onyxis à dermatophytes ?', c: ['Plusieurs mois', '3 jours', '1 semaine', '1 dose unique'], r: 0, e: 'Vernis ou urée + bifonazole.' },
      { t: 'qcm', q: 'Combien de temps dure le traitement d\'une mycose profonde ?', c: ['6 à 12 semaines ou plus', '1 à 2 jours', '1 semaine maximum', 'Une seule injection'], r: 0, e: '' },
      { t: 'multi', q: 'Quels conseils donner à un patient traité pour une mycose cutanée ?', c: ['Lutter contre les facteurs favorisants (macération…)', 'Respecter le mode d\'application', 'Respecter la durée du traitement', 'Arrêter dès que ça gratte moins'], r: [0, 1, 2], e: '' }
    ],
    ouvertes: [
      { q: 'Quelle surveillance infirmière lors d\'un traitement par amphotéricine B IV ?', attendu: 'Médicament fongicide dont le facteur limitant est la toxicité rénale. Perfusion lente, prémédication et dose test (réactions liées à la perfusion), hyperhydratation. Surveiller la créatinine, le ionogramme (hypokaliémie, hypomagnésémie), la NFS (anémie hémolytique), la tolérance pendant la perfusion (frissons, fièvre). Dose totale cumulée inférieure à 5 g. Surveiller l\'efficacité clinique.', cles: ['toxicité rénale', 'perfusion lente', 'prémédication', 'dose test', 'hyperhydratation', 'créatinine', 'hypokaliémie', 'NFS', '5 g'] },
      { q: 'Pourquoi le miconazole en gel buccal peut-il être dangereux ? Donne deux exemples.', attendu: 'Même appliqué localement, le miconazole est en partie avalé et passe dans le sang (passage systémique). C\'est un azolé, inhibiteur enzymatique : il augmente la concentration d\'autres médicaments. Il est contre-indiqué avec les AVK (risque hémorragique par surdosage) et peut provoquer un surdosage en tacrolimus chez un greffé. Il faut vérifier les traitements du patient et alerter le médecin et le pharmacien.', cles: ['passage systémique', 'azolé', 'interaction', 'AVK', 'hémorragie', 'tacrolimus', 'surdosage'] }
    ]
  });

  /* ===================== 12 — Peau (1/4) : structure et lésions élémentaires ===================== */
  IFSI.ifsi({ id: 'e-b1c2-peau-lesions', chapitre: CH, nom: 'La peau et les lésions élémentaires', icone: '🔍', couleur: '#bc6c25', lieu: 'Dermatologie',
    sources: ['Appareil tégumentaire : peau et phanères (Dr Dousset)', 'Lésions cutanées 1 : mise en situation (Dr Dousset)', 'Lésions cutanées 2 : lésions fréquentes (Dr Dousset)'],
    fiche: [
      'Peau : environ 4,5 kg, 1,8 à 2 m² chez l\'adulte, pH 4,2 à 6,1 ; l\'épiderme se renouvelle environ une fois par mois.',
      'De la surface vers la profondeur : épiderme (0,12 mm), jonction dermo-épidermique, derme (2 mm), hypoderme ; plus les annexes (poils, glandes sébacées et sudorales).',
      'Fonctions : protection, thermorégulation, sensibilité, excrétion, défense immunitaire, vitamine D, réservoir sanguin, cicatrisation.',
      'Décrire avant d\'interpréter : où, combien, taille, couleur, plate ou en relief, solide ou liquide, symptômes, évolution.',
      'Érythème : rougeur par vasodilatation qui s\'efface à la vitropression. Purpura : sang sorti des vaisseaux, rouge-violet, ne s\'efface pas.',
      'Macule : tache plane. Papule : petite lésion solide en relief. Nodule : lésion solide plus profonde (hypoderme), plus grosse.',
      'Vésicule : liquide clair, 0,5 à 5 mm. Bulle : liquide clair ou hémorragique, > 5 mm. Pustule : liquide purulent (pas toujours une infection).',
      'Érosion : perte de substance superficielle ; ulcération : plus profonde ; nécrose : mort irréversible du tissu.',
      'Alerte : purpura + fièvre (purpura fulminans), bulles diffuses + muqueuses (toxidermie grave), urticaire + dyspnée (anaphylaxie), lésion qui change, nodule qui grossit vite.',
      'Mélanome : règle ABCDE (Asymétrie, Bords irréguliers, Couleur inhomogène, Diamètre > 6 mm, Évolution) et « vilain petit canard ».',
      'Kératose actinique : lésion précancéreuse des zones exposées, peut évoluer en carcinome épidermoïde.',
      'Verrue (HPV) : contagieuse, auto-inoculation ; kératose séborrhéique, lentigo solaire, angiome stellaire, purpura de Bateman : bénins.',
      'Rôle infirmier : observer, décrire, transmettre, alerter — pas poser le diagnostic.'
    ],
    fiche_complete: {
      essentiel: [
        'Une lésion se <b>décrit avant d\'être interprétée</b> : localisation, nombre, taille, couleur, relief, contenu, symptômes, évolution.',
        '<b>Vitropression</b> : l\'érythème blanchit, le purpura ne blanchit pas.',
        'Vésicule ≤ 5 mm, <b>bulle > 5 mm</b> ; bulles diffuses + muqueuses = urgence.',
        '<b>Purpura qui ne s\'efface pas + fièvre = urgence</b> (purpura fulminans).'
      ],
      sections: [
        { h: 'Structure de la peau', tab: { h: ['Couche', 'Épaisseur moyenne', 'À savoir'], r: [
          ['Épiderme', '0,12 mm', 'Se renouvelle environ une fois par mois'],
          ['Jonction dermo-épidermique', '—', 'Entre épiderme et derme'],
          ['Derme', '2 mm', 'Siège des vaisseaux'],
          ['Hypoderme', '0,8 mm (variable)', 'Couche la plus profonde ; siège des nodules']] },
          l: ['Poids ~4,5 kg ; surface 1,8 à 2 m² ; pH 4,2 à 6,1.', 'La dermatologie étudie aussi les muqueuses superficielles et les phanères (poils, ongles).', 'Annexes : follicule pileux, glandes sébacées (sébum), glandes sudoripares (sueur).'] },
        { h: 'Fonctions de la peau', l: ['Protection, thermorégulation, perception sensorielle.', 'Excrétion, défense immunitaire, production de vitamine D.', 'Réservoir sanguin, cicatrisation.'] },
        { h: 'Observer et transmettre', p: ['En dermatologie, le diagnostic est avant tout clinique : une bonne description, c\'est 80 % du diagnostic.'],
          l: ['Couleur, température (chaude, froide), hydratation (sèche, suintante), intégrité (érosion, plaie, ulcération), symptômes (douleur, prurit, brûlure), localisation, étendue, évolution.', 'Grille des 8 mots : localisation, nombre, taille, couleur, relief, contenu, symptômes, évolution.', 'Exemple de bonne transmission : « plaque rouge douloureuse de 8 cm, chaude, apparue depuis 24 h sur la jambe droite ».', 'Démarche : observer → décrire → transmettre → alerter.'] },
        { h: 'Lésions qui modifient la couleur', def: [['Érythème', 'Rougeur par vasodilatation ; blanchit à la vitropression ; inflammation, infection, allergie, chaleur, médicament'], ['Purpura', 'Sang extravasé dans la peau, rouge-violet, ne blanchit pas : pétéchies, ecchymoses, plaques'], ['Dyschromie', 'Lésion pigmentée, dépigmentée, bleue ou jaune'], ['Macule', 'Modification localisée de la couleur sans relief palpable']] },
        { h: 'Lésions en relief ou liquidiennes', tab: { h: ['Lésion', 'Définition', 'Point clé'], r: [
          ['Papule', 'Petite lésion solide en relief, palpable, sans liquide', 'Prurit ? multiplication ?'],
          ['Nodule', 'Infiltration profonde, surtout dans l\'hypoderme, plus grosse que la papule', 'Inflammatoire, infectieux ou tumoral ; nouveau, persistant ou rapide → avis médical'],
          ['Vésicule', 'Liquide clair, 0,5 à 5 mm', 'Rupture, surinfection, transmission'],
          ['Bulle', 'Liquide clair ou hémorragique, > 5 mm', 'Diffuses + muqueuses ou altération générale = urgence'],
          ['Pustule', 'Liquide purulent', 'Pas toujours une infection bactérienne']] } },
        { h: 'Pertes de substance et kératose', def: [['Érosion', 'Perte de substance superficielle'], ['Ulcération', 'Perte de substance plus profonde'], ['Nécrose', 'Mort d\'un tissu par destruction irréversible des cellules'], ['Squame', 'Épaississement de la couche cornée qui se détache'], ['Kératose', 'Épaississement de la couche cornée qui ne se détache pas']] },
        { h: 'Lésions fréquentes', tab: { h: ['Lésion', 'Caractéristiques', 'Conduite'], r: [
          ['Verrue', 'Papule rugueuse, hyperkératosique, due aux HPV ; contagieuse, auto-inoculation', 'Souvent abstention ; kératolytiques (acide salicylique), cryothérapie ; ne pas gratter'],
          ['Nævus', 'Lésion pigmentée bénigne, macule ou papule brune régulière et stable', 'Évaluer toute lésion qui change ou nouvelle lésion atypique'],
          ['Kératose séborrhéique', 'Fréquente, personne âgée, bénigne, souvent multiple', 'À ne pas confondre avec un mélanome'],
          ['Lentigo solaire', 'Macule brune plane, bien limitée, zones exposées', 'Photoprotection'],
          ['Kératose actinique', 'Papules ou plaques squamo-croûteuses des zones exposées, saignent au contact', 'Précancéreuse : peut devenir carcinome épidermoïde'],
          ['Angiome stellaire', 'Point rouge central avec ramifications en étoile', 'Bénin, blanchit à la vitropression'],
          ['Purpura de Bateman', 'Ecchymoses des avant-bras et du dos des mains du sujet âgé', 'Favorisé par l\'âge, le soleil, les corticoïdes']] } },
        { h: 'Mélanome : quand consulter', l: ['Règle ABCDE : Asymétrie, Bords irréguliers, Couleur inhomogène, Diamètre > 6 mm, Évolutivité.', 'Signe du « vilain petit canard » : lésion différente des autres.', 'Signes d\'alerte : croissance rapide, saignement, ulcération, absence de cicatrisation, douleur.'] },
        { h: 'Situations d\'alerte', tab: { h: ['Situation', 'Évoquer'], r: [
          ['Purpura + fièvre', 'Sepsis, purpura fulminans : urgence'],
          ['Bulles diffuses + atteinte des muqueuses', 'Toxidermie sévère'],
          ['Urticaire + dyspnée ou malaise', 'Anaphylaxie'],
          ['Érythème chaud, douloureux, extensif', 'Infection cutanée'],
          ['Lésion pigmentée qui évolue', 'Avis dermatologique'],
          ['Nodule qui grossit vite', 'Avis médical rapide'],
          ['Éruption étendue après un nouveau médicament', 'Toxidermie : avis médical']] } },
        { h: 'Traitements dermatologiques', l: ['Émollients : restaurer la barrière cutanée.', 'Dermocorticoïdes : réduire l\'inflammation.', 'Kératolytiques : réduire l\'hyperkératose.', 'Antiseptiques, antibiotiques : seulement sur indication.', 'Cryothérapie : destruction ciblée par le froid.', 'Photoprotection : prévenir le photodommage.', 'Rôle infirmier : expliquer, montrer, vérifier la compréhension, favoriser l\'observance, signaler une mauvaise tolérance.'] }
      ],
      chiffres: [['4,5 kg', 'poids de la peau'], ['1,8-2 m²', 'surface de la peau d\'un adulte'], ['4,2 à 6,1', 'pH cutané'], ['0,12 mm', 'épaisseur moyenne de l\'épiderme'], ['2 mm', 'épaisseur moyenne du derme'], ['~1 mois', 'renouvellement de l\'épiderme'], ['0,5 à 5 mm', 'taille d\'une vésicule'], ['> 5 mm', 'taille d\'une bulle'], ['> 6 mm', 'diamètre suspect (règle ABCDE)'], ['80 %', 'part du diagnostic apportée par une bonne description']],
      pieges: [
        'Papule (solide, superficielle) ≠ nodule (solide, profond, hypoderme) ≠ vésicule (liquide).',
        'Vésicule et bulle diffèrent par la taille (seuil 5 mm), pas par le contenu.',
        'Une pustule n\'est pas forcément une infection bactérienne.',
        'Squame : se détache ; kératose : ne se détache pas.',
        'L\'angiome stellaire blanchit à la vitropression ; le purpura de Bateman, non (c\'est un purpura).',
        'Le D de ABCDE = diamètre > 6 mm ; le E = évolution.'
      ],
      cas: [{ t: 'Enfant fébrile à 39,5 °C avec des taches rouge-violet qui ne s\'effacent pas quand on appuie avec un verre.', r: ['Purpura (ne blanchit pas) + fièvre : évoquer un purpura fulminans.', 'Urgence vitale : alerter immédiatement le médecin.', 'Décrire précisément : localisation, étendue, extension.'] }],
      retenir: ['Épiderme, jonction, derme, hypoderme.', 'Décrire avec les 8 mots avant d\'interpréter.', 'Vitropression : érythème blanchit, purpura non.', 'Vésicule ≤ 5 mm < bulle ; pustule = pus.', 'ABCDE et vilain petit canard pour le mélanome ; kératose actinique = précancéreuse.'],
      doutes: ['L\'épaisseur de l\'hypoderme est indiquée « 0,8 mm en moyenne », ce qui est très variable selon les régions : aucune question n\'est posée sur cette valeur.']
    },
    questions: [
      { t: 'qcm', q: 'Quelle est la surface de la peau d\'un adulte selon le cours ?', c: ['0,8 à 1 m²', '1,8 à 2 m²', '3 à 3,5 m²', '4,5 m²'], r: 1, e: '4,5 correspond au poids en kg, pas à la surface.' },
      { t: 'qcm', q: 'Quel est le pH de la peau ?', c: ['7,35 à 7,45', '4,2 à 6,1', '2 à 3', '8 à 9'], r: 1, e: '7,35-7,45 est le pH du sang ; la peau est acide.' },
      { t: 'qcm', q: 'Dans quel ordre trouve-t-on les couches, de la surface vers la profondeur ?', c: ['Derme, épiderme, jonction, hypoderme', 'Épiderme, jonction dermo-épidermique, derme, hypoderme', 'Épiderme, hypoderme, derme, jonction', 'Hypoderme, derme, épiderme, jonction'], r: 1, e: '' },
      { t: 'qcm', q: 'Tous les combien l\'épiderme se renouvelle-t-il complètement ?', c: ['Environ 1 semaine', 'Environ 1 mois', 'Environ 6 mois', 'Environ 1 an'], r: 1, e: '' },
      { t: 'multi', q: 'Quelles sont des fonctions de la peau citées par le cours ?', c: ['Thermorégulation', 'Production de vitamine D', 'Réservoir sanguin', 'Production d\'insuline', 'Défense immunitaire'], r: [0, 1, 2, 4], e: 'L\'insuline vient du pancréas.' },
      { t: 'qcm', q: 'Quelles glandes produisent le sébum ?', c: ['Les glandes sudoripares', 'Les glandes sébacées', 'Les glandes salivaires', 'Les follicules lymphatiques'], r: 1, e: '' },
      { t: 'qcm', q: 'Quelle transmission est la plus utile ?', c: ['« Problème de peau à la jambe »', '« Plaque rouge douloureuse de 8 cm, chaude, apparue depuis 24 h sur la jambe droite »', '« Érysipèle probable »', '« Rougeur à surveiller »'], r: 1, e: 'On décrit avant d\'interpréter ; poser un diagnostic n\'est pas le rôle infirmier.' },
      { t: 'multi', q: 'Une IDE note : « jambe droite, zone rouge de 8 cm, chaude, douloureuse, depuis la veille ». Quels éléments de la grille des 8 mots sont présents ?', c: ['Localisation', 'Taille', 'Couleur', 'Contenu (solide ou liquide)', 'Évolution'], r: [0, 1, 2, 4], e: 'Le contenu (solide/liquide) et le nombre ne sont pas précisés ; « depuis la veille » renseigne la chronologie.' },
      { t: 'qcm', q: 'Une rougeur disparaît quand on appuie dessus avec une lame de verre. De quoi s\'agit-il ?', c: ['D\'un purpura', 'D\'un érythème', 'D\'une ecchymose', 'D\'une nécrose'], r: 1, e: 'L\'érythème est une vasodilatation : la pression chasse le sang. Le purpura (sang hors des vaisseaux) ne s\'efface pas.' },
      { t: 'qcm', q: 'Quel est le mécanisme du purpura ?', c: ['Une vasodilatation', 'Une extravasation de sang dans la peau', 'Un épaississement de la couche cornée', 'Une accumulation de pus'], r: 1, e: 'D\'où l\'absence de blanchiment à la vitropression.' },
      { t: 'qcm', q: 'Quelle lésion est une modification de couleur sans relief palpable ?', c: ['Papule', 'Nodule', 'Macule', 'Vésicule'], r: 2, e: '' },
      { t: 'qcm', q: 'Quelle est la différence entre une papule et un nodule ?', c: ['La papule contient du liquide, pas le nodule', 'Le nodule est plus profond (hypoderme) et généralement plus gros', 'Le nodule est plat', 'Aucune différence'], r: 1, e: 'Les deux sont solides ; la papule est superficielle.' },
      { t: 'qcm', q: 'Une lésion contenant un liquide clair mesure 8 mm. Comment la nommer ?', c: ['Vésicule', 'Bulle', 'Pustule', 'Papule'], r: 1, e: 'Au-delà de 5 mm, c\'est une bulle ; la vésicule mesure 0,5 à 5 mm.' },
      { t: 'qcm', q: 'Quelle taille définit une vésicule ?', c: ['0,5 à 5 mm', '5 à 10 mm', '> 10 mm', '< 0,1 mm'], r: 0, e: '' },
      { t: 'vf', q: 'Une pustule signe toujours une infection bactérienne.', r: false, e: 'Le cours précise qu\'une pustule n\'est pas toujours synonyme d\'infection bactérienne.' },
      { t: 'qcm', q: 'Lésions élémentaires : laquelle de ces propositions est FAUSSE ?', c: ['Le purpura ne blanchit pas à la vitropression', 'La bulle peut contenir un liquide hémorragique', 'Le nodule prédomine dans l\'hypoderme', 'La squame est un épaississement corné qui ne se détache pas'], r: 3, e: 'C\'est la kératose qui ne se détache pas ; la squame se détache.' },
      { t: 'qcm', q: 'Quelle est la différence entre érosion et ulcération ?', c: ['L\'érosion est plus profonde', 'L\'ulcération est une perte de substance plus profonde que l\'érosion', 'L\'érosion contient du pus', 'Ce sont des synonymes'], r: 1, e: '' },
      { t: 'qcm', q: 'Comment le cours définit-il la nécrose ?', c: ['Une perte de substance superficielle', 'La mort d\'un tissu par destruction irréversible des cellules', 'Un décollement bulleux', 'Une rougeur chaude'], r: 1, e: '' },
      { t: 'qcm', q: 'Un enfant a de la fièvre et des taches rouge-violet qui ne s\'effacent pas à la pression. Que dois-tu évoquer ?', c: ['Une simple éruption virale à surveiller', 'Un purpura fulminans : urgence', 'Une allergie alimentaire bénigne', 'Une poussée d\'eczéma'], r: 1, e: 'Purpura + fièvre = sepsis / purpura fulminans jusqu\'à preuve du contraire.' },
      { t: 'qcm', q: 'Un patient présente des bulles diffuses et une atteinte de la bouche après un nouveau médicament. Qu\'évoquer ?', c: ['Une toxidermie sévère : avis médical rapide', 'Un impétigo', 'Une verrue', 'Un simple coup de soleil'], r: 0, e: '' },
      { t: 'qcm', q: 'Une urticaire associée à une gêne respiratoire et un malaise fait évoquer :', c: ['Une anaphylaxie', 'Un purpura de Bateman', 'Une kératose actinique', 'Une dermatophytie'], r: 0, e: '' },
      { t: 'multi', q: 'Quels éléments de la règle ABCDE font suspecter un mélanome ?', c: ['Asymétrie', 'Bords irréguliers', 'Couleur homogène', 'Diamètre > 6 mm', 'Évolution'], r: [0, 1, 3, 4], e: 'C\'est une couleur INhomogène qui inquiète.' },
      { t: 'qcm', q: 'Quel diamètre est retenu par la règle ABCDE ?', c: ['> 3 mm', '> 6 mm', '> 10 mm', '> 2 cm'], r: 1, e: '' },
      { t: 'qcm', q: 'Que désigne le signe du « vilain petit canard » ?', c: ['Une lésion différente des autres grains de beauté du patient', 'Une verrue plantaire', 'Une lésion qui blanchit à la pression', 'Une croûte jaune'], r: 0, e: 'Aide au dépistage du mélanome.' },
      { t: 'qcm', q: 'Quelle lésion est précancéreuse ?', c: ['Kératose séborrhéique', 'Kératose actinique', 'Lentigo solaire', 'Angiome stellaire'], r: 1, e: 'Elle peut évoluer en carcinome épidermoïde ; la kératose séborrhéique est bénigne.' },
      { t: 'qcm', q: 'Mme R., 80 ans, sous corticoïdes, a des ecchymoses sur les avant-bras et le dos des mains, sans traumatisme. Que suspecter ?', c: ['Un purpura de Bateman', 'Un purpura fulminans', 'Un érythème', 'Un angiome stellaire'], r: 0, e: 'Fragilité cutanée du sujet âgé, zones exposées ; les corticoïdes l\'accentuent. Sans fièvre ni extension, ce n\'est pas un purpura fulminans.' },
      { t: 'qcm', q: 'Comment se transmettent les verrues ?', c: ['Elles ne se transmettent pas', 'Par contact direct ou indirect, avec auto-inoculation possible', 'Uniquement par voie sexuelle', 'Par piqûre d\'insecte'], r: 1, e: 'Elles sont dues aux papillomavirus (HPV).' },
      { t: 'qcm', q: 'Quel traitement est souvent possible pour une verrue ?', c: ['Antibiotique par voie générale', 'L\'abstention, sinon kératolytiques ou cryothérapie', 'Corticoïdes par voie générale', 'Chirurgie systématique'], r: 1, e: '' },
      { t: 'qcm', q: 'Quel est le rôle des émollients ?', c: ['Réduire l\'inflammation', 'Restaurer la barrière cutanée', 'Détruire la lésion par le froid', 'Tuer les bactéries'], r: 1, e: 'Les dermocorticoïdes réduisent l\'inflammation.' },
      { t: 'qcm', q: 'À quoi servent les kératolytiques ?', c: ['Réduire l\'hyperkératose', 'Restaurer la barrière', 'Traiter une infection', 'Protéger du soleil'], r: 0, e: '' },
      { t: 'multi', q: 'Quelles situations imposent un avis médical rapide ?', c: ['Lésion pigmentée qui change de forme', 'Plaie qui ne cicatrise pas et saigne spontanément', 'Nodule qui grossit rapidement', 'Lentigo stable depuis des années', 'Éruption étendue fébrile après un nouveau médicament'], r: [0, 1, 2, 4], e: 'Une lésion bénigne stable ne demande pas d\'urgence.' },
      { t: 'vf', q: 'Le rôle infirmier en dermatologie est de poser le diagnostic de la lésion.', r: false, e: 'Il est d\'observer, décrire, repérer les signes d\'alerte et transmettre.' },
      { t: 'qcm', q: 'Selon le cours, quelle part du diagnostic dermatologique apporte une bonne description ?', c: ['20 %', '50 %', '80 %', '100 %'], r: 2, e: '' },
      { t: 'qcm', q: 'Un angiome stellaire, à la vitropression :', c: ['Ne change pas', 'Blanchit', 'Devient violet', 'Saigne'], r: 1, e: 'C\'est une petite lésion vasculaire bénigne.' }
    ],
    ouvertes: [
      { q: 'Comment décris-tu une lésion cutanée dans une transmission ? Donne la grille et un exemple.', attendu: 'On décrit avant d\'interpréter, avec les 8 mots : localisation, nombre, taille, couleur, relief (plane ou en relief), contenu (solide ou liquide), symptômes (douleur, prurit, brûlure), évolution (depuis quand, extension). On ajoute température, hydratation et intégrité de la peau. Exemple : « plaque rouge de 8 cm, chaude et douloureuse, apparue depuis 24 h sur la jambe droite ». On utilise le bon vocabulaire (macule, papule, nodule, vésicule, bulle, pustule) et on transmet, en alertant si besoin.', cles: ['localisation', 'nombre', 'taille', 'couleur', 'relief', 'contenu', 'symptômes', 'évolution', 'décrire avant d\'interpréter'] },
      { q: 'Quels signes cutanés imposent d\'alerter rapidement le médecin ?', attendu: 'Purpura qui ne s\'efface pas à la vitropression, surtout avec fièvre ou extensif (purpura fulminans) ; bulles diffuses, décollement ou atteinte des muqueuses (toxidermie grave) ; urticaire avec dyspnée ou malaise (anaphylaxie) ; érythème chaud, douloureux, extensif ou signes d\'infection avec fièvre ; éruption brutale étendue avec altération de l\'état général ou après un nouveau médicament ; lésion qui apparaît ou change rapidement, saigne, s\'ulcère ou ne cicatrise pas ; nodule rapidement croissant ; lésion pigmentée qui évolue (ABCDE).', cles: ['purpura', 'fièvre', 'bulles', 'muqueuses', 'anaphylaxie', 'nouveau médicament', 'ABCDE', 'nodule', 'ne cicatrise pas'] }
    ]
  });

  /* ===================== 12 — Peau (2/4) : brûlures et pansements ===================== */
  IFSI.ifsi({ id: 'e-b1c2-brulures-pansements', chapitre: CH, nom: 'Brûlures et pansements', icone: '🔥', couleur: '#bc6c25', lieu: 'Centre des brûlés',
    sources: ['Brûlures. Catégories de pansements (S. Cavalier, IDE)'],
    fiche: [
      'Brûlure : nécrose du revêtement cutané et muqueux ; si elle est étendue, elle entraîne des réactions générales.',
      'Surtout accidentelle : accidents domestiques 70 %, du travail 18 % ; tentatives d\'autolyse 5,6 %.',
      '1er degré (coup de soleil) : érythème douloureux, recoloration immédiate, guérison en 4-5 jours ; non compté dans la surface brûlée.',
      '2e degré superficiel : phlyctènes, douleur intense, sous-sol bien vascularisé, cicatrisation en moins de 10 jours sans séquelle.',
      '2e degré profond : peu douloureux, recoloration retardée, pronostic cicatriciel engagé. 3e degré : blanc ou noir, cartonné, insensible, vitropression négative → chirurgie.',
      'Règle des 9 (Wallace) : un membre inférieur = 18 % ; la paume avec les doigts du patient = 1 %.',
      'Orienter vers un centre des brûlés : surface > 15-20 %, ou > 10 % avec brûlures profondes, ou < 10 % avec critères de gravité.',
      'Gravité : âge, surface, brûlure circulaire, visage, articulations, orifices, agent (électrique, chimique), traumatisme associé.',
      'Évolution : 48 premières heures = choc et œdèmes ; J2-J6 = OAP et insuffisance rénale ; J7-J21 = infection, dénutrition.',
      'Règle des 4 × 15 : eau à 15 °C, à 15 cm, pendant 15 minutes, et appeler le 15.',
      'Pansements : 1er et 2e degré superficiel = tulle gras ; brûlure circulaire = jamais de bande circulaire ; doigts séparés.',
      'Pansement primaire au contact de la plaie, secondaire par-dessus. Hydrocellulaire : plaies exsudatives ; alginate : plaies qui saignent ; hydrogel : nécrose sèche à ramollir.',
      'L\'IDE peut renouveler et prescrire des pansements ; la surveillance des plaies relève du rôle propre.'
    ],
    fiche_complete: {
      essentiel: [
        '<b>Vitropression</b> : recoloration immédiate (1er, 2e superficiel), retardée (2e profond), absente (3e degré).',
        'Règle des 9 : <b>membre inférieur = 18 %</b>, <b>paume + doigts = 1 %</b> ; le 1er degré ne compte pas.',
        'Premiers secours : <b>4 × 15</b> (15 min, 15 °C, 15 cm, appeler le 15) ; jamais de glace ni de corps gras.',
        'Le pansement primaire se choisit selon l\'objectif : <b>détersion, absorption, cicatrisation</b>.'
      ],
      sections: [
        { h: 'Les degrés de brûlure', tab: { h: ['Degré', 'Atteinte', 'Aspect et douleur', 'Vitropression', 'Évolution'], r: [
          ['1er', 'Épiderme superficiel (coup de soleil)', 'Érythème douloureux, ± œdème', 'Recoloration immédiate', 'Guérison en 4-5 jours, légère desquamation'],
          ['2e superficiel', 'Jonction dermo-épidermique', 'Phlyctènes larges, douleur intense, sous-sol bien vascularisé', 'Recoloration', 'Cicatrisation < 10 jours, sans séquelle'],
          ['2e profond (intermédiaire)', 'Derme', 'Blanc, rosé ou rouge vif irrégulier ; peu ou moyennement douloureux', 'Recoloration retardée ; saignement tardif à la scarification', 'Pronostic cicatriciel, fonctionnel et esthétique engagé'],
          ['3e', 'Tout l\'épiderme et le derme ± dessous', 'Blanc ou noir, cartonné, cireux, aspect de cuir, insensible', 'Négative (non vascularisé)', 'Traitement chirurgical (greffe)']] } },
        { h: 'Types de brûlures', l: ['Thermiques : liquides chauds ou inflammables, vapeur, explosion de gaz, contact avec un solide chaud.', 'Électriques : bas voltage (prise) ou haut voltage (ligne à haute tension).', 'Chimiques : soude, ciment, gaz lacrymogène.', 'Par radiation : radiothérapie, radiologie, irradiation nucléaire.'] },
        { h: 'Brûlures graves : la chronologie', tab: { h: ['Période', 'Risques'], r: [
          ['48 premières heures', 'Choc (TA basse, FC élevée), défaillance cardio-respiratoire si inhalation, fuite d\'ions et de protéines → œdèmes majeurs'],
          ['J2 à J6', 'Résorption des œdèmes → risque d\'OAP ; insuffisance rénale aiguë ; hémorragie digestive, thrombose, insuffisance hépatique, hyperglycémie de stress, hypothermie'],
          ['J7 à J21', 'Infection locale ou générale, dénutrition']] } },
        { h: 'Évaluer et orienter', l: ['Règle des 9 de Wallace chez l\'adulte : chaque segment est un multiple de 9 ; membre inférieur entier = 18 %.', 'Paume et doigts de la main du brûlé = 1 % de sa surface.', 'Le 1er degré n\'est pas compté.', 'Facteurs de gravité : âge, surface, brûlure circulaire, visage, zones articulaires ou péri-orificielles (quel que soit le degré), agent vulnérant, traumatisme associé.', 'Centre des brûlés si surface > 15-20 %, ou > 10 % avec brûlures profondes, ou < 10 % avec critères de gravité.'] },
        { h: 'Rôle infirmier : douleur et soins locaux', l: ['Évaluer la douleur dès le début (brûlure, pansements, chirurgie) ; surveiller constantes, faciès, agitation, EN.', 'Antalgiques sur prescription (per os, injectables, MEOPA) ; pansements sous MEOPA, hypnose ou au bloc.', '1er et 2e degré superficiel : pansements gras.', '2e degré intermédiaire : détersion mécanique ou chimique ; guérison possible en 2 à 3 semaines, sinon greffe.', '3e degré : détersion, excision puis greffe de peau.', 'Surveiller les signes d\'infection.'] },
        { h: 'Retard de cicatrisation', l: ['Liés au patient : âge, dénutrition (vitamines, protéines, zinc), diabète, tabac, insuffisance veineuse ou artérielle, immunodépression, corticoïdes, AINS, anémie, insuffisance rénale, chimiothérapie, irradiation, stress.', 'Liés à la plaie : profondeur, étendue, infection, fibrine, nécrose, biofilm, œdème, pression, frottements, humidité inadaptée.', 'Liés à la prise en charge : pansement inadapté, mauvaise observance, absence de décharge ou de compression.'],
          note: 'Toujours rechercher et corriger ces facteurs avant de changer les soins locaux.' },
        { h: 'Greffe et astuces de pansement', l: ['Pansement de greffe : tulle gras + pommade antiseptique + compresses et bandes ; 1er pansement au bloc à J3-J5 ; une agrafe sur deux enlevée au 1er pansement.', 'Prise de greffe : alginate (limite saignement et infection), changé au 1er pansement puis laissé jusqu\'à ce qu\'il tombe seul.', 'Ne pas mobiliser le patient en le prenant par les zones greffées.', 'Brûlure circulaire : pas de pansement circulaire ni de bande, compresses en longueur, maintien par un filet ; incisions de décharge par le chirurgien.', 'Mains : séparer chaque doigt brûlé avec du tulle gras (de même pour les oreilles).'] },
        { h: 'Prévention', l: ['Gants pour les objets chauds, produits chimiques hors de portée des enfants, vérifier la température du bain.', 'Pas d\'exposition au soleil entre 12 h et 16 h, crème indice 50+ renouvelée toutes les 2 h, vêtements anti-UV.', 'Pas d\'appareil aux câbles abîmés, pas de multiprises surchargées, pas de fils électriques avec les mains mouillées.', 'Séquelles fonctionnelles (rétraction) : kinésithérapie, attelles, postures. Esthétiques : massages, vêtements compressifs, injections de corticoïdes, cures thermales. Psychologiques : suivi, associations.'] },
        { h: 'Les pansements', tab: { h: ['Pansement', 'Indications', 'À savoir'], r: [
          ['Tulle gras (interface)', 'Bourgeonnement, épithélialisation, brûlure', 'CI : plaie exsudative ; monocouche + secondaire'],
          ['Lipidocolloïde', 'Brûlure, Lyell, dermabrasion, primaire d\'une TPN', 'Monocouche + secondaire'],
          ['Hydrocolloïde', 'Bourgeonnement, épithélialisation des plaies peu exsudatives', '« Seconde peau » ; déborder de 3 cm, le chauffer dans les mains, arrondir les angles'],
          ['Hydrocellulaire', 'Plaies moyennement à très exsudatives', 'CI plaie sèche ou infectée ; pas d\'antiseptique, ne pas humidifier ; changé à saturation'],
          ['Super absorbant', 'Plaies très exsudatives', 'Ne pas découper'],
          ['Alginate', 'Absorption, drainage, plaies hémorragiques (prise de greffe)', 'Humidifier au sérum physiologique ; jamais avec une pommade'],
          ['Hydrofibre', 'Plaies très exsudatives ; brûlures du 2e et 3e degré', 'Appliquer sans humidifier ; tous les 3 jours maximum'],
          ['Hydrodétersif', 'Phase de détersion', 'Avec une détersion mécanique ; tous les 1 à 2 jours'],
          ['Irrigo-absorbant', 'Plaie infectée localement', 'Sous un film occlusif ; tous les jours'],
          ['Charbon', 'Plaies malodorantes', 'Filtre les odeurs'],
          ['Hydrogel', 'Détersion des plaies fibrineuses ou nécrotiques, plaies atones', 'Ramollit la nécrose ; couche épaisse, 48 à 72 h'],
          ['Film polyuréthane', 'Prévention d\'escarre, maintien, protection de cathéter', 'Pas sur plaie qui saigne ou exsude ; allergie à l\'adhésif']] } },
        { h: 'Cadre légal', l: ['Surveillance des plaies : rôle propre (décret 2004-802).', 'Soins de plaie sur prescription ou protocole ; renouvellement de l\'ordonnance de pansements à l\'identique.', 'Arrêté du 13 avril 2007 : l\'IDE peut prescrire des pansements (sauf certains dispositifs et pommades médicamenteuses).', 'Arrêté du 26 juin 2026 : autonomie accrue (pansements, certains produits de santé, antalgiques de palier I, certains examens).', 'Collaboration avec le médecin toujours requise en cas d\'aggravation ou de doute.'] }
      ],
      chiffres: [['70 %', 'brûlures par accident domestique'], ['18 %', 'brûlures par accident du travail / un membre inférieur dans la règle des 9'], ['1 %', 'paume + doigts du patient'], ['4-5 j', 'guérison d\'un 1er degré'], ['< 10 j', 'cicatrisation d\'un 2e degré superficiel'], ['2-3 sem', 'délai au-delà duquel un 2e degré profond non cicatrisé est greffé'], ['> 15-20 %', 'surface imposant un centre des brûlés'], ['4 × 15', '15 min, 15 °C, 15 cm, appeler le 15'], ['3 cm', 'débord d\'un hydrocolloïde'], ['48-72 h', 'durée d\'action d\'un hydrogel']],
      pieges: [
        'Le 3e degré est INSENSIBLE : l\'absence de douleur est un signe de gravité, pas de bénignité.',
        'Le 1er degré n\'entre pas dans le calcul de la surface brûlée.',
        'Glace, beurre ou huile sur une brûlure : non ; eau à 15 °C pendant 15 minutes.',
        'Alginate : on l\'humidifie ; hydrofibre et hydrocellulaire : on ne les humidifie pas.',
        'Le risque d\'OAP survient entre J2 et J6, à la résorption des œdèmes.',
        'Brûlure circulaire : jamais de bande circulaire (effet garrot).'
      ],
      cas: [{ t: 'Enfant de 4 ans brûlé à la main par de l\'eau bouillante, cloques et pleurs intenses.', r: ['Refroidir : eau à 15 °C, à 15 cm, pendant 15 minutes ; appeler le 15.', 'Cloques + douleur intense = 2e degré superficiel probable.', 'Main = localisation de gravité : avis spécialisé ; pansement gras en séparant les doigts.', 'Évaluer et traiter la douleur.'] }],
      retenir: ['4 degrés reconnus par l\'aspect, la douleur et la vitropression.', 'Règle des 9, paume = 1 %.', 'Centre des brûlés : > 15-20 %, > 10 % profond, ou critères de gravité.', 'Chronologie : choc → OAP et rein → infection et dénutrition.', 'Choisir le pansement selon l\'objectif et l\'exsudat.'],
      doutes: ['La diapositive « hydrocolloïde » mélange indications et contre-indications (« nécrose sèche, plaie infectée, ulcère » sans titre) : aucune question n\'est posée sur ces trois points.', 'De même, « plaies sèches, plaies cavitaires » pour le pansement super absorbant semblent être des contre-indications : non utilisé.']
    },
    questions: [
      { t: 'qcm', q: 'Quelle est la principale cause de brûlure selon le cours ?', c: ['Accident du travail', 'Accident domestique', 'Tentative d\'autolyse', 'Agression'], r: 1, e: '70 % d\'accidents domestiques, 18 % d\'accidents du travail.' },
      { t: 'qcm', q: 'Quels sont les signes d\'une brûlure du 1er degré ?', c: ['Phlyctènes et douleur intense', 'Érythème douloureux, recoloration immédiate', 'Peau cartonnée insensible', 'Coloration blanche peu douloureuse'], r: 1, e: 'C\'est le coup de soleil ; guérison en 4-5 jours.' },
      { t: 'qcm', q: 'Quel est le signe caractéristique de la brûlure du 2e degré superficiel ?', c: ['Des phlyctènes larges avec une douleur intense', 'Une peau noire cartonnée', 'Une absence totale de douleur', 'Une simple rougeur sans cloque'], r: 0, e: 'Sous-sol bien vascularisé, cicatrisation en moins de 10 jours.' },
      { t: 'qcm', q: 'À la vitropression, une brûlure se recolore mais lentement. Quel degré ?', c: ['1er degré', '2e degré superficiel', '2e degré profond', '3e degré'], r: 2, e: 'Recoloration immédiate pour le 1er et le 2e superficiel, absente pour le 3e.' },
      { t: 'qcm', q: 'M. T. présente une brûlure blanchâtre, cartonnée, qu\'il ne sent pas quand on la touche. Quel degré ?', c: ['1er degré', '2e degré superficiel', '2e degré profond', '3e degré'], r: 3, e: 'Insensible, non vascularisée, vitropression négative : 3e degré, traitement chirurgical. L\'absence de douleur est un signe de gravité.' },
      { t: 'qcm', q: 'Degrés de brûlure : laquelle de ces propositions est FAUSSE ?', c: ['Le 2e degré superficiel cicatrise en moins de 10 jours sans séquelle', 'Le 2e degré profond engage le pronostic esthétique et fonctionnel', 'Le 3e degré est la brûlure la plus douloureuse', 'Le 1er degré guérit en 4 à 5 jours'], r: 2, e: 'Le 3e degré est insensible (terminaisons nerveuses détruites).' },
      { t: 'qcm', q: 'Selon la règle des 9, combien compte un membre inférieur entièrement brûlé chez l\'adulte ?', c: ['9 %', '18 %', '27 %', '36 %'], r: 1, e: '' },
      { t: 'qcm', q: 'Quelle surface représente la paume avec les doigts de la main du brûlé ?', c: ['0,5 %', '1 %', '5 %', '9 %'], r: 1, e: 'Pratique pour estimer les petites surfaces.' },
      { t: 'vf', q: 'Les brûlures du 1er degré sont comptées dans le pourcentage de surface brûlée.', r: false, e: 'Le 1er degré n\'est pas comptabilisé.' },
      { t: 'num', q: 'Un adulte est brûlé au 2e degré sur les deux membres inférieurs entiers. Quel pourcentage de surface brûlée selon la règle des 9 ?', r: 36, u: '%', e: '2 × 18 % = 36 %.' },
      { t: 'num', q: 'Un patient a 5 zones brûlées au 2e degré, chacune de la taille de sa paume avec les doigts. Quelle surface brûlée ?', r: 5, u: '%', e: '5 × 1 % = 5 %.' },
      { t: 'multi', q: 'Quelles situations imposent d\'orienter vers un centre des brûlés ?', c: ['Surface brûlée > 15-20 %', 'Surface > 10 % avec brûlures profondes', 'Surface < 10 % avec critères de gravité', 'Coup de soleil du dos', 'Brûlure du 2e degré superficiel de 2 % au bras chez un adulte sans autre facteur'], r: [0, 1, 2], e: '' },
      { t: 'multi', q: 'Quels sont des facteurs de gravité d\'une brûlure, quel que soit le degré ?', c: ['Atteinte du visage', 'Brûlure circulaire', 'Atteinte d\'une zone articulaire ou péri-orificielle', 'Traumatisme associé', 'Brûlure de l\'avant-bras de 1 % chez un adulte'], r: [0, 1, 2, 3], e: 'Aussi l\'âge, la surface et l\'agent vulnérant.' },
      { t: 'qcm', q: 'Dans les 48 premières heures d\'une brûlure grave, quel est le risque principal ?', c: ['L\'état de choc avec œdèmes massifs', 'La dénutrition', 'L\'infection de la greffe', 'Les cicatrices hypertrophiques'], r: 0, e: 'Fuite d\'ions et de protéines → hypovolémie et œdèmes.' },
      { t: 'qcm', q: 'Entre J2 et J6, pourquoi surveiller particulièrement la respiration et la diurèse ?', c: ['Risque d\'OAP à la résorption des œdèmes et d\'insuffisance rénale aiguë', 'Risque de dénutrition', 'Risque de rétraction cicatricielle', 'Risque de coup de soleil'], r: 0, e: 'Infection et dénutrition dominent plutôt de J7 à J21.' },
      { t: 'qcm', q: 'Quelles complications dominent entre J7 et J21 ?', c: ['Choc hypovolémique', 'Infection et dénutrition', 'OAP', 'Brûlure d\'inhalation'], r: 1, e: '' },
      { t: 'qcm', q: 'Quelle est la règle des 4 × 15 ?', c: ['Eau à 15 °C, à 15 cm, pendant 15 minutes, et appeler le 15', 'Glace pendant 15 minutes, 15 fois par jour', 'Eau à 15 °C pendant 1 h et 15 compresses', 'Pommade toutes les 15 minutes'], r: 0, e: '' },
      { t: 'qcm', q: 'Que faire en premier pour une brûlure thermique légère ?', c: ['Appliquer de la glace directement', 'Passer sous l\'eau froide pendant 15 minutes', 'Appliquer du beurre ou de l\'huile', 'Couvrir d\'un pansement sec sans refroidir'], r: 1, e: 'La glace et les corps gras sont à proscrire.' },
      { t: 'qcm', q: 'Quel pansement est le plus utilisé pour une brûlure superficielle ?', c: ['Pommade antiseptique seule', 'Alginate', 'Tulle gras', 'Hydrocellulaire'], r: 2, e: 'Pansement gras pour le 1er et le 2e degré superficiel.' },
      { t: 'qcm', q: 'Une brûlure du 2e degré profond n\'a pas cicatrisé après 3 semaines. Quelle suite ?', c: ['Poursuivre le tulle gras indéfiniment', 'Greffe de peau', 'Arrêter tout pansement', 'Application de glace'], r: 1, e: 'Guérison possible mais non sûre en 2-3 semaines ; sinon greffe.' },
      { t: 'qcm', q: 'Comment panser une brûlure circulaire du bras ?', c: ['Bande serrée circulaire', 'Compresses en longueur maintenues par un filet, sans bande', 'Film adhésif circulaire', 'Laisser à l\'air'], r: 1, e: 'Une bande circulaire ferait garrot avec l\'œdème ; le chirurgien peut faire des incisions de décharge.' },
      { t: 'qcm', q: 'Pour une brûlure des doigts, que faut-il faire ?', c: ['Panser tous les doigts ensemble', 'Séparer chaque doigt brûlé avec du tulle gras', 'Immobiliser le poing fermé', 'Ne rien mettre'], r: 1, e: 'Pour qu\'ils ne se collent pas entre eux.' },
      { t: 'qcm', q: 'Quel pansement recouvre la zone de prise de greffe ?', c: ['Un alginate', 'Un hydrogel', 'Un film polyuréthane', 'Un pansement au charbon'], r: 0, e: 'Il limite le saignement et le risque infectieux ; il reste jusqu\'à ce qu\'il tombe.' },
      { t: 'multi', q: 'Quels facteurs liés au patient retardent la cicatrisation ?', c: ['Dénutrition (protéines, zinc)', 'Diabète', 'Tabac', 'Corticothérapie ou AINS', 'Hydratation correcte de la peau'], r: [0, 1, 2, 3], e: '' },
      { t: 'vf', q: 'En cas de retard de cicatrisation, on change d\'abord le type de pansement avant de chercher les causes.', r: false, e: 'Il faut d\'abord rechercher et corriger les facteurs de retard.' },
      { t: 'qcm', q: 'Quelle est la différence entre pansement primaire et secondaire ?', c: ['Le primaire est au contact de la plaie, le secondaire le recouvre', 'Le primaire est stérile, le secondaire non', 'Le secondaire est posé en premier', 'Aucune'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel pansement est contre-indiqué sur une plaie très exsudative ?', c: ['Hydrofibre', 'Super absorbant', 'Tulle gras', 'Hydrocellulaire'], r: 2, e: 'Le tulle gras convient au bourgeonnement et à l\'épithélialisation, pas aux plaies exsudatives.' },
      { t: 'qcm', q: 'Laquelle de ces consignes est FAUSSE ?', c: ['L\'alginate s\'humidifie au sérum physiologique', 'L\'hydrofibre s\'applique sans l\'humidifier', 'L\'hydrocellulaire s\'humidifie avant de l\'appliquer', 'L\'alginate ne s\'associe pas à une pommade'], r: 2, e: 'On ne mouille pas un hydrocellulaire et on n\'y associe pas d\'antiseptique.' },
      { t: 'qcm', q: 'Quel pansement choisir pour une plaie qui saigne (prise de greffe) ?', c: ['Alginate', 'Hydrogel', 'Charbon', 'Hydrocolloïde'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel pansement ramollit une nécrose pour préparer la détersion mécanique ?', c: ['Hydrogel', 'Alginate', 'Super absorbant', 'Film polyuréthane'], r: 0, e: 'En couche épaisse, laissé 48 à 72 h.' },
      { t: 'qcm', q: 'Pour une plaie malodorante, quel pansement est indiqué ?', c: ['Pansement au charbon', 'Tulle gras', 'Hydrocolloïde', 'Film transparent'], r: 0, e: '' },
      { t: 'multi', q: 'Plaie de pied diabétique avec fibrine humide et exsudats : comment retirer la fibrine ?', c: ['Détersion mécanique', 'Hydrogel', 'Pansement hydrodétersif', 'Interface (tulle)', 'Hydrofibre'], r: [0, 2, 4], e: 'Réponse du cours : l\'hydrogel est pour les plaies sèches (il apporte de l\'eau) et l\'interface ne déterge pas.' },
      { t: 'multi', q: 'Ulcère de jambe propre, bourgeonnant, peu exsudatif : quel pansement primaire jusqu\'à cicatrisation ?', c: ['Alginate', 'Hydrogel', 'Interface', 'Hydrocellulaire', 'Super absorbant'], r: [2, 3], e: 'Réponse du cours. L\'alginate et le super absorbant visent les plaies exsudatives ou qui saignent.' },
      { t: 'qcm', q: 'Jusqu\'à combien de temps maximum laisse-t-on une hydrofibre en place ?', c: ['24 h', '3 jours', '7 jours', '15 jours'], r: 1, e: '' },
      { t: 'qcm', q: 'Comment poser un hydrocolloïde ?', c: ['Bord à bord avec la plaie, froid', 'En débordant de 3 cm, chauffé entre les mains, angles arrondis', 'Découpé en bandes', 'Humidifié au sérum'], r: 1, e: '' },
      { t: 'qcm', q: 'Que permet la surveillance des plaies dans le cadre légal ?', c: ['Elle relève du rôle propre infirmier', 'Elle nécessite toujours une prescription', 'Elle est réservée au médecin', 'Elle est interdite à l\'IDE'], r: 0, e: 'Décret 2004-802.' },
      { t: 'vf', q: 'L\'IDE peut renouveler à l\'identique une ordonnance de pansements et en prescrire.', r: true, e: 'Arrêté de 2007 puis autonomie accrue en 2026 ; collaboration médicale en cas d\'aggravation.' },
      { t: 'multi', q: 'Quels conseils de prévention des brûlures solaires donne le cours ?', c: ['Pas d\'exposition entre 12 h et 16 h', 'Crème indice 50+ renouvelée toutes les 2 h', 'Vêtements anti-UV', 'Crème indice 15 une fois le matin'], r: [0, 1, 2], e: '' }
    ],
    ouvertes: [
      { q: 'Décris les différents degrés de brûlure et la façon de les distinguer.', attendu: '1er degré : épiderme, érythème douloureux, ± œdème, recoloration immédiate, guérison en 4-5 jours. 2e degré superficiel : jonction dermo-épidermique, phlyctènes, douleur intense, sous-sol bien vascularisé, cicatrisation < 10 jours sans séquelle. 2e degré profond : derme, couleur irrégulière, peu douloureux, recoloration retardée, saignement tardif, pronostic cicatriciel engagé, greffe si pas de cicatrisation en 3 semaines. 3e degré : épiderme et derme détruits, blanc ou noir, cartonné, insensible, vitropression négative, chirurgie.', cles: ['érythème', 'phlyctènes', 'douleur intense', 'recoloration retardée', 'insensible', 'cartonné', 'vitropression', 'greffe'] },
      { q: 'Quels sont les éléments de surveillance et de soins infirmiers chez un grand brûlé dans les premiers jours ?', attendu: 'Évaluer et traiter la douleur dès le début (EN, faciès, agitation), antalgiques et MEOPA, pansements sous analgésie. Surveiller les constantes : dans les 48 premières heures, état de choc (TA, FC) et œdèmes, détresse respiratoire si inhalation ; entre J2 et J6, OAP à la résorption des œdèmes et insuffisance rénale (diurèse), glycémie, température ; puis infection et dénutrition. Soins locaux adaptés au degré, pas de pansement circulaire, doigts séparés, surveillance des signes d\'infection. Orientation en centre des brûlés selon la surface et les critères de gravité.', cles: ['douleur', 'MEOPA', 'état de choc', 'œdèmes', 'OAP', 'diurèse', 'insuffisance rénale', 'infection', 'dénutrition', 'centre des brûlés'] }
    ]
  });

  /* ===================== 12 — Peau (3/4) : infections cutanées bactériennes ===================== */
  IFSI.ifsi({ id: 'e-b1c2-infections-bacteriennes-peau', chapitre: CH, nom: 'Infections bactériennes de la peau', icone: '🩹', couleur: '#bc6c25', lieu: 'Dermatologie',
    sources: ['Infections cutanées prévalentes (Dr Zagala)'],
    fiche: [
      'Flore commensale protectrice ; une infection survient si la barrière est rompue (plaie, macération, grattage, rasage) ou si l\'immunité baisse.',
      'C\'est la profondeur qui fait la gravité : épiderme (impétigo, folliculite), derme (furoncle, abcès, ecthyma), hypoderme (érysipèle, fasciite nécrosante).',
      'Deux germes : Staphylococcus aureus (portage > 30 %, nez, aisselles ; manuporté) et streptocoque du groupe A (érysipèle).',
      'Précautions standard toujours : friction hydro-alcoolique, gants au contact des lésions, ne pas percer ni presser. Précautions contact : impétigo, gale, herpès, zona localisé, mycoses.',
      'Folliculite : pustule centrée par un poil ; eau et savon, arrêt du rasage, pas d\'antibiotique.',
      'Furoncle : nodule rouge, chaud, douloureux qui élimine un bourbillon ; ne pas manipuler ; pas d\'antibiotique si isolé.',
      'Furoncle du visage + fièvre : avis médical le jour même (staphylococcie maligne de la face).',
      'Abcès : collection fluctuante ; le traitement est le drainage, un antibiotique seul ne guérit pas.',
      'Impétigo : enfant, très contagieux, croûtes jaunes « mélicériques » autour du nez et de la bouche, sans fièvre.',
      'Impétigo ≤ 6 lésions et ≤ 2 % : mupirocine locale 5 jours ; éviction 3 jours après le début du traitement si les lésions ne peuvent pas être couvertes.',
      'Érysipèle : « grosse jambe rouge aiguë fébrile » à streptocoque ; amoxicilline 7 jours ; tracer le contour, regarder entre les orteils, surélever.',
      'Érysipèle : paracétamol, JAMAIS d\'AINS (risque de forme nécrosante). Amélioration attendue en 48-72 h.',
      'Gravité : sepsis (qSOFA ≥ 2), extension rapide, douleur disproportionnée, nécrose (noir), cyanose (bleu), crépitation, hypoesthésie.'
    ],
    fiche_complete: {
      essentiel: [
        'La <b>profondeur</b> de l\'atteinte fait la gravité.',
        'Furoncle : <b>ne pas manipuler</b> ; furoncle centro-facial fébrile = <b>avis médical le jour même</b>.',
        'Abcès = <b>drainage</b> ; impétigo simple = <b>mupirocine locale 5 jours</b>.',
        'Érysipèle : amoxicilline, contour tracé et daté, porte d\'entrée entre les orteils, <b>pas d\'AINS</b>.'
      ],
      sections: [
        { h: 'Peau et micro-organismes', l: ['Flore commensale protectrice : S. epidermidis, corynébactéries.', 'Germes saprophytes pouvant devenir pathogènes : S. aureus, streptocoques, P. aeruginosa, Malassezia, Candida.', 'Infection si rupture de barrière (plaie, macération, grattage, rasage) ou perte du contrôle immunitaire.'],
          tab: { h: ['Niveau', 'Infections', 'Caractère'], r: [
            ['Épiderme', 'Impétigo, folliculite, dermatophytoses, candidoses', 'Superficiel, contagieux, bénin, soins locaux'],
            ['Derme', 'Furoncle, abcès, ecthyma', 'Profond : collection, nécrose, drainage'],
            ['Hypoderme', 'Érysipèle (DHBNN), fasciite nécrosante', 'Très profond : fièvre, risque vital']] } },
        { h: 'Évoquer une infection et se protéger', l: ['Installation rapide ou extension centrifuge ; 4 signes inflammatoires : rougeur, chaleur, douleur, œdème.', 'Lésions évocatrices : pustule, vésicule, croûte jaunâtre, pus.', 'Contexte : fièvre, cas dans l\'entourage ou la collectivité, voyage ; terrain : porte d\'entrée, macération, diabète, immunodépression.', 'Toujours : hygiène des mains par friction, gants pour tout contact avec une lésion ou du pus, ne pas manipuler, linge et matériel individuels.', 'Contact : impétigo, gale, herpès, zona localisé, mycoses. Air + contact : varicelle, zona disséminé ou de l\'immunodéprimé.', 'Signalement à l\'équipe d\'hygiène dès qu\'un cas groupé est suspecté.'] },
        { h: 'Les deux bactéries', tab: { h: ['', 'Staphylococcus aureus', 'Streptocoque du groupe A (S. pyogenes)'], r: [
          ['Aspect', 'Cocci Gram + en amas', 'Cocci Gram + en chaînettes'],
          ['Portage', 'Fréquent (> 30 %) : nez, oreilles, aisselles, périnée ; transmission manuportée', 'Pharyngé et cutané possible ; surtout pathogène'],
          ['Infections', 'Folliculite, furoncle, abcès, impétigo', 'Impétigo creusant (ecthyma), érysipèle, angine, pneumonie'],
          ['Toxines', 'Exfoliatines (décollement), leucocidine de Panton-Valentine (nécrose), entérotoxine', '—']] } },
        { h: 'Folliculite et furoncle', l: ['Folliculite : papulo-pustule centrée par un poil, peu douloureuse ; favorisée par rasage, macération, pansements occlusifs, eau chaude stagnante (spa : Pseudomonas) ; guérit en quelques jours ; eau et savon, arrêt du rasage, pas d\'antibiotique. Sycosis = folliculite étendue de la barbe.', 'Furoncle : folliculite profonde nécrosante ; nodule rouge, chaud, douloureux, qui élimine un bourbillon en 5 à 10 jours.', 'Anthrax : agglomérat de furoncles avec fièvre et adénopathie. Furonculose : récidives → chercher diabète, portage nasal, leucocidine.', 'Prise en charge : ne pas manipuler (dissémine le staphylocoque), incision si gros, pansement, hygiène ; pas d\'antibiotique pour un furoncle isolé.', 'Antibiotique (clindamycine ou pristinamycine) si anthrax, lésions multiples, fièvre, dermohypodermite autour, ou furonculose ; prélever avant.', 'Furoncle centro-facial + fièvre : risque de staphylococcie maligne de la face (thrombophlébite du sinus caverneux) → avis médical le jour même.'] },
        { h: 'Abcès', l: ['Collection de pus dans le derme ou l\'hypoderme.', 'Tuméfaction rouge, chaude, très douloureuse, FLUCTUANTE : la fluctuation signe la collection.', 'Traitement : drainage chirurgical ; l\'antibiotique seul ne guérit pas.', 'Antibiotique ensuite pour prévenir une récidive précoce ; méchage, pansement, surveillance.'] },
        { h: 'Impétigo', l: ['Infection superficielle très contagieuse ; S. aureus ± streptocoque A.', 'Enfant, collectivité, été ; auto-inoculation par grattage.', 'Vésiculo-bulle fugace → érosion → croûte jaune « mélicérique » (couleur miel).', 'Autour du nez et de la bouche, mains, cuir chevelu ; pas de fièvre.', 'Formes : bulleux (exfoliatines), ecthyma (creusant, streptocoque, souvent au retour des tropiques), épidermolyse staphylococcique aiguë (décollement « en linge mouillé »).'],
          tab: { h: ['Forme', 'Traitement'], r: [
            ['Simple : ≤ 6 lésions et ≤ 2 % de surface', 'Mupirocine pommade 2 à 3 fois par jour pendant 5 jours'],
            ['Grave : > 6 lésions, > 2 %, extension rapide, ecthyma', 'Antibiotique par voie générale (après prélèvement)'],
            ['Toujours', 'Eau et savon 1 à 2 fois/j, ramollir puis retirer les croûtes, ongles courts, linge et gant individuels ; antiseptiques non recommandés en routine']] },
          note: 'Éviction : 3 jours après le début du traitement si les lésions ne peuvent pas être couvertes ; lésions couvertes par un pansement = pas d\'éviction. Chercher d\'autres cas dans la fratrie et la collectivité.' },
        { h: 'Érysipèle (dermohypodermite bactérienne non nécrosante)', l: ['Streptocoque du groupe A (80 %).', '« Grosse jambe rouge aiguë fébrile », début brutal ; fièvre ± frissons, souvent avant les signes cutanés.', 'Placard inflammatoire bien limité, chaud, douloureux, ± bourrelet ; adénite, lymphangite possibles ; parfois au visage.', 'Porte d\'entrée la plus fréquente : intertrigo interorteil (toujours regarder entre les orteils) ; aussi plaie, ulcère, piqûre, fissure du talon.', 'Terrain : insuffisance veineuse, lymphœdème, obésité, antécédent d\'érysipèle.'] },
        { h: 'Signes de gravité', l: ['Sepsis ou choc toxique ; qSOFA : FR > 22/min, troubles de conscience, PAS ≤ 100 mmHg ; 2 critères sur 3 = avis médical immédiat.', 'Extension rapide en quelques heures, douleur très intense « disproportionnée », impotence.', 'Nécrose (noir), atteinte vasculaire (bleu, lividités), hypo- ou anesthésie, induration qui dépasse l\'érythème (fascia), crépitation (anaérobies).', 'Aggravation à 24-48 h malgré l\'antibiotique.'],
          note: 'Bulles, phlyctènes et purpura ne sont PAS des signes de gravité d\'une dermohypodermite.' },
        { h: 'Prise en charge de l\'érysipèle', l: ['Amoxicilline pendant 7 jours ; amélioration attendue en 48 à 72 h.', 'Tracer le contour au feutre et dater pour suivre l\'extension.', 'Repos, membre surélevé, puis contention veineuse dès que la douleur le permet (prévient les récidives).', 'Traiter la porte d\'entrée, sinon récidive.', 'Antalgie : paracétamol, voire morphiniques ; jamais d\'AINS ni d\'aspirine (masquent l\'aggravation, favorisent la nécrose).', 'Surveiller température et extension ; alerter si douleur disproportionnée ou progression.'] }
      ],
      chiffres: [['> 30 %', 'portage de S. aureus'], ['5 à 10 j', 'évolution d\'un furoncle vers le bourbillon'], ['≤ 6 lésions et ≤ 2 %', 'impétigo traité localement'], ['5 jours', 'mupirocine dans l\'impétigo'], ['3 jours', 'éviction après début du traitement si lésions non couvertes'], ['80 %', 'érysipèles à streptocoque A'], ['7 jours', 'amoxicilline dans l\'érysipèle'], ['48-72 h', 'délai d\'amélioration attendu'], ['FR > 22, PAS ≤ 100', 'critères qSOFA']],
      pieges: [
        'Antibiotique pour un furoncle isolé : non, soins locaux.',
        'Antibiotique seul pour un abcès : non, il faut drainer.',
        'AINS dans un érysipèle : contre-indiqués.',
        'Bulles et purpura ne sont pas des signes de gravité d\'un érysipèle ; la douleur disproportionnée, oui.',
        'Impétigo : pas de fièvre ; érysipèle : fièvre souvent avant les signes cutanés.',
        'Antiseptiques : pas en routine dans l\'impétigo ; l\'eau et le savon suffisent.'
      ],
      cas: [
        { t: 'Mme D., 68 ans, obèse, insuffisante veineuse : jambe rouge, chaude, tendue, 39 °C ; elle réclame de l\'ibuprofène.', r: ['Paracétamol, et signaler que les AINS sont contre-indiqués.', 'Tracer le contour et dater, regarder entre les orteils, surélever le membre.', 'Surveiller température et extension ; alerter si douleur disproportionnée ou progression.'] },
        { t: 'Mme L., 22 ans, lésion inflammatoire de l\'aile du nez, 38,5 °C, demande qu\'on « perce le bouton ».', r: ['Ne pas manipuler.', 'Avis médical le jour même : furoncle centro-facial fébrile, risque de staphylococcie maligne de la face.'] }
      ],
      retenir: ['Profondeur = gravité.', 'Staphylocoque : folliculite, furoncle, abcès, impétigo ; streptocoque : érysipèle.', 'Ne pas manipuler un furoncle ; drainer un abcès.', 'Impétigo : mupirocine si forme simple, éviction 3 jours si lésions non couvertes.', 'Érysipèle : amoxicilline 7 j, porte d\'entrée, contention, pas d\'AINS.'],
      doutes: ['Dans le quiz 1 du cours, la patiente « Mme L. » est ensuite désignée par « il » : coquille sans conséquence.']
    },
    questions: [
      { t: 'multi', q: 'Quelles situations favorisent une infection cutanée ?', c: ['Plaie', 'Macération', 'Grattage', 'Rasage', 'Flore commensale intacte'], r: [0, 1, 2, 3], e: 'La flore commensale est au contraire protectrice.' },
      { t: 'qcm', q: 'Selon le cours, qu\'est-ce qui fait la gravité d\'une infection cutanée ?', c: ['La couleur', 'La profondeur de l\'atteinte', 'Le nombre de poils', 'L\'âge de la lésion'], r: 1, e: 'Épiderme bénin, hypoderme = risque vital.' },
      { t: 'qcm', q: 'À quel niveau se situe l\'érysipèle ?', c: ['Épiderme', 'Derme seul', 'Hypoderme', 'Follicule pileux'], r: 2, e: 'C\'est une dermohypodermite.' },
      { t: 'qcm', q: 'Quel est le portage de Staphylococcus aureus dans la population ?', c: ['< 1 %', '> 30 %', '100 %', '5 %'], r: 1, e: 'Nez, oreilles, aisselles, périnée ; transmission manuportée.' },
      { t: 'qcm', q: 'Quelle bactérie est en cause dans 80 % des érysipèles ?', c: ['Staphylococcus aureus', 'Streptocoque du groupe A', 'Pseudomonas aeruginosa', 'Staphylococcus epidermidis'], r: 1, e: '' },
      { t: 'qcm', q: 'Quelle toxine staphylococcique provoque un décollement cutané ?', c: ['Les exfoliatines', 'La leucocidine de Panton-Valentine', 'L\'entérotoxine', 'La toxine tétanique'], r: 0, e: 'La leucocidine donne des nécroses ; l\'entérotoxine, des toxi-infections alimentaires.' },
      { t: 'multi', q: 'Pour quelles infections met-on en place des précautions CONTACT seules ?', c: ['Impétigo', 'Gale', 'Zona localisé de l\'immunocompétent', 'Varicelle', 'Mycoses'], r: [0, 1, 2, 4], e: 'La varicelle demande AIR + CONTACT.' },
      { t: 'qcm', q: 'Quel est le traitement d\'une folliculite superficielle ?', c: ['Amoxicilline 7 jours', 'Eau et savon, arrêt temporaire du rasage, pas d\'antibiotique', 'Drainage chirurgical', 'Dermocorticoïde'], r: 1, e: 'Guérison spontanée en quelques jours le plus souvent.' },
      { t: 'qcm', q: 'Une folliculite apparue après un bain en spa fait évoquer quel germe ?', c: ['Pseudomonas aeruginosa', 'Streptocoque A', 'Candida', 'HPV'], r: 0, e: 'Il faut alors identifier et prélever.' },
      { t: 'qcm', q: 'Comment évolue spontanément un furoncle ?', c: ['En 5 à 10 jours vers l\'élimination d\'un bourbillon', 'En 24 h sans trace', 'Vers une bulle hémorragique', 'Vers une kératose'], r: 0, e: '' },
      { t: 'qcm', q: 'Quelle est la différence entre anthrax et furonculose ?', c: ['L\'anthrax est un agglomérat de furoncles ; la furonculose, des récidives dans le temps', 'Ce sont des synonymes', 'La furonculose est un abcès', 'L\'anthrax est une infection virale'], r: 0, e: 'La furonculose fait rechercher diabète, portage nasal, leucocidine.' },
      { t: 'vf', q: 'Un furoncle isolé sans fièvre se traite par antibiotique par voie générale.', r: false, e: 'Soins locaux et pansement ; antibiotique seulement si anthrax, lésions multiples, fièvre ou dermohypodermite.' },
      { t: 'multi', q: 'Quand un furoncle justifie-t-il un antibiotique par voie générale ?', c: ['Anthrax', 'Lésions multiples', 'Fièvre', 'Dermohypodermite autour', 'Furoncle isolé de la cuisse sans fièvre'], r: [0, 1, 2, 3], e: 'Clindamycine ou pristinamycine, après prélèvement.' },
      { t: 'qcm', q: 'Mme L., 22 ans, a une lésion inflammatoire de l\'aile du nez et 38,5 °C. Elle te demande de percer le bouton. Que fais-tu ?', c: ['Je perce pour évacuer le pus puis j\'applique un antiseptique', 'J\'applique un antiseptique et je conseille une surveillance à domicile', 'Je ne manipule pas et je demande un avis médical le jour même', 'Je mets de la glace et j\'attends'], r: 2, e: 'Localisation centro-faciale + fièvre : risque de staphylococcie maligne de la face (thrombophlébite du sinus caverneux).' },
      { t: 'qcm', q: 'Quel est le signe clé d\'un abcès ?', c: ['La fluctuation au toucher', 'La croûte jaune', 'Le prurit nocturne', 'La vitropression positive'], r: 0, e: 'Elle signe la collection.' },
      { t: 'qcm', q: 'Quel est le traitement d\'un abcès cutané ?', c: ['Un antibiotique seul', 'Le drainage chirurgical', 'Un dermocorticoïde', 'Une pommade antifongique'], r: 1, e: 'L\'antibiotique seul ne guérit pas un abcès ; il vient après pour prévenir la récidive.' },
      { t: 'qcm', q: 'Quel est l\'aspect typique de l\'impétigo ?', c: ['Croûtes jaunes couleur miel autour du nez et de la bouche', 'Plaque rouge bien limitée de la jambe avec fièvre', 'Vésicules en bouquet sur une lèvre', 'Plaque annulaire à bordure active'], r: 0, e: 'Croûtes « mélicériques ».' },
      { t: 'vf', q: 'L\'impétigo s\'accompagne habituellement d\'une fièvre élevée.', r: false, e: 'Pas de fièvre : l\'état général est conservé.' },
      { t: 'qcm', q: 'Quels critères définissent un impétigo « simple » traité localement ?', c: ['≤ 6 lésions et ≤ 2 % de la surface corporelle', '≤ 10 lésions et ≤ 5 %', '≤ 3 lésions et ≤ 1 %', 'Toute forme sans fièvre'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel est le traitement d\'un impétigo simple ?', c: ['Mupirocine pommade 2 à 3 fois/j pendant 5 jours', 'Amoxicilline IV 7 jours', 'Antiseptique seul 1 mois', 'Dermocorticoïde 10 jours'], r: 0, e: '' },
      { t: 'multi', q: 'Quels soins locaux dans l\'impétigo ?', c: ['Lavage à l\'eau et au savon 1 à 2 fois par jour', 'Ramollir puis retirer les croûtes', 'Ongles coupés courts', 'Linge et gant individuels', 'Antiseptique systématique plusieurs fois par jour'], r: [0, 1, 2, 3], e: 'Les antiseptiques ne sont pas recommandés en routine.' },
      { t: 'qcm', q: 'Léo, 16 ans, judoka, a quelques croûtes jaunes sur la joue sans fièvre. Peut-il reprendre le judo demain ?', c: ['Oui, sans condition, ce n\'est pas contagieux', 'Non : éviction 3 jours après le début du traitement si les lésions ne sont pas couvertes', 'Non : éviction jusqu\'à cicatrisation complète', 'Oui s\'il prend un antibiotique oral'], r: 1, e: 'Le judo empêche de couvrir les lésions de façon fiable ; impétigo très contagieux.' },
      { t: 'qcm', q: 'Qu\'est-ce que l\'ecthyma ?', c: ['Une forme creusante et ulcérée d\'impétigo', 'Une mycose', 'Un furoncle de la barbe', 'Une verrue'], r: 0, e: 'Souvent à streptocoque, sur terrain fragilisé.' },
      { t: 'qcm', q: 'Quel est le tableau typique de l\'érysipèle ?', c: ['« Grosse jambe rouge aiguë fébrile », début brutal', 'Croûtes jaunes péri-orificielles sans fièvre', 'Prurit nocturne familial', 'Plaque d\'alopécie'], r: 0, e: 'La fièvre précède souvent les signes cutanés.' },
      { t: 'qcm', q: 'Quelle est la porte d\'entrée la plus fréquente d\'un érysipèle de jambe ?', c: ['L\'intertrigo interorteil', 'Une piqûre de moustique', 'Un ongle incarné', 'Une verrue'], r: 0, e: 'Il faut toujours regarder entre les orteils.' },
      { t: 'qcm', q: 'Mme D., 68 ans, a un érysipèle fébrile et réclame de l\'ibuprofène. Que fais-tu ?', c: ['Je donne l\'ibuprofène, la douleur est inflammatoire', 'Je donne du paracétamol et je signale que les AINS sont contre-indiqués', 'Je ne donne rien jusqu\'au lendemain', 'Je donne de l\'aspirine à la place'], r: 1, e: 'AINS et aspirine masquent l\'aggravation et favorisent une forme nécrosante.' },
      { t: 'multi', q: 'Quels sont les 4 gestes infirmiers devant un érysipèle ?', c: ['Tracer le contour au feutre et dater', 'Regarder entre les orteils', 'Surélever le membre', 'Surveiller température et extension', 'Poser une bande serrée dès le 1er jour'], r: [0, 1, 2, 3], e: 'La contention vient ensuite, dès que la douleur le permet.' },
      { t: 'qcm', q: 'Quel antibiotique et quelle durée pour un érysipèle ?', c: ['Amoxicilline 7 jours', 'Mupirocine 5 jours', 'Clindamycine 1 jour', 'Fluconazole 14 jours'], r: 0, e: '' },
      { t: 'qcm', q: 'Dans quel délai attend-on une amélioration d\'un érysipèle sous antibiotique ?', c: ['6 heures', '48 à 72 heures', '7 jours', '3 semaines'], r: 1, e: 'Aggravation à 24-48 h malgré le traitement = signe de gravité.' },
      { t: 'multi', q: 'Lesquels sont des signes de gravité d\'une dermohypodermite ?', c: ['Douleur disproportionnée', 'Taches cyaniques ou lividités', 'Crépitation sous la peau', 'Bulles', 'Induration qui dépasse l\'érythème'], r: [0, 1, 2, 4], e: 'Les bulles et le purpura ne sont pas des signes de gravité.' },
      { t: 'qcm', q: 'Laquelle de ces propositions est FAUSSE à propos de l\'érysipèle ?', c: ['La contention veineuse prévient les récidives', 'Ne pas traiter la porte d\'entrée expose à la récidive', 'L\'apparition de bulles impose une chirurgie en urgence', 'Il faut surélever le membre'], r: 2, e: 'Les bulles ne sont pas un signe de gravité ; ce sont nécrose, cyanose, crépitation, douleur disproportionnée.' },
      { t: 'multi', q: 'Quels sont les critères du qSOFA ?', c: ['FR > 22/min', 'Troubles de la conscience', 'PAS ≤ 100 mmHg', 'Température > 38 °C', 'FC > 100/min'], r: [0, 1, 2], e: '2 critères sur 3 : suspicion de sepsis, avis médical immédiat.' },
      { t: 'qcm', q: 'Combien de critères qSOFA font suspecter un sepsis ?', c: ['1 sur 3', '2 sur 3', '3 sur 3 obligatoirement', '4 sur 5'], r: 1, e: '' },
      { t: 'multi', q: 'Quels terrains favorisent l\'érysipèle ?', c: ['Insuffisance veineuse', 'Lymphœdème', 'Obésité', 'Antécédent d\'érysipèle', 'Jeune âge en bonne santé'], r: [0, 1, 2, 3], e: '' },
      { t: 'qcm', q: 'Avant une antibiothérapie générale pour un impétigo grave ou une furonculose, que faut-il faire ?', c: ['Un prélèvement pour identification et antibiogramme', 'Une biopsie cutanée', 'Un scotch-test', 'Rien'], r: 0, e: '' }
    ],
    ouvertes: [
      { q: 'Quelle prise en charge infirmière pour un patient hospitalisé pour un érysipèle de jambe ?', attendu: 'Administrer l\'amoxicilline prescrite (7 jours) et évaluer l\'efficacité à 48-72 h. Tracer le contour du placard au feutre et le dater pour suivre l\'extension. Chercher la porte d\'entrée, surtout un intertrigo entre les orteils, et la faire traiter. Repos, membre surélevé, puis contention veineuse dès que la douleur le permet. Antalgie par paracétamol (voire morphiniques), jamais d\'AINS ni d\'aspirine. Surveiller température, extension, douleur ; alerter si signes de gravité : sepsis (qSOFA), douleur disproportionnée, nécrose, cyanose, crépitation, aggravation malgré le traitement.', cles: ['amoxicilline', '48-72 h', 'tracer le contour', 'porte d\'entrée', 'entre les orteils', 'surélever', 'contention', 'paracétamol', 'pas d\'AINS', 'signes de gravité'] },
      { q: 'Compare la prise en charge d\'une folliculite, d\'un furoncle et d\'un abcès.', attendu: 'Folliculite : infection superficielle du follicule, pustule centrée par un poil ; eau et savon, arrêt du rasage, pas d\'antibiotique. Furoncle : folliculite profonde nécrosante, nodule qui élimine un bourbillon ; ne pas manipuler, incision si gros, pansement, hygiène ; pas d\'antibiotique si isolé, antibiotique si anthrax, lésions multiples, fièvre ou dermohypodermite ; avis urgent si visage + fièvre. Abcès : collection fluctuante ; traitement par drainage chirurgical, l\'antibiotique seul ne guérit pas ; méchage, pansement, surveillance de la récidive.', cles: ['poil', 'pas d\'antibiotique', 'bourbillon', 'ne pas manipuler', 'visage', 'fluctuant', 'drainage', 'méchage'] }
    ]
  });

  /* ===================== 12 — Peau (4/4) : herpès, varicelle, zona, mycoses, gale ===================== */
  IFSI.ifsi({ id: 'e-b1c2-virus-mycoses-gale', chapitre: CH, nom: 'Herpès, zona, mycoses et gale', icone: '🪲', couleur: '#bc6c25', lieu: 'Dermatologie',
    sources: ['Infections cutanées prévalentes (Dr Zagala)'],
    fiche: [
      'HSV et VZV restent à vie dans un ganglion nerveux sensitif et peuvent se réveiller (fièvre, soleil, règles, stress, immunodépression).',
      'Herpès : bouquet de vésicules ombiliquées → érosions → croûtes ; récurrence au même endroit, précédée de picotements 6 à 24 h avant.',
      'Herpès grave : Kaposi-Juliusberg (sur eczéma, aciclovir IV), herpès néonatal, immunodéprimé, kératite (jamais de corticoïde local).',
      'Varicelle : primo-infection VZV, très contagieuse, incubation ≈ 14 jours, contagieuse de 2 jours avant l\'éruption jusqu\'aux croûtes ; lésions d\'âges différents.',
      'Varicelle : paracétamol seulement ; PAS d\'aspirine (syndrome de Reye), PAS d\'AINS (fasciite nécrosante). Précautions AIR + CONTACT.',
      'Soignant non immunisé ou enceinte : ne prend pas en charge une varicelle.',
      'Zona : réactivation du VZV, éruption unilatérale sur un territoire nerveux ; douleur avant l\'éruption ; surtout après 50 ans.',
      'Zona : antiviral dans les 72 h si > 50 ans, zona ophtalmique ou immunodépression ; précautions contact (air + contact si disséminé ou immunodéprimé).',
      'Dermatophytes : viennent de l\'extérieur (homme, animal, sol), jamais les muqueuses, bordure active ; Candida : endogène, muqueuses, pli rouge vernissé.',
      'Tinea incognita : dermatophytie masquée par un dermocorticoïde. Toujours prélever avant un antifongique par voie générale.',
      'Mycoses : bien sécher les plis, antifongique local 2 à 4 semaines, poursuivre 1 à 2 semaines après la guérison apparente.',
      'Gale : sarcopte ; contact cutané prolongé ; incubation 3 semaines ; prurit nocturne épargnant le visage ; prurit dans l\'entourage.',
      'Gale hyperkératosique : croûtes épaisses, peu de prurit, extrêmement contagieuse (épidémies en EHPAD). Traitement : perméthrine J0 + J8 ou ivermectine, patient + contacts, linge à 60 °C.'
    ],
    fiche_complete: {
      essentiel: [
        'Varicelle : <b>AIR + CONTACT</b> ; zona localisé : <b>CONTACT</b> ; jusqu\'à ce que tout soit croûteux.',
        'Varicelle : <b>ni aspirine (Reye) ni AINS</b>, paracétamol seulement.',
        'Enfant atopique + vésicules fébriles = <b>Kaposi-Juliusberg</b> : aciclovir IV.',
        'Prurit nocturne de plusieurs personnes d\'un même lieu = <b>gale</b> jusqu\'à preuve du contraire.'
      ],
      sections: [
        { h: 'Herpès (HSV)', l: ['Primo-infection (souvent dans l\'enfance), latence à vie dans un ganglion sensitif, récurrences au même endroit.', 'Déclencheurs : fièvre, soleil, règles, stress, fatigue, immunodépression.', 'HSV-1 plutôt oral, HSV-2 plutôt génital, mais les deux sites sont possibles.', 'On ne guérit pas de l\'herpès : le traitement raccourcit la poussée.', 'Contagiosité maximale au stade de vésicules, mais aussi sans lésion visible.', 'Primo-infection : fébrile, douloureuse (gingivostomatite, vulvovaginite…). Récurrence : prodromes 6 à 24 h avant (picotement, brûlure), bouquet localisé, guérison en quelques jours.'] },
        { h: 'Herpès : situations graves et conduite', tab: { h: ['Situation', 'Conduite'], r: [
          ['Kaposi-Juliusberg (herpès sur dermatite atopique)', 'Urgence : hospitalisation, aciclovir IV, avis ophtalmo si visage'],
          ['Herpès néonatal (contamination à l\'accouchement)', 'Urgence vitale'],
          ['Immunodéprimé', 'Formes étendues, nécrotiques, chroniques'],
          ['Kératite herpétique', 'Jamais de corticoïde local, avis ophtalmologique']] },
          l: ['Traitement non systématique si forme bénigne, indispensable si forme grave.', 'Vaseline, ne pas percer les vésicules, pas de dermocorticoïde.', 'Précautions contact : gants, hygiène des mains, lésion protégée.', 'Ne pas embrasser un nourrisson, éviter le contact avec un eczémateux ou un immunodéprimé, ne pas porter la main à l\'œil.', 'Traitement au long cours possible si récurrences invalidantes.'] },
        { h: 'Varicelle', l: ['Primo-infection par le VZV, très contagieuse ; voie respiratoire et contact des vésicules ; incubation ≈ 14 jours.', 'Contagieuse de 2 jours avant l\'éruption jusqu\'à ce que tout soit croûteux.', 'Macule → vésicule « en goutte de rosée » → croûte, avec prurit ; lésions d\'âges différents ; cuir chevelu et muqueuses atteints.', 'Pas d\'aspirine (syndrome de Reye) ; pas d\'AINS (surinfection grave, fasciite nécrosante) ; paracétamol.', 'Complications : surinfection cutanée (la plus fréquente), pneumopathie, cérébellite.', 'Terrains à risque : adulte, femme enceinte, nouveau-né, immunodéprimé.', 'AIR + CONTACT : chambre seule, porte fermée, appareil de protection respiratoire, jusqu\'aux croûtes ; seuls les soignants immunisés ; soignantes enceintes non immunisées écartées.', 'Soins : douche ou bain tiède, savon doux, séchage en tamponnant, ongles courts, antihistaminique si le prurit empêche de dormir.'] },
        { h: 'Zona', l: ['Réactivation du VZV latent dans un ganglion sensitif.', 'Éruption unilatérale, limitée à un métamère, ne dépasse pas la ligne médiane.', 'La douleur précède souvent l\'éruption (brûlure, décharges).', 'Après 50 ans surtout ; chez un sujet jeune, chercher une immunodépression.', 'Zona ophtalmique (V1) : atteinte cornéenne possible → avis ophtalmo urgent.', 'Douleurs post-zostériennes fréquentes après 50 ans : traitement spécifique.', 'Antiviral dans les 72 h si > 50 ans, zona ophtalmique ou immunodépression.', 'Un zona peut transmettre la varicelle à un non-immunisé : CONTACT, lésions couvertes ; AIR + CONTACT si disséminé ou immunodéprimé.'] },
        { h: 'Dermatophytes ou Candida', tab: { h: ['', 'Dermatophytes', 'Candida'], r: [
          ['Origine', 'Extérieure : humaine, animale (chat, chien, rongeur), tellurique', 'Endogène : flore digestive et muqueuses'],
          ['Muqueuses', 'Jamais atteintes', 'Volontiers atteintes (muguet, perlèche)'],
          ['Aspect du pli', 'Sec, bordure active, centre plus clair, fond du pli respecté', 'Fond rouge vernissé, fissuré, enduit blanchâtre, pustules satellites'],
          ['Facteurs favorisants', 'Macération, sport, sols collectifs, animal', 'Diabète, antibiotiques, corticoïdes, humidité, obésité'],
          ['Pathogénicité', 'Toujours pathogènes', 'Levure saprophyte, pathogène si le terrain le permet']] } },
        { h: 'Dermatophyties', l: ['Kératinophiles : peau glabre, plis, cuir chevelu, ongles.', 'Anthropophiles (T. rubrum) : plis et ongles ; zoophiles (M. canis du chat) : peau glabre, teignes ; géophiles : plus rares.', 'Intertrigo interorteil (4e espace surtout) : fissure, desquamation, prurit.', 'Peau glabre : plaque annulaire à bordure active (« herpès circiné », sans rapport avec l\'herpès).', 'Tinea incognita : dermatophytie masquée par un dermocorticoïde, qui s\'étend et perd sa bordure → prélever.', 'Onychomycose : ongle épaissi, jauni, friable ; presque toujours avec un intertrigo ; moins d\'un ongle abîmé sur deux est mycosique (cause mécanique la plus fréquente, psoriasis…).', 'Teigne de l\'enfant : plaques d\'alopécie avec cheveux cassés courts ; parfois inflammatoire (kérion).'] },
        { h: 'Traiter une mycose', l: ['Sécher soigneusement chaque pli en tamponnant.', 'Antifongique local (imidazolé, ciclopiroxolamine, terbinafine) 2 à 4 semaines, poursuivi 1 à 2 semaines après la disparition des lésions.', 'Galénique : crème sur peau sèche, poudre dans les plis macérés, lotion pour le cuir chevelu.', 'Environnement : chaussettes en coton changées chaque jour et lavées à 60 °C, poudre dans les chaussures, pas de pieds nus en lieu collectif.', 'Pas de dermocorticoïde à l\'aveugle.', 'Voie générale seulement après confirmation mycologique : palmo-plantaire 4 semaines, ongle au moins 3 mois (plus aux pieds), teigne au moins 4 semaines avec traitement local.'] },
        { h: 'Gale', l: ['Sarcoptes scabiei : la femelle creuse un sillon dans la couche cornée et y pond.', 'Transmission directe surtout : contact cutané prolongé (> 15 min) en famille, couple, soins, collectivité ; indirecte rare (sauf formes profuses).', 'Incubation 3 semaines (1 à 3 jours si réinfestation).', 'Ce n\'est pas un manque d\'hygiène : ne pas culpabiliser.', 'Prurit diffus à recrudescence nocturne, épargnant visage et dos ; prurit dans l\'entourage = argument majeur.', 'Lésions spécifiques inconstantes : sillon, vésicule perlée, nodule scabieux.', 'Gale profuse (âgé, immunodéprimé, corticoïdes) ; gale hyperkératosique : croûtes épaisses des mains, pieds, cuir chevelu, prurit souvent absent, des millions de parasites, épidémies en EHPAD.'] },
        { h: 'Traiter la gale', tab: { h: ['', 'Modalités'], r: [
          ['Local', 'Perméthrine 5 % crème, J0 et J8, sur tout le corps y compris le cuir chevelu, laissée 8 h puis rincée'],
          ['Systémique', 'Ivermectine 200 µg/kg, pendant le repas, répétée à 7-14 jours'],
          ['Formes profuses ou hyperkératosiques', 'Les deux traitements'],
          ['Qui traiter', 'Le patient et les contacts intimes (même toit, partenaires), simultanément'],
          ['Environnement', 'Linge, draps, serviettes lavés ≥ 60 °C, ou 3 jours en isolement, ou 12-24 h en sac avec un scabicide']] },
          note: 'Cas groupés en collectivité : signalement immédiat à l\'équipe d\'hygiène, précautions contact, traitement simultané des résidents, du personnel et des familles.' }
      ],
      chiffres: [['6 à 24 h', 'prodromes avant une récurrence d\'herpès'], ['≈ 14 j', 'incubation de la varicelle'], ['2 jours', 'contagiosité avant l\'éruption de varicelle'], ['72 h', 'délai pour l\'antiviral du zona'], ['> 50 ans', 'âge de prédilection du zona'], ['2 à 4 sem', 'antifongique local (+ 1 à 2 sem après guérison)'], ['3 mois', 'minimum de traitement d\'une onychomycose matricielle'], ['3 sem', 'incubation de la gale'], ['> 15 min', 'contact cutané transmettant la gale'], ['J0 + J8', 'perméthrine 5 %'], ['200 µg/kg', 'ivermectine'], ['60 °C', 'lavage du linge (gale, chaussettes)']],
      pieges: [
        'Zona localisé : précautions CONTACT, pas AIR (sauf disséminé ou immunodéprimé).',
        '« Herpès circiné » = dermatophytie, pas un herpès.',
        'Dermocorticoïde sur une mycose : elle s\'étend et devient méconnaissable (tinea incognita).',
        'Dans la gale hyperkératosique, le patient ne se gratte souvent pas, mais c\'est le plus contagieux.',
        'Kératite herpétique : jamais de corticoïde local.',
        'Tout ongle abîmé n\'est pas une mycose : prélever avant de traiter.'
      ],
      cas: [{ t: 'EHPAD : en 3 semaines, 4 résidents et 2 soignants ont un prurit nocturne ; une résidente grabataire a des croûtes épaisses des mains et des pieds sans se gratter.', r: ['Gale jusqu\'à preuve du contraire.', 'La résidente aux croûtes (gale hyperkératosique) est la plus contagieuse.', 'Signalement immédiat à l\'équipe d\'hygiène, précautions contact.', 'Traitement simultané des résidents, du personnel et des familles ; traitement du linge et de l\'environnement.'] }],
      retenir: ['HSV, VZV : latence à vie et réactivations.', 'Varicelle air + contact, zona localisé contact ; paracétamol, ni aspirine ni AINS.', 'Zona : antiviral < 72 h si > 50 ans, ophtalmique ou immunodéprimé.', 'Dermatophyte ≠ Candida ; prélever avant traitement général ; pas de dermocorticoïde à l\'aveugle.', 'Gale : prurit nocturne familial ; perméthrine J0-J8 ou ivermectine, contacts et linge traités.'],
      doutes: []
    },
    questions: [
      { t: 'qcm', q: 'Où le virus de l\'herpès reste-t-il latent ?', c: ['Dans la peau', 'Dans un ganglion nerveux sensitif', 'Dans les cellules de l\'épiderme', 'Dans les ganglions lymphatiques du cou'], r: 1, e: 'Il y reste à vie et peut se réactiver.' },
      { t: 'multi', q: 'Quels facteurs peuvent déclencher une récurrence d\'herpès ?', c: ['Fièvre', 'Exposition au soleil', 'Règles', 'Stress', 'Vaccination antigrippale récente'], r: [0, 1, 2, 3], e: 'Aussi fatigue et immunodépression.' },
      { t: 'qcm', q: 'Quelle est la lésion élémentaire de l\'herpès ?', c: ['Bouquet de vésicules ombiliquées', 'Croûte jaune mélicérique', 'Pustule centrée par un poil', 'Plaque annulaire'], r: 0, e: 'Évoluant vers érosions puis croûtes.' },
      { t: 'qcm', q: 'Combien de temps avant la lésion surviennent les prodromes d\'une récurrence herpétique ?', c: ['30 minutes', '6 à 24 heures', '3 à 5 jours', '2 semaines'], r: 1, e: 'Picotement, brûlure, tension.' },
      { t: 'vf', q: 'Une personne porteuse d\'herpès peut être contagieuse même sans lésion visible.', r: true, e: 'La contagiosité est maximale au stade des vésicules, mais existe sans lésion.' },
      { t: 'qcm', q: 'Un enfant de 3 ans atteint de dermatite atopique présente des vésicules ombiliquées du visage, 39 °C et une altération de l\'état général. Que suspecter ?', c: ['Une poussée d\'eczéma surinfectée par un staphylocoque', 'Une varicelle habituelle', 'Un syndrome de Kaposi-Juliusberg', 'Un impétigo simple'], r: 2, e: 'Enfant atopique + éruption vésiculeuse fébrile = herpès jusqu\'à preuve du contraire ; aciclovir IV.' },
      { t: 'qcm', q: 'Que faut-il éviter absolument dans une kératite herpétique ?', c: ['Un avis ophtalmologique', 'Un corticoïde local', 'Un antiviral', 'Le lavage des mains'], r: 1, e: '' },
      { t: 'multi', q: 'Quels conseils pour un patient porteur d\'un herpès labial ?', c: ['Ne pas embrasser un nourrisson', 'Ne pas porter la main à l\'œil', 'Éviter le contact avec un eczémateux ou un immunodéprimé', 'Percer les vésicules pour accélérer la guérison', 'Appliquer un dermocorticoïde'], r: [0, 1, 2], e: 'Ne pas percer ; pas de dermocorticoïde.' },
      { t: 'qcm', q: 'Quelle est l\'incubation de la varicelle ?', c: ['≈ 3 jours', '≈ 14 jours', '≈ 3 semaines', '≈ 2 mois'], r: 1, e: '3 semaines, c\'est la gale.' },
      { t: 'qcm', q: 'Pendant quelle période la varicelle est-elle contagieuse ?', c: ['De 2 jours avant l\'éruption jusqu\'à ce que toutes les lésions soient croûteuses', 'Seulement pendant la fièvre', 'Uniquement les 24 premières heures', 'Pendant 3 mois'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel signe est typique de la varicelle ?', c: ['Lésions d\'âges différents qui coexistent', 'Éruption unilatérale sur un métamère', 'Croûtes jaunes autour de la bouche', 'Plaque à bordure active'], r: 0, e: 'Le zona, lui, est unilatéral et métamérique.' },
      { t: 'qcm', q: 'Pourquoi l\'aspirine est-elle interdite dans la varicelle ?', c: ['Risque de syndrome de Reye', 'Risque de rupture tendineuse', 'Risque d\'ototoxicité', 'Elle est inefficace sur la fièvre'], r: 0, e: 'Encéphalopathie grave de l\'enfant.' },
      { t: 'qcm', q: 'Pourquoi les AINS sont-ils interdits dans la varicelle ?', c: ['Risque de surinfection bactérienne sévère et de fasciite nécrosante', 'Risque de syndrome de Reye', 'Risque d\'allergie croisée', 'Ils aggravent le prurit'], r: 0, e: 'Le syndrome de Reye est lié à l\'aspirine.' },
      { t: 'qcm', q: 'Quelle est la complication la plus fréquente de la varicelle ?', c: ['La surinfection cutanée', 'La pneumopathie varicelleuse', 'La cérébellite', 'L\'encéphalite'], r: 0, e: '' },
      { t: 'qcm', q: 'M. A. a une varicelle, Mme B. un zona intercostal localisé sans immunodépression. Quelles précautions ?', c: ['AIR + CONTACT pour les deux', 'AIR + CONTACT pour M. A., CONTACT seules pour Mme B.', 'CONTACT seules pour les deux', 'Aucune précaution complémentaire'], r: 1, e: 'La varicelle se transmet aussi par voie respiratoire ; un zona localisé seulement par contact avec les vésicules.' },
      { t: 'qcm', q: 'Une soignante enceinte, non immunisée contre la varicelle, peut-elle prendre en charge un patient atteint de varicelle ?', c: ['Oui avec un masque chirurgical', 'Non, elle est écartée', 'Oui si elle porte des gants', 'Oui après 48 h de traitement du patient'], r: 1, e: 'Seuls les soignants immunisés prennent en charge la varicelle.' },
      { t: 'multi', q: 'Quels sont les terrains à risque de varicelle grave ?', c: ['Adulte', 'Femme enceinte', 'Nouveau-né', 'Immunodéprimé', 'Enfant de 6 ans en bonne santé'], r: [0, 1, 2, 3], e: '' },
      { t: 'qcm', q: 'Quelle est la caractéristique de l\'éruption du zona ?', c: ['Bilatérale et symétrique', 'Unilatérale, limitée à un métamère, sans dépasser la ligne médiane', 'Généralisée avec lésions d\'âges différents', 'Uniquement sur les muqueuses'], r: 1, e: '' },
      { t: 'qcm', q: 'Un zona chez un patient de 25 ans doit faire rechercher :', c: ['Une immunodépression', 'Un diabète de type 1 uniquement', 'Une allergie', 'Une gale'], r: 0, e: 'Le zona survient surtout après 50 ans.' },
      { t: 'multi', q: 'Quand prescrire un antiviral dans les 72 h pour un zona ?', c: ['Âge > 50 ans', 'Zona ophtalmique', 'Immunodépression', 'Zona thoracique d\'un adulte de 30 ans immunocompétent', 'Toujours, à tout âge'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Un zona de l\'hémiface touchant le territoire V1 nécessite :', c: ['Un avis ophtalmologique urgent', 'Une simple surveillance', 'Un dermocorticoïde', 'Un antifongique'], r: 0, e: 'Risque d\'atteinte de la cornée.' },
      { t: 'multi', q: 'Quelles caractéristiques sont celles des dermatophytes (et non de Candida) ?', c: ['Origine extérieure (homme, animal, sol)', 'Muqueuses jamais atteintes', 'Bordure active avec centre plus clair', 'Fond du pli rouge vernissé avec pustules satellites', 'Favorisés par l\'antibiothérapie'], r: [0, 1, 2], e: 'Le pli vernissé et l\'antibiothérapie évoquent Candida.' },
      { t: 'qcm', q: 'Qu\'est-ce que l\'« herpès circiné » ?', c: ['Une forme d\'herpès cutané', 'Une dermatophytie de la peau glabre', 'Une varicelle de l\'adulte', 'Un zona disséminé'], r: 1, e: 'Rien à voir avec l\'herpès malgré le nom.' },
      { t: 'qcm', q: 'Une plaque rouge s\'étend et perd sa bordure depuis qu\'on applique un dermocorticoïde. Que suspecter ?', c: ['Un tinea incognita (dermatophytie masquée)', 'Un psoriasis guéri', 'Un érysipèle', 'Une gale'], r: 0, e: 'Réflexe : prélever.' },
      { t: 'qcm', q: 'Quel est le facteur à rechercher systématiquement devant une onychomycose des orteils ?', c: ['Un intertrigo interorteil associé', 'Une gale', 'Un zona', 'Une varicelle'], r: 0, e: 'Il faut traiter les deux.' },
      { t: 'vf', q: 'Tout ongle abîmé est le plus souvent une mycose.', r: false, e: 'Moins d\'un ongle abîmé sur deux est infecté ; la cause mécanique est la plus fréquente.' },
      { t: 'qcm', q: 'Combien de temps poursuit-on un antifongique local après la disparition des lésions ?', c: ['Inutile de poursuivre', '1 à 2 semaines', '3 mois', '1 jour'], r: 1, e: 'Traitement local de 2 à 4 semaines.' },
      { t: 'qcm', q: 'Quelle galénique pour une mycose d\'un pli très macéré ?', c: ['Poudre', 'Crème grasse', 'Lotion', 'Pommade occlusive'], r: 0, e: 'Crème sur peau sèche, lotion pour le cuir chevelu.' },
      { t: 'qcm', q: 'Que faut-il faire avant tout antifongique par voie générale ?', c: ['Un prélèvement mycologique de confirmation', 'Un ECG', 'Un dermocorticoïde d\'essai', 'Rien'], r: 0, e: '' },
      { t: 'qcm', q: 'Quelle est la durée minimale du traitement général d\'une onychomycose matricielle ?', c: ['2 semaines', '1 mois', '3 mois', '1 an'], r: 2, e: 'Plus longtemps aux pieds qu\'aux mains.' },
      { t: 'qcm', q: 'Comment se transmet principalement la gale ?', c: ['Contact cutané direct prolongé (> 15 min)', 'Voie respiratoire', 'Piqûre de moustique', 'Alimentation'], r: 0, e: 'Famille, couple, soins, collectivité.' },
      { t: 'qcm', q: 'Quelle est l\'incubation de la gale lors d\'une première infestation ?', c: ['24 heures', '1 semaine', '3 semaines', '3 mois'], r: 2, e: '1 à 3 jours en cas de réinfestation.' },
      { t: 'qcm', q: 'Quel prurit évoque la gale ?', c: ['Diffus, à recrudescence nocturne, épargnant le visage et le dos', 'Localisé à l\'anus le soir', 'Limité au cuir chevelu', 'Uniquement le matin au réveil'], r: 0, e: 'Un prurit dans l\'entourage est un argument majeur.' },
      { t: 'qcm', q: 'Dans un EHPAD, plusieurs résidents se grattent la nuit ; une résidente a des croûtes épaisses des mains sans prurit. Qui est le plus contagieux ?', c: ['Les résidents qui se grattent', 'La résidente aux croûtes épaisses', 'Les soignants', 'Personne'], r: 1, e: 'Gale hyperkératosique : des millions de parasites ; le prurit y est souvent absent.' },
      { t: 'qcm', q: 'Comment applique-t-on la perméthrine 5 % ?', c: ['À J0 et J8, sur tout le corps y compris le cuir chevelu, 8 h puis rinçage', 'Une seule fois sur les zones qui grattent', 'Matin et soir pendant 1 mois', 'Uniquement sur le visage'], r: 0, e: '' },
      { t: 'qcm', q: 'Quelle est la posologie de l\'ivermectine dans la gale ?', c: ['20 µg/kg', '200 µg/kg', '2 mg/kg', '200 mg/kg'], r: 1, e: 'Prise pendant le repas, répétée à 7-14 jours.' },
      { t: 'multi', q: 'Dans la gale, que faut-il traiter ?', c: ['Le patient', 'Les personnes vivant sous le même toit', 'Les partenaires sexuels', 'Le linge (lavage ≥ 60 °C ou isolement)', 'Les voisins de quartier sans contact'], r: [0, 1, 2, 3], e: 'Simultanément.' },
      { t: 'vf', q: 'La gale est liée à un manque d\'hygiène.', r: false, e: 'Ce n\'est pas un manque d\'hygiène : il faut le rappeler pour ne pas culpabiliser.' }
    ],
    ouvertes: [
      { q: 'Compare la varicelle et le zona : mécanisme, éruption, contagiosité et précautions.', attendu: 'Varicelle : primo-infection par le VZV, très contagieuse (respiratoire et contact), incubation ≈ 14 jours, contagieuse de 2 jours avant l\'éruption jusqu\'aux croûtes ; éruption généralisée avec lésions d\'âges différents ; précautions AIR + CONTACT, soignants immunisés seulement ; paracétamol, ni aspirine ni AINS. Zona : réactivation du VZV latent dans un ganglion sensitif, surtout après 50 ans ; éruption unilatérale sur un métamère, précédée de douleurs ; contagieux seulement par les vésicules (peut donner une varicelle) : précautions CONTACT, AIR + CONTACT si disséminé ou immunodéprimé ; antiviral dans les 72 h si > 50 ans, ophtalmique ou immunodépression.', cles: ['primo-infection', 'réactivation', 'ganglion sensitif', 'lésions d\'âges différents', 'unilatérale', 'métamère', 'AIR + CONTACT', 'CONTACT', '72 h', 'aspirine'] },
      { q: 'Plusieurs cas de prurit nocturne apparaissent dans un EHPAD. Que fais-tu ?', attendu: 'Évoquer une gale jusqu\'à preuve du contraire. Rechercher les cas, en particulier une gale hyperkératosique (croûtes épaisses, peu de prurit, extrêmement contagieuse). Signaler immédiatement à l\'équipe opérationnelle d\'hygiène. Précautions contact. Traitement simultané des résidents, du personnel et des familles : perméthrine 5 % à J0 et J8 sur tout le corps (8 h puis rinçage) ou ivermectine 200 µg/kg, les deux pour les formes hyperkératosiques. Traiter le linge et l\'environnement (lavage ≥ 60 °C, ou isolement 3 jours, ou sac avec scabicide). Ne pas culpabiliser.', cles: ['gale', 'hyperkératosique', 'équipe d\'hygiène', 'précautions contact', 'simultané', 'perméthrine', 'ivermectine', '60 °C', 'personnel'] }
    ]
  });

  /* ===================== Questions difficiles supplémentaires (niveau partiel) ===================== */
  const plus = (id, qs) => IFSI.services.find(s => s.id === id).questions.push(...qs);

  plus('e-b1c2-mycoses-paludisme', [
    { t: 'qcm', q: 'M. K., 45 ans, rentré du Cameroun il y a 6 semaines, a pris sa chimioprophylaxie. Il a 39 °C, frissons et céphalées. Que fais-tu ?', c: ['Tu écartes le paludisme car il a pris sa prophylaxie', 'Tu évoques un paludisme et fais réaliser goutte épaisse et frottis en urgence', 'Tu attends 48 h pour voir si la fièvre persiste', 'Tu évoques une grippe et proposes du repos'], r: 1, e: 'Un accès est possible sous chimioprophylaxie et plusieurs mois après le retour ; le tableau peut ressembler à une grippe.' },
    { t: 'qcm', q: 'Mme S., 30 ans, enceinte, rentrée du Mali, a un accès palustre. Pourquoi est-elle plus à risque ?', c: ['La grossesse est un terrain à risque d\'accès grave', 'Les femmes enceintes ne font que des formes simples', 'La grossesse protège du paludisme', 'Le risque est le même que pour tout adulte'], r: 0, e: 'Terrains à risque : âges extrêmes, grossesse, comorbidités, immunodéprimés, splénectomisés.' },
    { t: 'multi', q: 'Un patient traité pour un accès palustre devient confus et sa glycémie capillaire est à 0,45 g/L. Quels signes de gravité présente-t-il ?', c: ['Troubles de la conscience', 'Hypoglycémie', 'Insuffisance rénale', 'Ictère', 'Détresse respiratoire'], r: [0, 1], e: 'Les autres signes ne sont pas décrits dans la situation ; ces deux-là suffisent à alerter (réanimation).' },
    { t: 'qcm', q: 'Quelle est la différence entre goutte épaisse et frottis mince ?', c: ['La goutte épaisse affirme le diagnostic ; le frottis donne l\'espèce et la parasitémie', 'Le frottis affirme le diagnostic ; la goutte épaisse donne l\'espèce', 'Les deux sont des sérologies', 'La goutte épaisse se fait sur les selles'], r: 0, e: 'Les deux peuvent être remplacés par une PCR ; le TDR est un complément.' },
    { t: 'qcm', q: 'Accès palustre simple mais vomissements incoercibles : quel traitement selon le cours ?', c: ['Arténimol-pipéraquine per os', 'Quinine IV', 'Artésunate per os', 'Doxycycline per os'], r: 1, e: 'La voie orale est impossible ; l\'artésunate IV est réservé à l\'accès grave.' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur le paludisme d\'importation est FAUSSE ?', c: ['La France est le 1er pays occidental pour le nombre de cas', 'Environ 85 % des cas viennent d\'Afrique subsaharienne', 'La transmission est active en métropole', 'Les cas ont augmenté de 62 % entre 2012 et 2024'], r: 2, e: 'La transmission active ne concerne que la Guyane et, ponctuellement, Mayotte.' },
    { t: 'qcm', q: 'Combien de cas de paludisme d\'importation estime-t-on chaque année en France métropolitaine ?', c: ['300 à 500', '3 000 à 5 000', '30 000 à 50 000', '300 000'], r: 1, e: 'Environ 3 000 cas déclarés au CNR en 2024.' },
    { t: 'qcm', q: 'Quelle proportion des accès palustres importés évolue vers un accès grave ?', c: ['~2 %', '~8 %', '~18 %', '~40 %'], r: 2, e: '40 % est la mortalité de la candidémie, à ne pas confondre.' },
    { t: 'multi', q: 'Mme V., 82 ans, sous antibiotiques, mange peu et se plaint de brûlures de la bouche et d\'un goût modifié. Que peux-tu suspecter et faire ?', c: ['Un muguet buccal à forme trompeuse du sujet âgé', 'Examiner la bouche et transmettre au médecin', 'Proposer un comprimé de miconazole gingival si prescrit', 'Lui faire avaler un mélange bicarbonate + amphotéricine B', 'Conclure à une simple perte d\'appétit liée à l\'âge'], r: [0, 1, 2], e: 'Chez le sujet âgé : anorexie, dysgueusie, brûlures ; le mélange des deux bains de bouche est une erreur.' },
    { t: 'qcm', q: 'Pourquoi ne mélange-t-on pas le bicarbonate et l\'amphotéricine B dans le même bain de bouche ?', c: ['Le cours impose deux temps : bicarbonate craché d\'abord, puis antifongique avalé', 'Le bicarbonate est toxique avalé', 'L\'amphotéricine B doit être crachée', 'Ce n\'est pas interdit'], r: 0, e: 'Le bicarbonate est craché, l\'amphotéricine B avalée : deux gestes distincts, 5 min chacun, 3 fois par jour.' },
    { t: 'multi', q: 'Quelles localisations secondaires peut donner une candidémie ?', c: ['Endocardite', 'Atteinte de l\'œil', 'Atteinte articulaire', 'Atteinte artérielle', 'Intertrigo des petits plis'], r: [0, 1, 2, 3], e: 'L\'intertrigo est une candidose superficielle, pas une localisation secondaire.' },
    { t: 'qcm', q: 'Un patient neutropénique avec cathéter central a une hémoculture positive à levure. Quel antifongique en urgence ?', c: ['Fluconazole oral', 'Échinocandine IV', 'Éconazole crème', 'Miconazole gingival'], r: 1, e: 'La candidémie est une urgence thérapeutique ; fluconazole oral pour l\'œsophagite.' },
    { t: 'multi', q: 'Quels champignons sont associés à des infections souvent graves ?', c: ['Aspergillus', 'Mucorales', 'Scedosporium', 'Dermatophytes', 'Candida en candidémie'], r: [0, 1, 2, 4], e: 'Les dermatophytes sont fréquents mais peu graves.' },
    { t: 'qcm', q: 'Quel conseil est le plus important à donner au retour de voyage en zone d\'endémie ?', c: ['Consulter sans délai en cas de fièvre, même tardive', 'Arrêter la chimioprophylaxie dès l\'avion', 'Ne consulter qu\'après 3 jours de fièvre', 'Prendre de l\'aspirine si fièvre'], r: 0, e: 'Un accès peut survenir plusieurs mois après le retour.' }
  ]);

  plus('e-b1c2-parasites-toxo', [
    { t: 'qcm', q: 'Lina, 4 ans, en crèche, se gratte l\'anus le soir et dort mal ; sa mère a vu de petits vers blancs dans la literie. Quelle conduite ?', c: ['Traiter Lina seule par une dose unique', 'Antiparasitaire en dose unique à répéter, pour toute la famille, ongles coupés, linge changé', 'Métronidazole 7 jours', 'Aucune mesure, c\'est bénin'], r: 1, e: 'Oxyurose : traitement de l\'entourage, dose unique à répéter, hygiène des ongles et de la literie.' },
    { t: 'qcm', q: 'Un voyageur rentré d\'un pays tropical a une diarrhée glairo-sanglante avec ténesme mais SANS fièvre. Quelle hypothèse ?', c: ['Dysenterie amibienne', 'Giardiase', 'Oxyurose', 'Abcès amibien du foie'], r: 0, e: 'L\'abcès hépatique donne au contraire fièvre et douleur du foie ; la giardiase, une diarrhée chronique.' },
    { t: 'qcm', q: 'Un patient a une douleur de l\'hypocondre droit, de la fièvre et un abcès hépatique au scanner après un séjour tropical ; l\'EPS est négatif. Que retenir ?', c: ['L\'EPS négatif élimine une amibiase', 'Une amibiase hépatique reste possible : sérologie et PCR sur ponction', 'C\'est forcément une cysticercose', 'Il faut répéter l\'EPS 10 fois avant tout traitement'], r: 1, e: 'Dans l\'amibiase hépatique, l\'EPS n\'est pas forcément positif.' },
    { t: 'multi', q: 'Quels éléments distinguent la cysticercose de la téniase intestinale ?', c: ['Elle est liée à T. solium', 'Elle donne des kystes (peau, muscles, œil, cerveau)', 'L\'EPS est négatif', 'Le diagnostic repose sur l\'imagerie et la sérologie', 'Elle est liée au bœuf mal cuit'], r: [0, 1, 2, 3], e: 'Le bœuf mal cuit transmet T. saginata, qui ne donne pas de cysticercose.' },
    { t: 'qcm', q: 'Laquelle de ces associations parasite-traitement est FAUSSE ?', c: ['Téniase : praziquantel', 'Giardiase : métronidazole', 'Oxyurose : flubendazole', 'Toxoplasmose : paromomycine'], r: 3, e: 'La toxoplasmose se traite par pyriméthamine + sulfadiazine + acide folinique ; la paromomycine sert dans l\'amibiase.' },
    { t: 'qcm', q: 'Un enfant atteint de giardiase chronique présente un retard de croissance. Quel mécanisme ?', c: ['Une malabsorption', 'Une hyperéosinophilie', 'Une hémorragie digestive', 'Une épilepsie'], r: 0, e: '' },
    { t: 'qcm', q: 'Quelle forme du toxoplasme passe de la mère au fœtus ?', c: ['Le kyste', 'L\'oocyste', 'Le tachyzoïte', 'L\'anneau'], r: 2, e: 'Kyste : viande ; oocyste : crudités, eau ; tachyzoïte : forme de multiplication de la phase aiguë.' },
    { t: 'qcm', q: 'Par quelle voie un greffé cardiaque séronégatif peut-il contracter une toxoplasmose grave ?', c: ['Par le greffon d\'un donneur séropositif contenant des kystes', 'Par voie respiratoire', 'Par piqûre d\'anophèle', 'Par le scotch-test'], r: 0, e: 'D\'où le dépistage obligatoire du donneur et du receveur.' },
    { t: 'multi', q: 'Quels signes évoquent une forme grave de toxoplasmose congénitale ?', c: ['Hydrocéphalie avec macrocéphalie', 'Calcifications intracrâniennes', 'Atteinte oculaire', 'Mort fœtale in utero', 'Absence totale de signe à la naissance'], r: [0, 1, 2, 3], e: 'La forme latente (80 % des cas en France) est purement biologique.' },
    { t: 'qcm', q: 'Comment évolue le risque de la toxoplasmose congénitale avec le terme ?', c: ['Plus le terme avance, plus les formes graves sont rares au profit de formes bénignes ou latentes', 'Plus le terme avance, plus les formes sont graves', 'Le terme n\'a aucune influence', 'Le risque n\'existe qu\'au 3e trimestre'], r: 0, e: '' },
    { t: 'qcm', q: 'Laquelle de ces obligations légales sur la toxoplasmose est FAUSSE ?', c: ['Dépistage au 1er trimestre de la grossesse', 'Suivi mensuel des femmes enceintes séronégatives', 'Contrôle après l\'accouchement des séronégatives', 'Suivi mensuel des femmes enceintes déjà immunisées'], r: 3, e: 'Seules les séronégatives (non immunisées) sont suivies chaque mois.' },
    { t: 'qcm', q: 'Pourquoi associe-t-on de l\'acide folinique à pyriméthamine + sulfadiazine ?', c: ['Le cours l\'inclut dans l\'association curative prolongée', 'Pour tuer les oocystes', 'Pour traiter l\'hyperéosinophilie', 'Pour accélérer la sérologie'], r: 0, e: 'L\'association curative du cours est pyriméthamine + sulfadiazine + acide folinique.' },
    { t: 'multi', q: 'Quels patients immunodéprimés sont exposés à une toxoplasmose grave ?', c: ['VIH avec CD4 < 100', 'Greffe de moelle', 'Greffe cardiaque donneur + / receveur −', 'Immunodéprimé séronégatif sans prophylaxie', 'VIH avec CD4 à 800'], r: [0, 1, 2, 3], e: '' },
    { t: 'qcm', q: 'Pourquoi l\'EPS doit-il être acheminé rapidement au laboratoire et répété ?', c: ['La microscopie a une sensibilité limitée', 'Les selles deviennent toxiques', 'Pour mesurer l\'uricémie', 'Ce n\'est pas nécessaire'], r: 0, e: 'La PCR est, elle, très sensible.' }
  ]);

  plus('e-b1c2-autoimmunite-pr-lupus', [
    { t: 'qcm', q: 'Les AAN d\'un patient sont positifs au 1/80e. Comment l\'interpréter ?', c: ['Positifs significatifs', 'Sous le seuil de positivité de 1/160e', 'Diagnostic de lupus certain', 'Diagnostic de PR certain'], r: 1, e: 'Le titre est l\'inverse de la dernière dilution positive ; le seuil est 1/160e.' },
    { t: 'qcm', q: 'Quel test confirme et type des AAN positifs ?', c: ['ELISA ou immunoblot', 'Goutte épaisse', 'Scotch-test', 'Ponction lombaire'], r: 0, e: 'L\'immunofluorescence sur cellules HEp-2 sert au dépistage.' },
    { t: 'multi', q: 'Quels mécanismes de rupture de tolérance cite le cours ?', c: ['Hyperactivation du BCR/TCR', 'Anomalies de la co-stimulation', 'Dérèglement de la signalisation intracellulaire', 'Anomalies génétiques de la tolérance centrale ou périphérique', 'Excès de lymphocytes T régulateurs'], r: [0, 1, 2, 3], e: 'Les LT régulateurs participent au contraire à la tolérance périphérique.' },
    { t: 'qcm', q: 'Où se déroule la tolérance centrale des lymphocytes T ?', c: ['Dans le thymus', 'Dans la rate', 'Dans les ganglions', 'Dans le foie'], r: 0, e: 'Les LB ont leur tolérance centrale dans la moelle ; la périphérique a lieu dans les tissus et ganglions.' },
    { t: 'qcm', q: 'Laquelle de ces associations auto-anticorps / maladie est FAUSSE ?', c: ['Anti-récepteur de la TSH : Basedow', 'Anti-récepteur de l\'acétylcholine : myasthénie', 'Anti-TPO : Hashimoto', 'Anti-CCP : lupus'], r: 3, e: 'Les anti-CCP sont associés à la PR ; les anti-ADN natif au lupus.' },
    { t: 'qcm', q: 'Mme P., 50 ans, a depuis 3 mois des douleurs matinales des deux poignets et des MCP, de façon symétrique, avec érosions à la radio. Que suspecter ?', c: ['Une polyarthrite rhumatoïde', 'Une goutte', 'Une spondyloarthrite', 'Un lupus'], r: 0, e: 'Le lupus donne des arthrites non érosives ; la goutte est volontiers mono-articulaire par poussées.' },
    { t: 'qcm', q: 'Mme J., 25 ans, a des arthralgies des mains, une éruption du visage en ailes de papillon aggravée au soleil et une protéinurie. Que suspecter ?', c: ['Un lupus érythémateux systémique', 'Une polyarthrite rhumatoïde', 'Une vascularite à IgA', 'Une artérite à cellules géantes'], r: 0, e: 'Femme jeune, vespertilio, atteinte rénale : lupus.' },
    { t: 'multi', q: 'Quelles atteintes extra-articulaires peut donner la PR ?', c: ['Nodules sous-cutanés', 'Pneumopathie interstitielle', 'Anémie, neutropénie', 'Vespertilio', 'Rhumatisme de Jaccoud'], r: [0, 1, 2], e: 'Le vespertilio et le rhumatisme de Jaccoud appartiennent au lupus.' },
    { t: 'qcm', q: 'Dans la PR, quel est l\'intérêt de l\'échographie et de l\'IRM ?', c: ['Dépister les atteintes précoces et suivre le traitement', 'Mesurer les AAN', 'Remplacer les anticorps', 'Aucun'], r: 0, e: '' },
    { t: 'qcm', q: 'Un patient sous méthotrexate pour une PR n\'est pas en rémission après 6 mois. Quelle suite selon les recommandations ?', c: ['Biothérapie (bDMARD) ou thérapie ciblée (tsDMARD)', 'Arrêt de tout traitement', 'Corticoïdes à forte dose à vie', 'Antibiotique'], r: 0, e: 'Réévaluation à 3-6 mois, puis rotation si nouvel échec.' },
    { t: 'qcm', q: 'Quelle proportion de patients lupiques a une atteinte rénale ?', c: ['5 à 10 %', '30 à 40 %', '70 à 80 %', '100 %'], r: 1, e: '100 % concerne les AAN positifs.' },
    { t: 'multi', q: 'Quelles atteintes cardio-pulmonaires du lupus sont citées ?', c: ['Péricardite (30 %)', 'Pleurésie (25 %)', 'Myocardite (8 à 15 %)', 'Athérosclérose accélérée', 'Pneumopathie interstitielle de la PR'], r: [0, 1, 2, 3], e: '' },
    { t: 'qcm', q: 'Pourquoi conseille-t-on d\'éviter les œstrogènes dans le lupus ?', c: ['Le cours recommande leur éviction dans la prise en charge', 'Ils détruisent les AAN', 'Ils provoquent la PR', 'Ils sont antibiotiques'], r: 0, e: 'Avec photoprotection, prévention CV et grossesse programmée.' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur le lupus est FAUSSE ?', c: ['Les anti-ADN sont inconstants', 'Les arthrites sont non destructrices', 'Le lupus est plus fréquent et plus sévère chez les Antillais', 'Les corticoïdes doivent être maintenus à forte dose au long cours'], r: 3, e: 'Objectif : cure courte, < 5 mg/j ou arrêt rapide (épargne cortisonique).' },
    { t: 'vf', q: 'Les critères de la PR et du lupus sont des critères de classification et non des critères diagnostiques.', r: true, e: 'Le cours le précise pour les deux maladies.' },
    { t: 'qcm', q: 'Qu\'est-ce qui distingue une MAI spécifique d\'organe d\'une MAI systémique pour la recherche d\'auto-anticorps ?', c: ['MAI d\'organe : on cherche directement l\'anticorps spécifique ; MAI systémique : on dépiste par les AAN', 'On fait toujours les AAN d\'abord', 'On ne cherche jamais d\'anticorps', 'MAI d\'organe : goutte épaisse'], r: 0, e: '' }
  ]);

  plus('e-b1c2-crohn-goutte-sep', [
    { t: 'qcm', q: 'M. B., 22 ans, fumeur, a des douleurs abdominales, une diarrhée chronique et un amaigrissement. Une infection a été éliminée. Quel examen confirme le diagnostic de Crohn ?', c: ['Iléo-coloscopie avec biopsies', 'Calprotectine seule', 'Sérologie toxoplasmose', 'Ponction articulaire'], r: 0, e: 'La calprotectine oriente et sert au suivi ; les biopsies montrent ulcérations, inflammation focale, ± granulomes.' },
    { t: 'qcm', q: 'Dans quelle proportion trouve-t-on des granulomes épithélioïdes sur les biopsies de Crohn ?', c: ['< 20 %', '50 %', '80 %', '100 %'], r: 0, e: 'Leur absence n\'élimine pas le diagnostic.' },
    { t: 'qcm', q: 'Quel est l\'intérêt de la calprotectine fécale ?', c: ['Exclure une inflammation (VPN) et suivre le traitement', 'Diagnostiquer la goutte', 'Mesurer l\'uricémie', 'Remplacer la coloscopie dans tous les cas'], r: 0, e: '' },
    { t: 'qcm', q: 'M. R., 26 ans, a des douleurs lombaires et fessières nocturnes depuis 6 mois ; il est HLA B27+. Que suspecter ?', c: ['Une spondyloarthrite axiale', 'Une goutte', 'Une polyarthrite rhumatoïde', 'Une SEP'], r: 0, e: 'Début vers 26 ans, sacro-iliite, HLA B27 dans plus de 50 % des cas.' },
    { t: 'multi', q: 'M. G., 60 ans, sous diurétique thiazidique, fait une crise de goutte. Quels facteurs de risque présente-t-il ?', c: ['Sexe masculin', 'Âge', 'Diurétique thiazidique', 'Sexe féminin', 'Jeune âge'], r: [0, 1, 2], e: 'Le sexe masculin multiplie le risque par 2 à 6.' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur la goutte est FAUSSE ?', c: ['Elle peut toucher toute articulation', 'L\'uricémie est toujours élevée pendant la crise', 'Les formes chroniques donnent tophus et érosions', 'L\'insuffisance rénale chronique est un facteur de risque'], r: 1, e: 'L\'uricémie peut être normale ou basse en crise.' },
    { t: 'qcm', q: 'Quel risque expose le début d\'un traitement hypo-uricémiant ?', c: ['Un risque de poussée de goutte', 'Un risque de cécité', 'Une hyperéosinophilie', 'Une perforation digestive'], r: 0, e: 'D\'où un traitement préventif associé au début.' },
    { t: 'qcm', q: 'Mme F., 84 ans, fait une arthrite aiguë du genou ; la radio montre des calcifications articulaires. Quel cristal suspecter ?', c: ['Pyrophosphate de calcium', 'Urate monosodique', 'Oxalate de calcium', 'Cholestérol'], r: 0, e: 'Le rhumatisme à PPC touche les sujets âgés (> 50 % après 80 ans à la radio), surtout genoux et poignets.' },
    { t: 'qcm', q: 'Dans le rhumatisme apatitique, où se déposent surtout les cristaux ?', c: ['Insertions et gaines tendineuses, tendons, tissus sous-cutanés', 'Uniquement le gros orteil', 'Le cerveau', 'Le rein'], r: 0, e: '' },
    { t: 'qcm', q: 'Quelle forme évolutive concerne 15 % des SEP ?', c: ['Progressive d\'emblée', 'Rémittente', 'Aiguë mortelle', 'Purement cutanée'], r: 0, e: '85 % sont rémittentes, dont environ la moitié deviennent progressives.' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur la SEP est FAUSSE ?', c: ['Âge moyen au diagnostic : 32 ans', 'Le LCR contient de nombreux leucocytes', 'On traite dès la 1re poussée', 'La prise en charge est pluridisciplinaire'], r: 1, e: 'Synthèse intrathécale d\'IgG SANS leucocytes.' },
    { t: 'qcm', q: 'Quelle dose de corticoïdes dans une ACG avec atteinte ophtalmique ?', c: ['Bolus ou 1 mg/kg', '0,1 mg/kg', '0,7 mg/kg sans urgence', 'Pas de corticoïdes'], r: 0, e: '0,7 mg/kg sans atteinte ophtalmique.' },
    { t: 'qcm', q: 'Chez un patient de 72 ans, quel signe de l\'ACG est pronostique ?', c: ['La neuropathie optique ischémique (baisse de vision)', 'La fébricule', 'L\'asthénie', 'L\'anorexie'], r: 0, e: 'Elle conduit à la cécité.' },
    { t: 'qcm', q: 'Tom, 7 ans, a un purpura des jambes, des douleurs articulaires et des douleurs abdominales après une angine. Quel est le risque à court terme ?', c: ['Une atteinte digestive (perforation)', 'Une cécité', 'Une goutte', 'Une SEP'], r: 0, e: 'Vascularite à IgA : risque digestif à court terme, rénal à long terme (surveiller la protéinurie).' },
    { t: 'multi', q: 'Quelle prise en charge pour une vascularite à IgA cutanée simple chez l\'enfant ?', c: ['Repos (efficace sur le purpura)', 'Surveillance de la protéinurie', 'Corticoïdes systématiques', 'Immunosuppresseur d\'emblée', 'Colchicine si formes cutanées récidivantes'], r: [0, 1, 4], e: 'Corticoïdes seulement si atteinte rénale ou digestive sévère ; immunosuppresseurs au cas par cas.' }
  ]);

  plus('e-b1c2-corticoides-ains-is', [
    { t: 'qcm', q: 'M. L. prend 30 mg/j de prednisone depuis 8 mois et veut tout arrêter car il a pris du poids. Que lui expliques-tu ?', c: ['Il peut arrêter du jour au lendemain', 'L\'arrêt brutal expose à une insuffisance surrénalienne : la décroissance est médicale et progressive', 'Il doit doubler la dose', 'Il doit passer au régime sans sel strict'], r: 1, e: 'Au-delà de 6 mois, le risque d\'insuffisance corticotrope est réel mais imprévisible.' },
    { t: 'qcm', q: 'Après combien de temps de corticothérapie le risque d\'insuffisance corticotrope devient-il réel mais imprévisible ?', c: ['< 1 mois', '1 à 6 mois', '> 6 mois', 'Dès le 1er jour'], r: 2, e: '< 1 mois : pas de risque ; 1-6 mois : risque faible.' },
    { t: 'qcm', q: 'Un patient sous 5 mg/j de prednisone depuis 1 an doit être opéré. Que prévoir selon le cours ?', c: ['Doubler la dose (ou hydrocortisone × 2) pendant la situation de stress', 'Arrêter les corticoïdes la veille', 'Ne rien changer', 'Passer à un AINS'], r: 0, e: 'Prévention de l\'insuffisance corticotrope en situation de stress sous 5-7,5 mg/j.' },
    { t: 'multi', q: 'Quels risques augmente une seule cure de 5 jours de corticoïdes (< 20 mg/j) ?', c: ['Sepsis', 'Thrombose veineuse', 'Fractures', 'Déséquilibre d\'un diabète ou d\'une HTA', 'Rupture du tendon d\'Achille'], r: [0, 1, 2, 3], e: 'La rupture tendineuse est un effet des fluoroquinolones.' },
    { t: 'qcm', q: 'Sous corticothérapie courte (≤ 21 jours), laquelle de ces mesures est justifiée ?', c: ['Supplémentation systématique en potassium', 'Régime sans sel strict', 'Aucune supplémentation systématique ; arrêt brutal possible', 'Bisphosphonates systématiques'], r: 2, e: 'Les mesures diététiques sont inutiles pour une cure courte.' },
    { t: 'qcm', q: 'Pourquoi conseiller des glycémies capillaires post-prandiales sous corticothérapie prolongée ?', c: ['Les corticoïdes multiplient par 2 à 4 le risque de diabète', 'Les corticoïdes font baisser la glycémie', 'Pour surveiller la kaliémie', 'Ce n\'est pas utile'], r: 0, e: 'Avec HbA1c tous les 3 mois.' },
    { t: 'qcm', q: 'Sous corticoïdes, un patient se plaint d\'avoir du mal à monter les escaliers et à se lever d\'une chaise. Que suspecter ?', c: ['Une myopathie cortisonique', 'Une insuffisance rénale', 'Une goutte', 'Une hypoglycémie'], r: 0, e: 'Faiblesse des muscles proximaux ; facteurs : âge, cancer, inactivité, doses élevées.' },
    { t: 'qcm', q: 'Sous corticoïdes seuls, quand associer un IPP ?', c: ['Systématiquement', 'Seulement si antécédent d\'ulcère et/ou antiagrégant associé', 'Jamais', 'Seulement après 80 ans'], r: 1, e: 'Les corticoïdes seuls n\'augmentent pas le risque d\'ulcère.' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur les AINS est FAUSSE ?', c: ['Ils inhibent la synthèse des prostaglandines', 'Ils sont contre-indiqués dès 24 SA', 'Ils protègent le rein du sujet âgé sous IEC', 'Ils ont un effet antiagrégant plaquettaire'], r: 2, e: 'Le sujet âgé, les IEC/ARA II et les néphropathies exposent à l\'insuffisance rénale aiguë sous AINS.' },
    { t: 'qcm', q: 'Mme N., 58 ans, sans antécédent, prend un AINS 5 jours pour une entorse, sans autre traitement. Faut-il un IPP ?', c: ['Oui, toujours', 'Non, aucun critère n\'est présent', 'Oui car elle a plus de 50 ans', 'Oui car c\'est une femme'], r: 1, e: 'Critères : > 65 ans, antécédent d\'ulcère compliqué, antiagrégant, corticoïde, anticoagulant.' },
    { t: 'qcm', q: 'Pourquoi l\'acide folique est-il associé au méthotrexate ?', c: ['Le méthotrexate est un anti-métabolite agissant sur la voie des folates', 'Pour augmenter son effet', 'Pour traiter l\'infection', 'Il n\'a pas de rôle'], r: 0, e: 'Il limite certains effets indésirables.' },
    { t: 'multi', q: 'Quelles complications faut-il redouter sous anti-CD20 (rituximab) ?', c: ['Hypogammaglobulinémie et infections respiratoires', 'Pneumocystose', 'Neutropénie et thrombopénie', 'Réaction immuno-allergique à la perfusion', 'Rupture tendineuse'], r: [0, 1, 2, 3], e: '' },
    { t: 'qcm', q: 'Après la dernière perfusion d\'anti-CD20, combien de temps attendre avant un vaccin ?', c: ['Plus de 5 mois', '1 semaine', '2 jours', 'Aucun délai'], r: 0, e: 'Pour les autres, au moins 2 mois pour un vaccin vivant avant le traitement.' },
    { t: 'qcm', q: 'À quel patient évite-t-on de prescrire un anti-JAK si une alternative existe ?', c: ['Patient de 70 ans fumeur', 'Patiente de 30 ans sans facteur de risque', 'Patient de 40 ans non fumeur', 'Enfant'], r: 0, e: 'CI relatives : ≥ 65 ans, tabac (actif ou > 10 PA), autres facteurs de risque CV ou de cancer.' },
    { t: 'multi', q: 'Classe ces molécules : lesquelles sont des csDMARDs (conventionnels) ?', c: ['Méthotrexate', 'Hydroxychloroquine', 'Azathioprine', 'Anti-TNFα', 'Anti-JAK'], r: [0, 1, 2], e: 'Anti-TNFα = bDMARD ; anti-JAK = tsDMARD.' }
  ]);

  plus('e-b1c2-antibiotiques', [
    { t: 'qcm', q: 'Un antibiotique concentration-dépendant avec effet post-antibiotique se donne plutôt :', c: ['À forte dose en peu d\'administrations', 'En perfusion continue à faible dose', 'Toutes les heures', 'Uniquement en local'], r: 0, e: 'C\'est le cas des aminosides ; les temps-dépendants (bêta-lactamines) demandent des concentrations maintenues.' },
    { t: 'qcm', q: 'Laquelle de ces associations famille / caractère est FAUSSE ?', c: ['Bêta-lactamines : bactéricides temps-dépendants', 'Aminosides : bactéricides concentration-dépendants', 'Macrolides : bactéricides concentration-dépendants', 'Cyclines : bactériostatiques'], r: 2, e: 'Les macrolides sont bactériostatiques.' },
    { t: 'qcm', q: 'Pour un aminoside, que reflètent le pic et le taux résiduel ?', c: ['Pic = efficacité ; résiduel = toxicité', 'Pic = toxicité ; résiduel = efficacité', 'Les deux = allergie', 'Aucun intérêt'], r: 0, e: '' },
    { t: 'qcm', q: 'Une patiente allergique (choc anaphylactique) à l\'amoxicilline doit recevoir une céphalosporine. Que penses-tu ?', c: ['Aucun risque', 'Risque d\'allergie croisée de 10 à 20 % : à signaler avant administration', 'Risque < 1 %', 'Elle doit prendre de l\'Augmentin à la place'], r: 1, e: 'Toute allergie grave à une bêta-lactamine indique un risque élevé avec les autres ; l\'aztréonam a un risque < 1 %.' },
    { t: 'qcm', q: 'Un patient sous amoxicilline-acide clavulanique présente une diarrhée importante et persistante. Que craindre ?', c: ['Une colite pseudomembraneuse à Clostridium difficile', 'Une rupture tendineuse', 'Un syndrome de Reye', 'Une coloration des dents'], r: 0, e: 'Les troubles digestifs sont fréquents avec les larges spectres ; la colite est rare mais grave.' },
    { t: 'qcm', q: 'Pendant une perfusion rapide de vancomycine, le patient devient rouge au visage et au cou. De quoi s\'agit-il ?', c: ['Un red man syndrome', 'Un érysipèle', 'Un syndrome sérotoninergique', 'Une photosensibilisation'], r: 0, e: 'D\'où la perfusion lente ou continue.' },
    { t: 'multi', q: 'Une adolescente de 14 ans a une infection urinaire ; on hésite entre plusieurs antibiotiques. Lesquels sont contre-indiqués à son âge ?', c: ['Ciprofloxacine', 'Ofloxacine', 'Amoxicilline', 'Céfixime', 'Lévofloxacine'], r: [0, 1, 4], e: 'Fluoroquinolones contre-indiquées avant 15 ans ; amoxicilline et céfixime restent possibles.' },
    { t: 'qcm', q: 'Un patient sous ciprofloxacine se plaint d\'une douleur au talon en marchant. Que faire ?', c: ['Le signaler : risque de tendinopathie et rupture du tendon d\'Achille', 'Lui conseiller de courir pour assouplir', 'Rien, c\'est sans lien', 'Doubler la dose'], r: 0, e: '' },
    { t: 'qcm', q: 'Quel antibiotique impose une surveillance de la NFS en raison d\'une toxicité hématologique et peut donner un syndrome sérotoninergique ?', c: ['Linézolide', 'Amoxicilline', 'Doxycycline', 'Ceftriaxone'], r: 0, e: 'Le cotrimoxazole demande aussi une NFS, mais le syndrome sérotoninergique est propre au linézolide.' },
    { t: 'qcm', q: 'Pourquoi les macrolides exposent-ils à des interactions médicamenteuses ?', c: ['Ils sont métabolisés par le CYP3A4 et certains l\'inhibent', 'Ils sont éliminés par le poumon', 'Ils détruisent les plaquettes', 'Ils sont diurétiques'], r: 0, e: 'Érythromycine > roxithromycine > clarithromycine > azithromycine.' },
    { t: 'multi', q: 'Un patient débute isoniazide + rifampicine + pyrazinamide + éthambutol. Quels conseils et surveillances ?', c: ['Prise unique le matin à jeun', 'Urines et larmes pouvant devenir orange', 'Bilan hépatique régulier', 'Bilan ophtalmologique pour l\'éthambutol', 'Prise au coucher avec un repas riche'], r: [0, 1, 2, 3], e: '' },
    { t: 'qcm', q: 'Pourquoi la rifampicine expose-t-elle à des interactions ?', c: ['C\'est un inducteur enzymatique', 'C\'est un inhibiteur de la pompe à protons', 'Elle n\'est pas absorbée', 'Elle bloque l\'ADN gyrase humaine'], r: 0, e: 'Elle diminue l\'effet d\'autres médicaments.' },
    { t: 'qcm', q: 'Quelle différence entre antibiothérapie probabiliste et documentée ?', c: ['Probabiliste : sans bactérie isolée ; documentée : guidée par la bactérie et l\'antibiogramme', 'Probabiliste : en prévention chirurgicale', 'Documentée : sans prélèvement', 'Ce sont des synonymes'], r: 0, e: 'L\'antibiogramme permet de vérifier le choix ou de réduire le spectre.' },
    { t: 'qcm', q: 'Quelle voie privilégier pour une infection osseuse ou une méningite ?', c: ['IV', 'Locale', 'Orale à faible dose', 'Cutanée'], r: 0, e: 'Voie locale pour les infections cutanées, oculaires, vaginales.' },
    { t: 'multi', q: 'Quels sont les intérêts d\'une association d\'antibiotiques ?', c: ['Élargir le spectre', 'Accélérer la bactéricidie', 'Empêcher l\'émergence de mutants résistants', 'Diminuer la pression de sélection sur la flore', 'Réduire le risque iatrogène'], r: [0, 1, 2], e: 'Au contraire, l\'association augmente la pression de sélection et le risque iatrogène.' }
  ]);

  plus('e-b1c2-antiviraux', [
    { t: 'qcm', q: 'Mme H., 58 ans, sous ritonavir + atazanavir, fait une pancytopénie après une première cure de docétaxel. Quel mécanisme ?', c: ['Inhibition du CYP3A4 par les IP → accumulation du docétaxel', 'Allergie à l\'atazanavir', 'Résistance du VIH', 'Insuffisance rénale due au ténofovir'], r: 0, e: 'Interaction pharmacocinétique : le docétaxel n\'est plus métabolisé et s\'accumule.' },
    { t: 'qcm', q: 'Laquelle de ces associations antirétroviral / effet indésirable est FAUSSE ?', c: ['Ténofovir : atteinte du tubule rénal', 'Abacavir : hypersensibilité si HLA B*57:01', 'Atazanavir : hyperbilirubinémie, ictère', 'Efavirenz : coloration orange des urines'], r: 3, e: 'L\'efavirenz donne des troubles neurologiques et des hépatites ; les urines orange, c\'est la rifampicine.' },
    { t: 'qcm', q: 'Quelle famille d\'antirétroviraux bloque l\'insertion de l\'ADN viral dans l\'ADN de la cellule ?', c: ['Inhibiteurs d\'intégrase', 'Inhibiteurs de protéase', 'INNTI', 'Anti-CCR5'], r: 0, e: 'Raltégravir, dolutégravir, bictégravir.' },
    { t: 'qcm', q: 'Sur quel récepteur et corécepteurs le VIH se fixe-t-il ?', c: ['CD4 + CCR5 ou CXCR4', 'CD8 + CD20', 'Récepteur de la TSH', 'CD4 + CD28'], r: 0, e: 'Le maraviroc bloque CCR5.' },
    { t: 'multi', q: 'Quels sont les objectifs du traitement antirétroviral ?', c: ['Améliorer les symptômes', 'Diminuer la charge virale', 'Préserver les CD4', 'Réduire la transmission', 'Éliminer définitivement le virus en 3 mois'], r: [0, 1, 2, 3], e: 'Le traitement est continu, à vie.' },
    { t: 'qcm', q: 'Un patient sous antirétroviraux depuis 10 ans a les joues creusées et un dépôt graisseux au cou. De quoi s\'agit-il ?', c: ['Lipodystrophie (lipoatrophie + lipohypertrophie)', 'Syndrome de Cushing par corticoïdes uniquement', 'Œdème allergique', 'Zona'], r: 0, e: 'Effet au long cours des INTI et IP (« bosse de bison »).' },
    { t: 'qcm', q: 'Quelle est la 4e cause de décès des patients VIH+ selon le cours ?', c: ['L\'infarctus du myocarde', 'La tuberculose', 'La grippe', 'L\'insuffisance rénale'], r: 0, e: 'Risque CV majoré, surtout sous IP.' },
    { t: 'qcm', q: 'Un patient sous valganciclovir après une greffe : quelle surveillance biologique prioritaire ?', c: ['NFS (neutropénie, anémie)', 'Uricémie', 'Calprotectine', 'Sérologie toxoplasmose'], r: 0, e: 'Foscarnet et cidofovir : surveillance rénale.' },
    { t: 'qcm', q: 'Pourquoi hydrate-t-on par voie veineuse un patient sous foscarnet ?', c: ['Pour limiter sa toxicité rénale', 'Pour limiter sa toxicité hématologique', 'Pour diminuer la fièvre', 'Pour éviter la photosensibilisation'], r: 0, e: '' },
    { t: 'multi', q: 'Quelles sont des indications de l\'aciclovir ou du valaciclovir ?', c: ['Herpès génital (primo-infection ou récurrence)', 'Kératite herpétique', 'Zona de l\'immunodéprimé', 'Prévention des douleurs du zona', 'Rétinite à CMV'], r: [0, 1, 2, 3], e: 'La rétinite à CMV relève du ganciclovir/valganciclovir.' },
    { t: 'qcm', q: 'Quand faut-il se faire vacciner contre la grippe ?', c: ['Chaque année, avant l\'arrivée de l\'épidémie', 'Une seule fois dans la vie', 'Pendant le pic épidémique seulement', 'Tous les 10 ans'], r: 0, e: '' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur l\'hépatite C est FAUSSE ?', c: ['Les antiviraux directs sont pris par voie orale', 'Ils sont mieux tolérés que l\'ancienne bithérapie', 'La guérison est attestée par un ARN indétectable 12 semaines après l\'arrêt', 'Les antiviraux directs ne font que ralentir le virus sans jamais guérir'], r: 3, e: 'Contre le VHC, on obtient une guérison virologique (exception aux antiviraux virustatiques).' },
    { t: 'qcm', q: 'Un patient sous sofosbuvir reçoit de l\'amiodarone. Quel risque surveiller ?', c: ['Une bradycardie', 'Une hyperglycémie', 'Une rupture tendineuse', 'Une coloration des dents'], r: 0, e: '' },
    { t: 'qcm', q: 'Quelle toxicité est surtout à surveiller sous ribavirine ?', c: ['Anémie (NFS)', 'Ototoxicité', 'Photosensibilisation', 'Hyperkaliémie'], r: 0, e: 'Adaptation de dose si nécessaire.' },
    { t: 'multi', q: 'Quels effets indésirables de l\'interféron imposent une surveillance ?', c: ['Leuco-neutropénie', 'Thrombopénie', 'Hypothyroïdie', 'Syndrome dépressif', 'Hypertrophie gingivale'], r: [0, 1, 2, 3], e: '' }
  ]);

  plus('e-b1c2-antifongiques', [
    { t: 'qcm', q: 'M. C., greffé rénal sous tacrolimus, reçoit du miconazole gel buccal pour un muguet. Quelques jours plus tard, son taux de tacrolimus est très élevé. Pourquoi ?', c: ['Interaction : le miconazole passe dans le sang et inhibe le métabolisme du tacrolimus', 'Le miconazole est néphrotoxique', 'Le tacrolimus a été mal dosé', 'Le muguet augmente le tacrolimus'], r: 0, e: 'Exemple du cours : surdosage sanguin de tacrolimus après miconazole topique.' },
    { t: 'qcm', q: 'Un patient sous AVK a un muguet. Quel traitement est contre-indiqué ?', c: ['Miconazole gel buccal', 'Bain de bouche au bicarbonate', 'Amphotéricine B en suspension', 'Soins de bouche'], r: 0, e: 'Risque de surdosage en AVK et d\'hémorragie.' },
    { t: 'qcm', q: 'Laquelle de ces associations classe / mode d\'action est FAUSSE ?', c: ['Polyènes : liaison à l\'ergostérol, fongicides', 'Azolés : inhibition de la synthèse d\'ergostérol, fongistatiques', 'Échinocandines : inhibition de la synthèse des glucanes de la paroi', 'Flucytosine : inhibition de la synthèse d\'ergostérol'], r: 3, e: 'La flucytosine est un antimétabolite qui bloque le cycle cellulaire.' },
    { t: 'qcm', q: 'Pendant une perfusion d\'amphotéricine B, la kaliémie passe à 3,0 mmol/L. Quel mécanisme ?', c: ['Déséquilibre ionique induit (hypokaliémie, hypomagnésémie)', 'Hémolyse in vitro', 'Effet normal sans conséquence', 'Interaction avec le paracétamol'], r: 0, e: 'Surveiller ionogramme et créatinine.' },
    { t: 'multi', q: 'Quelles sont des indications de l\'amphotéricine B ?', c: ['Candidoses', 'Cryptococcose', 'Mucormycoses', 'Traitement empirique des neutropénies fébriles', 'Pityriasis versicolor'], r: [0, 1, 2, 3], e: 'Le pityriasis versicolor se traite par gel moussant de kétoconazole.' },
    { t: 'qcm', q: 'Un patient sous voriconazole pour une aspergillose invasive : pourquoi doser le médicament ?', c: ['Marge thérapeutique étroite et nombreuses interactions', 'Pour mesurer la parasitémie', 'Parce qu\'il est fongicide', 'Ce n\'est jamais utile'], r: 0, e: 'Suivi thérapeutique pharmacologique recommandé pour les azolés.' },
    { t: 'multi', q: 'Quelles surveillances spécifiques sous voriconazole ?', c: ['Fonction hépatique', 'Fonction rénale', 'Signes cutanés', 'Audiogramme systématique', 'Scotch-test'], r: [0, 1, 2], e: 'Pour l\'itraconazole : signes de neuropathie.' },
    { t: 'qcm', q: 'Quelle surveillance spécifique sous caspofungine ?', c: ['Fonction hépatique', 'Fond d\'œil', 'Uricémie', 'Audiogramme'], r: 0, e: '' },
    { t: 'qcm', q: 'Un enfant a une teigne du cuir chevelu. Quel traitement ?', c: ['Griséofulvine per os', 'Crème d\'éconazole seule 3 jours', 'Amphotéricine B IV', 'Gel moussant de kétoconazole seul'], r: 0, e: '' },
    { t: 'qcm', q: 'Pour un onyxis à Candida avec périonyxis, quel traitement selon le cours ?', c: ['Polyènes locaux (fluconazole per os possible)', 'Griséofulvine', 'Gel moussant de kétoconazole', 'Vernis à l\'amorolfine seul'], r: 0, e: 'Le vernis vise l\'onyxis à dermatophytes.' },
    { t: 'qcm', q: 'Antifongiques : laquelle de ces propositions est FAUSSE ?', c: ['La terbinafine per os traite les dermatophytoses rebelles', 'Les antifongiques locaux peuvent passer dans le sang', 'Une mycose profonde se traite 6 à 12 semaines ou plus', 'La griséofulvine est indiquée dans la candidémie'], r: 3, e: 'La candidémie se traite par échinocandine IV.' },
    { t: 'multi', q: 'Quels facteurs expliquent l\'augmentation des mycoses systémiques ?', c: ['Antibiothérapies à large spectre', 'Chimiothérapies cytotoxiques', 'Greffes d\'organes ou de cellules', 'Procédures chirurgicales invasives', 'Vaccination antigrippale'], r: [0, 1, 2, 3], e: '' },
    { t: 'qcm', q: 'Quel antifongique est associé à l\'amphotéricine B et impose un hémogramme ?', c: ['Flucytosine', 'Fluconazole', 'Terbinafine', 'Miconazole'], r: 0, e: '' },
    { t: 'qcm', q: 'Quel azolé est le traitement de 2e ligne des candidoses invasives et de 1re ligne de l\'aspergillose invasive ?', c: ['Voriconazole', 'Fluconazole', 'Kétoconazole', 'Éconazole'], r: 0, e: '' },
    { t: 'multi', q: 'Quelles précautions pour une perfusion d\'amphotéricine B IV ?', c: ['Perfusion lente', 'Hyperhydratation', 'Dose totale cumulée < 5 g', 'Prémédication et dose test', 'Perfusion en bolus rapide'], r: [0, 1, 2, 3], e: '' }
  ]);

  /* Mélange déterministe des propositions pour varier la place de la bonne réponse */
  (() => {
    let g = 7;
    const rnd = () => (g = (g * 9301 + 49297) % 233280) / 233280;
    IFSI.services.filter(s => s.id.startsWith('e-b1c2-')).forEach(s => s.questions.forEach(q => {
      if (!Array.isArray(q.c) || (q.t !== 'qcm' && q.t !== 'multi')) return;
      const idx = q.c.map((_, i) => i);
      for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
      const old = q.c.slice();
      q.c = idx.map(i => old[i]);
      if (q.t === 'qcm') q.r = idx.indexOf(q.r);
      else q.r = q.r.map(x => idx.indexOf(x)).sort((a, b) => a - b);
    }));
  })();
})();
