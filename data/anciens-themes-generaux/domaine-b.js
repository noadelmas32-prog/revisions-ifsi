/* DOMAINE B — référentiel infirmier 2026 (arrêté du 20 février 2026). Un bloc par thème. */
window.IFSI = window.IFSI || { services: [] };

IFSI.services.push({
  id: 'ue-2-1', domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales',
  nom: 'Biologie cellulaire', lieu: 'Laboratoire', icone: '🔬', couleur: '#2a9d8f',
  fiche: [
    'La cellule : membrane plasmique (double couche de phospholipides), cytoplasme, noyau qui contient l\'ADN.',
    'Mitochondrie = production d\'ATP (énergie). Ribosomes = fabrication des protéines.',
    'ADN → ARN messager (transcription, dans le noyau) → protéine (traduction, sur les ribosomes).',
    '46 chromosomes (23 paires) dans une cellule du corps ; 23 dans un gamète.',
    'Mitose : 2 cellules identiques. Méiose : 4 gamètes à 23 chromosomes.',
    'Osmose : l\'eau va du milieu le moins concentré vers le plus concentré.',
    'pH du sang artériel : 7,35 à 7,45.'
  ],
  questions: [
    { t: 'qcm', q: 'Quel organite produit l\'essentiel de l\'énergie (ATP) de la cellule ?', c: ['La mitochondrie', 'Le ribosome', 'L\'appareil de Golgi', 'Le lysosome'], r: 0, e: 'La mitochondrie est la « centrale énergétique » : elle fabrique l\'ATP grâce à la respiration cellulaire.' },
    { t: 'qcm', q: 'Combien de chromosomes contient une cellule humaine du corps (cellule somatique) ?', c: ['23', '44', '46', '48'], r: 2, e: '46 chromosomes, soit 23 paires : 22 paires d\'autosomes et 1 paire de chromosomes sexuels.' },
    { t: 'vf', q: 'La transcription de l\'ADN en ARN messager se déroule dans le cytoplasme.', r: false, e: 'La transcription a lieu dans le noyau. C\'est la traduction qui se fait dans le cytoplasme, sur les ribosomes.' },
    { t: 'qcm', q: 'Où se déroule la traduction de l\'ARN messager en protéine ?', c: ['Dans le noyau', 'Sur les ribosomes', 'Dans la mitochondrie', 'Dans la membrane plasmique'], r: 1, e: 'Les ribosomes lisent l\'ARN messager et assemblent les acides aminés pour former la protéine.' },
    { t: 'qcm', q: 'La mitose aboutit à :', c: ['2 cellules filles identiques à 46 chromosomes', '4 cellules à 23 chromosomes', '2 cellules à 23 chromosomes', '4 cellules identiques à 46 chromosomes'], r: 0, e: 'La mitose donne 2 cellules identiques à la cellule mère. C\'est la méiose qui donne 4 gamètes à 23 chromosomes.' },
    { t: 'multi', q: 'Quelles bases trouve-t-on dans l\'ADN ?', c: ['Adénine', 'Thymine', 'Uracile', 'Guanine', 'Cytosine'], r: [0, 1, 3, 4], e: 'ADN : adénine, thymine, guanine, cytosine. L\'uracile remplace la thymine dans l\'ARN.' },
    { t: 'qcm', q: 'Lors de l\'osmose, l\'eau se déplace :', c: ['Du milieu le plus concentré vers le moins concentré', 'Du milieu le moins concentré vers le plus concentré', 'Toujours vers l\'intérieur de la cellule', 'Uniquement grâce à l\'ATP'], r: 1, e: 'L\'eau traverse la membrane vers le milieu le plus concentré, pour équilibrer les concentrations. C\'est un transport passif.' },
    { t: 'qcm', q: 'Quel est le pH normal du sang artériel ?', c: ['6,80 à 7,00', '7,35 à 7,45', '7,60 à 7,80', '8,00 à 8,20'], r: 1, e: 'Entre 7,35 et 7,45. En dessous on parle d\'acidose, au-dessus d\'alcalose.' },
    { t: 'vf', q: 'Les gamètes (ovule, spermatozoïde) contiennent 23 chromosomes.', r: true, e: 'Ce sont des cellules haploïdes : 23 chromosomes chacune, pour reformer 46 à la fécondation.' },
    { t: 'qcm', q: 'Quel est le principal constituant de la membrane plasmique ?', c: ['Les phospholipides', 'Le glycogène', 'L\'ADN', 'La kératine'], r: 0, e: 'La membrane est une double couche de phospholipides dans laquelle sont insérées des protéines et du cholestérol.' },
    { t: 'qcm', q: 'Quelle molécule apporte les acides aminés au ribosome ?', c: ['L\'ARN messager', 'L\'ARN de transfert', 'L\'ADN', 'L\'ATP'], r: 1, e: 'L\'ARN de transfert (ARNt) apporte l\'acide aminé qui correspond à chaque codon de l\'ARN messager.' },
    { t: 'qcm', q: 'Un globule rouge est plongé dans une solution hypotonique (très peu concentrée). Que se passe-t-il ?', c: ['Il se ratatine', 'Il ne change pas', 'Il gonfle et peut éclater', 'Il se divise'], r: 2, e: 'L\'eau entre dans la cellule : elle gonfle jusqu\'à éclater, c\'est l\'hémolyse.' }
  ]
});

IFSI.services.push({
  id: 'ue-2-2', domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales',
  nom: 'Anatomie et physiologie', lieu: 'Médecine générale', icone: '🫀', couleur: '#e76f51',
  fiche: [
    'Adulte au repos : pouls 60 à 100/min, respiration 12 à 20/min, SpO2 ≥ 95 %, température 36,5 à 37,5 °C.',
    'Glycémie à jeun : 0,70 à 1,10 g/L. Diurèse : 1 à 2 litres par 24 h.',
    'Petite circulation : ventricule droit → artères pulmonaires → poumons → veines pulmonaires → oreillette gauche.',
    'Grande circulation : ventricule gauche → aorte → organes → veines caves → oreillette droite.',
    'Valve mitrale à gauche, valve tricuspide à droite. Le nœud sinusal (oreillette droite) donne le rythme.',
    'Hématose = échanges gazeux dans les alvéoles pulmonaires.',
    'Néphron = unité fonctionnelle du rein. Insuline fait baisser la glycémie, glucagon la fait monter.'
  ],
  questions: [
    { t: 'qcm', q: 'Quelle est la fréquence cardiaque normale d\'un adulte au repos ?', c: ['40 à 60/min', '60 à 100/min', '100 à 120/min', '120 à 140/min'], r: 1, e: 'Entre 60 et 100 battements par minute. En dessous : bradycardie. Au-dessus : tachycardie.' },
    { t: 'qcm', q: 'Quelle est la fréquence respiratoire normale d\'un adulte au repos ?', c: ['6 à 10/min', '12 à 20/min', '22 à 30/min', '30 à 40/min'], r: 1, e: '12 à 20 cycles par minute. Elle se mesure sur une minute entière, sans prévenir le patient.' },
    { t: 'qcm', q: 'Quel ventricule éjecte le sang dans l\'aorte ?', c: ['Le ventricule droit', 'Le ventricule gauche', 'Les deux', 'Aucun, c\'est l\'oreillette gauche'], r: 1, e: 'Le ventricule gauche envoie le sang oxygéné dans l\'aorte, vers tout le corps (grande circulation).' },
    { t: 'vf', q: 'Les veines pulmonaires transportent du sang riche en oxygène.', r: true, e: 'C\'est l\'exception : elles ramènent le sang oxygéné des poumons vers l\'oreillette gauche.' },
    { t: 'qcm', q: 'Où a lieu l\'hématose ?', c: ['Dans les bronches', 'Dans les alvéoles pulmonaires', 'Dans le cœur', 'Dans la trachée'], r: 1, e: 'Les échanges O2 / CO2 entre l\'air et le sang se font à travers la paroi des alvéoles.' },
    { t: 'qcm', q: 'Quelle est l\'unité fonctionnelle du rein ?', c: ['Le néphron', 'L\'alvéole', 'Le neurone', 'L\'hépatocyte'], r: 0, e: 'Chaque rein contient environ un million de néphrons, qui filtrent le sang et fabriquent l\'urine.' },
    { t: 'qcm', q: 'Quelle hormone fait baisser la glycémie ?', c: ['Le glucagon', 'L\'adrénaline', 'L\'insuline', 'Le cortisol'], r: 2, e: 'L\'insuline, sécrétée par les cellules bêta du pancréas, est la seule hormone hypoglycémiante.' },
    { t: 'qcm', q: 'Quelle est la glycémie normale à jeun ?', c: ['0,30 à 0,60 g/L', '0,70 à 1,10 g/L', '1,26 à 1,60 g/L', '2,00 à 2,50 g/L'], r: 1, e: '0,70 à 1,10 g/L. À partir de 1,26 g/L à jeun, à deux reprises, on parle de diabète.' },
    { t: 'qcm', q: 'Quelle valve sépare l\'oreillette gauche du ventricule gauche ?', c: ['La valve tricuspide', 'La valve mitrale', 'La valve aortique', 'La valve pulmonaire'], r: 1, e: 'Mitrale à gauche, tricuspide à droite.' },
    { t: 'multi', q: 'Quels organes font partie du tube digestif (et non des glandes annexes) ?', c: ['L\'œsophage', 'Le foie', 'L\'estomac', 'L\'intestin grêle', 'Le pancréas'], r: [0, 2, 3], e: 'Le foie et le pancréas sont des glandes annexes : les aliments ne les traversent pas.' },
    { t: 'qcm', q: 'Quelle est la diurèse normale d\'un adulte sur 24 heures ?', c: ['Moins de 500 mL', '1 à 2 litres', '3 à 4 litres', 'Plus de 5 litres'], r: 1, e: 'Environ 1 à 2 litres. Moins de 500 mL : oligurie. Plus de 3 litres : polyurie.' },
    { t: 'qcm', q: 'Où se trouve le nœud sinusal, le « stimulateur naturel » du cœur ?', c: ['Dans l\'oreillette droite', 'Dans le ventricule gauche', 'Dans l\'aorte', 'Dans la cloison entre les ventricules'], r: 0, e: 'Dans la paroi de l\'oreillette droite. C\'est lui qui déclenche chaque battement.' }
  ]
});

IFSI.services.push({
  id: 'ue-2-4', domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales',
  nom: 'Traumatologie et cicatrisation', lieu: 'Urgences traumatologie', icone: '🦴', couleur: '#577590',
  fiche: [
    'Fracture = rupture de l\'os. Ouverte = risque d\'infection. Signes : douleur, impotence, déformation, œdème.',
    'Entorse = lésion d\'un ligament. Luxation = perte de contact entre les surfaces de l\'articulation.',
    'Sous plâtre : surveiller douleur, chaleur, couleur, sensibilité et mobilité des extrémités, œdème.',
    'Douleur intense sous plâtre + extrémités froides ou fourmillements = urgence (compression, syndrome des loges).',
    'Cicatrisation : détersion → bourgeonnement → épidermisation.',
    'Brûlures : 1er degré rougeur ; 2e degré cloques ; 3e degré peau cartonnée et insensible. Règle des 9 de Wallace pour la surface.',
    'Traumatisme crânien : conscience (Glasgow de 3 à 15), pupilles, vomissements.'
  ],
  questions: [
    { t: 'qcm', q: 'Une entorse est une lésion :', c: ['D\'un os', 'D\'un ligament', 'D\'un tendon', 'D\'un muscle'], r: 1, e: 'L\'entorse touche le ligament (étirement ou rupture), après un mouvement forcé de l\'articulation.' },
    { t: 'qcm', q: 'Une luxation, c\'est :', c: ['Une fracture avec plaie', 'Une déchirure musculaire', 'Une perte de contact entre les surfaces articulaires', 'Une inflammation du tendon'], r: 2, e: 'Les deux os de l\'articulation ne sont plus en face l\'un de l\'autre. Elle doit être réduite rapidement.' },
    { t: 'multi', q: 'Que surveilles-tu aux extrémités d\'un membre plâtré ?', c: ['La coloration', 'La chaleur', 'La sensibilité', 'La mobilité', 'La glycémie'], r: [0, 1, 2, 3], e: 'Couleur, chaleur, sensibilité, mobilité, plus la douleur et l\'œdème : tout signe de compression doit alerter.' },
    { t: 'qcm', q: 'Un patient plâtré se plaint d\'une douleur intense, ses doigts sont froids et il a des fourmillements. Que fais-tu ?', c: ['Tu lui donnes un antalgique et tu repasses demain', 'Tu alertes immédiatement : risque de compression', 'Tu surélèves le membre et tu attends 24 h', 'Tu mouilles le plâtre pour l\'assouplir'], r: 1, e: 'Ce sont les signes d\'une compression sous plâtre (syndrome des loges) : c\'est une urgence, le plâtre doit être fendu.' },
    { t: 'qcm', q: 'Une brûlure avec des cloques (phlyctènes) est une brûlure du :', c: ['1er degré', '2e degré', '3e degré', '4e degré'], r: 1, e: '1er degré : simple rougeur. 2e degré : cloques. 3e degré : peau cartonnée, blanche ou noire, insensible.' },
    { t: 'qcm', q: 'Entre quelles valeurs se situe le score de Glasgow ?', c: ['0 à 10', '1 à 12', '3 à 15', '5 à 20'], r: 2, e: 'De 3 (coma profond) à 15 (conscience normale). À 8 ou moins, on parle de coma.' },
    { t: 'vf', q: 'Une fracture ouverte expose à un risque infectieux important.', r: true, e: 'L\'os est en contact avec l\'extérieur : risque d\'infection de l\'os (ostéite). C\'est une urgence chirurgicale.' },
    { t: 'qcm', q: 'Dans quel ordre se déroulent les phases de la cicatrisation ?', c: ['Bourgeonnement, détersion, épidermisation', 'Détersion, bourgeonnement, épidermisation', 'Épidermisation, détersion, bourgeonnement', 'Détersion, épidermisation, bourgeonnement'], r: 1, e: 'La plaie se nettoie (détersion), se comble (bourgeonnement), puis se recouvre de peau (épidermisation).' },
    { t: 'qcm', q: 'À quoi sert la règle des 9 de Wallace ?', c: ['À évaluer la douleur', 'À estimer la surface corporelle brûlée', 'À calculer un débit de perfusion', 'À évaluer la conscience'], r: 1, e: 'Chaque zone du corps vaut 9 % ou un multiple de 9 % de la surface corporelle chez l\'adulte.' },
    { t: 'qcm', q: 'Quel est le premier geste devant une brûlure thermique récente ?', c: ['Appliquer du beurre', 'Percer les cloques', 'Refroidir à l\'eau courante tempérée pendant au moins 10 minutes', 'Mettre de la glace directement'], r: 2, e: 'On refroidit à l\'eau tempérée le plus tôt possible. Jamais de glace ni de corps gras.' },
    { t: 'multi', q: 'Quelles réponses évalue le score de Glasgow ?', c: ['L\'ouverture des yeux', 'La réponse verbale', 'La réponse motrice', 'La fréquence cardiaque'], r: [0, 1, 2], e: 'Yeux (sur 4), verbale (sur 5), motrice (sur 6) : total sur 15.' },
    { t: 'qcm', q: 'Quel risque majeur surveille-t-on lors d\'une immobilisation prolongée d\'une jambe ?', c: ['La thrombose veineuse profonde (phlébite)', 'L\'hypoglycémie', 'L\'hypertension', 'La cataracte'], r: 0, e: 'Le sang stagne dans les veines : risque de caillot, d\'où les anticoagulants préventifs et la surveillance du mollet.' }
  ]
});

IFSI.services.push({
  id: 'ue-2-11', domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales',
  nom: 'Pharmacologie', lieu: 'Pharmacie', icone: '💊', couleur: '#9d4edd',
  fiche: [
    'Devenir du médicament : Absorption, Distribution, Métabolisme (foie), Élimination (rein).',
    'Voie intraveineuse : 100 % du médicament arrive dans le sang. Voie orale : passage par le foie d\'abord.',
    'Demi-vie = temps pour que la concentration dans le sang diminue de moitié.',
    'DCI = nom de la molécule, le même dans tous les pays.',
    'Règle des 5 B : bon patient, bon médicament, bonne dose, bonne voie, bon moment.',
    'Antidotes : morphine → naloxone ; antivitamine K → vitamine K ; héparine → protamine ; paracétamol → N-acétylcystéine.',
    'Paracétamol adulte : 1 g par prise, 4 heures minimum entre deux prises, 4 g maximum par 24 h.',
    'Stupéfiants : coffre fermé à clé et traçabilité de chaque unité. Ne jamais écraser un comprimé à libération prolongée.'
  ],
  questions: [
    { t: 'qcm', q: 'Quelles sont, dans l\'ordre, les étapes du devenir d\'un médicament dans l\'organisme ?', c: ['Absorption, Distribution, Métabolisme, Élimination', 'Distribution, Absorption, Élimination, Métabolisme', 'Métabolisme, Absorption, Distribution, Élimination', 'Absorption, Métabolisme, Élimination, Distribution'], r: 0, e: 'ADME : le médicament est absorbé, distribué, transformé (surtout par le foie) puis éliminé (surtout par le rein).' },
    { t: 'qcm', q: 'Quelle part d\'un médicament injecté en intraveineux atteint la circulation sanguine ?', c: ['25 %', '50 %', '75 %', '100 %'], r: 3, e: 'La biodisponibilité de la voie intraveineuse est de 100 % : tout est directement dans le sang.' },
    { t: 'qcm', q: 'Quel organe assure l\'essentiel de la transformation (métabolisme) des médicaments ?', c: ['Le rein', 'Le foie', 'Le poumon', 'La rate'], r: 1, e: 'Le foie transforme les médicaments ; le rein en élimine la plus grande partie.' },
    { t: 'qcm', q: 'La demi-vie d\'un médicament, c\'est :', c: ['Le temps avant qu\'il commence à agir', 'Le temps pour que sa concentration dans le sang diminue de moitié', 'La moitié de sa date de péremption', 'La durée totale de son effet'], r: 1, e: 'Elle sert à fixer l\'intervalle entre deux prises. Il faut environ 5 demi-vies pour éliminer un médicament.' },
    { t: 'multi', q: 'Que vérifie la règle des 5 B ?', c: ['Le bon patient', 'Le bon médicament', 'La bonne dose', 'La bonne voie', 'Le bon prix'], r: [0, 1, 2, 3], e: 'Bon patient, bon médicament, bonne dose, bonne voie, bon moment.' },
    { t: 'qcm', q: 'Quel est l\'antidote des morphiniques ?', c: ['La vitamine K', 'La naloxone', 'La protamine', 'Le flumazénil'], r: 1, e: 'La naloxone. Le flumazénil est l\'antidote des benzodiazépines.' },
    { t: 'qcm', q: 'Quel est l\'antidote des antivitamines K ?', c: ['La vitamine K', 'La naloxone', 'La protamine', 'L\'atropine'], r: 0, e: 'La vitamine K, en cas de surdosage (INR trop élevé) ou de saignement.' },
    { t: 'qcm', q: 'Quelle est la dose maximale de paracétamol par 24 heures chez un adulte sans facteur de risque ?', c: ['2 g', '3 g', '4 g', '6 g'], r: 2, e: '4 g par 24 h, en espaçant les prises d\'au moins 4 heures. Au-delà : risque d\'atteinte grave du foie.' },
    { t: 'vf', q: 'La DCI est le nom commercial du médicament.', r: false, e: 'La DCI (dénomination commune internationale) est le nom de la molécule. Exemple : paracétamol est la DCI, Doliprane un nom commercial.' },
    { t: 'qcm', q: 'Comment sont conservés les stupéfiants dans un service ?', c: ['Dans le chariot de soins', 'Dans un coffre fermé à clé, avec un relevé de chaque unité', 'Dans le réfrigérateur', 'Dans la chambre du patient'], r: 1, e: 'Coffre ou armoire fermé à clé, et traçabilité nominative de chaque administration.' },
    { t: 'qcm', q: 'L\'effet de premier passage par le foie concerne surtout la voie :', c: ['Intraveineuse', 'Orale', 'Sous-cutanée', 'Cutanée'], r: 1, e: 'Un médicament avalé passe par le foie avant d\'atteindre la circulation générale : une partie est déjà détruite.' },
    { t: 'qcm', q: 'Quel est l\'antidote de l\'héparine ?', c: ['La vitamine K', 'Le sulfate de protamine', 'La naloxone', 'Le glucagon'], r: 1, e: 'Le sulfate de protamine neutralise l\'héparine.' },
    { t: 'vf', q: 'On peut écraser un comprimé à libération prolongée pour aider un patient à l\'avaler.', r: false, e: 'Écrasé, il libère toute la dose d\'un coup : risque de surdosage. Il faut demander une autre forme au médecin ou au pharmacien.' }
  ]
});

IFSI.services.push({
  id: 'ue-2-6', domaine: 'B', code: 'UE B.1', ue: 'Sciences biomédicales',
  nom: 'Psychiatrie et santé mentale', lieu: 'Psychiatrie', icone: '🧠', couleur: '#7b2cbf',
  fiche: [
    'Hallucination = perception sans objet réel. Délire = conviction fausse et inébranlable.',
    'Psychose : perte de contact avec la réalité, la personne n\'a pas conscience de son trouble.',
    'Schizophrénie : délire et hallucinations, désorganisation de la pensée, repli sur soi.',
    'Trouble bipolaire : alternance d\'épisodes maniaques et dépressifs. Traitement de fond : thymorégulateur (lithium).',
    'Dépression : tristesse, perte de plaisir (anhédonie), ralentissement, troubles du sommeil.',
    'Risque suicidaire : toujours en parler, évaluer avec le RUD (Risque, Urgence, Dangerosité).',
    'Mécanismes de défense : déni, projection, refoulement… Antipsychotiques (neuroleptiques) pour les psychoses.',
    'Soins sans consentement : à la demande d\'un tiers (SPDT) ou du représentant de l\'État (SPDRE).'
  ],
  questions: [
    { t: 'qcm', q: 'Une hallucination, c\'est :', c: ['Une idée fausse à laquelle on croit', 'Une perception sans objet réel à percevoir', 'Un trou de mémoire', 'Une peur intense'], r: 1, e: 'Entendre des voix alors que personne ne parle, par exemple. L\'idée fausse, c\'est le délire.' },
    { t: 'qcm', q: 'Un délire, c\'est :', c: ['Une conviction fausse et inébranlable, sans rapport avec la réalité', 'Une perception sans objet', 'Une grande fatigue', 'Un mensonge volontaire'], r: 0, e: 'La personne y adhère totalement : inutile de la contredire de front, on accueille sans confirmer.' },
    { t: 'qcm', q: 'Le trouble bipolaire se caractérise par :', c: ['Des hallucinations permanentes', 'Une alternance d\'épisodes maniaques et dépressifs', 'Une peur des espaces clos', 'Des rituels de lavage'], r: 1, e: 'Phases d\'exaltation (manie) et phases dépressives, séparées par des périodes stables.' },
    { t: 'qcm', q: 'Que signifie « anhédonie » ?', c: ['Perte de l\'appétit', 'Perte de la capacité à ressentir du plaisir', 'Perte du sommeil', 'Perte de la mémoire'], r: 1, e: 'C\'est un signe central de la dépression.' },
    { t: 'qcm', q: 'Pour évaluer le risque suicidaire, que signifie RUD ?', c: ['Risque, Urgence, Dangerosité', 'Repos, Urgence, Dialogue', 'Refus, Usure, Dépression', 'Réaction, Utilité, Durée'], r: 0, e: 'Risque (facteurs de la personne), Urgence (le projet est-il proche ?), Dangerosité (le moyen est-il accessible et mortel ?).' },
    { t: 'vf', q: 'Parler du suicide avec un patient augmente le risque qu\'il passe à l\'acte.', r: false, e: 'C\'est une idée reçue. En parler ouvertement soulage et permet d\'évaluer le risque.' },
    { t: 'qcm', q: 'À quelle famille de médicaments appartient le lithium ?', c: ['Anxiolytiques', 'Thymorégulateurs', 'Antidépresseurs', 'Hypnotiques'], r: 1, e: 'C\'est un régulateur de l\'humeur. Sa marge thérapeutique est étroite : dosage sanguin régulier (lithiémie).' },
    { t: 'qcm', q: 'Que traitent principalement les antipsychotiques (neuroleptiques) ?', c: ['L\'insomnie simple', 'Les psychoses, comme la schizophrénie', 'L\'hypertension', 'Les infections'], r: 1, e: 'Ils réduisent le délire, les hallucinations et l\'agitation.' },
    { t: 'qcm', q: 'Le déni est :', c: ['Un mensonge volontaire', 'Un refus inconscient de reconnaître une réalité trop douloureuse', 'Une forme de colère', 'Un trouble de la mémoire'], r: 1, e: 'C\'est un mécanisme de défense inconscient, fréquent à l\'annonce d\'une maladie grave.' },
    { t: 'qcm', q: 'Que signifie SPDT ?', c: ['Soins psychiatriques à la demande d\'un tiers', 'Service de prévention des troubles', 'Suivi psychologique de durée transitoire', 'Soins palliatifs et de traitement'], r: 0, e: 'Hospitalisation sans le consentement du patient, demandée par un proche, avec certificats médicaux.' },
    { t: 'multi', q: 'Quels signes évoquent une schizophrénie ?', c: ['Des hallucinations auditives', 'Un discours désorganisé', 'Un repli sur soi', 'Une soif intense avec des urines abondantes'], r: [0, 1, 2], e: 'Signes positifs (délire, hallucinations), désorganisation, signes négatifs (repli, émoussement des émotions).' }
  ]
});

IFSI.services.push({
  id: 'ue-2-3', domaine: 'B', code: 'UE B.2', ue: 'Sciences humaines et sociales',
  nom: 'Santé, maladie, handicap', lieu: 'Rééducation', icone: '♿', couleur: '#06a77d',
  fiche: [
    'Santé selon l\'OMS (1946) : état de complet bien-être physique, mental et social, pas seulement l\'absence de maladie.',
    'Loi du 11 février 2005 : égalité des droits et des chances des personnes handicapées. Création des MDPH.',
    'MDPH = Maison départementale des personnes handicapées. AAH = allocation aux adultes handicapés.',
    'Classification de Wood : déficience → incapacité → désavantage.',
    'Maladie chronique : longue durée, évolutive, retentit sur la vie quotidienne. ALD = affection de longue durée, soins pris en charge à 100 %.',
    'Éducation thérapeutique : aider le patient à acquérir les compétences pour gérer sa maladie.',
    'Personnes âgées : APA dès 60 ans, grille AGGIR de GIR 1 (très dépendant) à GIR 6 (autonome).'
  ],
  questions: [
    { t: 'qcm', q: 'Selon l\'OMS (1946), la santé est :', c: ['L\'absence de maladie', 'Un état de complet bien-être physique, mental et social', 'Une espérance de vie élevée', 'La capacité à travailler'], r: 1, e: '« …et ne consiste pas seulement en une absence de maladie ou d\'infirmité. »' },
    { t: 'qcm', q: 'Quelle loi pose l\'égalité des droits et des chances des personnes handicapées ?', c: ['Loi du 4 mars 2002', 'Loi du 11 février 2005', 'Loi du 2 février 2016', 'Loi du 31 juillet 1991'], r: 1, e: 'La loi du 11 février 2005, qui définit le handicap et crée les MDPH.' },
    { t: 'qcm', q: 'Que signifie MDPH ?', c: ['Maison départementale des personnes handicapées', 'Mission de dépistage et de prévention hospitalière', 'Mutuelle des personnes hospitalisées', 'Médecine de proximité et d\'hygiène'], r: 0, e: 'C\'est le guichet unique pour les droits et les aides liés au handicap.' },
    { t: 'qcm', q: 'Sur la grille AGGIR, quel groupe correspond à la dépendance la plus lourde ?', c: ['GIR 1', 'GIR 3', 'GIR 4', 'GIR 6'], r: 0, e: 'GIR 1 : personne confinée au lit ou au fauteuil, dépendante pour tout. GIR 6 : personne autonome.' },
    { t: 'qcm', q: 'À partir de quel âge peut-on bénéficier de l\'APA ?', c: ['50 ans', '60 ans', '65 ans', '75 ans'], r: 1, e: 'L\'allocation personnalisée d\'autonomie concerne les personnes de 60 ans et plus, classées en GIR 1 à 4.' },
    { t: 'qcm', q: 'Quel est le but de l\'éducation thérapeutique du patient ?', c: ['Remplacer le traitement', 'Aider le patient à acquérir les compétences pour gérer sa maladie au quotidien', 'Convaincre le patient d\'obéir', 'Réduire les consultations'], r: 1, e: 'Elle rend le patient acteur de sa santé. Elle fait partie du parcours de soins des maladies chroniques.' },
    { t: 'qcm', q: 'Que permet la reconnaissance en ALD ?', c: ['Un arrêt de travail automatique', 'La prise en charge à 100 % des soins liés à cette maladie', 'Une place en maison de retraite', 'Un logement adapté'], r: 1, e: 'ALD = affection de longue durée. Les soins en rapport avec la maladie sont pris en charge à 100 %.' },
    { t: 'qcm', q: 'Quel est l\'ordre de la classification de Wood ?', c: ['Incapacité, déficience, désavantage', 'Déficience, incapacité, désavantage', 'Désavantage, déficience, incapacité', 'Déficience, désavantage, incapacité'], r: 1, e: 'La déficience (l\'organe) entraîne une incapacité (l\'activité), qui crée un désavantage (la vie sociale).' },
    { t: 'vf', q: 'Une maladie chronique finit toujours par guérir.', r: false, e: 'Elle dure dans le temps, souvent toute la vie : on la stabilise et on apprend à vivre avec.' },
    { t: 'qcm', q: 'Que signifie AAH ?', c: ['Aide à l\'autonomie à l\'hôpital', 'Allocation aux adultes handicapés', 'Assistance et accompagnement du handicap', 'Agence d\'accueil des hospitalisés'], r: 1, e: 'Elle garantit un revenu minimum aux adultes en situation de handicap.' }
  ]
});

IFSI.services.push({
  id: 'ue-2-10', domaine: 'B', code: 'UE B.3', ue: 'Pratiques et interventions infirmières',
  nom: 'Hygiène et prévention des infections', lieu: 'Unité d\'hygiène', icone: '🧼', couleur: '#43aa8b',
  fiche: [
    'Friction hydroalcoolique : 20 à 30 secondes, sur mains sèches et non souillées, sans bijou, ongles courts sans vernis.',
    '5 moments : avant de toucher le patient, avant un geste aseptique, après un risque de contact avec un liquide biologique, après avoir touché le patient, après avoir touché son environnement.',
    'Précautions standard pour tous les patients. Précautions complémentaires : contact, gouttelettes (masque chirurgical), air (masque FFP2).',
    'Clostridioides difficile, gale : la solution hydroalcoolique seule ne suffit pas, lavage au savon d\'abord.',
    'Piquants et coupants : collecteur jaune, jamais recapuchonner. Déchets à risque infectieux : filière DASRI.',
    'Accident d\'exposition au sang : ne pas faire saigner, laver eau + savon, rincer, antiseptique (Dakin) au moins 5 minutes, avis médical dans les 4 heures, déclaration.',
    'Infection associée aux soins : apparaît au moins 48 heures après l\'admission. Les antibiotiques n\'agissent pas sur les virus.'
  ],
  questions: [
    { t: 'qcm', q: 'Combien de temps dure une friction hydroalcoolique efficace ?', c: ['5 secondes', '10 secondes', '20 à 30 secondes', '2 minutes'], r: 2, e: '20 à 30 secondes, jusqu\'à séchage complet, en couvrant toutes les zones des mains et des poignets.' },
    { t: 'qcm', q: 'Une infection est dite nosocomiale si elle apparaît au moins :', c: ['12 heures après l\'admission', '24 heures après l\'admission', '48 heures après l\'admission', '7 jours après l\'admission'], r: 2, e: 'Au moins 48 heures après l\'admission, et si elle n\'était ni présente ni en incubation à l\'entrée.' },
    { t: 'qcm', q: 'Un patient a une tuberculose pulmonaire contagieuse. Quelles précautions complémentaires ?', c: ['Contact, avec tablier', 'Gouttelettes, avec masque chirurgical', 'Air, avec masque FFP2', 'Aucune, les précautions standard suffisent'], r: 2, e: 'Précautions « air » : masque FFP2 pour le soignant avant d\'entrer, chambre seule, porte fermée.' },
    { t: 'vf', q: 'On peut recapuchonner une aiguille si on fait bien attention.', r: false, e: 'Jamais. L\'aiguille va directement dans le collecteur, placé au plus près du soin.' },
    { t: 'qcm', q: 'Tu te piques avec une aiguille souillée. Quel est le bon enchaînement ?', c: ['Faire saigner, puis mettre un pansement', 'Ne pas faire saigner, laver à l\'eau et au savon, rincer, antiseptique au moins 5 minutes', 'Friction hydroalcoolique puis reprise du travail', 'Attendre la fin du service pour le signaler'], r: 1, e: 'Ensuite : avis médical dans les 4 heures et déclaration d\'accident du travail.' },
    { t: 'qcm', q: 'Dans quelle filière jettes-tu une compresse imbibée de sang ?', c: ['Ordures ménagères', 'DASRI', 'Recyclage', 'Collecteur à aiguilles'], r: 1, e: 'DASRI : déchets d\'activités de soins à risques infectieux (emballage jaune).' },
    { t: 'vf', q: 'Les antibiotiques sont efficaces contre les virus.', r: false, e: 'Ils n\'agissent que sur les bactéries. Les utiliser à tort favorise les résistances.' },
    { t: 'multi', q: 'Quels sont des moments où l\'hygiène des mains est obligatoire ?', c: ['Avant de toucher le patient', 'Avant un geste aseptique', 'Après avoir touché l\'environnement du patient', 'Seulement si les mains sont visiblement sales', 'Après avoir retiré ses gants'], r: [0, 1, 2, 4], e: 'Les 5 moments de l\'OMS, et toujours après le retrait des gants. Des mains d\'apparence propre portent des germes.' },
    { t: 'qcm', q: 'Patient porteur de Clostridioides difficile : comment te laves-tu les mains en sortant ?', c: ['Friction hydroalcoolique seule', 'Lavage au savon doux, séchage, puis friction hydroalcoolique', 'Rinçage à l\'eau seule', 'Pas besoin, tu portais des gants'], r: 1, e: 'La solution hydroalcoolique ne détruit pas les spores : le lavage les élimine mécaniquement.' },
    { t: 'vf', q: 'Porter des gants dispense de l\'hygiène des mains.', r: false, e: 'Friction avant de mettre les gants et après les avoir retirés : les gants ne sont jamais parfaitement étanches.' },
    { t: 'qcm', q: 'Pour un patient grippé, quelles précautions complémentaires ?', c: ['Air, masque FFP2', 'Gouttelettes, masque chirurgical', 'Contact uniquement', 'Aucune'], r: 1, e: 'La grippe se transmet par gouttelettes : masque chirurgical pour le soignant et pour le patient quand il sort de sa chambre.' },
    { t: 'vf', q: 'Une alliance lisse est tolérée pendant les soins.', r: false, e: 'Aucun bijou aux mains ni aux poignets, alliance comprise : ils empêchent une hygiène des mains efficace.' }
  ]
});

IFSI.services.push({
  id: 'ue-4-1', domaine: 'B', code: 'UE B.3', ue: 'Pratiques et interventions infirmières',
  nom: 'Soins de confort et de bien-être', lieu: 'Chambres des patients', icone: '🛏️', couleur: '#f4a261',
  fiche: [
    '14 besoins fondamentaux de Virginia Henderson.',
    'Toilette : du plus propre vers le plus sale, en respectant pudeur, intimité et autonomie.',
    'Toilette intime : du haut vers le bas (du pubis vers l\'anus).',
    'Prévention d\'escarres : changer de position toutes les 2 à 3 heures, matelas adapté, peau propre et sèche, bonne alimentation et hydratation.',
    'Escarre stade 1 : rougeur qui ne blanchit pas à la pression. Ne jamais masser ni frictionner une rougeur.',
    'Zones à risque sur le dos : sacrum, talons, occiput, omoplates, coudes. Échelle de Braden pour évaluer le risque.',
    'Sur le côté : inclinaison à 30° pour soulager la hanche. Patient essoufflé : position demi-assise.',
    'Manutention : dos droit, genoux fléchis, charge près du corps.'
  ],
  questions: [
    { t: 'qcm', q: 'Combien de besoins fondamentaux Virginia Henderson a-t-elle décrits ?', c: ['5', '10', '14', '21'], r: 2, e: '14 besoins : respirer, boire et manger, éliminer, se mouvoir, dormir, se vêtir…' },
    { t: 'qcm', q: 'Dans quel sens réalise-t-on une toilette ?', c: ['Du plus sale vers le plus propre', 'Du plus propre vers le plus sale', 'Des pieds vers la tête', 'Peu importe'], r: 1, e: 'Du plus propre vers le plus sale, pour ne pas ramener de germes sur une zone propre.' },
    { t: 'qcm', q: 'Comment reconnaît-on une escarre de stade 1 ?', c: ['Une plaie profonde', 'Une cloque', 'Une rougeur qui ne blanchit pas à la pression', 'Une croûte noire'], r: 2, e: 'La rougeur persiste quand on appuie avec le doigt. À ce stade, elle est encore réversible si on supprime l\'appui.' },
    { t: 'qcm', q: 'À quelle fréquence change-t-on de position un patient alité à risque d\'escarre ?', c: ['Toutes les 30 minutes', 'Toutes les 2 à 3 heures', 'Toutes les 6 heures', 'Une fois par jour'], r: 1, e: 'Toutes les 2 à 3 heures, à adapter selon l\'état de la peau et le matelas utilisé.' },
    { t: 'multi', q: 'Patient couché sur le dos : quelles zones sont à risque d\'escarre ?', c: ['Le sacrum', 'Les talons', 'L\'occiput', 'L\'abdomen'], r: [0, 1, 2], e: 'Les zones où l\'os appuie contre le matelas : sacrum, talons, occiput, omoplates, coudes.' },
    { t: 'qcm', q: 'Quelle échelle évalue le risque d\'escarre ?', c: ['Glasgow', 'Braden', 'EVA', 'Apgar'], r: 1, e: 'Braden (ou Norton). Glasgow : conscience. EVA : douleur. Apgar : nouveau-né.' },
    { t: 'vf', q: 'Il faut masser énergiquement une rougeur pour relancer la circulation.', r: false, e: 'Massage et friction sont interdits sur une zone rouge : ils aggravent les lésions. On supprime l\'appui.' },
    { t: 'qcm', q: 'Dans quelle position installes-tu un patient essoufflé ?', c: ['À plat dos', 'Demi-assise', 'Sur le ventre', 'Jambes surélevées'], r: 1, e: 'La position demi-assise libère le diaphragme et facilite la respiration.' },
    { t: 'qcm', q: 'Dans quel sens réalise-t-on la toilette intime ?', c: ['De l\'anus vers le pubis', 'Du pubis vers l\'anus', 'En cercles', 'Peu importe'], r: 1, e: 'Du haut vers le bas, pour ne pas ramener de germes vers le méat urinaire : on prévient les infections urinaires.' },
    { t: 'qcm', q: 'Quelle est la bonne posture pour soulever une charge ?', c: ['Jambes tendues, dos rond', 'Dos droit, genoux fléchis, charge près du corps', 'Bras tendus, charge loin du corps', 'En tournant le buste'], r: 1, e: 'Ce sont les jambes qui travaillent, pas le dos. On évite toute torsion du buste.' },
    { t: 'qcm', q: 'Sur le côté, quelle inclinaison soulage le mieux la hanche ?', c: ['90°', '60°', '30°', '10°'], r: 2, e: 'Le décubitus latéral à 30°, calé par des coussins, évite l\'appui direct sur le trochanter.' },
    { t: 'multi', q: 'Quels sont des facteurs de risque d\'escarre ?', c: ['L\'immobilité', 'La dénutrition', 'L\'incontinence', 'Une bonne hydratation'], r: [0, 1, 2], e: 'Immobilité, dénutrition, déshydratation, macération, troubles de la sensibilité, âge.' }
  ]
});

IFSI.services.push({
  id: 'ue-4-3', domaine: 'B', code: 'UE B.3', ue: 'Pratiques et interventions infirmières',
  nom: 'Gestes et soins d\'urgence', lieu: 'SAMU', icone: '🚑', couleur: '#d62828',
  fiche: [
    'Numéros : 15 SAMU, 18 pompiers, 112 urgence européen, 114 pour les personnes sourdes ou malentendantes.',
    'Arrêt cardiaque (ne répond pas, ne respire pas) : alerter, masser, défibriller.',
    'Massage adulte : 30 compressions pour 2 insufflations, 100 à 120 par minute, 5 à 6 cm de profondeur.',
    'Inconscient qui respire : position latérale de sécurité.',
    'Étouffement total (ne peut plus parler ni tousser) : 5 claques dans le dos, puis 5 compressions abdominales.',
    'Hémorragie : appuyer directement sur la plaie ; garrot si la compression ne suffit pas.',
    'AVC : visage qui tombe, bras faible, parole troublée → appeler le 15 et noter l\'heure du début.'
  ],
  questions: [
    { t: 'qcm', q: 'Quel est le numéro du SAMU ?', c: ['15', '17', '18', '115'], r: 0, e: '15 : SAMU. 17 : police. 18 : pompiers. 115 : urgence sociale.' },
    { t: 'qcm', q: 'À quoi correspond le 112 ?', c: ['Aux pompiers uniquement', 'Au numéro d\'urgence européen', 'Au centre antipoison', 'À la pharmacie de garde'], r: 1, e: 'Il fonctionne dans toute l\'Union européenne, depuis n\'importe quel téléphone.' },
    { t: 'qcm', q: 'À qui s\'adresse le 114 ?', c: ['Aux enfants en danger', 'Aux personnes sourdes ou malentendantes', 'Aux victimes de violences', 'Aux sans-abri'], r: 1, e: 'Le 114 reçoit les appels d\'urgence par SMS, visio ou tchat.' },
    { t: 'qcm', q: 'Chez l\'adulte, quel est le rythme du massage cardiaque avec insufflations ?', c: ['15 compressions pour 2 insufflations', '30 compressions pour 2 insufflations', '30 compressions pour 5 insufflations', '5 compressions pour 1 insufflation'], r: 1, e: '30 pour 2, sans interruption jusqu\'à l\'arrivée des secours ou la reprise d\'une respiration normale.' },
    { t: 'qcm', q: 'À quelle fréquence réalise-t-on les compressions thoraciques ?', c: ['60 à 80 par minute', '80 à 100 par minute', '100 à 120 par minute', '140 à 160 par minute'], r: 2, e: '100 à 120 par minute, soit environ 2 compressions par seconde.' },
    { t: 'qcm', q: 'De quelle profondeur enfonce-t-on le thorax d\'un adulte ?', c: ['1 à 2 cm', '3 à 4 cm', '5 à 6 cm', '8 à 10 cm'], r: 2, e: '5 à 6 cm, bras tendus, en relâchant complètement entre chaque compression.' },
    { t: 'qcm', q: 'Une victime est inconsciente mais respire. Que fais-tu ?', c: ['Tu commences le massage cardiaque', 'Tu la mets en position latérale de sécurité et tu alertes', 'Tu l\'assois', 'Tu lui donnes à boire'], r: 1, e: 'La position latérale de sécurité garde les voies aériennes libres. On surveille la respiration jusqu\'aux secours.' },
    { t: 'qcm', q: 'Un adulte s\'étouffe : il ne peut plus parler ni tousser. Que fais-tu ?', c: ['Tu lui donnes à boire', '5 claques dans le dos, puis 5 compressions abdominales si besoin', 'Tu l\'allonges et tu attends', 'Tu commences un massage cardiaque'], r: 1, e: 'On alterne 5 claques et 5 compressions abdominales (méthode de Heimlich) jusqu\'à la désobstruction.' },
    { t: 'qcm', q: 'Quel est le premier geste face à un saignement abondant ?', c: ['Poser un garrot tout de suite', 'Appuyer directement sur la plaie', 'Laver la plaie longuement', 'Surélever les jambes'], r: 1, e: 'Compression directe, avec la main protégée ou un tissu propre. Le garrot vient si la compression est impossible ou inefficace.' },
    { t: 'vf', q: 'Il ne faut pas toucher la victime pendant que le défibrillateur analyse le rythme.', r: true, e: 'On s\'écarte pendant l\'analyse et pendant le choc, puis on reprend aussitôt le massage.' },
    { t: 'multi', q: 'Quels signes doivent faire penser à un AVC ?', c: ['Le visage qui se déforme d\'un côté', 'Un bras qui ne se lève plus', 'Des difficultés à parler', 'Une douleur au genou'], r: [0, 1, 2], e: 'Apparition brutale : on appelle le 15 et on note l\'heure du début des signes.' },
    { t: 'qcm', q: 'Devant un arrêt cardiaque, quel est le bon ordre ?', c: ['Masser, défibriller, alerter', 'Alerter, masser, défibriller', 'Défibriller, alerter, masser', 'Attendre les secours'], r: 1, e: 'Alerter, masser, défibriller : chaque minute sans massage fait perdre environ 10 % de chances de survie.' }
  ]
});

IFSI.services.push({
  id: 'ue-4-4', domaine: 'B', code: 'UE B.3', ue: 'Pratiques et interventions infirmières',
  nom: 'Médicaments et calculs de doses', lieu: 'Salle de soins', icone: '💉', couleur: '#0077b6', calculs: true,
  fiche: [
    '1 g = 1 000 mg. 1 mg = 1 000 µg. 1 L = 1 000 mL.',
    'Perfuseur standard : 1 mL = 20 gouttes.',
    'Débit en gouttes par minute = volume (mL) × 20 ÷ durée (minutes).',
    'Pourcentage : 5 % = 5 g pour 100 mL. Donc 500 mL de glucosé à 5 % = 25 g de glucose.',
    'Produit en croix : dose prescrite × volume de l\'ampoule ÷ dose de l\'ampoule.',
    'Angles : intramusculaire 90°, sous-cutanée 45° ou 90°, intradermique 10 à 15°.',
    'Héparine en sous-cutané : ne pas masser après l\'injection. Toujours vérifier l\'identité du patient avant tout soin.',
    'Dans ce service, chaque garde ajoute des calculs tirés au hasard : prends une feuille et un stylo !'
  ],
  questions: [
    { t: 'qcm', q: 'Avec un perfuseur standard, 1 mL correspond à combien de gouttes ?', c: ['10', '15', '20', '60'], r: 2, e: '20 gouttes par mL pour les solutés courants. 60 gouttes par mL avec un perfuseur de précision.' },
    { t: 'qcm', q: 'Quel est l\'angle d\'une injection intramusculaire ?', c: ['10 à 15°', '45°', '90°', '30°'], r: 2, e: '90°, perpendiculaire à la peau, pour atteindre le muscle.' },
    { t: 'qcm', q: 'Quel est l\'angle d\'une injection intradermique ?', c: ['10 à 15°', '45°', '60°', '90°'], r: 0, e: 'Presque à plat, biseau vers le haut : on doit voir se former une petite papule.' },
    { t: 'num', q: 'Combien de grammes de glucose contient une poche de 500 mL de glucosé à 5 % ?', r: 25, u: 'g', e: '5 % = 5 g pour 100 mL. Pour 500 mL : 5 × 5 = 25 g.' },
    { t: 'num', q: 'Combien de milligrammes y a-t-il dans 1 gramme ?', r: 1000, u: 'mg', e: '1 g = 1 000 mg.' },
    { t: 'num', q: 'Tu dois passer 1 litre de soluté en 24 heures. Quel débit en gouttes par minute (arrondi à la goutte) ?', r: 14, u: 'gouttes/min', tol: 0.5, e: '1 000 mL × 20 = 20 000 gouttes. 24 h = 1 440 minutes. 20 000 ÷ 1 440 = 13,9, soit 14 gouttes par minute.' },
    { t: 'num', q: 'Tu dois passer 500 mL en 4 heures. Quel débit en gouttes par minute (arrondi à la goutte) ?', r: 42, u: 'gouttes/min', tol: 0.5, e: '500 × 20 = 10 000 gouttes. 4 h = 240 minutes. 10 000 ÷ 240 = 41,7, soit 42 gouttes par minute.' },
    { t: 'num', q: 'Prescription : 750 mg d\'amoxicilline. Tu as un flacon de 1 g que tu dilues dans 10 mL. Combien de mL prélèves-tu ?', r: 7.5, u: 'mL', e: '1 000 mg dans 10 mL, soit 100 mg par mL. 750 ÷ 100 = 7,5 mL.' },
    { t: 'num', q: 'Combien de grammes de chlorure de sodium contient 1 litre de sérum physiologique à 0,9 % ?', r: 9, u: 'g', e: '0,9 % = 0,9 g pour 100 mL. Pour 1 000 mL : 0,9 × 10 = 9 g.' },
    { t: 'qcm', q: 'Par quelle voie réalise-t-on le test tuberculinique (IDR) ?', c: ['Sous-cutanée', 'Intramusculaire', 'Intradermique', 'Intraveineuse'], r: 2, e: 'IDR = intradermoréaction, sur la face antérieure de l\'avant-bras.' },
    { t: 'vf', q: 'Après une injection sous-cutanée d\'héparine, on masse le point d\'injection.', r: false, e: 'On ne masse pas : cela favorise l\'hématome.' },
    { t: 'qcm', q: 'Avant d\'administrer un médicament, comment vérifies-tu l\'identité du patient ?', c: ['Tu lis le nom sur la porte', 'Tu demandes « Vous êtes bien M. Martin ? »', 'Tu lui demandes de donner son nom, son prénom et sa date de naissance, et tu compares au bracelet', 'Tu demandes au voisin de chambre'], r: 2, e: 'Question ouverte + bracelet d\'identification. Une question fermée peut obtenir un « oui » par erreur.' }
  ]
});

IFSI.services.push({
  id: 'ue-4-5', domaine: 'B', code: 'UE B.4', ue: 'Démarche qualité et gestion des risques',
  nom: 'Qualité et gestion des risques', lieu: 'Cellule qualité', icone: '🛡️', couleur: '#6c757d',
  fiche: [
    'Événement indésirable : tout incident qui a causé ou aurait pu causer un dommage au patient. Il se déclare, sans chercher de coupable.',
    'Pharmacovigilance : médicaments. Hémovigilance : produits sanguins. Matériovigilance : dispositifs médicaux. Identitovigilance : identité du patient.',
    'Modèle de Reason (les tranches de fromage) : un accident arrive quand les failles de plusieurs barrières s\'alignent.',
    'Roue de Deming : Planifier, Faire, Vérifier, Améliorer (PDCA).',
    'Erreur médicamenteuse : prévenir le médecin, surveiller le patient, tracer, déclarer.',
    'Identité : question ouverte (nom, prénom, date de naissance) + bracelet.'
  ],
  questions: [
    { t: 'qcm', q: 'L\'hémovigilance surveille les risques liés :', c: ['Aux médicaments', 'Aux produits sanguins', 'Au matériel médical', 'Aux infections'], r: 1, e: 'Elle couvre toute la chaîne de la transfusion, du donneur au receveur.' },
    { t: 'qcm', q: 'Une pompe à perfusion tombe en panne pendant un soin. Quelle vigilance est concernée ?', c: ['La pharmacovigilance', 'L\'hémovigilance', 'La matériovigilance', 'La biovigilance'], r: 2, e: 'La matériovigilance concerne les incidents liés aux dispositifs médicaux.' },
    { t: 'qcm', q: 'Un patient fait une réaction inattendue à un médicament. Quelle vigilance est concernée ?', c: ['La pharmacovigilance', 'La matériovigilance', 'L\'identitovigilance', 'L\'hémovigilance'], r: 0, e: 'La pharmacovigilance recueille les effets indésirables des médicaments.' },
    { t: 'qcm', q: 'Que signifie PDCA dans la roue de Deming ?', c: ['Prévoir, Décider, Contrôler, Arrêter', 'Planifier, Faire, Vérifier, Améliorer', 'Patient, Diagnostic, Soin, Évaluation', 'Protéger, Déclarer, Corriger, Analyser'], r: 1, e: 'Plan, Do, Check, Act : la boucle de l\'amélioration continue de la qualité.' },
    { t: 'qcm', q: 'Que montre le modèle de Reason (les « tranches de fromage ») ?', c: ['Qu\'un accident a toujours un seul responsable', 'Qu\'un accident survient quand les failles de plusieurs barrières s\'alignent', 'Que les erreurs sont inévitables et qu\'on n\'y peut rien', 'Que seul le matériel est en cause'], r: 1, e: 'Chaque barrière de sécurité a des trous : l\'accident passe quand ils s\'alignent. On analyse le système, pas seulement la personne.' },
    { t: 'vf', q: 'On déclare un événement indésirable pour sanctionner la personne qui a fait l\'erreur.', r: false, e: 'La déclaration sert à comprendre et à éviter que cela se reproduise. C\'est une démarche non punitive.' },
    { t: 'qcm', q: 'Tu réalises que tu as donné un médicament au mauvais patient. Que fais-tu en premier ?', c: ['Tu attends de voir s\'il se passe quelque chose', 'Tu préviens tout de suite l\'infirmier et le médecin, et tu surveilles le patient', 'Tu en parles à la fin du stage', 'Tu notes seulement dans ton carnet'], r: 1, e: 'La sécurité du patient d\'abord : alerter, surveiller, tracer, puis déclarer l\'événement.' },
    { t: 'qcm', q: 'L\'identitovigilance vise à :', c: ['Contrôler les papiers des visiteurs', 'S\'assurer que le bon soin est donné au bon patient', 'Vérifier le badge des soignants', 'Protéger le secret médical'], r: 1, e: 'Vérifier l\'identité avant chaque acte évite les erreurs de patient.' },
    { t: 'qcm', q: 'Un événement indésirable, c\'est :', c: ['Uniquement une erreur ayant causé un décès', 'Tout incident qui a causé ou aurait pu causer un dommage au patient', 'Une plainte d\'une famille', 'Un retard du personnel'], r: 1, e: 'Les « presque accidents » se déclarent aussi : ce sont eux qui apprennent le plus.' },
    { t: 'multi', q: 'Quelles pratiques réduisent le risque d\'erreur médicamenteuse ?', c: ['Vérifier l\'identité du patient', 'Relire la prescription avant de préparer', 'Préparer les médicaments de plusieurs patients en même temps', 'Ne pas être interrompu pendant la préparation'], r: [0, 1, 3], e: 'On prépare pour un seul patient à la fois, au calme, en relisant la prescription.' }
  ]
});

IFSI.services.push({
  id: 'b2-shs', domaine: 'B', code: 'UE B.2', ue: 'Sciences humaines et sociales',
  nom: 'Psychologie, sociologie, anthropologie', lieu: 'Bureau de la psychologue', icone: '🧩', couleur: '#c77dff',
  fiche: [
    'Étapes du deuil (Kübler-Ross) : déni, colère, marchandage, dépression, acceptation. Elles ne se suivent pas toujours dans cet ordre.',
    'Coping = stratégies d\'adaptation face au stress : centrées sur le problème ou sur l\'émotion.',
    'Pyramide de Maslow : besoins physiologiques, sécurité, appartenance, estime, accomplissement de soi.',
    'Développement : Piaget (intelligence de l\'enfant), Bowlby (attachement).',
    'Inégalités sociales de santé : l\'état de santé suit la position sociale, tout au long de l\'échelle (gradient social).',
    'Démocratie sanitaire : les usagers participent aux décisions de santé qui les concernent.',
    'Stigmatisation : étiquette négative collée à un groupe (maladie mentale, handicap, précarité) ; elle éloigne des soins.',
    'Aidant : proche non professionnel qui aide régulièrement une personne malade, âgée ou handicapée.',
    'Anthropologie : chaque culture a ses représentations de la maladie, du corps, de la mort et du soin.'
  ],
  questions: [
    { t: 'qcm', q: 'Selon Elisabeth Kübler-Ross, quelle est souvent la première réaction à l\'annonce d\'une perte ?', c: ['L\'acceptation', 'Le déni', 'La colère', 'Le marchandage'], r: 1, e: 'Le déni : « ce n\'est pas possible ». Il protège la personne d\'une réalité trop brutale.' },
    { t: 'multi', q: 'Quelles sont des étapes du deuil décrites par Kübler-Ross ?', c: ['Le déni', 'La colère', 'Le marchandage', 'L\'acceptation', 'L\'indifférence'], r: [0, 1, 2, 3], e: 'Déni, colère, marchandage, dépression, acceptation. Chacun les traverse à son rythme, pas forcément dans l\'ordre.' },
    { t: 'qcm', q: 'Le « coping », c\'est :', c: ['Un trouble de l\'humeur', 'L\'ensemble des stratégies pour faire face à une situation stressante', 'Une technique de massage', 'Un test psychologique'], r: 1, e: 'On distingue le coping centré sur le problème (agir) et celui centré sur l\'émotion (apaiser ce qu\'on ressent).' },
    { t: 'qcm', q: 'Quels besoins forment la base de la pyramide de Maslow ?', c: ['Les besoins d\'estime', 'Les besoins de sécurité', 'Les besoins physiologiques', 'Les besoins d\'accomplissement'], r: 2, e: 'Respirer, boire, manger, dormir : les besoins physiologiques viennent en premier.' },
    { t: 'qcm', q: 'Que trouve-t-on au sommet de la pyramide de Maslow ?', c: ['La sécurité', 'L\'appartenance', 'L\'estime', 'L\'accomplissement de soi'], r: 3, e: 'L\'accomplissement de soi : se réaliser, donner du sens à sa vie.' },
    { t: 'qcm', q: 'Que désigne le « gradient social de santé » ?', c: ['Seuls les plus pauvres sont en mauvaise santé', 'L\'état de santé s\'améliore à chaque marche de l\'échelle sociale', 'La santé dépend uniquement des gènes', 'Les soins coûtent plus cher en ville'], r: 1, e: 'Les inégalités ne concernent pas que la grande précarité : elles traversent toute la société.' },
    { t: 'qcm', q: 'La démocratie sanitaire, c\'est :', c: ['Le vote des médecins à l\'hôpital', 'La participation des usagers aux décisions de santé', 'La gratuité de tous les soins', 'Le libre choix des horaires de visite'], r: 1, e: 'Elle a été consacrée par la loi du 4 mars 2002 : représentants des usagers, droits individuels et collectifs.' },
    { t: 'qcm', q: 'Qui a développé la théorie de l\'attachement ?', c: ['John Bowlby', 'Jean Piaget', 'Carl Rogers', 'Virginia Henderson'], r: 0, e: 'Bowlby : le lien précoce entre l\'enfant et la personne qui prend soin de lui construit sa sécurité affective.' },
    { t: 'vf', q: 'La stigmatisation d\'une maladie peut retarder le recours aux soins.', r: true, e: 'Par peur d\'être jugée, la personne cache ses troubles et consulte plus tard. C\'est très marqué en santé mentale.' },
    { t: 'qcm', q: 'Un aidant, c\'est :', c: ['Un aide-soignant diplômé', 'Un proche non professionnel qui aide régulièrement une personne en perte d\'autonomie', 'Un bénévole de l\'hôpital', 'Un étudiant en stage'], r: 1, e: 'Les aidants s\'épuisent souvent : repérer leur fatigue fait partie du soin.' },
    { t: 'vf', q: 'La façon de comprendre la maladie et la mort est la même dans toutes les cultures.', r: false, e: 'Les représentations varient selon les cultures et les religions : l\'anthropologie aide à adapter les soins sans juger.' },
    { t: 'qcm', q: 'Sur quoi portent les travaux de Jean Piaget ?', c: ['Le développement de l\'intelligence chez l\'enfant', 'Les étapes du deuil', 'La relation d\'aide', 'Les besoins fondamentaux'], r: 0, e: 'Piaget décrit des stades : sensori-moteur, préopératoire, opérations concrètes, opérations formelles.' }
  ]
});
