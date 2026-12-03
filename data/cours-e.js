/* UE E.1 et E.3 — thèmes écrits à partir des cours de l'IFSI (semestre 1, promo 2026-2029). */
window.IFSI = window.IFSI || { services: [] };

IFSI.services.push({
  id: 'c-e1-recherche', domaine: 'E', code: 'UE E.1', ue: 'Recherche, méthodes, analyse critique et données probantes', cours: true,
  nom: 'Recherche, articles scientifiques et données probantes', lieu: 'Bibliothèque', icone: '📚', couleur: '#8338ec',
  sources: ['CM Stratégie de recherche', 'CM Articles scientifiques', 'TD Données probantes et RBPP', 'Glossaire des termes liés à la recherche'],
  fiche: [
    'La recherche en sciences infirmières sert à explorer, décrire, expliquer, influencer.',
    'Méthodes quantitatives : mesure mathématique, déduction, généralisation. Qualitatives : unités de sens, induction, exhaustivité. Mixtes : les deux.',
    'Evidence-Based Nursing : expertise clinique de l\'infirmier + valeurs et préférences du patient + meilleures données de la recherche. S\'il en manque une, la pratique n\'est pas fondée sur les preuves.',
    '30 à 40 % des patients reçoivent des soins scientifiquement inappropriés ; 20 à 25 % des soins ne sont pas nécessaires, voire dangereux (Grol, 2003).',
    'Article scientifique : support de la preuve, structure IMRaD (Introduction, Méthode, Résultats, Discussion et conclusion). Article professionnel : une réflexion, sans valeur de preuve.',
    'Résultats : présentés sans interprétation. Discussion : dialogue avec les autres recherches, convergences et divergences ; la conclusion donne forces, limites et ouverture.',
    'Pour repérer un article : son titre, son premier auteur, la revue, son DOI (identifiant numérique d\'objet).',
    'Donnée probante : donnée analysée scientifiquement et validée par les pairs ; elle ne s\'extrait que d\'un article scientifique.',
    'Revue de la littérature : synthèse des données probantes à partir d\'une question de recherche. À l\'IFSI : revue narrative de 6 à 8 articles au minimum.',
    'Étapes : problématique, question de recherche (PICO), mots-clés et descripteurs, requête sur les bases de données, sélection (diagramme de flux), synthèse, préconisations, forces et limites.',
    'Recommandations de bonne pratique (« règles de l\'art ») : fondées sur les données probantes, c\'est du « droit souple ». Depuis 2025, la loi demande à l\'infirmier d\'exploiter les données probantes.',
    'Causalité (critères de Bradford Hill) : force, stabilité, spécificité, la cause précède l\'effet, relation dose-effet, plausibilité, cohérence, preuve expérimentale.'
  ],
  questions: [
    { t: 'multi', q: 'À quoi sert la recherche en sciences infirmières ?', c: ['Explorer', 'Décrire', 'Expliquer', 'Influencer', 'Remplacer la pratique'], r: [0, 1, 2, 3], e: 'Avec un but : améliorer la santé et le bien-être des personnes, des familles et des communautés.' },
    { t: 'qcm', q: 'Qu\'est-ce qui caractérise une méthode quantitative ?', c: ['Les unités de sens et l\'induction', 'La mesure mathématique, la déduction et la généralisation des résultats', 'Les entretiens libres uniquement', 'L\'absence de chiffres'], r: 1, e: 'Les méthodes qualitatives travaillent sur des unités de sens, par induction ; les méthodes mixtes couplent les deux.' },
    { t: 'multi', q: 'Quels sont les trois éléments indissociables de l\'Evidence-Based Nursing ?', c: ['L\'expertise clinique de l\'infirmier', 'Les valeurs et préférences du patient', 'Les meilleures données issues de la recherche', 'Les habitudes du service'], r: [0, 1, 2], e: 'S\'il manque l\'une de ces trois conditions, la pratique n\'est pas fondée sur les preuves.' },
    { t: 'qcm', q: 'Selon Grol (2003), quelle part des patients reçoit des soins scientifiquement inappropriés ?', c: ['1 à 2 %', '5 à 10 %', '30 à 40 %', '90 %'], r: 2, e: 'Et 20 à 25 % des soins prodigués ne sont pas nécessaires, voire potentiellement dangereux.' },
    { t: 'qcm', q: 'Quelle différence entre un article scientifique et un article professionnel ?', c: ['Aucune', 'L\'article scientifique porte la preuve issue d\'une recherche ; l\'article professionnel est une réflexion sans valeur de preuve', 'L\'article professionnel est plus fiable', 'L\'article scientifique est toujours en anglais'], r: 1, e: 'Attention : un article scientifique n\'est pas forcément une preuve solide, d\'où la lecture critique.' },
    { t: 'qcm', q: 'Que signifie IMRaD ?', c: ['Introduction, Méthode, Résultats, Discussion', 'Idée, Mesure, Réponse, Décision', 'Introduction, Matériel, Rapport, Débat', 'Information, Mots-clés, Résumé, Données'], r: 0, e: 'C\'est le standard international de rédaction d\'un article scientifique.' },
    { t: 'qcm', q: 'Dans quelle partie d\'un article les résultats sont-ils interprétés ?', c: ['L\'introduction', 'La méthode', 'Les résultats', 'La discussion'], r: 3, e: 'Les résultats sont présentés sans aucune interprétation ; la discussion les confronte aux autres recherches.' },
    { t: 'multi', q: 'Quels éléments permettent de repérer un article scientifique ?', c: ['Son titre', 'Son premier auteur', 'La revue qui le publie', 'Son DOI', 'Le nombre de photos'], r: [0, 1, 2, 3], e: 'Le DOI est l\'identifiant numérique d\'objet : un lien internet stable vers l\'article.' },
    { t: 'qcm', q: 'Qu\'est-ce qu\'une donnée probante ?', c: ['Une opinion d\'expert', 'Une donnée analysée scientifiquement et validée par les pairs', 'Un témoignage de patient', 'Une habitude de service'], r: 1, e: 'Elle ne peut être extraite que d\'un article scientifique. Ce peut être un nombre ou une « unité de sens ».' },
    { t: 'qcm', q: 'Quel type de revue de la littérature te sera demandé à l\'IFSI ?', c: ['Une revue systématique', 'Une revue narrative, à partir de 6 à 8 articles au minimum', 'Une revue parapluie', 'Une méta-analyse'], r: 1, e: 'Les revues systématiques, scoping et parapluie existent, mais leurs méthodes dépassent le niveau licence.' },
    { t: 'qcm', q: 'Quel outil sert à structurer une question de recherche clinique ?', c: ['La méthode PICO', 'La règle des 5 B', 'Le score de Glasgow', 'Le modèle de Bouchon'], r: 0, e: 'On en déduit ensuite les mots-clés et les descripteurs, en français puis en anglais.' },
    { t: 'qcm', q: 'À quoi sert un diagramme de flux dans une revue de la littérature ?', c: ['À calculer un débit', 'À montrer comment les articles ont été sélectionnés', 'À dessiner le service', 'À classer les patients'], r: 1, e: 'Il accompagne l\'équation de recherche, les bases de données et les critères d\'inclusion.' },
    { t: 'qcm', q: 'Qu\'est-ce qu\'une recommandation de bonne pratique professionnelle ?', c: ['Un ordre du médecin', 'Une proposition fondée sur les données probantes pour aider à choisir les soins les plus appropriés', 'Une tradition du service', 'Un article de magazine'], r: 1, e: 'On parle aussi de « règles de l\'art ». C\'est un instrument de droit souple, et s\'en écarter fait courir un risque important.' },
    { t: 'vf', q: 'Depuis 2025, la loi demande à l\'infirmier d\'exploiter les données probantes dans sa pratique.', r: true, e: '« Exploiter les données probantes dans la pratique professionnelle et concourir à la recherche, notamment dans le domaine des sciences infirmières. »' },
    { t: 'multi', q: 'Lesquels sont des critères de causalité de Bradford Hill ?', c: ['La cause précède toujours l\'effet', 'La relation dose-effet', 'La plausibilité', 'La force de l\'association', 'La notoriété de l\'auteur'], r: [0, 1, 2, 3], e: 'Avec la stabilité, la spécificité, la cohérence et la preuve expérimentale. Une corrélation ne suffit pas à prouver une causalité.' },
    { t: 'vf', q: 'Un article professionnel peut servir de preuve scientifique.', r: false, e: 'Il n\'a aucune valeur de preuve : seul l\'article scientifique est la base de la construction de la preuve.' }
  ]
});

IFSI.services.push({
  id: 'c-e3-methodes', domaine: 'E', code: 'UE E.3', ue: 'Méthodes de travail et aide à la réussite', cours: true,
  nom: 'Méthodes de travail : objectifs, résumé, sources, IA', lieu: 'Salle de travail', icone: '📝', couleur: '#6a4c93',
  sources: ['Objectifs et méthode SMART', 'Analyse de situation et analyse de pratique', 'Esprit critique et recherche documentaire', 'Normes APA', 'Introduction à l\'IA', 'Méthodologie du résumé de texte'],
  fiche: [
    'Objectif = but précis à atteindre. Outils : méthode SMART, formule de Mager, taxonomie de Bloom (choisir un verbe d\'action).',
    'Verbes d\'action : cognitif (identifier, expliquer), gestuel (réaliser, exécuter), affectif (s\'impliquer, respecter).',
    'Exemple : « D\'ici 2 semaines, je serai capable de réaliser seule la toilette complète au lit d\'un patient semi-autonome. »',
    'Analyse de pratique professionnelle : comprendre et analyser une situation vécue pour améliorer sa pratique ; « une mise à distance de l\'agir » (Altet).',
    'Cycle réflexif de Gibbs (1988) : six temps pour tirer d\'une expérience des apprentissages et un plan d\'action.',
    'Esprit critique : capacité à évaluer une information avant de se faire une opinion. Vérifier l\'auteur, le site, la date, les références, la structure et le style.',
    'Plagiat : prendre les mots ou les idées d\'autrui et dire que ce sont les nôtres. La bibliographie liste les textes consultés et cités.',
    'Normes APA : dans le texte (Auteur, année) ; en bibliographie : Auteur, A. (année). Titre. Éditeur ou revue.',
    'Résumé : reformulation concise et fidèle, sans commentaire ni interprétation. Ce n\'est ni un copier-coller de citations ni une paraphrase.',
    'Qualités d\'un résumé : fidélité, concision, clarté, cohérence, objectivité.',
    'IA générative : autorisée seulement en appui (relecture, clarification, structuration). Le contenu et les analyses restent personnels. Tout usage se déclare (outil, finalité, type d\'aide).',
    'L\'étudiant vérifie ce que dit l\'IA. Produire son contenu avec l\'IA peut être considéré comme un plagiat et sanctionné.'
  ],
  questions: [
    { t: 'qcm', q: 'Quel outil aide à formuler un objectif de stage ?', c: ['La méthode SMART', 'Le score de Glasgow', 'La règle des 9', 'Le modèle de Shannon'], r: 0, e: 'Avec la formule de Mager et la taxonomie de Bloom pour choisir le verbe d\'action.' },
    { t: 'qcm', q: 'À quoi sert la taxonomie de Bloom dans la rédaction d\'un objectif ?', c: ['À choisir un verbe d\'action', 'À calculer une dose', 'À classer les patients', 'À noter les étudiants'], r: 0, e: 'Cognitif : identifier, expliquer. Gestuel : réaliser, exécuter. Affectif : s\'impliquer, respecter.' },
    { t: 'qcm', q: 'Quel objectif de stage est bien formulé ?', c: ['M\'améliorer en soins', 'D\'ici 2 semaines, je serai capable de réaliser seule la toilette complète au lit d\'un patient semi-autonome', 'Voir des toilettes', 'Être à l\'aise'], r: 1, e: 'Un délai, un verbe d\'action, un résultat précis et vérifiable.' },
    { t: 'qcm', q: '« Réaliser » et « exécuter » sont des verbes du domaine :', c: ['Cognitif', 'Gestuel', 'Affectif', 'Juridique'], r: 1, e: 'Gestuel : réaliser, exécuter, manipuler.' },
    { t: 'qcm', q: 'Qu\'est-ce que l\'analyse de pratique professionnelle ?', c: ['Un contrôle par le cadre', 'Une méthode pour comprendre et analyser une situation vécue afin d\'améliorer sa pratique', 'Un résumé de cours', 'Une évaluation notée par les patients'], r: 1, e: '« Une mise à distance de l\'agir et un détour réflexif sur des actes professionnels » (Altet, 2000).' },
    { t: 'qcm', q: 'Combien de temps compte le cycle réflexif de Gibbs ?', c: ['2', '4', '6', '10'], r: 2, e: 'Six temps pour revenir sur une expérience et en tirer des apprentissages et un plan d\'action.' },
    { t: 'multi', q: 'Que vérifier pour juger la fiabilité d\'une information trouvée sur internet ?', c: ['L\'auteur et sa compétence', 'À qui appartient le site et ses objectifs', 'La date de publication', 'Les références citées', 'Le nombre de « j\'aime »'], r: [0, 1, 2, 3], e: 'Ainsi que la structure et le style : qualité de l\'expression, cohérence.' },
    { t: 'qcm', q: 'Qu\'est-ce que le plagiat ?', c: ['Citer un auteur entre guillemets', 'Prendre les mots ou les idées d\'autrui et dire que ce sont les nôtres', 'Résumer un texte en citant sa source', 'Lire un article'], r: 1, e: 'La bibliographie permet au lecteur de retrouver les textes consultés et montre le respect dû aux auteurs.' },
    { t: 'qcm', q: 'Comment cite-t-on une source dans le texte selon les normes APA ?', c: ['[1]', '(Auteur, année)', 'En note de bas de page uniquement', 'Avec le titre complet'], r: 1, e: 'Par exemple (Maman, 2023), ou (Maman, 2023, p. 1) pour une citation exacte.' },
    { t: 'multi', q: 'Quelles sont les qualités d\'un bon résumé ?', c: ['La fidélité', 'La concision', 'La clarté', 'L\'objectivité', 'Le commentaire personnel'], r: [0, 1, 2, 3], e: 'Et la cohérence. Un résumé ne comporte ni commentaire personnel ni interprétation.' },
    { t: 'vf', q: 'Un bon résumé est une suite de citations copiées et mises bout à bout.', r: false, e: 'C\'est une reformulation concise et fidèle, qui se comprend seule. Ni copier-coller, ni longue paraphrase.' },
    { t: 'qcm', q: 'Quel type de résumé ajoute une évaluation critique du texte ?', c: ['Informatif', 'Analytique', 'Indicatif', 'Structuré'], r: 1, e: 'Informatif : tout l\'essentiel. Indicatif : un aperçu général. Structuré : selon un plan fixe.' },
    { t: 'multi', q: 'Pour quoi le règlement autorise-t-il l\'IA générative ?', c: ['La relecture', 'La clarification du langage', 'L\'aide à la structuration', 'La rédaction de l\'analyse clinique à ta place'], r: [0, 1, 2], e: 'Uniquement à titre d\'appui : le contenu, les raisonnements et les analyses restent l\'expression personnelle de l\'étudiant.' },
    { t: 'qcm', q: 'Si tu utilises une IA pour un travail, que dois-tu faire ?', c: ['Ne rien dire', 'Le déclarer à la fin du travail : outil, finalité, type d\'aide', 'Le signaler à l\'oral seulement', 'Supprimer l\'historique'], r: 1, e: 'Les travaux sont analysés par un outil de détection, et tu restes responsable de vérifier ce que dit l\'IA.' },
    { t: 'vf', q: 'Faire produire le contenu de son travail par une IA peut être considéré comme un plagiat.', r: true, e: 'C\'est contourner les exigences pédagogiques : cela peut être sanctionné.' }
  ]
});
