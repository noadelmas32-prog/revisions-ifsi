/* Complément « Réussis ton IFSI » — Maladie thromboembolique veineuse (UE B.1).
   Notes de révision condensées, questions et tableaux écrits pour le jeu après lecture du cours en ligne (version du 13 juin 2023).
   Ce n'est PAS un cours de l'IFSI de Noa : le thème est marqué à part. */
(() => {
  const SRC = 'Réussis ton IFSI — Maladie thromboembolique veineuse';
  const C = IFSI.cours = IFSI.cours || {}, O = IFSI.ouvertes = IFSI.ouvertes || [], D = IFSI.dessin, ID = 'r-b1-mtev';

  IFSI.services.push({
    id: ID, domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales', cours: true, chapitre: 'Système cardiaque', origine: 'Complément hors IFSI : notes écrites à partir du cours « Maladie thromboembolique veineuse » de Réussis ton IFSI',
    nom: 'Maladie thromboembolique veineuse (Réussis ton IFSI)', lieu: 'Cardiologie', icone: '🦵', couleur: '#3a0ca3',
    sources: [SRC],
    fiche: [
      'Maladie thromboembolique veineuse : un caillot dans une veine profonde (thrombose veineuse profonde) et sa complication, l\'embolie pulmonaire.',
      'Retour veineux des jambes : voûte plantaire, muscles du mollet, valvules, aspiration respiratoire.',
      'Triade de Virchow : stase veineuse, lésion de la paroi, trouble de l\'hémostase.',
      'Facteurs de risque : immobilisation, chirurgie, traumatisme, cancer, grossesse, contraception hormonale, obésité, tabac, anomalies génétiques de la coagulation.',
      'Thrombose veineuse profonde : douleur d\'un seul mollet, chaleur, rougeur, mollet induré qui ne ballotte plus, signe de Homans.',
      'Embolie pulmonaire : dyspnée, douleur thoracique, tachycardie, polypnée, angoisse, hémoptysie, cyanose ; syncope et choc si elle est grave.',
      'D-dimères négatifs : on écarte le diagnostic. Positifs : ils ne le confirment pas.',
      'Examens : écho-doppler veineux, angioscanner pulmonaire, scintigraphie, gaz du sang, ECG.',
      'Traitements : anticoagulants, contention élastique, filtre cave si les anticoagulants sont impossibles ; embolie grave : fibrinolyse ou embolectomie.',
      'Prévention : lever précoce, anticoagulation préventive prescrite, contention, hydratation et mouvements des chevilles en voyage long.'
    ],
    questions: [
      { t: 'qcm', q: 'Quelles sont les deux formes de la maladie thromboembolique veineuse ?', c: ['Thrombose veineuse profonde et embolie pulmonaire', 'Infarctus et AVC', 'Varices et œdème', 'Phlébite superficielle et lymphangite'], r: 0, e: 'L\'embolie pulmonaire est la complication majeure de la thrombose.' },
      { t: 'multi', q: 'Qu\'est-ce qui aide le sang à remonter des jambes vers le cœur ?', c: ['La contraction des muscles du mollet', 'L\'écrasement de la voûte plantaire à la marche', 'Les valvules des veines', 'La gravité'], r: [0, 1, 2], e: 'La gravité s\'y oppose : d\'où le risque quand on ne marche plus.' },
      { t: 'multi', q: 'Quels sont les trois éléments de la triade de Virchow ?', c: ['La stase veineuse', 'Une lésion de la paroi du vaisseau', 'Un trouble de l\'hémostase', 'L\'hypertension artérielle'], r: [0, 1, 2], e: 'Ensemble, ils favorisent la formation du caillot.' },
      { t: 'qcm', q: 'Où siège le plus souvent une thrombose veineuse profonde ?', c: ['Dans les veines des bras', 'Dans les veines profondes des membres inférieurs', 'Dans les veines du cou', 'Dans les artères des jambes'], r: 1, e: 'Le caillot bouche en partie ou en totalité la lumière de la veine.' },
      { t: 'multi', q: 'Lesquels sont des facteurs de risque de thrombose veineuse ?', c: ['L\'immobilisation prolongée', 'La grossesse', 'Un cancer', 'La marche quotidienne'], r: [0, 1, 2], e: 'S\'y ajoutent chirurgie, traumatisme, contraception hormonale, obésité, tabac, anomalies génétiques.' },
      { t: 'qcm', q: 'Quel facteur génétique augmente le risque de caillot ?', c: ['La mutation du facteur V de Leiden', 'L\'hémophilie', 'La drépanocytose', 'Le groupe sanguin O'], r: 0, e: 'Le cours cite aussi la mutation de la prothrombine.' },
      { t: 'multi', q: 'Quels signes évoquent une thrombose veineuse profonde ?', c: ['Douleur d\'un seul mollet', 'Chaleur et rougeur', 'Mollet induré, qui a perdu son ballant', 'Douleur des deux genoux'], r: [0, 1, 2], e: 'Le caractère unilatéral est un bon indice.' },
      { t: 'qcm', q: 'Qu\'est-ce que le signe de Homans ?', c: ['Une douleur du mollet quand on fléchit le pied vers la jambe', 'Une toux à l\'effort', 'Un œdème des deux chevilles', 'Une cyanose des orteils'], r: 0, e: 'On parle de flexion dorsale du pied.' },
      { t: 'qcm', q: 'Qu\'est-ce qu\'une embolie pulmonaire ?', c: ['Une infection du poumon', 'L\'obstruction brutale de l\'artère pulmonaire ou d\'une de ses branches par un caillot migré', 'Un caillot dans une veine pulmonaire', 'Un épanchement de la plèvre'], r: 1, e: 'Le caillot vient le plus souvent d\'une veine profonde de la jambe.' },
      { t: 'multi', q: 'Quels signes peut donner une embolie pulmonaire ?', c: ['Dyspnée', 'Douleur thoracique', 'Tachycardie', 'Hémoptysie'], r: [0, 1, 2, 3], e: 'Aussi : angoisse, polypnée, cyanose, malaise, turgescence des jugulaires.' },
      { t: 'qcm', q: 'Quels signes font craindre une embolie pulmonaire grave ?', c: ['Une toux sèche', 'Une syncope et un état de choc', 'Une fièvre à 38 °C', 'Des démangeaisons'], r: 1, e: 'Le cœur droit lutte contre l\'obstacle et peut défaillir.' },
      { t: 'qcm', q: 'Que permettent des D-dimères négatifs ?', c: ['De confirmer la thrombose', 'D\'écarter le diagnostic', 'De mesurer la taille du caillot', 'De choisir l\'anticoagulant'], r: 1, e: 'Positifs, ils ne prouvent rien : inflammation, chirurgie, traumatisme ou âge les font monter.' },
      { t: 'vf', q: 'Des D-dimères positifs confirment une embolie pulmonaire.', r: false, e: 'Il faut une imagerie pour confirmer.' },
      { t: 'qcm', q: 'Quel examen confirme une thrombose veineuse profonde de la jambe ?', c: ['L\'écho-doppler veineux', 'La radiographie du thorax', 'L\'ECG', 'La glycémie'], r: 0, e: 'Pour l\'embolie pulmonaire, c\'est l\'angioscanner pulmonaire ou la scintigraphie.' },
      { t: 'qcm', q: 'Quel examen d\'imagerie recherche une embolie pulmonaire ?', c: ['L\'échographie abdominale', 'L\'angioscanner pulmonaire', 'L\'écho-doppler veineux', 'L\'IRM cérébrale'], r: 1, e: 'Les gaz du sang et l\'ECG complètent le bilan.' },
      { t: 'qcm', q: 'À quoi sert la contention élastique dans la thrombose veineuse ?', c: ['À dissoudre le caillot', 'À réduire la stase, l\'œdème et la douleur', 'À remplacer l\'anticoagulant', 'À immobiliser la jambe'], r: 1, e: 'On commence en général par des bandes, puis des bas.' },
      { t: 'qcm', q: 'Que font les anticoagulants sur le caillot ?', c: ['Ils le dissolvent en quelques minutes', 'Ils empêchent son extension et la récidive, sans le dissoudre', 'Ils le déplacent', 'Ils n\'ont aucun effet'], r: 1, e: 'Le caillot se résorbe ensuite par la fibrinolyse naturelle.' },
      { t: 'qcm', q: 'Dans quel cas pose-t-on un filtre cave ?', c: ['Chez tout patient alité', 'Quand les anticoagulants sont impossibles ou que les caillots récidivent malgré eux', 'Pour traiter les varices', 'Après chaque chirurgie'], r: 1, e: 'Placé dans la veine cave inférieure, il arrête les caillots avant les poumons.' },
      { t: 'qcm', q: 'Quel traitement réserve-t-on aux embolies pulmonaires graves ?', c: ['L\'aspirine', 'La fibrinolyse, voire l\'embolectomie', 'Les bas de contention seuls', 'Un antibiotique'], r: 1, e: 'Dans les formes non sévères, les anticoagulants suffisent.' },
      { t: 'multi', q: 'Que fais-tu auprès d\'un patient qui a une embolie pulmonaire ?', c: ['Je veille au repos, dans la position prescrite', 'Je surveille pouls, pression artérielle et saturation', 'J\'administre l\'oxygène selon l\'objectif fixé', 'Je le fais marcher pour le rassurer'], r: [0, 1, 2], e: 'J\'organise aussi les examens et je surveille l\'efficacité et les effets des traitements.' },
      { t: 'multi', q: 'Comment prévenir une thrombose après une opération ?', c: ['Lever et marche précoces, selon les consignes du chirurgien', 'Anticoagulant préventif prescrit', 'Contention', 'Alitement prolongé'], r: [0, 1, 2], e: 'L\'alitement est au contraire le grand facteur de risque.' },
      { t: 'multi', q: 'Quels conseils donnes-tu pour un voyage de plus de 6 heures ?', c: ['Marcher un peu quand c\'est possible', 'Bouger régulièrement les chevilles', 'Bien s\'hydrater', 'Garder les jambes croisées'], r: [0, 1, 2], e: 'Aussi : éviter les vêtements serrés, et bas de contention pour les personnes à risque.' },
      { t: 'qcm', q: 'Que risque-t-on après des thromboses veineuses à répétition ?', c: ['Une insuffisance veineuse', 'Une hypertension artérielle', 'Un diabète', 'Une anémie'], r: 0, e: 'Les veines s\'abîment, ce qui favorise de nouvelles thromboses : c\'est un cercle vicieux.' },
      { t: 'qcm', q: 'Que peuvent provoquer des embolies pulmonaires répétées ?', c: ['Une hypertension artérielle pulmonaire et une insuffisance cardiaque', 'Une cirrhose', 'Une insuffisance rénale', 'Une thrombopénie'], r: 0, e: 'C\'est le cœur droit qui s\'épuise.' }
    ]
  });

  C[ID] = {
    essentiel: ['Un <b>caillot</b> se forme dans une veine profonde, le plus souvent de la jambe : c\'est la <b>thrombose veineuse profonde</b>.',
      'S\'il se détache, il remonte jusqu\'au cœur droit et se bloque dans l\'artère pulmonaire : c\'est l\'<b>embolie pulmonaire</b>.',
      'Trois causes se combinent : <b>stase</b>, <b>paroi lésée</b>, <b>sang qui coagule trop</b> (triade de Virchow).',
      'On traite par <b>anticoagulants</b>, et on <b>prévient</b> en faisant bouger.'],
    sections: [
      { h: 'Le retour veineux', l: ['Le sang remonte des jambes contre la gravité grâce à la <b>voûte plantaire</b>, aux <b>muscles du mollet</b>, aux <b>valvules</b> veineuses et à l\'aspiration créée par la respiration.', 'Sans marche, le sang stagne : c\'est le point de départ du caillot.'] },
      { h: 'Pourquoi un caillot se forme', tab: { h: ['Triade de Virchow', 'Exemples'], r: [['Stase veineuse', 'Alitement, plâtre, long voyage, insuffisance veineuse'], ['Lésion de la paroi', 'Chirurgie, traumatisme'], ['Trouble de l\'hémostase', 'Cancer, grossesse, contraception hormonale, anomalies génétiques (facteur V de Leiden, prothrombine)']] },
        note: 'Autres facteurs cités : obésité, tabac, maladies inflammatoires chroniques.' },
      { h: 'Reconnaître', tab: { h: ['Thrombose veineuse profonde', 'Embolie pulmonaire'], r: [['Douleur d\'un seul mollet', 'Dyspnée, d\'abord à l\'effort puis au repos'], ['Chaleur, rougeur diffuse', 'Douleur thoracique'], ['Mollet induré', 'Tachycardie, polypnée'], ['Perte du ballant du mollet', 'Angoisse, malaise'], ['Signe de Homans', 'Hémoptysie, cyanose, turgescence des jugulaires'], ['', 'Forme grave : syncope, état de choc']] } },
      { h: 'Confirmer', l: ['<b>D-dimères</b> : négatifs, ils écartent le diagnostic ; positifs, ils ne le confirment pas (inflammation, chirurgie, traumatisme, âge).', '<b>Écho-doppler veineux</b> pour la thrombose.', '<b>Angioscanner pulmonaire</b> ou scintigraphie pour l\'embolie ; gaz du sang, ECG.'] },
      { h: 'Ce que provoque l\'embolie', l: ['<b>Sur le poumon</b> : une zone ventilée n\'est plus perfusée → hypoxémie, hyperventilation.', '<b>Sur le cœur</b> : la pression monte dans l\'artère pulmonaire → le cœur droit peine, jusqu\'au choc.', 'À répétition : hypertension artérielle pulmonaire, insuffisance cardiaque chronique.'] },
      { h: 'Traiter', tab: { h: ['Moyen', 'À quoi il sert'], r: [['Anticoagulants', 'Empêchent le caillot de s\'étendre et de récidiver ; ils ne le dissolvent pas'], ['Contention élastique', 'Réduit la stase, l\'œdème, la douleur ; bandes puis bas'], ['Filtre cave', 'Barre la route aux caillots quand l\'anticoagulant est impossible ou insuffisant'], ['Fibrinolyse', 'Dissout le caillot dans l\'embolie grave'], ['Embolectomie', 'Retire le caillot, par cathéter ou chirurgie, dans l\'embolie grave']] } },
      { h: 'Rôle infirmier', l: ['Faire respecter le <b>repos</b> et la position décidés par le médecin.', 'Surveiller pouls, pression artérielle, saturation.', 'Oxygène selon l\'objectif de saturation prescrit.', 'Organiser les examens ; surveiller l\'efficacité et les effets indésirables des traitements.', 'Expliquer le traitement et la suite au patient.'] },
      { h: 'Prévenir', l: ['<b>Lever et marche précoces</b> après une opération, selon les consignes du chirurgien.', '<b>Anticoagulation préventive</b> sur prescription en cas d\'alitement ou d\'immobilisation.', '<b>Contention</b> pour les personnes à risque, notamment en voyage de plus de 6 heures.', 'En voyage : marcher, bouger les chevilles, ne pas croiser les jambes, éviter les vêtements serrés, boire.'] }
    ],
    chiffres: [['3', 'éléments dans la triade de Virchow'], ['> 6 h', 'voyage long : penser à la contention'], ['≈ 15 500', 'décès liés à la maladie en France en 2013']],
    pieges: ['D-dimères <b>négatifs</b> = on écarte ; <b>positifs</b> = on ne sait pas encore.', 'L\'embolie bouche une <b>artère</b> pulmonaire, alors que le caillot vient d\'une <b>veine</b>.', 'L\'anticoagulant <b>ne dissout pas</b> le caillot ; c\'est le fibrinolytique qui le fait.', 'Thrombose : signes d\'<b>un seul côté</b>.'],
    cas: [{ t: 'Mme P., opérée de la hanche il y a 4 jours, se plaint du mollet gauche, qui est chaud, rouge et dur.', r: ['Je pense à une thrombose veineuse profonde.', 'Je la laisse au repos, je ne masse pas le mollet, je prends les constantes.', 'J\'alerte le médecin, qui prescrira un écho-doppler et un traitement.'] },
      { t: 'Le lendemain, elle devient brutalement essoufflée, angoissée, avec une douleur dans la poitrine.', r: ['Je pense à une embolie pulmonaire : c\'est une urgence.', 'Je reste auprès d\'elle, je l\'installe demi-assise, je mesure saturation, pouls, pression artérielle.', 'J\'appelle le médecin immédiatement et je prépare l\'oxygène.'] }],
    retenir: ['Stase + paroi + hémostase = caillot.', 'Mollet douloureux, chaud, rouge, dur, d\'un seul côté.', 'Dyspnée + douleur thoracique + tachycardie = embolie jusqu\'à preuve du contraire.', 'D-dimères négatifs : on écarte.', 'Écho-doppler pour la jambe, angioscanner pour le poumon.', 'Bouger, c\'est prévenir.'],
    doutes: ['Ce thème vient du site Réussis ton IFSI, pas de tes cours : pour le partiel, <b>ton cours « Thrombose veineuse et embolie pulmonaire : rôle infirmier »</b> fait foi.', 'Repos : ton cours de l\'IFSI insiste sur le <b>repos strict au lit</b> et le <b>premier lever sur prescription, avec l\'infirmier</b>. Ce cours dit « repos strict ou position demi-assise selon l\'avis médical », sans parler du premier lever.', 'Signes d\'embolie : ton cours retient surtout la dyspnée brutale, la douleur en coup de poignard, l\'angoisse de mort et la syncope. La liste d\'ici est plus longue ; apprends d\'abord celle de ton IFSI.', 'J\'ai ajouté « ne pas masser le mollet » dans le mini-cas : c\'est une précaution classique, mais elle n\'est écrite dans aucun des deux cours. À confirmer avec tes formateurs.']
  };

  O.push(
    { id: 'o-rti-mtev-1', theme: ID, q: 'Explique la triade de Virchow, avec un exemple pour chaque élément.', src: SRC,
      attendu: 'Trois facteurs se combinent pour former un caillot dans une veine. La stase veineuse : le sang stagne, par exemple pendant un alitement ou un long voyage. La lésion de la paroi du vaisseau : après une chirurgie ou un traumatisme. Le trouble de l\'hémostase : le sang coagule trop facilement, par exemple en cas de cancer, de grossesse, de contraception hormonale ou d\'anomalie génétique.',
      cles: ['Stase veineuse', 'Exemple : alitement, immobilisation', 'Lésion de la paroi', 'Exemple : chirurgie, traumatisme', 'Trouble de l\'hémostase', 'Exemple : cancer, grossesse, contraception, génétique'] },
    { id: 'o-rti-mtev-2', theme: ID, q: 'Quels signes te font évoquer une thrombose veineuse profonde, puis une embolie pulmonaire ?', src: SRC,
      attendu: 'Thrombose veineuse profonde : douleur d\'un seul mollet, chaleur, rougeur, mollet induré qui a perdu son ballant, douleur à la flexion dorsale du pied (signe de Homans). Embolie pulmonaire : dyspnée, douleur thoracique, tachycardie, polypnée, angoisse, parfois hémoptysie, cyanose, malaise ; syncope et état de choc dans les formes graves.',
      cles: ['Douleur unilatérale du mollet', 'Chaleur, rougeur, induration', 'Perte du ballant, signe de Homans', 'Dyspnée', 'Douleur thoracique', 'Tachycardie, polypnée, angoisse', 'Syncope, choc si grave'] },
    { id: 'o-rti-mtev-3', theme: ID, q: 'Comment interpréter un dosage de D-dimères ?', src: SRC,
      attendu: 'Les D-dimères sont des produits de dégradation de la fibrine. S\'ils sont négatifs, on peut écarter une thrombose ou une embolie. S\'ils sont positifs, ils ne confirment pas le diagnostic, car beaucoup de situations les augmentent : inflammation, traumatisme, chirurgie, âge. Il faut alors une imagerie : écho-doppler veineux ou angioscanner pulmonaire.',
      cles: ['Produits de dégradation de la fibrine', 'Négatifs : diagnostic écarté', 'Positifs : ne confirment pas', 'Faux positifs : inflammation, chirurgie, traumatisme, âge', 'Imagerie pour confirmer'] },
    { id: 'o-rti-mtev-4', theme: ID, cas: 'M. V., 66 ans, sera opéré demain d\'une prothèse de genou.', q: 'Quelles mesures de prévention de la thrombose veineuse vas-tu mettre en œuvre après l\'opération ?', src: SRC,
      attendu: 'Le lever et la marche précoces, dès que le chirurgien l\'autorise. L\'administration de l\'anticoagulant préventif prescrit, avec la surveillance du risque de saignement. La contention élastique prescrite. Des mouvements des chevilles au lit, une bonne hydratation. La surveillance quotidienne des mollets et l\'éducation du patient aux signes d\'alerte.',
      cles: ['Lever et marche précoces', 'Anticoagulant préventif sur prescription', 'Contention', 'Mouvements des chevilles, hydratation', 'Surveillance des mollets', 'Éducation aux signes d\'alerte'] }
  );

  const S = (id, titre, corps) => D.ajouter({ id, theme: ID, titre, source: SRC + ' (tableau écrit pour le jeu)' }, corps);
  S('s-rti-mtev-trajet', 'Le trajet du caillot', D.chaine({ titre: 'De la jambe au poumon', w: 165, parLigne: 4, etapes: [
    { n: 'Veine profonde de la jambe', fixe: true, sous: 'le caillot se forme' }, { n: 'Veine cave inférieure', alt: ['veine cave'] }, { n: 'Cœur droit', alt: ['coeur droit', 'atrium droit', 'ventricule droit'] }, { n: 'Artère pulmonaire', alt: ['arteres pulmonaires'], sous: 'embolie pulmonaire' }] }));
  S('s-rti-mtev-virchow', 'La triade de Virchow', D.tableau({ cols: ['Exemple', 'Élément de la triade'], larg: [340, 280], lignes: [
    ['=Alitement, long voyage', { n: 'Stase veineuse', alt: ['stase'] }], ['=Chirurgie, traumatisme', { n: 'Lésion de la paroi', alt: ['lésion du vaisseau', 'lésion pariétale'] }], ['=Cancer, grossesse, anomalie génétique', { n: 'Trouble de l\'hémostase', alt: ['hypercoagulabilité', 'trouble de la coagulation'] }]] }));
  S('s-rti-mtev-signes', 'Thrombose ou embolie ?', D.tableau({ cols: ['Signe', 'Thrombose ou embolie'], larg: [340, 240], lignes: [
    ['=Mollet chaud, rouge, induré', 'Thrombose'], ['=Dyspnée, douleur thoracique', 'Embolie'], ['=Signe de Homans', 'Thrombose'], ['=Hémoptysie', 'Embolie'], ['=Syncope, état de choc', 'Embolie']] }));
  S('s-rti-mtev-examens', 'Quel examen pour quoi ?', D.tableau({ cols: ['But', 'Examen'], larg: [340, 280], lignes: [
    ['=Écarter le diagnostic par une prise de sang', { n: 'D-dimères', alt: ['d dimeres', 'ddimères'] }], ['=Voir le caillot dans la jambe', { n: 'Écho-doppler veineux', alt: ['echo doppler', 'doppler', 'écho-doppler'] }], ['=Voir le caillot dans le poumon', { n: 'Angioscanner pulmonaire', alt: ['angioscanner', 'scanner', 'scintigraphie'] }]] }));
  S('s-rti-mtev-traitements', 'Les traitements et leur rôle', D.tableau({ cols: ['Rôle', 'Traitement'], larg: [400, 240], lignes: [
    ['=Empêche le caillot de s\'étendre', { n: 'Anticoagulant', alt: ['anticoagulants'] }], ['=Réduit la stase et l\'œdème', { n: 'Contention', alt: ['contention élastique', 'bas de contention', 'bandes'] }],
    ['=Arrête les caillots dans la veine cave', { n: 'Filtre cave', alt: ['filtre veineux'] }], ['=Dissout le caillot dans l\'embolie grave', { n: 'Fibrinolytique', alt: ['fibrinolyse', 'thrombolytique', 'thrombolyse'] }]] }));
})();
