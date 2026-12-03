/* Complément « Réussis ton IFSI » — La fonction respiratoire (UE B.1, chapitre Système respiratoire).
   Notes de révision écrites pour le jeu après lecture du cours en ligne (version du 21 septembre 2024). Ce n'est PAS un cours de l'IFSI de Noa. */
(() => {
  const SRC = 'Réussis ton IFSI — La fonction respiratoire';
  const C = IFSI.cours = IFSI.cours || {}, O = IFSI.ouvertes = IFSI.ouvertes || [], D = IFSI.dessin, ID = 'r-b1-respiration';

  IFSI.services.push({
    id: ID, domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales', cours: true, chapitre: 'Système respiratoire', origine: 'Complément hors IFSI : notes écrites à partir du cours « La fonction respiratoire » de Réussis ton IFSI',
    nom: 'La fonction respiratoire (Réussis ton IFSI)', lieu: 'Pneumologie', icone: '🫁', couleur: '#219ebc',
    sources: [SRC],
    fiche: [
      'Rôle : apporter l\'oxygène au sang et éliminer le CO₂.',
      'Voies aériennes supérieures : nez et cavité nasale, pharynx, larynx. Elles réchauffent, humidifient et filtrent l\'air.',
      'Pharynx : carrefour de l\'air et des aliments ; trois étages (nasopharynx, oropharynx, laryngopharynx).',
      'Larynx : cordes vocales (voix) et épiglotte, qui ferme les voies aériennes pendant la déglutition.',
      'Voies inférieures : trachée (10 à 12 cm, anneaux de cartilage en C), bronches, bronchioles, alvéoles.',
      'Tapis muco-ciliaire : le mucus piège les particules, les cils les font remonter vers le pharynx.',
      'Poumon droit : 3 lobes ; poumon gauche : 2 lobes, à cause de la place du cœur. Plèvre : deux feuillets, viscéral et pariétal.',
      'Inspiration active (diaphragme et intercostaux externes) ; expiration passive au repos. Fréquence normale de l\'adulte : 12 à 15 par minute (selon ce cours).',
      'Volume courant ≈ 500 mL ; capacité vitale ≈ 4 800 mL ; capacité pulmonaire totale ≈ 6 000 mL.',
      'Hématose : le sang veineux devient artériel dans les alvéoles. L\'O₂ voyage surtout sur l\'hémoglobine, le CO₂ surtout sous forme de bicarbonates.'
    ],
    questions: [
      { t: 'multi', q: 'Quels organes forment les voies aériennes supérieures ?', c: ['Le nez et la cavité nasale', 'Le pharynx', 'Le larynx', 'La trachée'], r: [0, 1, 2], e: 'La trachée est le premier élément des voies inférieures.' },
      { t: 'multi', q: 'Quels sont les trois rôles du nez sur l\'air inspiré ?', c: ['Le réchauffer', 'L\'humidifier', 'Le filtrer', 'L\'oxygéner'], r: [0, 1, 2], e: 'Vaisseaux de la muqueuse, mucus et poils (vibrisses).' },
      { t: 'qcm', q: 'Quel organe sert de passage commun à l\'air et aux aliments ?', c: ['Le pharynx', 'La trachée', 'L\'œsophage', 'Le larynx'], r: 0, e: 'Il se divise en nasopharynx, oropharynx et laryngopharynx.' },
      { t: 'qcm', q: 'Où débouchent les trompes auditives (d\'Eustache) ?', c: ['Dans le nasopharynx', 'Dans le larynx', 'Dans la trachée', 'Dans l\'œsophage'], r: 0, e: 'Elles équilibrent la pression de part et d\'autre du tympan.' },
      { t: 'qcm', q: 'Quelle structure empêche les aliments d\'entrer dans la trachée ?', c: ['L\'épiglotte', 'La luette', 'Les amygdales', 'Les cordes vocales'], r: 0, e: 'Elle se rabat sur le larynx pendant la déglutition.' },
      { t: 'qcm', q: 'Où se trouvent les cordes vocales ?', c: ['Dans le larynx', 'Dans le pharynx', 'Dans la trachée', 'Dans les bronches'], r: 0, e: 'Leur vibration produit les sons.' },
      { t: 'qcm', q: 'Pourquoi la trachée reste-t-elle toujours ouverte ?', c: ['Grâce à ses anneaux de cartilage en forme de C', 'Grâce à la pression de l\'air', 'Parce qu\'elle est osseuse', 'Grâce au diaphragme'], r: 0, e: 'Sa face arrière, sans cartilage, touche l\'œsophage.' },
      { t: 'qcm', q: 'Quelle longueur fait la trachée, selon le cours ?', c: ['10 à 12 cm', '2 à 3 cm', '30 cm', '50 cm'], r: 0, e: 'Elle relie le larynx aux deux bronches principales.' },
      { t: 'qcm', q: 'Qu\'est-ce que le tapis muco-ciliaire ?', c: ['Le mucus qui piège les particules et les cils qui les font remonter', 'Un muscle de la trachée', 'Une membrane autour du poumon', 'Un réseau de vaisseaux'], r: 0, e: 'C\'est une première ligne de défense contre l\'infection.' },
      { t: 'qcm', q: 'Dans quel ordre l\'air descend-il ?', c: ['Trachée → bronches → bronchioles → alvéoles', 'Bronchioles → trachée → alvéoles → bronches', 'Alvéoles → bronches → trachée', 'Trachée → alvéoles → bronches'], r: 0, e: 'Les bronches se divisent en lobaires, puis segmentaires.' },
      { t: 'qcm', q: 'Combien de lobes a le poumon droit ?', c: ['3', '2', '4', '1'], r: 0, e: 'Supérieur, moyen et inférieur.' },
      { t: 'qcm', q: 'Pourquoi le poumon gauche n\'a-t-il que deux lobes ?', c: ['Il laisse de la place au cœur', 'Il est malade', 'Il n\'a pas de bronche', 'Il est plus haut'], r: 0, e: 'On parle d\'incisure cardiaque.' },
      { t: 'qcm', q: 'Qu\'est-ce que le hile pulmonaire ?', c: ['La zone de la face médiale où entrent bronches, vaisseaux et nerfs', 'Le sommet du poumon', 'La base du poumon', 'Une alvéole géante'], r: 0, e: 'L\'apex est le sommet, la base repose sur le diaphragme.' },
      { t: 'multi', q: 'Que sait-on de la plèvre ?', c: ['Elle a deux feuillets, viscéral et pariétal', 'Un liquide permet aux feuillets de glisser', 'Elle aide le poumon à suivre les mouvements du thorax', 'Elle produit le surfactant'], r: [0, 1, 2], e: 'Le surfactant est produit par des cellules des alvéoles.' },
      { t: 'qcm', q: 'À quoi sert le surfactant ?', c: ['À empêcher les alvéoles de s\'affaisser', 'À fabriquer le mucus', 'À transporter l\'oxygène', 'À contracter les bronches'], r: 0, e: 'Il diminue la tension superficielle dans les alvéoles.' },
      { t: 'qcm', q: 'Quel muscle est le principal muscle de l\'inspiration ?', c: ['Le diaphragme', 'Le grand pectoral', 'Les abdominaux', 'Le sterno-cléido-mastoïdien'], r: 0, e: 'En se contractant, il s\'abaisse et agrandit le thorax.' },
      { t: 'qcm', q: 'Au repos, l\'expiration est :', c: ['Passive', 'Active', 'Impossible', 'Toujours forcée'], r: 0, e: 'Elle devient active à l\'effort : intercostaux internes et abdominaux.' },
      { t: 'qcm', q: 'Quel est le volume courant d\'un adulte ?', c: ['Environ 500 mL', 'Environ 50 mL', 'Environ 5 L', 'Environ 2 L'], r: 0, e: 'C\'est l\'air qui entre et sort à chaque respiration calme.' },
      { t: 'qcm', q: 'Qu\'est-ce que le volume résiduel ?', c: ['L\'air qui reste dans les poumons après une expiration forcée', 'L\'air d\'une respiration calme', 'L\'air inspiré au maximum', 'L\'air des bronches'], r: 0, e: 'Environ 1 200 mL : il empêche les poumons de s\'affaisser.' },
      { t: 'qcm', q: 'Comment se calcule la capacité vitale ?', c: ['Volume de réserve inspiratoire + volume courant + volume de réserve expiratoire', 'Volume courant × fréquence', 'Volume résiduel + volume courant', 'Capacité totale × 2'], r: 0, e: 'Environ 4 800 mL ; avec le volume résiduel, on obtient la capacité pulmonaire totale (≈ 6 L).' },
      { t: 'qcm', q: 'Qu\'est-ce que l\'hématose ?', c: ['La transformation du sang veineux en sang artériel dans les alvéoles', 'La fabrication des globules rouges', 'Un saignement du poumon', 'La coagulation'], r: 0, e: 'L\'O₂ passe dans le sang, le CO₂ passe dans l\'alvéole.' },
      { t: 'qcm', q: 'Comment l\'oxygène est-il surtout transporté dans le sang ?', c: ['Fixé à l\'hémoglobine', 'Dissous dans le plasma', 'Sous forme de bicarbonates', 'Dans les plaquettes'], r: 0, e: 'C\'est l\'oxyhémoglobine.' },
      { t: 'multi', q: 'Sous quelles formes le CO₂ est-il transporté ?', c: ['Dissous dans le plasma', 'Sous forme de bicarbonates', 'Fixé à l\'hémoglobine', 'Fixé aux plaquettes'], r: [0, 1, 2], e: 'Son élimination règle l\'équilibre acide-base.' },
      { t: 'qcm', q: 'Que désigne l\'hypoxémie ?', c: ['Un manque d\'oxygène dans le sang artériel', 'Un excès de CO₂', 'Un manque d\'oxygène dans les tissus', 'Un arrêt respiratoire'], r: 0, e: 'L\'hypoxie, c\'est le manque d\'oxygène au niveau des tissus.' },
      { t: 'qcm', q: 'Que désigne l\'hypercapnie ?', c: ['Un excès de CO₂ dans le sang', 'Un manque de CO₂', 'Un excès d\'oxygène', 'Une respiration rapide'], r: 0, e: 'Elle peut mener à une acidose respiratoire.' },
      { t: 'qcm', q: 'Qu\'est-ce qu\'une hémoptysie ?', c: ['Un rejet de sang par la bouche en toussant', 'Un vomissement de sang', 'Un saignement de nez', 'Du sang dans les urines'], r: 0, e: 'Le sang vient des voies respiratoires.' },
      { t: 'qcm', q: 'Qu\'est-ce qu\'une atélectasie ?', c: ['Un affaissement d\'alvéoles', 'Une infection de la plèvre', 'Un excès de mucus', 'Une respiration lente'], r: 0, e: 'Souvent par obstruction bronchique.' },
      { t: 'qcm', q: 'Quelle différence entre polypnée et tachypnée, selon le cours ?', c: ['Polypnée : rapide et superficielle ; tachypnée : rapide avec un volume normal', 'Ce sont deux mots identiques', 'La polypnée est lente', 'La tachypnée est un arrêt'], r: 0, e: 'La polypnée s\'observe dans l\'insuffisance respiratoire.' }
    ]
  });

  C[ID] = {
    essentiel: ['Respirer, c\'est <b>conduire</b> l\'air, le <b>préparer</b>, puis l\'<b>échanger</b> avec le sang dans les alvéoles.',
      'Voies <b>supérieures</b> : nez, pharynx, larynx. Voies <b>inférieures</b> : trachée, bronches, bronchioles, alvéoles.',
      'L\'<b>inspiration</b> est active (diaphragme), l\'<b>expiration</b> est passive au repos.',
      'L\'<b>hématose</b> transforme le sang veineux en sang artériel.'],
    sections: [
      { h: 'Les voies aériennes supérieures', tab: { h: ['Organe', 'Rôles'], r: [['Nez, cavité nasale', 'Réchauffe (vaisseaux), humidifie (mucus), filtre (vibrisses et mucus)'], ['Pharynx', 'Carrefour air et aliments ; amygdales (défense) ; aide à la voix ; trompes auditives dans le nasopharynx'], ['Larynx', 'Cordes vocales (voix) ; épiglotte qui ferme l\'entrée pendant la déglutition ; poursuit la préparation de l\'air']] },
        note: 'Trois étages du pharynx : <b>nasopharynx</b> (trompes, végétations), <b>oropharynx</b> (amygdales, luette), <b>laryngopharynx</b> (carrefour vers œsophage et larynx).' },
      { h: 'Les voies aériennes inférieures', l: ['<b>Trachée</b> : 10 à 12 cm, anneaux de cartilage en C qui la gardent ouverte ; face arrière souple contre l\'œsophage ; déclenche la toux.', '<b>Arbre bronchique</b> : bronches principales → lobaires → segmentaires → bronchioles, dont le muscle règle le débit d\'air.', '<b>Tapis muco-ciliaire</b> : cellules caliciformes (mucus) et cellules ciliées, nombreuses dans la trachée, rares près des alvéoles pour ne pas gêner les échanges.', '<b>Alvéoles</b> : entourées de capillaires ; le <b>surfactant</b> les empêche de s\'affaisser.'] },
      { h: 'Les poumons et la plèvre', l: ['<b>Apex</b> au-dessus de la 1re côte ; <b>base</b> sur le diaphragme ; <b>hile</b> sur la face médiale, où passent bronches, vaisseaux, nerfs, lymphatiques.', 'Poumon <b>droit : 3 lobes</b> ; poumon <b>gauche : 2 lobes</b> (incisure cardiaque).', '<b>Plèvre</b> : feuillet viscéral collé au poumon, feuillet pariétal contre la paroi ; entre les deux, un liquide qui permet le glissement.', 'Double circulation : artères bronchiques pour nourrir le poumon ; artère pulmonaire pour l\'oxygénation du sang.'] },
      { h: 'La mécanique respiratoire', tab: { h: ['Temps', 'Ce qui se passe'], r: [['Inspiration (active)', 'Diaphragme contracté qui s\'abaisse, intercostaux externes qui soulèvent les côtes : le thorax s\'agrandit, la pression baisse, l\'air entre'], ['Expiration (passive au repos)', 'Les muscles se relâchent, le thorax diminue, la pression monte, l\'air sort'], ['Expiration forcée', 'Intercostaux internes et abdominaux se contractent']] },
        note: 'Fréquence au repos chez l\'adulte : 12 à 15 par minute selon ce cours.' },
      { h: 'Volumes et capacités', tab: { h: ['Mesure', 'Définition', 'Valeur'], r: [['Volume courant', 'Air d\'une respiration calme', '≈ 500 mL'], ['Volume de réserve inspiratoire', 'Air en plus après une inspiration normale', '≈ 3 000 mL'], ['Volume de réserve expiratoire', 'Air en plus après une expiration normale', '≈ 1 200 mL'], ['Volume résiduel', 'Air qui reste après une expiration forcée', '≈ 1 200 mL'], ['Capacité inspiratoire', 'Volume courant + réserve inspiratoire', ''], ['Capacité résiduelle fonctionnelle', 'Réserve expiratoire + volume résiduel', ''], ['Capacité vitale', 'Réserve inspiratoire + volume courant + réserve expiratoire', '≈ 4 800 mL'], ['Capacité pulmonaire totale', 'Capacité vitale + volume résiduel', '≈ 6 000 mL']] } },
      { h: 'Les échanges gazeux', l: ['<b>Respiration externe</b> (alvéoles) : l\'O₂ passe de l\'alvéole au sang, le CO₂ du sang à l\'alvéole, selon les différences de pression partielle.', '<b>Respiration interne</b> (tissus) : l\'O₂ passe du sang aux cellules, le CO₂ des cellules au sang.', '<b>Transport de l\'O₂</b> : surtout lié à l\'hémoglobine (oxyhémoglobine).', '<b>Transport du CO₂</b> : dissous, en bicarbonates, ou lié à l\'hémoglobine (carbaminohémoglobine).'] },
      { h: 'Le vocabulaire', tab: { h: ['Mot', 'Sens'], r: [['Anoxémie', 'Absence totale d\'oxygène dans le sang'], ['Hypoxémie', 'Trop peu d\'oxygène dans le sang artériel'], ['Hypoxie', 'Trop peu d\'oxygène pour les tissus'], ['Hypercapnie', 'Trop de CO₂ dans le sang'], ['Apnée', 'Arrêt temporaire de la respiration'], ['Atélectasie', 'Affaissement d\'alvéoles'], ['Cyanose', 'Coloration bleutée de la peau'], ['Épanchement pleural', 'Liquide ou air entre les feuillets de la plèvre'], ['Hémoptysie', 'Sang rejeté en toussant'], ['Orthopnée', 'Gêne respiratoire allongé, soulagée assis'], ['Polypnée', 'Respiration rapide et superficielle'], ['Tachypnée', 'Respiration rapide, volume normal (définition de ce cours)']] } }
    ],
    chiffres: [['10-12 cm', 'longueur de la trachée'], ['3 / 2', 'lobes du poumon droit / gauche'], ['≈ 500 mL', 'volume courant'], ['≈ 4,8 L', 'capacité vitale'], ['≈ 6 L', 'capacité pulmonaire totale'], ['12-15/min', 'fréquence respiratoire de repos (ce cours)']],
    pieges: ['<b>Droit 3, gauche 2</b> lobes.', 'Hypo<b>xémie</b> = sang ; hypo<b>xie</b> = tissus.', 'L\'<b>épiglotte</b> protège la trachée ; la <b>luette</b> ferme le nez.', 'Capacité = somme de <b>plusieurs</b> volumes.', 'L\'expiration n\'est active <b>qu\'à l\'effort</b>.'],
    retenir: ['Préparer (nez), conduire (trachée, bronches), échanger (alvéoles).', 'Diaphragme : muscle de l\'inspiration.', 'Volume courant 500 mL ; capacité vitale ≈ 4,8 L.', 'O₂ sur l\'hémoglobine, CO₂ surtout en bicarbonates.'],
    doutes: ['Ce thème vient du site Réussis ton IFSI ; tes cours de l\'IFSI (UE B.1, « Pneumologie ») restent la référence.', 'Fréquence respiratoire normale : ce cours donne 12 à 15 par minute ; on rencontre souvent 12 à 20 ailleurs. Vérifie la fourchette de tes formateurs.', 'Polypnée et tachypnée : la distinction donnée ici n\'est pas utilisée partout de la même façon ; beaucoup de soignants emploient les deux mots comme synonymes.']
  };

  O.push(
    { id: 'o-rti-resp-1', theme: ID, q: 'Décris le trajet de l\'air du nez jusqu\'aux alvéoles et le rôle de chaque étape.', src: SRC,
      attendu: 'Le nez réchauffe, humidifie et filtre l\'air. Le pharynx le conduit vers le larynx ; c\'est un carrefour avec les voies digestives. Le larynx contient les cordes vocales et l\'épiglotte, qui ferme la trachée pendant la déglutition. La trachée, maintenue ouverte par ses anneaux cartilagineux, conduit l\'air aux bronches et participe à l\'épuration grâce au tapis muco-ciliaire. Les bronches puis les bronchioles distribuent l\'air jusqu\'aux alvéoles, où ont lieu les échanges gazeux avec les capillaires.',
      cles: ['Nez : réchauffe, humidifie, filtre', 'Pharynx : carrefour air et aliments', 'Larynx : voix, épiglotte', 'Trachée : anneaux de cartilage, tapis muco-ciliaire', 'Bronches, bronchioles', 'Alvéoles : échanges gazeux'] },
    { id: 'o-rti-resp-2', theme: ID, q: 'Explique la mécanique de l\'inspiration et de l\'expiration.', src: SRC,
      attendu: 'L\'inspiration est active : le diaphragme se contracte et s\'abaisse, les intercostaux externes soulèvent les côtes. Le volume du thorax augmente, la pression dans les poumons devient inférieure à la pression atmosphérique et l\'air entre. La plèvre permet au poumon de suivre la paroi. L\'expiration est passive au repos : les muscles se relâchent, le volume diminue, la pression augmente et l\'air sort. À l\'effort, elle devient active grâce aux intercostaux internes et aux abdominaux.',
      cles: ['Inspiration active', 'Diaphragme qui s\'abaisse, intercostaux externes', 'Volume thoracique augmenté, pression diminuée', 'Expiration passive au repos', 'Expiration forcée : intercostaux internes, abdominaux'] },
    { id: 'o-rti-resp-3', theme: ID, q: 'Définis hypoxémie, hypoxie, hypercapnie et hématose.', src: SRC,
      attendu: 'Hypoxémie : diminution de l\'oxygène dans le sang artériel. Hypoxie : apport d\'oxygène insuffisant pour les besoins des tissus, souvent conséquence d\'une hypoxémie. Hypercapnie : excès de CO₂ dans le sang, qui peut entraîner une acidose respiratoire. Hématose : transformation, dans les alvéoles, du sang veineux pauvre en oxygène et riche en CO₂ en sang artériel riche en oxygène et pauvre en CO₂.',
      cles: ['Hypoxémie : O₂ bas dans le sang', 'Hypoxie : O₂ insuffisant pour les tissus', 'Hypercapnie : CO₂ élevé, acidose', 'Hématose : sang veineux → sang artériel', 'Au niveau des alvéoles'] }
  );

  const S = (id, titre, corps) => D.ajouter({ id, theme: ID, titre, source: SRC + ' (tableau écrit pour le jeu)' }, corps);
  S('s-rti-resp-trajet', 'Le trajet de l\'air', D.chaine({ titre: 'Du nez à l\'alvéole', w: 140, parLigne: 4, etapes: [
    { n: 'Nez', fixe: true }, { n: 'Pharynx' }, { n: 'Larynx' }, { n: 'Trachée', alt: ['trachee'] }, { n: 'Bronches', alt: ['bronche'] }, { n: 'Bronchioles', alt: ['bronchiole'] }, { n: 'Alvéoles', alt: ['alveoles', 'alvéole'], sous: 'échanges gazeux' }] }));
  S('s-rti-resp-volumes', 'Volumes et capacités pulmonaires', D.tableau({ cols: ['Définition', 'Nom'], larg: [430, 240], lignes: [
    ['=Air d\'une respiration calme (≈ 500 mL)', { n: 'Volume courant', alt: ['VC', 'volume courant'] }], ['=Air qui reste après une expiration forcée', { n: 'Volume résiduel', alt: ['VR'] }], ['=Inspiration maximale puis expiration maximale', { n: 'Capacité vitale', alt: ['CV'] }], ['=Tout l\'air que les poumons peuvent contenir', { n: 'Capacité pulmonaire totale', alt: ['CPT'] }]] }));
  S('s-rti-resp-mots', 'Le vocabulaire de la respiration', D.tableau({ cols: ['Définition', 'Mot'], larg: [420, 220], lignes: [
    ['=Trop peu d\'oxygène dans le sang artériel', { n: 'Hypoxémie', alt: ['hypoxemie'] }], ['=Trop de CO₂ dans le sang', { n: 'Hypercapnie' }], ['=Sang rejeté en toussant', { n: 'Hémoptysie', alt: ['hemoptysie'] }], ['=Gêne respiratoire en position allongée', { n: 'Orthopnée', alt: ['orthopnee'] }], ['=Affaissement d\'alvéoles', { n: 'Atélectasie', alt: ['atelectasie'] }]] }));
  S('s-rti-resp-organes', 'À quoi sert chaque organe ?', D.tableau({ cols: ['Rôle', 'Organe'], larg: [430, 220], lignes: [
    ['=Ferme la trachée pendant la déglutition', { n: 'Épiglotte', alt: ['epiglotte'] }], ['=Contient les cordes vocales', 'Larynx'], ['=Empêche les alvéoles de s\'affaisser', { n: 'Surfactant' }], ['=Principal muscle de l\'inspiration', 'Diaphragme'], ['=Fait glisser le poumon contre la paroi', { n: 'Plèvre', alt: ['plevre'] }]] }));
})();
