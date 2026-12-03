/* Réussis ton IFSI — Fonctionnement du corps humain (3) : la cellule, le cycle cellulaire, les tissus. Notes réécrites pour le jeu. */
(() => {
  const L = IFSI.rtiL, CH = 'Fonctionnement du corps humain';

  IFSI.rti({ id: 'r-b1-cellule', chapitre: CH, cours: 'La cellule humaine', nom: 'La cellule humaine', icone: '🔬', couleur: '#2a9d8f', lieu: 'Laboratoire',
    fiche: [
      'L\'être humain compte des dizaines de milliers de milliards de cellules, d\'environ 200 à 250 types. Trois parties : membrane, cytoplasme, noyau.',
      'Exceptions : la cellule musculaire striée a plusieurs noyaux ; le globule rouge mature n\'en a plus (place pour l\'hémoglobine).',
      'Membrane plasmique : bicouche de phospholipides (têtes hydrophiles dehors, queues hydrophobes dedans), protéines, cholestérol ; modèle de la mosaïque fluide. Glycocalyx : sucres de surface, identité et adhérence.',
      'Cytoplasme = cytosol (liquide) + organites + inclusions ; siège de nombreuses réactions (glycolyse).',
      'Noyau : double membrane percée de pores, chromatine (ADN), nucléole (fabrique les ribosomes). 46 chromosomes, 23 dans les gamètes.',
      'Réticulum rugueux (ribosomes) : fabrique les protéines. Réticulum lisse : lipides, détoxification (foie), réserve de calcium (muscle), glycogène → glucose.',
      'Ribosomes : traduction de l\'ARN messager en protéine. Appareil de Golgi : modifie, trie et expédie (face cis reçoit, face trans expédie), forme les lysosomes.',
      'Mitochondries : double membrane avec crêtes, ADN propre ; produisent l\'ATP par la respiration cellulaire ; rôle dans l\'apoptose.',
      'Lysosomes : enzymes digestives, recyclage. Cytosquelette : microfilaments, filaments intermédiaires, microtubules (forme, mouvement, transport, fuseau de division).'
    ],
    questions: [
      { t: 'multi', q: 'Quelles sont les trois parties communes à presque toutes les cellules humaines ?', c: ['La membrane plasmique', 'Le cytoplasme', 'Le noyau', 'La paroi de cellulose'], r: [0, 1, 2], e: 'La paroi de cellulose est végétale.' },
      { t: 'qcm', q: 'Quelle cellule humaine n\'a pas de noyau à maturité ?', c: ['Le globule rouge', 'Le neurone', 'La cellule du foie', 'La cellule de la peau'], r: 0, e: 'Il le perd pour laisser plus de place à l\'hémoglobine.' },
      { t: 'qcm', q: 'Quelle cellule possède plusieurs noyaux ?', c: ['La cellule musculaire striée', 'Le globule rouge', 'Le spermatozoïde', 'La plaquette'], r: 0, e: '' },
      { t: 'qcm', q: 'Comment sont orientés les phospholipides dans la membrane ?', c: ['Têtes hydrophiles vers l\'extérieur, queues hydrophobes vers l\'intérieur', 'Queues vers l\'extérieur', 'Au hasard', 'Tous à plat'], r: 0, e: 'Ils forment une bicouche.' },
      { t: 'qcm', q: 'Quel est le rôle du cholestérol dans la membrane ?', c: ['La stabiliser et garder sa fluidité', 'Transporter l\'oxygène', 'Fabriquer l\'ATP', 'Digérer les déchets'], r: 0, e: '' },
      { t: 'qcm', q: 'Comment appelle-t-on le modèle qui décrit la membrane ?', c: ['La mosaïque fluide', 'La double hélice', 'Le feuillet bêta', 'La bicouche rigide'], r: 0, e: 'Lipides et protéines se déplacent dans le plan de la membrane.' },
      { t: 'qcm', q: 'À quoi sert le glycocalyx ?', c: ['À l\'identification et à l\'adhérence des cellules', 'À produire l\'énergie', 'À répliquer l\'ADN', 'À digérer'], r: 0, e: 'Il porte notamment les antigènes des groupes sanguins.' },
      { t: 'qcm', q: 'Qu\'est-ce que le cytosol ?', c: ['La partie liquide du cytoplasme', 'Le contenu du noyau', 'Une membrane', 'Un organite'], r: 0, e: 'On l\'appelle aussi hyaloplasme.' },
      { t: 'qcm', q: 'Que fabrique le nucléole ?', c: ['Les composants des ribosomes', 'L\'ATP', 'Les lipides', 'Les lysosomes'], r: 0, e: 'Il se trouve dans le noyau.' },
      { t: 'qcm', q: 'Combien de chromosomes possède une cellule humaine non sexuelle ?', c: ['46', '23', '92', '48'], r: 0, e: 'Les gamètes en ont 23.' },
      { t: 'qcm', q: 'Quel organite fabrique les protéines destinées à être exportées ?', c: ['Le réticulum endoplasmique rugueux', 'Le réticulum lisse', 'Le lysosome', 'La mitochondrie'], r: 0, e: 'Ses ribosomes lui donnent son aspect rugueux.' },
      { t: 'multi', q: 'Quels rôles a le réticulum endoplasmique lisse ?', c: ['Synthèse des lipides', 'Détoxification dans le foie', 'Réserve de calcium dans le muscle', 'Production d\'ATP'], r: [0, 1, 2], e: 'L\'ATP est produit par les mitochondries.' },
      { t: 'qcm', q: 'Que font les ribosomes ?', c: ['Ils traduisent l\'ARN messager en protéine', 'Ils digèrent les déchets', 'Ils produisent l\'ATP', 'Ils stockent l\'ADN'], r: 0, e: 'Avec l\'aide des ARN de transfert.' },
      { t: 'qcm', q: 'Quel organite modifie, trie et expédie les protéines ?', c: ['L\'appareil de Golgi', 'Le noyau', 'La mitochondrie', 'Le cytosquelette'], r: 0, e: 'La face cis reçoit, la face trans expédie.' },
      { t: 'qcm', q: 'Quel organite produit l\'ATP ?', c: ['La mitochondrie', 'Le lysosome', 'Le Golgi', 'Le nucléole'], r: 0, e: 'C\'est la centrale énergétique de la cellule.' },
      { t: 'qcm', q: 'Quelle particularité a la mitochondrie ?', c: ['Elle possède son propre ADN', 'Elle n\'a pas de membrane', 'Elle est dans le noyau', 'Elle fabrique les ribosomes'], r: 0, e: 'Elle a aussi une double membrane, l\'interne repliée en crêtes.' },
      { t: 'qcm', q: 'Quel organite digère et recycle les déchets ?', c: ['Le lysosome', 'Le ribosome', 'Le noyau', 'Le réticulum rugueux'], r: 0, e: 'Il contient des enzymes digestives.' },
      { t: 'multi', q: 'De quoi est fait le cytosquelette ?', c: ['Microfilaments', 'Filaments intermédiaires', 'Microtubules', 'Phospholipides'], r: [0, 1, 2], e: 'Les microtubules forment aussi le fuseau de division.' },
      { t: 'qcm', q: 'Quel est le rôle des microtubules pendant la mitose ?', c: ['Former le fuseau qui sépare les chromosomes', 'Produire l\'énergie', 'Digérer les chromosomes', 'Aucun'], r: 0, e: '' }
    ],
    fiche_complete: {
      essentiel: ['La cellule humaine = <b>membrane</b> + <b>cytoplasme</b> + <b>noyau</b>.', 'Chaque <b>organite</b> a un métier : énergie, fabrication, tri, recyclage, structure.', 'De l\'ADN à la protéine : noyau → ribosome (réticulum rugueux) → Golgi → destination.'],
      sections: [
        { h: 'La membrane plasmique', l: ['Enveloppe très fine (≈ 0,01 µm) qui protège et régule les échanges.', '<b>Bicouche de phospholipides</b> : têtes hydrophiles dehors, queues hydrophobes dedans.', '<b>Protéines</b> intégrales (canaux, transporteurs, récepteurs) et périphériques.', '<b>Cholestérol</b> : stabilité et fluidité. <b>Glycoprotéines, glycolipides</b> : reconnaissance.', '<b>Mosaïque fluide</b> : les éléments bougent dans le plan de la membrane.', '<b>Glycocalyx</b> : sucres de surface ; renfort, adhérence, récepteurs, identité (groupes sanguins).'] },
        { h: 'Les organites', tab: { h: ['Organite', 'Structure', 'Rôle'], r: [['Noyau', 'Double membrane avec pores ; chromatine ; nucléole', 'Stocke l\'ADN, dirige la cellule, réplique l\'ADN, fabrique les ribosomes'], ['Réticulum rugueux', 'Sacs et tubules couverts de ribosomes, reliés au noyau', 'Synthèse et repliement des protéines'], ['Réticulum lisse', 'Sans ribosomes', 'Lipides, détoxification, calcium, glycogène → glucose'], ['Ribosomes', 'Libres ou fixés au réticulum', 'Traduction de l\'ARNm en protéine'], ['Appareil de Golgi', 'Saccules empilés ; face cis et face trans', 'Modifie, trie, expédie ; forme les lysosomes'], ['Mitochondrie', 'Double membrane, crêtes, ADN propre', 'ATP (respiration cellulaire), apoptose'], ['Lysosome', 'Vésicule d\'enzymes', 'Digestion, recyclage'], ['Cytosquelette', 'Microfilaments, filaments intermédiaires, microtubules', 'Forme, mouvement, transport, fuseau de division']] } },
        { h: 'Le cytoplasme', l: ['Cytosol (liquide) + organites + inclusions (glycogène, gouttelettes de lipides).', 'Lieu de nombreuses réactions : la <b>glycolyse</b> s\'y déroule.'] }
      ],
      chiffres: [['46', 'chromosomes (23 dans les gamètes)'], ['≈ 0,01 µm', 'épaisseur de la membrane']],
      pieges: ['Rugueux = <b>protéines</b> ; lisse = <b>lipides</b> et détoxification.', 'Le globule rouge mature n\'a <b>pas</b> de noyau.', 'La mitochondrie a son <b>propre ADN</b>.'],
      retenir: ['Membrane : mosaïque fluide.', 'Noyau : ADN, nucléole.', 'Réticulum, ribosome, Golgi : la chaîne des protéines.', 'Mitochondrie : ATP.', 'Lysosome : recyclage.'],
      doutes: ['Nombre de cellules et de types cellulaires : ce cours donne 60 000 milliards et 250 types, le cours « Introduction au vivant » environ 200. Ce sont des estimations.', 'Ce cours écrit que l\'ATP est la « seule source d\'énergie » de la cellule : c\'est la principale, pas la seule molécule énergétique.']
    },
    ouvertes: [
      { q: 'Décris le trajet d\'une protéine destinée à être exportée hors de la cellule.', attendu: 'Le gène est transcrit en ARN messager dans le noyau ; l\'ARN messager sort par les pores nucléaires. Il est traduit par les ribosomes fixés au réticulum endoplasmique rugueux, où la protéine est repliée et modifiée. Des vésicules la conduisent à la face cis de l\'appareil de Golgi, qui la modifie encore, la trie et l\'emballe ; elle quitte la face trans dans une vésicule de sécrétion, qui fusionne avec la membrane plasmique : c\'est l\'exocytose.', cles: ['Transcription dans le noyau', 'ARN messager par les pores', 'Traduction sur le réticulum rugueux', 'Appareil de Golgi : face cis puis trans', 'Vésicule de sécrétion', 'Exocytose'] },
      { q: 'Décris la structure de la membrane plasmique et ses rôles.', attendu: 'C\'est une bicouche de phospholipides dont les têtes hydrophiles sont tournées vers l\'eau et les queues hydrophobes vers l\'intérieur. Elle contient des protéines intégrales et périphériques, du cholestérol qui la stabilise, et des glycoprotéines et glycolipides formant le glycocalyx. Ses éléments se déplacent : c\'est la mosaïque fluide. Elle protège la cellule, régule les échanges, reçoit des signaux grâce à ses récepteurs, et porte l\'identité de la cellule.', cles: ['Bicouche de phospholipides', 'Têtes hydrophiles, queues hydrophobes', 'Protéines, cholestérol', 'Glycocalyx', 'Mosaïque fluide', 'Protection, échanges, signaux, identité'] }
    ],
    tableaux: [
      { titre: 'Quel organite ?', cols: ['Rôle', 'Organite'], larg: [400, 240], lignes: [L('Produit l\'ATP', 'Mitochondrie', ['mitochondries']), L('Trie et expédie les protéines', 'Appareil de Golgi', ['golgi']), L('Digère et recycle', 'Lysosome', ['lysosomes']), L('Traduit l\'ARN messager', 'Ribosome', ['ribosomes']), L('Fabrique les ribosomes', 'Nucléole'), L('Détoxifie dans le foie', 'Réticulum lisse', ['réticulum endoplasmique lisse', 'REL'])] },
      { titre: 'Le trajet d\'une protéine exportée', chaine: [{ n: 'Noyau', fixe: true, sous: 'ARN messager' }, { n: 'Réticulum rugueux', alt: ['réticulum endoplasmique rugueux', 'REG', 'RER'] }, { n: 'Appareil de Golgi', alt: ['golgi'] }, { n: 'Exocytose', alt: ['vésicule de sécrétion', 'membrane plasmique'] }] }
    ]
  });

  IFSI.rti({ id: 'r-b1-cycle', chapitre: CH, cours: 'Le cycle cellulaire', nom: 'Le cycle cellulaire', icone: '🔄', couleur: '#264653', lieu: 'Laboratoire',
    fiche: [
      'Cellules somatiques diploïdes (2n = 46, 23 paires dont 22 paires d\'autosomes et 1 paire sexuelle). Gamètes haploïdes (n = 23).',
      'Hors division, l\'ADN est diffus (chromatine) ; il se condense en chromosomes visibles pendant la division (caryotype).',
      'Interphase (≈ 90 % du cycle) : G1 croissance et fonction (ou sortie en G0, repos ; les neurones y restent), S réplication de l\'ADN (chromosomes à deux chromatides), G2 vérification et préparation.',
      'Mitose (cellules somatiques) : prophase, métaphase, anaphase, télophase → 2 cellules filles identiques. Rôle : croissance, renouvellement, cicatrisation.',
      'Méiose (cellules germinales) : deux divisions → 4 cellules haploïdes différentes. Méiose I réductionnelle (sépare les homologues), méiose II équationnelle (sépare les chromatides).',
      'Brassage intrachromosomique (crossing-over en prophase I) et interchromosomique (répartition au hasard en métaphase I, plus de 8 millions de combinaisons) : diversité génétique.'
    ],
    questions: [
      { t: 'qcm', q: 'Combien de chromosomes a une cellule somatique humaine ?', c: ['46 (2n)', '23 (n)', '92', '44'], r: 0, e: '23 paires : 22 paires d\'autosomes et une paire de chromosomes sexuels.' },
      { t: 'qcm', q: 'Une cellule haploïde possède :', c: ['Un seul jeu de chromosomes (23)', 'Deux jeux (46)', 'Aucun chromosome', 'Quatre jeux'], r: 0, e: 'C\'est le cas des gamètes.' },
      { t: 'qcm', q: 'Qu\'est-ce qu\'un caryotype ?', c: ['La présentation ordonnée des chromosomes condensés d\'une cellule', 'Une prise de sang', 'Un organite', 'Une phase du cycle'], r: 0, e: '' },
      { t: 'qcm', q: 'Quelle part du cycle l\'interphase représente-t-elle environ ?', c: ['90 %', '10 %', '50 %', '1 %'], r: 0, e: 'C\'est la période où la cellule vit et se prépare.' },
      { t: 'qcm', q: 'Que se passe-t-il en phase S ?', c: ['L\'ADN est répliqué', 'La cellule se divise', 'La cellule entre au repos', 'Les chromosomes se séparent'], r: 0, e: 'Chaque chromosome passe à deux chromatides sœurs reliées par un centromère.' },
      { t: 'qcm', q: 'Qu\'est-ce que la phase G0 ?', c: ['Un état de repos où la cellule ne se divise pas', 'La réplication', 'La mitose', 'La mort cellulaire'], r: 0, e: 'Les neurones y restent de façon permanente.' },
      { t: 'qcm', q: 'Que fait la cellule en phase G2 ?', c: ['Elle vérifie la réplication et prépare la division', 'Elle réplique son ADN', 'Elle meurt', 'Elle fusionne avec une autre'], r: 0, e: 'Elle fabrique notamment les protéines du fuseau.' },
      { t: 'qcm', q: 'Dans quel ordre se déroulent les phases de la mitose ?', c: ['Prophase, métaphase, anaphase, télophase', 'Métaphase, prophase, télophase, anaphase', 'Anaphase, prophase, métaphase, télophase', 'Télophase, anaphase, métaphase, prophase'], r: 0, e: '' },
      { t: 'qcm', q: 'Que produit une mitose ?', c: ['Deux cellules filles identiques', 'Quatre cellules différentes', 'Un gamète', 'Une cellule sans noyau'], r: 0, e: 'Elle sert à la croissance et à la réparation.' },
      { t: 'qcm', q: 'Que produit une méiose ?', c: ['Quatre cellules haploïdes génétiquement différentes', 'Deux cellules identiques', 'Une cellule diploïde', 'Des neurones'], r: 0, e: 'Ce sont les gamètes.' },
      { t: 'qcm', q: 'Pourquoi la méiose I est-elle dite réductionnelle ?', c: ['Elle divise par deux le nombre de chromosomes', 'Elle réduit la taille de la cellule', 'Elle détruit l\'ADN', 'Elle réduit les mitochondries'], r: 0, e: 'Elle sépare les chromosomes homologues.' },
      { t: 'qcm', q: 'Que sépare la méiose II ?', c: ['Les chromatides sœurs', 'Les chromosomes homologues', 'Le noyau et le cytoplasme', 'Les mitochondries'], r: 0, e: 'Elle ressemble à une mitose.' },
      { t: 'qcm', q: 'Qu\'est-ce que le crossing-over ?', c: ['Un échange de segments d\'ADN entre chromosomes homologues', 'La réplication de l\'ADN', 'La fécondation', 'Une mutation'], r: 0, e: 'Il a lieu en prophase I : c\'est le brassage intrachromosomique.' },
      { t: 'qcm', q: 'Qu\'est-ce que le brassage interchromosomique ?', c: ['La répartition au hasard des chromosomes paternels et maternels', 'L\'échange de segments d\'ADN', 'La fusion des gamètes', 'La mort des cellules'], r: 0, e: 'Plus de 8 millions de combinaisons possibles.' },
      { t: 'qcm', q: 'Comment le zygote retrouve-t-il 46 chromosomes ?', c: ['Par la fusion de deux gamètes de 23 chromosomes', 'Par une mitose', 'Par une réplication', 'Il n\'en a que 23'], r: 0, e: '' },
      { t: 'vf', q: 'Les neurones se divisent régulièrement par mitose.', r: false, e: 'Ils restent en G0 de façon permanente après leur différenciation.' }
    ],
    fiche_complete: {
      essentiel: ['Le cycle cellulaire = <b>interphase</b> (préparation) + <b>division</b>.', '<b>Mitose</b> : 1 cellule → 2 identiques (corps). <b>Méiose</b> : 1 cellule → 4 haploïdes différentes (gamètes).', 'La méiose crée la <b>diversité génétique</b>.'],
      sections: [
        { h: 'Diploïde et haploïde', l: ['<b>Diploïde</b> (2n = 46) : cellules du corps ; 22 paires d\'autosomes + 1 paire sexuelle (XX ou XY).', '<b>Haploïde</b> (n = 23) : gamètes.', 'ADN diffus (chromatine) la plupart du temps ; condensé en chromosomes pendant la division.'] },
        { h: 'L\'interphase', tab: { h: ['Phase', 'Ce qui se passe'], r: [['G1', 'Croissance, la cellule fait son travail ; peut sortir en G0'], ['G0', 'Repos ; permanent pour les neurones'], ['S', 'Réplication de l\'ADN : chromosomes à 2 chromatides sœurs'], ['G2', 'Vérification, fabrication des protéines du fuseau']] } },
        { h: 'Mitose ou méiose', tab: { h: ['', 'Mitose', 'Méiose'], r: [['Cellules', 'Somatiques', 'Germinales'], ['Divisions', 'Une', 'Deux'], ['Résultat', '2 cellules identiques diploïdes', '4 cellules haploïdes différentes'], ['Rôle', 'Croissance, renouvellement, cicatrisation', 'Reproduction sexuée, diversité']] },
          note: 'Mitose : <b>prophase, métaphase, anaphase, télophase</b>. Méiose I réductionnelle (homologues séparés), méiose II équationnelle (chromatides séparées).' },
        { h: 'Le brassage génétique', l: ['<b>Intrachromosomique</b> : crossing-over en prophase I, échange de segments entre chromatides de chromosomes homologues.', '<b>Interchromosomique</b> : répartition au hasard des homologues en métaphase I ; 2²³, plus de 8 millions de combinaisons.', 'La fécondation ajoute encore du hasard.'] }
      ],
      chiffres: [['2n = 46', 'cellule somatique'], ['n = 23', 'gamète'], ['≈ 90 %', 'du cycle en interphase'], ['> 8 millions', 'combinaisons du brassage interchromosomique']],
      pieges: ['Mitose → <b>2</b> cellules <b>identiques</b> ; méiose → <b>4</b> cellules <b>différentes</b>.', 'Réplication en phase <b>S</b>, pas pendant la mitose.', 'Méiose <b>I</b> = homologues ; méiose <b>II</b> = chromatides.'],
      retenir: ['G1, S, G2 puis division.', 'Prophase, métaphase, anaphase, télophase.', 'Méiose : réductionnelle puis équationnelle.', 'Crossing-over + répartition au hasard = diversité.']
    },
    ouvertes: [
      { q: 'Compare mitose et méiose.', attendu: 'La mitose concerne les cellules somatiques : une seule division donne deux cellules filles diploïdes identiques à la cellule mère ; elle sert à la croissance, au renouvellement des tissus et à la cicatrisation. La méiose concerne les cellules germinales : deux divisions successives donnent quatre cellules haploïdes génétiquement différentes, les gamètes ; la méiose I sépare les chromosomes homologues, la méiose II les chromatides ; le crossing-over et la répartition au hasard des chromosomes créent la diversité génétique.', cles: ['Mitose : cellules somatiques', 'Une division, 2 cellules identiques diploïdes', 'Croissance, réparation', 'Méiose : cellules germinales', 'Deux divisions, 4 cellules haploïdes différentes', 'Brassage génétique'] },
      { q: 'Décris les étapes de l\'interphase.', attendu: 'En G1, la cellule grandit et accomplit sa fonction ; elle peut sortir du cycle en G0, au repos, comme le font définitivement les neurones. En S, l\'ADN est répliqué : chaque chromosome est formé de deux chromatides sœurs reliées par un centromère. En G2, la cellule vérifie la réplication et fabrique les protéines nécessaires à la division, comme celles du fuseau. L\'interphase occupe environ 90 % du cycle.', cles: ['G1 : croissance, fonction', 'G0 : repos', 'S : réplication de l\'ADN', 'Deux chromatides sœurs', 'G2 : vérification, préparation', '≈ 90 % du cycle'] }
    ],
    tableaux: [
      { titre: 'Les phases de la mitose', chaine: [{ n: 'Prophase' }, { n: 'Métaphase', alt: ['metaphase'] }, { n: 'Anaphase' }, { n: 'Télophase', alt: ['telophase'] }] },
      { titre: 'Les phases de l\'interphase', cols: ['Ce qui se passe', 'Phase'], larg: [400, 180], lignes: [L('Croissance et fonction de la cellule', 'G1'), L('Réplication de l\'ADN', 'S'), L('Vérification, préparation de la division', 'G2'), L('Repos, hors du cycle', 'G0')] },
      { titre: 'Mitose ou méiose ?', cols: ['Caractéristique', 'Division'], larg: [400, 200], lignes: [L('4 cellules haploïdes', 'Méiose', ['meiose']), L('2 cellules identiques', 'Mitose'), L('Cicatrisation', 'Mitose'), L('Crossing-over', 'Méiose', ['meiose'])] }
    ]
  });

  IFSI.rti({ id: 'r-b1-tissus', chapitre: CH, cours: 'Les tissus et différenciations cellulaires', nom: 'Les tissus et la différenciation', icone: '🧵', couleur: '#8d99ae', lieu: 'Laboratoire',
    fiche: [
      'Cellules → tissus → organes → systèmes. Tissu : ensemble de cellules semblables qui remplissent une même fonction.',
      'Quatre tissus fondamentaux : épithélial, conjonctif, musculaire, nerveux.',
      'Épithélial : cellules serrées sur une membrane basale, peu de matrice ; revêtement et glandes. Simple (alvéoles), stratifié (peau), pseudostratifié cilié (voies respiratoires), transitionnel (vessie). Formes : pavimenteux, cubique, cylindrique.',
      'Conjonctif : cellules dispersées dans une matrice abondante (collagène, élastine, substance fondamentale) ; fibroblastes, adipocytes, chondrocytes, ostéocytes, cellules du sang.',
      'Musculaire : myocytes contractiles (actine, myosine) ; strié squelettique, cardiaque, lisse.',
      'Nerveux : neurones (corps cellulaire, dendrites qui reçoivent, axone qui transmet) et cellules gliales (soutien, protection, nutrition).',
      'Différenciation : une cellule souche se spécialise en activant certains gènes et en en éteignant d\'autres, sous l\'effet de signaux (facteurs de croissance, hormones, cellules voisines). Le plus souvent, c\'est irréversible.'
    ],
    questions: [
      { t: 'qcm', q: 'Dans quel ordre s\'organise le corps ?', c: ['Cellules → tissus → organes → systèmes', 'Organes → cellules → tissus', 'Tissus → cellules → systèmes', 'Systèmes → organes → molécules'], r: 0, e: '' },
      { t: 'multi', q: 'Quels sont les quatre tissus fondamentaux ?', c: ['Épithélial', 'Conjonctif', 'Musculaire', 'Nerveux'], r: [0, 1, 2, 3], e: 'Tout le corps est fait de ces quatre tissus.' },
      { t: 'qcm', q: 'Quel tissu a des cellules très serrées, posées sur une membrane basale ?', c: ['L\'épithélial', 'Le conjonctif', 'Le musculaire', 'Le nerveux'], r: 0, e: 'Il forme une barrière.' },
      { t: 'qcm', q: 'Quel épithélium tapisse les alvéoles pulmonaires ?', c: ['Un épithélium simple', 'Un épithélium stratifié', 'Un épithélium transitionnel', 'Aucun'], r: 0, e: 'Une seule couche facilite les échanges.' },
      { t: 'qcm', q: 'Quel épithélium protège la peau ?', c: ['Stratifié', 'Simple', 'Pseudostratifié', 'Transitionnel'], r: 0, e: 'Plusieurs couches résistent mieux.' },
      { t: 'qcm', q: 'Quel épithélium cilié tapisse les voies respiratoires ?', c: ['Pseudostratifié', 'Transitionnel', 'Stratifié', 'Simple cubique'], r: 0, e: 'Une seule couche qui paraît en avoir plusieurs.' },
      { t: 'qcm', q: 'Quel épithélium permet à la vessie de se distendre ?', c: ['Transitionnel', 'Pavimenteux simple', 'Cylindrique', 'Pseudostratifié'], r: 0, e: '' },
      { t: 'qcm', q: 'Comment sont les cellules pavimenteuses ?', c: ['Aplaties comme des écailles', 'En colonnes', 'En cubes', 'Ramifiées'], r: 0, e: 'On les trouve dans les capillaires ou l\'épiderme.' },
      { t: 'qcm', q: 'Qu\'est-ce qui caractérise le tissu conjonctif ?', c: ['Des cellules dispersées dans une matrice abondante', 'Des cellules serrées sans matrice', 'Des cellules contractiles', 'Des neurones'], r: 0, e: 'La matrice contient collagène, élastine et substance fondamentale.' },
      { t: 'multi', q: 'Quelles cellules appartiennent au tissu conjonctif ?', c: ['Fibroblastes', 'Adipocytes', 'Ostéocytes', 'Neurones'], r: [0, 1, 2], e: 'Le sang et le cartilage sont aussi des tissus conjonctifs.' },
      { t: 'qcm', q: 'Quelle fibre donne sa résistance au tissu conjonctif ?', c: ['Le collagène', 'L\'élastine', 'La myosine', 'La kératine'], r: 0, e: 'L\'élastine donne l\'élasticité.' },
      { t: 'multi', q: 'Quels sont les trois types de tissu musculaire ?', c: ['Strié squelettique', 'Cardiaque', 'Lisse', 'Conjonctif'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Quelles protéines permettent la contraction ?', c: ['Actine et myosine', 'Collagène et élastine', 'Insuline et glucagon', 'Hémoglobine et albumine'], r: 0, e: '' },
      { t: 'qcm', q: 'Quelle partie du neurone transmet le signal à la cellule suivante ?', c: ['L\'axone', 'La dendrite', 'Le noyau', 'La cellule gliale'], r: 0, e: 'Les dendrites reçoivent le signal.' },
      { t: 'qcm', q: 'Quel est le rôle des cellules gliales ?', c: ['Soutenir, protéger et nourrir les neurones', 'Transmettre l\'influx nerveux', 'Contracter les muscles', 'Produire les hormones'], r: 0, e: 'On parle aussi de névroglie.' },
      { t: 'qcm', q: 'Qu\'est-ce que la différenciation cellulaire ?', c: ['La spécialisation d\'une cellule souche dans une fonction précise', 'La division d\'une cellule', 'La mort d\'une cellule', 'La fusion de deux cellules'], r: 0, e: 'Elle passe par l\'activation de certains gènes et l\'extinction d\'autres.' },
      { t: 'multi', q: 'Quels signaux orientent la différenciation ?', c: ['Les facteurs de croissance', 'Les hormones', 'Les cellules voisines', 'La couleur des yeux'], r: [0, 1, 2], e: '' },
      { t: 'vf', q: 'La plupart des cellules spécialisées peuvent redevenir des cellules souches.', r: false, e: 'La différenciation est le plus souvent irréversible.' }
    ],
    fiche_complete: {
      essentiel: ['Quatre tissus construisent tout le corps : <b>épithélial, conjonctif, musculaire, nerveux</b>.', 'Une <b>cellule souche</b> devient spécialisée par <b>différenciation</b>.'],
      sections: [
        { h: 'Les quatre tissus', tab: { h: ['Tissu', 'Structure', 'Rôles', 'Exemples'], r: [['Épithélial', 'Cellules serrées, membrane basale, peu de matrice', 'Barrière, échanges, sécrétion', 'Peau, alvéoles, intestin, glandes'], ['Conjonctif', 'Cellules dispersées dans une matrice abondante', 'Soutien, liaison, réserve, transport', 'Derme, graisse, cartilage, os, sang'], ['Musculaire', 'Myocytes allongés, actine et myosine', 'Mouvement, force', 'Muscles squelettiques, cœur, paroi des viscères'], ['Nerveux', 'Neurones + cellules gliales', 'Communication, commande', 'Cerveau, moelle, nerfs']] } },
        { h: 'Les épithéliums', tab: { h: ['Classement', 'Type', 'Exemple'], r: [['Nombre de couches', 'Simple (une couche)', 'Alvéoles pulmonaires'], ['', 'Stratifié (plusieurs)', 'Peau'], ['', 'Pseudostratifié (paraît stratifié, souvent cilié)', 'Voies respiratoires'], ['', 'Transitionnel (change de forme)', 'Vessie'], ['Forme des cellules', 'Pavimenteuse (aplatie)', 'Capillaires, épiderme'], ['', 'Cubique', 'Glandes salivaires'], ['', 'Cylindrique (prismatique)', 'Intestin']] } },
        { h: 'La différenciation', l: ['Une cellule souche acquiert une forme et une fonction précises.', '<b>Gènes</b> : certains activés, d\'autres éteints (méthylation, acétylation : épigénétique).', '<b>Signaux</b> : facteurs de croissance, hormones, cellules voisines.', '<b>Transformation</b> : la cellule change de forme (axone du neurone) et de contenu (le globule rouge perd son noyau).', '<b>Stabilisation</b> : le plus souvent irréversible ; certains lymphocytes restent adaptables.', 'Commence dès l\'embryon (ectoderme, mésoderme, endoderme) et continue toute la vie (cicatrisation, renouvellement du sang et de la peau).'] }
      ],
      pieges: ['Épithélium <b>pseudostratifié</b> = une seule couche.', 'Le <b>sang</b> est un tissu conjonctif.', 'Dendrite <b>reçoit</b>, axone <b>transmet</b>.'],
      retenir: ['Épithélial, conjonctif, musculaire, nerveux.', 'Simple, stratifié, pseudostratifié, transitionnel.', 'Collagène = résistance ; élastine = élasticité.', 'Cellule souche → différenciation.']
    },
    ouvertes: [
      { q: 'Présente les quatre tissus fondamentaux avec leur structure et un exemple.', attendu: 'Le tissu épithélial est fait de cellules serrées posées sur une membrane basale ; il forme des barrières et des glandes, comme la peau ou la paroi des alvéoles. Le tissu conjonctif a des cellules dispersées dans une matrice riche en fibres (collagène, élastine) ; il soutient et relie, comme l\'os, le cartilage, la graisse ou le sang. Le tissu musculaire est fait de cellules contractiles contenant actine et myosine : strié squelettique, cardiaque ou lisse. Le tissu nerveux associe les neurones, qui transmettent l\'influx, et les cellules gliales qui les soutiennent.', cles: ['Épithélial : cellules serrées, membrane basale', 'Exemple : peau, alvéoles', 'Conjonctif : matrice abondante', 'Exemple : os, sang, graisse', 'Musculaire : actine, myosine ; 3 types', 'Nerveux : neurones et cellules gliales'] }
    ],
    tableaux: [
      { titre: 'Quel tissu ?', cols: ['Exemple', 'Tissu'], larg: [360, 240], lignes: [L('Os, cartilage, sang', 'Conjonctif'), L('Peau, paroi des alvéoles', 'Épithélial', ['epithelial']), L('Cœur', 'Musculaire'), L('Neurones', 'Nerveux')] },
      { titre: 'Quel épithélium ?', cols: ['Localisation', 'Épithélium'], larg: [340, 260], lignes: [L('Alvéoles pulmonaires', 'Simple'), L('Peau', 'Stratifié', ['stratifie']), L('Voies respiratoires', 'Pseudostratifié', ['pseudostratifie']), L('Vessie', 'Transitionnel')] },
      { titre: 'De la cellule au système', chaine: [{ n: 'Cellule', fixe: true }, { n: 'Tissu' }, { n: 'Organe' }, { n: 'Système', alt: ['appareil'] }] }
    ]
  });
})();
