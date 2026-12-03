/* UE C.1 — thèmes écrits à partir des cours de l'IFSI (semestre 1, promo 2026-2029). */
window.IFSI = window.IFSI || { services: [] };

IFSI.services.push({
  id: 'c-c1-concepts', domaine: 'C', code: 'UE C.1', ue: 'Santé publique, promotion de la santé et prévention, éducation thérapeutique', cours: true,
  nom: 'Santé publique et promotion de la santé', lieu: 'Centre de prévention', icone: '🌍', couleur: '#3a86ff',
  sources: ['Séance 1 Entrer dans la santé publique', 'Capsule Promotion de la santé', 'Concepts fondateurs'],
  fiche: [
    'Santé : réalité physique, mentale et sociale (OMS), et aussi capacité à s\'adapter et à poursuivre ses projets de vie (Canguilhem).',
    'Santé publique : regard sur la population — décrire l\'état de santé, comprendre ses déterminants, prévenir, protéger, promouvoir.',
    'Démarche communautaire : agir avec une communauté — besoins identifiés avec les personnes, participation aux décisions, ressources locales.',
    '4 verbes : surveiller, protéger, prévenir, promouvoir.',
    'Frise : 1902 première grande loi de santé publique ; 1945-1953 Sécurité sociale puis Code de la santé publique ; 1986 Charte d\'Ottawa ; 2002 droits des malades ; 2004 politique de santé ; 2009 loi HPST (création des ARS) ; 2016 modernisation.',
    'Rapport Lalonde (1974) : 4 types de déterminants — biologie humaine, environnement, habitudes de vie, organisation des soins.',
    'Alma-Ata (1978) : la santé est un droit fondamental ; les inégalités sociales de santé sont inacceptables. Black report (1980) : la position sociale est liée à l\'état de santé.',
    'Promotion de la santé (Ottawa, 1986) : processus qui donne aux personnes et aux communautés la capacité d\'améliorer leur santé et de mieux contrôler ses déterminants.',
    '5 stratégies d\'Ottawa : aptitudes individuelles, politiques publiques saines, réorientation des services de santé, action communautaire, milieux favorables.',
    'Empowerment = pouvoir d\'agir : capacité à prendre des décisions et à exercer un contrôle sur sa vie.',
    'Éducation en santé : aider les personnes et les groupes à adopter des comportements favorables à la santé (connaissances, aptitudes, motivation, confiance).'
  ],
  questions: [
    { t: 'qcm', q: 'Qu\'est-ce qui caractérise la santé publique ?', c: ['Elle soigne un patient à la fois', 'Elle a un regard sur la population : décrire, comprendre, prévenir, protéger, promouvoir', 'Elle ne concerne que les hôpitaux publics', 'Elle remplace le médecin traitant'], r: 1, e: 'Elle change d\'échelle : personne, groupe, population, territoire.' },
    { t: 'qcm', q: 'Qu\'est-ce qu\'une démarche communautaire ?', c: ['Une action décidée par des experts sans la population', 'Une manière d\'agir avec une communauté, qui participe aux décisions', 'Une campagne de publicité', 'Un soin en chambre double'], r: 1, e: 'Les besoins sont identifiés avec les personnes concernées, en mobilisant les ressources locales.' },
    { t: 'multi', q: 'Quels sont les 4 verbes d\'action de la santé publique ?', c: ['Surveiller', 'Protéger', 'Prévenir', 'Promouvoir', 'Prescrire'], r: [0, 1, 2, 3], e: 'Une même action peut mobiliser plusieurs verbes.' },
    { t: 'qcm', q: 'Quelle loi a créé les ARS ?', c: ['La loi de 1902', 'La loi du 4 mars 2002', 'La loi HPST de 2009', 'La loi de 2016'], r: 2, e: 'HPST : hôpital, patients, santé, territoires. Elle organise les politiques de santé à l\'échelle des territoires.' },
    { t: 'qcm', q: 'De quand date la première grande loi française de protection de la santé publique ?', c: ['1789', '1902', '1945', '1986'], r: 1, e: '1902. Puis 1945-1953 : Sécurité sociale et Code de la santé publique.' },
    { t: 'qcm', q: 'Selon la Charte d\'Ottawa, la promotion de la santé est :', c: ['La publicité pour les médicaments', 'Un processus qui donne aux personnes et aux communautés la capacité d\'améliorer leur santé', 'Le dépistage des cancers', 'La vaccination obligatoire'], r: 1, e: 'Et d\'accroître leur contrôle sur les déterminants de la santé (1986).' },
    { t: 'multi', q: 'Quelles sont des stratégies de la Charte d\'Ottawa ?', c: ['Acquérir des aptitudes individuelles', 'Élaborer des politiques publiques saines', 'Renforcer l\'action communautaire', 'Créer des milieux favorables', 'Augmenter le nombre de lits d\'hôpital'], r: [0, 1, 2, 3], e: 'La cinquième : réorienter les services de santé.' },
    { t: 'multi', q: 'Quels déterminants le rapport Lalonde (1974) distingue-t-il ?', c: ['La biologie humaine', 'L\'environnement', 'Les habitudes de vie', 'L\'organisation des soins de santé', 'La chance'], r: [0, 1, 2, 3], e: 'C\'est le premier grand texte à dire que la santé ne dépend pas seulement d\'un agent pathogène.' },
    { t: 'qcm', q: 'Qu\'affirme la déclaration d\'Alma-Ata (1978) ?', c: ['La santé est un droit fondamental de l\'être humain', 'La santé dépend uniquement des gènes', 'Les soins doivent être payants', 'La prévention est inutile'], r: 0, e: 'Elle juge aussi les inégalités sociales de santé inacceptables.' },
    { t: 'qcm', q: 'Que révèle le « Black report » de 1980 ?', c: ['Que le tabac est dangereux', 'Que la position sociale d\'une personne est étroitement liée à son état de santé', 'Que les vaccins sont efficaces', 'Que l\'hôpital coûte cher'], r: 1, e: 'La position sociale détermine la capacité d\'accéder aux ressources nécessaires.' },
    { t: 'qcm', q: 'Que signifie « empowerment » ?', c: ['Le pouvoir du médecin sur le patient', 'La capacité d\'une personne à prendre des décisions et à exercer un contrôle sur sa vie', 'La force physique', 'L\'obéissance aux consignes'], r: 1, e: 'On parle aussi de pouvoir d\'agir, d\'autonomisation.' },
    { t: 'multi', q: 'Quelles sont des conditions préalables à la santé selon la Charte d\'Ottawa ?', c: ['Se loger', 'Accéder à l\'éducation', 'Se nourrir convenablement', 'Disposer d\'un certain revenu', 'Posséder une voiture'], r: [0, 1, 2, 3], e: 'Avec un écosystème stable, la justice sociale et un traitement équitable.' },
    { t: 'qcm', q: 'Dans un quartier, plusieurs jeunes consultent pour anxiété ; les transports sont rares et les loyers élevés. « Transports rares, loyers élevés » : à quel niveau de lecture cela correspond-il ?', c: ['La personne', 'Le groupe', 'Le territoire', 'Aucun'], r: 2, e: 'Personne : symptômes, habitudes. Groupe : fréquence, profils. Territoire : offre, transport, logement. Politiques : organisation, priorités.' },
    { t: 'vf', q: 'Être en bonne santé, c\'est seulement ne pas être malade.', r: false, e: 'La santé est physique, mentale et sociale, et c\'est aussi une capacité à s\'adapter et à poursuivre ses projets de vie.' }
  ]
});

IFSI.services.push({
  id: 'c-c1-indicateurs', domaine: 'C', code: 'UE C.1', ue: 'Santé publique, promotion de la santé et prévention, éducation thérapeutique', cours: true,
  nom: 'Indicateurs et état de santé d\'une population', lieu: 'Observatoire de santé', icone: '📊', couleur: '#4895ef',
  sources: ['CM Indicateurs et état de santé d\'une population', 'Capsule Déterminants et indicateurs'],
  fiche: [
    'Indicateur = donnée mesurable + population définie + période définie. Il sert à décrire, comparer, surveiller, prioriser, agir, évaluer.',
    'Un seul indicateur ne suffit pas : l\'analyse doit être globale.',
    'Variable quantitative : se mesure avec un nombre (âge, poids). Variable qualitative : une catégorie (sexe, groupe sanguin).',
    'Rapport (ratio) : relation entre deux quantités. Proportion : le dénominateur inclut le numérateur, toujours ≤ 1. Taux : inclut le temps.',
    'Catégories : indicateurs démographiques, de mortalité, de morbidité, de handicap et d\'autonomie, de santé perçue.',
    'Pyramide des âges : répartition par sexe et âge à un instant donné, deux histogrammes.',
    'Espérance de vie à la naissance : années qu\'une génération fictive vivrait si la mortalité restait celle de l\'année. Sans incapacité : années sans limitation importante.',
    'Taux de natalité = naissances vivantes ÷ population totale × 1 000. Taux de fécondité = naissances vivantes ÷ femmes de 15 à 49 ans × 1 000.',
    'Taux de mortalité = décès ÷ population totale × 1 000. Mortalité infantile = décès avant 1 an ÷ naissances vivantes × 1 000.',
    'Incidence = nouveaux cas pendant une période (« ce qui entre »). Prévalence = cas présents, anciens et nouveaux (« le stock »).',
    'Pour lire un indicateur : qui ? quoi ? quand ? comment ? comparé à quoi ?'
  ],
  questions: [
    { t: 'multi', q: 'De quoi est fait un indicateur de santé ?', c: ['Une donnée mesurable', 'Une population définie', 'Une période définie', 'Une opinion personnelle'], r: [0, 1, 2], e: 'C\'est une mesure qui permet de décrire, comparer et suivre une situation sanitaire.' },
    { t: 'vf', q: 'Un seul indicateur bien choisi suffit à décrire l\'état de santé d\'une population.', r: false, e: 'L\'analyse doit être globale : démographie, mortalité, morbidité, offre de soins, déterminants.' },
    { t: 'qcm', q: 'Le groupe sanguin est une variable :', c: ['Quantitative', 'Qualitative', 'Temporelle', 'Aléatoire'], r: 1, e: 'Elle décrit une catégorie. L\'âge ou le poids sont des variables quantitatives.' },
    { t: 'qcm', q: 'Qu\'est-ce qu\'une proportion ?', c: ['Un rapport dont le dénominateur inclut le numérateur', 'Une vitesse', 'Un nombre brut', 'Un rapport toujours supérieur à 1'], r: 0, e: 'Exemple : filles ÷ totalité des naissances. Elle est toujours inférieure ou égale à 1 et peut s\'exprimer en %.' },
    { t: 'qcm', q: 'L\'incidence mesure :', c: ['Tous les cas présents', 'Les nouveaux cas pendant une période donnée', 'Les décès', 'Les guérisons'], r: 1, e: 'Incidence = ce qui entre. Elle se rapporte à la population à risque.' },
    { t: 'qcm', q: 'La prévalence mesure :', c: ['Les nouveaux cas seulement', 'Les cas présents à un moment donné, anciens et nouveaux', 'Les naissances', 'Les hospitalisations évitées'], r: 1, e: 'C\'est le « stock » de maladie.' },
    { t: 'qcm', q: 'Comment calcule-t-on le taux de natalité ?', c: ['Naissances vivantes ÷ population totale × 1 000', 'Naissances ÷ femmes de 15 à 49 ans × 1 000', 'Décès ÷ naissances', 'Naissances ÷ décès'], r: 0, e: 'Rapporté aux femmes de 15 à 49 ans, c\'est le taux de fécondité.' },
    { t: 'qcm', q: 'À quelle population rapporte-t-on le taux de fécondité ?', c: ['La population totale', 'Les femmes de 15 à 49 ans', 'Les couples mariés', 'Les enfants de moins d\'un an'], r: 1, e: 'Naissances vivantes ÷ population moyenne de femmes de 15 à 49 ans × 1 000.' },
    { t: 'qcm', q: 'Comment calcule-t-on le taux de mortalité infantile ?', c: ['Décès avant 1 an ÷ naissances vivantes × 1 000', 'Décès avant 18 ans ÷ population totale', 'Décès ÷ population totale × 1 000', 'Naissances ÷ décès avant 1 an'], r: 0, e: 'Il concerne les décès survenus avant l\'âge d\'un an.' },
    { t: 'num', q: 'Dans une ville de 20 000 habitants, 180 personnes sont décédées dans l\'année. Quel est le taux de mortalité pour 1 000 ?', r: 9, u: '‰', e: '180 ÷ 20 000 × 1 000 = 9 pour 1 000.' },
    { t: 'num', q: 'Sur 5 000 naissances vivantes, 20 enfants sont décédés avant 1 an. Quel est le taux de mortalité infantile pour 1 000 ?', r: 4, u: '‰', e: '20 ÷ 5 000 × 1 000 = 4 pour 1 000.' },
    { t: 'qcm', q: 'Que représente la pyramide des âges ?', c: ['Le revenu par âge', 'La répartition de la population par sexe et par âge à un instant donné', 'Le nombre de médecins', 'L\'évolution des décès'], r: 1, e: 'Deux histogrammes, un par sexe, qui reflètent la fécondité, la mortalité et les migrations passées.' },
    { t: 'qcm', q: 'Que mesure l\'espérance de vie sans incapacité ?', c: ['La durée de vie maximale', 'Les années attendues sans limitation importante dans les activités habituelles', 'L\'âge de la retraite', 'L\'âge moyen de la population'], r: 1, e: 'Durée de vie + qualité de vie : c\'est un enjeu de santé publique.' },
    { t: 'multi', q: 'Quelles questions se poser pour lire un indicateur sans se faire piéger ?', c: ['Qui ? (population, âge, sexe, territoire)', 'Quoi ? (définition exacte)', 'Quand ? (période)', 'Comparé à quoi ?', 'Qui l\'a trouvé joli ?'], r: [0, 1, 2, 3], e: 'Et comment : source, méthode, numérateur et dénominateur.' },
    { t: 'qcm', q: 'Pourquoi le nombre brut de décès ne suffit-il pas pour comparer deux territoires ?', c: ['Il est secret', 'Il ne tient pas compte de la taille de la population', 'Il est toujours faux', 'Il change chaque jour'], r: 1, e: 'On utilise un taux : les décès rapportés à la population.' }
  ]
});

IFSI.services.push({
  id: 'c-c1-determinants', domaine: 'C', code: 'UE C.1', ue: 'Santé publique, promotion de la santé et prévention, éducation thérapeutique', cours: true,
  nom: 'Déterminants de santé et niveaux de prévention', lieu: 'Maison de quartier', icone: '🧩', couleur: '#4cc9f0',
  sources: ['Séance 3 Les déterminants de santé', 'Capsule Préventions pour la santé', 'TD Freins et leviers au changement de comportement'],
  fiche: [
    '4 champs de déterminants : caractéristiques individuelles ; milieux de vie (famille, école, travail, logement) ; systèmes (éducation, santé, transport) ; contexte global (politiques, économie, culture, environnement).',
    'Un déterminant n\'agit presque jamais seul : ce sont les combinaisons et les expositions répétées qui comptent.',
    'Toute situation contient des facteurs défavorables ET des facteurs protecteurs (ressources).',
    'Le comportement observé est souvent l\'aboutissement d\'une chaîne de déterminants, pas la preuve d\'un manque de volonté.',
    'On n\'invente pas un déterminant absent de la situation.',
    'Prévention (loi du 4 mars 2002) : éviter l\'apparition, le développement ou l\'aggravation des maladies et accidents.',
    'Classification OMS : primordiale (supprimer les facteurs de risque), primaire (population saine, réduire l\'incidence), secondaire (dépistage, réduire la prévalence), tertiaire (réduire l\'évolution), quaternaire (accompagnement, soins palliatifs).',
    'Exemples : vaccination = primaire ; dépistage du VIH ou des cancers = secondaire ; réadaptation, éducation thérapeutique = tertiaire.',
    'Dépistage : test performant et acceptable, pour une maladie fréquente et grave dont l\'histoire est connue.',
    'Limite de la classification OMS : elle part de la maladie, pas de la santé, et s\'adapte mal aux maladies chroniques.',
    'Accidents de la vie courante : environ la moitié des 40 000 décès par traumatisme chaque année. Violences faites aux femmes : numéro 3919.',
    'Changer un comportement : repérer les freins (individuels, psychologiques, physiologiques, sociaux, environnementaux) ; un levier répond à un frein précis ; réponse non jugeante.'
  ],
  questions: [
    { t: 'multi', q: 'Quels sont les 4 champs de déterminants de santé ?', c: ['Les caractéristiques individuelles', 'Les milieux de vie', 'Les systèmes', 'Le contexte global', 'Le hasard'], r: [0, 1, 2, 3], e: 'Ces champs interagissent : le classement n\'est qu\'un point de départ.' },
    { t: 'qcm', q: 'Le logement et le quartier appartiennent à quel champ ?', c: ['Caractéristiques individuelles', 'Milieux de vie', 'Systèmes', 'Contexte global'], r: 1, e: 'Milieux de vie : famille, études, travail, logement, quartier, entourage.' },
    { t: 'qcm', q: 'Les transports et le système de santé appartiennent à quel champ ?', c: ['Caractéristiques individuelles', 'Milieux de vie', 'Systèmes', 'Contexte global'], r: 2, e: 'Systèmes : éducation, santé, services sociaux, transport, aménagement.' },
    { t: 'vf', q: 'Un déterminant de santé agit le plus souvent seul.', r: false, e: 'Ce sont les combinaisons, les expositions répétées et les ressources disponibles qui donnent sens à une situation.' },
    { t: 'multi', q: 'Amir, 13 ans, adolescent migrant. Lesquels sont des facteurs protecteurs dans sa situation ?', c: ['Le football en club scolaire', 'L\'infirmière scolaire et l\'équipe éducative', 'L\'accompagnement social', 'Le logement temporaire', 'La désinformation sur les vaccins'], r: [0, 1, 2], e: 'Logement temporaire, précarité, barrière de la langue et désinformation sont des facteurs défavorables.' },
    { t: 'qcm', q: 'La mère d\'Amir hésite à le faire vacciner. Comment le cours invite-t-il à lire ce comportement ?', c: ['Comme un manque de volonté', 'Comme l\'aboutissement d\'une chaîne de déterminants : langue, informations contradictoires, confiance fragilisée', 'Comme une faute', 'Comme un choix sans importance'], r: 1, e: 'Leviers : information accessible, médiation, entretien éducatif, temps pour décider.' },
    { t: 'vf', q: 'Quand on analyse une situation, on peut ajouter des déterminants probables même s\'ils ne figurent pas dans les données.', r: false, e: 'On n\'invente pas un déterminant absent de la situation.' },
    { t: 'qcm', q: 'À quel niveau de prévention se situe la vaccination ?', c: ['Primaire', 'Secondaire', 'Tertiaire', 'Quaternaire'], r: 0, e: 'Population saine : on cherche à réduire l\'incidence de la maladie.' },
    { t: 'qcm', q: 'À quel niveau se situe le dépistage ?', c: ['Primaire', 'Secondaire', 'Tertiaire', 'Primordiale'], r: 1, e: 'Population malade sans symptôme : détecter et traiter tôt pour réduire la prévalence.' },
    { t: 'qcm', q: 'L\'éducation thérapeutique d\'un patient atteint de maladie chronique relève de la prévention :', c: ['Primaire', 'Secondaire', 'Tertiaire', 'Primordiale'], r: 2, e: 'Tertiaire : limiter l\'aggravation et les complications chez une personne déjà malade.' },
    { t: 'qcm', q: 'Que vise la prévention quaternaire ?', c: ['Empêcher la maladie d\'apparaître', 'Accompagner l\'invalidité et la fin de vie (soins palliatifs)', 'Dépister plus tôt', 'Vacciner les enfants'], r: 1, e: 'Elle ne vise pas l\'amélioration de la santé mais l\'accompagnement.' },
    { t: 'multi', q: 'À quelles conditions organise-t-on un dépistage ?', c: ['Un test performant et acceptable', 'Une maladie fréquente et grave', 'Une histoire naturelle de la maladie connue', 'Une maladie rare et bénigne'], r: [0, 1, 2], e: 'Le but est une prise en charge précoce chez les personnes à risque.' },
    { t: 'qcm', q: 'Quelle limite le cours reconnaît-il à la classification OMS de la prévention ?', c: ['Elle est trop récente', 'Elle part de la maladie et non de la santé, et s\'adapte mal aux maladies chroniques', 'Elle est interdite en France', 'Elle ne concerne que les enfants'], r: 1, e: 'Exemple : la ceinture de sécurité est difficile à classer.' },
    { t: 'qcm', q: 'Quel numéro permet aux femmes victimes de violences de sortir du silence ?', c: ['15', '114', '3919', '119'], r: 2, e: 'Le 3919, cité dans le cours avec le Grenelle contre les violences faites aux femmes (2019).' },
    { t: 'multi', q: 'Face à une personne qui n\'arrive pas à arrêter de fumer, quelle posture adopter ?', c: ['Repérer ses freins', 'Proposer un levier qui répond à un frein précis', 'Répondre sans jugement', 'Lui dire que c\'est une question de volonté'], r: [0, 1, 2], e: 'On ne réduit pas la situation à la seule volonté : la dépendance physique à la nicotine est un frein physiologique.' }
  ]
});
