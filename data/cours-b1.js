/* UE B.1 — thèmes écrits à partir des cours de l'IFSI (semestre 1, promo 2026-2029). */
window.IFSI = window.IFSI || { services: [] };

IFSI.services.push({
  id: 'c-b1-cellule', domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales', cours: true,
  nom: 'Biologie fondamentale : de l\'atome à la cellule', lieu: 'Laboratoire', icone: '🔬', couleur: '#2a9d8f',
  sources: ['Révisions 1 Biologie fondamentale'],
  fiche: [
    'Isotopes : même nombre de protons, nombre de neutrons différent. Cation = ion positif (Mg2+), anion = ion négatif (Cl-).',
    'Liaisons : ionique (forte, transfert d\'un électron), covalente, hydrogène (faible, donne ses propriétés à l\'eau et à l\'ADN). Molécule polaire : H2O ; apolaire : O2.',
    'Matière vivante : éléments inorganiques (eau, sels minéraux, ions) et organiques (glucides, lipides, protides, vitamines).',
    'La cellule est la plus petite unité fonctionnelle du vivant : elle se nourrit, se reproduit, interagit.',
    'Procaryote : pas de noyau (bactérie). Eucaryote : noyau structuré (cellules animales, végétales, champignons).',
    'Noyau : contient l\'ADN (2 brins en double hélice), contrôle la réplication et la transcription. Un gène détermine la structure d\'une protéine.',
    'ARN : 1 seul brin. ARN messager = copie d\'un brin d\'ADN qui part dans le cytoplasme ; ARN de transfert = traduit les codons en acides aminés.',
    'Mitochondrie : double membrane, son propre ADN, respiration cellulaire et production d\'ATP, siège de l\'apoptose.',
    'Lysosome : digestion. Ribosome : synthèse des protéines. Réticulum granuleux : couvert de ribosomes ; lisse : sans. Golgi : modifie, concentre et emballe les protéines.',
    'Membrane plasmique : mosaïque fluide (bicouche de phospholipides, cholestérol, protéines), semi-perméable.',
    'Diffusion simple : du plus concentré vers le moins concentré. Osmose : diffusion de l\'eau. Isotonique = même concentration, hypertonique = plus concentrée, hypotonique = moins concentrée.'
  ],
  questions: [
    { t: 'qcm', q: 'Que sont des isotopes ?', c: ['Des atomes au même nombre de protons mais au nombre de neutrons différent', 'Des ions de charge opposée', 'Des molécules identiques', 'Des cellules sans noyau'], r: 0, e: 'Ils peuvent être stables ou radioactifs, ce qui sert en biologie et en imagerie.' },
    { t: 'qcm', q: 'Un cation est un ion :', c: ['Négatif', 'Positif', 'Neutre', 'Radioactif'], r: 1, e: 'Cation : charge positive (Mg2+, Ca2+). Anion : charge négative (Cl-).' },
    { t: 'qcm', q: 'Quelle liaison, de faible force, donne ses propriétés à l\'eau et relie les deux brins de l\'ADN ?', c: ['La liaison ionique', 'La liaison covalente', 'La liaison hydrogène', 'La liaison métallique'], r: 2, e: 'Les liaisons hydrogène sont faibles mais nombreuses : elles expliquent la fusion, l\'évaporation…' },
    { t: 'multi', q: 'Lesquels sont des éléments organiques ?', c: ['Les glucides', 'Les lipides', 'Les protides', 'Les vitamines', 'Les sels minéraux'], r: [0, 1, 2, 3], e: 'Les sels minéraux, les ions et l\'eau sont des éléments inorganiques.' },
    { t: 'qcm', q: 'Qu\'est-ce qui distingue une cellule procaryote d\'une cellule eucaryote ?', c: ['Elle est plus grande', 'Elle n\'a pas de noyau', 'Elle n\'a pas de membrane', 'Elle n\'a pas d\'information génétique'], r: 1, e: 'Procaryote : pas de noyau ni d\'organites (bactérie). Eucaryote : noyau structuré.' },
    { t: 'qcm', q: 'Combien de brins compte la molécule d\'ADN ?', c: ['1', '2, en double hélice', '3', '4'], r: 1, e: 'Deux chaînes de nucléotides en double hélice. L\'ARN n\'en a qu\'une.' },
    { t: 'qcm', q: 'Quel est le rôle de l\'ARN messager ?', c: ['Digérer les macromolécules', 'Copier un brin d\'ADN et porter l\'information dans le cytoplasme', 'Produire l\'ATP', 'Former la membrane'], r: 1, e: 'C\'est une copie transitoire d\'un brin d\'ADN, traduite ensuite en protéine.' },
    { t: 'qcm', q: 'Quel ARN traduit les codons en acides aminés ?', c: ['L\'ARN messager', 'L\'ARN de transfert', 'L\'ARN ribosomique', 'L\'ADN'], r: 1, e: 'L\'ARN de transfert assure la « traduction » lors de la synthèse des protéines.' },
    { t: 'multi', q: 'Que peut-on dire de la mitochondrie ?', c: ['Elle a une double membrane', 'Elle possède son propre ADN', 'Elle produit l\'ATP', 'Elle est le siège de l\'apoptose', 'Elle contient le nucléole'], r: [0, 1, 2, 3], e: 'Siège de la respiration cellulaire et de la mort cellulaire programmée. Le nucléole est dans le noyau.' },
    { t: 'qcm', q: 'Quel organite assure la digestion des macromolécules grâce à ses enzymes ?', c: ['Le lysosome', 'Le ribosome', 'L\'appareil de Golgi', 'Le noyau'], r: 0, e: 'Le lysosome. Le ribosome fabrique les protéines.' },
    { t: 'qcm', q: 'Qu\'est-ce qui distingue le réticulum endoplasmique granuleux du réticulum lisse ?', c: ['Il est plus petit', 'Il est couvert de ribosomes', 'Il est hors de la cellule', 'Il contient l\'ADN'], r: 1, e: 'Granuleux : couvert de ribosomes. Lisse : sans ribosomes.' },
    { t: 'qcm', q: 'À quoi sert l\'appareil de Golgi ?', c: ['À produire l\'énergie', 'À modifier, concentrer et emballer les protéines', 'À stocker l\'ADN', 'À digérer les bactéries'], r: 1, e: 'Proche du noyau, il prépare les protéines pour leur destination finale.' },
    { t: 'qcm', q: 'Comment décrit-on la structure de la membrane plasmique ?', c: ['Un mur rigide de protéines', 'Une mosaïque fluide : bicouche de phospholipides, cholestérol, protéines', 'Une simple couche de sucres', 'Une paroi de cellulose'], r: 1, e: 'Elle est semi-perméable : un filtre sélectif qui régit les échanges.' },
    { t: 'qcm', q: 'Dans la diffusion simple, les substances vont :', c: ['Du moins concentré vers le plus concentré', 'Du plus concentré vers le moins concentré', 'Toujours vers le noyau', 'Uniquement grâce à l\'ATP'], r: 1, e: 'Elles suivent le gradient de concentration : c\'est un transport passif.' },
    { t: 'qcm', q: 'Une solution hypertonique est :', c: ['Moins concentrée en soluté', 'De concentration égale', 'Plus concentrée en soluté', 'Sans soluté'], r: 2, e: 'Isotonique : concentration égale. Hypotonique : moins concentrée.' }
  ]
});

IFSI.services.push({
  id: 'c-b1-medicament', domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales', cours: true,
  nom: 'Préparation et administration des médicaments', lieu: 'Pharmacie', icone: '💊', couleur: '#9d4edd',
  sources: ['CM Préparation et administration des médicaments', 'Remobilisation sur le médicament'],
  fiche: [
    'Prescription : nominative, qualitative, quantitative, datée, signée, par un professionnel habilité (ou protocole écrit).',
    'Rôle propre autour du médicament : évaluer l\'état clinique avant et après, repérer les risques, surveiller efficacité et tolérance, informer et éduquer, alerter et tracer.',
    'Prescription infirmière (loi du 27 juin 2025) : antalgiques de palier I, renouvellement d\'un contraceptif oral, vaccins sous conditions, adaptation de posologies antalgiques.',
    'Avant d\'administrer : identité, médicament et dosage, dose et unité, voie, horaire et durée, conditions particulières, cohérence avec le patient (poids, allergies, antécédents).',
    'Vérifier le médicament : DCI, dosage, péremption, intégrité. Retranscrire une prescription est interdit.',
    'Règle des 5 B : bon patient, bon médicament, bonne dose, bonne voie, bon moment. 6e B : bonne traçabilité.',
    'Bon patient : lui demander de se présenter, utiliser deux identifiants, vérifier à chaque administration.',
    'Lire l\'étiquette 3 fois. Ne jamais interpréter une prescription ; en cas de doute, vérifier auprès du prescripteur ou du pharmacien.',
    'Prescription orale : réservée à l\'urgence, répétée mot à mot au médecin (nom, dose, voie).',
    'Tracer immédiatement : date, heure, médicament, dose, voie, nom de la personne qui administre.',
    'Refus : accueillir sans jugement, chercher les causes, expliquer, respecter, évaluer les risques, informer le prescripteur, tracer.',
    'Erreur : interrompre et sécuriser le patient, évaluer son état, prévenir le médecin, surveiller, tracer objectivement, déclarer.'
  ],
  questions: [
    { t: 'multi', q: 'Quelles sont les caractéristiques d\'une prescription valable ?', c: ['Nominative', 'Qualitative et quantitative', 'Datée et signée', 'Rédigée par l\'infirmier lui-même à partir de l\'ancienne'], r: [0, 1, 2], e: 'Elle émane d\'un professionnel habilité ou d\'un protocole écrit. Retranscrire une prescription est interdit.' },
    { t: 'multi', q: 'Quels sont les 5 B ?', c: ['Bon patient', 'Bon médicament', 'Bonne dose', 'Bonne voie', 'Bon moment', 'Bon prix'], r: [0, 1, 2, 3, 4], e: 'La règle est complétée par un 6e B : la bonne traçabilité.' },
    { t: 'qcm', q: 'Quel est le 6e B ajouté à la règle des 5 B ?', c: ['Bon budget', 'Bonne traçabilité', 'Bon service', 'Bonne humeur'], r: 1, e: 'On trace immédiatement : date, heure, médicament, dose, voie, nom de la personne qui administre.' },
    { t: 'qcm', q: 'Comment vérifier que tu as le « bon patient » ?', c: ['Lire le nom sur la porte', 'Lui demander de se présenter et utiliser deux identifiants', 'Demander « Vous êtes bien M. Durand ? »', 'Se fier au numéro de chambre'], r: 1, e: 'Si son état le permet, le patient décline lui-même son identité, à chaque administration.' },
    { t: 'qcm', q: 'Combien de fois lit-on attentivement l\'étiquette d\'un médicament ?', c: ['Une fois', 'Deux fois', 'Trois fois', 'Seulement en cas de doute'], r: 2, e: 'Trois vérifications successives, de la prise dans le stock jusqu\'à l\'administration.' },
    { t: 'vf', q: 'L\'infirmier peut recopier la prescription sur une feuille pour préparer plus vite.', r: false, e: 'La retranscription des prescriptions est interdite : c\'est une source majeure d\'erreurs.' },
    { t: 'qcm', q: 'Quand une prescription orale est-elle acceptable ?', c: ['Quand le médecin est pressé', 'Uniquement en situation d\'urgence', 'La nuit', 'Jamais'], r: 1, e: 'On la répète mot à mot au prescripteur, qui précise le nom, la dose et la voie.' },
    { t: 'qcm', q: 'La prescription donne le nom du médicament mais pas le dosage. Le patient dit prendre 10 mg d\'habitude. Que fais-tu ?', c: ['Tu donnes le comprimé habituel', 'Tu demandes une clarification au prescripteur avant d\'administrer', 'Tu choisis le dosage disponible dans le service', 'Tu donnes la moitié par prudence'], r: 1, e: 'On ne devine jamais un dosage et on ne complète pas soi-même une prescription.' },
    { t: 'multi', q: 'Que vérifies-tu sur le médicament lui-même ?', c: ['Sa DCI', 'Son dosage', 'Sa date de péremption', 'L\'intégrité du conditionnement', 'La couleur de la boîte uniquement'], r: [0, 1, 2, 3], e: 'Attention aux produits d\'apparence similaire.' },
    { t: 'multi', q: 'Un patient refuse son anticoagulant par peur de saigner. Que fais-tu ?', c: ['Tu accueilles son refus sans jugement et tu en cherches les causes', 'Tu expliques le traitement et ses bénéfices', 'Tu informes le prescripteur et tu traces', 'Tu le caches dans son yaourt'], r: [0, 1, 2], e: 'On respecte le refus d\'un patient capable d\'exprimer sa volonté, après avoir évalué les risques.' },
    { t: 'qcm', q: 'Tu réalises que tu viens de te tromper de médicament. Quelle est la première chose à faire ?', c: ['Attendre de voir', 'Interrompre le traitement et sécuriser le patient', 'Remplir la déclaration', 'Prévenir la famille'], r: 1, e: 'Puis : évaluer l\'état clinique, prévenir le médecin, surveiller, tracer objectivement et déclarer.' },
    { t: 'multi', q: 'Que peut prescrire un infirmier, selon le cours ?', c: ['Des antalgiques de palier I', 'Le renouvellement d\'un contraceptif oral', 'Des vaccins, sous conditions', 'Tous les antibiotiques'], r: [0, 1, 2], e: 'Dans le cadre fixé par la loi du 27 juin 2025 et ses textes d\'application.' },
    { t: 'multi', q: 'Pendant l\'administration, que fait l\'infirmier ?', c: ['Il explique le soin et recueille le consentement', 'Il évite les interruptions pendant les étapes critiques', 'Il s\'assure que le médicament a bien été pris', 'Il laisse la préparation sans étiquette au chevet'], r: [0, 1, 2], e: 'On ne laisse jamais une préparation non identifiée, et on surveille les réactions immédiates.' },
    { t: 'vf', q: 'Avec une prescription médicale, l\'infirmier n\'est plus responsable de l\'acte.', r: false, e: 'Il est pleinement responsable de ses actes dans la mise en œuvre d\'une prescription, calcul de dose compris.' }
  ]
});

IFSI.services.push({
  id: 'c-b1-calculs', domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales', cours: true, calculs: true,
  nom: 'Calculs de doses : conversions, concentration, oxygène', lieu: 'Salle de soins', icone: '🧮', couleur: '#0077b6',
  sources: ['Introduction aux calculs de dose', 'Concentration, dilution, O2', 'TD calculs de dose n°1'],
  fiche: [
    'Masse : unité de référence le kilogramme. 1 g = 1 000 mg ; 1 cg = 10 mg. 1 cuillère à café de sel = 5 g.',
    'Capacité : 1 L = 100 cL = 1 000 mL. Volume : 1 mL = 1 cm3 ; 1 L = 1 dm3.',
    'Toujours unifier l\'unité avant de calculer. Bilan = entrées − sorties.',
    'Concentration = masse de soluté dans un volume total de solution. Dilution = ajouter du solvant pour diminuer la concentration.',
    '1 % = 1 g pour 100 mL = 10 g par litre. 1 ‰ = 1 g pour 1 000 mL. Sérum physiologique : 0,9 % = 9 ‰.',
    'Exemples : G5 % 1 000 mL = 50 g ; ampoule NaCl 20 mL à 10 % = 2 g ; ampoule KCl 10 mL à 15 % = 1,5 g ; bicarbonate 500 mL à 14 ‰ = 7 g.',
    'Débit en mL/h = volume total (soluté + ampoules ajoutées) ÷ nombre d\'heures.',
    'Oxygène : bouteilles blanches, prescrit en litres par minute. Loi de Boyle-Mariotte : volume disponible = pression (bars) × volume de la bouteille (L).',
    'Dans ce service, chaque garde ajoute des calculs tirés au hasard : prends une feuille et un stylo !'
  ],
  questions: [
    { t: 'num', q: 'Convertis 650 g en milligrammes.', r: 650000, u: 'mg', e: '1 g = 1 000 mg, donc 650 × 1 000 = 650 000 mg.' },
    { t: 'num', q: 'Convertis 60 cg en milligrammes.', r: 600, u: 'mg', e: '1 cg = 10 mg, donc 60 cg = 600 mg.' },
    { t: 'num', q: 'Un patient reçoit 2 perfusions contenant chacune 2 g de sel, plus un sachet de 60 cg. Combien de mg de sel en 24 h ?', r: 4600, u: 'mg', e: '2 × 2 000 mg = 4 000 mg, plus 600 mg : 4 600 mg, soit 4,6 g (recommandation OMS : moins de 5 g).' },
    { t: 'num', q: 'Entrées : 1 500 mL de perfusion et 2 verres de 30 cL. Sorties : 1,5 L de diurèse et 400 mL de pertes. Quel est le bilan en mL ?', r: 200, u: 'mL', e: 'Entrées : 1 500 + 600 = 2 100 mL. Sorties : 1 500 + 400 = 1 900 mL. Bilan : + 200 mL.' },
    { t: 'num', q: 'À combien de mL correspond 1 cm3 ?', r: 1, u: 'mL', e: '1 mL = 1 cm3, et 1 L = 1 dm3.' },
    { t: 'qcm', q: 'Que signifie « dosé à 1 % » ?', c: ['1 g pour 1 000 mL', '1 g pour 100 mL', '1 mg pour 1 mL', '10 g pour 100 mL'], r: 1, e: '1 % = 1 g pour 100 mL, soit 10 g par litre.' },
    { t: 'num', q: 'Combien de grammes de glucose contient un flacon de 1 000 mL de glucosé à 5 % ?', r: 50, u: 'g', e: '5 g pour 100 mL, donc 50 g pour 1 000 mL.' },
    { t: 'num', q: 'Combien de grammes de NaCl contient une ampoule de 20 mL dosée à 10 % ?', r: 2, u: 'g', e: '10 g pour 100 mL, donc 2 g pour 20 mL.' },
    { t: 'num', q: 'Combien de grammes de KCl contient une ampoule de 10 mL dosée à 15 % ?', r: 1.5, u: 'g', e: '15 g pour 100 mL, donc 1,5 g pour 10 mL.' },
    { t: 'num', q: 'Combien de grammes de NaCl contient un flacon de 500 mL dosé à 9 ‰ ?', r: 4.5, u: 'g', e: '9 ‰ = 9 g pour 1 000 mL, donc 4,5 g pour 500 mL.' },
    { t: 'num', q: 'Tu ajoutes 40 mL d\'ampoules dans une poche de 1 000 mL, à passer en 24 h. Quel débit en mL/h, arrondi par excès ?', r: 44, u: 'mL/h', tol: 0.3, e: '1 040 ÷ 24 = 43,3 mL/h, soit 44 mL/h par excès. On compte toujours le volume des ampoules ajoutées.' },
    { t: 'qcm', q: 'Que dit la loi de Boyle-Mariotte ?', c: ['La pression d\'un gaz est inversement proportionnelle au volume du contenant', 'L\'oxygène est plus lourd que l\'air', 'Un gaz ne se comprime pas', 'La pression ne dépend pas du volume'], r: 0, e: 'Si le volume diminue, la pression augmente : une petite bouteille sous pression contient beaucoup de gaz.' },
    { t: 'num', q: 'Une bouteille d\'oxygène de 6 L affiche 180 bars. Combien de litres d\'oxygène contient-elle ?', r: 1080, u: 'L', e: 'Pression × volume : 180 × 6 = 1 080 litres d\'oxygène.' },
    { t: 'qcm', q: 'En quelle unité l\'oxygène est-il prescrit ?', c: ['En mL par heure', 'En litres par minute', 'En bars', 'En gouttes par minute'], r: 1, e: 'En litres par minute. Les bouteilles d\'oxygène sont toujours peintes en blanc.' },
    { t: 'qcm', q: 'Qu\'est-ce qu\'une dilution ?', c: ['Ajouter du soluté pour concentrer', 'Ajouter du solvant pour diminuer la concentration', 'Chauffer la solution', 'Changer de voie d\'administration'], r: 1, e: 'Elle permet d\'obtenir une solution à la concentration voulue.' }
  ]
});

IFSI.services.push({
  id: 'c-b1-cardio', domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales', cours: true,
  nom: 'Cardiologie : cœur, syndrome coronarien, thrombose et embolie', lieu: 'Cardiologie', icone: '🫀', couleur: '#e63946',
  sources: ['Le SCA', 'CM Thrombose veineuse et embolie pulmonaire : rôle infirmier', 'Cours cardiovasculaire'],
  fiche: [
    'Cœur : 4 cavités (2 oreillettes, 2 ventricules), 3 tuniques : endocarde (interne), myocarde (muscle, autonome), péricarde (enveloppe externe).',
    'L\'aorte naît du ventricule gauche. Les coronaires, artères nourricières du cœur, naissent de l\'aorte.',
    'Conduction : nœud sinusal (sommet de l\'oreillette droite) → nœud auriculo-ventriculaire → faisceau de His → ventricules.',
    'ECG : patient allongé, au repos strict, jambes décroisées, mains à plat, en silence ; électrodes bien placées.',
    'Paroi d\'une artère : intima, média, adventice. L\'athérosclérose est la 1re cause de maladie coronarienne.',
    'Facteurs non modifiables : âge (homme ≥ 45 ans, femme ≥ 55 ans), antécédents familiaux. Modifiables : tabac, LDL élevé, hypertension, diabète, sédentarité.',
    'Stades classés selon douleur, segment ST de l\'ECG et troponine : angor stable (à l\'effort), angor instable (au repos aussi, troponine normale), SCA sans sus-décalage (troponine élevée), SCA avec sus-décalage.',
    'Thrombose veineuse : repos strict au lit, premier lever sur prescription et avec l\'infirmier. Bandes de compression : pied bleu ou violet = trop serré.',
    'Embolie pulmonaire (migration du caillot) : dyspnée brutale, douleur en coup de poignard, angoisse de mort, syncope. Urgence vitale.',
    'Surveillance biologique : HBPM → NFS et plaquettes ; AVK → INR ; héparine → TCA 6 h après chaque changement de dose + plaquettes ; anticoagulants oraux directs → rien de particulier.',
    'Antidotes : héparine → sulfate de protamine ; AVK → vitamine K.',
    'Signes d\'hémorragie : tachycardie, hypotension, pâleur des muqueuses, soif. Saignements à repérer : urines, gencives, nez, crachats, vomissements, selles noires.'
  ],
  questions: [
    { t: 'multi', q: 'Quelles sont les 3 tuniques du cœur ?', c: ['L\'endocarde', 'Le myocarde', 'Le péricarde', 'L\'intima'], r: [0, 1, 2], e: 'L\'intima est la tunique interne des artères, avec la média et l\'adventice.' },
    { t: 'qcm', q: 'Quelle particularité a le myocarde ?', c: ['Il est commandé par la volonté', 'C\'est le seul muscle qui fonctionne de façon autonome, sans la volonté', 'Il ne se contracte pas', 'Il est plus épais dans les oreillettes'], r: 1, e: 'Il est mince au niveau des oreillettes et plus épais au niveau des ventricules.' },
    { t: 'qcm', q: 'D\'où naissent les artères coronaires ?', c: ['Du ventricule droit', 'De l\'aorte', 'De l\'artère pulmonaire', 'Des veines caves'], r: 1, e: 'Ce sont les artères nourricières du cœur : une coronaire droite et une gauche.' },
    { t: 'qcm', q: 'Où naît l\'influx électrique du cœur ?', c: ['Dans le faisceau de His', 'Dans le nœud sinusal, au sommet de l\'oreillette droite', 'Dans le ventricule gauche', 'Dans l\'aorte'], r: 1, e: 'Il gagne ensuite le nœud auriculo-ventriculaire, puis les ventricules par le faisceau de His.' },
    { t: 'multi', q: 'Quelles conditions pour un bon ECG ?', c: ['Patient allongé, au repos strict', 'Jambes décroisées, mains à plat', 'Silence pendant l\'enregistrement', 'Patient qui discute pour se détendre'], r: [0, 1, 2], e: 'Sans oublier des électrodes bien positionnées et un appareil bien réglé.' },
    { t: 'qcm', q: 'Quelle est la première cause de maladie coronarienne ?', c: ['L\'infection', 'L\'athérosclérose', 'Le stress', 'L\'anémie'], r: 1, e: 'Dépôts de lipides, de tissu fibreux et de calcaire dans l\'intima des artères de gros et moyen calibre.' },
    { t: 'multi', q: 'Quels facteurs de risque coronarien sont modifiables ?', c: ['Le tabagisme', 'L\'hypertension artérielle', 'La sédentarité', 'Le diabète', 'L\'âge'], r: [0, 1, 2, 3], e: 'Non modifiables : l\'âge (homme de 45 ans ou plus, femme de 55 ans ou plus) et les antécédents familiaux précoces.' },
    { t: 'multi', q: 'Sur quels critères classe-t-on les stades de la maladie coronarienne ?', c: ['La douleur', 'Le segment ST à l\'ECG', 'La troponine', 'La température'], r: [0, 1, 2], e: 'La troponine est le marqueur de la souffrance du muscle cardiaque.' },
    { t: 'qcm', q: 'Comment se présente un angor stable ?', c: ['Douleur au repos, troponine élevée', 'Douleur à l\'effort, qui cède à l\'arrêt, sans élévation de la troponine', 'Aucune douleur', 'Douleur permanente avec sus-décalage'], r: 1, e: 'ECG normal en dehors de la crise. L\'angor instable, lui, survient aussi au repos et peut évoluer vers l\'infarctus.' },
    { t: 'qcm', q: 'Qu\'est-ce qui distingue le SCA sans sus-décalage de l\'angor instable ?', c: ['La douleur est plus faible', 'La troponine est élevée', 'L\'ECG est toujours normal', 'Il n\'y a pas de douleur au repos'], r: 1, e: 'Douleur au repos comme à l\'effort, sous-décalage du segment ST ou onde T négative, et troponine élevée.' },
    { t: 'qcm', q: 'Un patient a une thrombose veineuse profonde. Comment se fait son premier lever ?', c: ['Seul, dès qu\'il le souhaite', 'Sur prescription médicale et obligatoirement avec un infirmier', 'Avec sa famille', 'Jamais avant un mois'], r: 1, e: 'Un lever non autorisé peut faire migrer le caillot : c\'est l\'embolie pulmonaire.' },
    { t: 'multi', q: 'Quels signes font évoquer une embolie pulmonaire ?', c: ['Une dyspnée brutale', 'Une douleur thoracique en coup de poignard', 'Une angoisse de mort', 'Une douleur au genou'], r: [0, 1, 2], e: 'Avec parfois une syncope, voire un arrêt cardiorespiratoire : c\'est une urgence vitale.' },
    { t: 'qcm', q: 'Quelle surveillance biologique pour un patient sous AVK ?', c: ['Le TCA', 'L\'INR', 'La glycémie', 'Aucune'], r: 1, e: 'AVK : INR. Héparine : TCA et plaquettes. HBPM : NFS et plaquettes.' },
    { t: 'qcm', q: 'Sous héparine à la seringue électrique, quand contrôle-t-on le TCA ?', c: ['Une fois par semaine', '6 heures après chaque changement de dose, et au moins une fois par jour', 'Uniquement à la sortie', 'Jamais'], r: 1, e: 'Avec les plaquettes 2 à 3 fois par semaine.' },
    { t: 'qcm', q: 'Quel est l\'antidote de l\'héparine ?', c: ['La vitamine K', 'Le sulfate de protamine', 'La naloxone', 'Le glucose'], r: 1, e: 'Héparine : sulfate de protamine. AVK : vitamine K.' },
    { t: 'multi', q: 'Quels signes cliniques évoquent une hémorragie ?', c: ['La tachycardie', 'L\'hypotension', 'La pâleur des muqueuses', 'La sensation de soif', 'L\'hypertension'], r: [0, 1, 2, 3], e: 'On recherche aussi le saignement : urines, gencives, nez, crachats, vomissements, selles noires.' },
    { t: 'qcm', q: 'Tu as posé des bandes de compression. Le pied devient bleu-violet. Qu\'est-ce que cela signifie ?', c: ['Les bandes sont trop serrées', 'Le traitement fonctionne', 'Le patient a froid', 'Rien de particulier'], r: 0, e: 'On vérifie le bon positionnement et on surveille le pied.' },
    { t: 'multi', q: 'Chez la personne âgée alitée pour une thrombose, à quoi faut-il faire attention ?', c: ['Au risque de constipation', 'Au risque de rétention aiguë d\'urine', 'Au risque d\'encombrement bronchique', 'Au risque de coup de soleil'], r: [0, 1, 2], e: 'Sans oublier la prévention d\'escarre et les autres risques du décubitus.' }
  ]
});

IFSI.services.push({
  id: 'c-b1-pneumo', domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales', cours: true,
  nom: 'Respiration, asthme, BPCO et méningites', lieu: 'Pneumologie', icone: '🫁', couleur: '#00b4d8',
  sources: ['Asthme / BPCO (Dr Stef)', 'Méningites, ascite et épanchement pleural (Dr Stef)'],
  fiche: [
    'Les fosses nasales réchauffent l\'air inspiré.',
    'Les poumons apportent l\'oxygène, éliminent le dioxyde de carbone et équilibrent rapidement le pH par le contrôle du CO2.',
    'Gaz du sang normaux : pH 7,40 ; PaO2 95 mmHg ; SaO2 95 % ; PaCO2 35 mmHg.',
    'Crise d\'asthme : le sifflement est surtout expiratoire. L\'asthme peut tuer en cas de crise grave.',
    'Asthme = obstruction réversible. BPCO = obstruction irréversible, d\'évolution lente, liée surtout au tabac.',
    'Méningite : la forme bactérienne est souvent plus grave que la forme virale. Bactéries dominantes : méningocoque, pneumocoque, Listeria.',
    'Encéphalite = inflammation ou infection du tissu cérébral lui-même.',
    'Liquide cérébro-spinal : entoure le cerveau, l\'allège, est stérile à l\'état normal.',
    'Signes de méningite : fièvre, maux de tête, raideur de la nuque, vomissements, gêne à la lumière.',
    'Ponction lombaire : pour recueillir du liquide cérébro-spinal, chez un patient sans signe neurologique focalisé, avec une glycémie capillaire au même moment.',
    'Purpura fulminans : urgence médicale.'
  ],
  questions: [
    { t: 'qcm', q: 'Quel est le rôle des fosses nasales dans la respiration ?', c: ['Éliminer les virus', 'Réchauffer l\'air inspiré', 'Produire l\'oxygène', 'Permettre une respiration plus ample que par la bouche'], r: 1, e: 'Elles réchauffent (et humidifient) l\'air avant qu\'il n\'atteigne les poumons.' },
    { t: 'multi', q: 'Que permettent les poumons ?', c: ['Apporter l\'oxygène et éliminer le dioxyde de carbone', 'Équilibrer rapidement le pH par le contrôle du CO2', 'Éliminer le bicarbonate par la respiration', 'Contrôler l\'azote pour régler le pH'], r: [0, 1], e: 'Le pH se règle rapidement par le CO2 expiré, pas par l\'azote ni le bicarbonate.' },
    { t: 'qcm', q: 'Quelle est la valeur normale du pH dans les gaz du sang ?', c: ['7,00', '7,40', '7,80', '6,50'], r: 1, e: 'pH 7,40 ; PaO2 95 mmHg ; SaO2 95 % ; PaCO2 35 mmHg.' },
    { t: 'qcm', q: 'Quelle est la valeur normale de la PaCO2 donnée dans le cours ?', c: ['15 mmHg', '35 mmHg', '60 mmHg', '95 mmHg'], r: 1, e: '35 mmHg. 95 mmHg est la valeur de la PaO2.' },
    { t: 'qcm', q: 'Pendant une crise d\'asthme, le sifflement est surtout :', c: ['Inspiratoire', 'Expiratoire', 'Absent', 'Permanent même hors crise'], r: 1, e: 'Les bronches rétrécies gênent surtout la sortie de l\'air.' },
    { t: 'qcm', q: 'Quelle est la grande différence entre l\'asthme et la BPCO ?', c: ['L\'asthme est réversible, la BPCO irréversible', 'La BPCO est réversible, l\'asthme irréversible', 'L\'asthme ne touche que les fumeurs', 'Il n\'y en a pas'], r: 0, e: 'La BPCO est une obstruction persistante, d\'évolution lente, causée principalement par le tabac.' },
    { t: 'vf', q: 'Une crise d\'asthme grave peut être mortelle.', r: true, e: 'C\'est pourquoi une crise qui ne cède pas au traitement habituel est une urgence.' },
    { t: 'qcm', q: 'Quelle méningite est le plus souvent la plus grave ?', c: ['La méningite virale', 'La méningite bactérienne', 'Elles sont équivalentes', 'La méningite allergique'], r: 1, e: 'Les bactéries en cause sont dominées par le méningocoque, le pneumocoque et la Listeria.' },
    { t: 'multi', q: 'Que peut-on dire du liquide cérébro-spinal ?', c: ['Il entoure le cerveau au niveau des méninges', 'Il permet au cerveau d\'être « moins lourd »', 'Il est stérile à l\'état normal', 'Il ne transporte aucun nutriment'], r: [0, 1, 2], e: 'Il protège le cerveau et participe à ses échanges.' },
    { t: 'multi', q: 'Quels signes font évoquer une méningite chez l\'adulte ?', c: ['La fièvre', 'Les maux de tête', 'La raideur de la nuque', 'La gêne à la lumière', 'Une douleur au mollet'], r: [0, 1, 2, 3], e: 'Avec souvent des vomissements, voire une confusion.' },
    { t: 'multi', q: 'Que retenir de la ponction lombaire ?', c: ['Elle sert à recueillir du liquide cérébro-spinal', 'Elle se fait chez un patient sans trouble neurologique focalisé', 'On fait une glycémie capillaire au moment du geste', 'Elle se fait au niveau cervical'], r: [0, 1, 2], e: 'Elle se fait au niveau lombaire. La glycémie sert à interpréter le sucre du liquide.' },
    { t: 'vf', q: 'Le purpura fulminans peut attendre le lendemain.', r: false, e: 'C\'est une urgence médicale.' },
    { t: 'qcm', q: 'Une encéphalite est :', c: ['Une inflammation des méninges uniquement', 'Une inflammation ou infection du tissu cérébral', 'Une maladie du cœur', 'Une fracture du crâne'], r: 1, e: 'Elle touche le parenchyme cérébral lui-même.' }
  ]
});

IFSI.services.push({
  id: 'c-b1-vocabulaire', domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales', cours: true,
  nom: 'Vocabulaire médical', lieu: 'Bibliothèque du service', icone: '🔤', couleur: '#f4a261',
  sources: ['Vocabulaire médical et professionnel : glossaire et exercices'],
  fiche: [
    'Un mot médical = une racine, avec parfois un préfixe (avant) et un suffixe (après). Endo-card-ite : intérieur, cœur, inflammation.',
    'Racines : angio (vaisseau), arthr (articulation), cephal (tête), chol (bile), cyst (vessie), cyto (cellule), entéro (intestin), gastro (estomac), hépat (foie), néphr (rein), phléb (veine), pnée (respiration), splén (rate), myo (muscle), ostéo (os), rhin (nez).',
    'Préfixes : a- / an- (absence), brady- (lent), tachy- (rapide), dys- (difficulté), hyper- (excès), hypo- (diminution), oligo- (peu), poly- (beaucoup), pollaki- (souvent), hémi- (moitié), péri- (autour), eu- (normal).',
    'Couleurs : cyan- (bleu), érythro- (rouge), leuco- (blanc), mélano- (noir).',
    'Suffixes : -algie (douleur), -ite (inflammation), -ectomie (ablation), -tomie (incision), -stomie (abouchement à la peau), -émie (état du sang), -pénie (diminution), -mégalie (hypertrophie), -ose (maladie non inflammatoire), -lyse (destruction).',
    'Écoulements : -rragie (jaillissement de sang), -rrhée (écoulement). -scopie : observation. -stase : arrêt. -pathie : maladie. -logie : étude.'
  ],
  questions: [
    { t: 'qcm', q: 'Que signifie « dyspnée » ?', c: ['Absence de respiration', 'Difficulté à respirer', 'Respiration rapide', 'Respiration normale'], r: 1, e: 'Dys- : difficulté. -pnée : respiration. Eupnéique = respiration normale, polypnée = respiration rapide.' },
    { t: 'qcm', q: 'Que signifie « bradycardie » ?', c: ['Cœur rapide', 'Cœur lent', 'Douleur au cœur', 'Gros cœur'], r: 1, e: 'Brady- : lent. Tachy- : rapide.' },
    { t: 'qcm', q: 'Que signifie « anurie » ?', c: ['Urines abondantes', 'Absence d\'urine', 'Envies fréquentes', 'Sang dans les urines'], r: 1, e: 'A- / an- : absence. Oligurie : peu d\'urine. Pollakiurie : mictions fréquentes.' },
    { t: 'qcm', q: 'Que désigne le suffixe « -ite » ?', c: ['Une ablation', 'Une inflammation', 'Une douleur', 'Une tumeur'], r: 1, e: 'Otite, endocardite… « -ose » désigne au contraire une maladie non inflammatoire (arthrose).' },
    { t: 'qcm', q: 'Qu\'est-ce qu\'une colectomie ?', c: ['L\'observation du côlon', 'L\'ablation du côlon', 'L\'abouchement du côlon à la peau', 'L\'inflammation du côlon'], r: 1, e: '-ectomie : ablation. -stomie : abouchement à la peau (colostomie). -scopie : observation.' },
    { t: 'qcm', q: 'Qu\'est-ce qu\'une laparotomie ?', c: ['Une ouverture de la paroi abdominale', 'Une ablation de l\'estomac', 'Une inflammation du foie', 'Un examen du larynx'], r: 0, e: 'Lapar : paroi abdominale. -tomie : ouverture, incision.' },
    { t: 'qcm', q: 'Que signifie « hépatomégalie » ?', c: ['Inflammation du foie', 'Augmentation du volume du foie', 'Ablation du foie', 'Douleur du foie'], r: 1, e: 'Hépat : foie. -mégalie : hypertrophie. Splénomégalie : grosse rate.' },
    { t: 'qcm', q: 'Que signifie « leucopénie » ?', c: ['Excès de globules rouges', 'Diminution des globules blancs', 'Absence de plaquettes', 'Excès de globules blancs'], r: 1, e: 'Leuco- : blanc. -pénie : diminution.' },
    { t: 'qcm', q: 'Que signifie « cyanose » ?', c: ['Coloration bleue', 'Coloration rouge', 'Coloration jaune', 'Coloration noire'], r: 0, e: 'Cyan- : bleu. Érythro- : rouge. Leuco- : blanc. Mélano- : noir.' },
    { t: 'qcm', q: 'Que signifie « gingivorragie » ?', c: ['Inflammation des gencives', 'Saignement des gencives', 'Douleur des gencives', 'Gonflement des gencives'], r: 1, e: '-rragie : jaillissement ou écoulement de sang.' },
    { t: 'qcm', q: 'Que signifie « rhinorrhée » ?', c: ['Saignement du nez', 'Écoulement par le nez', 'Nez bouché', 'Fracture du nez'], r: 1, e: 'Rhin : nez. -rrhée : écoulement.' },
    { t: 'qcm', q: 'Que désigne la racine « néphr » ?', c: ['Le nerf', 'Le rein', 'Le nez', 'La mort'], r: 1, e: 'Néphr : rein. Neuro / névr : nerf. Nas : nez. Nécr : mort.' },
    { t: 'qcm', q: 'Que désigne la racine « phléb » ?', c: ['L\'artère', 'La veine', 'Le poumon', 'Le sang'], r: 1, e: 'Phlébite : inflammation d\'une veine. Artéri : artère. Hém(o) : sang.' },
    { t: 'qcm', q: 'Que signifie « hémiplégie » ?', c: ['Paralysie de la moitié du corps', 'Paralysie des quatre membres', 'Perte de sang', 'Douleur de la tête'], r: 0, e: 'Hémi- : moitié.' },
    { t: 'qcm', q: 'Que signifie « ischémie » ?', c: ['Excès de sang', 'Interruption de l\'apport de sang', 'Infection du sang', 'Coloration bleue'], r: 1, e: 'Isch- : interruption. -émie : état du sang.' },
    { t: 'qcm', q: 'Comment décomposer « endocardite » ?', c: ['Autour du cœur + douleur', 'Intérieur + cœur + inflammation', 'Cœur + ablation', 'Vaisseau + maladie'], r: 1, e: 'Endo (intérieur) – card (cœur) – ite (inflammation) : inflammation de la paroi interne du cœur.' }
  ]
});
