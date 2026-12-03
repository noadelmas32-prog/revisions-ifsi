/* Complément « Réussis ton IFSI » — Médicaments par aérosols (UE B.1, chapitre Système respiratoire).
   Notes de révision écrites pour le jeu après lecture du cours en ligne (version du 10 août 2023). Ce n'est PAS un cours de l'IFSI de Noa. */
(() => {
  const SRC = 'Réussis ton IFSI — Médicaments par aérosols';
  const C = IFSI.cours = IFSI.cours || {}, O = IFSI.ouvertes = IFSI.ouvertes || [], D = IFSI.dessin, ID = 'r-b1-aerosols';

  IFSI.services.push({
    id: ID, domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales', cours: true, chapitre: 'Système respiratoire', origine: 'Complément hors IFSI : notes écrites à partir du cours « Médicaments par aérosols » de Réussis ton IFSI',
    nom: 'Médicaments par aérosols (Réussis ton IFSI)', lieu: 'Pneumologie', icone: '😮‍💨', couleur: '#48cae4',
    sources: [SRC],
    fiche: [
      'Voie inhalée : le médicament arrive directement sur les bronches ; action rapide, doses faibles, moins d\'effets sur le reste du corps.',
      'Indications : asthme, BPCO, mucoviscidose, emphysème, pathologies ORL, pneumonie.',
      'Aérosol médicamenteux : sur prescription. Aérosol d\'eau stérile ou de sérum physiologique : rôle propre.',
      'Aérosol-doseur : agiter, expirer, embout entre les lèvres, inspirer lentement en déclenchant, retenir son souffle environ 5 secondes. Chambre d\'inhalation pour l\'enfant ou la personne peu coordonnée.',
      'Inhalateur à poudre : charger la dose, expirer loin de l\'appareil, inspirer vite et fort, retenir son souffle. Jamais d\'eau pour le nettoyer.',
      'Nébulisation : semi-assis, 1 h avant ou après le repas, débit d\'air ou d\'oxygène d\'environ 6 à 8 L/min, vérifier le brouillard avant de poser le masque, environ 15 min chez l\'adulte.',
      'Après un corticoïde inhalé : se rincer la bouche.',
      'Masque réutilisé : rincé à l\'eau stérile (pas du robinet, risque de légionellose), séché ; matériel jeté en DASRI.',
      'Molécules : bêta-2-mimétiques (salbutamol, terbutaline), anticholinergiques (ipratropium), corticoïdes (budésonide), antibiotiques (tobramycine), fluidifiant (dornase alpha), adrénaline en urgence.'
    ],
    questions: [
      { t: 'multi', q: 'Quels avantages a la voie inhalée ?', c: ['Une action rapide sur les bronches', 'Des doses plus faibles', 'Moins d\'effets indésirables dans le reste du corps', 'Aucune technique à apprendre'], r: [0, 1, 2], e: 'Elle exige au contraire une bonne technique.' },
      { t: 'qcm', q: 'Un aérosol de sérum physiologique, sans médicament, relève :', c: ['Du rôle propre infirmier', 'D\'une prescription médicale', 'Du kinésithérapeute uniquement', 'Du pharmacien'], r: 0, e: 'Un aérosol médicamenteux, lui, est sur prescription.' },
      { t: 'qcm', q: 'Que fait-on avant d\'utiliser un aérosol-doseur ?', c: ['On l\'agite', 'On le chauffe', 'On le rince', 'On l\'ouvre en deux'], r: 0, e: 'Puis on expire complètement.' },
      { t: 'qcm', q: 'Avec un aérosol-doseur, comment inspirer ?', c: ['Lentement et profondément, en déclenchant au début de l\'inspiration', 'Très vite', 'Par le nez', 'Sans inspirer'], r: 0, e: 'C\'est la coordination main-poumon qui pose souvent problème.' },
      { t: 'qcm', q: 'Combien de temps retenir son souffle après l\'inhalation, selon le cours ?', c: ['Environ 5 secondes', '1 minute', 'Pas du tout', '30 secondes'], r: 0, e: 'Le cours note qu\'aucun bénéfice n\'est prouvé au-delà.' },
      { t: 'qcm', q: 'À quoi sert une chambre d\'inhalation ?', c: ['À faciliter la prise chez l\'enfant ou la personne qui coordonne mal', 'À chauffer le médicament', 'À le diluer', 'À le conserver'], r: 0, e: 'Le médicament reste dans la chambre le temps de quelques respirations.' },
      { t: 'qcm', q: 'Avec un inhalateur à poudre, comment inspirer ?', c: ['Vite et fort', 'Lentement', 'Par le nez', 'En soufflant dedans'], r: 0, e: 'Il faut disperser la poudre.' },
      { t: 'qcm', q: 'Pourquoi expirer loin de l\'inhalateur à poudre ?', c: ['Pour ne pas humidifier la poudre', 'Pour ne pas le salir', 'Pour qu\'il refroidisse', 'Ce n\'est pas utile'], r: 0, e: 'Pour la même raison, on ne le nettoie jamais à l\'eau.' },
      { t: 'qcm', q: 'Que vérifie-t-on régulièrement sur un aérosol-doseur ?', c: ['Le compteur de doses', 'La date de fabrication de l\'embout', 'La couleur', 'Le poids'], r: 0, e: 'On nettoie aussi l\'embout une fois par semaine.' },
      { t: 'qcm', q: 'Quand réaliser une nébulisation par rapport au repas ?', c: ['1 heure avant ou 1 heure après', 'Pendant le repas', 'Juste après le repas', 'Peu importe'], r: 0, e: 'Pour limiter le risque de vomissement.' },
      { t: 'qcm', q: 'Dans quelle position installer le patient pour une nébulisation ?', c: ['Semi-assis, tête droite', 'Allongé à plat', 'Sur le ventre', 'Debout'], r: 0, e: 'Avec la sonnette à portée de main.' },
      { t: 'qcm', q: 'Quel débit règle-t-on habituellement pour une nébulisation ?', c: ['6 à 8 L/min', '1 L/min', '15 L/min', '30 L/min'], r: 0, e: 'Trop faible, les particules restent dans les voies supérieures.' },
      { t: 'qcm', q: 'Quand vérifie-t-on que le brouillard se forme ?', c: ['Avant de poser le masque', 'Après avoir posé le masque', 'À la fin', 'Jamais'], r: 0, e: 'On vérifie aussi l\'absence de fuite.' },
      { t: 'qcm', q: 'Combien de temps dure une nébulisation chez l\'adulte ?', c: ['Environ 15 minutes', '1 minute', '1 heure', '3 heures'], r: 0, e: '5 à 10 minutes chez l\'enfant.' },
      { t: 'qcm', q: 'Avec quelle eau rincer un masque de nébulisation réutilisé ?', c: ['De l\'eau stérile', 'De l\'eau du robinet', 'De l\'eau chaude du robinet', 'Pas de rinçage'], r: 0, e: 'L\'eau du robinet expose à la légionellose.' },
      { t: 'qcm', q: 'Où jette-t-on le matériel de nébulisation ?', c: ['Dans les DASRI', 'Dans les ordures ménagères', 'Dans le tri sélectif', 'Dans l\'évier'], r: 0, e: 'Déchets d\'activités de soins à risques infectieux.' },
      { t: 'qcm', q: 'Que conseiller après un corticoïde inhalé ?', c: ['Se rincer la bouche', 'Boire un café', 'S\'allonger', 'Retenir son souffle 1 minute'], r: 0, e: 'Pour limiter le risque de mycose de la bouche.' },
      { t: 'multi', q: 'Lesquels sont des bronchodilatateurs inhalés ?', c: ['Salbutamol (Ventoline)', 'Terbutaline (Bricanyl)', 'Ipratropium (Atrovent)', 'Budésonide (Pulmicort)'], r: [0, 1, 2], e: 'Le budésonide est un corticoïde.' },
      { t: 'qcm', q: 'Quel antibiotique s\'administre par aérosol dans la mucoviscidose ?', c: ['La tobramycine', 'L\'amoxicilline', 'La vancomycine', 'Le métronidazole'], r: 0, e: 'Colistine et aztréonam sont aussi cités.' },
      { t: 'qcm', q: 'À quoi sert la dornase alpha (Pulmozyme) ?', c: ['À fluidifier les sécrétions bronchiques', 'À dilater les bronches', 'À traiter la douleur', 'À calmer la toux'], r: 0, e: 'Elle est utilisée dans la mucoviscidose.' },
      { t: 'qcm', q: 'Dans quelles urgences peut-on nébuliser de l\'adrénaline ?', c: ['Asthme sévère, anaphylaxie', 'Hypertension', 'Diarrhée', 'Fièvre'], r: 0, e: 'C\'est un bronchodilatateur puissant.' }
    ]
  });

  C[ID] = {
    essentiel: ['L\'aérosol amène le médicament <b>directement</b> dans les bronches : vite, à faible dose.',
      'Trois dispositifs : <b>aérosol-doseur</b> (inspirer lentement), <b>poudre</b> (inspirer vite), <b>nébuliseur</b>.',
      'La <b>technique</b> fait tout : c\'est un sujet d\'éducation infirmière.',
      'Hygiène : <b>eau stérile</b>, DASRI, rinçage de bouche après corticoïde.'],
    sections: [
      { h: 'Indications et cadre', l: ['Asthme, BPCO, mucoviscidose, emphysème, sinusites, otites, laryngites, pneumonies, détresse respiratoire.', 'Aérosol <b>médicamenteux</b> : sur prescription. Aérosol d\'<b>eau stérile ou de sérum physiologique</b> : rôle propre.'] },
      { h: 'Les trois dispositifs', tab: { h: ['', 'Aérosol-doseur', 'Inhalateur à poudre', 'Nébuliseur'], r: [['Principe', 'Dose précise libérée en spray', 'Poudre fine inhalée', 'Solution transformée en brouillard fin'], ['Inspiration', 'Lente et profonde, en déclenchant', 'Rapide et forte', 'Calme, jusqu\'à la fin de la solution'], ['Pièges', 'Coordination ; agiter avant', 'Ne pas souffler dedans, pas d\'eau', 'Débit, vérifier le brouillard avant le masque'], ['Entretien', 'Embout nettoyé chaque semaine, compteur de doses', 'Au sec', 'Chambre nettoyée, masque rincé à l\'eau stérile'], ['Pour qui', 'Avec chambre d\'inhalation : enfant, personne peu coordonnée', 'Patient capable d\'inspirer fort', 'Patient qui ne peut pas utiliser les autres']] } },
      { h: 'Aérosol-doseur : les étapes', l: ['Agiter.', 'Inspirer puis <b>expirer complètement</b>.', 'Embout entre les dents, lèvres fermées autour.', 'Commencer à inspirer <b>lentement et profondément</b>, déclencher.', 'Retenir son souffle <b>au moins 5 secondes</b>, expirer lentement.'] },
      { h: 'Inhalateur à poudre : les étapes', l: ['Charger une dose selon le modèle.', 'Expirer complètement, <b>loin</b> de l\'appareil.', 'Lèvres autour de l\'embout, inspirer <b>vite et fort</b>.', 'Retenir son souffle au moins 5 secondes, expirer lentement.'] },
      { h: 'Nébulisation : les étapes', l: ['Vérifier la prescription : médicament, dose, solvant, gaz, débit, horaire. <b>1 h avant ou 1 h après le repas</b>.', 'Installer <b>semi-assis</b>, tête droite, sonnette à portée ; prévoir masque, haricot, mouchoirs.', 'Remplir la chambre ; brancher sur air ou oxygène à <b>6 à 8 L/min</b> environ, selon prescription.', 'Mettre en route et <b>vérifier le brouillard avant</b> de poser le masque ou l\'embout.', 'Respiration calme jusqu\'à la fin : <b>≈ 15 min</b> (adulte), 5 à 10 min (enfant).', 'Retirer ; rinçage de bouche après un corticoïde ; masque rincé à l\'<b>eau stérile</b> et séché si réutilisé, sinon <b>DASRI</b>.'] },
      { h: 'Les médicaments inhalés', tab: { h: ['Famille', 'Exemples', 'Usage'], r: [['Bêta-2-mimétiques courte durée', 'Salbutamol (Ventoline), terbutaline (Bricanyl)', 'Crise d\'asthme, BPCO'], ['Bêta-2-mimétiques longue durée', 'Formotérol, salmétérol', 'Fond'], ['Anticholinergiques', 'Ipratropium (Atrovent), tiotropium (Spiriva)', 'Bronchodilatation'], ['Corticoïdes', 'Béclométasone, fluticasone, budésonide (Pulmicort)', 'Inflammation'], ['Adrénaline', '', 'Asthme sévère, anaphylaxie'], ['Antibiotiques', 'Tobramycine, colistine, aztréonam', 'Infections chroniques (mucoviscidose)'], ['Fluidifiant', 'Dornase alpha (Pulmozyme)', 'Mucoviscidose']] } }
    ],
    chiffres: [['≈ 5 s', 'd\'apnée après l\'inhalation'], ['6-8 L/min', 'débit de nébulisation'], ['≈ 15 min', 'durée chez l\'adulte'], ['1 h', 'avant ou après le repas']],
    pieges: ['Doseur : inspirer <b>lentement</b> ; poudre : inspirer <b>fort</b>.', 'Poudre : <b>jamais d\'eau</b>.', 'Masque : <b>eau stérile</b>, jamais du robinet.', 'Brouillard vérifié <b>avant</b> le masque.', 'Aérosol de sérum physiologique = <b>rôle propre</b>.'],
    retenir: ['Directement dans les bronches : vite et peu.', 'Agiter, expirer, inspirer lentement, déclencher, 5 secondes.', 'Poudre : vite et fort, au sec.', 'Nébulisation : semi-assis, 6-8 L/min, 15 min, eau stérile, DASRI.', 'Rinçage de bouche après corticoïde.'],
    doutes: ['Ce thème vient du site Réussis ton IFSI.', 'Le résumé du cours qualifie la terbutaline et le salbutamol de bronchodilatateurs « alpha-2 adrénergiques » : ce sont des <b>bêta-2</b>-mimétiques, comme le dit le corps du cours. Non repris.', 'Le débit de nébulisation varie selon les appareils et la prescription : 6 L/min dans un paragraphe du cours, 6 à 8 L/min dans un autre.', 'Le cours précise lui-même que l\'intérêt du rinçage de bouche n\'est pas formellement prouvé, même s\'il reste recommandé.']
  };

  O.push(
    { id: 'o-rti-aer-1', theme: ID, q: 'Explique à un patient comment utiliser son aérosol-doseur.', src: SRC,
      attendu: 'Il agite l\'aérosol. Il inspire puis expire complètement. Il place l\'embout entre ses dents en fermant les lèvres autour. Il commence à inspirer lentement et profondément par la bouche et déclenche l\'aérosol au même moment. Il retient sa respiration au moins 5 secondes, puis expire lentement. S\'il s\'agit d\'un corticoïde, il se rince la bouche ensuite. Je vérifie sa technique, le compteur de doses, et je lui rappelle de nettoyer l\'embout chaque semaine ; une chambre d\'inhalation peut l\'aider s\'il coordonne mal.',
      cles: ['Agiter', 'Expirer complètement', 'Embout entre les lèvres', 'Inspiration lente en déclenchant', 'Apnée environ 5 secondes', 'Rinçage après corticoïde', 'Chambre d\'inhalation si besoin'] },
    { id: 'o-rti-aer-2', theme: ID, q: 'Décris la réalisation d\'une nébulisation médicamenteuse.', src: SRC,
      attendu: 'Je vérifie la prescription (médicament, dose, solvant, gaz, débit, horaire) et je la réalise une heure avant ou après le repas. J\'installe le patient semi-assis, tête droite, sonnette à portée, avec haricot et mouchoirs. Je remplis la chambre, je la branche sur l\'air ou l\'oxygène au débit prescrit, environ 6 à 8 L/min. Je vérifie que le brouillard se forme et qu\'il n\'y a pas de fuite avant de poser le masque. Le patient respire calmement environ 15 minutes. Ensuite, rinçage de bouche après un corticoïde ; masque rincé à l\'eau stérile et séché s\'il est réutilisé, sinon matériel en DASRI. Je trace et je surveille l\'effet.',
      cles: ['Vérification de la prescription', '1 h avant ou après le repas', 'Semi-assis, sonnette', 'Débit 6 à 8 L/min', 'Brouillard vérifié avant le masque', 'Environ 15 minutes', 'Eau stérile, DASRI, traçabilité'] }
  );

  const S = (id, titre, corps) => D.ajouter({ id, theme: ID, titre, source: SRC + ' (tableau écrit pour le jeu)' }, corps);
  S('s-rti-aer-doseur', 'L\'aérosol-doseur dans l\'ordre', D.chaine({ titre: 'Les gestes du patient', w: 150, parLigne: 5, etapes: [
    { n: 'Agiter' }, { n: 'Expirer', alt: ['expirer complètement'] }, { n: 'Inspirer lentement', alt: ['inspirer en déclenchant', 'inspirer et déclencher', 'déclencher'] }, { n: 'Retenir son souffle', alt: ['apnée', 'bloquer la respiration'], sous: '≈ 5 s' }, { n: 'Expirer lentement', alt: ['expirer doucement'] }] }));
  S('s-rti-aer-dispositifs', 'Quel dispositif ?', D.tableau({ cols: ['Caractéristique', 'Dispositif'], larg: [400, 240], lignes: [
    ['=Inspirer vite et fort ; jamais d\'eau', { n: 'Poudre', alt: ['inhalateur à poudre', 'poudre sèche'] }], ['=Agiter, inspirer lentement en déclenchant', { n: 'Aérosol-doseur', alt: ['aerosol doseur', 'doseur'] }], ['=Brouillard, masque, environ 15 minutes', { n: 'Nébuliseur', alt: ['nébulisation', 'nebuliseur'] }], ['=Aide l\'enfant qui coordonne mal', { n: 'Chambre d\'inhalation', alt: ['chambre'] }]] }));
  S('s-rti-aer-nebul', 'La nébulisation : les repères', D.tableau({ cols: ['Repère', 'Valeur ou règle'], larg: [320, 320], lignes: [
    ['=Moment', { n: '1 h avant ou après le repas', alt: ['à distance du repas', '1 heure avant ou après'] }], ['=Débit', { n: '6 à 8 L/min', alt: ['6 L/min', '8 L/min', '6-8'] }], ['=Durée chez l\'adulte', { n: '15 minutes', alt: ['15 min', '15'] }], ['=Rinçage du masque', { n: 'Eau stérile', alt: ['eau sterile'] }]] }));
})();
