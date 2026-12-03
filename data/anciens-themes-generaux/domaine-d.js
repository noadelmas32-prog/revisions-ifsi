/* DOMAINE D — référentiel infirmier 2026 (arrêté du 20 février 2026). Un bloc par thème. */
window.IFSI = window.IFSI || { services: [] };

IFSI.services.push({
  id: 'ue-4-2', domaine: 'D', code: 'UE D.1', ue: 'Savoir-être, communication professionnelle et leadership',
  nom: 'Communication et relation de soin', lieu: 'Salon des familles', icone: '💬', couleur: '#ef476f',
  fiche: [
    'Relation d\'aide selon Carl Rogers : empathie, congruence (authenticité), considération positive inconditionnelle (non-jugement).',
    'Empathie = comprendre ce que ressent l\'autre sans le vivre à sa place. Différent de la sympathie.',
    'Écoute active : questions ouvertes, reformulation, respect des silences.',
    'Question ouverte : « Comment vous sentez-vous ? ». Question fermée : réponse par oui ou non.',
    'Le non-verbal (regard, posture, ton, distance) porte une grande partie du message.',
    'Proxémie (Hall) : distance intime (moins de 45 cm), personnelle, sociale, publique. Le soin entre souvent dans la distance intime : prévenir, demander l\'accord.'
  ],
  questions: [
    { t: 'qcm', q: 'Quel psychologue a théorisé la relation d\'aide centrée sur la personne ?', c: ['Sigmund Freud', 'Carl Rogers', 'Jean Piaget', 'Abraham Maslow'], r: 1, e: 'Carl Rogers. Maslow, c\'est la pyramide des besoins.' },
    { t: 'qcm', q: 'L\'empathie, c\'est :', c: ['Ressentir exactement la même chose que le patient', 'Comprendre ce que ressent le patient, sans se confondre avec lui', 'Donner des conseils', 'Rassurer à tout prix'], r: 1, e: 'On perçoit le vécu de l\'autre « comme si » on était à sa place, sans jamais perdre le « comme si ».' },
    { t: 'qcm', q: 'Laquelle de ces questions est une question ouverte ?', c: ['Avez-vous mal ?', 'Avez-vous bien dormi ?', 'Comment vivez-vous cette hospitalisation ?', 'Voulez-vous un verre d\'eau ?'], r: 2, e: 'Elle invite le patient à s\'exprimer librement, au lieu de répondre par oui ou non.' },
    { t: 'qcm', q: 'Reformuler, c\'est :', c: ['Corriger les erreurs du patient', 'Redire avec d\'autres mots ce que le patient vient d\'exprimer', 'Changer de sujet', 'Donner son avis'], r: 1, e: 'Le patient se sent entendu et peut préciser ou corriger ce qu\'il a voulu dire.' },
    { t: 'multi', q: 'Quelles sont les attitudes de la relation d\'aide selon Rogers ?', c: ['L\'empathie', 'La congruence', 'La considération positive inconditionnelle', 'Le jugement'], r: [0, 1, 2], e: 'Empathie, authenticité, accueil sans jugement.' },
    { t: 'qcm', q: 'La proxémie, décrite par Edward T. Hall, étudie :', c: ['Les distances entre les personnes', 'Le ton de la voix', 'Les expressions du visage', 'Le choix des mots'], r: 0, e: 'Quatre distances : intime, personnelle, sociale, publique.' },
    { t: 'vf', q: 'Le non-verbal (regard, posture, ton de la voix) porte une grande partie du message.', r: true, e: 'Un geste ou un regard peut contredire les mots : le patient y est très sensible.' },
    { t: 'qcm', q: 'Une patiente se met à pleurer pendant un soin. Quelle attitude adoptes-tu ?', c: ['Tu changes de sujet pour la distraire', 'Tu lui dis que ce n\'est rien', 'Tu t\'assois près d\'elle, tu restes disponible et tu respectes son silence', 'Tu sors pour la laisser tranquille'], r: 2, e: 'Présence, écoute et respect du silence : on accueille l\'émotion sans la minimiser.' },
    { t: 'qcm', q: 'La congruence du soignant, c\'est :', c: ['Être d\'accord avec le patient', 'Être authentique : accord entre ce qu\'il ressent, pense et exprime', 'Garder ses distances', 'Parler le même langage que le médecin'], r: 1, e: 'Le soignant ne joue pas un rôle : il est vrai dans la relation.' },
    { t: 'qcm', q: 'La distance intime correspond à moins de :', c: ['45 cm', '1,20 m', '3,60 m', '7 m'], r: 0, e: 'Moins de 45 cm : c\'est la distance de beaucoup de soins, d\'où l\'importance de prévenir et de demander l\'accord.' }
  ]
});

IFSI.services.push({
  id: 'd4-numerique', domaine: 'D', code: 'UE D.4', ue: 'Numérique en santé',
  nom: 'Numérique en santé', lieu: 'Salle informatique', icone: '💻', couleur: '#4361ee',
  fiche: [
    'Une donnée de santé est une donnée personnelle sensible, protégée par le RGPD. En France, la CNIL contrôle.',
    'Identité nationale de santé (INS) : identifiant unique et pérenne de chaque usager, pour ranger ses données au bon nom.',
    'Mon espace santé : espace numérique du patient, qui contient son dossier médical partagé (DMP).',
    'MSSanté : messageries sécurisées pour échanger des données de santé entre professionnels. Jamais par messagerie grand public.',
    'Télésanté : téléconsultation (médecin), télésoin (pharmacien ou auxiliaire médical, dont l\'infirmier), téléexpertise (avis entre professionnels), télésurveillance.',
    'Cybersécurité : mot de passe long, unique et personnel ; session verrouillée dès qu\'on s\'éloigne ; identifiants jamais prêtés.',
    'Hameçonnage : faux message qui imite un organisme pour voler des identifiants. On ne clique pas, on signale.',
    'Jamais de photo de patient sur son téléphone personnel.'
  ],
  questions: [
    { t: 'qcm', q: 'Que signifie RGPD ?', c: ['Règlement général sur la protection des données', 'Registre de gestion des patients à domicile', 'Règle de garde des professionnels diplômés', 'Réseau général des pharmacies de district'], r: 0, e: 'Ce règlement européen, appliqué depuis 2018, encadre toutes les données personnelles, dont les données de santé.' },
    { t: 'qcm', q: 'Quelle autorité contrôle la protection des données personnelles en France ?', c: ['La HAS', 'La CNIL', 'L\'ARS', 'L\'Ordre des infirmiers'], r: 1, e: 'La Commission nationale de l\'informatique et des libertés.' },
    { t: 'qcm', q: 'Que contient « Mon espace santé » ?', c: ['Le planning des soignants', 'Le dossier médical partagé du patient', 'Les fiches de paie', 'Les protocoles du service'], r: 1, e: 'Le patient y retrouve ses documents de santé et choisit quels professionnels peuvent les consulter.' },
    { t: 'qcm', q: 'Le télésoin, c\'est :', c: ['Une consultation à distance avec un médecin', 'Un soin à distance réalisé par un pharmacien ou un auxiliaire médical', 'Un avis demandé par un professionnel à un autre', 'La surveillance d\'un appareil à distance'], r: 1, e: 'L\'infirmier peut faire du télésoin. Avec un médecin, on parle de téléconsultation.' },
    { t: 'vf', q: 'Tu peux prêter tes identifiants à une autre étudiante pour gagner du temps.', r: false, e: 'Les identifiants sont strictement personnels : tout ce qui est fait avec ton compte engage ta responsabilité.' },
    { t: 'qcm', q: 'Le hameçonnage (phishing), c\'est :', c: ['Une panne du réseau', 'Un message frauduleux qui imite un organisme pour voler des identifiants', 'Une sauvegarde automatique', 'Un logiciel de prescription'], r: 1, e: 'On ne clique sur aucun lien, on n\'ouvre pas la pièce jointe et on signale le message.' },
    { t: 'qcm', q: 'Tu quittes le poste informatique du service pour aller voir un patient. Que fais-tu ?', c: ['Tu laisses le dossier ouvert pour gagner du temps', 'Tu verrouilles ta session', 'Tu éteins l\'écran seulement', 'Tu donnes ton mot de passe à un collègue'], r: 1, e: 'Une session ouverte laisse n\'importe qui lire ou modifier des dossiers à ton nom.' },
    { t: 'qcm', q: 'Tu reçois un courriel inattendu avec une pièce jointe, qui te demande ton mot de passe. Que fais-tu ?', c: ['Tu ouvres pour vérifier', 'Tu réponds en donnant le mot de passe', 'Tu n\'ouvres rien et tu le signales au service informatique', 'Tu le transfères à toute l\'équipe'], r: 2, e: 'C\'est la conduite à tenir face à une tentative de hameçonnage. Aucun service ne demande un mot de passe par courriel.' },
    { t: 'qcm', q: 'À quoi servent les messageries MSSanté ?', c: ['À commander du matériel', 'À échanger des données de santé de façon sécurisée entre professionnels', 'À prendre rendez-vous pour le patient', 'À discuter entre étudiants'], r: 1, e: 'Les messageries grand public ne sont pas autorisées pour les données de santé.' },
    { t: 'qcm', q: 'L\'identité nationale de santé (INS) sert à :', c: ['Payer les soins', 'Référencer les données de santé d\'un usager avec un identifiant unique', 'Identifier les soignants', 'Remplacer la carte d\'identité'], r: 1, e: 'Elle limite les erreurs d\'identité : c\'est un outil d\'identitovigilance.' },
    { t: 'vf', q: 'Avec l\'accord du patient, tu peux photographier sa plaie avec ton téléphone personnel et l\'envoyer par une messagerie grand public.', r: false, e: 'Même avec son accord : le téléphone personnel et les messageries grand public ne protègent pas les données de santé. On utilise les outils de l\'établissement.' },
    { t: 'multi', q: 'Qu\'est-ce qui fait un bon mot de passe ?', c: ['Il est long', 'Il mélange lettres, chiffres et caractères spéciaux', 'Il est différent pour chaque service', 'Il contient ta date de naissance'], r: [0, 1, 2], e: 'Une information personnelle se devine facilement. Un gestionnaire de mots de passe aide à en avoir un différent partout.' },
    { t: 'qcm', q: 'La téléexpertise, c\'est :', c: ['Un patient qui consulte un médecin à distance', 'Un professionnel qui demande à distance l\'avis d\'un autre professionnel', 'Une formation en ligne', 'La surveillance d\'un pacemaker'], r: 1, e: 'Par exemple, l\'infirmier envoie la photo d\'une plaie, par un outil sécurisé, pour obtenir l\'avis d\'un spécialiste.' }
  ]
});
