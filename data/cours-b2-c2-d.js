/* UE B.2, C.2, D.1 et D.4 — thèmes écrits à partir des cours de l'IFSI (semestre 1, promo 2026-2029). */
window.IFSI = window.IFSI || { services: [] };

IFSI.services.push({
  id: 'c-b2-psycho', domaine: 'B', code: 'UE B.2', ue: 'Sciences humaines et sociales', cours: true,
  nom: 'Psychologie et soins infirmiers', lieu: 'Bureau de la psychologue', icone: '🧩', couleur: '#c77dff',
  sources: ['Séquence 1 Psychologie et soins infirmiers'],
  fiche: [
    'Sciences humaines : disciplines qui étudient l\'être humain, seul et en groupe (pensées, émotions, comportements, relations, culture).',
    'Psychologie : processus mentaux et comportements individuels. Sociologie : groupes humains et structures sociales. Anthropologie : l\'être humain dans sa dimension culturelle.',
    'La psychologie est la science qui étudie les comportements, les processus mentaux et les interactions entre les personnes.',
    'La maladie n\'est pas qu\'un phénomène biologique : c\'est une expérience vécue.',
    'Modèle biopsychosocial de George Engel : articuler les dimensions biologique, psychologique et sociale.',
    '5 domaines : psychologie cognitive, analytique, du développement, sociale, de la santé.',
    'Besoins psychologiques du patient : être entendu et reconnu, être informé, sécurité et contrôle, soutien relationnel, respect de ses valeurs, participer aux décisions.',
    'Méthode : observer, écouter, questionner, reformuler, vérifier la compréhension, réévaluer.',
    'L\'infirmier n\'interprète pas et ne diagnostique pas seul : il observe, écoute, évalue, agit dans son champ et oriente si nécessaire.',
    'La psychologie est au service du soin : elle ne remplace ni l\'expertise clinique ni le travail d\'équipe.'
  ],
  questions: [
    { t: 'qcm', q: 'Qu\'étudie la sociologie ?', c: ['Les processus mentaux d\'un individu', 'Les groupes humains et les structures sociales', 'Les cultures et leurs façons de se soigner', 'Les cellules'], r: 1, e: 'Comment la famille, le travail, le quartier, la classe sociale et les institutions influencent la santé.' },
    { t: 'qcm', q: 'Qu\'étudie l\'anthropologie ?', c: ['L\'être humain dans sa dimension culturelle', 'Les médicaments', 'Les statistiques de santé', 'Le fonctionnement du cerveau'], r: 0, e: 'Comment les cultures définissent la santé, la maladie, le corps, la mort.' },
    { t: 'qcm', q: 'Comment le cours définit-il la psychologie ?', c: ['L\'art de deviner les pensées', 'La science qui étudie les comportements, les processus mentaux et les interactions entre les personnes', 'Une branche de la médecine', 'L\'étude des groupes sociaux'], r: 1, e: 'Comment une personne pense, ressent, agit et entre en relation avec les autres.' },
    { t: 'qcm', q: 'À qui doit-on le modèle biopsychosocial ?', c: ['George Engel', 'Carl Rogers', 'Abraham Maslow', 'Sigmund Freud'], r: 0, e: 'Il articule les dimensions biologique, psychologique et sociale de la maladie.' },
    { t: 'vf', q: 'La maladie est uniquement un phénomène biologique.', r: false, e: 'C\'est aussi une expérience vécue, que chacun interprète selon son histoire, ses émotions et son entourage.' },
    { t: 'multi', q: 'Lesquels sont des domaines de la psychologie ?', c: ['La psychologie cognitive', 'La psychologie du développement', 'La psychologie sociale', 'La psychologie de la santé', 'La psychologie chirurgicale'], r: [0, 1, 2, 3], e: 'Le cinquième domaine cité est la psychologie analytique.' },
    { t: 'multi', q: 'Quels besoins psychologiques repérer chez un patient ?', c: ['Être entendu et reconnu', 'Recevoir des informations adaptées', 'Se sentir en sécurité, garder du contrôle', 'Participer aux décisions', 'Être distrait de sa maladie à tout prix'], r: [0, 1, 2, 3], e: 'Avec le soutien relationnel et le respect de ses valeurs et préférences.' },
    { t: 'qcm', q: 'Face à la souffrance psychologique d\'un patient, quel est le rôle de l\'infirmier ?', c: ['Poser seul un diagnostic psychologique', 'Observer, écouter, évaluer, agir dans son champ et orienter si nécessaire', 'Interpréter ses rêves', 'Éviter le sujet'], r: 1, e: 'La psychologie ne consiste pas à « interpréter » ni à diagnostiquer seul.' },
    { t: 'qcm', q: 'Dans quel ordre le cours présente-t-il la méthode pour repérer les besoins ?', c: ['Questionner, juger, conseiller', 'Observer, écouter, questionner, reformuler, vérifier la compréhension, réévaluer', 'Informer, convaincre, vérifier', 'Écouter, diagnostiquer, traiter'], r: 1, e: 'On accueille les émotions et le vécu sans minimiser ni juger.' },
    { t: 'vf', q: 'La psychologie remplace le travail d\'équipe.', r: false, e: 'Elle est au service du soin : elle ne remplace ni l\'expertise clinique ni le travail d\'équipe.' }
  ]
});

IFSI.services.push({
  id: 'c-c2-environnement', domaine: 'C', code: 'UE C.2', ue: 'Santé environnementale et transition écologique', cours: true,
  nom: 'Santé environnementale : faire émerger les problèmes', lieu: 'Jardin thérapeutique', icone: '🌱', couleur: '#52b788',
  sources: ['CM Faire émerger les problématiques de santé environnementale', 'Présentation de l\'UE C.2'],
  fiche: [
    'Santé environnementale (OMS, Helsinki, 1994) : aspects de la santé humaine déterminés par les facteurs physiques, chimiques, biologiques, sociaux, psychosociaux et esthétiques de l\'environnement.',
    'Elle ne concerne pas seulement la protection de la nature.',
    'Exposome : ensemble des expositions au cours de la vie, de la conception à la mort (cumul et périodes de sensibilité).',
    'One Health (une seule santé) : santés humaine, animale et des écosystèmes sont interdépendantes.',
    'Santé planétaire : la santé humaine dépend du bon fonctionnement des systèmes naturels de la Terre.',
    'L\'air intérieur est en général plus pollué que l\'air extérieur.',
    'Monde : 9 millions de décès par an attribuables à la pollution, soit 1 décès sur 6.',
    'France : environ 40 000 décès par an attribuables à la pollution de l\'air (2016-2019), soit 7 % de la mortalité. C\'est une estimation statistique.',
    'Le changement climatique est un enjeu de santé publique.',
    'Les soignants ont un vrai impact. Les éco-soins ne se limitent pas à réduire les déchets.',
    'Démarche de l\'UE : observer, analyser (danger, exposition, risque), agir (mesures préventives ou correctives).'
  ],
  questions: [
    { t: 'vf', q: 'La santé environnementale concerne uniquement la protection de la nature.', r: false, e: 'Elle concerne les aspects de la santé humaine déterminés par les facteurs de l\'environnement (OMS, Helsinki, 1994).' },
    { t: 'vf', q: 'En général, l\'air intérieur est moins pollué que l\'air extérieur.', r: false, e: 'C\'est l\'inverse : l\'air intérieur est en général plus pollué.' },
    { t: 'vf', q: 'Le changement climatique est un enjeu de santé publique.', r: true, e: 'Chaleur, pollution, maladies : ses effets sur la santé sont documentés.' },
    { t: 'vf', q: 'Les éco-soins consistent uniquement à réduire les déchets hospitaliers.', r: false, e: 'Les soins écoresponsables sont une approche plus large, liée à la pertinence des soins.' },
    { t: 'qcm', q: 'Qu\'est-ce que l\'exposome ?', c: ['L\'ensemble des gènes', 'L\'ensemble des expositions au cours de la vie, de la conception à la mort', 'Une maladie de peau', 'La liste des vaccins'], r: 1, e: 'Il prend en compte le cumul des expositions et les périodes de sensibilité.' },
    { t: 'qcm', q: 'Que signifie « One Health » ?', c: ['Un seul médecin par patient', 'Les santés humaine, animale et des écosystèmes sont interdépendantes', 'Un seul hôpital par ville', 'Une seule assurance maladie'], r: 1, e: 'Une seule santé : il faut les penser ensemble.' },
    { t: 'qcm', q: 'Que dit le concept de santé planétaire ?', c: ['La santé dépend du bon fonctionnement des systèmes naturels de la Terre', 'Il faut soigner les autres planètes', 'La santé est la même partout', 'Les médicaments sont mondiaux'], r: 0, e: 'C\'est l\'un des quatre repères du cours, avec santé environnementale, exposome et One Health.' },
    { t: 'qcm', q: 'Combien de décès par an dans le monde sont attribuables à la pollution ?', c: ['90 000', '900 000', '9 millions', '90 millions'], r: 2, e: 'Soit 1 décès sur 6. Les pays à revenu faible ou intermédiaire supportent la plus grande part.' },
    { t: 'qcm', q: 'En France, combien de décès par an sont attribués à la pollution de l\'air (2016-2019) ?', c: ['Environ 400', 'Environ 4 000', 'Environ 40 000', 'Environ 400 000'], r: 2, e: 'Soit environ 7 % de la mortalité. C\'est une estimation statistique, pas un nombre de certificats de décès.' },
    { t: 'multi', q: 'Quelles sont les trois étapes de la démarche de l\'UE ?', c: ['Observer', 'Analyser', 'Agir', 'Ignorer'], r: [0, 1, 2], e: 'Repérer les expositions et vulnérabilités, relier danger, exposition et risque, proposer des mesures préventives ou correctives.' },
    { t: 'vf', q: 'Les soignants ont peu d\'impact sur les enjeux environnementaux.', r: false, e: 'Les infirmiers sensibilisent les patients aux effets de l\'environnement et contribuent à la prévention.' }
  ]
});

IFSI.services.push({
  id: 'c-d1-bases', domaine: 'D', code: 'UE D.1', ue: 'Savoir-être, communication professionnelle et leadership', cours: true,
  nom: 'Les bases de la communication', lieu: 'Salon des familles', icone: '💬', couleur: '#ef476f',
  sources: ['CM Les bases de la communication', 'TD Analyse de situation de communication'],
  fiche: [
    'Communiquer vient de « communicare » : mettre en commun, partager. Ce n\'est pas seulement parler : c\'est construire et ajuster du sens avec l\'autre.',
    '« On ne peut pas ne pas communiquer » (Watzlawick) : même le silence produit des effets.',
    'On communique dans le soin pour accueillir, informer, soigner, soutenir, coordonner.',
    'Éléments d\'une communication : personnes, message et code partagé, canal, contexte, décodage, rétroaction (feedback), perturbations.',
    'Verbal (les mots), paraverbal (la voix, le ton), non verbal (visage, posture).',
    'Les « 3 V » de Mehrabian (7 %, 38 %, 55 %) viennent de situations émotionnelles très particulières : à manier avec prudence.',
    'Shannon et Weaver (1949) : émetteur, message, canal, récepteur, bruit.',
    'Bruits dans le soin : physiques, psychologiques, cognitifs ou linguistiques, sensoriels, organisationnels, relationnels ou culturels.',
    'Message envoyé ≠ message reçu : on vérifie la compréhension au lieu de la supposer.',
    'Observer avant d\'interpréter : une grimace est une hypothèse de douleur, à vérifier par une question.',
    'Jakobson, 6 fonctions du langage : référentielle (informer), expressive, conative (agir sur l\'autre), phatique (maintenir le contact), métalinguistique (clarifier un mot), poétique.',
    'Langage professionnel : simple, clair, adapté, respectueux, sans jargon inutile, avec le vouvoiement.'
  ],
  questions: [
    { t: 'qcm', q: 'Que signifie l\'étymologie de « communiquer » (communicare) ?', c: ['Ordonner', 'Mettre en commun, partager', 'Parler fort', 'Écrire'], r: 1, e: 'Communiquer, c\'est transmettre et échanger, mais aussi interpréter et ajuster.' },
    { t: 'qcm', q: 'Qui a dit « On ne peut pas ne pas communiquer » ?', c: ['Shannon', 'Watzlawick', 'Jakobson', 'Mehrabian'], r: 1, e: 'Même l\'absence de parole produit des effets dans l\'interaction.' },
    { t: 'multi', q: 'Pourquoi communique-t-on dans le soin ?', c: ['Accueillir', 'Informer', 'Soigner', 'Soutenir', 'Coordonner'], r: [0, 1, 2, 3, 4], e: 'Cinq raisons, de la création du contact à la sécurisation du parcours de soins.' },
    { t: 'qcm', q: 'Le ton et le débit de la voix relèvent de la communication :', c: ['Verbale', 'Paraverbale', 'Non verbale', 'Écrite'], r: 1, e: 'Verbal : les mots. Paraverbal : la voix. Non verbal : visage, gestes, posture.' },
    { t: 'vf', q: 'Dans toute communication, les mots ne comptent que pour 7 % du message.', r: false, e: 'Ces chiffres de Mehrabian viennent de situations émotionnelles très particulières. Ils rappellent surtout qu\'un ton discordant modifie le message.' },
    { t: 'multi', q: 'Quels sont les éléments du modèle de Shannon et Weaver ?', c: ['L\'émetteur', 'Le message', 'Le canal', 'Le récepteur', 'Le bruit'], r: [0, 1, 2, 3, 4], e: 'Ce modèle de 1949 aide à repérer où la transmission peut être altérée.' },
    { t: 'qcm', q: 'La télévision allumée pendant que tu expliques un soin est un bruit :', c: ['Physique', 'Psychologique', 'Sensoriel', 'Culturel'], r: 0, e: 'Physiques : télévision, téléphone, porte ouverte. L\'anxiété est un bruit psychologique, la surdité un bruit sensoriel.' },
    { t: 'qcm', q: 'Tu dis : « Vous devez rester au lit pour le moment. » Que retenir ?', c: ['Le patient a forcément compris la consigne de sécurité', 'Le message reçu peut différer du message envoyé : il faut vérifier la compréhension', 'Il faut répéter plus fort', 'Il ne faut rien expliquer'], r: 1, e: 'Il peut l\'entendre comme une interdiction ou une perte d\'autonomie.' },
    { t: 'qcm', q: 'Tu demandes « Vous avez mal ? », le patient répond non mais grimace. Que fais-tu ?', c: ['Tu notes « pas de douleur »', 'Tu conclus qu\'il ment', 'Tu décris ce que tu vois et tu lui demandes d\'évaluer sa douleur', 'Tu lui donnes un antalgique sans rien dire'], r: 2, e: 'La douleur n\'est qu\'une hypothèse : « Je vois que vous grimacez. Comment évaluez-vous votre douleur ? »' },
    { t: 'qcm', q: '« Votre température est de 38,5 °C. » Quelle fonction du langage selon Jakobson ?', c: ['Référentielle', 'Expressive', 'Phatique', 'Conative'], r: 0, e: 'Référentielle : informer.' },
    { t: 'qcm', q: '« Vous m\'entendez bien ? » Quelle fonction du langage ?', c: ['Expressive', 'Phatique', 'Métalinguistique', 'Poétique'], r: 1, e: 'Phatique : établir et maintenir le contact.' },
    { t: 'qcm', q: '« Pouvez-vous vous asseoir ? » Quelle fonction du langage ?', c: ['Conative', 'Référentielle', 'Expressive', 'Métalinguistique'], r: 0, e: 'Conative : agir sur l\'autre. « Que signifie ce mot pour vous ? » est métalinguistique.' },
    { t: 'qcm', q: 'Comment annoncer une « anticoagulation prophylactique » à un patient ?', c: ['Avec ces mots exacts, c\'est plus précis', '« Vous allez recevoir un médicament qui diminue le risque de formation d\'un caillot », puis vérifier ce qu\'il a compris', 'En ne disant rien', 'En lui donnant la notice'], r: 1, e: 'Traduire sans appauvrir, puis : « Pouvez-vous me dire avec vos mots ce que vous avez compris ? »' },
    { t: 'multi', q: 'Quelles sont les qualités d\'un langage professionnel efficace ?', c: ['Simple et clair', 'Adapté aux capacités et à la culture de la personne', 'Respectueux et non stigmatisant', 'Avec le vouvoiement', 'Riche en termes techniques'], r: [0, 1, 2, 3], e: 'Puis on vérifie toujours la compréhension.' }
  ]
});

IFSI.services.push({
  id: 'c-d1-inclusive', domaine: 'D', code: 'UE D.1', ue: 'Savoir-être, communication professionnelle et leadership', cours: true,
  nom: 'Communication inclusive, émotions et compétences psychosociales', lieu: 'Salle d\'entretien', icone: '🫶', couleur: '#f78c6b',
  sources: ['CM Communication adaptée, inclusive, non stigmatisante', 'CM Le repérage des émotions', 'CM Les compétences psychosociales'],
  fiche: [
    'Diversité : variété des identités, parcours, capacités, langues. Une personne n\'est jamais une catégorie.',
    'Égalité : la même chose pour chacun. Équité : ajuster les moyens aux besoins. Inclusion : créer les conditions pour que la personne participe et décide.',
    'Stéréotype : croyance simplifiée sur un groupe. Préjugé : jugement porté avant de connaître. Biais : tendance automatique à interpréter de façon non neutre.',
    'Stigmatisation : associer négativement une personne à une caractéristique. Discrimination : comportement ou décision qui la défavorise.',
    'Conséquences : honte, retrait, retard de recours aux soins, perte de confiance, rupture de suivi.',
    'Langage centré sur la personne : « personne ayant un trouble de l\'usage de l\'alcool » plutôt que « alcoolique » ; décrire des faits plutôt que « patient difficile ».',
    'Communication inclusive : se présenter, demander comment la personne veut être appelée, mots simples, pas de suppositions, demander ses préférences.',
    'Une émotion a 3 temps : une situation la déclenche, le corps s\'active, on en prend conscience (Damasio).',
    '6 émotions de base universelles (Ekman) : joie, peur, colère, tristesse, dégoût, surprise.',
    'La peur prépare à fuir, se cacher ou se figer. La colère donne l\'énergie de faire respecter ses limites. La tristesse aide au travail de deuil. La culpabilité pousse à réparer.',
    'Compétences psychosociales : capacités cognitives, émotionnelles et sociales qui renforcent le pouvoir d\'agir et le bien-être. Origine : Charte d\'Ottawa (1986), « aptitudes indispensables à la vie ».'
  ],
  questions: [
    { t: 'qcm', q: 'Quelle différence entre égalité et équité ?', c: ['Aucune', 'L\'égalité propose la même chose à chacun ; l\'équité ajuste les moyens aux besoins', 'L\'équité donne moins à tout le monde', 'L\'égalité ne concerne que l\'argent'], r: 1, e: 'Exemples d\'équité : interprète professionnel, support visuel, temps supplémentaire.' },
    { t: 'qcm', q: 'Un stéréotype, c\'est :', c: ['Une croyance simplifiée et généralisée sur un groupe', 'Une décision qui défavorise quelqu\'un', 'Une émotion de base', 'Un diagnostic'], r: 0, e: 'Le préjugé est un jugement porté avant de connaître la personne ; la discrimination est un acte.' },
    { t: 'qcm', q: 'Quelle différence entre stigmatisation et discrimination ?', c: ['Ce sont des synonymes', 'La stigmatisation associe négativement une personne à une caractéristique ; la discrimination est le comportement qui la défavorise', 'La discrimination est toujours involontaire', 'La stigmatisation est légale'], r: 1, e: 'La stigmatisation peut être publique, institutionnelle, interpersonnelle ou intériorisée.' },
    { t: 'multi', q: 'Quelles sont des conséquences de la stigmatisation ?', c: ['La honte et le retrait', 'Le retard de recours aux soins', 'La perte de confiance', 'La rupture de suivi', 'Une meilleure adhésion au traitement'], r: [0, 1, 2, 3], e: 'Elle abîme la communication et éloigne des soins.' },
    { t: 'qcm', q: 'Quelle formulation préférer à « Il est alcoolique » ?', c: ['« C\'est un buveur »', '« Personne ayant un trouble de l\'usage de l\'alcool »', '« Patient difficile »', '« Il ne veut pas coopérer »'], r: 1, e: 'Le langage centré sur la personne : « personne vivant avec… » plutôt qu\'une étiquette.' },
    { t: 'qcm', q: 'Au lieu d\'écrire « patient difficile », que fait-on ?', c: ['On écrit « patient pénible »', 'On décrit des faits observables et le contexte', 'On ne note rien', 'On prévient la famille'], r: 1, e: 'De même, « il refuse aujourd\'hui tel soin, raisons à explorer » plutôt que « il ne veut pas coopérer ».' },
    { t: 'qcm', q: 'Quelle phrase évite l\'essentialisation ?', c: ['« Les personnes âgées sont têtues »', '« Certaines personnes peuvent… qu\'en est-il pour vous ? »', '« Les jeunes ne font jamais attention »', '« Dans cette culture, on fait toujours ainsi »'], r: 1, e: 'On évite « Les X sont… » : le contexte et l\'histoire de chacun modulent ses besoins.' },
    { t: 'multi', q: 'Que fait-on dans une communication inclusive ?', c: ['On se présente et on explique son rôle', 'On demande comment la personne souhaite être appelée', 'On emploie des mots simples', 'On demande ce qui est important pour elle', 'On utilise des diminutifs affectueux'], r: [0, 1, 2, 3], e: 'On évite le jargon, les diminutifs et les suppositions.' },
    { t: 'qcm', q: 'Dans quel ordre se déroule une émotion ?', c: ['Je réfléchis, puis mon corps réagit', 'Une situation la déclenche, le corps s\'active, puis j\'en prends conscience', 'Je la choisis, puis je la ressens', 'Elle arrive sans cause'], r: 1, e: 'Je vois un serpent, je sursaute et mon cœur accélère, puis : « J\'ai peur ! » (Damasio).' },
    { t: 'multi', q: 'Quelles sont les émotions de base selon Ekman ?', c: ['La joie', 'La peur', 'La colère', 'La tristesse', 'Le dégoût', 'La surprise'], r: [0, 1, 2, 3, 4, 5], e: 'Six émotions de base, universelles.' },
    { t: 'qcm', q: 'À quoi sert la colère, selon le cours ?', c: ['À rien, il faut toujours rester zen', 'À donner l\'énergie de faire respecter ses limites, ses valeurs et ses besoins', 'À faire peur aux autres', 'À se défouler sur un collègue'], r: 1, e: 'La plupart du temps, les émotions sont adaptatives : c\'est la façon de les vivre qui compte.' },
    { t: 'qcm', q: 'À quoi sert la tristesse ?', c: ['À rien, il faut rester positif', 'À faire le travail de deuil après une perte', 'À punir', 'À éviter les autres'], r: 1, e: 'Elle survient quand on perd quelque chose et aide à apprendre à vivre sans.' },
    { t: 'multi', q: 'Lesquels sont des comportements d\'approche (vivre l\'émotion) et non d\'évitement ?', c: ['Se confier à un proche quand on est triste', 'Dire non fermement mais posément quand on est en colère', 'S\'excuser quand ses mots ont dépassé sa pensée', 'Fumer ou boire quand on est triste'], r: [0, 1, 2], e: 'Fumer, hurler ou ruminer pendant des heures sont des comportements d\'évitement.' },
    { t: 'qcm', q: 'Que sont les compétences psychosociales ?', c: ['Des diplômes de psychologie', 'Des capacités cognitives, émotionnelles et sociales qui renforcent le pouvoir d\'agir et le bien-être', 'Des gestes techniques', 'Des règles de politesse'], r: 1, e: 'Elles se complètent : comprendre ses émotions aide à résoudre les problèmes.' },
    { t: 'qcm', q: 'Quel texte de l\'OMS a mis l\'accent sur les « aptitudes indispensables à la vie » ?', c: ['La Charte d\'Ottawa (1986)', 'La loi du 4 mars 2002', 'Le rapport Lalonde', 'La déclaration d\'Helsinki'], r: 0, e: 'L\'idée : agir en amont sur les comportements à risque. « Si je sais gérer mon anxiété, je n\'ai pas besoin de l\'alcool pour m\'apaiser. »' },
    { t: 'vf', q: 'Selon le cours, les comportements à risque viennent seulement d\'un manque d\'information.', r: false, e: 'Ils ne sont dus ni à une mauvaise volonté ni à un simple manque de connaissances ; les conditions de vie comptent aussi.' }
  ]
});

IFSI.services.push({
  id: 'c-d4-numerique', domaine: 'D', code: 'UE D.4', ue: 'Numérique en santé', cours: true,
  nom: 'Introduction au numérique en santé', lieu: 'Salle informatique', icone: '💻', couleur: '#4361ee',
  sources: ['Séquence 1 Introduction au numérique en santé', 'Présentation du domaine D.4'],
  fiche: [
    'Le numérique en santé ne se limite pas à informatiser les documents : il transforme les relations entre professionnels, les parcours, l\'accès à l\'information et la participation du patient.',
    'Il recouvre : dossier patient informatisé, logiciels de soins, télésanté et télésoin, cybersécurité, objets connectés, services aux patients, données et intelligence artificielle.',
    'Système de santé (OMS) : ensemble des organisations, institutions et ressources visant à améliorer la santé de la population.',
    'Défis du système français : vieillissement, maladies chroniques, difficultés économiques, démographie médicale, accès aux soins.',
    'E-santé (santé numérique) : ensemble des services et technologies utilisés pour améliorer la santé et le bien-être.',
    'Outils récents : Mon espace santé (DMP), télémédecine.',
    '2022 : référentiel commun en 5 thèmes — données de santé, cybersécurité, communication, outils numériques, télésanté.',
    '2024 : l\'enseignement du numérique en santé devient obligatoire.',
    'UE D.4 : 20 heures, dont 10 heures d\'e-learning en 6 séquences ; contrôle continu.'
  ],
  questions: [
    { t: 'vf', q: 'Le numérique en santé se limite à l\'informatisation des documents.', r: false, e: 'Il transforme aussi les relations entre professionnels, les parcours de soins et la participation du patient.' },
    { t: 'qcm', q: 'Qu\'est-ce que la e-santé ?', c: ['Un logiciel de planning', 'L\'ensemble des services et technologies utilisés pour améliorer la santé et le bien-être', 'Une marque d\'ordinateur', 'Un site de vente de médicaments'], r: 1, e: 'On parle aussi de santé numérique.' },
    { t: 'qcm', q: 'Selon l\'OMS, qu\'est-ce qu\'un système de santé ?', c: ['L\'ensemble des hôpitaux d\'un pays', 'L\'ensemble des organisations, institutions et ressources visant à améliorer la santé de la population', 'La Sécurité sociale', 'Le ministère de la Santé'], r: 1, e: 'Il dépasse largement l\'hôpital.' },
    { t: 'multi', q: 'Quels défis du système de santé français le cours cite-t-il ?', c: ['Le vieillissement de la population', 'L\'augmentation des maladies chroniques', 'La démographie médicale', 'L\'accès aux soins', 'Le manque de patients'], r: [0, 1, 2, 3], e: 'S\'y ajoutent les difficultés économiques. Le numérique est vu comme un levier pour y répondre.' },
    { t: 'multi', q: 'Quels sont les thèmes du référentiel commun du numérique en santé (2022) ?', c: ['Les données de santé', 'La cybersécurité', 'La communication', 'Les outils numériques', 'La télésanté', 'La programmation informatique'], r: [0, 1, 2, 3, 4], e: 'Cinq thèmes, communs à la majorité des professions de santé.' },
    { t: 'qcm', q: 'Depuis quelle année l\'enseignement du numérique en santé est-il obligatoire ?', c: ['2009', '2016', '2021', '2024'], r: 3, e: '2021 : diagnostic national. 2022 : référentiel commun. 2024 : enseignement obligatoire.' },
    { t: 'qcm', q: 'Que contient Mon espace santé ?', c: ['Le planning des soignants', 'Le dossier médical partagé (DMP) du patient', 'Les protocoles du service', 'Les fiches de paie'], r: 1, e: 'C\'est l\'un des outils récemment déployés, avec la télémédecine.' },
    { t: 'multi', q: 'Que recouvre le numérique en santé ?', c: ['Le dossier patient informatisé', 'La télésanté et le télésoin', 'La cybersécurité', 'Les objets connectés', 'L\'intelligence artificielle'], r: [0, 1, 2, 3, 4], e: 'Sans oublier les services numériques destinés aux patients et la recherche d\'informations.' }
  ]
});
