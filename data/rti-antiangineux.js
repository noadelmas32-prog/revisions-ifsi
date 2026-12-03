/* Complément « Réussis ton IFSI » — Les antiangineux : les dérivés nitrés (UE B.1).
   Notes de révision, questions et tableaux écrits pour le jeu après lecture du cours en ligne (version du 10 août 2023).
   Ce n'est PAS un cours de l'IFSI de Noa : le thème est marqué à part. */
(() => {
  const SRC = 'Réussis ton IFSI — Les antiangineux';
  const C = IFSI.cours = IFSI.cours || {}, O = IFSI.ouvertes = IFSI.ouvertes || [], D = IFSI.dessin, ID = 'r-b1-antiangineux';

  IFSI.services.push({
    id: ID, domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales', cours: true, chapitre: 'Système cardiaque', origine: 'Complément hors IFSI : notes écrites à partir du cours « Les antiangineux » de Réussis ton IFSI',
    nom: 'Les antiangineux : dérivés nitrés (Réussis ton IFSI)', lieu: 'Cardiologie', icone: '💨', couleur: '#d62828',
    sources: [SRC],
    fiche: [
      'Angor : douleur thoracique en serrement, quand le cœur reçoit moins d\'oxygène qu\'il n\'en demande, le plus souvent par rétrécissement des coronaires.',
      'Trois classes d\'antiangineux : dérivés nitrés, inhibiteurs calciques, bêtabloquants.',
      'Dérivés nitrés : libèrent du monoxyde d\'azote → relâchement des muscles lisses des vaisseaux → vasodilatation, surtout des veines.',
      'Conséquence : moins de sang revient au cœur (précharge plus basse), le cœur travaille moins et consomme moins d\'oxygène.',
      'Effets indésirables : céphalées (qui s\'atténuent avec le temps), rougeur du visage, palpitations, vertiges, nausées, hypotension.',
      'Spray (Natispray) : traitement de la crise. Patient assis, pulvérisation sous la langue, sans inhaler ni avaler.',
      'Si la douleur persiste après 5 minutes : deuxième dose. Si elle persiste encore : appel des secours, c\'est peut-être un infarctus. Pas plus de 3 pulvérisations en 15 minutes sans avis.',
      'Patch : prévention des crises. Peau propre, sèche, sans poils ni lésion ; changer de site ; retirer l\'ancien ; ne pas découper ; pas de chaleur directe.',
      'Injectable (isosorbide dinitrate) : à l\'hôpital, au pousse-seringue électrique ; surveillance rapprochée de la pression artérielle et du pouls.',
      'Surdosage : hypotension, tachycardie ou bradycardie, nausées, vomissements, sueurs.'
    ],
    questions: [
      { t: 'qcm', q: 'Qu\'est-ce que l\'angor ?', c: ['Une douleur thoracique due à un manque d\'oxygène du cœur', 'Une infection du péricarde', 'Un caillot dans une veine', 'Une douleur de l\'estomac'], r: 0, e: 'Le plus souvent, les coronaires sont rétrécies par l\'athérosclérose.' },
      { t: 'multi', q: 'Quelles sont les trois classes d\'antiangineux ?', c: ['Dérivés nitrés', 'Inhibiteurs calciques', 'Bêtabloquants', 'Diurétiques'], r: [0, 1, 2], e: 'Le cours détaille surtout les dérivés nitrés.' },
      { t: 'qcm', q: 'Quelle molécule libèrent les dérivés nitrés ?', c: ['Le monoxyde d\'azote', 'Le dioxyde de carbone', 'L\'adrénaline', 'Le calcium'], r: 0, e: 'Il fait se relâcher les muscles lisses des vaisseaux.' },
      { t: 'qcm', q: 'Sur quels vaisseaux l\'effet des dérivés nitrés est-il le plus marqué ?', c: ['Les veines', 'Les capillaires', 'Les lymphatiques', 'Aucun'], r: 0, e: 'Ils dilatent aussi les artères, dont les coronaires.' },
      { t: 'qcm', q: 'Que devient le retour veineux sous dérivé nitré ?', c: ['Il diminue', 'Il augmente', 'Il ne change pas', 'Il s\'arrête'], r: 0, e: 'Le cœur reçoit moins de sang à pomper : la précharge baisse.' },
      { t: 'qcm', q: 'Pourquoi la douleur d\'angor cède-t-elle sous dérivé nitré ?', c: ['Le cœur travaille moins et consomme moins d\'oxygène', 'Le médicament est un antalgique', 'Il dissout le caillot', 'Il fait dormir'], r: 0, e: 'La demande en oxygène redevient compatible avec l\'apport.' },
      { t: 'qcm', q: 'Quel est l\'effet indésirable le plus fréquent des dérivés nitrés ?', c: ['Les céphalées', 'La toux', 'La constipation', 'La somnolence'], r: 0, e: 'Elles s\'atténuent en général avec la poursuite du traitement.' },
      { t: 'multi', q: 'Quels autres effets indésirables peuvent survenir ?', c: ['Rougeur du visage', 'Palpitations', 'Vertiges', 'Nausées'], r: [0, 1, 2, 3], e: 'Tous sont liés à la vasodilatation.' },
      { t: 'qcm', q: 'À quoi sert la forme spray ?', c: ['À traiter la crise d\'angor', 'À prévenir les crises sur 24 heures', 'À traiter l\'hypertension au long cours', 'À faire uriner'], r: 0, e: 'Le patch, lui, sert à la prévention.' },
      { t: 'qcm', q: 'Par quelle voie agit le spray de trinitrine ?', c: ['Sublinguale', 'Inhalée', 'Cutanée', 'Rectale'], r: 0, e: 'Sous la langue, l\'absorption est très rapide.' },
      { t: 'qcm', q: 'Dans quelle position installe-t-on le patient avant le spray ?', c: ['Assis', 'Debout', 'À plat ventre', 'Peu importe'], r: 0, e: 'La trinitrine peut provoquer un malaise par chute de pression.' },
      { t: 'vf', q: 'Le patient doit inhaler profondément le spray de trinitrine.', r: false, e: 'On pulvérise sous la langue, sans inhaler, puis bouche fermée, sans avaler tout de suite.' },
      { t: 'qcm', q: 'La douleur persiste 5 minutes après la première pulvérisation. Que fait-on ?', c: ['Une deuxième pulvérisation', 'On attend une heure', 'On donne un diurétique', 'On allonge le patient à plat'], r: 0, e: 'Si elle persiste encore ensuite, on appelle les secours.' },
      { t: 'qcm', q: 'Que faut-il craindre si la douleur résiste à deux pulvérisations ?', c: ['Un infarctus du myocarde', 'Une allergie', 'Une indigestion', 'Rien'], r: 0, e: 'C\'est une urgence : on appelle les secours.' },
      { t: 'qcm', q: 'Combien de pulvérisations au maximum en 15 minutes sans avis médical ?', c: ['3', '6', '10', 'Pas de limite'], r: 0, e: 'Au-delà, le risque est l\'hypotension.' },
      { t: 'multi', q: 'Que ne doit pas faire le patient juste après le spray ?', c: ['Se rincer la bouche', 'Boire ou manger', 'Fumer', 'Rester assis'], r: [0, 1, 2], e: 'Il faut laisser au médicament le temps de passer dans le sang.' },
      { t: 'qcm', q: 'Comment conserve-t-on le spray ?', c: ['En dessous de 25 °C, à l\'abri de la lumière et de l\'humidité', 'Au congélateur', 'En plein soleil', 'Dans la voiture'], r: 0, e: 'Et hors de portée des enfants.' },
      { t: 'qcm', q: 'À quoi sert le patch de trinitrine ?', c: ['À prévenir les crises d\'angor', 'À traiter la crise en cours', 'À faire baisser le cholestérol', 'À soulager une migraine'], r: 0, e: 'Il diffuse le médicament lentement à travers la peau.' },
      { t: 'multi', q: 'Où colle-t-on le patch ?', c: ['Sur une peau propre et sèche', 'Sur une zone sans poils ni lésion', 'Sur le thorax ou le haut de l\'abdomen', 'Dans un pli de peau'], r: [0, 1, 2], e: 'On évite les plis et les zones qui bougent beaucoup.' },
      { t: 'multi', q: 'Quelles règles respecte-t-on avec un patch de trinitrine ?', c: ['Ne pas le découper', 'Changer de site à chaque pose', 'Retirer l\'ancien avant d\'en poser un nouveau', 'Écrire la date dessus au stylo'], r: [0, 1, 2], e: 'On n\'écrit pas sur le patch ; on se lave les mains après la pose.' },
      { t: 'qcm', q: 'Pourquoi éviter une source de chaleur sur le patch ?', c: ['La chaleur augmente l\'absorption : risque de chute de pression', 'Le patch fond', 'Cela annule son effet', 'Cela ne change rien'], r: 0, e: 'Bouillotte, couverture chauffante, bain ou douche très chauds.' },
      { t: 'qcm', q: 'Comment administre-t-on un dérivé nitré injectable ?', c: ['En intraveineux, au pousse-seringue électrique', 'En intramusculaire', 'En sous-cutané', 'En bolus rapide à la seringue'], r: 0, e: 'À l\'hôpital, avec un débit adapté à la réponse du patient.' },
      { t: 'multi', q: 'Quels signes évoquent un surdosage en dérivé nitré ?', c: ['Hypotension', 'Tachycardie ou bradycardie', 'Nausées, vomissements', 'Sueurs'], r: [0, 1, 2, 3], e: 'On alerte le médecin et on documente.' },
      { t: 'multi', q: 'Que surveilles-tu avant et après l\'administration d\'un dérivé nitré ?', c: ['La pression artérielle', 'La fréquence cardiaque', 'La douleur', 'L\'INR'], r: [0, 1, 2], e: 'Les céphalées sont à évaluer et à signaler si elles sont sévères.' },
      { t: 'qcm', q: 'Dans quelle situation le patch est-il contre-indiqué ?', c: ['L\'hypotension artérielle', 'L\'hypertension', 'La constipation', 'Le diabète'], r: 0, e: 'Le médicament ferait encore baisser la pression.' }
    ]
  });

  C[ID] = {
    essentiel: ['Dans l\'angor, le cœur <b>demande plus d\'oxygène</b> que ses coronaires ne peuvent en apporter.',
      'Le dérivé nitré <b>dilate les veines</b> : moins de sang à pomper, donc <b>moins de travail</b> pour le cœur.',
      '<b>Spray</b> = la crise. <b>Patch</b> = la prévention. <b>Injectable</b> = l\'hôpital.',
      'Deux ennemis : la <b>céphalée</b> (gênante) et l\'<b>hypotension</b> (dangereuse).'],
    sections: [
      { h: 'Comment ça marche', l: ['Le dérivé nitré libère du <b>monoxyde d\'azote</b>.', 'Les muscles lisses des vaisseaux <b>se relâchent</b> : vasodilatation, plus marquée sur les <b>veines</b>, mais aussi sur les artères coronaires.', 'Le <b>retour veineux</b> diminue : le cœur a moins de sang à pomper (la <b>précharge</b> baisse).', 'Le cœur <b>travaille moins</b> et consomme <b>moins d\'oxygène</b> : la douleur cède.'] },
      { h: 'Les trois formes', tab: { h: ['', 'Spray sublingual', 'Patch', 'Injectable'], r: [['Rôle', 'Traiter la crise', 'Prévenir les crises', 'Situations aiguës à l\'hôpital'], ['Exemples', 'Trinitrine en spray (Natispray)', 'Trinitrine en patch (Nitriderm, Trinipatch, Discotrine)', 'Isosorbide dinitrate'], ['Délai', 'Très rapide', 'Lent et prolongé', 'Rapide, réglable'], ['Indications', 'Crise d\'angor', 'Angor au long cours', 'Insuffisance cardiaque aiguë, angor instable, chirurgie cardiaque'], ['Voie', 'Sous la langue', 'À travers la peau', 'Intraveineuse au pousse-seringue électrique']] } },
      { h: 'Le spray, geste par geste', l: ['Faire <b>asseoir</b> le patient.', 'Retirer le capuchon ; présenter l\'embout <b>sous la langue</b>.', 'Pulvériser en appuyant franchement ; le patient <b>n\'inhale pas</b>.', 'Bouche fermée, <b>sans avaler</b> pendant quelques instants.', 'Ne pas se rincer la bouche, ni boire, manger ou fumer juste après.', 'Douleur encore là <b>après 5 minutes</b> : deuxième pulvérisation.', 'Douleur encore là après la deuxième : <b>appel des secours</b>, on craint un infarctus.', '<b>Pas plus de 3 pulvérisations en 15 minutes</b> sans avis médical.'] },
      { h: 'Le patch, geste par geste', l: ['Choisir une peau <b>propre, sèche, sans poils, sans plaie ni irritation</b>, sur le thorax ou le haut de l\'abdomen, hors des plis.', '<b>Retirer l\'ancien patch</b> avant de poser le nouveau.', 'Ôter le film protecteur sans toucher la face collante ; appuyer une dizaine de secondes.', 'Se <b>laver les mains</b> après la pose.', '<b>Changer de site</b> à chaque fois.', 'Ne pas <b>découper</b> le patch, ne pas <b>écrire</b> dessus.', 'Pas de <b>chaleur directe</b> : elle augmente l\'absorption et fait chuter la pression.'] },
      { h: 'Effets indésirables et surdosage', tab: { h: ['Situation', 'Signes'], r: [['Effets fréquents', 'Céphalées, rougeur du visage, palpitations, sensation de faiblesse, vertiges, nausées'], ['Surdosage', 'Hypotension, tachycardie ou bradycardie, nausées, vomissements, sueurs'], ['Contre-indications citées', 'Hypotension artérielle, certaines maladies cardiaques, allergie à un composant']] } },
      { h: 'Rôle infirmier', l: ['<b>Vérifier</b> l\'identité, la prescription, la pression artérielle et le pouls <b>avant et après</b>.', '<b>Évaluer la douleur</b> avant et après le spray, noter l\'heure.', '<b>Éduquer</b> : avoir toujours son spray sur soi, savoir s\'en servir assis, connaître la règle des 5 minutes et savoir quand appeler.', '<b>Prendre en charge les céphalées</b> et les signaler si elles sont sévères.', '<b>Alerter</b> le médecin devant tout signe de surdosage, et tracer.'] }
    ],
    chiffres: [['5 min', 'avant une deuxième pulvérisation'], ['3 en 15 min', 'maximum de pulvérisations sans avis'], ['< 25 °C', 'conservation du spray'], ['≈ 10 s', 'de pression pour faire adhérer le patch']],
    pieges: ['Spray : <b>sous la langue</b>, pas dans les bronches.', 'Patient <b>assis</b> : la trinitrine fait chuter la pression.', 'Une douleur qui <b>résiste</b> à la trinitrine fait craindre l\'<b>infarctus</b>.', 'Patch : on <b>retire l\'ancien</b> et on <b>change de place</b>.', 'Le patch ne traite <b>pas</b> la crise : il est trop lent.'],
    cas: [{ t: 'M. Q., 70 ans, coronarien, ressent sa douleur habituelle en montant un escalier. Il a son spray.', r: ['Il s\'arrête et s\'assoit.', 'Une pulvérisation sous la langue, sans inhaler ni avaler.', 'Si la douleur n\'a pas cédé au bout de 5 minutes, une deuxième ; si elle persiste encore, il appelle les secours.'] },
      { t: 'Tu poses un patch de trinitrine à Mme U. ; elle demande une bouillotte sur la poitrine parce qu\'elle a froid.', r: ['Je refuse la bouillotte sur le patch : la chaleur accélère le passage du médicament et peut faire chuter la pression.', 'Je lui propose une couverture, à distance.', 'Je vérifie que l\'ancien patch a bien été retiré et je note le site de pose.'] }],
    retenir: ['Monoxyde d\'azote → veines dilatées → moins de travail pour le cœur.', 'Spray : assis, sous la langue, 5 minutes, deux doses puis secours.', 'Patch : peau saine, site changé, ancien retiré, pas de chaleur.', 'Injectable : pousse-seringue, pression artérielle.', 'Céphalées fréquentes, hypotension redoutée.'],
    doutes: ['Ce thème vient du site Réussis ton IFSI. Ton cours de l\'IFSI « Le SCA » dit seulement que la douleur de l\'infarctus peut résister à la trinitrine : c\'est cohérent.', 'Patch décollé : ce cours écrit qu\'il faut « le recoller au même endroit ». En pratique on suit la notice du produit, qui demande souvent d\'en poser un neuf. Je n\'ai pas mis de question dessus.', 'Durée de port du patch : le cours ne la précise pas. Beaucoup de prescriptions prévoient de le retirer une partie de la journée ; suis toujours la prescription.', 'Dans le cours, le paragraphe sur les formes injectables porte par erreur un titre qui parle de patch ; le contenu concerne bien l\'injectable.']
  };

  O.push(
    { id: 'o-rti-ang-1', theme: ID, q: 'Explique comment un dérivé nitré soulage une crise d\'angor.', src: SRC,
      attendu: 'Le dérivé nitré libère du monoxyde d\'azote, qui relâche les muscles lisses des vaisseaux. Il en résulte une vasodilatation, surtout des veines, mais aussi des artères coronaires. Le retour veineux vers le cœur diminue, donc la précharge : le cœur a moins de sang à pomper, il travaille moins et consomme moins d\'oxygène. La demande redevient compatible avec l\'apport et la douleur cède.',
      cles: ['Libération de monoxyde d\'azote', 'Relâchement des muscles lisses', 'Vasodilatation, surtout veineuse', 'Baisse du retour veineux, de la précharge', 'Moins de travail cardiaque', 'Moins de consommation d\'oxygène'] },
    { id: 'o-rti-ang-2', theme: ID, cas: 'M. I., 66 ans, sort avec un spray de trinitrine.', q: 'Que lui apprends-tu pour qu\'il l\'utilise bien ?', src: SRC,
      attendu: 'À la douleur, il s\'arrête et s\'assoit. Il pulvérise une dose sous la langue, sans inhaler, puis garde la bouche fermée sans avaler quelques instants ; il ne boit pas, ne mange pas, ne fume pas juste après. Si la douleur persiste au bout de 5 minutes, il prend une deuxième dose. Si elle persiste encore, il appelle les secours, car il peut s\'agir d\'un infarctus. Il ne dépasse pas 3 pulvérisations en 15 minutes sans avis. Il garde le spray sur lui, à l\'abri de la chaleur, et sait qu\'il peut avoir des maux de tête.',
      cles: ['S\'asseoir', 'Sous la langue, sans inhaler', 'Ne pas avaler, boire ni fumer juste après', 'Deuxième dose après 5 minutes', 'Appel des secours si la douleur persiste', 'Maximum 3 en 15 minutes', 'Conservation, céphalées possibles'] },
    { id: 'o-rti-ang-3', theme: ID, q: 'Décris la pose d\'un patch de trinitrine et les règles à respecter.', src: SRC,
      attendu: 'Je retire l\'ancien patch. Je choisis une zone de peau propre, sèche, sans poils, sans plaie ni irritation, sur le thorax ou le haut de l\'abdomen, en dehors des plis, différente de la fois précédente. J\'ouvre l\'emballage, je retire le film protecteur sans toucher la face adhésive, j\'applique le patch en appuyant une dizaine de secondes, puis je me lave les mains. Je ne découpe pas le patch et je n\'écris pas dessus. J\'explique au patient d\'éviter la chaleur directe, qui augmente l\'absorption et peut faire chuter la pression.',
      cles: ['Retirer l\'ancien patch', 'Peau propre, sèche, sans poils ni lésion', 'Changer de site', 'Ne pas toucher l\'adhésif, appuyer 10 secondes', 'Se laver les mains', 'Ne pas découper, ne pas écrire', 'Pas de chaleur directe'] },
    { id: 'o-rti-ang-4', theme: ID, q: 'Quelle surveillance pour un patient qui reçoit un dérivé nitré au pousse-seringue électrique ?', src: SRC,
      attendu: 'Je vérifie l\'identité du patient et la prescription : dose et débit. Je mesure la pression artérielle et la fréquence cardiaque avant, puis régulièrement pendant l\'administration. Je recherche les signes de surdosage : hypotension, tachycardie ou bradycardie, nausées, vomissements, sueurs. J\'évalue la douleur et les céphalées. En cas d\'effet indésirable grave, j\'alerte le médecin et je trace.',
      cles: ['Identité, prescription, débit', 'Pression artérielle avant et pendant', 'Fréquence cardiaque', 'Signes de surdosage : hypotension, sueurs, nausées', 'Douleur, céphalées', 'Alerte et traçabilité'] }
  );

  const S = (id, titre, corps) => D.ajouter({ id, theme: ID, titre, source: SRC + ' (tableau écrit pour le jeu)' }, corps);
  S('s-rti-ang-mecanisme', 'Du médicament au soulagement', D.chaine({ titre: 'Comment agit un dérivé nitré', w: 165, parLigne: 4, etapes: [
    { n: 'Monoxyde d\'azote', alt: ['NO', 'monoxyde d azote'], sous: 'libéré par le médicament' }, { n: 'Vasodilatation', sous: 'surtout des veines' }, { n: 'Retour veineux diminué', alt: ['baisse du retour veineux', 'précharge diminuée', 'baisse de la précharge'] }, { n: 'Moins d\'oxygène consommé', alt: ['moins de travail cardiaque', 'baisse de la consommation d\'oxygène'], sous: 'la douleur cède' }] }));
  S('s-rti-ang-formes', 'Quelle forme pour quelle situation ?', D.tableau({ cols: ['Situation', 'Forme'], larg: [400, 200], lignes: [
    ['=Crise d\'angor en cours', 'Spray'], ['=Prévention des crises au quotidien', 'Patch'], ['=Insuffisance cardiaque aiguë à l\'hôpital', { n: 'Injectable', alt: ['intraveineux', 'IV', 'pousse-seringue'] }]] }));
  S('s-rti-ang-spray', 'Le spray : les étapes dans l\'ordre', D.chaine({ titre: 'Conduite à tenir pendant la crise', w: 165, parLigne: 4, etapes: [
    { n: 'S\'asseoir', alt: ['assis', 'asseoir le patient'] }, { n: 'Pulvériser sous la langue', alt: ['sous la langue', 'pulvérisation sublinguale'] }, { n: 'Attendre 5 minutes', alt: ['5 minutes', '5 min'] }, { n: 'Deuxième dose puis secours', alt: ['deuxième dose', '2e dose', 'appel des secours'] }] }));
  S('s-rti-ang-patch', 'Le patch : autorisé ou interdit ?', D.tableau({ cols: ['Geste', 'Oui ou non'], larg: [440, 160], lignes: [
    ['=Changer de site à chaque pose', 'Oui'], ['=Découper le patch', 'Non'], ['=Retirer l\'ancien avant de poser le nouveau', 'Oui'], ['=Poser une bouillotte dessus', 'Non'], ['=Écrire dessus au stylo', 'Non']] }));
})();
