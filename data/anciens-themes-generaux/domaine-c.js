/* DOMAINE C — référentiel infirmier 2026 (arrêté du 20 février 2026). Un bloc par thème. */
window.IFSI = window.IFSI || { services: [] };

IFSI.services.push({
  id: 'ue-1-2', domaine: 'C', code: 'UE C.1', ue: 'Santé publique, promotion de la santé et prévention, éducation thérapeutique',
  nom: 'Santé publique et prévention', lieu: 'Centre de prévention', icone: '🌍', couleur: '#3a86ff',
  fiche: [
    'Prévention primaire : éviter que la maladie apparaisse (vaccination, hygiène de vie).',
    'Prévention secondaire : repérer tôt (dépistage). Prévention tertiaire : limiter les séquelles et les rechutes (rééducation).',
    'Charte d\'Ottawa (1986) : promotion de la santé.',
    'Incidence = nouveaux cas sur une période. Prévalence = tous les cas présents à un moment donné.',
    'ARS = Agence régionale de santé, pilote la politique de santé dans la région.',
    'HAS = Haute Autorité de santé : recommandations de bonnes pratiques, certification des établissements.',
    'Sécurité sociale créée en 1945. Ticket modérateur = part qui reste à payer après le remboursement de l\'Assurance maladie.'
  ],
  questions: [
    { t: 'qcm', q: 'La vaccination relève de quelle prévention ?', c: ['Primaire', 'Secondaire', 'Tertiaire', 'Quaternaire'], r: 0, e: 'Primaire : on agit avant la maladie, pour empêcher qu\'elle apparaisse.' },
    { t: 'qcm', q: 'Le dépistage organisé du cancer du sein relève de quelle prévention ?', c: ['Primaire', 'Secondaire', 'Tertiaire', 'Aucune'], r: 1, e: 'Secondaire : on cherche à détecter la maladie le plus tôt possible.' },
    { t: 'qcm', q: 'La rééducation après un accident vasculaire cérébral relève de quelle prévention ?', c: ['Primaire', 'Secondaire', 'Tertiaire', 'Aucune'], r: 2, e: 'Tertiaire : la maladie est là, on limite les séquelles, les complications et les rechutes.' },
    { t: 'qcm', q: 'La charte d\'Ottawa (1986) porte sur :', c: ['La promotion de la santé', 'Les droits des patients hospitalisés', 'La bioéthique', 'La fin de vie'], r: 0, e: 'Elle définit la promotion de la santé : donner aux populations les moyens d\'agir sur leur propre santé.' },
    { t: 'qcm', q: 'L\'incidence d\'une maladie, c\'est :', c: ['Le nombre total de malades à un moment donné', 'Le nombre de nouveaux cas sur une période', 'Le nombre de décès', 'Le coût de la maladie'], r: 1, e: 'Incidence = nouveaux cas. Elle mesure la vitesse d\'apparition de la maladie.' },
    { t: 'qcm', q: 'La prévalence d\'une maladie, c\'est :', c: ['Le nombre de nouveaux cas par an', 'Le nombre total de cas présents à un moment donné', 'Le nombre de guérisons', 'Le nombre d\'hospitalisations'], r: 1, e: 'Prévalence = tous les cas, anciens et nouveaux, à un instant donné.' },
    { t: 'qcm', q: 'Quel est le rôle de l\'ARS ?', c: ['Rembourser les soins', 'Piloter la politique de santé dans la région', 'Autoriser les médicaments', 'Former les infirmiers'], r: 1, e: 'L\'Agence régionale de santé organise l\'offre de soins et la prévention dans sa région.' },
    { t: 'qcm', q: 'En quelle année la Sécurité sociale a-t-elle été créée ?', c: ['1936', '1945', '1958', '1968'], r: 1, e: 'Par les ordonnances d\'octobre 1945.' },
    { t: 'multi', q: 'Quelles sont des missions de la Haute Autorité de santé (HAS) ?', c: ['Certifier les établissements de santé', 'Publier des recommandations de bonnes pratiques', 'Verser les indemnités journalières', 'Évaluer les médicaments en vue de leur remboursement'], r: [0, 1, 3], e: 'Les indemnités journalières sont versées par l\'Assurance maladie.' },
    { t: 'multi', q: 'Qu\'est-ce qui influence l\'état de santé d\'une population ?', c: ['L\'environnement', 'Les habitudes de vie', 'Les facteurs biologiques', 'L\'accès aux soins', 'Le signe astrologique'], r: [0, 1, 2, 3], e: 'Ce sont les déterminants de santé : biologie, comportements, environnement, système de soins.' },
    { t: 'qcm', q: 'Le ticket modérateur, c\'est :', c: ['La part remboursée par l\'Assurance maladie', 'La part qui reste à la charge de l\'assuré après remboursement', 'Un bon de transport', 'Le prix d\'une journée d\'hôpital'], r: 1, e: 'Il peut être pris en charge par la complémentaire santé (mutuelle).' }
  ]
});

IFSI.services.push({
  id: 'c2-environnement', domaine: 'C', code: 'UE C.2', ue: 'Santé environnementale et transition écologique',
  nom: 'Santé environnementale', lieu: 'Jardin thérapeutique', icone: '🌱', couleur: '#52b788',
  fiche: [
    '« Une seule santé » (One Health) : santé humaine, santé animale et santé des écosystèmes sont liées.',
    'Exposome : l\'ensemble des expositions (air, eau, alimentation, bruit, produits chimiques, mode de vie) subies tout au long de la vie.',
    'Perturbateurs endocriniens : substances qui dérèglent le système hormonal (certains plastiques, pesticides, cosmétiques).',
    'Les 1 000 premiers jours (de la conception aux 2 ans) : période où l\'on est le plus sensible aux expositions.',
    'Canicule : personnes âgées, nourrissons, malades chroniques et personnes isolées sont les plus fragiles.',
    'Air intérieur : aérer au moins 10 minutes par jour, même en hiver.',
    'Le secteur de la santé représente environ 8 % des émissions de gaz à effet de serre en France.',
    'Soins écoresponsables : même qualité et même sécurité, avec moins de gaspillage. Ne mettre en DASRI que ce qui est vraiment à risque infectieux.',
    'PNSE = Plan national santé environnement.'
  ],
  questions: [
    { t: 'qcm', q: 'Que signifie l\'approche « Une seule santé » (One Health) ?', c: ['Un seul médecin par patient', 'La santé humaine, la santé animale et celle des écosystèmes sont liées', 'Un seul dossier médical par personne', 'Un seul vaccin pour toutes les maladies'], r: 1, e: 'Beaucoup de maladies émergentes viennent de l\'animal ou de l\'environnement : on ne peut pas penser la santé humaine isolément.' },
    { t: 'qcm', q: 'Un perturbateur endocrinien est une substance qui :', c: ['Détruit les globules rouges', 'Dérègle le fonctionnement du système hormonal', 'Provoque uniquement des allergies', 'Bloque la digestion'], r: 1, e: 'On en trouve dans certains plastiques, pesticides ou cosmétiques. Les femmes enceintes et les jeunes enfants y sont les plus sensibles.' },
    { t: 'qcm', q: 'L\'exposome désigne :', c: ['L\'ensemble des gènes d\'une personne', 'L\'ensemble des expositions environnementales subies tout au long de la vie', 'La liste des vaccins reçus', 'Une maladie de peau liée au soleil'], r: 1, e: 'Air, eau, alimentation, bruit, produits chimiques, conditions de vie et de travail : il complète le génome.' },
    { t: 'qcm', q: 'Quelle part des émissions de gaz à effet de serre de la France vient du secteur de la santé ?', c: ['Moins de 1 %', 'Environ 8 %', 'Environ 25 %', 'Plus de 40 %'], r: 1, e: 'Environ 8 %, surtout à cause des médicaments et des dispositifs médicaux : d\'où l\'intérêt des soins écoresponsables.' },
    { t: 'vf', q: 'Par précaution, il vaut mieux jeter tous les déchets de soins dans la filière DASRI.', r: false, e: 'Seuls les déchets à risque infectieux y vont. La filière DASRI coûte cher et pollue davantage : bien trier est un geste écoresponsable.' },
    { t: 'multi', q: 'Qui est particulièrement fragile pendant une canicule ?', c: ['Les personnes âgées', 'Les nourrissons', 'Les malades chroniques', 'Les personnes isolées', 'Personne, si on boit un peu d\'eau'], r: [0, 1, 2, 3], e: 'Ces personnes régulent moins bien leur température ou ne peuvent pas se protéger seules.' },
    { t: 'qcm', q: 'Combien de temps faut-il aérer un logement chaque jour ?', c: ['Jamais en hiver', 'Au moins 10 minutes, même en hiver', 'Une heure minimum', 'Seulement quand ça sent mauvais'], r: 1, e: 'L\'air intérieur est souvent plus pollué que l\'air extérieur : produits ménagers, tabac, moisissures, meubles.' },
    { t: 'qcm', q: 'Que signifie PNSE ?', c: ['Plan national santé environnement', 'Programme de nutrition et de santé des enfants', 'Protocole national de soins d\'urgence', 'Pôle numérique de santé européen'], r: 0, e: 'C\'est le plan qui fixe les priorités de la France en santé environnementale.' },
    { t: 'qcm', q: 'À quoi correspond la période des « 1 000 premiers jours » ?', c: ['Les trois premières années d\'école', 'De la conception aux 2 ans de l\'enfant', 'Les 1 000 jours après un diagnostic', 'La durée des études d\'infirmier'], r: 1, e: 'C\'est une période de grande sensibilité aux expositions, déterminante pour la santé future.' },
    { t: 'qcm', q: 'Un soin écoresponsable, c\'est un soin :', c: ['Moins sûr mais moins cher', 'Qui garde la même qualité et la même sécurité, avec moins d\'impact sur l\'environnement', 'Réalisé sans matériel à usage unique', 'Réservé aux établissements neufs'], r: 1, e: 'On évite le gaspillage (matériel ouvert et non utilisé, examens inutiles) sans jamais sacrifier la sécurité du patient.' },
    { t: 'multi', q: 'Quels effets du changement climatique touchent la santé ?', c: ['Des canicules plus fréquentes', 'L\'extension des maladies transmises par les moustiques', 'Des allergies aux pollens plus longues', 'La baisse du niveau des mers'], r: [0, 1, 2], e: 'Le niveau des mers monte, il ne baisse pas. Le moustique tigre s\'installe désormais dans une grande partie de la France.' }
  ]
});
