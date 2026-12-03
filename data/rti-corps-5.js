/* Réussis ton IFSI — Fonctionnement du corps humain (5) : génétique, cellules excitables, niveaux d'organisation. Notes réécrites pour le jeu. */
(() => {
  const L = IFSI.rtiL, CH = 'Fonctionnement du corps humain';

  IFSI.rti({ id: 'r-b1-genetique', chapitre: CH, cours: 'Introduction à la génétique', nom: 'Introduction à la génétique', icone: '🧬', couleur: '#9d4edd', lieu: 'Laboratoire',
    fiche: [
      'Génétique : étude de l\'hérédité. Épigénétique : modifications réversibles de l\'expression des gènes sans changer la séquence d\'ADN (méthylation, histones), sous l\'effet de l\'environnement.',
      'Gène : séquence d\'ADN qui code un caractère ; allèles : versions d\'un même gène. Caryotype : 46 chromosomes en 23 paires.',
      'Génotype : ensemble des allèles d\'un individu. Phénotype : caractères observables, issus du génotype et de l\'environnement.',
      'ADN : double hélice de nucléotides (phosphate + désoxyribose + base). Bases complémentaires : A avec T, C avec G.',
      'Exons : séquences codantes ; introns : séquences non codantes.',
      'Mendel : dominance, ségrégation (chaque parent transmet un seul allèle), assortiment indépendant (gènes sur des chromosomes différents).',
      'Allèle dominant : un seul suffit pour s\'exprimer ; récessif : il en faut deux. Homozygote : deux allèles identiques ; hétérozygote : deux différents.',
      'Groupes sanguins : A et B dominants sur O ; A et B codominants (groupe AB) ; O//O donne le groupe O.'
    ],
    questions: [
      { t: 'qcm', q: 'Qu\'étudie la génétique ?', c: ['La transmission des caractères héréditaires', 'Les infections', 'Les médicaments', 'Les tissus'], r: 0, e: '' },
      { t: 'qcm', q: 'Qu\'est-ce que l\'épigénétique ?', c: ['Les modifications réversibles de l\'expression des gènes sans changer l\'ADN', 'Les mutations de l\'ADN', 'L\'étude des chromosomes sexuels', 'La fécondation'], r: 0, e: 'Influencée par l\'environnement, l\'alimentation, le stress, l\'âge.' },
      { t: 'qcm', q: 'Qu\'est-ce qu\'un allèle ?', c: ['Une version d\'un gène', 'Un chromosome entier', 'Une protéine', 'Une cellule sexuelle'], r: 0, e: '' },
      { t: 'qcm', q: 'Qu\'est-ce que le phénotype ?', c: ['Les caractères observables d\'un individu', 'L\'ensemble de ses allèles', 'Son caryotype', 'Son ADN mitochondrial'], r: 0, e: 'Il dépend du génotype et de l\'environnement.' },
      { t: 'qcm', q: 'Qu\'est-ce que le génotype ?', c: ['L\'ensemble des allèles d\'un individu', 'Sa taille', 'Sa couleur d\'yeux', 'Son groupe sanguin observé'], r: 0, e: '' },
      { t: 'multi', q: 'De quoi est fait un nucléotide d\'ADN ?', c: ['Un groupe phosphate', 'Un sucre, le désoxyribose', 'Une base azotée', 'Un acide aminé'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Avec quelle base s\'apparie l\'adénine dans l\'ADN ?', c: ['La thymine', 'La guanine', 'La cytosine', 'L\'uracile'], r: 0, e: 'Et la cytosine avec la guanine.' },
      { t: 'qcm', q: 'Avec quelle base s\'apparie la cytosine ?', c: ['La guanine', 'La thymine', 'L\'adénine', 'Le ribose'], r: 0, e: '' },
      { t: 'qcm', q: 'Que sont les exons ?', c: ['Les séquences codantes des gènes', 'Les séquences non codantes', 'Des protéines', 'Des chromosomes'], r: 0, e: 'Les introns, eux, ne sont pas codants.' },
      { t: 'qcm', q: 'Qui est considéré comme le père de la génétique ?', c: ['Gregor Mendel', 'Louis Pasteur', 'Charles Darwin', 'Claude Bernard'], r: 0, e: 'Il a travaillé sur des pois.' },
      { t: 'qcm', q: 'Que dit le principe de ségrégation ?', c: ['Chaque parent transmet un seul allèle de chaque gène', 'Tous les allèles sont transmis', 'Les gènes ne se transmettent pas', 'Un allèle domine toujours'], r: 0, e: 'Les deux allèles se séparent lors de la formation des gamètes.' },
      { t: 'qcm', q: 'Un caractère récessif s\'exprime quand :', c: ['L\'individu porte deux allèles récessifs', 'Il porte un seul allèle récessif', 'Il porte un allèle dominant', 'Jamais'], r: 0, e: 'Il est alors homozygote récessif.' },
      { t: 'qcm', q: 'Une personne A//O a quel groupe sanguin ?', c: ['A', 'O', 'AB', 'B'], r: 0, e: 'O est récessif.' },
      { t: 'qcm', q: 'Une personne A//B a le groupe AB. Comment appelle-t-on ce phénomène ?', c: ['La codominance', 'La récessivité', 'La mutation', 'L\'épigénétique'], r: 0, e: 'Les deux allèles s\'expriment.' },
      { t: 'qcm', q: 'Que signifie hétérozygote ?', c: ['Deux allèles différents pour un même gène', 'Deux allèles identiques', 'Un seul chromosome', 'Aucun allèle'], r: 0, e: '' },
      { t: 'vf', q: 'Un allèle récessif non exprimé peut être transmis aux enfants.', r: true, e: 'Il peut réapparaître dans les générations suivantes.' }
    ],
    fiche_complete: {
      essentiel: ['L\'<b>ADN</b> porte les <b>gènes</b> ; chaque gène existe en plusieurs <b>allèles</b>.', 'Le <b>génotype</b> (allèles) + l\'environnement donnent le <b>phénotype</b> (ce qu\'on voit).', 'Dominant, récessif, codominant : la règle des groupes sanguins.'],
      sections: [
        { h: 'Les mots de base', tab: { h: ['Mot', 'Sens'], r: [['Gène', 'Séquence d\'ADN qui code un caractère'], ['Allèle', 'Version d\'un gène'], ['Caryotype', 'Chromosomes rangés par paires : 46 chez l\'humain'], ['Génotype', 'Ensemble des allèles'], ['Phénotype', 'Caractères observables'], ['Épigénétique', 'Allumage ou extinction des gènes sans changer l\'ADN'], ['Homozygote', 'Deux allèles identiques'], ['Hétérozygote', 'Deux allèles différents']] } },
        { h: 'L\'ADN', l: ['Double hélice ; chaque brin est fait de <b>nucléotides</b> : phosphate + désoxyribose + base.', 'Quatre bases : <b>A, T, C, G</b> ; appariement <b>A–T</b> et <b>C–G</b>.', '<b>Exons</b> codants, <b>introns</b> non codants.', 'L\'ADN est transcrit en ARN puis traduit en protéines.'] },
        { h: 'Les lois de Mendel', tab: { h: ['Principe', 'Idée'], r: [['Dominance', 'Un allèle peut masquer l\'autre'], ['Ségrégation', 'Chaque parent transmet un seul allèle'], ['Assortiment indépendant', 'Des gènes sur des chromosomes différents se transmettent indépendamment']] } },
        { h: 'Exemple : les groupes sanguins', tab: { h: ['Génotype', 'Groupe', 'Explication'], r: [['A//A ou A//O', 'A', 'A domine O'], ['B//B ou B//O', 'B', 'B domine O'], ['A//B', 'AB', 'Codominance'], ['O//O', 'O', 'Homozygote récessif']] } }
      ],
      pieges: ['A–<b>T</b> dans l\'ADN (et A–U dans l\'ARN).', 'Phénotype = <b>visible</b> ; génotype = <b>allèles</b>.', 'Exons <b>codants</b>.'],
      retenir: ['Gène, allèle, génotype, phénotype.', 'A-T, C-G.', 'Dominance, ségrégation, assortiment.', 'AB = codominance ; O = récessif.']
    },
    ouvertes: [
      { q: 'Explique la différence entre génotype et phénotype, avec l\'exemple des groupes sanguins.', attendu: 'Le génotype est l\'ensemble des allèles d\'un individu ; le phénotype est l\'ensemble de ses caractères observables, qui dépendent du génotype et de l\'environnement. Pour le groupe sanguin, les allèles A et B dominent O. Une personne de génotype A//O a un phénotype A ; une personne O//O, homozygote récessive, est du groupe O ; une personne A//B est du groupe AB car les deux allèles s\'expriment : c\'est la codominance.', cles: ['Génotype : allèles', 'Phénotype : observable', 'Influence de l\'environnement', 'A et B dominent O', 'A//O → groupe A', 'A//B → AB, codominance'] }
    ],
    tableaux: [
      { titre: 'Quel groupe sanguin ?', cols: ['Génotype', 'Groupe'], larg: [300, 240], lignes: [L('A//O', 'A'), L('O//O', 'O'), L('A//B', 'AB'), L('B//O', 'B')] },
      { titre: 'Les bases de l\'ADN', cols: ['Base', 'Base complémentaire'], larg: [300, 280], lignes: [L('Adénine', 'Thymine', ['T']), L('Cytosine', 'Guanine', ['G'])] },
      { titre: 'Le vocabulaire de la génétique', cols: ['Définition', 'Mot'], larg: [420, 200], lignes: [L('Version d\'un gène', 'Allèle', ['allele']), L('Caractères observables', 'Phénotype', ['phenotype']), L('Ensemble des allèles', 'Génotype', ['genotype']), L('Deux allèles différents', 'Hétérozygote', ['heterozygote'])] }
    ]
  });

  IFSI.rti({ id: 'r-b1-excitables', chapitre: CH, cours: 'Fonctionnement des cellules excitables', nom: 'Les cellules excitables', icone: '⚡', couleur: '#ffb703', lieu: 'Laboratoire',
    fiche: [
      'Cellule excitable : capable de produire et propager un signal électrique (potentiel d\'action) ; neurones, cellules musculaires, certaines cellules glandulaires.',
      'Potentiel de membrane : l\'intérieur est négatif par rapport à l\'extérieur. Na⁺ plus concentré dehors, K⁺ plus concentré dedans.',
      'La pompe sodium-potassium (consomme de l\'ATP) fait sortir 3 Na⁺ pour 2 K⁺ entrés et maintient ce déséquilibre.',
      'Potentiel d\'action, loi du tout ou rien : repos ≈ −70 mV ; seuil ≈ −55 mV ; dépolarisation (entrée de Na⁺, jusqu\'à ≈ +30 mV) ; repolarisation (sortie de K⁺) ; hyperpolarisation (≈ −80 mV, période réfractaire) ; retour au repos par la pompe.',
      'Propagation : continue (de proche en proche) dans les axones sans myéline ; saltatoire, beaucoup plus rapide, de nœud de Ranvier en nœud de Ranvier dans les axones myélinisés.',
      'Pathologies : sclérose en plaques (myéline détruite), épilepsie (hyperexcitabilité), hyperkaliémie (troubles du rythme cardiaque, faiblesse musculaire).'
    ],
    questions: [
      { t: 'multi', q: 'Quelles cellules sont excitables ?', c: ['Les neurones', 'Les cellules musculaires', 'Certaines cellules glandulaires', 'Les globules rouges'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Au repos, comment est chargé l\'intérieur de la cellule ?', c: ['Négativement', 'Positivement', 'Neutre', 'Variable sans règle'], r: 0, e: 'Environ −70 mV dans un neurone.' },
      { t: 'qcm', q: 'Quel ion est plus concentré à l\'extérieur de la cellule ?', c: ['Le sodium', 'Le potassium', 'Le calcium à l\'intérieur', 'Aucun'], r: 0, e: 'Le potassium est plus concentré à l\'intérieur.' },
      { t: 'qcm', q: 'Que fait la pompe sodium-potassium ?', c: ['Elle fait sortir 3 Na⁺ et entrer 2 K⁺ en consommant de l\'ATP', 'Elle fait entrer 3 Na⁺', 'Elle fait sortir le potassium', 'Elle ne consomme pas d\'énergie'], r: 0, e: 'C\'est un transport actif.' },
      { t: 'qcm', q: 'Que signifie la loi du tout ou rien ?', c: ['Le potentiel d\'action ne part que si le seuil est atteint, et se propage alors sans faiblir', 'Le signal est toujours partiel', 'Le neurone ne répond jamais', 'Plus le stimulus est fort, plus le potentiel d\'action est grand'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel est le seuil de déclenchement donné par le cours ?', c: ['Environ −55 mV', 'Environ +30 mV', 'Environ −90 mV', '0 mV'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel mouvement d\'ions provoque la dépolarisation ?', c: ['L\'entrée de sodium', 'La sortie de potassium', 'L\'entrée de potassium', 'La sortie de sodium'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel mouvement d\'ions provoque la repolarisation ?', c: ['La sortie de potassium', 'L\'entrée de sodium', 'L\'entrée de calcium', 'La sortie de chlore'], r: 0, e: '' },
      { t: 'qcm', q: 'À quoi sert la période réfractaire ?', c: ['À empêcher une nouvelle stimulation immédiate', 'À accélérer le signal', 'À fabriquer de l\'ATP', 'À rien'], r: 0, e: 'Elle correspond à l\'hyperpolarisation.' },
      { t: 'qcm', q: 'Qu\'est-ce que la conduction saltatoire ?', c: ['Le saut du signal de nœud de Ranvier en nœud de Ranvier dans un axone myélinisé', 'Une conduction lente sans myéline', 'Le passage du signal entre deux muscles', 'Une erreur de conduction'], r: 0, e: 'Elle est beaucoup plus rapide.' },
      { t: 'qcm', q: 'Quelle maladie détruit la myéline ?', c: ['La sclérose en plaques', 'L\'épilepsie', 'Le diabète', 'L\'asthme'], r: 0, e: 'La propagation du signal est ralentie ou bloquée.' },
      { t: 'qcm', q: 'Quel est le risque principal d\'une hyperkaliémie ?', c: ['Un trouble du rythme cardiaque, voire un arrêt cardiaque', 'Une hypoglycémie', 'Une fracture', 'Une allergie'], r: 0, e: 'Le potassium perturbe la repolarisation.' }
    ],
    fiche_complete: {
      essentiel: ['Neurones et muscles fonctionnent à l\'<b>électricité</b> : le <b>potentiel d\'action</b>.', '<b>Sodium entre</b> (dépolarisation), <b>potassium sort</b> (repolarisation), la <b>pompe</b> remet en ordre.', 'La <b>myéline</b> accélère le signal.'],
      sections: [
        { h: 'Le potentiel de repos', l: ['Intérieur <b>négatif</b> par rapport à l\'extérieur (≈ −70 mV).', '<b>Na⁺</b> surtout dehors, <b>K⁺</b> surtout dedans.', 'Maintenu par la <b>pompe Na⁺/K⁺-ATPase</b> : 3 Na⁺ sortent, 2 K⁺ entrent, avec de l\'ATP.'] },
        { h: 'Les étapes du potentiel d\'action', tab: { h: ['Étape', 'Ce qui se passe', 'Valeur'], r: [['Repos', 'Équilibre des ions', '≈ −70 mV'], ['Seuil', 'Le stimulus est suffisant', '≈ −55 mV'], ['Dépolarisation', 'Les canaux sodium s\'ouvrent : Na⁺ entre', 'jusqu\'à ≈ +30 mV'], ['Repolarisation', 'Les canaux potassium s\'ouvrent : K⁺ sort', 'retour vers le négatif'], ['Hyperpolarisation', 'K⁺ sort un peu trop : période réfractaire', '≈ −80 mV'], ['Retour au repos', 'La pompe Na⁺/K⁺ rétablit les concentrations', '≈ −70 mV']] } },
        { h: 'La propagation', tab: { h: ['Axone', 'Mode', 'Vitesse'], r: [['Sans myéline', 'Continue, de proche en proche', 'Lente'], ['Myélinisé', 'Saltatoire, de nœud de Ranvier en nœud de Ranvier', 'Rapide']] } },
        { h: 'En pathologie', l: ['<b>Sclérose en plaques</b> : la myéline est attaquée → faiblesse, troubles de la coordination.', '<b>Épilepsie</b> : neurones trop excitables → crises.', '<b>Hyperkaliémie</b> : repolarisation perturbée → troubles du rythme, arrêt cardiaque, faiblesse musculaire.'] }
      ],
      chiffres: [['−70 mV', 'repos'], ['−55 mV', 'seuil'], ['+30 mV', 'pic'], ['−80 mV', 'hyperpolarisation'], ['3 / 2', 'Na⁺ sortis / K⁺ entrés par la pompe']],
      pieges: ['Dépolarisation = <b>sodium entre</b>.', 'Repolarisation = <b>potassium sort</b>.', 'Myéline = signal <b>plus rapide</b>.'],
      retenir: ['Repos négatif.', 'Tout ou rien.', 'Na⁺ entre, K⁺ sort, pompe.', 'Saltatoire = myéline.'],
      doutes: ['Valeur du potentiel de repos : −70 mV pour le neurone dans ce cours ; le cours sur la fonction cardiaque donne −90 mV pour la cellule du cœur. Les deux sont exacts : la valeur dépend du type de cellule.']
    },
    ouvertes: [
      { q: 'Décris les étapes du potentiel d\'action.', attendu: 'Au repos, l\'intérieur de la cellule est négatif, environ −70 mV. Si un stimulus atteint le seuil, environ −55 mV, les canaux sodium s\'ouvrent : le sodium entre et l\'intérieur devient positif, jusqu\'à environ +30 mV, c\'est la dépolarisation. Puis les canaux sodium se ferment et les canaux potassium s\'ouvrent : le potassium sort, c\'est la repolarisation. Le potassium sort un peu trop : hyperpolarisation vers −80 mV, période réfractaire. Enfin la pompe sodium-potassium, grâce à l\'ATP, rétablit les concentrations et le potentiel de repos. C\'est un phénomène en tout ou rien.', cles: ['Repos ≈ −70 mV', 'Seuil ≈ −55 mV', 'Dépolarisation : entrée de Na⁺', 'Repolarisation : sortie de K⁺', 'Hyperpolarisation, période réfractaire', 'Pompe Na⁺/K⁺', 'Tout ou rien'] }
    ],
    tableaux: [
      { titre: 'Les étapes du potentiel d\'action', chaine: [{ n: 'Repos', fixe: true, sous: '−70 mV' }, { n: 'Dépolarisation', alt: ['depolarisation'], sous: 'Na⁺ entre' }, { n: 'Repolarisation', sous: 'K⁺ sort' }, { n: 'Hyperpolarisation', sous: 'réfractaire' }] },
      { titre: 'Quel ion ?', cols: ['Événement', 'Ion'], larg: [420, 200], lignes: [L('Entre pendant la dépolarisation', 'Sodium', ['Na', 'Na+']), L('Sort pendant la repolarisation', 'Potassium', ['K', 'K+']), L('Plus concentré à l\'intérieur au repos', 'Potassium', ['K', 'K+'])] }
    ]
  });

  IFSI.rti({ id: 'r-b1-organisation', chapitre: CH, cours: 'Les niveaux d\'organisation du corps humain', nom: 'Niveaux d\'organisation et anatomie', icone: '🧍', couleur: '#577590', lieu: 'Laboratoire',
    fiche: [
      'Niveaux : chimique (atomes, molécules) → cellulaire → tissulaire (4 tissus) → organe (au moins deux tissus) → système → organisme.',
      'Anatomie : description des structures (descriptive, régionale, fonctionnelle). Physiologie : fonctionnement normal. Pathologie : maladies.',
      'Plans : sagittal (droite / gauche), transversal ou axial (haut / bas), frontal ou coronal (avant / arrière).',
      'Position anatomique : debout, face à l\'observateur, regard horizontal, bras le long du corps, paumes vers l\'avant (supination).',
      'Termes : antérieur (ventral) / postérieur (dorsal) ; supérieur / inférieur ; médial (près de la ligne médiane) / latéral ; proximal (près de l\'attache) / distal.',
      'Squelette axial : crâne, colonne, sternum, côtes. Appendiculaire : ceintures et membres.',
      'Cavités : crânienne (cerveau), spinale (moelle), thoracique (cœur, poumons), abdominale (estomac, intestins, foie, pancréas, reins), pelvienne (vessie, rectum, organes génitaux).',
      'Neuf régions de l\'abdomen : hypocondres droit et gauche, épigastre, flancs droit et gauche, région ombilicale, fosses iliaques droite et gauche, hypogastre.'
    ],
    questions: [
      { t: 'qcm', q: 'Quel est l\'ordre des niveaux d\'organisation ?', c: ['Chimique, cellulaire, tissulaire, organe, système, organisme', 'Organe, tissu, cellule, molécule', 'Cellulaire, chimique, organe, tissu', 'Tissu, organisme, cellule'], r: 0, e: '' },
      { t: 'qcm', q: 'Un organe est fait d\'au moins :', c: ['Deux types de tissus', 'Un seul type de cellule', 'Dix cellules', 'Un système'], r: 0, e: '' },
      { t: 'qcm', q: 'Qu\'étudie la physiologie ?', c: ['Le fonctionnement normal du corps', 'Les maladies', 'La forme des organes', 'Les médicaments'], r: 0, e: 'La pathologie étudie les maladies, l\'anatomie les structures.' },
      { t: 'qcm', q: 'Quel plan sépare le corps en moitiés droite et gauche ?', c: ['Le plan sagittal', 'Le plan frontal', 'Le plan transversal', 'Le plan horizontal'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel plan sépare l\'avant de l\'arrière ?', c: ['Le plan frontal (coronal)', 'Le plan sagittal', 'Le plan transversal', 'Aucun'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel plan sépare le haut du bas ?', c: ['Le plan transversal (axial)', 'Le plan frontal', 'Le plan sagittal', 'Le plan médian'], r: 0, e: 'C\'est le plan des coupes de scanner.' },
      { t: 'qcm', q: 'Dans la position anatomique, les paumes sont :', c: ['Tournées vers l\'avant (supination)', 'Tournées vers l\'arrière', 'Contre les cuisses', 'Vers le haut'], r: 0, e: '' },
      { t: 'qcm', q: 'Que signifie « distal » ?', c: ['Éloigné du point d\'attache du membre', 'Proche du point d\'attache', 'Vers l\'avant', 'Vers la ligne médiane'], r: 0, e: 'La main est distale par rapport au coude.' },
      { t: 'qcm', q: 'Que signifie « médial » ?', c: ['Proche de la ligne médiane', 'Éloigné de la ligne médiane', 'Vers l\'arrière', 'Vers le haut'], r: 0, e: 'Latéral = plus loin de la ligne médiane.' },
      { t: 'qcm', q: 'Antérieur est synonyme de :', c: ['Ventral', 'Dorsal', 'Distal', 'Latéral'], r: 0, e: 'Postérieur = dorsal.' },
      { t: 'multi', q: 'Que comprend le squelette axial ?', c: ['Le crâne', 'La colonne vertébrale', 'Le sternum et les côtes', 'Le fémur'], r: [0, 1, 2], e: 'Le fémur appartient au squelette appendiculaire.' },
      { t: 'qcm', q: 'Dans quelle cavité se trouvent le cœur et les poumons ?', c: ['Thoracique', 'Abdominale', 'Pelvienne', 'Crânienne'], r: 0, e: '' },
      { t: 'qcm', q: 'Dans quelle cavité se trouve la vessie ?', c: ['Pelvienne', 'Thoracique', 'Crânienne', 'Spinale'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel muscle sépare la cavité thoracique de la cavité abdominale ?', c: ['Le diaphragme', 'Le psoas', 'Le grand droit', 'Le cœur'], r: 0, e: '' },
      { t: 'qcm', q: 'Quelle région de l\'abdomen se trouve en haut et au centre ?', c: ['L\'épigastre', 'L\'hypogastre', 'La fosse iliaque droite', 'Le flanc gauche'], r: 0, e: 'L\'hypogastre est en bas et au centre.' },
      { t: 'qcm', q: 'Dans quelle région de l\'abdomen se trouve habituellement l\'appendice ?', c: ['La fosse iliaque droite', 'L\'hypocondre gauche', 'L\'épigastre', 'Le flanc gauche'], r: 0, e: '' },
      { t: 'qcm', q: 'Le foie se trouve surtout dans :', c: ['L\'hypocondre droit', 'L\'hypocondre gauche', 'La fosse iliaque gauche', 'L\'hypogastre'], r: 0, e: '' }
    ],
    fiche_complete: {
      essentiel: ['Le corps s\'organise du <b>chimique</b> à l\'<b>organisme</b>.', 'Pour décrire, on utilise une <b>position de référence</b>, des <b>plans</b> et des <b>termes</b> précis.'],
      sections: [
        { h: 'Les niveaux', tab: { h: ['Niveau', 'Exemple'], r: [['Chimique', 'Atomes, molécules (ADN)'], ['Cellulaire', 'Neurone'], ['Tissulaire', 'Épithélial, conjonctif, musculaire, nerveux'], ['Organe', 'Plein (foie) ou creux (estomac)'], ['Système', 'Système digestif'], ['Organisme', 'L\'être humain entier']] } },
        { h: 'Les plans et la position', tab: { h: ['Plan', 'Sépare'], r: [['Sagittal (médian)', 'Droite / gauche'], ['Frontal (coronal)', 'Avant / arrière'], ['Transversal (axial)', 'Haut / bas']] }, note: 'Position anatomique : debout, face à nous, regard horizontal, membres inférieurs tendus, bras le long du corps, <b>paumes vers l\'avant</b>.' },
        { h: 'Les termes de direction', tab: { h: ['Terme', 'Sens', 'Contraire'], r: [['Antérieur (ventral)', 'Vers l\'avant', 'Postérieur (dorsal)'], ['Supérieur', 'Vers la tête', 'Inférieur'], ['Médial', 'Vers la ligne médiane', 'Latéral'], ['Proximal', 'Près de l\'attache du membre', 'Distal']] } },
        { h: 'Squelette et cavités', tab: { h: ['Cavité', 'Contenu', 'Limites'], r: [['Crânienne', 'Encéphale', 'Os du crâne'], ['Spinale', 'Moelle spinale', 'Canal vertébral'], ['Thoracique', 'Cœur, poumons, trachée, œsophage', 'Cage thoracique, diaphragme'], ['Abdominale', 'Estomac, intestins, foie, pancréas, reins, surrénales', 'Diaphragme, muscles abdominaux, vertèbres lombaires'], ['Pelvienne', 'Vessie, rectum, côlon sigmoïde, organes génitaux', 'Bassin, sacrum, plancher pelvien']] }, note: 'Squelette <b>axial</b> (crâne, colonne, sternum, côtes) et <b>appendiculaire</b> (ceintures et membres).' },
        { h: 'Les neuf régions de l\'abdomen', tab: { h: ['Côté droit du patient', 'Centre', 'Côté gauche du patient'], r: [['Hypocondre droit (foie)', 'Épigastre (estomac)', 'Hypocondre gauche (rate)'], ['Flanc droit', 'Région ombilicale', 'Flanc gauche'], ['Fosse iliaque droite (appendice)', 'Hypogastre (vessie)', 'Fosse iliaque gauche']] } }
      ],
      pieges: ['Sagittal = <b>droite / gauche</b>.', 'Les côtés sont ceux <b>du patient</b>, pas de l\'observateur.', 'Proximal / distal : pour les <b>membres</b>.'],
      retenir: ['Chimique → organisme.', 'Sagittal, frontal, transversal.', 'Antérieur, médial, proximal et leurs contraires.', '5 cavités, 9 régions de l\'abdomen.'],
      doutes: ['Les organes indiqués entre parenthèses dans les neuf régions sont des repères classiques que j\'ai ajoutés ; le cours ne liste que le nom des régions.']
    },
    ouvertes: [
      { q: 'Décris la position anatomique de référence et les trois plans anatomiques.', attendu: 'La position anatomique est celle d\'un sujet debout, face à l\'observateur, regard horizontal, membres inférieurs tendus et parallèles, bras le long du corps, avant-bras et mains en supination, paumes vers l\'avant. Le plan sagittal sépare le corps en parties droite et gauche ; le plan frontal ou coronal en parties antérieure et postérieure ; le plan transversal ou axial en parties supérieure et inférieure.', cles: ['Debout, face à l\'observateur', 'Regard horizontal', 'Bras le long du corps, paumes vers l\'avant', 'Sagittal : droite / gauche', 'Frontal : avant / arrière', 'Transversal : haut / bas'] }
    ],
    tableaux: [
      { titre: 'Les plans anatomiques', cols: ['Ce que le plan sépare', 'Plan'], larg: [380, 240], lignes: [L('Droite et gauche', 'Sagittal', ['médian']), L('Avant et arrière', 'Frontal', ['coronal']), L('Haut et bas', 'Transversal', ['axial', 'horizontal'])] },
      { titre: 'Les termes contraires', cols: ['Terme', 'Contraire'], larg: [300, 300], lignes: [L('Antérieur', 'Postérieur', ['dorsal']), L('Médial', 'Latéral'), L('Proximal', 'Distal'), L('Supérieur', 'Inférieur')] },
      { titre: 'Dans quelle cavité ?', cols: ['Organe', 'Cavité'], larg: [300, 300], lignes: [L('Cœur', 'Thoracique'), L('Foie', 'Abdominale'), L('Vessie', 'Pelvienne'), L('Moelle spinale', 'Spinale', ['vertébrale', 'canal vertébral'])] },
      { titre: 'Les régions de l\'abdomen', cols: ['Organe repère', 'Région'], larg: [300, 300], lignes: [L('Foie', 'Hypocondre droit'), L('Estomac', 'Épigastre', ['epigastre', 'région épigastrique']), L('Appendice', 'Fosse iliaque droite', ['FID']), L('Vessie', 'Hypogastre', ['région hypogastrique'])] }
    ]
  });
})();
