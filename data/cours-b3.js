/* UE B.3 — thèmes écrits à partir des cours de l'IFSI (semestre 1, promo 2026-2029). */
window.IFSI = window.IFSI || { services: [] };

IFSI.services.push({
  id: 'c-b3-infectieux', domaine: 'B', code: 'UE B.3', ue: 'Pratiques et interventions infirmières', cours: true,
  nom: 'Risque infectieux et agents infectieux', lieu: 'Unité d\'hygiène', icone: '🦠', couleur: '#43aa8b',
  sources: ['CM Prévention du risque infectieux et précautions standard'],
  fiche: [
    'Risque infectieux = rencontre d\'un agent infectieux + un mode de transmission + une personne susceptible.',
    'Chaîne de transmission, 6 maillons : agent infectieux, réservoir, porte de sortie, mode de transmission, porte d\'entrée, hôte réceptif. Il suffit d\'en casser un.',
    'Réservoirs : humain (peau, muqueuses, voies respiratoires, tube digestif, sang), animal, environnemental (eau, air, terre).',
    'La toux et l\'éternuement ne sont pas des portes de sortie mais des mécanismes d\'émission.',
    'Modes de transmission : contact (direct ou indirect), respiratoire, véhicule (eau, aliments, matériel), vecteur (moustique, tique), exposition au sang.',
    'Portes d\'entrée : muqueuses, plaies, voies urinaire, digestive, génitale, dispositifs invasifs (cathéter).',
    'Hôte réceptif : âge, dénutrition ou obésité, tabac, immunodépression, diabète, absence de vaccination, dispositifs invasifs.',
    'Le manuportage représente 80 % de la transmission (réservoir humain 80 %, environnement 20 %).',
    '5 types d\'agents : parasites, champignons, virus, bactéries, prions.',
    'Bactérie : une seule cellule sans noyau, se multiplie seule, parfois sous forme de spores. Virus : a besoin d\'une cellule pour se multiplier ; les antibiotiques sont inefficaces.',
    'Champignons : levures (une cellule) ou moisissures ; traitement par antifongiques. Prions : protéines anormales, très résistantes à la désinfection (Creutzfeldt-Jakob).',
    'Colonisation : l\'agent est présent et se multiplie sans signe clinique. Infection : il provoque une réaction de l\'hôte.'
  ],
  questions: [
    { t: 'multi', q: 'Le risque infectieux, c\'est la rencontre de :', c: ['Un agent infectieux', 'Un mode de transmission', 'Une personne susceptible', 'Un antibiotique'], r: [0, 1, 2], e: 'Sans l\'un de ces trois éléments, pas d\'infection.' },
    { t: 'qcm', q: 'Combien de maillons compte la chaîne de transmission ?', c: ['3', '4', '6', '10'], r: 2, e: 'Agent, réservoir, porte de sortie, mode de transmission, porte d\'entrée, hôte réceptif.' },
    { t: 'vf', q: 'La toux est une porte de sortie de l\'agent infectieux.', r: false, e: 'La porte de sortie est le site anatomique (l\'appareil respiratoire). La toux et l\'éternuement sont des mécanismes d\'émission.' },
    { t: 'multi', q: 'Quels sont des réservoirs possibles d\'agents infectieux ?', c: ['La peau et les muqueuses', 'Le tube digestif', 'Certains animaux', 'L\'eau, l\'air, la terre'], r: [0, 1, 2, 3], e: 'Réservoir humain, animal et environnemental.' },
    { t: 'qcm', q: 'Une infection transmise par un moustique ou une tique est une transmission :', c: ['Par contact', 'Par un véhicule', 'Par un vecteur', 'Respiratoire'], r: 2, e: 'Vecteur : moustiques, tiques. Véhicule : eau, aliments, matériel contaminé.' },
    { t: 'multi', q: 'Lesquelles sont des portes d\'entrée ?', c: ['Les muqueuses (yeux, nez, bouche)', 'Les plaies', 'Un cathéter intraveineux', 'Une peau saine et intacte'], r: [0, 1, 2], e: 'La peau saine est une barrière ; les dispositifs invasifs ouvrent une porte.' },
    { t: 'multi', q: 'Qu\'est-ce qui rend un hôte plus réceptif à l\'infection ?', c: ['La dénutrition', 'Le diabète', 'Un traitement immunosuppresseur', 'La présence de dispositifs invasifs', 'Une vaccination à jour'], r: [0, 1, 2, 3], e: 'L\'âge, le tabac et l\'absence d\'immunité ou de vaccination comptent aussi.' },
    { t: 'qcm', q: 'Quelle part de la transmission passe par les mains (manuportage) ?', c: ['20 %', '50 %', '80 %', '100 %'], r: 2, e: '80 % : agir sur les mains, c\'est agir sur la source la plus importante de transmission.' },
    { t: 'multi', q: 'Quels sont les types d\'agents infectieux ?', c: ['Les parasites', 'Les champignons', 'Les virus', 'Les bactéries', 'Les prions'], r: [0, 1, 2, 3, 4], e: 'Cinq types, avec cinq profils différents.' },
    { t: 'qcm', q: 'Qu\'est-ce qui caractérise un virus ?', c: ['Il se multiplie seul dans l\'environnement', 'Il a besoin d\'une cellule hôte pour se multiplier', 'Il est sensible aux antibiotiques', 'C\'est une cellule avec un noyau'], r: 1, e: 'Les antibiotiques sont inefficaces contre les virus ; la prévention repose notamment sur la vaccination.' },
    { t: 'qcm', q: 'Quel traitement utilise-t-on contre les champignons ?', c: ['Les antibiotiques', 'Les antifongiques', 'Les antiviraux', 'Les acaricides'], r: 1, e: 'Candida, Aspergillus, dermatophytes : antifongiques, et non antibiotiques.' },
    { t: 'qcm', q: 'Les prions sont :', c: ['Des bactéries à spores', 'Des protéines anormales, très résistantes à la désinfection', 'Des virus à ARN', 'Des acariens'], r: 1, e: 'Exemple : la maladie de Creutzfeldt-Jakob. Ils imposent des procédures spécifiques.' },
    { t: 'qcm', q: 'Une personne porte un staphylocoque doré dans le nez sans être malade. C\'est :', c: ['Une infection', 'Une colonisation', 'Une contamination du matériel', 'Une allergie'], r: 1, e: 'Colonisation : présence et multiplication sans signe clinique. Infection : réaction de l\'hôte, avec des signes.' },
    { t: 'qcm', q: 'Quel agent est responsable de la gale ?', c: ['Une bactérie', 'Un virus', 'Un acarien, le sarcopte', 'Un champignon'], r: 2, e: 'La femelle creuse des sillons dans l\'épiderme : prurit intense, souvent nocturne. Transmission par contact cutané direct et prolongé.' },
    { t: 'vf', q: 'Certaines bactéries produisent des spores, très résistantes dans l\'environnement.', r: true, e: 'C\'est le cas de Clostridioides difficile.' }
  ]
});

IFSI.services.push({
  id: 'c-b3-complementaires', domaine: 'B', code: 'UE B.3', ue: 'Pratiques et interventions infirmières', cours: true,
  nom: 'Précautions complémentaires, linge et déchets', lieu: 'Chambre en isolement', icone: '🧤', couleur: '#577590',
  sources: ['CM Précautions complémentaires', 'CM Circuits du linge et des déchets'],
  fiche: [
    'Précautions standard = le socle : pour tout soin, en tout lieu, pour tout patient, par tout professionnel.',
    'Précautions complémentaires : elles s\'ajoutent aux standard, selon le mode de transmission. Deux types : « contact » et « respiratoires ».',
    'Mises en place dès la suspicion, sur prescription médicale ; levées sur prescription. Signalisation, traçabilité, information du patient, des professionnels et des visiteurs.',
    'BHRe : chambre individuelle, friction hydroalcoolique, tablier à usage unique si contact direct, matériel dédié ; les gants ne sont pas systématiques.',
    'Gale : lavage eau + savon (action mécanique) puis friction ; gants et surblouse à manches longues ; linge lavé à plus de 60 °C après acaricide ou 72 h en sac fermé.',
    'Clostridioides difficile : lavage des mains puis friction (le produit hydroalcoolique n\'agit pas sur les spores), gants, surblouse, bionettoyage à l\'eau de Javel ou sporicide.',
    'Patient immunodéprimé à protéger : matériel désinfecté avant d\'entrer, pas de plantes ni de fleurs, on commence l\'entretien par sa chambre.',
    'Linge propre : local dédié, film conservé jusqu\'à l\'utilisation, on n\'entre dans la chambre que la quantité nécessaire.',
    'Linge sale : gestes mesurés, pas de contact avec la tenue, gants si linge souillé, hygiène des mains après. Tenue professionnelle changée tous les jours.',
    'Déchets : la filière dépend du risque réel, pas du fait que le déchet vienne d\'un soin. Une compresse utilisée n\'est plus automatiquement un DASRI.',
    'DASRI : risque infectieux, foyer infectieux, déchets fortement imprégnés de sang avec risque d\'écoulement, piquants et coupants, produits sanguins. Emballage jaune, usage unique, limite de remplissage.',
    'Coût : environ 430 € la tonne pour les DASRI contre 100 € pour les déchets ménagers.'
  ],
  questions: [
    { t: 'multi', q: 'Quand s\'appliquent les précautions standard ?', c: ['Pour tout soin', 'En tout lieu', 'Pour tout patient, quel que soit son statut infectieux', 'Seulement si le patient est contagieux'], r: [0, 1, 2], e: 'C\'est le socle de la prévention, pour tout professionnel de santé.' },
    { t: 'qcm', q: 'Quels sont les deux types de précautions complémentaires ?', c: ['« Contact » et « respiratoires »', '« Jour » et « nuit »', '« Légères » et « lourdes »', '« Enfant » et « adulte »'], r: 0, e: 'Elles dépendent du mode de transmission. Un même agent peut avoir les deux modes.' },
    { t: 'qcm', q: 'Quand met-on en place les précautions complémentaires ?', c: ['Après confirmation par le laboratoire uniquement', 'Dès la suspicion clinique, sur prescription médicale', 'Quand le patient le demande', 'À la sortie du patient'], r: 1, e: 'Elles sont maintenues tant que le risque persiste et levées sur prescription médicale.' },
    { t: 'vf', q: 'Les précautions complémentaires remplacent les précautions standard.', r: false, e: 'Elles s\'y ajoutent : précautions standard + précautions complémentaires.' },
    { t: 'qcm', q: 'Tu soignes un patient atteint de gale. Comment fais-tu ton hygiène des mains ?', c: ['Friction hydroalcoolique seule', 'Lavage à l\'eau et au savon, puis friction', 'Rinçage à l\'eau', 'Aucune, tu portais des gants'], r: 1, e: 'Le produit hydroalcoolique n\'agit pas sur le parasite : c\'est l\'action mécanique du lavage qui l\'élimine.' },
    { t: 'multi', q: 'Que portes-tu pour entrer dans la chambre d\'un patient atteint de gale ?', c: ['Des gants à usage unique', 'Une surblouse à manches longues', 'Un masque FFP2', 'Rien de particulier'], r: [0, 1], e: 'La gale se transmet par contact : on protège les mains et la tenue.' },
    { t: 'qcm', q: 'Comment traite-t-on le linge d\'un patient atteint de gale si on n\'a pas de produit acaricide ?', c: ['On le lave à 30 °C tout de suite', 'On l\'enferme 72 heures dans un sac fermé, puis lavage à plus de 60 °C', 'On le jette en DASRI', 'On le secoue par la fenêtre'], r: 1, e: 'Sinon : poudre acaricide dans un sac étanche, puis lavage à plus de 60 °C.' },
    { t: 'qcm', q: 'Pourquoi la friction hydroalcoolique seule ne suffit-elle pas pour Clostridioides difficile ?', c: ['Elle est inactive sur les spores', 'Elle abîme les mains', 'Elle coûte trop cher', 'Elle est interdite'], r: 0, e: 'On associe lavage (action mécanique) et friction. Le bionettoyage se fait à l\'eau de Javel ou avec un sporicide.' },
    { t: 'multi', q: 'Pour un patient porteur d\'une BHRe, que fait-on ?', c: ['Chambre individuelle de préférence', 'Friction hydroalcoolique après tout contact', 'Tablier à usage unique si contact direct', 'Gants systématiques dès l\'entrée'], r: [0, 1, 2], e: 'Les gants s\'utilisent selon les précautions standard, pas de manière systématique. Matériel dédié ou à usage unique.' },
    { t: 'multi', q: 'Pour protéger un patient immunodéprimé, que fait-on ?', c: ['On désinfecte le matériel qui entre dans la chambre', 'On interdit plantes vertes et fleurs coupées', 'On commence l\'entretien par sa chambre', 'On y range le dossier de soins'], r: [0, 1, 2], e: 'Le dossier de soins n\'entre pas dans la chambre, et rien ne reste (déchets, linge sale).' },
    { t: 'multi', q: 'Comment manipule-t-on le linge sale ?', c: ['Avec des gestes mesurés', 'Sans contact avec sa tenue', 'Avec des gants s\'il est souillé de liquides biologiques', 'En le posant au sol le temps du soin'], r: [0, 1, 2], e: 'Et hygiène des mains après manipulation. On vérifie aussi l\'absence d\'objets oubliés.' },
    { t: 'qcm', q: 'À quelle fréquence change-t-on sa tenue professionnelle ?', c: ['Une fois par semaine', 'Tous les jours, et chaque fois qu\'elle est souillée', 'Quand elle sent mauvais', 'Tous les trois jours'], r: 1, e: 'Les poignets et les poches sont les parties les plus contaminées des blouses.' },
    { t: 'vf', q: 'Toute compresse utilisée pendant un soin va en DASRI.', r: false, e: 'La filière dépend désormais du risque réel : on évalue, et une compresse sans risque infectieux rejoint une autre filière.' },
    { t: 'multi', q: 'Lesquels sont des DASRI ?', c: ['Les piquants et coupants', 'Les déchets fortement imprégnés de sang avec risque d\'écoulement', 'Les déchets d\'un foyer infectieux avéré ou suspecté', 'Les emballages et papiers'], r: [0, 1, 2], e: 'Emballages, papiers, cartons et textiles sans risque sont des déchets non dangereux.' },
    { t: 'qcm', q: 'Pourquoi bien trier coûte-t-il moins cher ?', c: ['Les DASRI coûtent environ 430 € la tonne contre 100 € pour les autres déchets', 'Les DASRI sont gratuits', 'Le tri est payé par le patient', 'Il n\'y a aucune différence'], r: 0, e: 'Le tri est aussi une obligation réglementaire, dès la production du déchet.' }
  ]
});

IFSI.services.push({
  id: 'c-b3-toilette', domaine: 'B', code: 'UE B.3', ue: 'Pratiques et interventions infirmières', cours: true,
  nom: 'Besoins fondamentaux, prendre soin et toilette', lieu: 'Chambres des patients', icone: '🛏️', couleur: '#f4a261',
  sources: ['CM Les besoins fondamentaux', 'CM Concepts du prendre soin', 'Fiche technique Toilette complète au lit et hygiène bucco-dentaire'],
  fiche: [
    'Besoin : « une nécessité plutôt qu\'un manque » (Henderson). Besoins primaires (vitaux), secondaires (s\'épanouir), existentiels.',
    'Maslow : besoins de base (physiologiques, sécurité) puis appartenance, estime, accomplissement. Henderson : 14 besoins fondamentaux. Orem : les autosoins.',
    'Prendre soin (Walter Hesbeen) : approche globale, attention portée à la personne dans sa singularité. « Faire des soins » ne suffit pas.',
    'Bien-être : un ressenti personnel, à plusieurs dimensions (physique, psychologique, sociale, spirituelle, environnementale).',
    'Dignité : valeur inaliénable de tout être humain (article L.1110-2 du Code de la santé publique). Atteintes rarement volontaires : tutoiement non consenti, porte ouverte, ton infantilisant, change systématique.',
    'Intimité : espace physique et psychique dont la personne seule décide de donner l\'accès. Frapper et attendre, fermer la porte, ne découvrir que la zone du soin.',
    'Avant la toilette : lire les transmissions, prévenir le patient, évaluer sa dépendance et son état cutané, demander ses habitudes.',
    'Pendant : consentement, pudeur, lit à hauteur, barrière remontée si on s\'éloigne, faire tester la température de l\'eau.',
    'Si le patient est souillé, on commence par la toilette du siège. Yeux : sans savon, de l\'extérieur vers l\'intérieur.',
    'Sécher en tapotant, en insistant dans les plis pour éviter la macération. Peu de savon : il se rince mal et donne des démangeaisons.'
  ],
  questions: [
    { t: 'qcm', q: 'Comment Virginia Henderson définit-elle un besoin ?', c: ['Un manque à combler', 'Une nécessité plutôt qu\'un manque', 'Un désir passager', 'Une prescription médicale'], r: 1, e: 'Ses 14 besoins fondamentaux sont une nécessité vitale pour se maintenir en vie et assurer son bien-être.' },
    { t: 'qcm', q: 'Les besoins primaires sont :', c: ['Les besoins indispensables à la survie', 'Les loisirs', 'Les questions existentielles', 'Les besoins matériels'], r: 0, e: 'Se nourrir, respirer, éliminer… Les besoins secondaires permettent de s\'épanouir, les besoins existentiels le développement personnel.' },
    { t: 'qcm', q: 'Selon Maslow, que se passe-t-il quand les besoins de base sont satisfaits ?', c: ['Plus aucun besoin n\'apparaît', 'D\'autres besoins émergent : appartenance, estime, accomplissement', 'La personne redevient dépendante', 'Les besoins physiologiques disparaissent'], r: 1, e: 'C\'est la hiérarchie des besoins.' },
    { t: 'qcm', q: 'Sur quoi repose la théorie de Dorothea Orem ?', c: ['Les autosoins', 'L\'adaptation', 'Le caring', 'Les soins transculturels'], r: 0, e: 'L\'individu a des capacités pour s\'engager dans des actions d\'autosoins.' },
    { t: 'qcm', q: 'À qui doit-on la théorie du « prendre soin » citée dans le cours ?', c: ['Walter Hesbeen', 'Florence Nightingale', 'Abraham Maslow', 'Marjory Gordon'], r: 0, e: 'Une approche globale : porter attention à la personne dans sa singularité, face à sa vulnérabilité.' },
    { t: 'qcm', q: 'Quelle différence entre « faire des soins » et « prendre soin » ?', c: ['Aucune', 'Faire des soins se limite au geste technique ; prendre soin ajoute une posture humaine', 'Prendre soin est réservé aux aides-soignants', 'Faire des soins est plus long'], r: 1, e: 'Un soin infirmier ne se réduit pas à un geste technique : il engage une rencontre singulière.' },
    { t: 'vf', q: 'Le bien-être se mesure de la même façon pour tous les patients.', r: false, e: 'C\'est un ressenti, une évaluation personnelle : il faut reconnaître l\'individualité de chacun, sans imposer sa vision.' },
    { t: 'multi', q: 'Lesquelles sont des atteintes à la dignité ?', c: ['Le tutoiement non consenti', 'La porte laissée ouverte pendant un soin', 'Un ton infantilisant', 'Le change complet systématique, par habitude', 'Frapper avant d\'entrer'], r: [0, 1, 2, 3], e: 'Elles sont rarement volontaires : elles viennent de l\'habitude et de la charge de travail.' },
    { t: 'multi', q: 'Comment préserver l\'intimité pendant un soin ?', c: ['Fermer la porte et tirer les rideaux', 'Ne découvrir que la zone nécessaire et recouvrir aussitôt', 'Frapper et attendre une réponse', 'Parler du dossier médical dans le couloir'], r: [0, 1, 2], e: 'L\'intimité concerne le corps, mais aussi les objets, les pensées et les informations personnelles.' },
    { t: 'multi', q: 'Que fais-tu avant de commencer une toilette au lit ?', c: ['Tu lis les transmissions', 'Tu préviens le patient et recueilles son consentement', 'Tu évalues sa dépendance et son état cutané', 'Tu demandes ses habitudes d\'hygiène', 'Tu commences sans rien dire pour gagner du temps'], r: [0, 1, 2, 3], e: 'La toilette est aussi un moment d\'écoute, d\'observation et d\'échange.' },
    { t: 'qcm', q: 'Tu baisses une barrière du lit pour la toilette, puis tu dois t\'éloigner. Que fais-tu ?', c: ['Tu la laisses baissée', 'Tu la remontes impérativement', 'Tu demandes au patient de ne pas bouger', 'Tu baisses l\'autre aussi'], r: 1, e: 'C\'est la sécurité du patient : prévenir le risque de chute.' },
    { t: 'qcm', q: 'Le patient est souillé. Par quoi commences-tu la toilette ?', c: ['Par le visage', 'Par la toilette du siège', 'Par les pieds', 'Par le dos'], r: 1, e: 'On propose aussi le bassin avant de commencer.' },
    { t: 'qcm', q: 'Comment nettoie-t-on les yeux ?', c: ['Au savon, de l\'intérieur vers l\'extérieur', 'Sans savon, de l\'extérieur vers l\'intérieur', 'Avec le gant du siège', 'On ne les nettoie pas'], r: 1, e: 'Avec des compresses non tissées, sans savon.' },
    { t: 'qcm', q: 'Pourquoi sèche-t-on soigneusement les plis (seins, aisselles) ?', c: ['Pour aller plus vite', 'Pour éviter la macération et l\'altération de la peau', 'Pour réchauffer le patient', 'Parce que c\'est la tradition'], r: 1, e: 'On sèche en tapotant, sans frotter.' },
    { t: 'vf', q: 'Il faut mettre beaucoup de savon pour bien laver.', r: false, e: 'Trop de savon se rince mal et peut provoquer des démangeaisons.' }
  ]
});

IFSI.services.push({
  id: 'c-b3-mobilite', domaine: 'B', code: 'UE B.3', ue: 'Pratiques et interventions infirmières', cours: true,
  nom: 'Ergonomie, prévention des chutes et vieillissement', lieu: 'Gériatrie', icone: '🧓', couleur: '#8d99ae',
  sources: ['CM Ergomotricité', 'CM Mobilité et prévention des chutes', 'CM Vieillissement'],
  fiche: [
    'Troubles musculo-squelettiques : maladies autour des articulations (poignets, coudes, épaules, rachis, genoux), par hypersollicitation sans récupération suffisante.',
    'Facteurs de risque : biomécaniques (posture, force, répétition, durée), environnementaux, organisationnels, psychosociaux.',
    'Ergonomie = adapter le travail à l\'homme. Ergomotricité = utiliser son potentiel physique de façon rationnelle. Entretien corporel = préserver son corps, avec régularité.',
    'Aucune technique de manutention manuelle ne remplace une aide technique appropriée.',
    'Chutes : 1 personne sur 3 après 65 ans et 1 sur 2 après 85 ans chutent chaque année.',
    'Risques liés au patient : âge, être une femme, chute dans les 6 derniers mois, incontinence, troubles de la vue et de l\'audition, médicaments (sédatifs, diurétiques…), chaussage, confusion.',
    'Risques liés à l\'environnement : sols, éclairage, encombrement, roulettes sans frein, sonnette hors de portée.',
    'En cas de chute : mettre en sécurité, chercher les conséquences (douleur, traumatisme crânien, conscience, temps passé au sol), puis les causes. S\'il peut se relever avec guidance, le laisser faire.',
    'Test « Get up and go » : se lever, marcher 3 mètres, demi-tour, se rasseoir. Moins de 10-12 s : normal. 14-20 s : risque augmenté. Plus de 20-30 s : risque élevé.',
    'Vieillissement : lent, progressif, universel, inéluctable, irréversible. Il diminue les réserves fonctionnelles et la capacité d\'adaptation au stress.',
    'Gériatrie = spécialité médicale. Gérontologie = science du vieillissement. Sujet âgé : 60 ans (prestations sociales), 65 ans (OMS), 75 ans (gériatrie, fragilité).',
    'Modèle de Bouchon : 1 vieillissement physiologique + 2 maladie chronique + 3 maladie aiguë. Vieillissement réussi (15 à 25 %), habituel (50 à 60 %, fragiles), avec pathologie (10 à 16 %).',
    'Conséquences : moins de sensation de soif, rein qui filtre moins (risque de surdosage), sarcopénie et ostéopénie (chutes, fractures), presbyacousie, transit ralenti.'
  ],
  questions: [
    { t: 'qcm', q: 'D\'où viennent les troubles musculo-squelettiques ?', c: ['D\'une infection', 'D\'une hypersollicitation sans récupération suffisante', 'D\'un manque de vitamines', 'Du vieillissement uniquement'], r: 1, e: 'Les symptômes apparaissent quand on dépasse ses capacités fonctionnelles sans récupérer.' },
    { t: 'qcm', q: 'L\'ergonomie, c\'est :', c: ['Adapter l\'homme au travail', 'Adapter le travail à l\'homme', 'Soulever plus lourd', 'Travailler plus vite'], r: 1, e: 'L\'ergomotricité, elle, est l\'utilisation rationnelle de son potentiel physique.' },
    { t: 'vf', q: 'Une bonne technique de manutention manuelle peut remplacer un lève-personne.', r: false, e: 'Aucune technique manuelle ne remplace l\'utilisation d\'aides techniques appropriées.' },
    { t: 'qcm', q: 'Quel est le maître-mot de l\'entretien corporel ?', c: ['L\'intensité', 'La régularité', 'La compétition', 'Le matériel'], r: 1, e: 'Des exercices faciles, sans matériel, à faire régulièrement.' },
    { t: 'qcm', q: 'Quelle proportion des plus de 65 ans chute chaque année ?', c: ['1 sur 20', '1 sur 10', '1 sur 3', 'Tous'], r: 2, e: 'Un tiers des plus de 65 ans et la moitié des plus de 85 ans, le plus souvent dans des situations anodines.' },
    { t: 'multi', q: 'Quels facteurs liés au patient augmentent le risque de chute ?', c: ['Une chute dans les 6 derniers mois', 'L\'incontinence', 'Les troubles de la vue ou de l\'audition', 'Les sédatifs et les diurétiques', 'Des chaussures fermées et antidérapantes'], r: [0, 1, 2, 3], e: 'L\'incontinence multiplie les allers-retours ; le bon chaussage, lui, protège.' },
    { t: 'qcm', q: 'Un patient a chuté. Que fais-tu avant toute chose ?', c: ['Tu le relèves tout de suite', 'Tu le mets en sécurité', 'Tu remplis la déclaration', 'Tu appelles sa famille'], r: 1, e: 'Puis on recherche les conséquences (douleur, conscience, temps passé au sol) et les causes.' },
    { t: 'qcm', q: 'Le patient qui a chuté peut se relever avec ton aide verbale. Que fais-tu ?', c: ['Tu le portes quand même', 'Tu le laisses faire en le guidant', 'Tu l\'en empêches', 'Tu attends le médecin sans rien faire'], r: 1, e: 'S\'il ne peut pas se relever, on le couvre, on cherche pourquoi et on attend de l\'aide.' },
    { t: 'qcm', q: 'En quoi consiste le test « Get up and go » ?', c: ['Monter un escalier', 'Se lever d\'une chaise, marcher 3 mètres, faire demi-tour et se rasseoir, chronométré', 'Tenir sur un pied', 'Marcher 6 minutes'], r: 1, e: 'Il évalue la mobilité, l\'équilibre dynamique et le risque de chute.' },
    { t: 'qcm', q: 'Au test « Get up and go », un patient met 25 secondes. Qu\'en conclus-tu ?', c: ['Mobilité normale', 'Risque de chute élevé', 'Test non valable', 'Aucun risque'], r: 1, e: 'Moins de 10-12 s : normal. 14-20 s : risque augmenté. Plus de 20-30 s : mobilité réduite, risque élevé.' },
    { t: 'multi', q: 'Comment le cours décrit-il le vieillissement ?', c: ['Lent et progressif', 'Universel', 'Inéluctable et irréversible', 'Identique chez tout le monde'], r: [0, 1, 2], e: 'Il est hétérogène : variable d\'un individu à l\'autre et d\'un organe à l\'autre.' },
    { t: 'qcm', q: 'Quelle différence entre gériatrie et gérontologie ?', c: ['Aucune', 'La gériatrie est la spécialité médicale ; la gérontologie étudie le vieillissement dans tous ses champs', 'La gérontologie est une chirurgie', 'La gériatrie concerne les enfants'], r: 1, e: 'Gérontologie : biomédical, socio-économique, culturel, démographique.' },
    { t: 'qcm', q: 'Dans le modèle « 1 + 2 + 3 » de Bouchon, que représente le 3 ?', c: ['Le vieillissement physiologique', 'La maladie chronique', 'La maladie aiguë', 'L\'entourage'], r: 2, e: '1 : vieillissement physiologique. 2 : maladie chronique. 3 : maladie aiguë, qui fait décompenser.' },
    { t: 'qcm', q: 'Quelle part des sujets âgés connaît un vieillissement « habituel », qui les rend fragiles ?', c: ['10 à 16 %', '15 à 25 %', '50 à 60 %', '90 %'], r: 2, e: 'Vieillissement réussi : 15 à 25 %. Avec pathologie ou handicap : 10 à 16 %.' },
    { t: 'multi', q: 'Quelles conséquences du vieillissement doit-on surveiller ?', c: ['La diminution de la sensation de soif', 'Le rein qui élimine moins bien les médicaments', 'La perte de muscle et d\'os', 'L\'augmentation de la sensation de soif'], r: [0, 1, 2], e: 'D\'où les risques de déshydratation, de surdosage, de chute et de fracture.' }
  ]
});
