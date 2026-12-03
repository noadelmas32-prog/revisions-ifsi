/* Complément « Réussis ton IFSI » — L'asthme (UE B.1, chapitre Système respiratoire).
   Notes de révision écrites pour le jeu après lecture du cours en ligne (version du 6 novembre 2023). Ce n'est PAS un cours de l'IFSI de Noa. */
(() => {
  const SRC = 'Réussis ton IFSI — L\'asthme';
  const C = IFSI.cours = IFSI.cours || {}, O = IFSI.ouvertes = IFSI.ouvertes || [], D = IFSI.dessin, ID = 'r-b1-asthme';

  IFSI.services.push({
    id: ID, domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales', cours: true, chapitre: 'Système respiratoire', origine: 'Complément hors IFSI : notes écrites à partir du cours « L\'asthme » de Réussis ton IFSI',
    nom: 'L\'asthme (Réussis ton IFSI)', lieu: 'Pneumologie', icone: '🌬️', couleur: '#8ecae6',
    sources: [SRC],
    fiche: [
      'Asthme : inflammation chronique des bronches, avec une obstruction variable et le plus souvent réversible.',
      'En crise : le muscle des bronches se contracte, la muqueuse gonfle, le mucus augmente.',
      'Déclencheurs : allergènes (pollens, acariens), infections virales, tabac et irritants, air froid, effort, reflux, aspirine.',
      'Signes : dyspnée expiratoire sifflante, oppression thoracique, toux sèche, surtout la nuit ou au réveil.',
      'Gravité : parle par mots, assis penché en avant, agité, FR > 30, FC > 120, SpO₂ < 90 %, DEP < 50 % de la meilleure valeur.',
      'Diagnostic : spirométrie (obstruction réversible après bronchodilatateur), débit expiratoire de pointe, radiographie pour écarter autre chose.',
      'Asthme aigu grave : complication majeure, jusqu\'à l\'arrêt respiratoire.',
      'Bronchodilatateurs : bêta-2-mimétiques de courte durée (salbutamol) pour la crise, de longue durée pour le fond ; anticholinergiques.',
      'Anti-inflammatoires : corticoïdes inhalés (se rincer la bouche après), oraux ou IV ; antileucotriènes.',
      'Crise : demi-assis, constantes, DEP, oxygène, traitements prescrits. Hors crise : éducation, technique d\'inhalation, éviction des déclencheurs.'
    ],
    questions: [
      { t: 'qcm', q: 'Comment définit-on l\'asthme ?', c: ['Une inflammation chronique des bronches avec une obstruction variable et réversible', 'Une infection aiguë des alvéoles', 'Une destruction définitive des alvéoles', 'Un caillot dans le poumon'], r: 0, e: 'La réversibilité le distingue de la BPCO.' },
      { t: 'multi', q: 'Que se passe-t-il dans les bronches pendant une crise ?', c: ['Le muscle bronchique se contracte', 'La muqueuse s\'enflamme et gonfle', 'Le mucus augmente', 'Les alvéoles se détruisent'], r: [0, 1, 2], e: 'Le calibre des bronches diminue.' },
      { t: 'multi', q: 'Quels facteurs peuvent déclencher une crise ?', c: ['Pollens, acariens', 'Infection virale', 'Fumée de tabac, parfums, air froid', 'Aspirine'], r: [0, 1, 2, 3], e: 'Aussi : effort, pollution, reflux gastro-œsophagien.' },
      { t: 'qcm', q: 'Quel type de dyspnée est typique de l\'asthme ?', c: ['Expiratoire et sifflante', 'Inspiratoire avec cornage', 'Uniquement à l\'effort intense', 'Sans bruit'], r: 0, e: 'On entend des sibilants.' },
      { t: 'qcm', q: 'À quel moment les symptômes surviennent-ils souvent ?', c: ['La nuit ou au réveil', 'Seulement l\'après-midi', 'Uniquement après les repas', 'Jamais au repos'], r: 0, e: 'On parle de symptômes paroxystiques.' },
      { t: 'multi', q: 'Quels signes témoignent d\'une crise grave ?', c: ['Le patient ne parle que par mots', 'Il est assis penché en avant, agité', 'Fréquence respiratoire supérieure à 30', 'SpO₂ inférieure à 90 % en air ambiant'], r: [0, 1, 2, 3], e: 'Aussi : FC > 120 et DEP < 50 % de la meilleure valeur.' },
      { t: 'qcm', q: 'Un débit expiratoire de pointe inférieur à 50 % de la meilleure valeur indique :', c: ['Une crise grave', 'Une crise légère', 'Un asthme bien contrôlé', 'Une mauvaise technique uniquement'], r: 0, e: 'Au-dessus de 50 %, on est dans les signes de lutte.' },
      { t: 'qcm', q: 'Que montre la spirométrie dans l\'asthme ?', c: ['Une obstruction réversible après bronchodilatateur', 'Une obstruction irréversible', 'Une restriction des volumes', 'Rien'], r: 0, e: 'C\'est le critère diagnostique clé.' },
      { t: 'qcm', q: 'Quel appareil simple utilise-t-on aux urgences ou à domicile ?', c: ['Le débitmètre de pointe (peak flow)', 'Le scanner', 'L\'échographe', 'L\'ECG'], r: 0, e: 'Il mesure le débit expiratoire de pointe.' },
      { t: 'qcm', q: 'Pourquoi fait-on une radiographie du thorax ?', c: ['Pour écarter un autre diagnostic', 'Pour voir l\'inflammation', 'Pour mesurer le souffle', 'Pour doser l\'oxygène'], r: 0, e: 'Elle est normale dans l\'asthme non compliqué.' },
      { t: 'vf', q: 'Tous les asthmatiques sont allergiques.', r: false, e: 'Les tests allergologiques aident mais ne suffisent pas au diagnostic.' },
      { t: 'qcm', q: 'Quelle est la complication majeure de l\'asthme ?', c: ['L\'asthme aigu grave', 'La bronchite', 'L\'hypertension', 'L\'emphysème'], r: 0, e: 'Il peut mener à l\'arrêt respiratoire.' },
      { t: 'qcm', q: 'Comment classe-t-on un asthme avec des symptômes deux jours par semaine ou moins ?', c: ['Intermittent', 'Persistant léger', 'Persistant modéré', 'Persistant sévère'], r: 0, e: 'Plus de deux fois par semaine : persistant léger ; tous les jours : modéré ; toute la journée : sévère.' },
      { t: 'vf', q: 'Un asthme peu sévère ne peut pas donner de crise grave.', r: false, e: 'La sévérité de fond ne prédit pas la gravité d\'une crise.' },
      { t: 'qcm', q: 'Quel médicament soulage rapidement une crise ?', c: ['Un bêta-2-mimétique de courte durée, comme le salbutamol (Ventoline)', 'Un corticoïde inhalé', 'Un antileucotriène', 'Un antibiotique'], r: 0, e: 'Il dilate les bronches en quelques minutes.' },
      { t: 'qcm', q: 'Que fait un bêta-2-mimétique ?', c: ['Il relâche le muscle bronchique', 'Il diminue l\'inflammation', 'Il fluidifie le mucus', 'Il tue les bactéries'], r: 0, e: 'Il stimule les récepteurs bêta-2 des bronches.' },
      { t: 'qcm', q: 'Que font les corticoïdes dans l\'asthme ?', c: ['Ils diminuent l\'inflammation des bronches', 'Ils dilatent immédiatement les bronches', 'Ils tuent les virus', 'Ils accélèrent le cœur'], r: 0, e: 'Inhalés pour le fond, oraux ou IV en crise.' },
      { t: 'qcm', q: 'Pourquoi se rincer la bouche après un corticoïde inhalé ?', c: ['Pour éviter une mycose buccale et la voix rauque', 'Pour mieux l\'absorber', 'Pour enlever le goût uniquement', 'Ce n\'est pas utile'], r: 0, e: 'C\'est un conseil d\'éducation essentiel.' },
      { t: 'qcm', q: 'Dans quel ordre prendre bronchodilatateur et corticoïde inhalés ?', c: ['D\'abord le bronchodilatateur, puis le corticoïde', 'D\'abord le corticoïde', 'En même temps', 'Peu importe'], r: 0, e: 'Les bronches ouvertes laissent mieux passer le corticoïde.' },
      { t: 'multi', q: 'Lesquels sont des bronchodilatateurs ?', c: ['Salbutamol', 'Terbutaline', 'Ipratropium', 'Béclométasone'], r: [0, 1, 2], e: 'La béclométasone est un corticoïde inhalé.' },
      { t: 'qcm', q: 'Que contiennent Seretide et Symbicort ?', c: ['Un bêta-2-mimétique de longue durée et un corticoïde', 'Deux antibiotiques', 'Un antileucotriène seul', 'De l\'adrénaline'], r: 0, e: 'Ce sont des associations pour le traitement de fond.' },
      { t: 'multi', q: 'Que fais-tu pendant une crise ?', c: ['J\'installe le patient demi-assis', 'Je surveille FR, FC, SpO₂ et signes de lutte', 'Je mesure le débit expiratoire de pointe', 'Je l\'allonge à plat'], r: [0, 1, 2], e: 'Oxygène, voie veineuse, traitements et gaz du sang sur prescription.' },
      { t: 'multi', q: 'Quels conseils pour limiter les acariens ?', c: ['Housses anti-acariens', 'Literie lavée régulièrement', 'Supprimer tapis et moquettes', 'Garder beaucoup de peluches'], r: [0, 1, 2], e: 'Aspirateur avec filtre adapté également.' },
      { t: 'qcm', q: 'Pourquoi l\'éducation thérapeutique est-elle centrale dans l\'asthme ?', c: ['Un patient qui connaît sa maladie et ses traitements gère mieux ses crises', 'Elle remplace les médicaments', 'Elle est obligatoire par la loi', 'Elle n\'a pas d\'intérêt'], r: 0, e: 'Technique d\'inhalation, observance, éviction, plan d\'action.' }
    ]
  });

  C[ID] = {
    essentiel: ['L\'asthme est une <b>inflammation chronique</b> des bronches ; en crise, elles se ferment de façon <b>réversible</b>.',
      'Trois mécanismes en crise : <b>bronchospasme</b>, <b>œdème</b> de la muqueuse, <b>excès de mucus</b>.',
      'Repérer la <b>gravité</b> : parole, position, fréquences, saturation, débit de pointe.',
      'Deux familles : <b>bronchodilatateurs</b> (ouvrir) et <b>anti-inflammatoires</b> (calmer).'],
    sections: [
      { h: 'Rappel : l\'arbre bronchique', l: ['Trachée → bronches principales → lobaires → segmentaires → bronchioles → sacs alvéolaires.', 'Le muscle lisse des bronchioles règle leur calibre : c\'est lui qui se contracte dans l\'asthme.'] },
      { h: 'Ce qui déclenche une crise', tab: { h: ['Type', 'Exemples'], r: [['Allergènes', 'Pollens, acariens'], ['Infections', 'Infections respiratoires virales surtout'], ['Irritants', 'Tabac, cannabis, cocaïne, parfums, produits ménagers, pollution, air froid, reflux gastro-œsophagien'], ['Effort', 'Asthme d\'effort'], ['Médicament', 'Aspirine']] },
        note: 'Repères chiffrés du cours : environ 4 millions d\'asthmatiques en France ; 15 à 20 % des asthmes de l\'adulte sont d\'origine professionnelle.' },
      { h: 'Les signes', l: ['Gêne respiratoire, <b>dyspnée expiratoire sifflante</b>, oppression thoracique.', 'Toux sèche isolée, sensation d\'étouffement, agitation, anxiété.', 'Symptômes par crises, souvent <b>la nuit ou au réveil</b>.'] },
      { h: 'Évaluer la gravité', tab: { h: ['', 'Signes de lutte', 'Signes de gravité'], r: [['Parole', 'Fait des phrases', 'Ne dit que des mots'], ['Position', 'Préfère être assis', 'Assis, penché en avant'], ['Comportement', 'Calme', 'Agité'], ['Fréquence respiratoire', 'Augmentée', '> 30/min'], ['Fréquence cardiaque', '> 100/min', '> 120/min'], ['SpO₂ en air ambiant', '< 95 %', '< 90 %'], ['Débit expiratoire de pointe', '> 50 % de la meilleure valeur', '< 50 %'], ['Muscles accessoires', '', 'Utilisés']] } },
      { h: 'Les examens', tab: { h: ['Examen', 'Intérêt'], r: [['Spirométrie (EFR)', 'Trouble ventilatoire obstructif réversible après bronchodilatateur'], ['Débit expiratoire de pointe', 'Suivi à domicile et aux urgences'], ['Radiographie du thorax', 'Écarter un autre diagnostic'], ['Tests de provocation bronchique', 'Mesurer la variabilité du calibre des bronches'], ['Tests allergologiques', 'Chercher un allergène ; un asthmatique n\'est pas forcément allergique'], ['NFS, gaz du sang', 'Inflammation, échanges gazeux']] } },
      { h: 'Sévérité de fond', tab: { h: ['Classe', 'Symptômes'], r: [['Intermittent', '2 jours par semaine ou moins, pas de retentissement'], ['Persistant léger', 'Plus de 2 fois par semaine, gêne légère'], ['Persistant modéré', 'Tous les jours, limite certaines activités'], ['Persistant sévère', 'Toute la journée, gêne importante']] },
        note: 'La sévérité de fond <b>ne prédit pas</b> la gravité d\'une crise.' },
      { h: 'L\'asthme aigu grave', l: ['Complication majeure : tachypnée, retentissement sur le cœur et la circulation, troubles de la parole et de la conscience, asphyxie.', 'Complications : insuffisance respiratoire aiguë jusqu\'à l\'arrêt, pneumothorax, atélectasie, arrêt cardio-respiratoire.'] },
      { h: 'Les traitements', tab: { h: ['Famille', 'Exemples', 'À savoir'], r: [['Bêta-2-mimétiques de courte durée', 'Salbutamol (Ventoline), terbutaline (Bricanyl)', 'Traitement de la crise'], ['Bêta-2-mimétiques de longue durée', 'Salmétérol, formotérol', 'Traitement de fond, associés à un corticoïde'], ['Anticholinergiques', 'Ipratropium (Atrovent)', 'Bronchodilatateur'], ['Corticoïdes inhalés', 'Béclométasone (Bécotide), budésonide (Pulmicort)', 'Se rincer la bouche après'], ['Corticoïdes oraux ou IV', 'Prednisone (Cortancyl), méthylprednisolone', 'En crise'], ['Antileucotriènes', 'Montélukast (Singulair)', 'Anti-inflammatoire en comprimé'], ['Associations', 'Seretide, Symbicort', 'Bêta-2 longue durée + corticoïde']] } },
      { h: 'Rôle infirmier', l: ['<b>En crise</b> : position demi-assise, constantes, signes de lutte, débit de pointe, oxygène, voie veineuse, traitements prescrits et leurs effets, gaz du sang sur prescription ; ventilation si gravité extrême, sur décision médicale.', '<b>Hors crise</b> : éducation thérapeutique (rôle de chaque traitement, bronchodilatateur avant corticoïde, rinçage de la bouche, technique d\'inhalation, observance).', '<b>Environnement</b> : éviter tabac, pollution, allergènes ; lutte contre les acariens ; activité physique adaptée.', '<b>Suivi</b> régulier, école de l\'asthme.'] }
    ],
    chiffres: [['> 30/min', 'FR de gravité'], ['> 120/min', 'FC de gravité'], ['< 90 %', 'SpO₂ de gravité'], ['< 50 %', 'DEP de gravité'], ['≈ 4 millions', 'asthmatiques en France (2021)'], ['1 000 à 1 500', 'décès par an en France']],
    pieges: ['Asthme = obstruction <b>réversible</b> ; BPCO = <b>peu réversible</b>.', 'Crise : <b>courte durée</b> (salbutamol). Fond : <b>longue durée</b> + corticoïde.', 'Un patient qui se <b>tait</b> et s\'<b>agite</b> va plus mal, pas mieux.', 'Corticoïde inhalé : <b>rinçage</b> de la bouche.', 'L\'<b>aspirine</b> peut déclencher une crise.'],
    cas: [{ t: 'Léa, 19 ans, asthmatique, arrive essoufflée : elle ne dit que quelques mots, est assise penchée en avant, FR 34, SpO₂ 88 %.', r: ['Ce sont des signes de gravité.', 'Je l\'installe assise, je reste avec elle, je mets l\'oxygène selon le protocole et j\'appelle le médecin en urgence.', 'Je prépare le bronchodilatateur et le corticoïde prescrits, une voie veineuse, et je surveille FR, FC, SpO₂ et conscience.'] },
      { t: 'Avant sa sortie, M. B. montre comment il prend ses deux inhalateurs : corticoïde d\'abord, puis Ventoline, sans se rincer la bouche.', r: ['Je lui explique de prendre d\'abord le bronchodilatateur, puis le corticoïde.', 'Je lui montre comment se rincer la bouche après le corticoïde pour éviter mycose et voix rauque.', 'Je vérifie sa technique d\'inhalation et je lui donne un plan d\'action en cas de crise.'] }],
    retenir: ['Inflammation + bronchospasme + mucus.', 'Sifflements expiratoires, la nuit.', 'Gravité : mots, penché en avant, FR > 30, SpO₂ < 90 %, DEP < 50 %.', 'Salbutamol en crise ; corticoïde inhalé en fond.', 'Bronchodilatateur d\'abord, rinçage après le corticoïde.'],
    doutes: ['Ce thème vient du site Réussis ton IFSI ; vérifie s\'il recoupe ton cours de pneumologie de l\'IFSI.', 'Seuils de gravité : ce cours sépare « signes de lutte » et « signes de défaillance » ; d\'autres références classent un peu différemment (crise modérée, grave, menaçant le pronostic vital). Retiens la classification de tes formateurs.', 'Les classes de sévérité de fond citées ici suivent un schéma ancien ; les recommandations actuelles parlent plutôt de « contrôle » de l\'asthme. À vérifier.']
  };

  O.push(
    { id: 'o-rti-ast-1', theme: ID, q: 'Explique ce qui se passe dans les bronches pendant une crise d\'asthme.', src: SRC,
      attendu: 'Chez l\'asthmatique, les bronches sont en permanence un peu enflammées. Au contact d\'un facteur déclenchant (allergène, infection, irritant, effort), l\'inflammation devient excessive. Trois phénomènes ferment les bronches : le muscle lisse se contracte (bronchospasme), la muqueuse gonfle (œdème) et la production de mucus augmente. L\'air passe mal, surtout à l\'expiration, d\'où la dyspnée sifflante. Cette obstruction est réversible.',
      cles: ['Inflammation chronique', 'Facteur déclenchant', 'Bronchospasme', 'Œdème de la muqueuse', 'Hypersécrétion de mucus', 'Obstruction réversible'] },
    { id: 'o-rti-ast-2', theme: ID, q: 'Quels signes de gravité recherches-tu devant une crise d\'asthme ?', src: SRC,
      attendu: 'Le patient ne parle que par mots, il est assis penché en avant, agité. La fréquence respiratoire dépasse 30 par minute, la fréquence cardiaque 120, la saturation est inférieure à 90 % en air ambiant, le débit expiratoire de pointe est inférieur à 50 % de sa meilleure valeur, il utilise ses muscles respiratoires accessoires. À l\'extrême : troubles de la conscience, épuisement.',
      cles: ['Parle par mots', 'Assis penché en avant, agité', 'FR > 30/min', 'FC > 120/min', 'SpO₂ < 90 %', 'DEP < 50 %', 'Muscles accessoires'] },
    { id: 'o-rti-ast-3', theme: ID, cas: 'Tom, 16 ans, sort de l\'hôpital avec Ventoline et un corticoïde inhalé.', q: 'Quelle éducation thérapeutique lui proposes-tu ?', src: SRC,
      attendu: 'Je lui explique sa maladie et le rôle de chaque traitement : la Ventoline ouvre les bronches en cas de crise, le corticoïde traite l\'inflammation au long cours et se prend tous les jours même sans symptôme. Je vérifie sa technique d\'inhalation. Je lui apprends à prendre le bronchodilatateur avant le corticoïde et à se rincer la bouche après le corticoïde. Je l\'aide à repérer et éviter ses facteurs déclenchants (tabac, allergènes), à reconnaître les signes d\'une crise grave et à savoir quand appeler. Je l\'oriente vers une école de l\'asthme et le suivi médical.',
      cles: ['Rôle de chaque traitement', 'Ventoline : crise ; corticoïde : fond quotidien', 'Technique d\'inhalation', 'Bronchodilatateur avant corticoïde', 'Rinçage de la bouche', 'Éviction des déclencheurs', 'Signes de gravité, quand appeler'] }
  );

  const S = (id, titre, corps) => D.ajouter({ id, theme: ID, titre, source: SRC + ' (tableau écrit pour le jeu)' }, corps);
  S('s-rti-ast-mecanisme', 'Les trois mécanismes de la crise', D.tableau({ cols: ['Ce qui se passe', 'Mécanisme'], larg: [380, 260], lignes: [
    ['=Le muscle bronchique se contracte', { n: 'Bronchospasme', alt: ['bronchoconstriction'] }], ['=La muqueuse gonfle', { n: 'Œdème', alt: ['oedeme', 'inflammation'] }], ['=Le mucus augmente', { n: 'Hypersécrétion', alt: ['hypersecretion', 'mucus', 'hypersécrétion de mucus'] }]] }));
  S('s-rti-ast-gravite', 'Les seuils de gravité d\'une crise', D.tableau({ cols: ['Paramètre', 'Seuil de gravité'], larg: [340, 260], lignes: [
    ['=Fréquence respiratoire', { n: '> 30/min', alt: ['30', 'plus de 30'] }], ['=Fréquence cardiaque', { n: '> 120/min', alt: ['120', 'plus de 120'] }], ['=SpO₂ en air ambiant', { n: '< 90 %', alt: ['90', '90 %', 'moins de 90'] }], ['=Débit expiratoire de pointe', { n: '< 50 %', alt: ['50', '50 %', 'moins de 50'] }]] }));
  S('s-rti-ast-traitements', 'Crise ou fond ?', D.tableau({ cols: ['Médicament', 'Crise ou fond'], larg: [380, 220], lignes: [
    ['=Salbutamol (Ventoline)', 'Crise'], ['=Corticoïde inhalé', 'Fond'], ['=Seretide, Symbicort', 'Fond'], ['=Montélukast (Singulair)', 'Fond']] }));
  S('s-rti-ast-ordre', 'Les inhalateurs dans le bon ordre', D.chaine({ titre: 'Matin et soir', w: 190, etapes: [
    { n: 'Bronchodilatateur', alt: ['bêta-2-mimétique', 'ventoline'] }, { n: 'Corticoïde inhalé', alt: ['corticoïde', 'corticoide'] }, { n: 'Rinçage de la bouche', alt: ['se rincer la bouche', 'rinçage'] }] }));
})();
