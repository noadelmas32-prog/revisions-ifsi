/* UE A.2 — thèmes écrits à partir des cours de l'IFSI (semestre 1, promo 2026-2029). */
window.IFSI = window.IFSI || { services: [] };

IFSI.services.push({
  id: 'c-a2-ethique', domaine: 'A', code: 'UE A.2', ue: 'Législation, déontologie, éthique', cours: true,
  nom: 'Éthique, morale, déontologie et droit', lieu: 'Espace éthique', icone: '🧭', couleur: '#b5838d',
  sources: ['CM L\'Éthique'],
  fiche: [
    'Éthique (du grec « éthikos ») et morale (du latin « morales ») désignent toutes deux les mœurs et les règles de conduite.',
    'Morale : règles régissant les comportements selon les valeurs d\'une société, science du bien et du mal.',
    'Éthique : réflexion critique sur le fondement des règles ; elle oriente la conduite par ses questions plus que par l\'imposition de règles (Guy Bourgeault).',
    'Droit : règles régissant les relations entre les hommes en société, sous l\'autorité judiciaire ou administrative.',
    'Déontologie : règles et devoirs d\'une même profession. Elle a valeur de loi pour les professionnels ; sanction par l\'Ordre et/ou le juge.',
    'Valeur : idée de ce qui vaut la peine d\'être recherché (liberté, égalité, justice, dignité). Valeurs soignantes : respect, responsabilité, altruisme, humanité.',
    'Repères : Kant (devoir, dignité humaine), Levinas (responsabilité, le visage d\'autrui), Ricœur (sollicitude), Rousseau (pitié).',
    'Trois niveaux : métaéthique (fondement des normes), éthique normative ou appliquée (bioéthique, déontologie), éthique descriptive (faits et valeurs observés).',
    'Problème éthique : situation complexe, dilemme, conflit de valeurs → réflexion pluridisciplinaire, consensus d\'équipe, action, évaluation, réajustement.',
    'L\'éthique concerne l\'individu (raison, valeurs, autonomie) ; la morale la communauté (règles, croyances) ; la déontologie la profession (savoir-faire).'
  ],
  questions: [
    { t: 'qcm', q: 'Selon le cours, l\'éthique est :', c: ['Un ensemble de règles imposées par la loi', 'Une réflexion critique sur le fondement des règles, qui oriente la conduite par ses questions', 'Le code pénal des soignants', 'La liste des actes autorisés'], r: 1, e: 'Elle oriente la conduite humaine « par ses questions et propositions, plus que par l\'imposition de règles » (Guy Bourgeault).' },
    { t: 'qcm', q: 'La morale, c\'est :', c: ['Les règles régissant les comportements selon les valeurs d\'une société', 'Le règlement intérieur de l\'hôpital', 'Une réflexion individuelle sans règle', 'Le droit du travail'], r: 0, e: 'C\'est la « science du bien et du mal », un système d\'exigences qui régit la conduite humaine.' },
    { t: 'qcm', q: 'Qu\'est-ce qui caractérise la déontologie ?', c: ['Elle concerne toute la société', 'Elle rassemble les règles et devoirs des membres d\'une même profession', 'Elle n\'a aucune valeur juridique', 'Elle est facultative'], r: 1, e: 'Elle a valeur de loi pour les professionnels. En cas de non-respect : sanction par la profession (Conseil de l\'Ordre) et/ou par le juge.' },
    { t: 'qcm', q: 'Le droit, c\'est :', c: ['Un idéal personnel', 'L\'ensemble des règles régissant les relations entre les hommes vivant en société', 'Une tradition orale', 'Les règles d\'une seule profession'], r: 1, e: 'L\'autorité judiciaire ou administrative intervient s\'il n\'est pas respecté.' },
    { t: 'multi', q: 'Quelles valeurs le cours cite-t-il comme essentielles aux professions soignantes ?', c: ['Le respect', 'La responsabilité', 'L\'altruisme', 'L\'humanité', 'La rentabilité'], r: [0, 1, 2, 3], e: 'Ce sont les attitudes intérieures qui permettent d\'atteindre les idéaux universels : liberté, égalité, justice, dignité.' },
    { t: 'qcm', q: 'Quel philosophe le cours associe-t-il au devoir, à la loi morale et à la dignité humaine ?', c: ['Rousseau', 'Kant', 'Levinas', 'Ricœur'], r: 1, e: 'Kant : devoir et dignité humaine. Levinas : responsabilité et visage d\'autrui. Ricœur : sollicitude. Rousseau : pitié.' },
    { t: 'qcm', q: 'À quel auteur le cours associe-t-il la responsabilité et « le visage d\'autrui » ?', c: ['Emmanuel Levinas', 'Emmanuel Kant', 'David Hume', 'Paul Ricœur'], r: 0, e: 'Pour Levinas, le visage de l\'autre m\'oblige : « la fragilité des uns est un appel à la responsabilité des autres ».' },
    { t: 'qcm', q: 'L\'éthique « normative » ou appliquée étudie :', c: ['Le fondement philosophique des normes', 'Les meilleurs guides pour l\'action dans un champ donné (bioéthique, déontologie)', 'Les comportements observés par enquête', 'L\'histoire des religions'], r: 1, e: 'Métaéthique : fondement des normes. Éthique descriptive : description des faits, comportements et valeurs partagés.' },
    { t: 'qcm', q: 'Un problème éthique, c\'est :', c: ['Une faute professionnelle', 'Une situation complexe avec un dilemme, un conflit de valeurs', 'Un retard dans les soins', 'Un désaccord sur le planning'], r: 1, e: 'Il se travaille par une réflexion pluridisciplinaire, un consensus d\'équipe, puis action, évaluation et réajustement.' },
    { t: 'vf', q: 'Face à un problème éthique, le soignant doit décider seul.', r: false, e: 'Le cours insiste sur la réflexion en équipe, pour un engagement responsable collectif.' },
    { t: 'qcm', q: 'Dans le tableau du cours, à quel niveau se situe la déontologie ?', c: ['L\'individu', 'La communauté', 'La profession', 'La famille'], r: 2, e: 'Éthique : individu. Morale : communauté. Déontologie : profession.' },
    { t: 'vf', q: 'Selon le cours, la dignité des personnes dépendantes demande une attention particulière.', r: true, e: '« Toujours penser à préserver la dignité, surtout pour les personnes dépendantes. » La relation de soin est avant tout une relation de confiance.' }
  ]
});

IFSI.services.push({
  id: 'c-a2-juridique', domaine: 'A', code: 'UE A.2', ue: 'Législation, déontologie, éthique', cours: true,
  nom: 'Cadre juridique, rôle propre, rôle prescrit, responsabilité', lieu: 'Bureau de la cadre', icone: '⚖️', couleur: '#6d597a',
  sources: ['CM Cadre juridique de l\'exercice professionnel', 'CM Exercice professionnel', 'Notions élémentaires de droit'],
  fiche: [
    'Hiérarchie des sources du droit : Constitution (4 octobre 1958, norme suprême), lois (votées par le Parlement), décrets, arrêtés, circulaires.',
    'Code de la santé publique : articles en L (votés par le Parlement, grands principes) et en R (pris par décret, application). L.4311-1 définit les missions de l\'infirmier ; R.4311-1 à 15 précisent actes et compétences.',
    'Réforme de 2025 : diagnostic infirmier, consultation infirmière, prescription infirmière de certains produits et examens, coordination du parcours, recherche.',
    'Rôle propre (R.4311-3 et R.4311-5) : l\'infirmier décide, met en œuvre, évalue et réévalue les soins liés à l\'entretien et à la continuité de la vie.',
    'Rôle prescrit (R.4311-7) : prescription médicale écrite, qualitative, quantitative, datée et signée (sauf urgence), ou protocole.',
    'Avant d\'exécuter : vérifier l\'identité, analyser la prescription, vérifier les doses, chercher les contre-indications. L\'infirmier reste responsable de ce qu\'il réalise.',
    'Refus de soin : respecter le refus, informer des conséquences, tracer dans le dossier, prévenir le prescripteur.',
    'Protocole de coopération : rédigé par une équipe, validé par la HAS, autorisé par arrêté ; médecins délégants, infirmiers délégués.',
    'Responsabilité : il faut une faute, un dommage et un lien de cause à effet.',
    '4 régimes : civile (réparer), administrative (hôpital public), pénale (punir : contravention, délit, crime), professionnelle ou disciplinaire (blâme, mise à pied, licenciement).',
    'Sanction ordinale : plainte au conseil départemental de l\'Ordre, conciliation d\'abord, puis chambre disciplinaire.'
  ],
  questions: [
    { t: 'qcm', q: 'Quelle est la norme juridique suprême en France ?', c: ['La loi', 'La Constitution', 'Le décret', 'Le Code de la santé publique'], r: 1, e: 'La Constitution du 4 octobre 1958. Toutes les autres normes doivent lui être conformes.' },
    { t: 'qcm', q: 'Dans quel ordre se classent les sources du droit, de la plus haute à la plus basse ?', c: ['Lois, Constitution, arrêtés, décrets', 'Constitution, lois, décrets, arrêtés, circulaires', 'Décrets, lois, Constitution, circulaires', 'Circulaires, arrêtés, décrets, lois'], r: 1, e: 'La loi fixe les grands principes ; les décrets en précisent l\'application ; les arrêtés apportent des précisions techniques.' },
    { t: 'qcm', q: 'Qui vote les lois ?', c: ['Le Président de la République', 'Le Parlement', 'Le ministre de la Santé', 'La HAS'], r: 1, e: 'Le Parlement : Assemblée nationale et Sénat.' },
    { t: 'qcm', q: 'Dans le Code de la santé publique, les articles commençant par R :', c: ['Sont votés par le Parlement', 'Sont pris par décret et expliquent comment appliquer la loi', 'Sont des recommandations facultatives', 'Concernent uniquement les médecins'], r: 1, e: 'Les articles en L sont votés par le Parlement et posent les grands principes.' },
    { t: 'qcm', q: 'Quel article du Code de la santé publique définit les missions de l\'infirmier ?', c: ['L.4311-1', 'R.4311-7', 'Article 1382', 'R.4312-14'], r: 0, e: 'Depuis la réforme de 2025, il redéfinit l\'exercice infirmier : rôle propre ou prescription, déontologie, coordination.' },
    { t: 'multi', q: 'Que reconnaît la réforme de juin 2025 ?', c: ['Le diagnostic infirmier', 'La consultation infirmière', 'La prescription infirmière de certains produits et examens', 'Le diagnostic médical par l\'infirmier'], r: [0, 1, 2], e: 'Elle reconnaît aussi la coordination du parcours de santé et la recherche infirmière fondée sur les données probantes.' },
    { t: 'qcm', q: 'Un infirmier peut-il réaliser tous les soins prescrits par un médecin ?', c: ['Oui, toujours', 'Non : il exerce dans un champ de compétences défini et reste responsable de ses actes', 'Oui, si le médecin insiste', 'Seulement la nuit'], r: 1, e: 'Même avec une prescription médicale, l\'infirmier demeure responsable des actes qu\'il réalise.' },
    { t: 'multi', q: 'Sauf urgence, une prescription médicale doit être :', c: ['Écrite', 'Qualitative et quantitative', 'Datée et signée', 'Orale et confirmée par un collègue'], r: [0, 1, 2], e: 'Article R.4311-7 : écrite, qualitative, quantitative, datée et signée, ou protocole écrit établi par un médecin.' },
    { t: 'multi', q: 'Avant d\'exécuter une prescription, l\'infirmier doit :', c: ['Vérifier l\'identité du patient', 'Analyser la prescription et la cohérence des doses', 'Rechercher les contre-indications', 'L\'appliquer sans se poser de question'], r: [0, 1, 2], e: 'Le rôle prescrit suppose une analyse critique de la prescription : l\'infirmier reste responsable de la bonne exécution.' },
    { t: 'qcm', q: 'Mme X refuse une injection pourtant prescrite. Que fait l\'infirmier ?', c: ['Il réalise l\'injection quand même', 'Il respecte le refus, informe des conséquences, trace dans le dossier et prévient le prescripteur', 'Il ne dit rien à personne', 'Il demande à la famille de signer à sa place'], r: 1, e: 'La situation mobilise le droit des patients, les obligations professionnelles, le raisonnement clinique et la responsabilité.' },
    { t: 'qcm', q: 'Le rôle propre correspond aux soins :', c: ['Réalisés uniquement sur prescription', 'Que l\'infirmier décide, met en œuvre, évalue et réévalue dans son champ de compétences', 'Réservés à l\'aide-soignant', 'Réalisés seulement en urgence'], r: 1, e: 'Ce sont les soins liés aux fonctions d\'entretien et de continuité de la vie, en lien avec l\'autonomie (R.4311-3 et R.4311-5).' },
    { t: 'qcm', q: 'Un protocole de coopération est :', c: ['Un accord oral entre collègues', 'Rédigé par une équipe, validé par la HAS et autorisé par arrêté', 'Décidé par le patient', 'Valable sans médecin'], r: 1, e: 'Il concerne des actes précis, avec des médecins délégants et des infirmiers délégués.' },
    { t: 'multi', q: 'Quels éléments faut-il pour engager une responsabilité ?', c: ['Une faute', 'Un dommage', 'Un lien de cause à effet', 'Un témoin obligatoirement'], r: [0, 1, 2], e: 'Faute (ou fait générateur), dommage, lien de causalité : c\'est le raisonnement commun aux régimes de responsabilité.' },
    { t: 'multi', q: 'À quels régimes de responsabilité l\'infirmier peut-il être soumis ?', c: ['Civile', 'Administrative', 'Pénale', 'Professionnelle (disciplinaire)', 'Aucune s\'il agit sur prescription'], r: [0, 1, 2, 3], e: 'Quel que soit son mode d\'exercice et son statut, l\'infirmier répond de ses actes.' },
    { t: 'qcm', q: 'Quel est l\'objectif de la responsabilité pénale ?', c: ['Réparer le dommage par une indemnité', 'Punir une infraction à la loi', 'Sanctionner un retard', 'Réorganiser le service'], r: 1, e: 'Les peines sont des amendes ou de l\'emprisonnement, selon la gravité : contravention, délit, crime.' },
    { t: 'qcm', q: 'La responsabilité civile vise à :', c: ['Emprisonner l\'auteur', 'Réparer le dommage causé à autrui', 'Retirer le diplôme', 'Informer l\'Ordre'], r: 1, e: '« Tout fait quelconque de l\'homme, qui cause à autrui un dommage, oblige celui par la faute duquel il est arrivé à le réparer. »' },
    { t: 'qcm', q: 'Quelles sanctions prévoit la responsabilité professionnelle (disciplinaire) vis-à-vis de l\'employeur ?', c: ['Amende et prison', 'Blâme, mise à pied, licenciement', 'Dommages et intérêts', 'Aucune'], r: 1, e: 'Elle sanctionne « tout manquement aux obligations professionnelles », sans avoir à démontrer un dommage.' },
    { t: 'qcm', q: 'Quelle est la première étape d\'une plainte devant l\'Ordre infirmier ?', c: ['Le jugement immédiat', 'Une conciliation avec deux élus du conseil départemental', 'La radiation', 'Une amende'], r: 1, e: 'Sans conciliation possible, la plainte part à la chambre disciplinaire, qui peut prononcer avertissement, blâme ou suspension.' }
  ]
});

IFSI.services.push({
  id: 'c-a2-collab', domaine: 'A', code: 'UE A.2', ue: 'Législation, déontologie, éthique', cours: true,
  nom: 'Collaboration infirmier / aide-soignant', lieu: 'Office de soins', icone: '🤝', couleur: '#2a9d8f',
  sources: ['CM Collaboration IDE / AS', 'CM Exercice professionnel', 'TD 3 Collaboration IDE-AS'],
  fiche: [
    'Collaborer = s\'associer pour un objectif commun, chacun selon ses compétences et dans les limites de la réglementation. C\'est une obligation.',
    'Article R.4311-4 : dans son rôle propre, l\'infirmier peut, sous sa responsabilité, assurer les soins avec la collaboration d\'aides-soignants qu\'il encadre.',
    'Article R.4312-14 : l\'infirmier est responsable des actes qu\'il assure avec la collaboration des aides-soignants. On parle de responsabilité partagée (cumulée).',
    'Collaborer ne veut pas dire se décharger : l\'infirmier doit s\'enquérir de la bonne réalisation du soin.',
    'L\'infirmier évalue les besoins, planifie, délègue les activités autorisées, supervise, réévalue. L\'aide-soignant réalise les soins d\'hygiène et de confort, participe à la surveillance, transmet.',
    '3 missions de l\'aide-soignant : accompagner dans la vie quotidienne et sociale ; collaborer au projet de soins personnalisé ; contribuer à la prévention des risques et au raisonnement clinique.',
    'Soins de la vie quotidienne : 2 critères cumulatifs (réalisables par la personne ou un aidant ; état de santé stabilisé). Réalisés sous le contrôle de l\'infirmier.',
    'Soins aigus : 3 critères cumulatifs (réservés à un professionnel de santé ; unité sanitaire avec équipe pluridisciplinaire ; phase aiguë). Réalisés en collaboration avec l\'infirmier.',
    'Formation aide-soignante : 11 mois, 22 semaines de cours, 22 semaines de stage, 10 modules, 4 stages (5, 5, 5 et 7 semaines).',
    'Repères : 1949 grade d\'aide-soignant, 1956 CAFAS, 1996 DPAS, 2007 DEAS, 2021 nouveau programme.'
  ],
  questions: [
    { t: 'qcm', q: 'Comment le cours définit-il la collaboration ?', c: ['Faire à la place de l\'autre', 'S\'associer pour un objectif commun, chacun selon ses compétences et dans les limites de la réglementation', 'Donner des ordres', 'Travailler chacun de son côté'], r: 1, e: 'La collaboration est une obligation, fondée sur les textes des deux professions.' },
    { t: 'vf', q: 'Quand l\'infirmier confie un soin à l\'aide-soignant, il n\'en est plus responsable.', r: false, e: 'Collaborer ne veut pas dire se décharger d\'une tâche ni d\'une responsabilité : l\'infirmier doit s\'assurer de la bonne réalisation du soin.' },
    { t: 'qcm', q: 'Dans quel cadre l\'infirmier peut-il assurer des soins avec la collaboration des aides-soignants ?', c: ['Dans le cadre de son rôle propre', 'Dans le cadre du rôle prescrit uniquement', 'Uniquement en urgence', 'Dans n\'importe quel cadre'], r: 0, e: 'Article R.4311-4 : pour les soins relevant de son rôle propre, sous sa responsabilité, avec des aides-soignants qu\'il encadre.' },
    { t: 'qcm', q: 'Comment appelle-t-on la responsabilité entre l\'infirmier et l\'aide-soignant qui collaborent ?', c: ['Responsabilité exclusive de l\'aide-soignant', 'Responsabilité partagée (cumulée)', 'Absence de responsabilité', 'Responsabilité du médecin seul'], r: 1, e: 'Les actes accomplis sont sous la responsabilité cumulée de l\'aide-soignant et de l\'infirmier, qui supervise toujours.' },
    { t: 'multi', q: 'Dans la collaboration, que fait l\'infirmier ?', c: ['Il évalue les besoins', 'Il planifie les soins', 'Il supervise et réévalue', 'Il ne s\'occupe plus du patient'], r: [0, 1, 2], e: 'Il délègue aussi les activités autorisées. L\'aide-soignant réalise les soins d\'hygiène et de confort, surveille et transmet.' },
    { t: 'multi', q: 'Quelles sont les 3 missions de l\'aide-soignant ?', c: ['Accompagner la personne dans sa vie quotidienne et sociale', 'Collaborer au projet de soins personnalisé', 'Contribuer à la prévention des risques et au raisonnement clinique interprofessionnel', 'Prescrire des pansements'], r: [0, 1, 2], e: 'Trois missions qui reflètent la spécificité du métier, explorées dans les trois stages de 5 semaines.' },
    { t: 'multi', q: 'Quels critères font d\'un soin un « soin de la vie quotidienne » ?', c: ['Il est réalisable par la personne elle-même ou un aidant', 'Il est lié à un état de santé stabilisé', 'Il est réalisé en phase aiguë', 'Il est réservé à un professionnel de santé'], r: [0, 1], e: 'Deux critères cumulatifs. L\'aide-soignant réalise ces soins sous le contrôle de l\'infirmier.' },
    { t: 'qcm', q: 'Combien de critères cumulatifs définissent un « soin aigu » ?', c: ['1', '2', '3', '5'], r: 2, e: 'Soin réservé à un professionnel de santé, dispensé en unité sanitaire par une équipe pluridisciplinaire, pendant la phase aiguë.' },
    { t: 'qcm', q: 'Combien de temps dure la formation d\'aide-soignant ?', c: ['6 mois', '11 mois', '2 ans', '3 ans'], r: 1, e: '11 mois : 22 semaines de cours et 22 semaines de stage, en 10 modules.' },
    { t: 'qcm', q: 'Comment s\'appelle aujourd\'hui le diplôme d\'aide-soignant ?', c: ['CAFAS', 'DPAS', 'DEAS', 'BEP sanitaire'], r: 2, e: 'CAFAS en 1956, DPAS en 1996, puis DEAS (diplôme d\'État d\'aide-soignant) en 2007.' },
    { t: 'qcm', q: 'Parmi ces actes, lequel peut être confié à un aide-soignant sous la responsabilité de l\'infirmier, selon le cours ?', c: ['L\'aide à la toilette', 'La pose d\'une perfusion', 'L\'injection d\'un produit sanguin', 'La prescription d\'un vaccin'], r: 0, e: 'Aide à la toilette, alimentation, habillage ; et pour l\'aide-soignant : recueil de données, glycémie capillaire…' },
    { t: 'qcm', q: 'Un aide-soignant constate une erreur pendant un soin. Que doit-il se passer ?', c: ['Rien si le patient va bien', 'Elle est signalée selon les procédures', 'Elle est corrigée en silence', 'Elle est notée dans un carnet personnel'], r: 1, e: 'Toute erreur ou événement indésirable se signale : c\'est une obligation, pour l\'aide-soignant comme pour l\'infirmier.' }
  ]
});

IFSI.services.push({
  id: 'c-a2-etudiant', domaine: 'A', code: 'UE A.2', ue: 'Législation, déontologie, éthique', cours: true,
  nom: 'Étudiant infirmier : droits, devoirs, bizutage', lieu: 'Hall de l\'IFSI', icone: '🎓', couleur: '#e56b6f',
  sources: ['CM Droits et devoirs des étudiants infirmiers', 'Diaporama « Bizutage, je dis stop »'],
  fiche: [
    'Décret du 23 mars 1992 : « élèves » devient « étudiants », « école d\'infirmières » devient « institut de formation en soins infirmiers ». Autonomie et implication.',
    '7 principes de la Croix-Rouge : humanité, impartialité, neutralité, indépendance, volontariat, unité, universalité.',
    'Textes de référence : Code de déontologie, Code de la santé publique, règlement intérieur, conventions de stage.',
    'Droits individuels : information, expression, moyens mis à disposition, accompagnement pédagogique individualisé, représentation par un pair, indemnités de stage et kilométriques.',
    'Droits collectifs : élection des délégués, droit associatif, utilisation des locaux.',
    'Devoirs : comportement respectueux, tenue conforme à l\'hygiène et à la sécurité, respect du règlement de l\'établissement d\'accueil en stage.',
    'Bizutage : article 225-16-1 du Code pénal. Amener autrui, contre son gré ou non, à subir ou commettre des actes humiliants ou dégradants, ou à consommer de l\'alcool de manière excessive : 6 mois de prison et 7 500 € d\'amende.',
    'Il n\'existe pas de « gentil bizutage » : tous sont interdits par la loi. La loi du 27 janvier 2017 protège aussi ceux qui ont refusé ou témoigné.'
  ],
  questions: [
    { t: 'qcm', q: 'Que change le décret du 23 mars 1992 ?', c: ['Il crée le diplôme d\'État', 'Il remplace « élèves » par « étudiants » et « école d\'infirmières » par « institut de formation en soins infirmiers »', 'Il supprime les stages', 'Il crée l\'Ordre infirmier'], r: 1, e: 'Ce changement donne à l\'étudiant autonomie (s\'organiser dans son travail) et implication (être acteur de sa formation).' },
    { t: 'multi', q: 'Lesquels sont des principes de la Croix-Rouge ?', c: ['Humanité', 'Impartialité', 'Neutralité', 'Universalité', 'Rentabilité'], r: [0, 1, 2, 3], e: 'Les sept principes : humanité, impartialité, neutralité, indépendance, volontariat, unité, universalité.' },
    { t: 'multi', q: 'Lesquels sont des droits individuels de l\'étudiant ?', c: ['Le droit à l\'information', 'Le droit d\'expression', 'L\'accompagnement pédagogique individualisé', 'Les indemnités de stage', 'Le droit de choisir ses notes'], r: [0, 1, 2, 3], e: 'S\'y ajoutent l\'utilisation des moyens mis à disposition et la représentation par un pair dans les instances.' },
    { t: 'qcm', q: 'L\'élection des délégués relève :', c: ['Des droits collectifs', 'Des devoirs en stage', 'Du code pénal', 'Du règlement de l\'hôpital'], r: 0, e: 'Avec le droit associatif et l\'utilisation des locaux.' },
    { t: 'qcm', q: 'En stage, quel règlement l\'étudiant doit-il respecter ?', c: ['Aucun, il n\'est pas salarié', 'Le règlement intérieur de l\'établissement ou du service d\'accueil', 'Seulement celui de l\'IFSI', 'Celui qu\'il choisit'], r: 1, e: 'Lors des stages, les apprenants se conforment au règlement intérieur des établissements d\'accueil.' },
    { t: 'vf', q: 'Un bizutage « gentil », auquel la personne a dit oui, est autorisé.', r: false, e: 'Tous les bizutages sont interdits. La loi dit « contre son gré ou non » : sous la pression du groupe, la victime n\'a pas vraiment le choix.' },
    { t: 'qcm', q: 'Quelle peine prévoit le Code pénal pour le bizutage ?', c: ['Un simple avertissement', '6 mois d\'emprisonnement et 7 500 € d\'amende', '1 an de travaux d\'intérêt général', 'Aucune peine'], r: 1, e: 'Article 225-16-1 du Code pénal, modifié par la loi du 27 janvier 2017.' },
    { t: 'multi', q: 'Que vise la définition légale du bizutage ?', c: ['Amener quelqu\'un à subir des actes humiliants ou dégradants', 'L\'amener à en commettre', 'L\'amener à consommer de l\'alcool de manière excessive', 'Organiser un repas d\'accueil'], r: [0, 1, 2], e: 'Lors de manifestations ou de réunions liées aux milieux scolaire, sportif et socio-éducatif.' },
    { t: 'vf', q: 'La loi protège aussi l\'étudiant qui a refusé de subir un bizutage ou qui en a témoigné.', r: true, e: 'Loi du 27 janvier 2017 : toute distinction faite pour cette raison constitue une discrimination.' }
  ]
});
