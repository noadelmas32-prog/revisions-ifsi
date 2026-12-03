/* Complément « Réussis ton IFSI » — La BPCO (UE B.1, chapitre Système respiratoire).
   Notes de révision écrites pour le jeu après lecture du cours en ligne (version du 6 juillet 2023). Ce n'est PAS un cours de l'IFSI de Noa. */
(() => {
  const SRC = 'Réussis ton IFSI — La bronchopneumopathie chronique obstructive';
  const C = IFSI.cours = IFSI.cours || {}, O = IFSI.ouvertes = IFSI.ouvertes || [], D = IFSI.dessin, ID = 'r-b1-bpco';

  IFSI.services.push({
    id: ID, domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales', cours: true, chapitre: 'Système respiratoire', origine: 'Complément hors IFSI : notes écrites à partir du cours « La bronchopneumopathie chronique obstructive » de Réussis ton IFSI',
    nom: 'La BPCO (Réussis ton IFSI)', lieu: 'Pneumologie', icone: '🚬', couleur: '#6c757d',
    sources: [SRC],
    fiche: [
      'BPCO : maladie respiratoire chronique, progressive, avec une obstruction des bronches qui ne disparaît pas sous bronchodilatateur.',
      'Cause principale : le tabac (environ 8 cas sur 10). Aussi : pollution, expositions professionnelles, déficit génétique en alpha-1 antitrypsine.',
      'Mécanisme : inflammation, parois épaissies, mucus en excès, bronches rétrécies ; souvent associée à l\'emphysème (alvéoles détruites).',
      'Définition clinique : toux et crachats au moins 3 mois par an, 2 années de suite.',
      'Au long cours : expiration allongée, thorax distendu, hippocratisme digital.',
      'Exacerbation : dyspnée qui augmente, position du tripode, cyanose, sueurs, troubles de la vigilance, flapping tremor (hypercapnie).',
      'Diagnostic : spirométrie, obstruction non réversible. Le VEMS baisse plus vite chez le fumeur ; l\'arrêt du tabac freine cette chute.',
      'Complications : exacerbations, surinfections, hypertension pulmonaire, insuffisance respiratoire chronique sous oxygène.',
      'Oxygène prudent : débit réglé sur la saturation cible fixée par le médecin (parfois 88 à 92 %), pour éviter d\'aggraver l\'hypercapnie.',
      'Long terme : arrêt du tabac, vaccins grippe et pneumocoque, kinésithérapie, activité physique, traitements inhalés ; prudence avec morphiniques et benzodiazépines.'
    ],
    questions: [
      { t: 'qcm', q: 'Quelle est la cause principale de la BPCO ?', c: ['Le tabac', 'Une allergie', 'Un virus', 'L\'asthme de l\'enfance'], r: 0, e: 'Environ 80 % des cas.' },
      { t: 'multi', q: 'Quelles autres causes peut avoir une BPCO ?', c: ['La pollution', 'Une exposition professionnelle', 'Un déficit en alpha-1 antitrypsine', 'Une carence en fer'], r: [0, 1, 2], e: 'Le déficit en alpha-1 antitrypsine est une cause génétique.' },
      { t: 'qcm', q: 'En quoi la BPCO diffère-t-elle de l\'asthme ?', c: ['Son obstruction ne disparaît pas sous bronchodilatateur', 'Elle est toujours allergique', 'Elle est guérissable', 'Elle ne touche que l\'enfant'], r: 0, e: 'Asthme : obstruction réversible ; BPCO : non réversible et progressive.' },
      { t: 'qcm', q: 'Qu\'est-ce que l\'emphysème ?', c: ['Une dilatation permanente des espaces aériens avec destruction des alvéoles', 'Une infection des bronches', 'Un excès de mucus', 'Un caillot pulmonaire'], r: 0, e: 'Il est souvent associé à la BPCO, mais pas toujours.' },
      { t: 'qcm', q: 'Quelle est la définition clinique de la bronchite chronique liée à la BPCO ?', c: ['Toux et crachats au moins 3 mois par an pendant 2 ans de suite', 'Une toux d\'une semaine', 'Une fièvre récurrente', 'Un essoufflement à l\'effort intense'], r: 0, e: 'Avec souvent sifflements et dyspnée.' },
      { t: 'multi', q: 'Quels signes s\'installent au long cours ?', c: ['Expiration allongée', 'Thorax distendu', 'Hippocratisme digital', 'Bradycardie'], r: [0, 1, 2], e: 'L\'hippocratisme : bouts des doigts élargis, ongles bombés.' },
      { t: 'qcm', q: 'Qu\'est-ce que la position du tripode ?', c: ['Assis penché en avant, mains sur les genoux', 'Allongé sur le dos', 'Debout, bras levés', 'Allongé sur le côté'], r: 0, e: 'Le patient fixe ses épaules pour aider ses muscles respiratoires.' },
      { t: 'qcm', q: 'Comment recherche-t-on un flapping tremor (astérixis) ?', c: ['Bras tendus, yeux fermés : on observe des battements des mains', 'En tapant sur le genou', 'En faisant tousser', 'En mesurant la saturation'], r: 0, e: 'Il traduit souvent une hypercapnie.' },
      { t: 'multi', q: 'Quels signes doivent alerter lors d\'une exacerbation ?', c: ['Dyspnée qui s\'aggrave, polypnée', 'Cyanose, sueurs', 'Troubles de la vigilance, confusion', 'Appétit augmenté'], r: [0, 1, 2], e: 'Aussi : hémoptysie, tremblements, détresse respiratoire.' },
      { t: 'multi', q: 'Qu\'est-ce qui peut déclencher une exacerbation ?', c: ['Une infection respiratoire', 'La pollution', 'Une défaillance cardiaque gauche', 'Un repas copieux'], r: [0, 1, 2], e: 'L\'infection est la cause la plus fréquente.' },
      { t: 'qcm', q: 'Quel examen pose le diagnostic de BPCO ?', c: ['La spirométrie', 'La radiographie seule', 'La prise de sang', 'L\'ECG'], r: 0, e: 'Elle montre une obstruction non réversible après bronchodilatateur.' },
      { t: 'qcm', q: 'Que mesure le VEMS ?', c: ['Le volume expiré pendant la première seconde d\'une expiration forcée', 'Le volume d\'une respiration calme', 'La saturation', 'La fréquence respiratoire'], r: 0, e: 'Volume expiratoire maximal par seconde.' },
      { t: 'qcm', q: 'Que se passe-t-il pour le VEMS quand un fumeur arrête de fumer ?', c: ['Sa baisse ralentit', 'Il redevient normal immédiatement', 'Il baisse plus vite', 'Rien ne change'], r: 0, e: 'Le VEMS baisse avec l\'âge chez tous, mais plus vite chez le fumeur.' },
      { t: 'multi', q: 'Quelles complications guettent le patient BPCO ?', c: ['Exacerbations et décompensation', 'Surinfections', 'Hypertension artérielle pulmonaire', 'Insuffisance respiratoire chronique sous oxygène'], r: [0, 1, 2, 3], e: 'Le tabac en accélère l\'évolution.' },
      { t: 'qcm', q: 'Quel bronchodilatateur utilise-t-on en cas de crise ?', c: ['Un bronchodilatateur de courte durée d\'action', 'Un bronchodilatateur de longue durée', 'Un antibiotique', 'Un anticoagulant'], r: 0, e: 'Les longues durées (Spiriva, par exemple) sont le traitement de fond.' },
      { t: 'qcm', q: 'Pourquoi l\'oxygène se donne-t-il avec prudence chez le patient BPCO ?', c: ['Un débit trop fort peut aggraver l\'hypercapnie', 'Il est inefficace', 'Il est contre-indiqué', 'Il provoque une allergie'], r: 0, e: 'Mais on ne le refuse pas : l\'hypoxie tue. On vise la saturation fixée par le médecin.' },
      { t: 'vf', q: 'Il ne faut jamais donner d\'oxygène à un patient BPCO.', r: false, e: 'C\'est une idée fausse et dangereuse : on donne l\'oxygène avec une cible de saturation prescrite.' },
      { t: 'qcm', q: 'Quelle saturation cible est souvent fixée chez un patient BPCO sévère, selon le cours ?', c: ['Environ 88 %', '100 %', '70 %', '50 %'], r: 0, e: 'C\'est le médecin qui la fixe ; on règle l\'oxygène en fonction.' },
      { t: 'multi', q: 'Quels médicaments doivent être maniés avec prudence chez le patient BPCO ?', c: ['Les morphiniques', 'Les benzodiazépines', 'L\'oxygène à fort débit', 'Le paracétamol'], r: [0, 1, 2], e: 'Ils peuvent diminuer la ventilation.' },
      { t: 'multi', q: 'Quels vaccins recommande-t-on ?', c: ['Grippe (chaque année)', 'Pneumocoque', 'Fièvre jaune', 'Rage'], r: [0, 1], e: 'On traite aussi les foyers infectieux ORL et dentaires.' },
      { t: 'multi', q: 'Que comprend la prise en charge au long cours ?', c: ['Arrêt du tabac', 'Kinésithérapie respiratoire', 'Activité physique', 'Repos strict au lit'], r: [0, 1, 2], e: 'Plus les traitements inhalés et l\'oxygène si insuffisance respiratoire chronique.' },
      { t: 'qcm', q: 'Pendant une exacerbation, dans quelle position aides-tu le patient ?', c: ['Une position qui facilite la respiration, assise ou demi-assise', 'À plat dos', 'Tête en bas', 'Sur le ventre'], r: 0, e: 'Et tu lui enseignes une respiration efficace, lèvres pincées par exemple.' }
    ]
  });

  C[ID] = {
    essentiel: ['La BPCO est une maladie <b>chronique</b>, <b>progressive</b> et <b>non réversible</b> des bronches, liée surtout au <b>tabac</b>.',
      'Elle rétrécit les bronches (inflammation, mucus) et s\'associe souvent à l\'<b>emphysème</b>.',
      'Le grand danger : l\'<b>exacerbation</b>, souvent infectieuse, avec risque d\'<b>hypercapnie</b>.',
      'Arrêter de fumer est le <b>seul</b> geste qui freine vraiment l\'évolution.'],
    sections: [
      { h: 'Causes et déclencheurs', tab: { h: ['Causes de la maladie', 'Déclencheurs des exacerbations'], r: [['Tabac (≈ 80 %)', 'Infection respiratoire basse, virale ou bactérienne'], ['Pollution', 'Pollution'], ['Expositions professionnelles', 'Défaillance cardiaque gauche'], ['Déficit en alpha-1 antitrypsine (génétique)', '']] },
        note: 'Repères du cours : 3,5 millions de Français atteints (2010), environ 17 000 décès en 2017, de plus en plus de femmes touchées.' },
      { h: 'Le mécanisme', l: ['Inflammation des voies aériennes → parois épaissies + mucus en excès → <b>calibre réduit</b>.', '<b>Emphysème</b> : espaces aériens dilatés de façon permanente, alvéoles détruites.', 'On peut avoir de l\'emphysème sans BPCO, et l\'inverse.', '<b>Exacerbation</b> : aggravation des symptômes, déclenchée par une infection ou la pollution.'] },
      { h: 'Les signes', tab: { h: ['Moment', 'Signes'], r: [['Définition', 'Toux et crachats au moins 3 mois par an, 2 années de suite ; sifflements, dyspnée'], ['Au long cours', 'Expiration allongée, thorax distendu, hippocratisme digital'], ['Exacerbation', 'Dyspnée et polypnée accrues, position du tripode, détresse respiratoire, hémoptysie, sueurs, tremblements, cyanose'], ['Retentissement neurologique', 'Troubles de la vigilance, confusion, flapping tremor (astérixis)']] } },
      { h: 'Le diagnostic', l: ['<b>Spirométrie</b> : trouble ventilatoire obstructif <b>non réversible</b> après bronchodilatateur.', '<b>VEMS</b> : volume expiré pendant la 1re seconde d\'une expiration forcée. Il baisse avec l\'âge chez tout le monde, plus vite chez le fumeur ; arrêter de fumer ralentit cette baisse.'] },
      { h: 'Les traitements', tab: { h: ['Situation', 'Traitement'], r: [['Crise', 'Bronchodilatateur de courte durée'], ['Fond', 'Bronchodilatateurs de longue durée (Spiriva, Symbicort, Seretide)'], ['Exacerbations répétées, symptômes graves', 'Corticoïdes'], ['Insuffisance respiratoire chronique', 'Oxygène au long cours'], ['Acidose respiratoire non compensée', 'Assistance ventilatoire, sur décision médicale']] } },
      { h: 'L\'oxygène chez le patient BPCO', l: ['Idée reçue : « pas d\'oxygène chez le BPCO ». En réalité, l\'<b>hypoxie</b> peut provoquer un arrêt cardiaque.', 'Le risque d\'un débit trop fort est d\'<b>aggraver l\'hypercapnie</b>.', 'Conduite : demander au médecin la <b>saturation cible</b> (parfois 88 %), régler le débit en conséquence et surveiller vigilance et fréquence respiratoire.'] },
      { h: 'Rôle infirmier', tab: { h: ['Moment', 'Actions'], r: [['Exacerbation', 'Chercher la cause ; traitements prescrits et leurs effets ; FR, PA, FC, SpO₂ ; position qui aide à respirer ; techniques de respiration ; oxygène prudent'], ['Au long cours', 'Arrêt du tabac et éviction de la pollution ; éducation thérapeutique ; vaccins grippe et pneumocoque ; soins des foyers ORL et dentaires ; kinésithérapie ; activité physique ; traitements inhalés ; oxygène si prescrit'], ['Toujours', 'Prudence avec morphiniques, benzodiazépines et oxygène à fort débit']] } }
    ],
    chiffres: [['≈ 80 %', 'des BPCO dues au tabac'], ['3 mois / 2 ans', 'définition de la bronchite chronique'], ['≈ 88 %', 'saturation cible parfois fixée'], ['≈ 17 000', 'décès en France en 2017']],
    pieges: ['BPCO = <b>non réversible</b> ; asthme = réversible.', 'Pas d\'oxygène « interdit » : un oxygène <b>dosé</b> sur une cible.', 'Un patient BPCO qui <b>somnole</b> sous oxygène : penser hypercapnie.', 'Le tripode est un signe de <b>gravité</b>, pas une posture de confort.'],
    cas: [{ t: 'M. A., 71 ans, BPCO, arrive avec une toux grasse depuis 3 jours, très essoufflé, assis en tripode, SpO₂ 84 %.', r: ['Exacerbation probablement infectieuse.', 'Je l\'installe assis, je mesure FR, FC, PA, température, vigilance, et j\'appelle le médecin.', 'Je demande la saturation cible et je règle l\'oxygène en conséquence ; je prépare bronchodilatateurs, gaz du sang et bilan prescrits.'] },
      { t: 'Une heure plus tard sous 6 L/min d\'oxygène, il somnole et a des sueurs ; ses mains « battent » quand il tend les bras.', r: ['Signes d\'hypercapnie : l\'oxygène à fort débit a pu l\'aggraver.', 'J\'alerte le médecin immédiatement ; je ne coupe pas l\'oxygène de moi-même.', 'Je prépare des gaz du sang et une éventuelle ventilation non invasive.'] }],
    retenir: ['Tabac, obstruction non réversible, progressive.', 'Toux et crachats 3 mois par an, 2 ans.', 'Exacerbation : tripode, cyanose, somnolence.', 'Oxygène sur une saturation cible.', 'Arrêt du tabac, vaccins, kiné, activité physique.'],
    doutes: ['Ce thème vient du site Réussis ton IFSI ; compare avec ton cours de pneumologie de l\'IFSI.', 'Saturation cible : le cours cite « parfois 88 % » ; on rencontre souvent une fourchette de 88 à 92 %. C\'est toujours le médecin qui la fixe.', 'Le mini-cas mentionne la respiration lèvres pincées et la ventilation non invasive : repères classiques que j\'ai ajoutés, le cours parle seulement de « techniques de respiration efficaces » et d\'« assistance ventilatoire ».']
  };

  O.push(
    { id: 'o-rti-bpco-1', theme: ID, q: 'Compare l\'asthme et la BPCO.', src: SRC + ' et « L\'asthme »',
      attendu: 'L\'asthme est une inflammation chronique des bronches, souvent depuis l\'enfance, avec une obstruction variable et réversible, des crises déclenchées par des allergènes, des infections ou des irritants. La BPCO est une maladie chronique, progressive et non réversible, le plus souvent due au tabac chez l\'adulte, avec toux et crachats chroniques et souvent de l\'emphysème. La spirométrie les distingue : obstruction réversible après bronchodilatateur dans l\'asthme, non réversible dans la BPCO.',
      cles: ['Asthme : inflammation chronique, réversible', 'Asthme : crises, déclencheurs', 'BPCO : progressive, non réversible', 'BPCO : tabac, adulte', 'BPCO : toux et crachats chroniques, emphysème', 'Spirométrie : réversibilité ou non'] },
    { id: 'o-rti-bpco-2', theme: ID, q: 'Pourquoi et comment administre-t-on l\'oxygène chez un patient BPCO ?', src: SRC,
      attendu: 'L\'oxygène est nécessaire, car l\'hypoxie peut provoquer un arrêt cardiaque. Mais chez certains patients BPCO, un débit trop élevé peut aggraver l\'hypercapnie. Je demande donc au médecin la saturation cible, souvent autour de 88 % dans les formes sévères, je règle le débit pour l\'atteindre et je surveille la saturation, la fréquence respiratoire, la vigilance, les sueurs et le flapping tremor, signes d\'hypercapnie.',
      cles: ['L\'hypoxie est dangereuse', 'Risque d\'hypercapnie si débit trop fort', 'Saturation cible prescrite', 'Débit adapté à la cible', 'Surveillance : SpO₂, FR, vigilance', 'Signes d\'hypercapnie : sueurs, somnolence, flapping'] },
    { id: 'o-rti-bpco-3', theme: ID, cas: 'Mme G., 64 ans, fumeuse, vient d\'apprendre qu\'elle a une BPCO.', q: 'Quelles mesures proposes-tu pour ralentir l\'évolution et éviter les exacerbations ?', src: SRC,
      attendu: 'L\'arrêt du tabac est la priorité : il ralentit la baisse du VEMS ; je lui propose un accompagnement. J\'explique la maladie et ses traitements inhalés, je vérifie sa technique. Je conseille les vaccins contre la grippe chaque année et contre le pneumocoque, et le traitement des foyers infectieux ORL et dentaires. J\'encourage l\'activité physique et la kinésithérapie respiratoire, l\'éviction de la pollution. Je lui apprends les signes d\'exacerbation à signaler et la prudence avec les médicaments sédatifs.',
      cles: ['Arrêt du tabac, accompagnement', 'Éducation aux traitements inhalés', 'Vaccins grippe et pneumocoque', 'Foyers ORL et dentaires', 'Activité physique, kinésithérapie', 'Signes d\'exacerbation à signaler', 'Prudence avec sédatifs'] }
  );

  const S = (id, titre, corps) => D.ajouter({ id, theme: ID, titre, source: SRC + ' (tableau écrit pour le jeu)' }, corps);
  S('s-rti-bpco-asthme', 'Asthme ou BPCO ?', D.tableau({ cols: ['Caractéristique', 'Asthme ou BPCO'], larg: [400, 220], lignes: [
    ['=Obstruction réversible sous bronchodilatateur', 'Asthme'], ['=Due au tabac dans 8 cas sur 10', 'BPCO'], ['=Souvent associée à l\'emphysème', 'BPCO'], ['=Crises souvent la nuit, depuis l\'enfance', 'Asthme'], ['=Toux et crachats 3 mois par an, 2 ans de suite', 'BPCO']] }));
  S('s-rti-bpco-signes', 'Quel signe pour quoi ?', D.tableau({ cols: ['Signe', 'Ce qu\'il traduit'], larg: [380, 260], lignes: [
    ['=Flapping tremor, somnolence, sueurs', { n: 'Hypercapnie', alt: ['excès de CO2'] }], ['=Bouts des doigts élargis, ongles bombés', { n: 'Hippocratisme digital', alt: ['hippocratisme'] }], ['=Assis penché, mains sur les genoux', { n: 'Position du tripode', alt: ['tripode'] }], ['=Lèvres et extrémités bleutées', { n: 'Cyanose' }]] }));
  S('s-rti-bpco-prevention', 'Ralentir la maladie', D.tableau({ cols: ['Objectif', 'Mesure'], larg: [380, 260], lignes: [
    ['=Freiner la chute du VEMS', { n: 'Arrêt du tabac', alt: ['sevrage tabagique', 'arrêter de fumer'] }], ['=Éviter les infections', { n: 'Vaccins', alt: ['vaccination', 'grippe et pneumocoque'] }], ['=Désencombrer, entretenir les muscles', { n: 'Kinésithérapie', alt: ['kiné', 'kinésithérapie respiratoire'] }], ['=Traiter l\'insuffisance respiratoire chronique', { n: 'Oxygène', alt: ['oxygénothérapie'] }]] }));
})();
