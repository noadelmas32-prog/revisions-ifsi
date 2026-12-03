/* Complément « Réussis ton IFSI » — Médicaments et torsades de pointes (UE B.1).
   Notes de révision, questions et tableaux écrits pour le jeu après lecture du cours en ligne (version du 17 août 2023).
   Ce n'est PAS un cours de l'IFSI de Noa : le thème est marqué à part. */
(() => {
  const SRC = 'Réussis ton IFSI — Médicaments et torsades de pointes';
  const C = IFSI.cours = IFSI.cours || {}, O = IFSI.ouvertes = IFSI.ouvertes || [], D = IFSI.dessin, ID = 'r-b1-torsades';

  IFSI.services.push({
    id: ID, domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales', cours: true, chapitre: 'Système cardiaque', origine: 'Complément hors IFSI : notes écrites à partir du cours « Médicaments et torsades de pointes » de Réussis ton IFSI',
    nom: 'Médicaments et torsades de pointes (Réussis ton IFSI)', lieu: 'Cardiologie', icone: '⚡', couleur: '#f77f00',
    sources: [SRC],
    fiche: [
      'Torsades de pointes : trouble grave du rythme des ventricules, favorisé par un intervalle QT allongé.',
      'Elles donnent un malaise (lipothymie) ou une syncope, et peuvent dégénérer en fibrillation ventriculaire, équivalent d\'un arrêt cardiaque.',
      'Intervalle QT : du début du QRS à la fin de l\'onde T ; il couvre la dépolarisation et la repolarisation des ventricules.',
      'Le QT varie avec la fréquence cardiaque : plus le cœur bat vite, plus il est court. On utilise donc le QT corrigé (QTc), calculé par l\'appareil (formule de Bazett).',
      'QTc normal : < 450 ms chez l\'homme, < 470 ms chez la femme. QT long : > 500 ms.',
      'Facteurs non modifiables : âge > 65 ans, sexe féminin, cardiopathie, QT long congénital.',
      'Facteurs modifiables : bradycardie, hypokaliémie, hypocalcémie, hypomagnésémie.',
      'Psychotropes en cause : antipsychotiques (halopéridol, chlorpromazine, lévomépromazine), antidépresseurs (citalopram, escitalopram…), hydroxyzine, méthadone.',
      'Autres : macrolides, quinolones, antifongiques azolés, antipaludéens, amiodarone, sotalol, flécaïnide.',
      'Prévention : ECG avant le traitement, puis à chaque hausse de dose ou changement de molécule ; corriger les troubles ioniques ; éviter les associations à risque.'
    ],
    questions: [
      { t: 'qcm', q: 'Que sont les torsades de pointes ?', c: ['Un trouble grave du rythme ventriculaire', 'Une infection du cœur', 'Un trouble de la coagulation', 'Une douleur musculaire'], r: 0, e: 'Elles surviennent surtout quand l\'intervalle QT est allongé.' },
      { t: 'qcm', q: 'Vers quoi les torsades de pointes peuvent-elles évoluer ?', c: ['Une fibrillation ventriculaire', 'Une hypertension', 'Une embolie pulmonaire', 'Une pneumonie'], r: 0, e: 'C\'est un équivalent d\'arrêt cardiaque.' },
      { t: 'multi', q: 'Quels symptômes peuvent donner les torsades de pointes ?', c: ['Une lipothymie', 'Une syncope', 'Une toux grasse', 'Une éruption'], r: [0, 1], e: 'Lipothymie : sensation de malaise. Syncope : perte de connaissance brève.' },
      { t: 'qcm', q: 'Que mesure l\'intervalle QT ?', c: ['Du début du complexe QRS à la fin de l\'onde T', 'De l\'onde P au complexe QRS', 'La hauteur de l\'onde R', 'La durée de l\'onde P'], r: 0, e: 'Il couvre la dépolarisation puis la repolarisation des ventricules.' },
      { t: 'qcm', q: 'Comment varie le QT quand la fréquence cardiaque augmente ?', c: ['Il raccourcit', 'Il s\'allonge', 'Il ne change pas', 'Il disparaît'], r: 0, e: 'C\'est pourquoi on le corrige en fonction de la fréquence.' },
      { t: 'qcm', q: 'Qu\'est-ce que le QTc ?', c: ['Le QT corrigé en fonction de la fréquence cardiaque', 'Le QT du matin', 'Le QT mesuré à la cheville', 'Le QT après un effort'], r: 0, e: 'Les appareils d\'ECG le calculent, souvent avec la formule de Bazett.' },
      { t: 'qcm', q: 'Quelle est la valeur normale du QTc chez l\'homme ?', c: ['Inférieure à 450 ms', 'Inférieure à 600 ms', 'Supérieure à 500 ms', 'Égale à 1 seconde'], r: 0, e: 'Chez la femme : inférieure à 470 ms.' },
      { t: 'qcm', q: 'À partir de quelle valeur parle-t-on de QT long ?', c: ['QTc supérieur à 500 ms', 'QTc supérieur à 300 ms', 'QTc inférieur à 450 ms', 'QTc égal à 400 ms'], r: 0, e: 'Le risque de torsades devient important : il faut agir.' },
      { t: 'multi', q: 'Quels facteurs de risque sont non modifiables ?', c: ['Âge supérieur à 65 ans', 'Sexe féminin', 'Cardiopathie', 'Hypokaliémie'], r: [0, 1, 2], e: 'L\'hypokaliémie, elle, se corrige.' },
      { t: 'multi', q: 'Quels troubles ioniques favorisent les torsades de pointes ?', c: ['Hypokaliémie', 'Hypocalcémie', 'Hypomagnésémie', 'Hypernatrémie'], r: [0, 1, 2], e: 'Les corriger fait partie de la prévention.' },
      { t: 'qcm', q: 'Quel trouble de la fréquence cardiaque favorise les torsades ?', c: ['La bradycardie', 'La tachycardie sinusale', 'Aucun', 'L\'arythmie respiratoire'], r: 0, e: 'Un cœur lent a un QT plus long.' },
      { t: 'multi', q: 'Quels antipsychotiques sont cités à risque majeur ?', c: ['Halopéridol', 'Chlorpromazine', 'Lévomépromazine', 'Paracétamol'], r: [0, 1, 2], e: 'D\'où l\'ECG systématique en psychiatrie.' },
      { t: 'multi', q: 'Quels antidépresseurs peuvent allonger le QT ?', c: ['Citalopram', 'Escitalopram', 'Venlafaxine', 'Imipraminiques'], r: [0, 1, 2, 3], e: 'La fluoxétine est aussi citée.' },
      { t: 'qcm', q: 'Quel médicament de substitution aux opiacés allonge le QT ?', c: ['La méthadone', 'La naloxone', 'Le paracétamol', 'L\'ibuprofène'], r: 0, e: 'La buprénorphine est citée aussi.' },
      { t: 'qcm', q: 'Quel antihistaminique très utilisé comme anxiolytique allonge le QT ?', c: ['L\'hydroxyzine (Atarax)', 'La cétirizine', 'La loratadine', 'Aucun'], r: 0, e: 'Attention chez la personne âgée.' },
      { t: 'multi', q: 'Quelles familles d\'anti-infectieux allongent le QT ?', c: ['Macrolides', 'Quinolones', 'Antifongiques azolés', 'Pénicillines'], r: [0, 1, 2], e: 'Aussi certains antipaludéens et antirétroviraux.' },
      { t: 'multi', q: 'Quels médicaments cardiovasculaires allongent le QT ?', c: ['Amiodarone', 'Sotalol', 'Flécaïnide', 'Furosémide'], r: [0, 1, 2], e: 'Le furosémide agit indirectement, en faisant baisser le potassium.' },
      { t: 'multi', q: 'Dans quelles circonstances le risque augmente-t-il ?', c: ['Association de plusieurs médicaments à risque', 'Posologies élevées', 'Voie intraveineuse', 'Prise au cours du repas'], r: [0, 1, 2], e: 'Le risque dépend de la dose.' },
      { t: 'qcm', q: 'À quel moment du traitement les torsades surviennent-elles le plus souvent ?', c: ['En début de traitement', 'Après dix ans', 'À l\'arrêt', 'Jamais'], r: 0, e: 'D\'où l\'ECG avant de commencer et aux changements de dose.' },
      { t: 'qcm', q: 'Quel examen fait-on avant de débuter un psychotrope ?', c: ['Un ECG', 'Une radiographie du thorax', 'Une échographie abdominale', 'Un scanner'], r: 0, e: 'Il donne le QTc de référence.' },
      { t: 'multi', q: 'Quand refait-on un ECG ?', c: ['À chaque augmentation de dose', 'Au changement de molécule', 'Une fois dans la vie', 'Jamais'], r: [0, 1], e: 'On cherche un allongement anormal du QTc.' },
      { t: 'multi', q: 'Que fait-on devant un QT long ?', c: ['On corrige les troubles ioniques', 'On diminue ou on arrête le médicament en cause, sur décision médicale', 'On double la dose', 'On attend'], r: [0, 1], e: 'L\'infirmier alerte et prépare le bilan ionique.' },
      { t: 'qcm', q: 'Un patient sous halopéridol fait un malaise bref avec perte de connaissance. Quel est ton premier réflexe ?', c: ['Appeler le médecin et faire un ECG', 'Lui donner à boire', 'Attendre le lendemain', 'Lui redonner sa dose'], r: 0, e: 'Une syncope sous médicament allongeant le QT fait craindre des torsades de pointes.' },
      { t: 'qcm', q: 'Pourquoi un diurétique augmente-t-il indirectement le risque de torsades ?', c: ['Il peut provoquer une hypokaliémie', 'Il allonge directement le QT', 'Il accélère le cœur', 'Il n\'a aucun lien'], r: 0, e: 'On retrouve le lien avec le cours sur les diurétiques.' }
    ]
  });

  C[ID] = {
    essentiel: ['Beaucoup de médicaments <b>allongent le QT</b>, à commencer par les <b>psychotropes</b>.',
      'Un QT long expose aux <b>torsades de pointes</b>, qui peuvent tourner à la <b>fibrillation ventriculaire</b>.',
      'On surveille le <b>QTc</b> : normal sous 450 ms (homme) ou 470 ms (femme), long au-delà de <b>500 ms</b>.',
      'Prévenir = <b>ECG</b> avant et pendant, <b>potassium</b> normal, <b>pas d\'associations</b> à risque.'],
    sections: [
      { h: 'La gravité', l: ['Trouble du rythme <b>ventriculaire</b>.', 'Signes : <b>lipothymie</b> (malaise), <b>syncope</b> (perte de connaissance brève).', 'Évolution redoutée : <b>fibrillation ventriculaire</b>, équivalent d\'arrêt cardiaque, puis décès.'] },
      { h: 'L\'intervalle QT', l: ['Du <b>début du QRS</b> (dépolarisation des ventricules) à la <b>fin de l\'onde T</b> (repolarisation).', 'Il change avec la fréquence cardiaque : cœur rapide → QT court ; cœur lent → QT long.', 'Le <b>QTc</b> est le QT rapporté à la fréquence ; l\'appareil le calcule (QTcB = formule de Bazett).'],
        tab: { h: ['QTc', 'Interprétation'], r: [['< 450 ms', 'Normal chez l\'homme'], ['< 470 ms', 'Normal chez la femme'], ['> 500 ms', 'QT long : risque important, mesures à prendre']] } },
      { h: 'Les facteurs de risque', tab: { h: ['Non modifiables', 'Modifiables'], r: [['Âge > 65 ans', 'Bradycardie'], ['Sexe féminin', 'Hypokaliémie'], ['Cardiopathie : insuffisance cardiaque, infarctus récent', 'Hypocalcémie'], ['QT long congénital ou acquis', 'Hypomagnésémie']] },
        note: 'Le risque augmente avec les <b>associations</b> de médicaments à risque, les <b>fortes doses</b> et la <b>voie intraveineuse</b>. Il est maximal en <b>début de traitement</b>.' },
      { h: 'Les médicaments en cause', tab: { h: ['Domaine', 'Médicaments'], r: [['Antipsychotiques', 'Halopéridol, chlorpromazine, lévomépromazine'], ['Antidépresseurs', 'Citalopram, escitalopram, fluoxétine, venlafaxine, imipraminiques'], ['Autres psychotropes', 'Hydroxyzine, méthadone, buprénorphine, méthylphénidate'], ['Anti-infectieux', 'Macrolides (azithromycine, érythromycine), quinolones, antifongiques azolés, cotrimoxazole, antipaludéens, certains antirétroviraux'], ['Cardiovasculaire', 'Amiodarone, sotalol, quinidine, flécaïnide, midodrine'], ['Respiratoire, urologie', 'Salbutamol, terbutaline ; alfuzosine']] } },
      { h: 'Prévention et rôle infirmier', l: ['<b>ECG avant</b> d\'instaurer le traitement : QTc de référence.', '<b>ECG de contrôle</b> à chaque augmentation de dose et à chaque changement de molécule.', '<b>Repérer</b> le QTc affiché sur le tracé et signaler toute valeur allongée.', '<b>Ionogramme</b> sur prescription ; attention aux diurétiques, aux vomissements, aux diarrhées.', '<b>Pouls</b> : une bradycardie est un signal.', '<b>Interroger</b> : malaises, palpitations, pertes de connaissance.', '<b>Vérifier</b> l\'ensemble des traitements, y compris un antibiotique ajouté ponctuellement.'] }
    ],
    chiffres: [['< 450 ms', 'QTc normal chez l\'homme'], ['< 470 ms', 'QTc normal chez la femme'], ['> 500 ms', 'QT long'], ['> 65 ans', 'âge à risque']],
    pieges: ['On raisonne sur le <b>QTc</b>, pas sur le QT brut.', 'Le QT long ne donne <b>aucun symptôme</b> : seul l\'ECG le montre.', 'Un <b>antibiotique</b> ajouté à un antipsychotique peut suffire à déclencher le trouble.', '<b>Hypo</b>kaliémie, <b>hypo</b>calcémie, <b>hypo</b>magnésémie : les trois « hypo ».', 'Syncope sous psychotrope = <b>ECG</b>, pas « simple malaise ».'],
    cas: [{ t: 'M. S., 68 ans, hospitalisé en psychiatrie, doit débuter de l\'halopéridol. Il prend déjà du furosémide.', r: ['Je réalise l\'ECG prescrit avant la première prise et je relève le QTc.', 'Je signale le diurétique : il peut faire baisser le potassium, facteur de risque supplémentaire.', 'Je vérifie qu\'un ionogramme est prévu.'] },
      { t: 'Une semaine plus tard, un macrolide est ajouté pour une bronchite. L\'ECG de contrôle affiche un QTc à 520 ms.', r: ['C\'est un QT long : deux médicaments à risque sont associés.', 'J\'alerte le médecin sans attendre, avant les prises suivantes.', 'Je surveille pouls, malaises, et je prépare le bilan ionique.'] }],
    retenir: ['QT long → torsades → fibrillation ventriculaire.', 'QTc : 450 / 470 / 500 ms.', 'Trois « hypo » + bradycardie.', 'Psychotropes, macrolides, quinolones, amiodarone.', 'ECG avant, à chaque hausse de dose, à chaque changement.'],
    doutes: ['Ce thème vient du site Réussis ton IFSI ; tes cours de l\'IFSI n\'en parlent pas encore.', 'Les seuils de QTc donnés ici sont ceux de ce cours ; d\'autres sources placent la limite un peu différemment. Apprends ceux de tes formateurs s\'ils en donnent.', 'La liste de médicaments n\'est pas exhaustive, le cours le précise lui-même : en cas de doute sur un traitement, c\'est le pharmacien ou le médecin qui tranche.']
  };

  O.push(
    { id: 'o-rti-tor-1', theme: ID, q: 'Explique ce que sont les torsades de pointes et pourquoi elles sont graves.', src: SRC,
      attendu: 'Les torsades de pointes sont un trouble du rythme ventriculaire, favorisé par un allongement de l\'intervalle QT. Elles se manifestent par une lipothymie ou une syncope. Leur gravité tient au risque d\'évolution vers une fibrillation ventriculaire, qui équivaut à un arrêt cardiaque et peut entraîner la mort.',
      cles: ['Trouble du rythme ventriculaire', 'Favorisé par un QT long', 'Lipothymie, syncope', 'Fibrillation ventriculaire', 'Arrêt cardiaque, décès'] },
    { id: 'o-rti-tor-2', theme: ID, q: 'Définis l\'intervalle QT et le QTc, et donne les valeurs à connaître.', src: SRC,
      attendu: 'L\'intervalle QT va du début du complexe QRS à la fin de l\'onde T : il correspond à la dépolarisation puis à la repolarisation des ventricules. Il varie avec la fréquence cardiaque : il raccourcit quand le cœur accélère. Le QTc est le QT corrigé en fonction de la fréquence, calculé par l\'appareil. Il est normal en dessous de 450 ms chez l\'homme et de 470 ms chez la femme ; on parle de QT long au-dessus de 500 ms.',
      cles: ['Du début du QRS à la fin de l\'onde T', 'Dépolarisation et repolarisation des ventricules', 'Varie avec la fréquence cardiaque', 'QTc : QT corrigé', 'Normal : < 450 ms homme, < 470 ms femme', 'Long : > 500 ms'] },
    { id: 'o-rti-tor-3', theme: ID, q: 'Cite les facteurs de risque de torsades de pointes, modifiables et non modifiables.', src: SRC,
      attendu: 'Non modifiables : âge supérieur à 65 ans, sexe féminin, cardiopathie (insuffisance cardiaque, infarctus récent), syndrome du QT long. Modifiables : bradycardie et troubles ioniques, c\'est-à-dire hypokaliémie, hypocalcémie et hypomagnésémie. Le risque augmente aussi avec l\'association de médicaments allongeant le QT, les fortes doses et la voie intraveineuse.',
      cles: ['Âge > 65 ans', 'Sexe féminin', 'Cardiopathie, QT long congénital', 'Bradycardie', 'Hypokaliémie, hypocalcémie, hypomagnésémie', 'Associations, fortes doses, voie IV'] },
    { id: 'o-rti-tor-4', theme: ID, cas: 'Mme V., 72 ans, va recevoir un antipsychotique.', q: 'Quelles mesures de prévention et de surveillance mets-tu en œuvre ?', src: SRC,
      attendu: 'Je réalise un ECG avant le début du traitement pour connaître le QTc de référence. Je refais un ECG à chaque augmentation de posologie et à chaque changement de molécule, et je signale tout allongement du QTc. Je vérifie les autres traitements, pour repérer les associations à risque. Sur prescription, je contrôle le ionogramme et je signale ce qui peut faire baisser le potassium. Je surveille le pouls et j\'interroge la patiente sur d\'éventuels malaises ou palpitations.',
      cles: ['ECG avant le traitement', 'ECG à chaque hausse de dose ou changement', 'Signaler un QTc allongé', 'Repérer les associations à risque', 'Ionogramme', 'Pouls, malaises, palpitations'] }
  );

  const S = (id, titre, corps) => D.ajouter({ id, theme: ID, titre, source: SRC + ' (tableau écrit pour le jeu)' }, corps);
  S('s-rti-tor-evolution', 'L\'enchaînement redouté', D.chaine({ titre: 'Du médicament à l\'arrêt cardiaque', w: 180, etapes: [
    { n: 'QT long', alt: ['allongement du QT', 'QT allongé'] }, { n: 'Torsades de pointes', alt: ['torsade de pointes', 'torsades'] }, { n: 'Fibrillation ventriculaire', alt: ['FV'] }] }));
  S('s-rti-tor-qtc', 'Les valeurs du QTc', D.tableau({ cols: ['Situation', 'QTc'], larg: [320, 220], lignes: [
    ['=Normal chez l\'homme', { n: '< 450 ms', alt: ['450', '450 ms', 'inférieur à 450'] }], ['=Normal chez la femme', { n: '< 470 ms', alt: ['470', '470 ms', 'inférieur à 470'] }], ['=QT long', { n: '> 500 ms', alt: ['500', '500 ms', 'supérieur à 500'] }]] }));
  S('s-rti-tor-facteurs', 'Modifiable ou non ?', D.tableau({ cols: ['Facteur de risque', 'Modifiable ?'], larg: [340, 200], lignes: [
    ['=Hypokaliémie', 'Oui'], ['=Âge supérieur à 65 ans', 'Non'], ['=Bradycardie', 'Oui'], ['=Sexe féminin', 'Non'], ['=Hypomagnésémie', 'Oui']] }));
  S('s-rti-tor-medicaments', 'Range chaque médicament dans sa famille', D.tableau({ cols: ['Médicament', 'Famille'], larg: [300, 320], lignes: [
    ['=Halopéridol', { n: 'Antipsychotique', alt: ['antipsychotiques', 'neuroleptique'] }], ['=Citalopram', { n: 'Antidépresseur', alt: ['antidépresseurs'] }], ['=Azithromycine', { n: 'Macrolide', alt: ['macrolides', 'antibiotique'] }], ['=Amiodarone', { n: 'Antiarythmique', alt: ['antiarythmiques'] }], ['=Méthadone', { n: 'Opioïde', alt: ['opioïdes', 'opiacé'] }]] }));
})();
