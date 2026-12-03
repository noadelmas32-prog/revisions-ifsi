/* DOMAINE A — référentiel infirmier 2026 (arrêté du 20 février 2026). Un bloc par thème. */
window.IFSI = window.IFSI || { services: [] };

IFSI.services.push({
  id: 'ue-3-1', domaine: 'A', code: 'UE A.1', ue: 'Fondements des sciences infirmières et raisonnement clinique',
  nom: 'Raisonnement clinique et démarche de soins', lieu: 'Salle de transmissions', icone: '📋', couleur: '#4d908e',
  fiche: [
    'Démarche de soins : recueil de données → analyse → problèmes et diagnostics infirmiers → objectifs → actions → évaluation.',
    'Donnée objective = mesurée ou observée (tension, température). Donnée subjective = ce que dit le patient.',
    'Diagnostic infirmier en 3 parties (PES) : Problème, Étiologie (lié à…), Signes (se manifestant par…).',
    'Transmissions ciblées : une cible + DAR (Données, Actions, Résultats). La cible n\'est jamais un diagnostic médical.',
    'Macrocible d\'entrée MTVED : Maladie, Thérapeutique, Vécu, Environnement, Développement.',
    'Modèle trifocal : la pathologie, les risques de complications, les réactions humaines.',
    'Un bon objectif : centré sur le patient, précis, mesurable, avec un délai.'
  ],
  questions: [
    { t: 'qcm', q: 'Quelle est la première étape de la démarche de soins ?', c: ['L\'évaluation', 'Le recueil de données', 'La planification des actions', 'Le diagnostic infirmier'], r: 1, e: 'On commence toujours par recueillir les informations : entretien, observation, dossier, mesures.' },
    { t: 'qcm', q: 'Dans les transmissions ciblées, que signifie DAR ?', c: ['Diagnostic, Analyse, Réponse', 'Données, Actions, Résultats', 'Douleur, Alimentation, Repos', 'Demande, Accord, Réalisation'], r: 1, e: 'Données (ce que j\'observe), Actions (ce que je fais), Résultats (ce que ça donne).' },
    { t: 'qcm', q: 'Le patient te dit : « J\'ai mal au ventre ». C\'est une donnée :', c: ['Objective', 'Subjective', 'Médicale', 'Inutile'], r: 1, e: 'C\'est ce que le patient exprime. Elle est précieuse et se complète par une évaluation (échelle de douleur).' },
    { t: 'qcm', q: 'Une tension artérielle mesurée à 15/9 est une donnée :', c: ['Objective', 'Subjective', 'Hypothétique', 'Interprétée'], r: 0, e: 'Elle est mesurée : c\'est une donnée objective.' },
    { t: 'qcm', q: 'Que signifie PES dans la formulation d\'un diagnostic infirmier ?', c: ['Patient, Environnement, Soin', 'Problème, Étiologie, Signes', 'Prescription, Évaluation, Surveillance', 'Prévention, Éducation, Suivi'], r: 1, e: 'Problème « lié à » une cause, « se manifestant par » des signes.' },
    { t: 'qcm', q: 'Dans la macrocible d\'entrée MTVED, que signifie le M ?', c: ['Médicament', 'Maladie', 'Mobilité', 'Moral'], r: 1, e: 'Maladie, Thérapeutique, Vécu, Environnement, Développement.' },
    { t: 'vf', q: 'Dans les transmissions ciblées, la cible peut être un diagnostic médical.', r: false, e: 'La cible est un problème, une réaction du patient ou un événement, jamais un diagnostic médical.' },
    { t: 'qcm', q: 'Quelle est la dernière étape de la démarche de soins ?', c: ['Le recueil de données', 'La réalisation des soins', 'L\'évaluation', 'La formulation des objectifs'], r: 2, e: 'On évalue si les objectifs sont atteints, et on réajuste le projet de soins si besoin.' },
    { t: 'qcm', q: 'Quel objectif de soin est correctement formulé ?', c: ['Faire marcher le patient', 'Le patient marchera jusqu\'au couloir avec son déambulateur d\'ici 3 jours', 'L\'infirmière surveillera la marche', 'Améliorer la mobilité'], r: 1, e: 'Centré sur le patient, précis, mesurable et avec un délai.' },
    { t: 'qcm', q: 'Qui pose un diagnostic infirmier ?', c: ['Le médecin', 'L\'infirmier, dans le cadre de son rôle propre', 'L\'aide-soignant', 'Le cadre de santé'], r: 1, e: 'Il relève du rôle propre et porte sur les réactions de la personne, pas sur la maladie elle-même.' },
    { t: 'multi', q: 'Quels sont les trois axes du modèle trifocal ?', c: ['La pathologie', 'Les risques de complications', 'Les réactions humaines', 'Le coût des soins'], r: [0, 1, 2], e: 'Problèmes liés à la pathologie, complications potentielles, réactions humaines physiques et psychologiques.' }
  ]
});

IFSI.services.push({
  id: 'ue-1-3', domaine: 'A', code: 'UE A.2', ue: 'Législation, déontologie, éthique',
  nom: 'Législation, déontologie, éthique', lieu: 'Bureau de la cadre', icone: '⚖️', couleur: '#b5838d',
  fiche: [
    'Loi du 4 mars 2002 (Kouchner) : droits des malades — information, consentement, accès au dossier, personne de confiance.',
    'Loi Claeys-Leonetti (2016) : directives anticipées, refus de l\'obstination déraisonnable, sédation profonde et continue.',
    'Secret professionnel : s\'impose à tous les soignants et aux étudiants.',
    'Rôle propre : soins que l\'infirmier décide et réalise sans prescription (toilette, surveillance, prévention d\'escarres…).',
    'Rôle sur prescription : injections, perfusions, médicaments…',
    'Loi du 27 juin 2025 sur la profession d\'infirmier : elle reconnaît la consultation infirmière, le diagnostic infirmier et un droit de prescription pour certains produits et examens.',
    'Code de déontologie des infirmiers : 2016.',
    '4 principes éthiques : autonomie, bienfaisance, non-malfaisance, justice.',
    'Dossier médical : accès sous 8 jours (2 mois si les informations ont plus de 5 ans).'
  ],
  questions: [
    { t: 'qcm', q: 'Sur quoi porte la loi du 4 mars 2002, dite loi Kouchner ?', c: ['Les droits des malades et la qualité du système de santé', 'Le handicap', 'La fin de vie uniquement', 'Le financement des hôpitaux'], r: 0, e: 'Elle consacre le droit à l\'information, le consentement, l\'accès au dossier et crée la personne de confiance.' },
    { t: 'qcm', q: 'La personne de confiance :', c: ['Est forcément un membre de la famille', 'Est désignée par écrit et peut être changée à tout moment', 'Décide à la place du patient dans tous les cas', 'Est désignée par le médecin'], r: 1, e: 'Elle est choisie librement, par écrit. Elle accompagne le patient et est consultée s\'il ne peut plus s\'exprimer.' },
    { t: 'vf', q: 'Le secret professionnel s\'applique aussi aux étudiants infirmiers.', r: true, e: 'Il s\'impose à toute personne qui participe aux soins, étudiants compris.' },
    { t: 'qcm', q: 'Le rôle propre infirmier correspond :', c: ['Aux soins réalisés uniquement sur prescription', 'Aux soins que l\'infirmier peut décider et réaliser de sa propre initiative', 'Aux actes réservés au médecin', 'Aux tâches administratives'], r: 1, e: 'Soins d\'hygiène, de confort, de surveillance, de prévention et d\'éducation : l\'infirmier en a l\'initiative et la responsabilité.' },
    { t: 'multi', q: 'Quels sont les principes de l\'éthique des soins ?', c: ['L\'autonomie', 'La bienfaisance', 'La non-malfaisance', 'La justice', 'La rentabilité'], r: [0, 1, 2, 3], e: 'Autonomie, bienfaisance, non-malfaisance, justice : les quatre principes de Beauchamp et Childress.' },
    { t: 'qcm', q: 'Les directives anticipées sont :', c: ['Une ordonnance du médecin', 'Un écrit où la personne exprime ses volontés pour sa fin de vie', 'Un contrat avec l\'hôpital', 'Valables seulement 3 ans'], r: 1, e: 'Elles sont valables sans limite de durée, modifiables et révocables à tout moment, et s\'imposent au médecin sauf exception.' },
    { t: 'qcm', q: 'De quelle année date la loi Claeys-Leonetti sur la fin de vie ?', c: ['1999', '2002', '2005', '2016'], r: 3, e: '2016. Elle renforce les directives anticipées et ouvre le droit à la sédation profonde et continue jusqu\'au décès.' },
    { t: 'qcm', q: 'De quelle année date le code de déontologie des infirmiers ?', c: ['1978', '1993', '2004', '2016'], r: 3, e: 'Décret du 25 novembre 2016, intégré au Code de la santé publique.' },
    { t: 'qcm', q: 'Sous quel délai un patient peut-il obtenir son dossier médical (informations de moins de 5 ans) ?', c: ['Immédiatement', '8 jours', '1 mois', '6 mois'], r: 1, e: '8 jours au plus tard, après un délai de réflexion de 48 heures. 2 mois si les informations ont plus de 5 ans.' },
    { t: 'vf', q: 'Un patient peut retirer son consentement à un soin à tout moment.', r: true, e: 'Le consentement est libre, éclairé et révocable à tout moment.' },
    { t: 'qcm', q: 'L\'aide à la toilette relève :', c: ['Du rôle propre infirmier', 'Du rôle sur prescription', 'Du rôle du médecin', 'D\'aucun cadre légal'], r: 0, e: 'C\'est un soin du rôle propre, que l\'infirmier peut réaliser en collaboration avec l\'aide-soignant.' },
    { t: 'multi', q: 'Que reconnaît la loi du 27 juin 2025 sur la profession d\'infirmier ?', c: ['La consultation infirmière', 'Le diagnostic infirmier', 'Un droit de prescription pour certains produits et examens', 'Le droit de poser un diagnostic médical'], r: [0, 1, 2], e: 'Elle redéfinit les missions de l\'infirmier. Le diagnostic médical reste de la compétence du médecin.' },
    { t: 'qcm', q: 'L\'injection d\'un médicament relève :', c: ['Du rôle propre', 'Du rôle sur prescription médicale', 'De l\'initiative de l\'aide-soignant', 'Du choix du patient seul'], r: 1, e: 'Il faut une prescription écrite, datée et signée (ou un protocole).' }
  ]
});
