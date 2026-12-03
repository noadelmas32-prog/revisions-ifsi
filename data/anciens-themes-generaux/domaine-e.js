/* DOMAINE E — référentiel infirmier 2026 (arrêté du 20 février 2026). Un bloc par thème. */
window.IFSI = window.IFSI || { services: [] };

IFSI.services.push({
  id: 'e1-recherche', domaine: 'E', code: 'UE E.1', ue: 'Recherche, méthodes, analyse critique et données probantes',
  nom: 'Démarche scientifique et données probantes', lieu: 'Bibliothèque', icone: '📚', couleur: '#8338ec',
  fiche: [
    'Pratique fondée sur les données probantes : meilleures données de la recherche + expérience du soignant + préférences du patient.',
    'Démarche scientifique : observation, hypothèse, expérimentation, résultats, communication.',
    'Question PICO : Population, Intervention, Comparaison, résultat attendu (Outcome).',
    'Bases documentaires : PubMed (biomédical), Cochrane (revues systématiques), CINAHL (soins infirmiers), Cairn (sciences humaines).',
    'Niveaux de preuve : la méta-analyse d\'essais contrôlés randomisés est au sommet ; l\'avis d\'expert est en bas.',
    'Essai contrôlé randomisé : les participants sont répartis au hasard entre les groupes.',
    'Recherche quantitative : mesurer, compter. Recherche qualitative : comprendre un vécu (entretiens, observations).',
    'Article scientifique : Introduction, Méthodes, Résultats, Discussion. Il est relu par des pairs avant publication.',
    'Toute recherche sur des personnes : information, consentement et avis d\'un comité de protection des personnes (CPP).',
    'Toujours citer ses sources : recopier sans citer est un plagiat.'
  ],
  questions: [
    { t: 'multi', q: 'Sur quoi repose une pratique fondée sur les données probantes ?', c: ['Les meilleures données de la recherche', 'L\'expérience clinique du soignant', 'Les préférences du patient', 'Les habitudes du service'], r: [0, 1, 2], e: '« On a toujours fait comme ça » n\'est pas une preuve : les trois piliers sont la recherche, l\'expertise et le patient.' },
    { t: 'qcm', q: 'Que signifie le P de la question PICO ?', c: ['Protocole', 'Population (ou patient)', 'Prescription', 'Preuve'], r: 1, e: 'Population, Intervention, Comparaison, Outcome (résultat) : PICO aide à formuler une question de recherche précise.' },
    { t: 'qcm', q: 'PubMed est :', c: ['Un logiciel de prescription', 'Une base de données d\'articles scientifiques biomédicaux', 'Un réseau social de soignants', 'Un dictionnaire des médicaments'], r: 1, e: 'C\'est la principale base bibliographique biomédicale, en accès libre.' },
    { t: 'qcm', q: 'Quel type d\'étude apporte le plus haut niveau de preuve ?', c: ['L\'avis d\'un expert', 'L\'étude d\'un seul cas', 'La méta-analyse d\'essais contrôlés randomisés', 'Le témoignage d\'un patient'], r: 2, e: 'Elle rassemble les résultats de plusieurs essais de bonne qualité. L\'avis d\'expert est le niveau le plus faible.' },
    { t: 'qcm', q: 'Dans un essai « randomisé », les participants sont :', c: ['Choisis par le médecin', 'Répartis au hasard entre les groupes', 'Tous traités de la même façon', 'Volontaires pour le nouveau traitement uniquement'], r: 1, e: 'Le tirage au sort rend les groupes comparables : la différence observée vient alors du traitement.' },
    { t: 'qcm', q: 'La « lecture par les pairs » d\'un article, c\'est :', c: ['Sa lecture par deux étudiants', 'Son évaluation par d\'autres chercheurs du domaine avant publication', 'Sa traduction en anglais', 'Sa lecture par les patients'], r: 1, e: 'Des spécialistes indépendants vérifient la méthode et les résultats : c\'est un gage de sérieux, pas une garantie absolue.' },
    { t: 'qcm', q: 'Que signifie CPP dans la recherche en santé ?', c: ['Centre de prévention primaire', 'Comité de protection des personnes', 'Conseil des professions paramédicales', 'Contrôle des pratiques professionnelles'], r: 1, e: 'Son avis favorable est obligatoire avant une recherche impliquant la personne humaine.' },
    { t: 'qcm', q: 'Quel est le plan classique d\'un article scientifique ?', c: ['Titre, Résumé, Conclusion', 'Introduction, Méthodes, Résultats, Discussion', 'Problème, Solution, Budget', 'Thèse, Antithèse, Synthèse'], r: 1, e: 'On parle de plan IMRaD (Introduction, Methods, Results and Discussion).' },
    { t: 'qcm', q: 'Une recherche qualitative cherche surtout à :', c: ['Mesurer un effet avec des chiffres', 'Comprendre le vécu des personnes, par des entretiens ou des observations', 'Tester un médicament', 'Calculer un coût'], r: 1, e: 'Elle explore le sens et l\'expérience. La recherche quantitative, elle, mesure et compare des chiffres.' },
    { t: 'vf', q: 'Recopier un passage dans un travail écrit sans citer sa source est un plagiat.', r: true, e: 'Même pour quelques phrases. On cite toujours l\'auteur, et on met les passages repris entre guillemets.' },
    { t: 'qcm', q: 'La collaboration Cochrane est connue pour :', c: ['Ses revues systématiques de la littérature', 'Ses cours d\'anatomie', 'Ses recommandations vaccinales', 'Ses logiciels de planning'], r: 0, e: 'Une revue systématique recense et analyse toutes les études sérieuses sur une même question.' },
    { t: 'qcm', q: 'Dans la démarche scientifique, une hypothèse est :', c: ['Une vérité démontrée', 'Une réponse provisoire, à vérifier', 'Un résultat chiffré', 'La conclusion de l\'article'], r: 1, e: 'On la met à l\'épreuve par l\'expérimentation ou l\'enquête : elle peut être confirmée ou rejetée.' }
  ]
});
