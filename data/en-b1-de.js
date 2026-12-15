/* UE B.1.d et UE B.1.e — thèmes écrits à partir des cours e-Notitia de l'IFSI (référentiel 2026). */
(() => {
  const CH = 'UE B.1.d · Endocrinien, génital, enfant';

  /* ---------- 01 - Anatomie et physiologie du système endocrinien ---------- */
  IFSI.ifsi({ id: 'e-b1d-endocrinien', chapitre: CH, nom: 'Système endocrinien : généralités', icone: '🧪', couleur: '#7b2cbf', lieu: 'Endocrinologie',
    sources: ['UE B.1.d - Système endocrinien : généralités (J. Brossaud)'],
    fiche: [
      'Endocrinologie : discipline qui étudie les sécrétions hormonales pour diagnostiquer et traiter les troubles du système endocrinien (endo = dedans, krinien = sécréter).',
      'Hormone : messager qui agit à distance de son lieu de production, en réponse à une stimulation perçue par l’organisme.',
      'Hormones hydrosolubles (protéines et peptides comme l’insuline ou la FSH, dérivés d’acides aminés comme l’adrénaline) : elles se fixent sur des récepteurs membranaires.',
      'Récepteur membranaire : un second messager (AMPc) active des protéines déjà présentes dans la cellule.',
      'Hormones liposolubles (cortisol, hormones thyroïdiennes T3 et T4) : elles entrent dans la cellule et se fixent sur des récepteurs cytosoliques.',
      'Récepteur cytosolique : le complexe hormone-récepteur se fixe sur l’ADN et fait fabriquer de nouvelles protéines.',
      'Tissu cible : ensemble de cellules qui répondent à une hormone parce qu’elles possèdent son récepteur spécifique.',
      'Glande endocrine : elle déverse ses hormones dans le sang ou la lymphe ; une glande exocrine déverse ses sécrétions vers l’extérieur ou dans une cavité.',
      'Axe endocrinien : groupe de glandes et de tissus qui communiquent entre eux par des hormones (ex. hypothalamus, hypophyse, thyroïde).',
      'Rétrocontrôle négatif : l’hormone finale freine les glandes situées en amont de l’axe.',
      'Trois types de stimulus déclenchent une sécrétion : nerveux, humoral et hormonal.',
      'Stimulus nerveux (très rapide) : les neurotransmetteurs sympathiques font libérer adrénaline et noradrénaline par la médullosurrénale.',
      'Stimulus humoral : variation d’une concentration sanguine (calcémie captée par les parathyroïdes, glycémie captée par les cellules α et β du pancréas).',
      'Stimulus hormonal : une première hormone en fait sécréter une autre (la TSH fait libérer les hormones thyroïdiennes).'
    ],
    fiche_complete: {
      essentiel: [
        'Une <b>hormone</b> agit <b>à distance</b> de sa glande, sur des <b>tissus cibles</b> qui ont son récepteur.',
        '<b>Hydrosoluble</b> → récepteur <b>membranaire</b> + second messager (AMPc). <b>Liposoluble</b> → récepteur <b>cytosolique</b> + action sur l’ADN.',
        'Glande <b>endocrine</b> = sécrétion dans le <b>sang ou la lymphe</b>.',
        'Les axes sont régulés par <b>rétrocontrôle négatif</b>.',
        'Stimulus <b>nerveux</b>, <b>humoral</b> ou <b>hormonal</b>.'
      ],
      sections: [
        { h: 'Définitions', def: [
          ['Endocrinologie', 'Étude des sécrétions hormonales pour diagnostiquer et traiter les troubles du système endocrinien.'],
          ['Hormone', 'Messager agissant à distance de son site de production, en réponse à une stimulation.'],
          ['Tissu cible', 'Cellules capables de répondre à une hormone car elles possèdent son récepteur spécifique.'],
          ['Glande endocrine', 'Organe qui synthétise des hormones et les déverse dans le sang ou la lymphe vers des organes cibles.'],
          ['Système (axe) endocrinien', 'Glandes, organes, tissus ou amas cellulaires qui communiquent préférentiellement entre eux par des hormones.']
        ] },
        { h: 'Deux grandes familles d’hormones', tab: { h: ['', 'Hydrosolubles', 'Liposolubles'], r: [
          ['Exemples', 'Insuline, FSH (protéines, peptides) ; adrénaline (dérivé d’acide aminé)', 'Cortisol, hormones thyroïdiennes T3 et T4'],
          ['Récepteur', 'Membranaire', 'Cytosolique (dans la cellule)'],
          ['Mécanisme', 'Second messager (AMPc) qui active des protéines', 'Complexe hormone-récepteur fixé sur l’ADN : fabrication de nouvelles protéines']
        ] } },
        { h: 'Régulation : l’axe et le rétrocontrôle', p: ['Une glande 1 sécrète une hormone 1 qui stimule une glande 2, qui sécrète une hormone 2 agissant sur un tissu cible ou sur une glande 3.', 'L’hormone finale exerce un rétrocontrôle négatif : elle freine les glandes en amont, ce qui stabilise la production.'], note: 'Exemple vu en thyroïde : hypothalamus (TRH) → hypophyse (TSH) → thyroïde (T4, T3).' },
        { h: 'Les trois types de stimulus', tab: { h: ['Stimulus', 'Principe', 'Exemple'], r: [
          ['Nerveux', 'Neurotransmetteurs libérés au contact des cellules endocrines (très rapide)', 'Médullosurrénale : adrénaline et noradrénaline'],
          ['Humoral', 'Variation de la concentration sanguine d’un ion ou d’un nutriment', 'Calcémie (parathyroïdes) ; glycémie (cellules α et β des îlots pancréatiques)'],
          ['Hormonal', 'Une 1re hormone stimule la sécrétion d’une 2e', 'TSH → hormones thyroïdiennes']
        ] } }
      ],
      pieges: [
        'Endocrine (dans le sang) ≠ exocrine (vers une cavité ou l’extérieur).',
        'Le cortisol et les hormones thyroïdiennes agissent sur des récepteurs intracellulaires, pas membranaires.',
        'Le rétrocontrôle des axes est négatif : l’hormone finale freine l’axe.',
        'Le stimulus le plus rapide est le stimulus nerveux.'
      ],
      retenir: [
        'Hormone = messager à distance, action sur les tissus qui ont son récepteur.',
        'Hydrosoluble = membrane + AMPc ; liposoluble = cytosol + ADN.',
        'Axe endocrinien régulé par rétrocontrôle négatif.',
        'Stimulus nerveux, humoral (calcémie, glycémie) ou hormonal (TSH).'
      ],
      doutes: []
    },
    questions: [
      { t: 'qcm', q: 'Quelle est la définition d’une hormone dans ce cours ?', c: ['Une enzyme digestive sécrétée dans l’intestin', 'Un messager qui agit à distance de son site de production en réponse à une stimulation', 'Un neurotransmetteur qui agit uniquement dans la synapse', 'Une protéine de structure de la membrane'], r: 1, e: 'L’hormone agit à distance, sur des tissus cibles.' },
      { t: 'qcm', q: 'Une glande endocrine déverse ses hormones…', c: ['dans le tube digestif', 'à la surface de la peau', 'dans le sang ou la lymphe', 'dans les voies urinaires'], r: 2, e: 'C’est ce qui la distingue d’une glande exocrine.' },
      { t: 'multi', q: 'Quelles hormones sont hydrosolubles d’après le cours ?', c: ['Insuline', 'Cortisol', 'FSH', 'Adrénaline'], r: [0, 2, 3], e: 'Le cortisol est liposoluble.' },
      { t: 'multi', q: 'Quelles hormones sont liposolubles ?', c: ['T3', 'T4', 'Cortisol', 'Insuline'], r: [0, 1, 2], e: 'L’insuline est une protéine hydrosoluble.' },
      { t: 'qcm', q: 'Comment agit une hormone hydrosoluble ?', c: ['Elle traverse la membrane et se fixe sur l’ADN', 'Elle se fixe sur un récepteur membranaire et un second messager (AMPc) active des protéines', 'Elle détruit la cellule cible', 'Elle agit sans récepteur'], r: 1, e: 'Récepteur membranaire + second messager.' },
      { t: 'qcm', q: 'Comment agit le cortisol ?', c: ['Récepteur membranaire puis AMPc', 'Récepteur cytosolique, fixation du complexe sur l’ADN et synthèse de nouvelles protéines', 'Ouverture d’un canal ionique', 'Inhibition directe de l’ADN'], r: 1, e: 'Hormone liposoluble : récepteur intracellulaire.' },
      { t: 'vf', q: 'Le second messager cité dans le cours pour les hormones hydrosolubles est l’AMPc.', r: true, e: 'AMPc = AMP cyclique.' },
      { t: 'qcm', q: 'Qu’est-ce qu’un tissu cible ?', c: ['Un tissu qui fabrique l’hormone', 'Un tissu détruit par l’hormone', 'Un ensemble de cellules qui possèdent le récepteur spécifique de l’hormone', 'Le tissu de la glande exocrine'], r: 2, e: 'Seules les cellules qui ont le récepteur répondent.' },
      { t: 'qcm', q: 'Dans un axe endocrinien, l’hormone finale freine les glandes situées en amont. Comment s’appelle ce mécanisme ?', c: ['Rétrocontrôle positif', 'Rétrocontrôle négatif', 'Stimulus humoral', 'Sécrétion exocrine'], r: 1, e: 'Il stabilise la production hormonale.' },
      { t: 'qcm', q: 'La libération d’adrénaline par la médullosurrénale relève de quel type de stimulus ?', c: ['Humoral', 'Hormonal', 'Nerveux', 'Mécanique'], r: 2, e: 'Neurotransmetteurs des fibres sympathiques ; c’est très rapide.' },
      { t: 'qcm', q: 'Les parathyroïdes réagissent à une variation de la calcémie. Quel type de stimulus ?', c: ['Humoral', 'Nerveux', 'Hormonal', 'Thermique'], r: 0, e: 'Variation de la concentration sanguine d’un ion.' },
      { t: 'qcm', q: 'La TSH qui fait sécréter les hormones thyroïdiennes est un exemple de stimulus…', c: ['nerveux', 'humoral', 'hormonal', 'exocrine'], r: 2, e: 'Une 1re hormone en fait sécréter une 2e.' },
      { t: 'vf', q: 'La glycémie est captée par les cellules α et β des îlots pancréatiques : c’est un stimulus humoral.', r: true, e: '' },
      { t: 'qcm', q: 'Quel type de stimulus déclenche la réponse la plus rapide ?', c: ['Hormonal', 'Humoral', 'Nerveux', 'Ils sont tous aussi lents'], r: 2, e: 'Le cours le note « très rapide ».' },
      { t: 'vf', q: 'Les hormones thyroïdiennes agissent sur des récepteurs membranaires.', r: false, e: 'Elles sont liposolubles : récepteurs intracellulaires.' },
      { t: 'qcm', q: 'Que signifie « endo » dans « endocrinologie » ?', c: ['Sécréter', 'En dedans', 'Discours', 'Glande'], r: 1, e: 'Endo = dedans ; krinien = sécréter ; logos = discours.' }
    ],
    ouvertes: [
      { q: 'Compare le mode d’action d’une hormone hydrosoluble et celui d’une hormone liposoluble, avec un exemple pour chacune.', attendu: 'Une hormone hydrosoluble (insuline, FSH, adrénaline) ne traverse pas la membrane : elle se fixe sur un récepteur membranaire, et un second messager (AMPc) active des protéines dans la cellule. Une hormone liposoluble (cortisol, T3, T4) entre dans la cellule, se fixe sur un récepteur cytosolique, et le complexe se fixe sur l’ADN pour faire fabriquer de nouvelles protéines.', cles: ['récepteur membranaire', 'AMPc', 'récepteur cytosolique', 'ADN', 'insuline', 'cortisol'] },
      { q: 'Cite les trois types de stimulus qui déclenchent une sécrétion hormonale et donne un exemple de chacun.', attendu: 'Stimulus nerveux : les neurotransmetteurs sympathiques font libérer adrénaline et noradrénaline par la médullosurrénale (très rapide). Stimulus humoral : une variation de la concentration sanguine, par exemple la calcémie pour les parathyroïdes ou la glycémie pour les cellules α et β du pancréas. Stimulus hormonal : une première hormone fait sécréter une seconde, par exemple la TSH pour les hormones thyroïdiennes.', cles: ['nerveux', 'humoral', 'hormonal', 'médullosurrénale', 'calcémie', 'TSH'] }
    ]
  });

  /* ---------- 02 - Les pathologies thyroïdiennes ---------- */
  IFSI.ifsi({ id: 'e-b1d-thyroide', chapitre: CH, nom: 'Pathologies thyroïdiennes', icone: '🦋', couleur: '#9d4edd', lieu: 'Endocrinologie',
    sources: ['Pathologies thyroïdiennes : rappels physiologiques, hyperthyroïdies, hypothyroïdies (JB Corcuff)'],
    fiche: [
      'Axe thyroïdien : l’hypothalamus sécrète la TRH, qui stimule l’hypophyse ; l’hypophyse sécrète la TSH, qui stimule la thyroïde ; la thyroïde sécrète T4 (thyroxine) et T3 ; T4 et T3 freinent l’axe.',
      'La thyroïde est une glande antérieure du cou, facile à palper et à voir à l’échographie ; les hormones sont stockées dans la colloïde.',
      'Les hormones thyroïdiennes sont iodées : l’apport en iode est le facteur limitant de leur synthèse ; il faut l’augmenter pendant la grossesse.',
      'Surcharges iodées iatrogènes : povidone iodée, produits de contraste, amiodarone.',
      'Hyperthyroïdie = hypermétabolisme : tachycardie, palpitations, nervosité, tremblement fin, insomnie, thermophobie, sueurs, amaigrissement malgré l’appétit, diarrhée.',
      'Cause principale d’hyperthyroïdie : maladie de Basedow, auto-immune (anticorps qui stimulent le récepteur de la TSH), surtout femmes de 30 à 50 ans, parfois avec exophtalmie.',
      'Autres causes d’hyperthyroïdie : surdosage en lévothyroxine, surcharge iodée (amiodarone), nodule toxique, goitre multihétéronodulaire.',
      'Hypothyroïdie = hypométabolisme : asthénie, frilosité, constipation, bradycardie, prise de poids modeste avec perte d’appétit, peau sèche, faciès bouffi, perte de la queue des sourcils.',
      'Cause principale d’hypothyroïdie : thyroïdite de Hashimoto, auto-immune et destructrice (anticorps anti-thyroperoxydase), surtout femmes de plus de 50 ans.',
      'Biologie : TSH pour le dépistage ; TSH + T4 libre pour confirmer ; anticorps pour l’étiologie (anti-récepteur de la TSH pour Basedow, anti-peroxydase pour Hashimoto).',
      'Traitements de Basedow : antithyroïdiens de synthèse plus d’un an (surveiller NFS, enzymes hépatiques, T4 et TSH), iode radioactif, ou chirurgie.',
      'Hypothyroïdie : lévothyroxine à vie ; contrôle de la TSH à 6 semaines puis tous les ans.',
      'Sous amiodarone : dépistage systématique et régulier des dysthyroïdies.',
      'Chez la personne âgée, l’hyperthyroïdie est souvent sournoise et grave : anorexie, cachexie, dépression, troubles du rythme (FA).'
    ],
    fiche_complete: {
      essentiel: [
        'Axe <b>TRH → TSH → T4/T3</b>, avec <b>rétrocontrôle négatif</b> de T4/T3.',
        'Hyper = <b>hypermétabolisme</b> (Basedow, femme 30-50 ans) ; hypo = <b>hypométabolisme</b> (Hashimoto, femme &gt; 50 ans).',
        '<b>TSH</b> = dépistage ; <b>TSH + T4L</b> = confirmation ; <b>anticorps</b> = étiologie.',
        'Lévothyroxine : <b>TSH à 6 semaines</b> puis annuelle.',
        '<b>Amiodarone</b> : surcharge iodée, dépistage régulier.'
      ],
      sections: [
        { h: 'Rappels de physiologie', l: [
          'TRH (hypothalamus) → TSH (hypophyse) → T4 et T3 (thyroïde) → tissus cibles.',
          'T4 = tétra-iodothyronine ou thyroxine ; T3 = triiodothyronine.',
          'Cellules folliculaires majoritaires ; stockage des hormones dans la colloïde ; glande très vascularisée.',
          'Synthèse : deux tyrosines + atomes d’iode. L’iode alimentaire est le facteur limitant ; à augmenter pendant la grossesse.',
          'Un apport d’iode insuffisant ou excessif perturbe la synthèse hormonale.'
        ] },
        { h: 'Rôles des hormones thyroïdiennes', l: ['Développement du système nerveux central', 'Croissance et maturation osseuse', 'Augmentation du débit, de la fréquence et de la contractilité cardiaques', 'Effet β-stimulant du système sympathique', 'Production de chaleur, synthèse protéique, diminution de la masse adipeuse', 'Hématopoïèse, tonus musculaire, prise alimentaire, libido et fertilité'], note: 'Les récepteurs sont présents partout : une dysthyroïdie dérègle la plupart des organes.' },
        { h: 'Classification', tab: { h: ['Type', 'Exemples'], r: [
          ['Pathologies fonctionnelles (dysthyroïdies)', 'Hyperthyroïdies, hypothyroïdies'],
          ['Pathologies lésionnelles', 'Nodules, cancers (environ 2000 cas par an, bon pronostic en général), thyroïdites']
        ] }, note: 'Une pathologie fonctionnelle peut être secondaire à une lésion (nodule hyperfonctionnel).' },
        { h: 'Hyperthyroïdie', l: [
          'Cardiovasculaire : tachycardie, palpitations, essoufflement à l’effort.',
          'Neuropsychique : nervosité, tremblement fin des extrémités, irritabilité, émotivité, insomnie, asthénie.',
          'Thermophobie : main moite, hypersudation, soif.',
          'Catabolisme : amaigrissement malgré un appétit conservé, fonte musculaire.',
          'Digestif : diarrhée ou accélération du transit.',
          'Aussi : goitre, exophtalmie possible, chute des cheveux, troubles du cycle, infertilité.'
        ] },
        { h: 'Causes et traitements de l’hyperthyroïdie', tab: { h: ['Cause', 'Traitement'], r: [
          ['Maladie de Basedow (auto-immune, anticorps stimulant le récepteur de la TSH)', 'Antithyroïdiens de synthèse > 1 an, iode radioactif (131I), chirurgie (sub)totale'],
          ['Surdosage en lévothyroxine', 'Ajustement de la dose, TSH à 6 semaines'],
          ['Surcharge iodée par amiodarone (grave chez le sujet âgé)', 'Arrêt de l’amiodarone, renutrition, surveillance cardiaque'],
          ['Produits de contraste iodés (souvent bref)', 'Abstention en général'],
          ['Nodule unique toxique / goitre multihétéronodulaire', 'Chirurgie sélective / thyroïdectomie totale en général']
        ] } },
        { h: 'Surveillance infirmière de l’hyperthyroïdie', l: [
          'Cardiaque : décompensation, troubles du rythme (FA).',
          'Neuropsychique : agitation, confusion.',
          'Nutritionnelle : anorexie, cachexie, surtout chez la personne âgée.',
          'Sous antithyroïdiens : NFS et enzymes hépatiques, puis dosages hormonaux.',
          'Après iode radioactif : hydratation, puis dosages hormonaux ; après chirurgie : soins de plaie.',
          'À distance : dosages hormonaux annuels. Une hypothyroïdie est fréquente après chirurgie ou 131I.'
        ] },
        { h: 'Hypothyroïdie', l: [
          'Hypométabolisme : asthénie physique et intellectuelle, somnolence, hypothermie, frilosité, constipation, bradycardie, prise de poids modeste avec perte d’appétit.',
          'Peau pâle ou jaunâtre, sèche, épaissie (mains, pieds, paupières le matin, faciès lunaire) ; dépilation (aisselles, pubis, queue des sourcils) ; cheveux secs et cassants.',
          'Myxœdème : voix rauque (larynx), hypoacousie (trompe d’Eustache), macroglossie et ronflements.',
          'Neuromusculaire : enraidissement, crampes, myalgies ; syndrome du canal carpien.'
        ] },
        { h: 'Causes et traitement de l’hypothyroïdie', l: [
          'Thyroïdite de Hashimoto : auto-immune, destructrice, anticorps anti-thyroperoxydase, irréversible, surtout femmes > 50 ans.',
          'Iatrogène : après chirurgie ou iode radioactif, antithyroïdiens, surcharge iodée.',
          'Causes centrales rares : tumeur hypophysaire ou hypothalamique.',
          'Traitement : lévothyroxine ; contrôle à 6 semaines puis annuel (TSH seule) ; à recontrôler si changement digestif, de poids ou de médicaments.',
          'Formes transitoires : supprimer la cause, traitement temporaire éventuel.'
        ] },
        { h: 'Examens complémentaires', tab: { h: ['Examen', 'Intérêt'], r: [
          ['TSH', 'Dépistage'],
          ['TSH + T4 libre', 'Confirmation du diagnostic'],
          ['Anticorps anti-récepteur de la TSH', 'Étiologie : spécifique de la maladie de Basedow'],
          ['Anticorps anti-peroxydase', 'Étiologie : thyroïdite de Hashimoto'],
          ['Échographie, scintigraphie, TDM ou IRM', 'Imagerie (nodules…)'],
          ['Échographie cardiaque, Holter, bilan ophtalmo', 'Retentissement de l’hyperthyroïdie']
        ] } }
      ],
      chiffres: [['6 semaines', 'contrôle de la TSH après début ou ajustement de la lévothyroxine'], ['> 1 an', 'durée des antithyroïdiens de synthèse dans Basedow'], ['30-50 ans', 'âge typique de la maladie de Basedow (femmes)'], ['> 50 ans', 'âge typique de la maladie de Hashimoto (femmes)'], ['2000 / an', 'cancers thyroïdiens en France']],
      pieges: [
        'Basedow = hyperthyroïdie (anticorps anti-récepteur de la TSH) ; Hashimoto = hypothyroïdie (anticorps anti-peroxydase).',
        'Amaigrissement avec appétit conservé = hyper ; prise de poids avec perte d’appétit = hypo.',
        'Thermophobie = hyper ; frilosité = hypo. Diarrhée = hyper ; constipation = hypo.',
        'L’amiodarone (riche en iode) peut donner une hyper ou une hypothyroïdie.',
        'Le suivi d’une hypothyroïdie traitée se fait par la TSH seule.'
      ],
      cas: [{ t: 'Patiente sous antithyroïdiens de synthèse pour une maladie de Basedow.', r: ['Surveiller la NFS et les enzymes hépatiques, puis les dosages hormonaux (T4, TSH).', 'Surveiller le cœur (tachycardie, FA), l’état neuropsychique et le poids.'] }],
      retenir: [
        'Axe TRH → TSH → T4/T3 avec rétrocontrôle négatif ; l’iode est indispensable.',
        'Hyper : hypermétabolisme, Basedow ; hypo : hypométabolisme, Hashimoto.',
        'TSH = dépistage ; TSH + T4L = diagnostic ; anticorps = cause.',
        'Lévothyroxine : TSH à 6 semaines puis tous les ans.',
        'Personne âgée : formes sournoises et graves ; amiodarone = dépistage régulier.'
      ],
      doutes: [
        'Diapositive « Étiologies » du cours sur les hyperthyroïdies : il est écrit « Hypothyroïdies centrales rares • Tumeur hypophysaire » ; il s’agit très probablement des hyperthyroïdies centrales (erreur de titre).',
        'Les fréquences des dysthyroïdies sont données avec un point d’interrogation dans le cours (hyperthyroïdie 1 % ?, hypothyroïdie 5 % ?) : aucune question posée dessus.'
      ]
    },
    questions: [
      { t: 'qcm', q: 'Quelle hormone l’hypophyse sécrète-t-elle pour stimuler la thyroïde ?', c: ['TRH', 'TSH', 'T4', 'ACTH'], r: 1, e: 'TRH (hypothalamus) → TSH (hypophyse) → T4 et T3 (thyroïde).' },
      { t: 'qcm', q: 'Quel est le facteur limitant de la synthèse des hormones thyroïdiennes ?', c: ['Le calcium', 'Le fer', 'L’apport en iode', 'Le glucose'], r: 2, e: 'Hormones iodées : apports à augmenter pendant la grossesse.' },
      { t: 'multi', q: 'Quelles sont des sources de surcharge iodée iatrogène citées dans le cours ?', c: ['Povidone iodée', 'Produits de contraste radiologiques', 'Amiodarone', 'Paracétamol'], r: [0, 1, 2], e: '' },
      { t: 'multi', q: 'Quels signes évoquent une hyperthyroïdie ?', c: ['Tachycardie', 'Thermophobie et sueurs', 'Constipation', 'Amaigrissement malgré un appétit conservé'], r: [0, 1, 3], e: 'La constipation oriente vers l’hypothyroïdie ; l’hyper donne plutôt une diarrhée.' },
      { t: 'multi', q: 'Quels signes évoquent une hypothyroïdie ?', c: ['Frilosité', 'Bradycardie', 'Tremblement fin des extrémités', 'Perte de la queue des sourcils'], r: [0, 1, 3], e: 'Le tremblement fin est un signe d’hyperthyroïdie.' },
      { t: 'qcm', q: 'Quel est le mécanisme de la maladie de Basedow ?', c: ['Des anticorps qui stimulent le récepteur de la TSH', 'Une destruction de la thyroïde par des anticorps anti-peroxydase', 'Une carence en iode', 'Une tumeur de l’hypothalamus'], r: 0, e: 'Stimulation permanente de la sécrétion et de la croissance de la glande.' },
      { t: 'qcm', q: 'Quelle population est surtout touchée par la maladie de Basedow ?', c: ['Les hommes de plus de 70 ans', 'Les femmes de 30 à 50 ans', 'Les enfants de moins de 5 ans', 'Les femmes de plus de 80 ans'], r: 1, e: '' },
      { t: 'qcm', q: 'Quelle est la cause principale d’hypothyroïdie dans le cours ?', c: ['La maladie de Basedow', 'Le nodule toxique', 'La thyroïdite de Hashimoto', 'L’excès d’iode alimentaire'], r: 2, e: 'Thyroïdite auto-immune destructrice, surtout chez la femme de plus de 50 ans.' },
      { t: 'qcm', q: 'Quel examen sert au dépistage d’une dysthyroïdie ?', c: ['La T3 seule', 'La TSH', 'La scintigraphie', 'Les anticorps anti-peroxydase'], r: 1, e: 'TSH = dépistage ; TSH + T4L = confirmation.' },
      { t: 'qcm', q: 'Quel dosage confirme l’origine d’une maladie de Basedow ?', c: ['Anticorps anti-récepteur de la TSH', 'Anticorps anti-peroxydase', 'Glycémie', 'Calcémie'], r: 0, e: 'Ils sont spécifiques de la maladie de Basedow.' },
      { t: 'qcm', q: 'Quel est le traitement de l’hypothyroïdie par Hashimoto ?', c: ['Antithyroïdiens de synthèse', 'Iode radioactif', 'Lévothyroxine (traitement substitutif)', 'Amiodarone'], r: 2, e: '' },
      { t: 'qcm', q: 'Quand contrôle-t-on la TSH après le début d’un traitement par lévothyroxine ?', c: ['Au bout de 48 heures', 'À la 6e semaine', 'Au bout de 2 ans', 'Seulement au bout de 6 mois'], r: 1, e: 'Puis contrôle annuel.' },
      { t: 'multi', q: 'Que surveille-t-on sous antithyroïdiens de synthèse ?', c: ['La NFS', 'Les enzymes hépatiques', 'La T4 et la TSH', 'La diurèse horaire'], r: [0, 1, 2], e: '' },
      { t: 'vf', q: 'Une hypothyroïdie est fréquente après une chirurgie thyroïdienne ou un traitement par iode radioactif.', r: true, e: 'Le cours le souligne dans la conclusion.' },
      { t: 'qcm', q: 'Pourquoi un patient sous amiodarone doit-il avoir un dépistage régulier de la fonction thyroïdienne ?', c: ['L’amiodarone est très riche en iode et peut dérégler la thyroïde', 'L’amiodarone détruit l’hypophyse', 'L’amiodarone contient de la TSH', 'Parce que l’amiodarone abaisse la calcémie'], r: 0, e: 'Surcharge iodée : hyper ou hypothyroïdie.' },
      { t: 'qcm', q: 'Chez la personne âgée, l’hyperthyroïdie se présente souvent…', c: ['de façon bruyante et bénigne', 'de façon sournoise et grave (anorexie, cachexie, dépression)', 'uniquement par une exophtalmie', 'sans aucun risque cardiaque'], r: 1, e: 'Formes souvent nodulaires ou iatrogènes.' },
      { t: 'qcm', q: 'Quel trouble du rythme surveille-t-on dans l’hyperthyroïdie ?', c: ['La fibrillation atriale', 'Le bloc auriculo-ventriculaire complet', 'La bradycardie sinusale', 'L’asystolie'], r: 0, e: 'Avec le risque de décompensation cardiaque par augmentation du débit.' },
      { t: 'vf', q: 'Une voix rauque et une hypoacousie peuvent s’expliquer par un myxœdème dans l’hypothyroïdie.', r: true, e: 'Infiltration du larynx et de la trompe d’Eustache.' },
      { t: 'qcm', q: 'Chez la femme enceinte atteinte de Basedow, le fœtus est…', c: ['protégé des anticorps anti-récepteur de la TSH', 'en partie protégé des hormones mais pas des anticorps anti-récepteur de la TSH', 'totalement exposé à la T4 maternelle', 'non concerné'], r: 1, e: 'D’où une surveillance spécialisée.' },
      { t: 'qcm', q: 'Comment surveille-t-on une hypothyroïdie commune bien traitée ?', c: ['Par la TSH annuelle seule', 'Par une scintigraphie tous les mois', 'Par la T3 toutes les semaines', 'Par une échographie tous les 3 mois'], r: 0, e: '' }
    ],
    ouvertes: [
      { q: 'Compare les signes cliniques de l’hyperthyroïdie et de l’hypothyroïdie.', attendu: 'L’hyperthyroïdie est un hypermétabolisme : tachycardie et palpitations, nervosité, tremblement fin, insomnie, thermophobie avec sueurs et soif, amaigrissement malgré un appétit conservé, fonte musculaire, diarrhée. L’hypothyroïdie est un hypométabolisme : asthénie, somnolence, frilosité, constipation, bradycardie, prise de poids modeste avec perte d’appétit, peau sèche et épaissie, faciès bouffi, perte de la queue des sourcils, myxœdème (voix rauque), crampes.', cles: ['hypermétabolisme', 'tachycardie', 'thermophobie', 'amaigrissement', 'hypométabolisme', 'bradycardie', 'frilosité', 'constipation'] },
      { q: 'Quelle surveillance infirmière mets-tu en place chez une patiente traitée pour une maladie de Basedow ?', attendu: 'Surveillance cardiaque (fréquence, rythme, signes de décompensation, FA), neuropsychique (agitation, confusion) et nutritionnelle (poids, anorexie). Sous antithyroïdiens : NFS et enzymes hépatiques puis T4 et TSH. Après iode radioactif : hydratation puis dosages hormonaux ; après chirurgie : soins de plaie puis dosages. À distance, dosages annuels car une hypothyroïdie peut apparaître.', cles: ['cardiaque', 'FA', 'NFS', 'enzymes hépatiques', 'TSH', 'poids', 'hypothyroïdie secondaire'] }
    ]
  });

  /* ---------- 04 - Le diabète ---------- */
  IFSI.ifsi({ id: 'e-b1d-diabete-dt2', chapitre: CH, nom: 'Diabète de type 2 : cas cliniques', icone: '🩸', couleur: '#e85d04', lieu: 'Diabétologie',
    sources: ['Diabète de type 2 : vignettes cliniques n°1 et n°2 (Dr H. Mosbah)'],
    fiche: [
      'Diabète : glycémie à jeun ≥ 1,26 g/L à deux reprises.',
      'Traitement de 1re intention du diabète de type 2 : les modifications du mode de vie (alimentation, activité physique, éducation thérapeutique).',
      'Un médicament est débuté d’emblée seulement si le diabète est très déséquilibré au diagnostic (glycémie > 3 g/L) ; sinon, on réévalue à 3 mois.',
      'Activité physique : au moins 150 minutes par semaine d’intensité modérée ; perdre 5 à 10 % du poids suffit à améliorer l’équilibre.',
      'HbA1c : reflet de la glycémie moyenne des 2 à 3 derniers mois ; objectif < 6,5 % pour un diabète récent.',
      'Metformine (1re intention) si l’objectif d’HbA1c n’est pas atteint après 3 mois : à prendre pendant ou à la fin du repas ; seule, elle ne donne pas d’hypoglycémie.',
      'Metformine et insuffisance rénale : risque d’accumulation et d’acidose lactique.',
      'Hypoglycémie : glycémie < 0,70 g/L ; sueurs, tremblements, faim, palpitations, pâleur, troubles de la concentration ; installation brutale.',
      'Patient conscient : 15 g de sucre rapide (3 morceaux de sucre ou 150 mL de jus de fruits), contrôle à 15 min, puis collation.',
      'Patient inconscient : rien par la bouche ; alerter ; glucagon ou glucose injectable selon protocole.',
      'Sulfamides hypoglycémiants et insuline font baisser la glycémie même sans repas.',
      'Hyperglycémie : installation progressive ; soif, urines abondantes, fatigue, bouche sèche ; souvent déclenchée par une infection.',
      'Si glycémie > 2,5 g/L : rechercher des cétones ; leur présence (≥ 0,6 mmol/L) signe une insulinopénie et impose un avis médical urgent.',
      'Oubli d’insuline lente : ne pas rattraper la dose, surveiller la glycémie de plus près et refaire l’injection à l’heure habituelle.'
    ],
    fiche_complete: {
      essentiel: [
        'Diagnostic : glycémie à jeun <b>≥ 1,26 g/L à 2 reprises</b>.',
        '<b>Mode de vie d’abord</b>, puis <b>metformine</b> si HbA1c au-dessus de l’objectif à <b>3 mois</b>.',
        '<b>Hypoglycémie &lt; 0,70 g/L</b> : 15 g de sucre rapide, contrôle à 15 min (si conscient).',
        '<b>Hyperglycémie</b> : faire boire, chercher les <b>cétones</b> (si &gt; 2,5 g/L), prévenir le médecin.',
        'Metformine + <b>insuffisance rénale</b> = risque d’<b>acidose lactique</b>.'
      ],
      sections: [
        { h: 'Cas 1 : M. Martin, 52 ans', p: ['Diabète de type 2 découvert sur une prise de sang de routine, sans symptôme. IMC 31 (obésité grade 1), HTA traitée, ancien fumeur.', 'Il n’a pas eu de médicament au diagnostic : les mesures hygiéno-diététiques sont le traitement de 1re intention (HAS 2024).'] },
        { h: 'Les modifications thérapeutiques du mode de vie', l: [
          'Alimentation : repas réguliers, moins de sucres rapides et de graisses saturées, plus de fibres ; accompagnement par une diététicienne, jamais de régime strict.',
          'Activité physique : au moins 150 min par semaine d’intensité modérée et moins de temps assis ; elle améliore la sensibilité à l’insuline.',
          'Éducation thérapeutique : comprendre la maladie et les traitements, objectifs réalistes fixés avec le patient.',
          'Autres leviers : perte de 5 à 10 % du poids, rester non-fumeur, sommeil.'
        ] },
        { h: 'Lire le bilan à 3 mois', tab: { h: ['Examen', 'Résultat de M. Martin', 'Repère du cours'], r: [
          ['Glycémie à jeun', '1,58 g/L', '0,70 à 1,10 g/L'],
          ['HbA1c', '7,9 %', 'Objectif < 6,5 % (diabète récent)'],
          ['DFG', '85 mL/min', '> 60 mL/min'],
          ['Kaliémie', '4,2 mmol/L', '3,5 à 5,0 mmol/L'],
          ['Microalbuminurie / créatininurie', '1,8 mg/mmol', '< 3 mg/mmol']
        ] }, note: 'Prise de sang veineuse à jeun depuis 8 h au moins ; urines de préférence de la première miction du matin. Bilan rénal normal : la metformine est possible.' },
        { h: 'Indication de la metformine', l: ['Objectif d’HbA1c non atteint après 3 mois de mesures hygiéno-diététiques.', 'On l’ajoute sans arrêter l’alimentation adaptée ni l’activité physique.', 'Selon le profil (cœur, reins, obésité), le médecin peut associer un iSGLT2 ou un aGLP-1.', 'Prise pendant ou à la fin du repas ; surveiller les troubles digestifs ; seule, pas d’hypoglycémie.'] },
        { h: 'Hypoglycémie ou hyperglycémie', tab: { h: ['', 'Hypoglycémie', 'Hyperglycémie'], r: [
          ['Glycémie', '< 0,70 g/L', 'Élevée, parfois > 3 g/L'],
          ['Installation', 'Brutale, en quelques minutes', 'Progressive, sur plusieurs jours'],
          ['Signes', 'Sueurs, tremblements, faim, palpitations, confusion', 'Soif, urines abondantes, fatigue, bouche sèche'],
          ['Causes fréquentes', 'Repas sauté, effort, sulfamide ou insuline', 'Infection, oubli du traitement, écart alimentaire'],
          ['Premier geste', '15 g de sucre rapide, contrôle à 15 min', 'Faire boire, chercher les cétones, prévenir le médecin']
        ] } },
        { h: 'Conduite à tenir devant une hypoglycémie', l: [
          'Patient conscient et capable d’avaler : alerter l’équipe, donner 15 g de glucides rapides, recontrôler à 15 min, répéter si besoin, puis prévenir la récidive (sucres lents, collation).',
          'Patient inconscient ou ne pouvant pas avaler : ne rien donner par la bouche, alerter immédiatement, glucagon ou glucose injectable selon le protocole.',
          'Troubles de la conscience = hypoglycémie sévère (besoin d’un tiers).',
          'Tout diabétique au comportement anormal ou avec un signe neurologique : mesurer la glycémie.'
        ] },
        { h: 'Prévenir l’hypoglycémie (sulfamide ou insuline)', l: ['Manger régulièrement ; pas d’alcool à jeun ; ne pas rester à jeun si le sulfamide est pris ; pas d’insuline rapide sans repas.', 'Contrôler la glycémie et prévoir une collation avant un effort inhabituel.', 'Toujours avoir 15 g de sucre rapide sur soi.', 'Glycémie capillaire avant de prendre le volant ; connaître ses signes d’alerte, informer l’entourage.'] },
        { h: 'Hyperglycémie : protocole de rattrapage du cas', tab: { h: ['Glycémie', 'Conduite'], r: [
          ['Entre 2 et 2,5 g/L', '2 UI d’insuline rapide'],
          ['Entre 2,5 et 3 g/L', '4 UI'],
          ['> 3 g/L', '6 UI'],
          ['> 2,5 g/L', 'Rechercher les cétones (capillaire ou bandelette urinaire)']
        ] }, note: 'Cétones ≥ 0,6 mmol/L = insulinopénie : le corps brûle ses graisses. Avis médical urgent.' },
        { h: 'Cas 2 : M. Bernard, 68 ans, hospitalisé', l: [
          'Diabète de type 2 depuis 12 ans, infection urinaire fébrile, mange et boit peu. Traitement : metformine, sémaglutide (aGLP-1, 1 fois par semaine), insuline glargine (basale, 1 fois par jour).',
          'Il refuse son petit déjeuner, glycémie 1,22 g/L : ne pas faire l’insuline rapide, prévenir le médecin, contrôler la glycémie 2 h après le repas.',
          'Malaise à 14 h (glycémie 0,48 g/L) après une double dose d’insuline rapide : hypoglycémie à traiter en urgence.',
          'Insuffisance rénale sévère (DFG 15 mL/min) et fièvre : la metformine peut s’accumuler et donner une acidose lactique. Ne pas décider seul d’arrêter ou de reprendre.',
          'Oubli de la glargine la veille : pas de rattrapage de dose (risque d’hypoglycémie), surveillance rapprochée, injection le soir. Risque d’acidocétose faible en type 2, réel en type 1.'
        ] },
        { h: 'Bien administrer les traitements', tab: { h: ['Médicament', 'Modalités'], r: [
          ['Metformine (biguanide)', 'À la fin du repas ; troubles digestifs ; vigilance si déshydratation, maladie aiguë, insuffisance rénale'],
          ['Sémaglutide (analogue du GLP-1)', '1 fois par semaine à horaire fixe ; nausées ; alterner les sites ; diminue l’appétit, fait perdre du poids'],
          ['Insuline glargine (basale)', 'Sous-cutanée, 1 fois par jour à horaire régulier ; alterner les sites ; vérifier nom, concentration, dose en unités et stylo']
        ] } }
      ],
      chiffres: [['≥ 1,26 g/L', 'glycémie à jeun définissant le diabète (2 fois)'], ['0,70 à 1,10 g/L', 'glycémie à jeun normale'], ['< 6,5 %', 'objectif d’HbA1c d’un diabète récent'], ['< 0,70 g/L', 'hypoglycémie'], ['15 g', 'sucre rapide = 3 morceaux de sucre ou 150 mL de jus'], ['15 min', 'délai de contrôle après resucrage'], ['≥ 0,6 mmol/L', 'cétones = insulinopénie'], ['150 min/semaine', 'activité physique modérée conseillée'], ['> 70 %', 'temps dans la cible, autre indicateur de suivi']],
      pieges: [
        'La metformine seule ne donne pas d’hypoglycémie ; les sulfamides et l’insuline, si.',
        'On ne fait pas l’insuline rapide si le patient ne mange pas.',
        'On ne rattrape pas une dose d’insuline lente oubliée.',
        'On ne donne jamais à boire ou à manger à une personne inconsciente.',
        'L’HbA1c reflète 2 à 3 mois, pas la glycémie du jour.'
      ],
      cas: [
        { t: 'Patient diabétique sous gliclazide, petit-déjeuner sauté, sueurs et tremblements à 11 h 30, conscient, glycémie 0,52 g/L.', r: ['Hypoglycémie : 15 g de sucre rapide.', 'Recontrôler à 15 min puis collation.', 'Éducation : ne pas sauter de repas sous sulfamide, avoir du sucre sur soi, contrôler avant de conduire.'] },
        { t: 'Patient diabétique grippé, fièvre depuis 3 jours, soif intense, polyurie, glycémie 3,40 g/L.', r: ['Hyperglycémie importante déclenchée par l’infection.', 'Rechercher les cétones, faire boire, appliquer le protocole de rattrapage, prévenir le médecin.', 'Alerte : déshydratation, troubles de la conscience, hyperglycémie persistante.'] }
      ],
      retenir: [
        'Mode de vie d’abord ; metformine si HbA1c au-dessus de l’objectif à 3 mois.',
        'HbA1c = 2 à 3 derniers mois, indicateur clé du suivi.',
        'Hypo : 15 g de sucre, contrôle à 15 min ; inconscient = rien par la bouche.',
        'Hyper : faire boire, cétones, alerter.',
        'Vérifier patient, médicament, dose, voie, horaire, et le contexte (repas, rein, infection).'
      ],
      doutes: [
        'Vignette n°2 : la glargine est à 18 unités le soir à l’admission, puis à 14 UI à 21 h dans la question 5 après la sortie ; la dose a pu être modifiée, mais le cours ne le dit pas. Aucune question posée sur ces doses.'
      ]
    },
    questions: [
      { t: 'qcm', q: 'Quel seuil de glycémie à jeun définit le diabète ?', c: ['≥ 1,10 g/L une fois', '≥ 1,26 g/L à deux reprises', '≥ 2 g/L à deux reprises', '≥ 0,70 g/L'], r: 1, e: '' },
      { t: 'qcm', q: 'Quel est le traitement de 1re intention d’un diabète de type 2 découvert sans symptôme ?', c: ['L’insuline', 'Les modifications du mode de vie (alimentation, activité, éducation)', 'Un sulfamide hypoglycémiant', 'Attendre des complications'], r: 1, e: 'On réévalue à 3 mois.' },
      { t: 'qcm', q: 'Dans quel cas débute-t-on un médicament dès le diagnostic ?', c: ['Toujours', 'Si le diabète est très déséquilibré (glycémie > 3 g/L par exemple)', 'Si le patient a plus de 50 ans', 'Si le patient fume'], r: 1, e: '' },
      { t: 'qcm', q: 'Quelle quantité d’activité physique est conseillée ?', c: ['30 minutes par mois', 'Au moins 150 minutes par semaine d’intensité modérée', '10 minutes par semaine', 'Au moins 60 minutes par semaine d’intensité intense'], r: 1, e: 'Elle améliore la sensibilité à l’insuline.' },
      { t: 'qcm', q: 'Que reflète l’HbA1c ?', c: ['La glycémie du jour', 'La glycémie moyenne des 2 à 3 derniers mois', 'La fonction rénale', 'La glycémie de la dernière semaine'], r: 1, e: '' },
      { t: 'qcm', q: 'Quel est l’objectif d’HbA1c pour un diabète récent dans ce cas ?', c: ['< 6,5 %', '< 9 %', '< 12 %', '> 7,5 %'], r: 0, e: '' },
      { t: 'qcm', q: 'Pourquoi le médecin prescrit-il la metformine à M. Martin à 3 mois ?', c: ['Parce que sa glycémie dépasse 1 g/L', 'Parce que l’objectif d’HbA1c n’est pas atteint après 3 mois de mesures hygiéno-diététiques', 'Parce qu’il a arrêté de fumer', 'Parce que son DFG est bas'], r: 1, e: '' },
      { t: 'vf', q: 'Seule, la metformine ne provoque pas d’hypoglycémie.', r: true, e: 'Elle se prend pendant ou à la fin du repas.' },
      { t: 'qcm', q: 'Quel seuil définit l’hypoglycémie ?', c: ['< 1,26 g/L', '< 1 g/L', '< 0,70 g/L', '< 0,30 g/L'], r: 2, e: '' },
      { t: 'multi', q: 'Quels signes évoquent une hypoglycémie ?', c: ['Sueurs', 'Tremblements', 'Soif intense et urines abondantes', 'Faim intense et palpitations'], r: [0, 1, 3], e: 'Soif et polyurie évoquent l’hyperglycémie.' },
      { t: 'qcm', q: 'Patient conscient, glycémie 0,52 g/L. Que donnes-tu ?', c: ['15 g de sucre rapide (3 morceaux ou 150 mL de jus), puis contrôle à 15 min', 'Une injection d’insuline rapide', 'Une collation de sucres lents seule, sans contrôle', 'Un grand verre d’eau'], r: 0, e: 'Puis collation pour éviter la récidive.' },
      { t: 'qcm', q: 'Patient diabétique inconscient en hypoglycémie : que fais-tu ?', c: ['Tu lui fais boire du jus de fruits', 'Tu ne donnes rien par la bouche, tu alertes et tu appliques le protocole (glucagon ou glucose injectable)', 'Tu lui injectes de l’insuline', 'Tu attends qu’il se réveille'], r: 1, e: 'Jamais rien par la bouche chez une personne inconsciente.' },
      { t: 'multi', q: 'Quels traitements peuvent provoquer une hypoglycémie même sans repas ?', c: ['Sulfamides hypoglycémiants', 'Insuline', 'Metformine seule', 'Régime alimentaire'], r: [0, 1], e: '' },
      { t: 'qcm', q: 'À partir de quelle glycémie le protocole du cas demande-t-il de rechercher des cétones ?', c: ['> 1,26 g/L', '> 1,80 g/L', '> 2,5 g/L', '> 4 g/L'], r: 2, e: '' },
      { t: 'num', q: 'D’après le protocole de rattrapage du cas, combien d’unités d’insuline rapide pour une glycémie à 2,7 g/L ?', r: 4, u: 'UI', e: 'Entre 2,5 et 3 g/L : 4 UI (et rechercher les cétones).' },
      { t: 'qcm', q: 'Que signifie la présence de cétones (≥ 0,6 mmol/L) ?', c: ['Un surdosage en sucre', 'Une insulinopénie : le corps manque d’insuline et brûle ses graisses', 'Une infection urinaire', 'Une déshydratation isolée sans gravité'], r: 1, e: 'Avis médical urgent.' },
      { t: 'qcm', q: 'Un patient sous insuline basal-bolus refuse son petit déjeuner (glycémie 1,22 g/L). Que fais-tu ?', c: ['Tu fais quand même l’insuline rapide', 'Tu ne fais pas l’insuline rapide, tu préviens le médecin et tu contrôles la glycémie après le repas', 'Tu doubles l’insuline lente', 'Tu donnes du sucre'], r: 1, e: 'Pas d’insuline rapide sans repas.' },
      { t: 'qcm', q: 'Pourquoi être vigilant avec la metformine en cas d’insuffisance rénale sévère ?', c: ['Elle provoque une hypoglycémie sévère', 'Elle peut s’accumuler et exposer à une acidose lactique', 'Elle augmente la tension', 'Elle déshydrate'], r: 1, e: 'Elle est éliminée par les reins.' },
      { t: 'qcm', q: 'Un patient diabétique de type 2 a oublié son insuline lente la veille au soir. Que lui conseilles-tu ?', c: ['Faire tout de suite une double dose', 'Surveiller la glycémie de plus près et faire son injection ce soir sans rattraper la dose', 'Arrêter l’insuline', 'Aller aux urgences immédiatement'], r: 1, e: 'Rattraper la dose expose à l’hypoglycémie.' },
      { t: 'multi', q: 'Quelles situations favorisent une hyperglycémie ?', c: ['Une infection avec fièvre', 'Un oubli du traitement', 'Un repas sauté sous sulfamide', 'Un écart alimentaire'], r: [0, 1, 3], e: 'Le repas sauté favorise l’hypoglycémie.' },
      { t: 'vf', q: 'Un patient sous sulfamide doit contrôler sa glycémie capillaire avant de prendre le volant.', r: true, e: 'Et toujours avoir 15 g de sucre rapide sur soi.' }
    ],
    ouvertes: [
      { q: 'Explique comment distinguer une hypoglycémie d’une hyperglycémie et la conduite à tenir pour chacune.', attendu: 'L’hypoglycémie (< 0,70 g/L) s’installe brutalement : sueurs, tremblements, faim, palpitations, confusion ; causes : repas sauté, effort, sulfamide ou insuline. Si le patient est conscient : 15 g de sucre rapide, contrôle à 15 min, puis collation ; s’il est inconscient : rien par la bouche, alerte, glucagon ou glucose injectable. L’hyperglycémie s’installe progressivement : soif, polyurie, fatigue, bouche sèche ; causes : infection, oubli du traitement, écart alimentaire. Conduite : faire boire, rechercher les cétones, protocole de rattrapage, prévenir le médecin.', cles: ['0,70 g/L', 'brutale', '15 g', '15 min', 'inconscient', 'progressive', 'cétones', 'prévenir le médecin'] },
      { q: 'Quels conseils d’éducation donnes-tu à un patient sous sulfamide hypoglycémiant pour prévenir les hypoglycémies ?', attendu: 'Manger régulièrement et ne pas rester à jeun si le traitement est pris ; éviter l’alcool à jeun ; contrôler la glycémie et prendre une collation avant un effort inhabituel ; avoir toujours 15 g de sucre rapide sur soi ; contrôler la glycémie avant de conduire ; connaître ses signes d’alerte et informer l’entourage.', cles: ['repas réguliers', 'alcool', 'effort', 'collation', '15 g de sucre', 'volant', 'entourage'] },
      { q: 'Pourquoi la metformine est-elle risquée chez un patient fébrile qui boit peu et dont la fonction rénale se dégrade ?', attendu: 'La metformine est éliminée par les reins. Une altération aiguë de la fonction rénale (déshydratation, infection) peut entraîner son accumulation et une acidose lactique, rare mais grave. L’infirmier surveille l’état clinique, l’hydratation et la fonction rénale et alerte le médecin, sans décider seul d’arrêter ou de reprendre le traitement.', cles: ['élimination rénale', 'accumulation', 'acidose lactique', 'déshydratation', 'surveiller', 'médecin'] }
    ]
  });

  /* ---------- 05 - Le traitement du diabète ---------- */
  IFSI.ifsi({ id: 'e-b1d-antidiabetiques', chapitre: CH, nom: 'Les antidiabétiques', icone: '💉', couleur: '#dc2f02', lieu: 'Diabétologie',
    sources: ['Pharmacologie des anti-diabétiques, capsules 1 et 2 (C. Lafay-Chebassier)'],
    fiche: [
      'Diabète de type 1 : sujet jeune et maigre, destruction auto-immune des cellules β, polyurie et polydipsie ; traitement par insuline.',
      'Diabète de type 2 : plus de 40 ans, surpoids, résistance à l’insuline ; complications souvent déjà présentes au diagnostic.',
      'Complications aiguës : coma hyperosmolaire, acidocétosique, hypoglycémique. Chroniques : microangiopathie (rein, rétine, nerfs), macroangiopathie (mortalité cardiovasculaire), infections.',
      'Insuline humaine rapide : active en 30 min, dure 4 à 6 h, injectée 10 à 15 min avant le repas.',
      'Analogue rapide (Novorapid, Humalog, Apidra) : actif en 15 min, dure 2 à 5 h, injecté au moment du repas.',
      'Insuline NPH (intermédiaire) : active en 1 h, dure 12 h ; c’est une suspension, voie sous-cutanée exclusivement.',
      'Analogue lent (Lantus, Levemir) : actif en 1 à 4 h, dure 24 h, une injection par jour.',
      'Insuline : conserver au réfrigérateur avant ouverture puis à température ambiante (< 25 °C) ; attention, toutes ne sont pas dosées à 100 UI/mL.',
      'Effets indésirables de l’insuline : hypoglycémie, prise de poids, réactions locales, lipodystrophies si on pique toujours au même endroit (d’où la rotation des sites).',
      'Metformine (biguanide) : 1re intention du type 2 ; pas d’hypoglycémie ; troubles digestifs ; risque rare mais grave d’acidose lactique (insuffisance rénale).',
      'Sulfamides hypoglycémiants (gliclazide…) : risque d’hypoglycémie surtout chez le sujet âgé, l’insuffisant rénal, en cas de repas sauté ou d’alcool.',
      'Glinides (répaglinide) : 15 à 30 min avant le repas, pas de prise sans repas.',
      'Analogues du GLP-1 et gliptines (incrétinomimétiques) : sécrétion d’insuline dépendante de la glycémie, donc pas d’hypoglycémie seuls ; troubles digestifs, pancréatites.',
      'Glifozines (dapagliflozine) : élimination urinaire du glucose ; hypotension, infections urogénitales, acidocétose.',
      'Tous les antidiabétiques oraux sont contre-indiqués pendant la grossesse ; arrêter la metformine en cas d’anesthésie ou de produit de contraste iodé (reprise après 48 h et contrôle rénal).'
    ],
    fiche_complete: {
      essentiel: [
        'Type 1 = <b>insuline</b> (2 à 4 injections SC par jour, schéma basal-bolus). Type 2 = <b>règles hygiéno-diététiques</b> puis <b>metformine</b>, puis bi- ou trithérapie, voire insuline.',
        'Insulines : <b>rapides</b> (repas), <b>intermédiaire NPH</b> (12 h), <b>lentes</b> (24 h).',
        'Hypoglycémies <b>+++</b> avec <b>insuline, sulfamides, glinides</b> ; pas d’hypoglycémie avec <b>metformine, incrétinomimétiques, glifozines</b> seuls.',
        'Metformine : <b>acidose lactique</b> si insuffisance rénale ; arrêt avant <b>anesthésie</b> et <b>produit de contraste iodé</b>.',
        '<b>HbA1c tous les 3 mois</b> ; surveiller les pieds, le poids, la PA.'
      ],
      sections: [
        { h: 'Le diabète en bref', p: ['Hyperglycémie chronique : glycémie à jeun > 1,26 g/L (7 mmol/L) à deux reprises, liée à une baisse de sécrétion et/ou d’efficacité de l’insuline.', 'L’insuline est hypoglycémiante, sécrétée en continu sur 24 h avec des pics aux repas.'],
          tab: { h: ['', 'Type 1', 'Type 2'], r: [
            ['Patient type', 'Jeune (8-16 ans), maigre', '> 40 ans, surcharge pondérale'],
            ['Présentation', 'Polyurie, polydipsie, parfois acidose', 'Peu de symptômes, beaucoup de patients non diagnostiqués'],
            ['Mécanisme', 'Destruction auto-immune des cellules β (> 80 %)', 'Résistance à l’insuline, baisse de sécrétion'],
            ['Complications au diagnostic', 'Souvent absentes', 'Souvent présentes']
          ] } },
        { h: 'Complications et objectifs', l: [
          'Aiguës : coma hyperosmolaire, coma acidocétosique, coma hypoglycémique.',
          'Chroniques : microangiopathies (néphropathie, rétinopathie, neuropathie), macroangiopathies (mortalité cardiovasculaire), infections.',
          'Objectifs : glycémie proche de la normale, prévenir l’hyperglycémie symptomatique, la décompensation aiguë et les complications chroniques.',
          'Moyens : règles hygiéno-diététiques, éducation thérapeutique, médicaments, lutte contre les autres facteurs de risque cardiovasculaire.'
        ] },
        { h: 'Les insulines', tab: { h: ['Type', 'Début', 'Durée', 'Injection'], r: [
          ['Insuline humaine rapide', '30 min', '4 à 6 h', 'SC 10 à 15 min avant chaque repas'],
          ['Analogue rapide (Novorapid, Humalog, Apidra)', '15 min', '2 à 5 h', 'SC au moment du repas'],
          ['Intermédiaire NPH (insuline + protamine + zinc)', '1 h', '12 h', 'SC exclusivement (suspension)'],
          ['Analogue lent (Lantus, Levemir)', '1 à 4 h', '24 h', 'SC 1 fois par jour']
        ] }, note: 'Délais et durées variables selon le site, la profondeur d’injection et le flux sanguin local.' },
        { h: 'Voies et conservation', l: ['Voie SC +++ : stylos (jetables ou à cartouches), flacons, pompes portables (débit continu + doses supplémentaires).', 'Voie IV : perfusion continue au pousse-seringue électrique.', 'Erreurs possibles : toutes les insulines ne sont pas dosées à 100 UI/mL.', 'Conservation au réfrigérateur avant utilisation, puis à température ambiante (< 25 °C).'] },
        { h: 'Insulines : indications et effets indésirables', l: [
          'Indications : diabète de type 1, acidocétose, diabète de type 2 chez la femme enceinte, diabète de type 2 insulino-requérant.',
          'Hypoglycémie (dose-dépendante) pouvant aller au coma : éducation du patient.',
          'Prise de poids ; hypersensibilité rare ; réactions locales (érythème, douleur) ; lipodystrophies si injections répétées au même site.',
          'Interactions : certains médicaments majorent l’effet, d’autres (corticoïdes) le réduisent.'
        ] },
        { h: 'Surveillance de l’insulinothérapie', l: [
          'Efficacité : glycémies capillaires plusieurs fois par jour avant et après les repas ; HbA1c tous les 3 mois.',
          'Dépister les hypoglycémies trop fréquentes, la décompensation acidocétosique, les lipodystrophies (examiner les zones d’injection).',
          'Éducation : autosurveillance et carnet, technique et rotation des sites, délai avec les repas, adaptation des doses, surveillance des pieds et du poids.'
        ] },
        { h: 'Antidiabétiques du type 2', tab: { h: ['Famille', 'Exemples', 'À retenir'], r: [
          ['Biguanides', 'Metformine (Glucophage, Stagid)', 'Pas d’hypoglycémie ; troubles digestifs (prise au repas) ; acidose lactique rare mais potentiellement fatale'],
          ['Sulfamides hypoglycémiants', 'Gliclazide (Diamicron), glibenclamide (Daonil), glimépiride (Amarel)', 'Hypoglycémie +++ ; CI en insuffisance rénale ou hépatique ; interactions (bêtabloquants, AINS, IEC → hypo ; corticoïdes → hyper)'],
          ['Glinides', 'Répaglinide (Novonorm)', '15 à 30 min avant le repas, jamais sans repas ; hypoglycémie plus modérée'],
          ['Inhibiteurs des α-glucosidases', 'Acarbose (Glucor), miglitol', 'Flatulences, diarrhée ; CI : maladies digestives chroniques, antécédent d’occlusion'],
          ['Analogues du GLP-1', 'Exénatide, liraglutide, dulaglutide, sémaglutide (Ozempic)', 'Injection SC ; pas d’hypoglycémie seuls ; troubles digestifs, pancréatites'],
          ['Gliptines (inhibiteurs de la DPP4)', 'Sitagliptine (Januvia), vildagliptine (Galvus)', 'Comprimés ; pas d’hypoglycémie seules'],
          ['Glifozines (inhibiteurs du SGLT2)', 'Dapagliflozine (Forxiga)', 'Glucose éliminé dans les urines ; hypotension, infections urogénitales, acidocétose']
        ] } },
        { h: 'Metformine et acidose lactique', l: [
          'Premiers signes : vomissements, crampes musculaires, douleurs abdominales, difficultés à respirer, asthénie, hypothermie, ralentissement du rythme cardiaque.',
          'Exemple du cours : patiente de 80 ans sous metformine + vildagliptine, insuffisance rénale aiguë, acidose lactique : surdosage en metformine lié à l’insuffisance rénale.',
          'Pas d’équivalence de dose entre les sels : 700 mg d’embonate = 280 mg de metformine ; 1000 mg de chlorhydrate = 780 mg de metformine.'
        ] },
        { h: 'Stratégie et surveillance dans le type 2', l: [
          'Règles hygiéno-diététiques + éducation, puis metformine en 1re intention ; bithérapie (metformine + sulfamide), trithérapie ou insuline si objectif non atteint.',
          'Tous les antidiabétiques oraux sont contre-indiqués pendant la grossesse.',
          'Efficacité : autocontrôles moins fréquents que dans le type 1, HbA1c tous les 3 mois, poids, PA, lipides.',
          'Dépister les hypoglycémies sous sulfamides et glinides.',
          'Arrêter la metformine en cas d’anesthésie et d’examen avec produit de contraste iodé : reprise après 48 h avec contrôle de la fonction rénale.',
          'Sujet âgé : prévenir les hypoglycémies et la déshydratation ; surveiller les pieds, le poids, la PA.'
        ] }
      ],
      chiffres: [['30 min / 4-6 h', 'début et durée de l’insuline humaine rapide'], ['15 min / 2-5 h', 'début et durée d’un analogue rapide'], ['1 h / 12 h', 'début et durée de l’insuline NPH'], ['1-4 h / 24 h', 'début et durée d’un analogue lent'], ['< 25 °C', 'conservation d’une insuline entamée'], ['48 h', 'reprise de la metformine après produit de contraste iodé'], ['3 mois', 'rythme de l’HbA1c']],
      pieges: [
        'Les insulines NPH sont des suspensions : jamais en IV.',
        'Glinide : pas de repas = pas de comprimé.',
        'Incrétinomimétiques et glifozines ne donnent pas d’hypoglycémie seuls, mais l’association avec un insulinosécréteur augmente le risque.',
        'Toutes les insulines ne sont pas à 100 UI/mL.',
        'Metformine embonate et chlorhydrate ne sont pas équivalentes à dose égale.'
      ],
      retenir: [
        'Type 1 : insuline, autosurveillance +++.',
        'Type 2 : hygiène de vie, metformine, puis association, voire insuline.',
        'Metformine : respecter les contre-indications (rein) → acidose lactique.',
        'Hypoglycémies avec insuline, sulfamides et glinides.',
        'Éducation : injection, rotation des sites, autosurveillance, lien traitement-repas-activité.'
      ],
      doutes: [
        'Le tableau des incrétinomimétiques indique Trulicity (dulaglutide) en « 1 injection SC par jour » alors qu’Ozempic et Bydureon sont hebdomadaires ; possible erreur. Aucune question posée.',
        'Moment de prise de la metformine : « au milieu du repas » dans ce cours, « pendant ou à la fin du repas » dans les vignettes cliniques. Les questions disent « au moment du repas ».',
        'La diapositive des insulines rapides fait figurer Levemir (insuline lente) : artefact de mise en page probable.'
      ]
    },
    questions: [
      { t: 'qcm', q: 'Quel est le profil type du diabète de type 1 dans le cours ?', c: ['Sujet de plus de 40 ans en surpoids', 'Sujet jeune (8-16 ans) et maigre', 'Femme enceinte', 'Personne âgée dénutrie'], r: 1, e: 'Destruction auto-immune des cellules β.' },
      { t: 'multi', q: 'Quelles sont des complications chroniques du diabète ?', c: ['Néphropathie', 'Rétinopathie', 'Neuropathie', 'Coma hypoglycémique'], r: [0, 1, 2], e: 'Le coma hypoglycémique est une complication aiguë.' },
      { t: 'qcm', q: 'Quand injecte-t-on un analogue rapide de l’insuline ?', c: ['1 h avant le repas', 'Au moment du repas', '2 h après le repas', 'Le soir au coucher seulement'], r: 1, e: 'Actif en 15 min, dure 2 à 5 h.' },
      { t: 'qcm', q: 'Quelle est la durée d’action d’un analogue lent (Lantus) ?', c: ['2 à 5 h', '4 à 6 h', '12 h', '24 h'], r: 3, e: 'Une injection SC par jour.' },
      { t: 'qcm', q: 'Quelle insuline ne doit jamais être injectée en intraveineuse car c’est une suspension ?', c: ['L’insuline NPH (isophane)', 'L’insuline humaine rapide', 'L’analogue lent (insuline glargine)', 'L’analogue rapide'], r: 0, e: 'Insuline + protamine + zinc : voie SC exclusivement.' },
      { t: 'qcm', q: 'Pourquoi faut-il alterner les sites d’injection d’insuline ?', c: ['Pour éviter les lipodystrophies', 'Pour accélérer l’action', 'Pour économiser l’insuline', 'Pour diminuer la dose nécessaire de moitié'], r: 0, e: 'Respect du principe de rotation.' },
      { t: 'qcm', q: 'Comment conserve-t-on un stylo d’insuline entamé ?', c: ['Au congélateur', 'À température ambiante (< 25 °C)', 'Au réfrigérateur obligatoirement jusqu’à la fin du stylo', 'Au réfrigérateur obligatoirement'], r: 1, e: 'Au réfrigérateur avant ouverture, puis à température ambiante.' },
      { t: 'multi', q: 'Quels sont des effets indésirables de l’insuline ?', c: ['Hypoglycémie', 'Prise de poids', 'Lipodystrophies', 'Acidose lactique'], r: [0, 1, 2], e: 'L’acidose lactique est liée à la metformine.' },
      { t: 'qcm', q: 'Quel est l’antidiabétique oral de 1re intention dans le diabète de type 2 ?', c: ['Le gliclazide', 'La metformine', 'L’acarbose', 'La dapagliflozine'], r: 1, e: '' },
      { t: 'qcm', q: 'Quel effet indésirable grave mais rare est lié à la metformine ?', c: ['L’hypoglycémie sévère', 'L’acidose lactique', 'La pancréatite', 'L’infection urinaire'], r: 1, e: 'Favorisée par l’insuffisance rénale.' },
      { t: 'multi', q: 'Quels sont des premiers signes d’acidose lactique à expliquer au patient ?', c: ['Vomissements', 'Crampes musculaires', 'Douleurs abdominales', 'Hypertension'], r: [0, 1, 2], e: 'Aussi : difficultés à respirer, asthénie, hypothermie, rythme cardiaque ralenti.' },
      { t: 'qcm', q: 'Un patient sous metformine doit passer un scanner avec produit de contraste iodé. Que prévoit le cours ?', c: ['Doubler la dose', 'Arrêter la metformine, puis la reprendre après 48 h avec un contrôle de la fonction rénale', 'Remplacer la metformine par un sulfamide la veille', 'La remplacer par de l’insuline à vie'], r: 1, e: 'Même chose en cas d’anesthésie.' },
      { t: 'qcm', q: 'Quelle famille expose le plus aux hypoglycémies, surtout chez le sujet âgé ?', c: ['Les biguanides', 'Les sulfamides hypoglycémiants', 'Les gliptines', 'Les inhibiteurs des α-glucosidases'], r: 1, e: 'Surtout si surdosage, insuffisance rénale, alcool, repas sauté, effort.' },
      { t: 'qcm', q: 'Quand prend-on le répaglinide (glinide) ?', c: ['15 à 30 min avant le repas, et pas de prise sans repas', 'Le soir au coucher', 'Une fois par semaine', 'À jeun le matin seulement'], r: 0, e: '' },
      { t: 'qcm', q: 'Pourquoi les incrétinomimétiques seuls ne donnent-ils pas d’hypoglycémie ?', c: ['Ils ne baissent pas la glycémie', 'Ils stimulent la sécrétion d’insuline de façon dépendante de la glycémie', 'Ils sont éliminés trop vite', 'Ils contiennent du sucre'], r: 1, e: 'Mais associés à un insulinosécréteur, le risque augmente.' },
      { t: 'qcm', q: 'Comment agissent les glifozines (inhibiteurs du SGLT2) ?', c: ['Elles augmentent la sécrétion d’insuline', 'Elles favorisent l’élimination urinaire du glucose', 'Elles bloquent l’absorption intestinale des graisses', 'Elles remplacent l’insuline'], r: 1, e: 'D’où des infections urogénitales possibles.' },
      { t: 'multi', q: 'Quels effets indésirables sont décrits avec les glifozines ?', c: ['Hypotension artérielle', 'Infections urogénitales', 'Acidocétose', 'Hypoglycémie fréquente en monothérapie'], r: [0, 1, 2], e: '' },
      { t: 'vf', q: 'Tous les antidiabétiques oraux sont contre-indiqués pendant la grossesse.', r: true, e: 'Le diabète de type 2 de la femme enceinte est traité par insuline.' },
      { t: 'qcm', q: 'Quel médicament réduit l’effet hypoglycémiant de l’insuline et des sulfamides ?', c: ['Les corticoïdes', 'Les bêtabloquants', 'Les AINS', 'Les IEC'], r: 0, e: 'Corticoïdes → hyperglycémie.' },
      { t: 'qcm', q: 'À quel rythme dose-t-on l’HbA1c pour surveiller un traitement antidiabétique ?', c: ['Tous les jours', 'Toutes les semaines', 'Tous les 3 mois', 'Tous les 2 ans'], r: 2, e: '' },
      { t: 'num', q: 'D’après le cours, combien de mg de metformine apportent 1000 mg de metformine chlorhydrate ?', r: 780, u: 'mg', e: '1000 mg de chlorhydrate = 780 mg de metformine (et 700 mg d’embonate = 280 mg).' },
      { t: 'vf', q: 'Toutes les insulines sont dosées à 100 UI/mL.', r: false, e: 'Source d’erreurs : vérifier la concentration.' }
    ],
    ouvertes: [
      { q: 'Quelle surveillance et quelle éducation mets-tu en place chez un patient sous insuline ?', attendu: 'Efficacité : glycémies capillaires pluriquotidiennes avant et après les repas et HbA1c tous les 3 mois. Dépister les hypoglycémies trop fréquentes, la décompensation acidocétosique et les lipodystrophies en examinant les zones d’injection. Éducation : technique d’autosurveillance et tenue du carnet, technique d’injection, rotation des sites, délai par rapport aux repas, adaptation des doses, prévention des hypoglycémies, conservation, surveillance des pieds et du poids.', cles: ['glycémie capillaire', 'HbA1c', 'hypoglycémie', 'lipodystrophies', 'rotation', 'carnet', 'pieds'] },
      { q: 'Cite les principales familles d’antidiabétiques du diabète de type 2 et précise lesquelles exposent à l’hypoglycémie.', attendu: 'Biguanides (metformine), sulfamides hypoglycémiants (gliclazide), glinides (répaglinide), inhibiteurs des α-glucosidases (acarbose), incrétinomimétiques (analogues du GLP-1 et gliptines) et glifozines (inhibiteurs du SGLT2). Les sulfamides et les glinides exposent aux hypoglycémies, comme l’insuline. Metformine, incrétinomimétiques et glifozines n’en donnent pas seuls.', cles: ['metformine', 'sulfamides', 'glinides', 'GLP-1', 'gliptines', 'glifozines', 'hypoglycémie'] }
    ]
  });

  /* ---------- 06 - Développement enfant-adolescent (1/2) ---------- */
  IFSI.ifsi({ id: 'e-b1d-genetique-t21', chapitre: CH, nom: 'Bases de génétique et trisomie 21', icone: '🧬', couleur: '#2a9d8f', lieu: 'Pédiatrie',
    sources: ['Quelques bases de génétique humaine (Dr V. Marquet)', 'La trisomie 21 (Dr V. Marquet)'],
    fiche: [
      'ADN : double hélice faite de 4 nucléotides (A adénine, T thymine, G guanine, C cytosine) ; il contient les gènes et des régions intergéniques.',
      'Gène : portion d’ADN faite d’exons et d’introns ; il est transcrit en ARN messager dans le noyau (T devient U), puis traduit en protéine dans le cytoplasme.',
      'Un codon = 3 nucléotides = 1 acide aminé.',
      'L’espèce humaine a 46 chromosomes : 22 paires d’autosomes et 1 paire de gonosomes (XX ou XY).',
      'Mitose : une cellule diploïde donne 2 cellules filles diploïdes identiques. Méiose : 2 divisions qui donnent 4 gamètes haploïdes, avec brassage (crossing-over).',
      'Fécondation : 2 gamètes haploïdes donnent une cellule diploïde.',
      '4 modes de transmission principaux : autosomique dominant, autosomique récessif, récessif lié à l’X, dominant lié à l’X.',
      'Trisomie 21 : 1re anomalie chromosomique découverte (1959) ; une des principales causes génétiques de déficience intellectuelle ; environ 1 grossesse sur 400.',
      'Le risque de trisomie 21 augmente avec l’âge maternel.',
      'Formes : libre (95 %, 47,XX,+21 ou 47,XY,+21), mosaïque (2 %), translocation robertsonienne (risque de récidive si un parent est porteur).',
      'Signes à la naissance : hypotonie (« poupée de chiffon »), nuque épaisse, dysmorphie faciale, anomalies des mains et des pieds ; déficience intellectuelle constante.',
      'Complications : cardiopathie (jusqu’à 50 %, CAV), troubles digestifs, hypothyroïdie, leucémie (risque × 10), otites et surdité, troubles visuels, vieillissement prématuré.',
      'Dépistage prénatal proposé à toutes les grossesses : clarté nucale (11 SA à 13 SA + 6 j), marqueurs sériques, âge maternel, puis DPNI (ADN libre circulant).',
      'Le diagnostic se fait par caryotype fœtal (villosités choriales 11-13 SA ou amniocentèse dès 15-16 SA), avec un risque de fausse couche de 0,5 %.'
    ],
    fiche_complete: {
      essentiel: [
        '<b>46 chromosomes</b> : 22 paires d’autosomes + 1 paire de gonosomes.',
        '<b>Mitose</b> = 2 cellules diploïdes identiques ; <b>méiose</b> = 4 gamètes haploïdes uniques.',
        'Trisomie 21 <b>libre dans 95 %</b> des cas ; risque lié à l’<b>âge maternel</b>.',
        'Dépistage : <b>clarté nucale + marqueurs + âge</b>, puis <b>DPNI</b> ; diagnostic par <b>caryotype fœtal</b>.',
        'Le choix du dépistage et de la poursuite de la grossesse revient à la femme ou au couple.'
      ],
      sections: [
        { h: 'ADN, gènes et code génétique', l: [
          'ADN en double hélice ; nucléotide = phosphate + sucre + base azotée (A, T, G, C).',
          'Génome humain : environ 3,4 milliards de nucléotides, plus de 20 000 gènes ; chaque gène existe en 2 allèles.',
          'Expression d’un gène : transcription en ARNm dans le noyau (T remplacé par U), épissage, puis traduction en protéine dans le cytoplasme.',
          'Codon = 3 nucléotides = 1 acide aminé. Certains ARN ne sont pas traduits : ils régulent l’expression des gènes.'
        ] },
        { h: 'Chromosomes et divisions cellulaires', tab: { h: ['', 'Mitose', 'Méiose'], r: [
          ['Cellules concernées', 'Cellules du corps', 'Cellules reproductrices'],
          ['Divisions', '1', '2 (méiose I : séparation des paires ; méiose II : séparation des chromatides)'],
          ['Résultat', '2 cellules diploïdes (46 chromosomes) identiques', '4 gamètes haploïdes'],
          ['Brassage', 'Non', 'Oui : crossing-over et répartition des chromosomes paternels et maternels']
        ] }, note: 'Sauf jumeaux monozygotes, un couple n’a jamais deux enfants génétiquement identiques.' },
        { h: 'Génétique et maladies', def: [
          ['Variation (mutation)', 'Différence par rapport à la séquence de référence.'],
          ['Maladie monogénique', 'Variation(s) d’un seul gène nécessaire(s) et suffisante(s) pour donner la maladie.'],
          ['Variation ponctuelle', 'À l’échelle de la séquence d’ADN.'],
          ['Anomalie chromosomique', 'Anomalie de nombre ou de structure d’un chromosome.']
        ], l: ['Modes de transmission : autosomique dominant, autosomique récessif, récessif lié à l’X, dominant lié à l’X.', 'Le conseil génétique est important en cas d’antécédent personnel ou familial.'] },
        { h: 'Trisomies viables', l: ['Autosomes à l’état homogène : trisomies 13, 18 et 21.', 'En mosaïque : trisomies 8 et 9.', 'Gonosomes : triple X, XXY (Klinefelter), XYY (Jacob).'] },
        { h: 'Trisomie 21 : épidémiologie et formes', l: [
          '1 grossesse sur 400 ; 400 à 500 naissances par an (environ 1 sur 1500).',
          'Le risque augmente avec l’âge maternel (âge moyen passé de 26 à 30 ans).',
          'Libre : 95 % (47,XX,+21 ou 47,XY,+21).',
          'Mosaïque : 2 %, de novo.',
          'Non libre (5 %) : surtout translocation robertsonienne entre un chromosome acrocentrique (13, 14, 15, 21, 22) et le 21, par exemple t(14;21).',
          'Translocation héritée d’un parent porteur sain (translocation équilibrée) : risque de récidive important.'
        ] },
        { h: 'Trisomie 21 : clinique', l: [
          'Échographie : clarté nucale augmentée, hyperéchogénicité intestinale, os propres du nez hypoplasiques, retard de croissance, malformation cardiaque (CAV).',
          'Naissance : hypotonie « poupée de chiffon », nuque épaisse, dysmorphie faciale, anomalies des mains et des pieds.',
          'Retard psychomoteur et déficience intellectuelle constants ; épilepsie (5 à 13 %), démence (50 à 70 % à 60 ans).',
          'Cardiopathies jusqu’à 50 % (CAV, CIV) ; digestif : atrésie, Hirschsprung, RGO, maladie cœliaque.',
          'Sang : cytopénies néonatales, leucémie aiguë × 10.',
          'Endocrinien : hypothyroïdie, retard pubertaire, petite taille. Hypotonie, hyperlaxité, carence en vitamine D.',
          'Yeux : troubles réfractifs, strabisme, cataracte, kératocône. ORL : otites à répétition, surdité.',
          'Vieillissement prématuré ; espérance de vie 60-65 ans.'
        ] },
        { h: 'Dépistage et diagnostic prénatal', tab: { h: ['Étape', 'Contenu'], r: [
          ['Dépistage combiné du 1er trimestre (à privilégier)', 'Clarté nucale à l’échographie (11 SA à 13 SA + 6 j) + marqueurs sériques (βHCG libre, PAPP-A) + âge maternel'],
          ['Marqueurs du 2e trimestre', 'Si grossesse découverte tard : HCG ou βHCG, αFP, œstriol'],
          ['DPNI (ADN libre circulant)', 'Prise de sang de la mère : on compte les fragments du chromosome 21 d’origine placentaire ; si positif, confirmer par caryotype'],
          ['Diagnostic (invasif)', 'Villosités choriales (11-13 SA) ou amniocentèse (dès 15-16 SA) ; caryotype fœtal ou FISH (plus rapide, sans la structure)']
        ] }, note: 'Risque de fausse couche ou de prématurité des gestes invasifs : 0,5 %.' }
      ],
      chiffres: [['46', 'chromosomes humains (23 paires)'], ['1/400', 'grossesses avec trisomie 21'], ['95 %', 'trisomies 21 libres'], ['11 SA - 13 SA + 6 j', 'mesure de la clarté nucale'], ['0,5 %', 'risque de fausse couche d’un prélèvement invasif'], ['× 10', 'risque de leucémie aiguë dans la trisomie 21'], ['60-65 ans', 'espérance de vie dans la trisomie 21']],
      pieges: [
        'Le DPNI est un dépistage, pas un diagnostic : un résultat positif doit être confirmé par caryotype.',
        'Mitose = cellules identiques ; méiose = gamètes tous différents.',
        'La transcription se fait dans le noyau, la traduction dans le cytoplasme.',
        'Le risque de récidive est surtout élevé quand une translocation est héritée d’un parent porteur.'
      ],
      retenir: [
        'Gène → ARNm (noyau) → protéine (cytoplasme).',
        'Méiose : 4 gamètes haploïdes, brassage par crossing-over.',
        'T21 : 95 % libre, âge maternel, déficience intellectuelle constante, atteinte de nombreux organes.',
        'Dépistage proposé à toutes : clarté nucale + marqueurs + âge, DPNI, puis caryotype.'
      ],
      doutes: ['Translocations robertsoniennes : « de novo dans 50 % à 95 % des cas » ; fourchette très large, aucune question posée.']
    },
    questions: [
      { t: 'qcm', q: 'Combien de chromosomes compte une cellule humaine diploïde ?', c: ['23', '44', '46', '92'], r: 2, e: '22 paires d’autosomes + 1 paire de gonosomes.' },
      { t: 'multi', q: 'Quelles bases azotées composent l’ADN ?', c: ['Adénine', 'Thymine', 'Uracile', 'Guanine'], r: [0, 1, 3], e: 'Et la cytosine ; l’uracile remplace la thymine dans l’ARN.' },
      { t: 'qcm', q: 'Où se déroule la traduction de l’ARNm en protéine ?', c: ['Dans le noyau', 'Dans le cytoplasme', 'Dans la membrane', 'Dans les chromosomes'], r: 1, e: 'La transcription a lieu dans le noyau.' },
      { t: 'qcm', q: 'Combien de nucléotides forment un codon ?', c: ['1', '2', '3', '4'], r: 2, e: 'Un codon code un acide aminé.' },
      { t: 'qcm', q: 'Que produit la méiose ?', c: ['2 cellules diploïdes identiques', '4 gamètes haploïdes', '2 gamètes diploïdes', '1 cellule à 92 chromosomes'], r: 1, e: 'Deux divisions successives.' },
      { t: 'vf', q: 'Le crossing-over a lieu pendant la méiose et mélange les allèles des chromosomes homologues.', r: true, e: '' },
      { t: 'multi', q: 'Quels sont les modes de transmission des maladies monogéniques cités ?', c: ['Autosomique dominant', 'Autosomique récessif', 'Récessif lié à l’X', 'Transmission mitochondriale par le père'], r: [0, 1, 2], e: 'Le 4e est dominant lié à l’X.' },
      { t: 'qcm', q: 'Quelle est la forme la plus fréquente de trisomie 21 ?', c: ['La mosaïque', 'La forme libre', 'La translocation robertsonienne', 'La monosomie'], r: 1, e: '95 % des cas.' },
      { t: 'qcm', q: 'Quel facteur augmente le risque de trisomie 21 ?', c: ['L’âge paternel uniquement', 'L’âge maternel', 'Le tabac', 'La carence en iode'], r: 1, e: '' },
      { t: 'qcm', q: 'Dans quelle forme de trisomie 21 le risque de récidive est-il important ?', c: ['Forme libre', 'Mosaïque', 'Translocation héritée d’un parent porteur', 'Toutes ont le même risque'], r: 2, e: 'Le parent porte une translocation équilibrée.' },
      { t: 'multi', q: 'Quels signes observe-t-on à la naissance chez un enfant porteur de trisomie 21 ?', c: ['Hypotonie « poupée de chiffon »', 'Nuque épaisse', 'Dysmorphie faciale', 'Hypertonie des membres'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Quelle malformation cardiaque est typique de la trisomie 21 ?', c: ['Le canal atrio-ventriculaire (CAV)', 'La transposition des gros vaisseaux', 'La coarctation de l’aorte', 'Le rétrécissement mitral'], r: 0, e: 'Cardiopathie jusqu’à 50 % des patients.' },
      { t: 'qcm', q: 'Par combien le risque de leucémie aiguë est-il multiplié dans la trisomie 21 ?', c: ['2', '5', '10', '100'], r: 2, e: '' },
      { t: 'multi', q: 'Quels troubles sont plus fréquents dans la trisomie 21 ?', c: ['Hypothyroïdie', 'Otites à répétition', 'Démence précoce', 'Hyperthyroïdie systématique'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Quand mesure-t-on la clarté nucale ?', c: ['Entre 11 SA et 13 SA + 6 jours', 'À 22 SA', 'À 32 SA', 'À la naissance'], r: 0, e: 'Échographie du 1er trimestre.' },
      { t: 'qcm', q: 'Sur quoi repose le DPNI ?', c: ['Une amniocentèse', 'Le comptage des fragments d’ADN du chromosome 21 dans le sang maternel', 'Une biopsie de trophoblaste', 'Une échographie cardiaque'], r: 1, e: 'Prise de sang de la femme enceinte.' },
      { t: 'vf', q: 'Un DPNI positif suffit à poser le diagnostic de trisomie 21.', r: false, e: 'Il faut confirmer par un caryotype fœtal.' },
      { t: 'qcm', q: 'Quel est le risque de fausse couche lié à une amniocentèse ou une biopsie de trophoblaste ?', c: ['0,05 %', '0,5 %', '5 %', '25 %'], r: 1, e: '' },
      { t: 'qcm', q: 'À partir de quand peut-on faire une amniocentèse ?', c: ['Dès 6 SA', 'Dès 15-16 SA', 'Seulement entre 8 et 10 SA', 'À la naissance'], r: 1, e: 'Les villosités choriales se prélèvent entre 11 et 13 SA.' },
      { t: 'qcm', q: 'Quelle est l’espérance de vie indiquée dans la trisomie 21 ?', c: ['20-25 ans', '40 ans', '60-65 ans', '85 ans'], r: 2, e: 'Avec un vieillissement prématuré.' }
    ],
    ouvertes: [
      { q: 'Décris la stratégie de dépistage prénatal de la trisomie 21.', attendu: 'Le dépistage est proposé à toutes les femmes enceintes. On privilégie le dépistage combiné du 1er trimestre : clarté nucale à l’échographie entre 11 SA et 13 SA + 6 j, marqueurs sériques maternels (βHCG libre, PAPP-A) et âge maternel, pour calculer un risque. Selon le risque, on propose un DPNI (ADN libre circulant dans le sang maternel) ou directement un caryotype fœtal. Le diagnostic repose sur le caryotype par biopsie de trophoblaste ou amniocentèse (risque de fausse couche 0,5 %). La décision revient à la femme ou au couple.', cles: ['toutes les grossesses', 'clarté nucale', 'marqueurs sériques', 'âge maternel', 'DPNI', 'caryotype', 'amniocentèse'] },
      { q: 'Compare la mitose et la méiose.', attendu: 'La mitose est la division des cellules du corps : une cellule diploïde donne deux cellules filles diploïdes génétiquement identiques. La méiose concerne les cellules reproductrices : deux divisions successives donnent quatre gamètes haploïdes ; le crossing-over et la répartition des chromosomes paternels et maternels rendent chaque gamète unique.', cles: ['diploïde', 'identiques', 'deux divisions', 'haploïdes', 'gamètes', 'crossing-over'] }
    ]
  });

  /* ---------- 06 - Développement enfant-adolescent (2/2) ---------- */
  IFSI.ifsi({ id: 'e-b1d-drepano-muco', chapitre: CH, nom: 'Drépanocytose et mucoviscidose', icone: '🧒', couleur: '#2a9d8f', lieu: 'Pédiatrie',
    sources: ['La drépanocytose (Dr V. Marquet)', 'La mucoviscidose (Dr V. Marquet)'],
    fiche: [
      'Drépanocytose et mucoviscidose sont deux maladies autosomiques récessives : un couple de porteurs sains a 25 % de risque d’enfant malade à chaque grossesse.',
      'Drépanocytose : maladie génétique la plus fréquente en France (7000 à 8000 malades, 1 nouveau-né sur 1065).',
      'Elle touche le gène HBB (chromosome 11) de la β-globine : le variant S donne une hémoglobine S.',
      'Hémoglobine de l’adulte : Hb A > 97 % ; chez le fœtus, Hb F majoritaire.',
      'Drépanocytose : anémie hémolytique chronique, crises vaso-occlusives (douleurs intenses, dactylite chez le petit), séquestration splénique, AVC, syndrome thoracique aigu, infections.',
      'Les crises vaso-occlusives sont déclenchées par l’hypoxie, la déshydratation, l’acidose.',
      'Traitement : antalgie et hydratation pour les crises, transfusion si anémie aiguë, hydroxyurée, vaccins, pénicilline, acide folique ; greffe de moelle = seul traitement curatif.',
      'Dépistage néonatal de la drépanocytose systématique depuis novembre 2024.',
      'Mucoviscidose : gène CFTR (chromosome 7), canal chlore ; sécrétions visqueuses dans les poumons, le tube digestif, l’appareil reproducteur, et sueur trop salée.',
      'Variant le plus fréquent : F508del (80 % des malades en France) ; porteurs sains : 1 personne sur 34.',
      'Signes : iléus méconial, bronchopathie chronique, diarrhée et hypotrophie, atteinte du foie, infertilité masculine, déshydratation par perte de sel.',
      'Dépistage néonatal à J3 (Guthrie, trypsine immunoréactive) depuis 2002 ; confirmation par le test de la sueur (chlore).',
      'Traitement : prise en charge en CRCM, kinésithérapie respiratoire, antibiotiques, alimentation riche et salée, extraits pancréatiques, modulateurs de CFTR.',
      'Les modulateurs de CFTR ont fait passer la survie médiane de 36 ans (2006) à 53 ans (2021).'
    ],
    fiche_complete: {
      essentiel: [
        'Deux maladies <b>autosomiques récessives</b> : <b>25 %</b> de risque par grossesse pour un couple de porteurs sains.',
        'Drépanocytose : gène <b>HBB</b>, <b>hémoglobine S</b> ; maladie génétique <b>la plus fréquente en France</b>.',
        'Crises <b>vaso-occlusives</b> : déclenchées par hypoxie, déshydratation, acidose → <b>antalgie + hydratation</b>.',
        'Mucoviscidose : gène <b>CFTR</b>, canal chlore, sécrétions <b>visqueuses</b> ; confirmation par le <b>test de la sueur</b>.',
        'Dépistages néonataux au buvard (Guthrie).'
      ],
      sections: [
        { h: 'L’hémoglobine normale', l: ['Protéine des hématies qui transporte l’oxygène des poumons vers les organes.', '4 chaînes de globine identiques 2 à 2 + 4 hèmes contenant chacun un atome de fer.', 'Hb A (α2β2) > 97 % chez l’adulte ; Hb A2 (α2δ2) 1 à 3 % ; Hb F (α2γ2) < 1 % chez l’adulte mais majoritaire chez le fœtus.'] },
        { h: 'Drépanocytose : génétique', l: [
          'Autosomique récessive ; gène HBB sur le chromosome 11 ; variant S (p.Glu6Val) donnant la globine βS.',
          'Homozygote S/S : forme la plus sévère. Hétérozygote composite (S + un autre variant : β0, β+, C) : formes moins sévères.',
          'Porteur d’un seul variant S : porteur sain (« trait drépanocytaire »).',
          'Plus fréquente chez les personnes d’ascendance africaine (jusqu’à 30 % de porteurs), mais toutes les origines peuvent être touchées ; prévalence liée à celle du paludisme.'
        ] },
        { h: 'Drépanocytose : signes', l: [
          'Anémie hémolytique chronique avec aggravations aiguës.',
          'Crises vaso-occlusives : déclenchées par hypoxie, déshydratation, acidose ; douleurs intenses (mains et pieds gonflés chez le jeune enfant = dactylite ; os, articulations, abdomen, thorax, yeux) ; dommages tissulaires par ischémie-reperfusion ; douleurs chroniques avec le temps.',
          'Séquestration splénique : grosse rate douloureuse et chute de l’hémoglobine (anémie aiguë).',
          'AVC.',
          'Syndrome thoracique aigu : cause majeure de mortalité ; douleur thoracique, signes respiratoires, hypoxémie, fièvre.',
          'Infections favorisées par la mauvaise fonction de la rate ; parvovirus B19 = crise aplasique.',
          'Biologie : hémoglobine basse, globules rouges falciformes, Hb S présente et Hb A diminuée ou absente.'
        ] },
        { h: 'Drépanocytose : traitement et dépistage', l: [
          'Crises : antalgiques et hydratation ; anémie aiguë : transfusion.',
          'Hydroxyurée : moins de crises et moins sévères.',
          'Prévention : vaccination élargie, antibioprophylaxie par pénicilline, acide folique, hydratation, éducation du patient et des parents.',
          'Curatif : greffe de moelle osseuse ; thérapie génique à l’étude.',
          'Espérance de vie : 54 ans, qualité de vie altérée.',
          'Dépistage néonatal systématique depuis novembre 2024 (goutte de sang sur buvard) ; confirmation sur un 2e prélèvement ; étude de l’hémoglobine des parents.',
          'Dépistage prénatal chez les femmes à risque ; diagnostic prénatal ou préimplantatoire possible pour les couples à risque.'
        ] },
        { h: 'Mucoviscidose : génétique et mécanisme', l: [
          'Autosomique récessive ; 1 personne sur 3000 en Europe ; 1 naissance sur 4500 en France ; 1 personne sur 34 porteuse saine (3 %).',
          'Gène CFTR (chromosome 7) : il code un canal chlore transmembranaire des glandes exocrines.',
          'Plus de 2000 variants connus ; F508del porté par 80 % des malades en France.',
          'Accumulation de sécrétions visqueuses dans les voies respiratoires, le tube digestif, l’appareil reproducteur ; sueur anormale.'
        ] },
        { h: 'Mucoviscidose : signes', tab: { h: ['Période', 'Signes'], r: [
          ['Avant la naissance', 'Intestin hyperéchogène, dilatation digestive, vésicule biliaire non visible'],
          ['Nouveau-né', 'Iléus méconial, retard d’émission du méconium, ictère persistant'],
          ['Enfant, adulte', 'Bronchopathie chronique et infections, diarrhée chronique, hypotrophie, atteinte du foie et des voies biliaires, pancréatite, infertilité masculine, déshydratation par perte de sel, sinusite chronique']
        ] }, note: 'Sévérité variable selon les variants portés.' },
        { h: 'Mucoviscidose : dépistage et diagnostic', l: [
          'Dépistage néonatal pour tous depuis 2002, à J3 en maternité : goutte de sang au talon sur buvard (Guthrie), dosage de la trypsine immunoréactive (TIR).',
          'Si TIR au-dessus du seuil : recherche de variants CFTR avec consentement parental.',
          'Confirmation par le test de la sueur (dosage du chlore).',
          'L’analyse génétique confirme le diagnostic, aide au pronostic, oriente la thérapie ciblée et le conseil génétique familial.'
        ] },
        { h: 'Mucoviscidose : traitements', l: [
          'Prise en charge pluridisciplinaire en CRCM.',
          'Respiratoire : kinésithérapie, mucolytiques, antibiotiques, vaccination, antibioprophylaxie.',
          'Digestif : alimentation riche, enrichie en vitamines et en sel ; extraits pancréatiques si insuffisance pancréatique.',
          'Greffe bipulmonaire ou cardiopulmonaire si atteinte sévère.',
          'Modulateurs de CFTR (depuis 2012) : potentiateurs (améliorent le fonctionnement de la protéine) et correcteurs (l’amènent à la membrane) ; indication selon l’âge et le génotype ; survie médiane de 36 ans (2006) à 53 ans (2021).'
        ] }
      ],
      chiffres: [['25 %', 'risque d’enfant malade par grossesse (couple de porteurs sains)'], ['1/1065', 'nouveau-nés atteints de drépanocytose en France'], ['1/4500', 'naissances avec mucoviscidose en France'], ['1/34', 'porteurs sains de la mucoviscidose'], ['80 %', 'malades porteurs du variant F508del'], ['J3', 'dépistage néonatal en maternité'], ['54 ans', 'espérance de vie dans la drépanocytose'], ['53 ans', 'survie médiane dans la mucoviscidose en 2021']],
      pieges: [
        'Porteur sain (trait drépanocytaire) ≠ malade.',
        'La drépanocytose touche la β-globine (gène HBB, chromosome 11) ; la mucoviscidose le canal chlore CFTR (chromosome 7).',
        'Le test de la sueur confirme la mucoviscidose ; la TIR n’est qu’un dépistage.',
        'Dans la drépanocytose, la déshydratation déclenche les crises : hydratation +++.'
      ],
      cas: [{ t: 'Enfant drépanocytaire avec douleurs intenses des mains et des pieds.', r: ['Penser à une crise vaso-occlusive (dactylite).', 'Antalgie et hydratation ; rechercher un facteur déclenchant (hypoxie, déshydratation, infection).', 'Surveiller l’anémie aiguë, la fièvre et les signes respiratoires (syndrome thoracique aigu).'] }],
      retenir: [
        'Autosomique récessif : 25 % de risque pour un couple de porteurs.',
        'Drépanocytose : Hb S, CVO, séquestration splénique, STA, infections ; hydratation, antalgie, pénicilline, hydroxyurée.',
        'Mucoviscidose : CFTR, sécrétions visqueuses, test de la sueur, CRCM, modulateurs de CFTR.',
        'Dépistage néonatal au buvard pour les deux maladies.'
      ],
      doutes: []
    },
    questions: [
      { t: 'qcm', q: 'Quel est le mode de transmission de la drépanocytose et de la mucoviscidose ?', c: ['Autosomique dominant', 'Autosomique récessif', 'Lié à l’X', 'Mitochondrial'], r: 1, e: '' },
      { t: 'num', q: 'Quel est, en pourcentage, le risque d’avoir un enfant malade à chaque grossesse pour un couple de porteurs sains ?', r: 25, u: '%', e: 'Maladie autosomique récessive : 1 chance sur 4.' },
      { t: 'qcm', q: 'Quelle est la maladie génétique la plus fréquente en France ?', c: ['La mucoviscidose', 'La drépanocytose', 'L’hémophilie', 'La trisomie 21'], r: 1, e: '1 nouveau-né sur 1065, contre 1 sur 4500 pour la mucoviscidose.' },
      { t: 'qcm', q: 'Quel gène est en cause dans la drépanocytose ?', c: ['CFTR', 'HBB (β-globine)', 'Le gène de l’insuline', 'Le gène du facteur VIII'], r: 1, e: 'Chromosome 11, variant S.' },
      { t: 'qcm', q: 'Quelle hémoglobine est majoritaire chez l’adulte ?', c: ['Hb F', 'Hb A2', 'Hb A', 'Hb S'], r: 2, e: 'Hb A > 97 % ; l’Hb F est majoritaire chez le fœtus.' },
      { t: 'multi', q: 'Quelles situations déclenchent une crise vaso-occlusive ?', c: ['Hypoxie', 'Déshydratation', 'Acidose', 'Hydratation abondante'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Chez le jeune enfant drépanocytaire, un gonflement douloureux des mains et des pieds évoque…', c: ['une dactylite (crise vaso-occlusive)', 'une allergie', 'une hypothyroïdie', 'une insuffisance cardiaque'], r: 0, e: '' },
      { t: 'qcm', q: 'Quelle complication de la drépanocytose est une cause majeure de mortalité ?', c: ['Le syndrome thoracique aigu', 'La dactylite', 'L’ictère', 'La carence en fer'], r: 0, e: 'Douleur thoracique, signes respiratoires, hypoxémie, fièvre.' },
      { t: 'qcm', q: 'Que signifie une séquestration splénique ?', c: ['Une rate qui grossit brutalement avec une chute de l’hémoglobine', 'Une ablation de la rate', 'Une infection du foie', 'Une hémorragie digestive'], r: 0, e: 'Anémie aiguë.' },
      { t: 'multi', q: 'Quelles mesures préventives sont proposées dans la drépanocytose ?', c: ['Vaccination élargie', 'Antibioprophylaxie par pénicilline', 'Acide folique', 'Restriction hydrique'], r: [0, 1, 2], e: 'Au contraire, il faut bien hydrater.' },
      { t: 'qcm', q: 'Quel est le seul traitement curatif actuel de la drépanocytose ?', c: ['L’hydroxyurée', 'La transfusion', 'La greffe de moelle osseuse', 'La pénicilline'], r: 2, e: 'La thérapie génique est à l’étude.' },
      { t: 'qcm', q: 'Quelle protéine est codée par le gène CFTR ?', c: ['Un canal chlore', 'Une hormone', 'Une chaîne de globine', 'Une enzyme du foie'], r: 0, e: 'Défaillante, elle rend les sécrétions visqueuses.' },
      { t: 'qcm', q: 'Quel variant de CFTR est le plus fréquent en France ?', c: ['F508del', 'Glu6Val', 'HbS', '47,XX,+21'], r: 0, e: 'Porté par 80 % des malades.' },
      { t: 'qcm', q: 'Quel signe néonatal évoque une mucoviscidose ?', c: ['L’iléus méconial', 'L’hypotonie', 'La macroglossie', 'La cyanose isolée'], r: 0, e: 'Aussi : retard d’émission du méconium, ictère persistant.' },
      { t: 'multi', q: 'Quels signes peut présenter un enfant atteint de mucoviscidose ?', c: ['Infections respiratoires à répétition', 'Diarrhée chronique et hypotrophie', 'Déshydratation par perte de sel', 'Sueur pauvre en sel'], r: [0, 1, 2], e: 'La sueur est au contraire trop salée.' },
      { t: 'qcm', q: 'Sur quoi repose le dépistage néonatal de la mucoviscidose ?', c: ['Le test de la sueur à la naissance', 'Le dosage de la trypsine immunoréactive (TIR) sur buvard à J3', 'Une radiographie pulmonaire', 'Une électrophorèse de l’hémoglobine'], r: 1, e: 'Puis recherche de variants CFTR si TIR élevée.' },
      { t: 'qcm', q: 'Quel examen confirme la mucoviscidose ?', c: ['Le test de la sueur (dosage du chlore)', 'La glycémie', 'La TIR seule', 'La NFS'], r: 0, e: '' },
      { t: 'multi', q: 'Quels traitements sont utilisés dans la mucoviscidose ?', c: ['Kinésithérapie respiratoire', 'Extraits pancréatiques', 'Alimentation enrichie en sel et en vitamines', 'Régime sans sel strict'], r: [0, 1, 2], e: '' },
      { t: 'vf', q: 'Les modulateurs de CFTR agissent sur la cause de la mucoviscidose.', r: true, e: 'Potentiateurs et correcteurs ; ils ont fortement augmenté l’espérance de vie.' },
      { t: 'vf', q: 'Le dépistage néonatal de la drépanocytose est systématique depuis novembre 2024.', r: true, e: '' }
    ],
    ouvertes: [
      { q: 'Décris les principales manifestations cliniques de la drépanocytose et le rôle infirmier dans la prévention des crises.', attendu: 'La drépanocytose donne une anémie hémolytique chronique, des crises vaso-occlusives très douloureuses (dactylite chez le jeune enfant, douleurs osseuses, abdominales, thoraciques), une séquestration splénique avec anémie aiguë, des AVC, un syndrome thoracique aigu (cause majeure de mortalité) et des infections. Les crises sont déclenchées par l’hypoxie, la déshydratation et l’acidose. L’infirmier veille à l’hydratation, à l’antalgie, à la vaccination, à la pénicilline et à l’acide folique, et éduque le patient et ses parents à repérer les signes d’alerte (fièvre, douleur thoracique, pâleur, grosse rate).', cles: ['anémie hémolytique', 'crise vaso-occlusive', 'syndrome thoracique aigu', 'séquestration splénique', 'hydratation', 'pénicilline', 'éducation'] },
      { q: 'Explique le dépistage néonatal et le diagnostic de la mucoviscidose.', attendu: 'Le dépistage est proposé à tous les nouveau-nés depuis 2002, à J3 en maternité : une goutte de sang au talon est déposée sur un buvard (Guthrie) pour doser la trypsine immunoréactive. Si elle dépasse le seuil, on recherche des variants du gène CFTR avec le consentement des parents. Le diagnostic est confirmé par le test de la sueur (dosage du chlore). L’analyse génétique précise les variants, le pronostic et oriente les modulateurs de CFTR et le conseil génétique.', cles: ['J3', 'buvard', 'trypsine immunoréactive', 'CFTR', 'consentement', 'test de la sueur', 'chlore'] }
    ]
  });

  /* ---------- 07 - Système génital et reproducteur ---------- */
  IFSI.ifsi({ id: 'e-b1d-urinaire-genital', chapitre: CH, nom: 'Appareil urinaire et génital masculin', icone: '🫘', couleur: '#0077b6', lieu: 'Urologie',
    sources: ['L’appareil urinaire (Dr M. Chicaud)', 'L’appareil génital (Dr M. Chicaud)'],
    fiche: [
      'Appareil urinaire : 2 reins (fabriquent l’urine), voies excrétrices (calices, bassinets, uretères), vessie (réservoir), urètre (évacuation).',
      'Les reins sont rétropéritonéaux, entre T12 et L3, coiffés par les surrénales, en forme de haricot, longs d’environ 12 cm ; ils reçoivent 20 à 25 % du débit cardiaque.',
      'Le néphron est l’unité fonctionnelle du rein : filtration glomérulaire, réabsorption puis sécrétion tubulaires.',
      'Le tubule proximal réabsorbe la plus grande partie de l’eau, du sodium, du glucose et des acides aminés ; le tube collecteur ajuste l’eau sous l’action de l’ADH.',
      'Fonctions endocrines du rein : EPO (globules rouges), rénine (pression artérielle), activation de la vitamine D en calcitriol.',
      'ADH : fabriquée par l’hypothalamus, libérée par la neurohypophyse ; elle fait réabsorber l’eau et diminue le volume urinaire. Aldostérone : réabsorbe le sodium, élimine le potassium.',
      'Vessie : capacité de 300 à 500 mL ; premier besoin d’uriner vers 150 à 250 mL ; pleine, elle devient palpable au-dessus du pubis (globe vésical).',
      'Urètre : environ 4 cm chez la femme (d’où plus d’infections urinaires), environ 20 cm chez l’homme (prostatique, membraneux, spongieux).',
      'Remplissage : le sympathique relâche le détrusor ; miction : le parasympathique (S2-S4) contracte le détrusor et les sphincters se relâchent.',
      'Diurèse normale : 1 à 2 L par 24 h. Oligurie < 500 mL/24 h ; anurie < 100 mL/24 h ; polyurie > 3 L/24 h.',
      'L’urine normale ne contient ni glucose, ni protéines, ni sang, ni leucocytes, ni nitrites.',
      'Rétention aiguë d’urine : diagnostic clinique (impossibilité d’uriner + douleur + globe) ; causes : hypertrophie de prostate, médicaments (morphine).',
      'Testicules : spermatozoïdes et testostérone, sous l’influence de la FSH et de la LH ; le scrotum les garde un peu plus froids que le corps.',
      'La prostate et les vésicules séminales produisent la majorité du liquide séminal ; la prostate grossit avec l’âge et peut gêner l’écoulement de l’urine.'
    ],
    fiche_complete: {
      essentiel: [
        '<b>Néphron</b> = unité fonctionnelle : filtration → réabsorption → sécrétion → urine.',
        'Rein endocrine : <b>EPO, rénine, calcitriol</b>.',
        'Diurèse <b>1 à 2 L/24 h</b> ; oligurie <b>&lt; 500 mL</b> ; anurie <b>&lt; 100 mL</b> ; polyurie <b>&gt; 3 L</b>.',
        'Vessie <b>300-500 mL</b> ; <b>globe vésical</b> palpable au-dessus du pubis.',
        'Urètre <b>court chez la femme</b> (infections) ; <b>long chez l’homme</b> (sondage).'
      ],
      sections: [
        { h: 'Le haut appareil urinaire', l: [
          'Reins dans les fosses lombaires, rétropéritonéaux, entre T12 et L3, coiffés par les glandes surrénales ; environ 12 cm.',
          'Cortex (périphérique) : corpuscules rénaux et tubules contournés ; filtration et échanges.',
          'Médullaire (profonde) : pyramides rénales, anses de Henlé et tubes collecteurs ; concentration de l’urine grâce au gradient osmotique et à l’ADH.',
          'Voies excrétrices supérieures : calices et bassinets (cavités pyélocalicielles) puis uretères.'
        ] },
        { h: 'Le néphron', tab: { h: ['Segment', 'Rôle'], r: [
          ['Corpuscule rénal (glomérule + capsule de Bowman)', 'Filtration du plasma'],
          ['Tubule contourné proximal', 'Réabsorption de la majeure partie de l’eau, du sodium, du glucose et des acides aminés'],
          ['Anse de Henlé', 'Création du gradient osmotique de la médullaire'],
          ['Tubule contourné distal', 'Ajustement des échanges d’ions'],
          ['Tube collecteur', 'Ajustement de la réabsorption d’eau sous l’action de l’ADH']
        ] } },
        { h: 'Fonctions du rein', l: ['Éliminer les déchets (urée, créatinine, acide urique) et les substances étrangères (médicaments, toxines).', 'Réguler le volume sanguin et la pression artérielle.', 'Équilibre hydro-électrolytique (Na⁺, K⁺, Ca²⁺, Cl⁻, phosphates) et acido-basique.', 'Fonctions endocrines : EPO, rénine, calcitriol.'] },
        { h: 'Hormones et rein', def: [
          ['ADH', 'Fabriquée par l’hypothalamus, stockée et libérée par la neurohypophyse ; augmente la réabsorption d’eau dans les tubes collecteurs, diminue le volume urinaire.'],
          ['Aldostérone', 'Produite par la corticosurrénale ; augmente la réabsorption du sodium et la sécrétion du potassium ; l’eau suit le sodium.'],
          ['SRAA', 'Si la perfusion rénale ou la PA baisse, les cellules juxtaglomérulaires libèrent la rénine : la cascade restaure la PA et le volume.'],
          ['EPO', 'Surtout produite par le rein ; stimule la fabrication des globules rouges par la moelle.'],
          ['Calcitriol', 'Forme active de la vitamine D, activée par le rein ; absorption intestinale du calcium, minéralisation osseuse.']
        ] },
        { h: 'Le bas appareil urinaire', l: [
          'Vessie : organe creux musculo-membraneux, derrière la symphyse pubienne ; capacité 300 à 500 mL (jusqu’à 600) ; premier besoin vers 150 à 250 mL.',
          'Trigone : triangle lisse entre les 2 orifices urétéraux et l’orifice urétral, peu extensible et très sensible.',
          'Les uretères traversent la paroi en oblique : valve anti-reflux.',
          'Paroi : muqueuse (urothélium imperméable), sous-muqueuse, musculeuse (détrusor, 3 couches de muscle lisse), adventice.',
          'Urètre féminin : environ 4 cm, s’ouvre à la vulve. Urètre masculin : environ 20 cm, prostatique, membraneux (le plus court, traverse le sphincter), spongieux (le plus long) ; il évacue aussi le sperme.'
        ] },
        { h: 'La miction', tab: { h: ['Phase', 'Commande', 'Effet'], r: [
          ['Remplissage', 'Sympathique (T10-L2) + nerf pudendal (S2-S4)', 'Détrusor relâché, col vésical et sphincter externe contractés'],
          ['Miction', 'Parasympathique (S2-S4, nerfs pelviens)', 'Détrusor contracté, col ouvert, sphincter externe et périnée relâchés']
        ] }, note: 'La distension de la vessie stimule des mécanorécepteurs ; le message va à la moelle sacrée et au centre pontique ; le cortex autorise ou diffère la miction. Continence acquise vers 2 à 4 ans.' },
        { h: 'L’urine et la surveillance infirmière', l: [
          'Volume : 1 à 2 L/24 h. Oligurie < 500 mL/24 h (ou < 0,5 mL/kg/h pendant au moins 6 h). Anurie < 100 mL/24 h. Polyurie > 3 L/24 h.',
          'Aspect jaune pâle à ambré ; pH autour de 6 (4,5 à 8) ; 95 % d’eau, urée, créatinine, acide urique, électrolytes.',
          'Pas de glucose, protéines, sang, leucocytes ni nitrites (ces deux derniers recherchés si suspicion d’infection).',
          'Oligurie ou anurie : signaux d’alerte à transmettre rapidement. Hématurie : à caractériser et signaler.',
          'Rétention aiguë d’urine : impossibilité d’uriner + douleur ; penser à l’hypertrophie de prostate ou à un médicament (morphine) ; attention au résidu post-mictionnel du sujet âgé.',
          'Sondage vésical : connaître le trajet de l’urètre masculin pour comprendre le geste et ses risques.'
        ] },
        { h: 'Appareil génital masculin', tab: { h: ['Organe', 'Rôle'], r: [
          ['Testicules', 'Spermatozoïdes et testostérone ; sous l’influence de la FSH et de la LH ; 4 à 7 cm, 20 à 25 mL'],
          ['Scrotum', 'Protège les testicules et les maintient un peu plus froids que le corps'],
          ['Épididyme (environ 6 m enroulé)', 'Recueille les spermatozoïdes, permet leur maturation et leur mobilité'],
          ['Canal déférent', 'Transporte les spermatozoïdes vers la prostate ; rejoint la vésicule séminale (canal éjaculateur) ; fait partie du cordon spermatique'],
          ['Prostate et vésicules séminales', 'Liquide séminal (la majorité du sperme)'],
          ['Pénis : 2 corps caverneux + 1 corps spongieux', 'Érection quand ils se remplissent de sang ; le corps spongieux entoure l’urètre']
        ] }, note: 'La prostate (taille d’une noix chez l’homme jeune) grossit avec l’âge et peut gêner l’écoulement de l’urine.' }
      ],
      chiffres: [['T12-L3', 'situation des reins'], ['20 à 25 %', 'part du débit cardiaque reçue par les reins'], ['300-500 mL', 'capacité de la vessie'], ['150-250 mL', 'premier besoin d’uriner'], ['4 cm / 20 cm', 'urètre féminin / masculin'], ['1 à 2 L/24 h', 'diurèse normale'], ['< 500 mL/24 h', 'oligurie'], ['< 100 mL/24 h', 'anurie'], ['> 3 L/24 h', 'polyurie']],
      pieges: [
        'L’ADH est fabriquée par l’hypothalamus mais libérée par la neurohypophyse.',
        'Le sympathique sert au remplissage, le parasympathique à la miction.',
        'Le diagnostic de rétention aiguë d’urine est clinique.',
        'Oligurie (< 500 mL) ≠ anurie (< 100 mL).',
        'L’urètre membraneux est le plus court ; l’urètre spongieux le plus long.'
      ],
      cas: [{ t: 'Homme âgé sous morphine, agité, qui n’arrive pas à uriner, avec une masse douloureuse au-dessus du pubis.', r: ['Évoquer une rétention aiguë d’urine (globe vésical) : diagnostic clinique.', 'Penser à l’hypertrophie de prostate et à la morphine.', 'Appliquer le protocole du service et transmettre.'] }],
      retenir: [
        'Néphron : filtration, réabsorption, sécrétion.',
        'Rein : déchets, eau et sels, acide-base, PA, EPO, rénine, vitamine D.',
        'Vessie 300-500 mL ; globe palpable ; RAU = diagnostic clinique.',
        'Diurèse, oligurie, anurie, polyurie : connaître les seuils.',
        'Testicules : spermatozoïdes + testostérone (FSH, LH) ; prostate : liquide séminal.'
      ],
      doutes: []
    },
    questions: [
      { t: 'qcm', q: 'Quelle est l’unité fonctionnelle du rein ?', c: ['Le bassinet', 'Le néphron', 'Le calice', 'L’uretère'], r: 1, e: '' },
      { t: 'qcm', q: 'Où sont situés les reins ?', c: ['Dans le péritoine, sous le foie seulement', 'Dans l’espace rétropéritonéal, entre T12 et L3', 'Dans le pelvis, derrière le pubis', 'Dans le thorax'], r: 1, e: 'Coiffés par les surrénales.' },
      { t: 'qcm', q: 'Quel segment du néphron réabsorbe la plus grande partie de l’eau, du sodium et du glucose filtrés ?', c: ['Le tubule contourné proximal', 'Le tubule contourné distal', 'Le glomérule', 'L’anse de Henlé'], r: 0, e: '' },
      { t: 'multi', q: 'Quelles sont les fonctions endocrines du rein ?', c: ['Sécrétion d’EPO', 'Libération de rénine', 'Activation de la vitamine D en calcitriol', 'Sécrétion d’insuline'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Où l’ADH est-elle fabriquée ?', c: ['Dans le rein', 'Dans l’hypothalamus (puis libérée par la neurohypophyse)', 'Dans la corticosurrénale', 'Dans le pancréas'], r: 1, e: 'Elle diminue le volume urinaire.' },
      { t: 'qcm', q: 'Quel est l’effet de l’aldostérone ?', c: ['Elle augmente la réabsorption du sodium et la sécrétion du potassium', 'Elle augmente la fabrication des globules rouges', 'Elle élimine le sodium', 'Elle fait baisser la pression artérielle'], r: 0, e: 'L’eau suit le sodium.' },
      { t: 'qcm', q: 'Quelle part du débit cardiaque les reins reçoivent-ils ?', c: ['5 %', '20 à 25 %', '50 %', '75 %'], r: 1, e: '' },
      { t: 'qcm', q: 'Quelle est la capacité physiologique de la vessie ?', c: ['50 à 100 mL', '300 à 500 mL', '1 à 2 L', '3 L'], r: 1, e: 'Jusqu’à 600 mL ; premier besoin vers 150 à 250 mL.' },
      { t: 'qcm', q: 'Comment s’appelle le muscle de la vessie ?', c: ['Le trigone', 'Le détrusor', 'Le sphincter externe', 'L’urothélium'], r: 1, e: 'Trois couches de fibres lisses entrecroisées.' },
      { t: 'qcm', q: 'Pourquoi les infections urinaires sont-elles plus fréquentes chez la femme ?', c: ['Son urètre est court (environ 4 cm)', 'Sa vessie est plus petite', 'Elle boit moins', 'Elle n’a pas de sphincter'], r: 0, e: '' },
      { t: 'qcm', q: 'Quelle partie de l’urètre masculin est la plus longue ?', c: ['L’urètre prostatique', 'L’urètre membraneux', 'L’urètre spongieux (antérieur)', 'Elles sont égales'], r: 2, e: 'L’urètre membraneux est le plus court.' },
      { t: 'qcm', q: 'Quel système provoque la contraction du détrusor pendant la miction ?', c: ['Le sympathique', 'Le parasympathique (S2-S4)', 'Le nerf phrénique', 'Le système endocrinien seul'], r: 1, e: 'Le sympathique, lui, relâche le détrusor pendant le remplissage.' },
      { t: 'qcm', q: 'Quel seuil définit l’oligurie ?', c: ['< 100 mL/24 h', '< 500 mL/24 h', '< 1 L/24 h', '> 3 L/24 h'], r: 1, e: 'Ou < 0,5 mL/kg/h pendant au moins 6 h.' },
      { t: 'qcm', q: 'Quel seuil définit l’anurie ?', c: ['< 100 mL/24 h', '< 500 mL/24 h', '< 800 mL/24 h', '0 mL uniquement'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel volume définit une polyurie ?', c: ['> 1 L/24 h', '> 2 L/24 h', '> 3 L/24 h', '> 10 L/24 h'], r: 2, e: '' },
      { t: 'multi', q: 'Quels éléments ne doivent pas être présents dans une urine normale ?', c: ['Glucose', 'Nitrites', 'Urée', 'Sang'], r: [0, 1, 3], e: 'L’urée est un constituant normal.' },
      { t: 'vf', q: 'Le diagnostic de rétention aiguë d’urine est clinique.', r: true, e: 'Impossibilité d’uriner + douleur + globe palpable.' },
      { t: 'multi', q: 'Quelles causes de rétention aiguë d’urine sont citées ?', c: ['Hypertrophie bénigne de la prostate', 'Morphine', 'Urètre court de la femme', 'Infection de la gorge'], r: [0, 1], e: '' },
      { t: 'qcm', q: 'Quelles hormones hypophysaires contrôlent les testicules ?', c: ['TSH et ACTH', 'FSH et LH', 'ADH et ocytocine', 'Insuline et glucagon'], r: 1, e: '' },
      { t: 'qcm', q: 'Qui produit la majorité du liquide séminal ?', c: ['Les testicules', 'La prostate et les vésicules séminales', 'L’épididyme', 'Les glandes de Cowper'], r: 1, e: 'Les glandes de Cowper et les déférents en fournissent très peu.' },
      { t: 'qcm', q: 'Quel est le rôle de l’épididyme ?', c: ['Fabriquer la testostérone', 'Recueillir les spermatozoïdes et permettre leur maturation et leur mobilité', 'Produire le liquide séminal', 'Évacuer l’urine'], r: 1, e: '' }
    ],
    ouvertes: [
      { q: 'Décris la surveillance infirmière de la diurèse et les seuils d’alerte.', attendu: 'On surveille le volume urinaire, la fréquence, l’aspect et l’évolution, en lien avec les apports, les pertes et les traitements. La diurèse normale est de 1 à 2 L/24 h. L’oligurie (< 500 mL/24 h ou < 0,5 mL/kg/h pendant 6 h) et l’anurie (< 100 mL/24 h) sont des signaux d’alerte à transmettre vite. La polyurie dépasse 3 L/24 h. Une hématurie est à caractériser et à signaler. Une rétention aiguë d’urine (impossibilité d’uriner, douleur, globe) se diagnostique cliniquement et fait penser à la prostate ou à la morphine.', cles: ['1 à 2 L', 'oligurie', '500 mL', 'anurie', '100 mL', 'polyurie', 'hématurie', 'globe vésical'] },
      { q: 'Explique la physiologie de la miction.', attendu: 'Pendant le remplissage, le sympathique (T10-L2) relâche le détrusor et contracte le col vésical, et le sphincter externe reste contracté grâce au nerf pudendal (S2-S4). Quand la vessie se distend, des mécanorécepteurs envoient un message vers la moelle sacrée et le centre pontique ; le cortex autorise ou diffère la miction. Pendant la miction, le parasympathique (S2-S4) contracte le détrusor, le col s’ouvre, le sphincter externe et le périnée se relâchent. La continence s’acquiert vers 2 à 4 ans.', cles: ['sympathique', 'remplissage', 'parasympathique', 'détrusor', 'sphincter', 'mécanorécepteurs', 'cortex'] }
    ]
  });
})();

(() => {
  const CH = 'UE B.1.e · ORL, ophtalmologie, vieillissement';

  /* ---------- 01 - ORL (1/3) ---------- */
  IFSI.ifsi({ id: 'e-b1e-audition', chapitre: CH, nom: 'Audition et surdités', icone: '👂', couleur: '#e76f51', lieu: 'ORL',
    sources: ['Anatomie de l’oreille et physiologie de l’audition (F. Billet)', 'Altération de la fonction auditive, audiologie, surdités (Dr D. Bonnard)'],
    fiche: [
      'L’oreille a 3 parties : externe (pavillon, conduit auditif externe), moyenne (tympan, marteau, enclume, étrier, trompe d’Eustache), interne (cochlée, vestibule, canaux semi-circulaires).',
      'Le son fait vibrer le tympan ; les osselets transmettent la vibration à la fenêtre ovale, qui agite les liquides de l’oreille interne.',
      'Dans la cochlée, la membrane basilaire se déforme, les cellules ciliées externes amplifient, les cellules ciliées internes créent le message nerveux vers le nerf auditif.',
      'Tonotopie : répartition des sons dans la cochlée selon leur fréquence (pas leur intensité).',
      'Surdité de transmission : obstacle dans l’oreille externe ou moyenne. Surdité de perception : atteinte de l’oreille interne ou du nerf auditif.',
      'Audiogramme normal : tous les seuils entre 0 et 20 dB, conduction osseuse (CO) et aérienne (CA) accolées.',
      'Transmission : CO normale, CA abaissée (Rinne ouvert). Perception : CO et CA abaissées et accolées (Rinne fermé), souvent sur les aigus.',
      'Tympanométrie : type A normal (pic centré sur 0) ; type B plat = épanchement derrière le tympan ; pic dévié vers les pressions négatives = dysfonction tubaire.',
      'Dépistage néonatal de la surdité proposé à tous les nouveau-nés, par appareils semi-automatiques (PEA ou OAP) ; 2e test si anormal ; si 2 tests anormaux, service ORL référent.',
      'Surdité brusque : surdité de perception soudaine et unilatérale, otoscopie normale ; urgence (corticoïdes) ; IRM pour écarter un neurinome.',
      'Maladie de Ménière : crises de vertiges de plusieurs heures, acouphènes et hypoacousie, par hyperpression des liquides de l’oreille interne.',
      'Otospongiose : blocage de l’étrier ; surdité de transmission à tympan normal ; favorisée par les grossesses ; chirurgie ou appareil auditif.',
      'Presbyacousie : cause la plus fréquente de perte auditive ; surdité de perception bilatérale et symétrique sur les aigus, vers 60-65 ans ; « entend mais ne comprend pas ».',
      'Presbyacousie : appareillage dès que la perte moyenne dépasse 30 dB, orthophonie, lecture labiale, prévention du bruit et des médicaments ototoxiques.'
    ],
    fiche_complete: {
      essentiel: [
        'Externe et moyenne = <b>transmission</b> ; interne et nerf = <b>perception</b>.',
        'Transmission : <b>CO normale, CA abaissée</b>. Perception : <b>CO et CA abaissées</b>, accolées.',
        'Tympanogramme <b>plat</b> = <b>épanchement</b> rétrotympanique.',
        '<b>Surdité brusque</b> = urgence (corticoïdes).',
        '<b>Presbyacousie</b> : bilatérale, symétrique, aigus ; appareil si perte &gt; 30 dB.'
      ],
      sections: [
        { h: 'Anatomie de l’oreille', tab: { h: ['Partie', 'Structures'], r: [
          ['Oreille externe', 'Pavillon (auricule), conduit auditif externe, jusqu’au tympan'],
          ['Oreille moyenne (dans l’os temporal)', 'Caisse du tympan, osselets (marteau, enclume, étrier), trompe d’Eustache vers le rhinopharynx, mastoïde'],
          ['Oreille interne', 'Cochlée (audition : conduit cochléaire, organe spiral de Corti, nerf cochléaire), vestibule (utricule, saccule) et canaux semi-circulaires (équilibre)']
        ] } },
        { h: 'Physiologie de l’audition', l: [
          'Son → tympan → osselets → fenêtre ovale → liquides de l’oreille interne → nerf auditif → cerveau.',
          'L’oreille externe assure une conduction aérienne ; l’oreille interne une conduction liquidienne.',
          'Deux fenêtres souples (ovale et ronde) sont nécessaires au bon fonctionnement de la cochlée.',
          'Message auditif : déformation de la membrane basilaire, amplification par les cellules ciliées externes (CCE), message nerveux par les cellules ciliées internes (CCI), transmission au nerf auditif (glutamate).',
          'Tonotopie : chaque fréquence stimule une zone précise de la cochlée.'
        ] },
        { h: 'Otoscopie', l: ['Bon examen de l’oreille moyenne ; elle ne montre pas toute la chaîne des osselets.', 'Un tympan normal présente un triangle lumineux ; il n’est ni mat ni opaque.'] },
        { h: 'Lire un audiogramme', tab: { h: ['Situation', 'Conduction osseuse (CO)', 'Conduction aérienne (CA)', 'Remarque'], r: [
          ['Audition normale', '0 à 20 dB', '0 à 20 dB', 'Courbes accolées ; écarts de 5 à 10 dB peu significatifs'],
          ['Surdité de transmission', 'Normale', 'Abaissée', 'Écart = Rinne audiométrique ouvert ; cause : conduit ou système tympano-ossiculaire'],
          ['Surdité de perception', 'Abaissée', 'Abaissée', 'Courbes accolées (Rinne fermé) ; souvent sur les aigus (presbyacousie, traumatisme sonore, ototoxicité)'],
          ['Surdité mixte', 'Abaissée', 'Plus abaissée', 'Courbes non accolées']
        ] }, note: 'Audiométrie vocale : on mesure le pourcentage de mots compris selon l’intensité (seuil d’intelligibilité).' },
        { h: 'Impédancemétrie', l: [
          'Tympanométrie : mesure de la compliance (souplesse) du système tympano-ossiculaire.',
          'Type A : pic de compliance vers la pression 0 (normal). Type B : courbe plate, le tympan ne bouge pas (épanchement). Type C : pic dévié vers les pressions négatives (dysfonction de la trompe).',
          'Réflexe stapédien : contraction réflexe du muscle de l’étrier en réponse à un son fort.',
          'La tympanométrie renseigne peu dans les surdités de perception.'
        ] },
        { h: 'Dépistage néonatal de la surdité', l: ['Proposé à tous les nouveau-nés (pas seulement à ceux à risque).', 'Appareils semi-automatiques : potentiels évoqués auditifs (PEA) ou otoémissions (OAP).', 'Test anormal : un 2e test est fait ; deux tests anormaux : orientation vers un service ORL référent.'] },
        { h: 'Principales surdités', tab: { h: ['Maladie', 'Mécanisme', 'Signes', 'Prise en charge'], r: [
          ['Surdité brusque', 'Cochlée : hypothèse virale ou vasculaire', 'Surdité de perception soudaine, unilatérale, otoscopie normale', 'Urgence : corticoïdes ; audiogramme, biologie, IRM (neurinome) ; hospitalisation si perte importante'],
          ['Maladie de Ménière', 'Hyperpression des liquides de l’oreille interne', 'Crises : vertiges (plusieurs heures), acouphènes, hypoacousie ; surdité de perception séquellaire', 'Médicale le plus souvent, chirurgie si sévère'],
          ['Otospongiose', 'Ostéodystrophie de la capsule du labyrinthe, étrier bloqué ; génétique, hormonale (grossesses)', 'Surdité de transmission à tympan normal, réflexe stapédien aboli', 'Chirurgie (platinotomie + prothèse) ou appareil auditif'],
          ['Presbyacousie', 'Vieillissement (cellules ciliées, membrane basilaire, nerf) + bruit, ototoxiques, génétique', 'Perception bilatérale symétrique sur les aigus ; distorsion (comprend mal) ; acouphènes possibles', 'Appareil si perte > 30 dB (audioprothésiste), orthophonie, lecture labiale, prévention']
        ] } }
      ],
      chiffres: [['0-20 dB', 'audition normale'], ['> 30 dB', 'perte moyenne justifiant un appareillage dans la presbyacousie'], ['60-65 ans', 'âge de la presbyacousie dans le cours']],
      pieges: [
        'La tonotopie concerne la fréquence, pas l’intensité.',
        'Dans une surdité de transmission, la CO reste normale.',
        'Les surdités de perception ne sont pas surtout d’origine centrale : elles touchent l’oreille interne ou le nerf.',
        'Un tympanogramme plat évoque un épanchement, pas une rupture de la chaîne des osselets.',
        'La presbyacousie est symétrique ; une surdité très asymétrique doit faire chercher autre chose.'
      ],
      retenir: [
        'Transmission (externe, moyenne) ≠ perception (interne, nerf).',
        'Audiogramme : CO normale + CA basse = transmission ; les deux basses = perception.',
        'Tympanogramme plat = liquide derrière le tympan.',
        'Surdité brusque = urgence ; Ménière = vertiges + acouphènes + surdité ; otospongiose = étrier bloqué.',
        'Presbyacousie : 1re cause de perte auditive ; appareil, orthophonie, prévention.'
      ],
      doutes: [
        'Le cours exprime certains seuils de perte en « % » (« perte > 30 % » pour l’otite séromuqueuse et la surdité brusque) alors que la presbyacousie est en dB ; aucune question posée sur ces seuils en %.',
        'Plusieurs diapositives (physiologie, Weber, dépistage néonatal) sont des schémas sans texte : seul le contenu écrit et les corrections des QCM du cours ont été utilisés.'
      ]
    },
    questions: [
      { t: 'multi', q: 'Quels éléments appartiennent à l’oreille moyenne ?', c: ['Les osselets', 'La trompe d’Eustache', 'La cochlée', 'La caisse du tympan'], r: [0, 1, 3], e: 'La cochlée appartient à l’oreille interne.' },
      { t: 'qcm', q: 'Dans quel ordre l’onde sonore circule-t-elle ?', c: ['Tympan → osselets → cochlée → nerf auditif', 'Cochlée → tympan → osselets → nerf', 'Nerf auditif → osselets → tympan', 'Osselets → cochlée → tympan'], r: 0, e: '' },
      { t: 'qcm', q: 'Quelles cellules amplifient la déformation de la membrane basilaire ?', c: ['Les cellules ciliées internes', 'Les cellules ciliées externes', 'Les cellules ganglionnaires', 'Les cônes'], r: 1, e: 'Les cellules ciliées internes créent le message nerveux.' },
      { t: 'vf', q: 'La tonotopie correspond à la répartition des sons dans la cochlée selon leur intensité.', r: false, e: 'Selon leur fréquence.' },
      { t: 'vf', q: 'La présence de deux fenêtres souples (ovale et ronde) est nécessaire au bon fonctionnement de la cochlée.', r: true, e: '' },
      { t: 'qcm', q: 'Une surdité de transmission est due à une atteinte…', c: ['de l’oreille externe ou moyenne', 'de l’oreille interne', 'du nerf auditif', 'du cortex auditif'], r: 0, e: '' },
      { t: 'qcm', q: 'Sur un audiogramme, que montre une surdité de transmission ?', c: ['CO et CA abaissées et accolées', 'CO normale et CA abaissée', 'CO abaissée et CA normale', 'Tout entre 0 et 20 dB'], r: 1, e: 'L’écart entre les deux courbes = Rinne ouvert.' },
      { t: 'qcm', q: 'Sur un audiogramme, que montre une surdité de perception ?', c: ['CO normale, CA abaissée', 'CO et CA abaissées et accolées', 'Une seule courbe normale', 'Des seuils négatifs'], r: 1, e: 'Rinne fermé, souvent sur les aigus.' },
      { t: 'qcm', q: 'Quelles sont les valeurs d’un audiogramme normal ?', c: ['Tous les points entre 0 et 20 dB', 'Tous les points entre 40 et 60 dB', 'Au-dessus de 80 dB', 'Entre 100 et 120 dB'], r: 0, e: '' },
      { t: 'qcm', q: 'Que signifie un tympanogramme plat (type B) ?', c: ['Une oreille normale', 'Un épanchement rétrotympanique', 'Une rupture de la chaîne des osselets', 'Une presbyacousie'], r: 1, e: 'Le tympan ne bouge pas.' },
      { t: 'qcm', q: 'Un pic de compliance dévié vers les pressions négatives évoque…', c: ['une dysfonction de la trompe d’Eustache', 'une surdité brusque', 'une otospongiose', 'une audition normale'], r: 0, e: '' },
      { t: 'multi', q: 'Que dit le cours sur le dépistage néonatal de la surdité ?', c: ['Il repose sur des appareils semi-automatiques (PEA ou OAP)', 'Un 2e test est fait si le 1er est anormal', 'Il est réservé aux nouveau-nés à risque', 'Deux tests anormaux conduisent vers un service ORL référent'], r: [0, 1, 3], e: 'Il est proposé à tous.' },
      { t: 'qcm', q: 'Quelle est la caractéristique de la surdité brusque ?', c: ['Surdité de transmission bilatérale progressive', 'Surdité de perception soudaine, unilatérale, à otoscopie normale', 'Tympan bombé et fièvre', 'Surdité congénitale'], r: 1, e: 'C’est une urgence.' },
      { t: 'qcm', q: 'Quel est le traitement d’urgence de la surdité brusque ?', c: ['Les antibiotiques', 'La corticothérapie', 'L’aérateur transtympanique', 'L’appareil auditif immédiat'], r: 1, e: 'Le traitement rapide augmente les chances de récupération.' },
      { t: 'qcm', q: 'Pourquoi prescrit-on secondairement une IRM dans une surdité brusque ?', c: ['Pour écarter une tumeur du nerf auditif (neurinome)', 'Pour voir le tympan', 'Pour mesurer l’audition', 'Pour traiter'], r: 0, e: '' },
      { t: 'multi', q: 'Quels signes associe la maladie de Ménière ?', c: ['Vertiges de plusieurs heures', 'Acouphènes', 'Hypoacousie', 'Fièvre élevée'], r: [0, 1, 2], e: 'Par hyperpression des liquides de l’oreille interne.' },
      { t: 'qcm', q: 'Quelle surdité donne l’otospongiose ?', c: ['Une surdité de transmission à tympan normal', 'Une surdité de perception brutale', 'Une surdité centrale', 'Une surdité mixte à tympan perforé'], r: 0, e: 'L’étrier est bloqué ; le réflexe stapédien est aboli.' },
      { t: 'qcm', q: 'Quel facteur favorise l’otospongiose ?', c: ['Les grossesses', 'Le coton-tige', 'La baignade', 'Le diabète'], r: 0, e: 'Origine génétique et hormonale.' },
      { t: 'multi', q: 'Quelles affirmations sur la presbyacousie sont justes ?', c: ['C’est la cause la plus fréquente de perte auditive', 'Elle touche surtout les aigus', 'Elle est souvent très asymétrique', 'La prise en charge repose d’abord sur l’appareillage'], r: [0, 1, 3], e: 'Elle est bilatérale et symétrique.' },
      { t: 'qcm', q: 'À partir de quelle perte auditive moyenne propose-t-on un appareillage dans la presbyacousie ?', c: ['> 5 dB', '> 30 dB', '> 80 dB', '> 60 dB'], r: 1, e: 'Réglé par un audioprothésiste.' },
      { t: 'qcm', q: 'Que signifie « entend mais ne comprend pas » dans la presbyacousie ?', c: ['Une distorsion des sons liée à l’atteinte des cellules ciliées externes', 'Une surdité de transmission', 'Un trouble psychiatrique', 'Un bouchon de cérumen'], r: 0, e: '' }
    ],
    ouvertes: [
      { q: 'Distingue surdité de transmission et surdité de perception : siège, audiogramme et exemples.', attendu: 'La surdité de transmission est due à un obstacle dans l’oreille externe ou moyenne (conduit, tympan, osselets) : la conduction osseuse est normale et la conduction aérienne abaissée (Rinne ouvert) ; exemples : otite séromuqueuse, otospongiose. La surdité de perception touche l’oreille interne ou le nerf auditif : CO et CA sont abaissées et accolées (Rinne fermé), souvent sur les aigus ; exemples : presbyacousie, traumatisme sonore, ototoxicité, surdité brusque.', cles: ['oreille externe ou moyenne', 'oreille interne', 'nerf auditif', 'conduction osseuse', 'conduction aérienne', 'presbyacousie', 'otospongiose'] },
      { q: 'Décris la presbyacousie et sa prise en charge.', attendu: 'C’est la surdité liée à l’âge (vers 60-65 ans), la cause la plus fréquente de perte auditive. Elle est due au vieillissement des cellules ciliées, de la membrane basilaire et du nerf, aggravé par le bruit et les médicaments ototoxiques. C’est une surdité de perception bilatérale et symétrique sur les aigus, avec distorsion : la personne entend mais comprend mal ; des acouphènes sont possibles. Prise en charge : appareil auditif dès que la perte moyenne dépasse 30 dB (réglé par un audioprothésiste), rééducation orthophonique, lecture labiale, prévention du bruit et des ototoxiques.', cles: ['âge', 'perception', 'bilatérale', 'symétrique', 'aigus', 'distorsion', 'appareillage', '30 dB', 'orthophonie'] }
    ]
  });

  /* ---------- 01 - ORL (2/3) ---------- */
  IFSI.ifsi({ id: 'e-b1e-otites', chapitre: CH, nom: 'Otites et paracentèse', icone: '🦻', couleur: '#e76f51', lieu: 'ORL',
    sources: ['Otites et paracentèse (F. Bonnafous)', 'Altération de la fonction auditive : otites aiguës et chroniques (Dr D. Bonnard)'],
    fiche: [
      'Otite externe : infection du conduit auditif externe ; surtout l’été (baignade, coton-tige) ; staphylocoque, Pseudomonas, champignons.',
      'Otite externe : otalgie intense majorée quand on bouge le pavillon, otorrhée purulente, conduit gonflé ; tympan normal et pas de fièvre.',
      'Traitement de l’otite externe : antibiotiques locaux et éviction de l’humidité et des traumatismes du conduit.',
      'Otite moyenne aiguë (OMA) : infection bactérienne de l’oreille moyenne (pus dans la caisse), surtout chez l’enfant de moins de 5 ans, après une rhinopharyngite.',
      'Facteurs favorisants de l’OMA : rhinopharyngites, crèche, dysfonction de la trompe d’Eustache, végétations, tabagisme passif.',
      'Germes de l’OMA : pneumocoque, Haemophilus influenzae, Moraxella catarrhalis.',
      'Signes de l’OMA : otalgie, fièvre > 38,5 °C, oreille bouchée, irritabilité ; otorrhée si le tympan est perforé.',
      'Le diagnostic de l’OMA se fait à l’otoscopie : tympan rouge et inflammatoire (congestive) ou bombé sans reliefs (purulente).',
      'OMA perforée : gouttes antibiotiques locales et contrôle de la fermeture du tympan à 6 semaines.',
      'Complications de l’OMA : mastoïdite, paralysie faciale, labyrinthite, méningite, thrombose veineuse, empyème, abcès cérébral.',
      'Paracentèse : petite incision du tympan (quadrant antéro-inférieur) qui évacue le pus et permet un prélèvement bactériologique.',
      'Indications de la paracentèse : enfant de moins de 3 mois, échec de 2 lignes d’antibiotiques, immunodépression, voire OMA très douloureuse.',
      'Otite séromuqueuse : liquide derrière le tympan depuis plus de 3 mois sans signes aigus ; hypoacousie (retard de langage), sans douleur ni fièvre ; aérateurs transtympaniques si elle persiste.',
      'Cholestéatome : forme la plus grave d’otite chronique ; tumeur de peau bénigne mais destructrice ; traitement chirurgical, récidives fréquentes.'
    ],
    fiche_complete: {
      essentiel: [
        'Otite <b>externe</b> : douleur à la mobilisation du pavillon, <b>pas de fièvre</b>, tympan normal → antibiotiques <b>locaux</b>.',
        '<b>OMA</b> : enfant &lt; 5 ans, rhinopharyngite, otalgie + <b>fièvre</b> ; diagnostic = <b>otoscopie</b>.',
        '<b>Paracentèse</b> : incision du tympan, quadrant <b>antéro-inférieur</b>.',
        '<b>OSM</b> : liquide &gt; 3 mois, <b>hypoacousie</b> sans douleur ni fièvre → aérateurs transtympaniques.',
        '<b>Cholestéatome</b> : grave, destructeur, <b>chirurgie</b>.'
      ],
      sections: [
        { h: 'Les types d’otites', tab: { h: ['Otite', 'Définition'], r: [
          ['Externe', 'Atteinte du conduit auditif externe'],
          ['Moyenne aiguë (OMA)', 'Infection aiguë de l’oreille moyenne'],
          ['Séromuqueuse (OSM)', 'Atteinte de l’oreille moyenne sans symptômes aigus (épanchement)'],
          ['Chronique', 'Inflammation de l’oreille moyenne de plus de 3 mois (non cholestéatomateuse ou cholestéatomateuse)']
        ] } },
        { h: 'Otite externe', l: [
          'Fréquente l’été (baignade, coton-tige) ; facteurs locaux (plaie, eczéma), extérieurs (eau) et généraux (diabète, immunodépression).',
          'Germes : Staphylococcus aureus, Pseudomonas aeruginosa, mycoses (Aspergillus, Candida).',
          'Signes : otalgie intense majorée à la mobilisation du pavillon, otorrhée purulente, hypoacousie, conduit inflammatoire souvent rétréci.',
          'Signes négatifs : tympan normal (quand on le voit), pas de fièvre ni de signes généraux.',
          'Traitement : antibiotiques locaux ; éviter l’humidité et les traumatismes du conduit.'
        ] },
        { h: 'OMA : mécanisme', l: ['Rhinopharyngite virale, grosses végétations → œdème et mauvais fonctionnement de la trompe d’Eustache → sécrétions bloquées dans l’oreille moyenne (OMA congestive) → multiplication des bactéries (OMA purulente).', 'Facteurs : enfants +++, rhinopharyngites, crèche et collectivité, végétations, tabagisme passif, certaines anomalies craniofaciales.', 'Germes : Streptococcus pneumoniae, Haemophilus influenzae, Moraxella catarrhalis.'] },
        { h: 'OMA : signes et diagnostic', l: [
          'Contexte viral ; otalgie ; fièvre (> 38,5 °C chez l’enfant, enfant geignard, qui mange peu) ; oreille bouchée ; irritabilité ; otorrhée si perforation.',
          'Diagnostic = otoscopie : tympan inflammatoire, épanchement derrière le tympan.',
          'Reliefs conservés : OMA congestive. Tympan très bombé, reliefs effacés : OMA purulente.',
          'OMA perforée : gouttes antibiotiques locales, contrôle de la fermeture à 6 semaines.'
        ] },
        { h: 'OMA : complications', tab: { h: ['Extracrâniennes', 'Intracrâniennes'], r: [
          ['Mastoïdite', 'Méningite'],
          ['Paralysie faciale périphérique', 'Empyème, abcès cérébral'],
          ['Labyrinthite', 'Thrombose veineuse intracrânienne']
        ] } },
        { h: 'La paracentèse', def: [
          ['Définition', 'Petite incision du tympan.'],
          ['But', 'Faire baisser la pression du pus dans l’oreille moyenne et faire un prélèvement bactériologique.'],
          ['Site', 'Quadrant antéro-inférieur du tympan, loin des structures à risque situées derrière.'],
          ['Indications', 'Enfant < 3 mois (germes particuliers, risque de complications), otite résistante à 2 lignes d’antibiotiques, immunodépression, ± OMA hyperalgique.']
        ] },
        { h: 'Otite séromuqueuse (OSM)', l: [
          'Épanchement derrière le tympan, sans symptômes aigus, depuis plus de 3 mois ; souvent bilatérale ; possible après une OMA.',
          'Cause : mauvais fonctionnement de la trompe d’Eustache (reniflement, rhinopharyngites à répétition) ; elle favorise les OMA.',
          'Signes : hypoacousie bilatérale (retard de langage, troubles du comportement) ; pas de douleur ni de fièvre. Audiogramme pour quantifier.',
          'Traitement : éducation au mouchage, lavages de nez, prise en charge du tabagisme passif, des allergies, du reflux.',
          'Aérateurs transtympaniques (« diabolos ») si persistance avec retentissement auditif, OMA répétées ou poche de rétraction ; souvent avec ablation des végétations.'
        ] },
        { h: 'Otites chroniques', tab: { h: ['', 'Non cholestéatomateuse', 'Cholestéatomateuse'], r: [
          ['Origine', 'Souvent une OSM non guérie dans l’enfance', 'Souvent une otite chronique négligée ou résistante'],
          ['Signes', 'Hypoacousie, otalgies, otorrhée, acouphènes, poussées infectieuses ; tympan perforé ou rétracté', 'Masse blanche croûteuse à l’otoscopie ; risque de paralysie faciale, méningite'],
          ['Gravité', 'Risque d’évolution vers un cholestéatome', 'Tumeur de peau « bénigne » mais destructrice qui envahit l’oreille moyenne et les tissus voisins'],
          ['Prise en charge', 'Surveillance, traitement des surinfections, chirurgie (tympanoplastie), appareil auditif', 'TDM, chirurgie d’exérèse puis surveillance (récidive +++)']
        ] } }
      ],
      chiffres: [['< 5 ans', 'âge principal de l’OMA'], ['> 38,5 °C', 'fièvre de l’OMA'], ['6 semaines', 'contrôle de la fermeture d’un tympan perforé'], ['< 3 mois', 'âge imposant une paracentèse'], ['> 3 mois', 'durée définissant l’OSM et l’otite chronique']],
      pieges: [
        'Fièvre = OMA ; pas de fièvre = otite externe.',
        'Douleur à la traction du pavillon = otite externe.',
        'L’OSM ne fait ni mal ni fièvre : elle se révèle par une baisse d’audition (retard de langage).',
        'La paracentèse se fait dans le quadrant antéro-inférieur.',
        'Le cholestéatome est « bénin » mais destructeur.'
      ],
      cas: [{ t: 'Enfant de 2 ans en crèche, rhume depuis 3 jours, fièvre à 39 °C, pleure et se touche l’oreille.', r: ['Évoquer une OMA ; le diagnostic se fait à l’otoscopie.', 'Surveiller la fièvre, la douleur, l’otorrhée.', 'Alerter devant des signes de complication (gonflement derrière l’oreille, paralysie faciale, raideur de nuque).'] }],
      retenir: [
        'Otite externe : conduit, douleur au pavillon, pas de fièvre, traitement local.',
        'OMA : enfant, rhinopharyngite, fièvre ; diagnostic otoscopique ; complications graves possibles.',
        'Paracentèse : < 3 mois, échec de 2 antibiotiques, immunodépression.',
        'OSM : hypoacousie de l’enfant, aérateurs si persistance.',
        'Cholestéatome : chirurgie et surveillance.'
      ],
      doutes: [
        'Diapositive « OMA : microbiologie » : l’ordre des germes et des taux de résistance à l’amoxicilline (sensible / 20 % / 90 %) ne permet pas d’associer sûrement chaque taux à un germe ; aucune question posée sur ces taux.',
        'Les tableaux de prise en charge de l’OMA (enfant et adulte) sont des images sans texte : non repris.'
      ]
    },
    questions: [
      { t: 'qcm', q: 'Quelle otite touche le conduit auditif externe ?', c: ['L’OMA', 'L’otite externe', 'L’otite séromuqueuse', 'Le cholestéatome'], r: 1, e: '' },
      { t: 'qcm', q: 'Quel signe est typique de l’otite externe ?', c: ['Une otalgie majorée par la mobilisation du pavillon', 'Une fièvre à 40 °C', 'Un tympan bombé', 'Une surdité brutale sans douleur'], r: 0, e: 'Le tympan est normal et il n’y a pas de fièvre.' },
      { t: 'multi', q: 'Quels facteurs favorisent l’otite externe ?', c: ['La baignade', 'Le coton-tige', 'Le diabète', 'La crèche'], r: [0, 1, 2], e: 'La crèche favorise l’OMA.' },
      { t: 'qcm', q: 'Quel est le traitement de l’otite externe ?', c: ['Des antibiotiques locaux et l’éviction des facteurs favorisants', 'Une paracentèse', 'Des aérateurs transtympaniques', 'Une chirurgie'], r: 0, e: '' },
      { t: 'qcm', q: 'Quelle population est surtout touchée par l’OMA ?', c: ['Les enfants de moins de 5 ans', 'Les adolescents', 'Les personnes âgées', 'Les nageurs adultes'], r: 0, e: '' },
      { t: 'multi', q: 'Quels facteurs favorisent l’OMA ?', c: ['Rhinopharyngites', 'Crèche, collectivité', 'Tabagisme passif', 'Exposition au soleil'], r: [0, 1, 2], e: 'Aussi : végétations, dysfonction de la trompe.' },
      { t: 'multi', q: 'Quels germes sont responsables de l’OMA ?', c: ['Streptococcus pneumoniae', 'Haemophilus influenzae', 'Moraxella catarrhalis', 'Candida'], r: [0, 1, 2], e: 'Candida est cité dans l’otite externe (mycose).' },
      { t: 'qcm', q: 'Comment pose-t-on le diagnostic d’OMA ?', c: ['Par une prise de sang', 'Par l’otoscopie', 'Par un scanner systématique', 'Par un audiogramme'], r: 1, e: '' },
      { t: 'qcm', q: 'À l’otoscopie, un tympan très bombé dont les reliefs ont disparu évoque…', c: ['une OMA congestive', 'une OMA purulente', 'un tympan normal', 'une otite externe'], r: 1, e: 'Reliefs conservés = OMA congestive.' },
      { t: 'qcm', q: 'Une OMA est perforée. Que prévoit-on ?', c: ['Des gouttes antibiotiques locales et un contrôle de la fermeture du tympan à 6 semaines', 'Une chirurgie en urgence', 'Un aérateur transtympanique d’emblée', 'Une paracentèse systématique'], r: 0, e: '' },
      { t: 'multi', q: 'Quelles sont des complications de l’OMA ?', c: ['Mastoïdite', 'Paralysie faciale', 'Méningite', 'Presbyacousie'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Qu’est-ce qu’une paracentèse ?', c: ['Une ponction lombaire', 'Une petite incision du tympan', 'La pose d’un appareil auditif', 'Un lavage du conduit'], r: 1, e: 'Elle évacue le pus et permet un prélèvement.' },
      { t: 'qcm', q: 'Dans quel quadrant du tympan fait-on la paracentèse ?', c: ['Postéro-supérieur', 'Antéro-inférieur', 'Postéro-inférieur', 'Au centre exact'], r: 1, e: 'Loin des structures à risque.' },
      { t: 'multi', q: 'Quelles sont les indications de la paracentèse ?', c: ['Enfant de moins de 3 mois', 'Otite résistante à 2 lignes d’antibiotiques', 'Immunodépression', 'Otite externe simple'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Quel est le signe principal de l’otite séromuqueuse ?', c: ['Une fièvre élevée', 'Une hypoacousie, souvent bilatérale', 'Une douleur intense', 'Une otorrhée purulente'], r: 1, e: 'Elle peut donner un retard de langage.' },
      { t: 'vf', q: 'L’otite séromuqueuse ne donne ni douleur ni fièvre.', r: true, e: '' },
      { t: 'qcm', q: 'Quel traitement chirurgical propose-t-on dans une OSM persistante avec retentissement auditif ?', c: ['Des aérateurs transtympaniques, souvent avec ablation des végétations', 'Une thyroïdectomie', 'Une paracentèse unique', 'Une greffe de cochlée'], r: 0, e: '' },
      { t: 'qcm', q: 'Qu’est-ce que le cholestéatome ?', c: ['Une tumeur de peau bénigne mais agressive qui détruit l’oreille', 'Un bouchon de cérumen', 'Une infection virale', 'Un cancer du nerf auditif'], r: 0, e: 'Forme la plus grave d’otite chronique.' },
      { t: 'qcm', q: 'Quel est le traitement du cholestéatome ?', c: ['Les antibiotiques seuls', 'La chirurgie d’exérèse puis une surveillance', 'Le mouchage', 'Une paracentèse'], r: 1, e: 'Fort risque de récidive.' },
      { t: 'qcm', q: 'Une otite chronique est une inflammation de l’oreille moyenne qui dure depuis plus de…', c: ['48 heures', '15 jours', '3 mois', '5 ans'], r: 2, e: '' }
    ],
    ouvertes: [
      { q: 'Compare l’otite externe et l’otite moyenne aiguë (terrain, signes, traitement).', attendu: 'L’otite externe est une infection du conduit auditif externe, surtout l’été (baignade, coton-tige), due au staphylocoque, au Pseudomonas ou à des champignons : otalgie intense majorée à la mobilisation du pavillon, otorrhée, conduit inflammatoire ; tympan normal, pas de fièvre ; traitement par antibiotiques locaux et éviction de l’humidité. L’OMA est une infection bactérienne de l’oreille moyenne, surtout chez l’enfant de moins de 5 ans, après une rhinopharyngite : otalgie, fièvre, oreille bouchée, irritabilité, otorrhée si perforation ; diagnostic à l’otoscopie (tympan inflammatoire ou bombé) ; risque de complications (mastoïdite, méningite).', cles: ['conduit auditif', 'pavillon', 'pas de fièvre', 'antibiotiques locaux', 'enfant', 'rhinopharyngite', 'fièvre', 'otoscopie'] },
      { q: 'Qu’est-ce qu’une paracentèse et quelles en sont les indications ?', attendu: 'C’est une petite incision du tympan, faite dans le quadrant antéro-inférieur pour rester loin des structures à risque. Elle lève la pression du pus dans l’oreille moyenne et permet un prélèvement bactériologique. Indications : enfant de moins de 3 mois (germes particuliers, risque de complications), otite résistante à deux lignes d’antibiotiques, immunodépression, et parfois OMA très douloureuse.', cles: ['incision du tympan', 'antéro-inférieur', 'pression', 'prélèvement', '3 mois', 'deux lignes d’antibiotiques', 'immunodépression'] }
    ]
  });

  /* ---------- 01 - ORL (3/3) ---------- */
  IFSI.ifsi({ id: 'e-b1e-acouphenes', chapitre: CH, nom: 'Acouphènes, odorat et goût', icone: '🔔', couleur: '#e76f51', lieu: 'ORL',
    sources: ['Acouphènes (F. Bonnafous)', 'L’olfaction (D. Guehl)', 'La gustation (D. Guehl)'],
    fiche: [
      'Acouphène : perception consciente d’un son sans source sonore extérieure identifiable.',
      'Acouphène subjectif : perçu seulement par le patient ; activité anormale du système auditif ; très souvent associé à une baisse d’audition.',
      'Acouphène objectif : perçu par un tiers ou enregistrable ; bruit produit par l’organisme (artère, veine, LCS…) ; pulsatile (au rythme du pouls) ou rythmique.',
      'Acouphènes : autant d’hommes que de femmes ; sifflement dans plus de 3 cas sur 4 ; causes principales : presbyacousie et traumatisme sonore.',
      'Interrogatoire : antécédents, caractéristiques de l’acouphène, retentissement (questionnaire THI, EVA), impact sur le sommeil, le travail, le moral.',
      'Examen : otoscopie, examen neurologique ; si pulsatile : auscultation des vaisseaux du cou ; audiométrie tonale et vocale ; imagerie seulement selon le contexte.',
      'Prise en charge : traiter la cause, expliquer, éviter les messages négatifs, ne pas surmédicaliser ; corticoïdes si baisse d’audition brutale ; appareiller la perte auditive.',
      'Conseils : éviter le bruit intense et les médicaments ototoxiques, éviter le silence total (enrichissement sonore), sommeil régulier, relaxation, pas de surprotection prolongée (casque, bouchons).',
      'Médicaments ototoxiques : sels de platine (cisplatine), aminosides, quinine ; consulter un ORL si des acouphènes apparaissent.',
      'Olfaction : les cellules olfactives ciliées du nez captent les odeurs ; le message traverse la plaque cribriforme vers le bulbe olfactif puis le cortex.',
      'Le gyrus cingulaire fait le lien entre les odeurs et les émotions (relais limbiques).',
      'Gustation : les bourgeons gustatifs transforment un signal chimique en signal électrique transmis par les fibres gustatives.',
      'Odorat et goût sont complémentaires : avec un rhume, le nez bouché fait perdre le goût des aliments.',
      'Leur interprétation fine se fait dans des zones communes : système limbique, cortex temporal et pariétal associatifs.'
    ],
    fiche_complete: {
      essentiel: [
        'Acouphène = son perçu <b>sans source extérieure</b>.',
        '<b>Subjectif</b> (patient seul, lié à une baisse d’audition) ≠ <b>objectif</b> (audible par un tiers, bruit vasculaire…).',
        'Causes principales : <b>presbyacousie</b> et <b>traumatisme sonore</b>.',
        'Ototoxiques : <b>cisplatine, aminosides, quinine</b>.',
        'Odorat et goût sont liés : nez bouché = goût altéré.'
      ],
      sections: [
        { h: 'Définitions et types', tab: { h: ['', 'Acouphène subjectif', 'Acouphène objectif'], r: [
          ['Qui l’entend ?', 'Le patient seul', 'Aussi un tiers, ou enregistrable'],
          ['Origine', 'Activité nerveuse anormale du système auditif interprétée comme un son', 'Bruit produit par une structure (artère, veine, LCS…) entendu par une oreille normale'],
          ['Particularités', 'Très souvent associé à une baisse d’audition', 'Pulsatile (synchrone du pouls) ou rythmique ; cause visible à l’otoscopie, l’auscultation, l’imagerie']
        ] }, l: ['Types de sons : sifflement, bourdonnement, cliquetis, brouhaha, mélodie…', 'Épidémiologie : 50 % hommes / 50 % femmes ; sifflement dans plus des 3/4 des cas ; causes majoritaires : presbyacousie, traumatisme sonore.'] },
        { h: 'Démarche diagnostique', l: [
          'Interrogatoire : antécédents otologiques, début, rythme, timbre, audition ; retentissement (THI, EVA), psychologique, professionnel, sommeil.',
          'Alliance thérapeutique : prendre la plainte au sérieux.',
          'Examen : otoscopie, examen oto-neurologique, statique cervicale et mâchoire ; si pulsatile ou rythmique : auscultation des vaisseaux du cou, tests de compression.',
          'Audiométrie tonale et vocale ; autres examens selon le contexte.',
          'Imagerie non systématique : IRM des conduits auditifs internes, TDM des rochers, IRM cérébrale.'
        ] },
        { h: 'Prise en charge', l: [
          'Traiter la cause si on la trouve ; expliquer ; éviter les messages négatifs ; adapter au handicap réel ; ne pas surmédicaliser.',
          'Si baisse d’audition : corticoïdes si elle est aiguë ou brutale ; corriger la perte (appareil) ; rares implants cochléaires.',
          'Enrichissement sonore (bruit blanc, bruits ambiants) pour réduire le contraste entre acouphène et silence.',
          'Conseils : éviter les expositions sonores intenses et les ototoxiques, éviter le silence total, sommeil régulier, relaxation, pas de casque ou bouchons en permanence.'
        ], note: 'Faire attention au bruit ne veut pas dire s’isoler.' },
        { h: 'Prévention', tab: { h: ['Risque', 'Exemples', 'Conduite'], r: [
          ['Ototoxicité', 'Sels de platine (cisplatine), aminosides, quinine', 'Consultation ORL si acouphènes'],
          ['Exposition sonore', 'Seuils professionnels, activités personnelles', 'Consultation ORL si acouphènes']
        ] } },
        { h: 'L’olfaction', l: [
          'Rôle : se protéger des agressions et participer au plaisir et à l’apprentissage (système de récompense).',
          'Trajet : cellules olfactives ciliées dans le mucus de la fosse nasale → à travers la plaque cribriforme → bulbe olfactif → nerf olfactif → cortex frontal et temporal antérieur.',
          'Les aires associatives reconnaissent les odeurs ; les relais limbiques et le gyrus cingulaire relient l’odeur à l’émotion.'
        ] },
        { h: 'La gustation', l: [
          'Les bourgeons gustatifs transforment un signal chimique en signal électrique (exemples du cours : sel NaCl, quinine amère, acide HCl, saccharose sucré).',
          'Les fibres gustatives afférentes transportent l’information vers le système nerveux.',
          'Goût et odorat sont traités par des régions différentes au départ, puis par des zones associatives communes (système limbique, cortex temporal et pariétal) : c’est leur association qui fait reconnaître un aliment.'
        ] }
      ],
      pieges: [
        'Un acouphène objectif peut être entendu par le soignant ; un subjectif, non.',
        'Il ne faut pas conseiller le silence total ni les bouchons en permanence.',
        'Un acouphène pulsatile fait chercher une cause vasculaire.',
        'Perte de goût avec un rhume : c’est surtout l’odorat qui manque.'
      ],
      retenir: [
        'Acouphène : son sans source extérieure ; subjectif ou objectif.',
        'Interrogatoire + otoscopie + audiométrie ; imagerie selon le contexte.',
        'Pas de surmédicalisation ; enrichissement sonore, appareil si surdité.',
        'Prévenir : bruit, cisplatine, aminosides, quinine.',
        'Odorat (bulbe olfactif, limbique) et goût (bourgeons) se complètent.'
      ],
      doutes: ['Les cours d’olfaction et de gustation sont surtout faits de schémas : les goûts fondamentaux et le trajet gustatif détaillé ne sont pas écrits dans le texte ; seules les notions écrites ont été reprises.']
    },
    questions: [
      { t: 'qcm', q: 'Qu’est-ce qu’un acouphène ?', c: ['Une perte totale de l’audition', 'La perception consciente d’un son sans source sonore extérieure identifiable', 'Un vertige rotatoire', 'Une otite'], r: 1, e: '' },
      { t: 'qcm', q: 'Un acouphène perçu aussi par l’examinateur est dit…', c: ['subjectif', 'objectif', 'central', 'imaginaire'], r: 1, e: 'Il correspond à un bruit produit par l’organisme.' },
      { t: 'qcm', q: 'Un acouphène synchrone du pouls est dit…', c: ['pulsatile', 'rythmique', 'structuré', 'subjectif'], r: 0, e: 'Il fait rechercher une origine vasculaire.' },
      { t: 'vf', q: 'Les acouphènes subjectifs sont très souvent associés à une baisse d’audition.', r: true, e: '' },
      { t: 'qcm', q: 'Quel est le type de son le plus fréquent ?', c: ['Le sifflement', 'La mélodie', 'Le cliquetis', 'Le brouhaha'], r: 0, e: 'Plus de 3 cas sur 4.' },
      { t: 'multi', q: 'Quelles sont les causes majoritaires d’acouphènes ?', c: ['La presbyacousie', 'Le traumatisme sonore', 'L’otite externe', 'L’hypothyroïdie'], r: [0, 1], e: '' },
      { t: 'qcm', q: 'Quels outils évaluent le retentissement des acouphènes ?', c: ['Le questionnaire THI et l’EVA', 'Le score de Glasgow', 'La grille AGGIR', 'L’échelle de Braden'], r: 0, e: '' },
      { t: 'qcm', q: 'Devant un acouphène pulsatile, quel examen clinique ajoute-t-on ?', c: ['L’auscultation des vaisseaux du cou', 'Le toucher rectal', 'Le test de la sueur', 'La mesure de la glycémie'], r: 0, e: 'Avec des tests de compression vasculaire.' },
      { t: 'vf', q: 'L’imagerie est systématique devant tout acouphène.', r: false, e: 'Elle dépend du contexte et des signes associés.' },
      { t: 'multi', q: 'Quels conseils donnes-tu à un patient qui a des acouphènes ?', c: ['Éviter les expositions sonores intenses', 'Éviter le silence total', 'Porter des bouchons en permanence', 'Avoir un sommeil régulier et se relaxer'], r: [0, 1, 3], e: 'La surprotection prolongée est déconseillée.' },
      { t: 'qcm', q: 'À quoi sert l’enrichissement sonore (bruit blanc, bruits ambiants) ?', c: ['À diminuer le contraste entre l’acouphène et le silence', 'À soigner une otite', 'À dépister une surdité', 'À endormir le patient'], r: 0, e: '' },
      { t: 'multi', q: 'Quels médicaments sont ototoxiques d’après le cours ?', c: ['Cisplatine (sels de platine)', 'Aminosides', 'Quinine', 'Paracétamol'], r: [0, 1, 2], e: 'Consulter un ORL si des acouphènes apparaissent.' },
      { t: 'qcm', q: 'Quel traitement propose-t-on si l’acouphène accompagne une baisse d’audition brutale ?', c: ['Des corticoïdes', 'Des antibiotiques', 'Une paracentèse', 'Un implant cochléaire d’emblée'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel principe guide la prise en charge des acouphènes ?', c: ['Multiplier les examens et les médicaments', 'Expliquer, éviter les messages négatifs et ne pas surmédicaliser', 'Dire au patient qu’il n’y a rien à faire', 'Imposer le silence'], r: 1, e: '' },
      { t: 'qcm', q: 'Par où passe l’information olfactive pour rejoindre le bulbe olfactif ?', c: ['La plaque cribriforme', 'La trompe d’Eustache', 'Le canal de Schlemm', 'Le chiasma optique'], r: 0, e: '' },
      { t: 'qcm', q: 'Quelle structure fait le lien entre l’analyse des odeurs et les émotions ?', c: ['Le gyrus cingulaire (relais limbique)', 'Le cervelet', 'La moelle épinière', 'Le tympan'], r: 0, e: '' },
      { t: 'qcm', q: 'Que font les bourgeons gustatifs ?', c: ['Ils transforment un signal chimique en signal électrique', 'Ils fabriquent la salive', 'Ils captent les sons', 'Ils produisent des hormones'], r: 0, e: '' },
      { t: 'qcm', q: 'Pourquoi perd-on le goût des aliments quand on a le nez bouché ?', c: ['Parce que goût et odorat sont complémentaires pour reconnaître un aliment', 'Parce que le rhume abîme les nerfs du goût', 'Parce que le rhume détruit les bourgeons', 'Parce que la salive disparaît'], r: 0, e: 'Leur analyse fine se fait dans des zones communes.' }
    ],
    ouvertes: [
      { q: 'Distingue acouphène subjectif et acouphène objectif, puis cite les conseils à donner au patient.', attendu: 'L’acouphène subjectif n’est perçu que par le patient : il vient d’une activité nerveuse anormale du système auditif et s’associe souvent à une baisse d’audition. L’acouphène objectif est perçu par un tiers ou enregistrable : c’est un bruit produit par une structure (artère, veine, LCS), pulsatile ou rythmique. Conseils : éviter les bruits intenses et les médicaments ototoxiques, éviter le silence total (enrichissement sonore), sommeil régulier, relaxation, pas de surprotection prolongée par casque ou bouchons, consulter un ORL si les acouphènes apparaissent ou changent.', cles: ['subjectif', 'objectif', 'tiers', 'baisse d’audition', 'pulsatile', 'bruit', 'ototoxiques', 'silence total'] }
    ]
  });

  /* ---------- 02 - Ophtalmologie (1/2) ---------- */
  IFSI.ifsi({ id: 'e-b1e-oeil', chapitre: CH, nom: 'L’œil, la cataracte et le glaucome', icone: '👁️', couleur: '#457b9d', lieu: 'Ophtalmologie',
    sources: ['Anatomie de l’œil et physiologie de la vision (F. Billet)', 'La cataracte (Dr N. Ghomashchi)', 'Le glaucome (N. Morvant)'],
    fiche: [
      'L’œil est une sphère creuse d’environ 2,5 cm à 3 tuniques : externe (sclérotique blanche + cornée transparente et sans vaisseaux), moyenne vasculaire (choroïde, corps ciliaire, iris), interne (rétine).',
      'La rétine a une couche pigmentaire et une couche nerveuse : photorécepteurs (cônes et bâtonnets), cellules bipolaires et ganglionnaires, puis nerf optique.',
      'Humeur aqueuse en avant (évacuée par le canal de Schlemm), corps vitré en arrière.',
      'Le cristallin, tenu par la zonule de Zinn, permet l’accommodation ; myosis = pupille serrée, mydriase = pupille dilatée.',
      'Voies visuelles : nerf optique → chiasma optique → corps genouillé latéral du thalamus → lobe occipital (aire visuelle primaire).',
      'Cataracte : opacification du cristallin ; 1re cause de malvoyance dans le monde ; surtout liée à l’âge (dès 60 ans).',
      'Cataracte secondaire : traumatisme, diabète, corticoïdes, radiothérapie.',
      'Signes : baisse de vision progressive, souvent bilatérale, surtout de loin, en brouillard ; photophobie ; diplopie d’un seul œil.',
      'Seul traitement : la chirurgie (phakoémulsification par ultrasons et implant), en ambulatoire, sous anesthésie locale.',
      'Avant le bloc : allergies, foyer infectieux, consentement, à jeun 6 h, douche la veille et le matin, retrait des bijoux, Mydriasert dans le cul-de-sac conjonctival.',
      'Après : lavage au sérum physiologique, collyres, coque de protection, carte d’implant ; œil rouge et douloureux dans le mois = consultation urgente (endophtalmie).',
      'Glaucome : 1re cause de cécité irréversible dans le monde ; perte progressive des fibres du nerf optique et du champ visuel périphérique.',
      'Glaucome : peu de symptômes au début (acuité 10/10 conservée), d’où un diagnostic tardif ; l’hypertonie oculaire est le principal facteur de risque et le seul traitable.',
      'Traitement : baisser la pression intraoculaire (collyres à vie, laser, chirurgie) ; il freine la maladie mais ne récupère pas les fibres perdues ; observance essentielle.'
    ],
    fiche_complete: {
      essentiel: [
        '3 tuniques : <b>sclérotique + cornée</b>, <b>choroïde + corps ciliaire + iris</b>, <b>rétine</b>.',
        '<b>Cataracte</b> = cristallin opaque ; <b>seul traitement : chirurgie</b> (phakoémulsification + implant).',
        'Œil rouge douloureux après chirurgie = <b>endophtalmie</b> jusqu’à preuve du contraire → <b>consultation urgente</b>.',
        '<b>Glaucome</b> = nerf optique, champ visuel <b>périphérique</b>, <b>silencieux</b> ; traitement = <b>baisser la pression oculaire</b>.',
        'Collyres du glaucome : <b>observance</b>, souvent à vie.'
      ],
      sections: [
        { h: 'Les tuniques de l’œil', tab: { h: ['Tunique', 'Composants', 'Caractéristiques'], r: [
          ['Externe (fibreuse)', 'Sclérotique, cornée', 'Sclérotique blanche opaque, riche en collagène ; cornée transparente, sans vaisseaux'],
          ['Moyenne (vasculaire)', 'Choroïde, corps ciliaire, iris', 'Pigmentée, porte la majorité des vaisseaux ; corps ciliaire (muscle et procès ciliaires) ; iris autour de la pupille'],
          ['Interne (sensitive)', 'Rétine', 'Couche pigmentaire + couche nerveuse : cônes, bâtonnets, cellules bipolaires, ganglionnaires, horizontales, amacrines']
        ] } },
        { h: 'Chambres, liquides et cristallin', l: [
          'Compartiment antérieur (chambres antérieure et postérieure) : humeur aqueuse, évacuée par le canal de Schlemm.',
          'Compartiment postérieur (chambre vitrée) : corps vitré.',
          'Cristallin : lentille transparente suspendue par la zonule de Zinn ; rôle dans l’accommodation (mise au point sur la rétine).',
          'Fovéa : zone de vision précise ; disque optique : départ du nerf optique.',
          'Myosis = pupille rétrécie ; mydriase = pupille dilatée.'
        ] },
        { h: 'Les voies visuelles', p: ['L’image se forme sur la rétine ; les photorécepteurs créent des influx qui partent par le nerf optique, passent le chiasma optique (fibres croisées et non croisées), font relais dans le corps genouillé latéral du thalamus et arrivent au lobe occipital (aire visuelle primaire).'] },
        { h: 'Cataracte : causes et signes', l: [
          'Opacification du cristallin ; 1re cause de malvoyance dans le monde.',
          'Sénile surtout (à partir de 60 ans) ou congénitale ; secondaire : traumatisme, diabète, corticothérapie, radiothérapie.',
          'Baisse de vision progressive, souvent bilatérale, surtout de loin (brouillard, voile) ; photophobie ; diplopie monoculaire.',
          'Examen à la lampe à fente, mesure du tonus oculaire, fond d’œil (DMLA, glaucome associés ?).',
          'Bilan préopératoire : kératométrie (courbure de la cornée) et échographie (longueur de l’œil) pour calculer la puissance de l’implant.',
          'Évolution sans traitement : cécité, glaucome aigu par gonflement du cristallin.'
        ] },
        { h: 'Cataracte : chirurgie', l: [
          'Seul traitement : exérèse chirurgicale, en ambulatoire.',
          'Anesthésie locale par collyres (oxybuprocaïne, tétracaïne) ou injection péri-oculaire de xylocaïne.',
          'Étapes : incision de la cornée (2-3 mm), ouverture de la capsule, hydrodissection, phakoémulsification par ultrasons, mise en place d’un implant.',
          'Complications pendant l’opération : rupture de la capsule, chute de l’implant.',
          'Après : endophtalmie (2 cas sur 1000), décollement de rétine.'
        ] },
        { h: 'Cataracte : soins infirmiers', tab: { h: ['Moment', 'Soins'], r: [
          ['Accueil', 'Allergies, foyer infectieux, consentement signé, à jeun depuis 6 h, constantes ; signaler toute sécrétion ou rougeur de l’œil'],
          ['Préparation', 'Douche la veille et le matin, retrait des bijoux et prothèses, dilatation de la pupille par Mydriasert dans le cul-de-sac conjonctival'],
          ['Après le bloc', 'Constantes, lavage au sérum physiologique, collyres, coque de protection, carte d’implant remise au patient'],
          ['Éducation', 'Toute rougeur ou douleur de l’œil (surtout dans le mois) = consultation ophtalmologique urgente']
        ] } },
        { h: 'Glaucome : mécanisme', l: [
          'Dégénérescence progressive du nerf optique : perte définitive des cellules ganglionnaires de la rétine, excavation de la papille.',
          'Champ visuel rétréci progressivement à partir de la périphérie ; vision centrale longtemps préservée (10/10), d’où l’intérêt du champ visuel ; puis atteinte centrale jusqu’à la cécité.',
          'Hypertonie oculaire = principal facteur de risque : déséquilibre entre production et élimination de l’humeur aqueuse ; c’est le seul facteur traitable.'
        ] },
        { h: 'Glaucome : traitements', tab: { h: ['Moyen', 'Principe'], r: [
          ['Collyres hypotonisants', 'Diminuent la production ou augmentent l’élimination de l’humeur aqueuse ; jusqu’à 3 fois par jour, action rapide mais courte, souvent à vie'],
          ['Trabéculoplastie laser', 'Améliore l’élimination'],
          ['Chirurgie (trabéculectomie, sclérectomie)', 'Court-circuit qui évacue l’humeur aqueuse sous la conjonctive ; si les traitements non invasifs ne suffisent pas']
        ] }, note: 'Le traitement ralentit ou stoppe la maladie, mais les fibres perdues ne reviennent pas.' }
      ],
      chiffres: [['2,5 cm', 'diamètre de l’œil'], ['60 ans', 'âge de début habituel de la cataracte sénile'], ['6 h', 'jeûne avant chirurgie de la cataracte'], ['2/1000', 'endophtalmies après chirurgie de la cataracte'], ['3 fois/jour', 'instillations maximales de collyres du glaucome']],
      pieges: [
        'La cataracte touche le cristallin ; le glaucome touche le nerf optique.',
        'Glaucome : vision centrale conservée longtemps, l’acuité 10/10 ne l’élimine pas.',
        'Aucun collyre ne guérit la cataracte : seule la chirurgie la traite.',
        'Le traitement du glaucome ne récupère pas la vision perdue.',
        'La cornée est transparente et sans vaisseaux ; la choroïde est très vascularisée.'
      ],
      cas: [{ t: 'Patient opéré de la cataracte il y a 5 jours, qui appelle pour un œil rouge et douloureux.', r: ['Penser à une endophtalmie : consultation ophtalmologique en urgence.', 'Ne pas temporiser ; transmettre.'] }],
      retenir: [
        '3 tuniques ; rétine = photorécepteurs → nerf optique → chiasma → thalamus → occipital.',
        'Cataracte : âge, baisse de vision progressive en brouillard ; chirurgie ambulatoire avec implant.',
        'Soins : jeûne 6 h, douche, Mydriasert, coque, collyres, carte d’implant.',
        'Glaucome : silencieux, champ visuel, pression oculaire, collyres à vie et observance.'
      ],
      doutes: []
    },
    questions: [
      { t: 'qcm', q: 'Quelle partie de la tunique externe de l’œil est transparente et sans vaisseaux ?', c: ['La sclérotique', 'La cornée', 'La choroïde', 'L’iris'], r: 1, e: '' },
      { t: 'multi', q: 'Quels éléments forment la tunique moyenne (vasculaire) ?', c: ['La choroïde', 'Le corps ciliaire', 'L’iris', 'La cornée'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Quelles cellules de la rétine sont les photorécepteurs ?', c: ['Les cônes et les bâtonnets', 'Les cellules ganglionnaires', 'Les cellules bipolaires', 'Les cellules ciliées'], r: 0, e: '' },
      { t: 'qcm', q: 'Comment s’appelle la dilatation de la pupille ?', c: ['Myosis', 'Mydriase', 'Diplopie', 'Photophobie'], r: 1, e: 'Myosis = pupille serrée.' },
      { t: 'qcm', q: 'Par où l’humeur aqueuse est-elle évacuée ?', c: ['Le canal de Schlemm', 'La trompe d’Eustache', 'Le nerf optique', 'Le corps vitré'], r: 0, e: '' },
      { t: 'qcm', q: 'Dans quel lobe se trouve l’aire visuelle primaire ?', c: ['Frontal', 'Temporal', 'Pariétal', 'Occipital'], r: 3, e: 'Après le chiasma et le corps genouillé latéral du thalamus.' },
      { t: 'qcm', q: 'Qu’est-ce que la cataracte ?', c: ['Une opacification du cristallin', 'Une atteinte du nerf optique', 'Une dégénérescence de la macula', 'Une infection de la cornée'], r: 0, e: '' },
      { t: 'multi', q: 'Quelles sont des causes de cataracte secondaire ?', c: ['Traumatisme', 'Diabète', 'Corticothérapie', 'Myopie légère'], r: [0, 1, 2], e: 'Aussi : radiothérapie.' },
      { t: 'multi', q: 'Quels signes évoquent une cataracte ?', c: ['Baisse de vision progressive en brouillard', 'Photophobie', 'Diplopie monoculaire', 'Douleur oculaire brutale'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Quel est le seul traitement de la cataracte ?', c: ['Des collyres', 'La chirurgie (phakoémulsification et implant)', 'Le laser du glaucome', 'Des vitamines'], r: 1, e: 'En ambulatoire, sous anesthésie locale.' },
      { t: 'qcm', q: 'Avant une chirurgie de la cataracte, depuis combien de temps le patient doit-il être à jeun ?', c: ['1 h', '6 h', '24 h', '12 h'], r: 1, e: '' },
      { t: 'qcm', q: 'Où place-t-on le Mydriasert pour dilater la pupille ?', c: ['Dans le cul-de-sac conjonctival', 'Sous la langue', 'Dans l’oreille', 'En intraveineuse'], r: 0, e: '' },
      { t: 'multi', q: 'Quels soins font partie de l’après-bloc ?', c: ['Lavage au sérum physiologique et collyres', 'Coque de protection oculaire', 'Remise d’une carte d’implant', 'Massage énergique de l’œil'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Un patient opéré de la cataracte a l’œil rouge et douloureux 10 jours après. Que fais-tu ?', c: ['Tu conseilles d’attendre la consultation prévue', 'Tu organises une consultation ophtalmologique urgente (risque d’endophtalmie)', 'Tu lui dis d’arrêter ses collyres', 'Tu lui proposes un antalgique et c’est tout'], r: 1, e: 'Endophtalmie : 2 cas sur 1000.' },
      { t: 'qcm', q: 'Quelle est la 1re cause de cécité irréversible dans le monde ?', c: ['La cataracte', 'Le glaucome', 'La conjonctivite', 'La myopie'], r: 1, e: 'La cataracte est la 1re cause de malvoyance, mais elle est opérable.' },
      { t: 'qcm', q: 'Quelle partie du champ visuel le glaucome atteint-il d’abord ?', c: ['La vision centrale', 'Le champ visuel périphérique', 'La vision des couleurs uniquement', 'Le centre puis la périphérie en même temps'], r: 1, e: 'La vision centrale reste longtemps à 10/10.' },
      { t: 'qcm', q: 'Pourquoi le glaucome est-il souvent diagnostiqué tard ?', c: ['Il donne peu de symptômes avant une atteinte sévère', 'Il est très douloureux', 'Il touche les enfants', 'Il est contagieux'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel est le principal facteur de risque du glaucome, et le seul traitable ?', c: ['L’hypertonie oculaire', 'L’âge', 'Le sexe', 'La couleur des yeux'], r: 0, e: '' },
      { t: 'vf', q: 'Le traitement du glaucome permet de récupérer les fibres optiques déjà perdues.', r: false, e: 'Il ralentit ou stoppe la maladie, sans récupération.' },
      { t: 'qcm', q: 'Pourquoi l’observance est-elle essentielle avec les collyres du glaucome ?', c: ['Leur action est rapide mais courte, et le traitement est souvent à vie', 'Ils régénèrent les fibres optiques perdues', 'Ils agissent 1 mois après une seule goutte', 'Elle ne l’est pas'], r: 0, e: '' }
    ],
    ouvertes: [
      { q: 'Décris le rôle infirmier avant et après une chirurgie de la cataracte.', attendu: 'Avant : interrogatoire sur les allergies et un éventuel foyer infectieux, vérification du consentement, jeûne de 6 h, prise des constantes, signaler toute sécrétion ou rougeur de l’œil ; douche la veille et le matin, retrait des bijoux et prothèses, dilatation de la pupille par Mydriasert dans le cul-de-sac conjonctival. Après : constantes, soins oculaires (lavage au sérum physiologique, instillation des collyres), coque de protection, remise de la carte d’implant, et éducation : toute rougeur ou douleur oculaire impose une consultation urgente (risque d’endophtalmie).', cles: ['allergies', 'consentement', 'à jeun 6 h', 'douche', 'Mydriasert', 'collyres', 'coque', 'carte d’implant', 'endophtalmie'] },
      { q: 'Explique le glaucome et l’importance de l’observance du traitement.', attendu: 'Le glaucome est une dégénérescence progressive du nerf optique (perte des cellules ganglionnaires, excavation de la papille) qui rétrécit le champ visuel à partir de la périphérie, avec une vision centrale longtemps conservée : le patient ne se rend compte de rien, le diagnostic est tardif, et la perte est définitive. L’hypertonie oculaire est le principal facteur de risque et le seul traitable. Les collyres hypotonisants baissent la pression en réduisant la production ou en augmentant l’élimination de l’humeur aqueuse ; leur action est courte, d’où des instillations quotidiennes souvent à vie. Sans observance, la maladie progresse jusqu’à la cécité.', cles: ['nerf optique', 'champ visuel', 'périphérique', 'silencieux', 'pression intraoculaire', 'humeur aqueuse', 'collyres', 'observance', 'irréversible'] }
    ]
  });

  /* ---------- 02 - Ophtalmologie (2/2) ---------- */
  IFSI.ifsi({ id: 'e-b1e-retine', chapitre: CH, nom: 'Pathologies de la rétine', icone: '🔭', couleur: '#457b9d', lieu: 'Ophtalmologie',
    sources: ['Pathologies rétiniennes : DMLA, rétinopathie diabétique, occlusions veineuses rétiniennes'],
    fiche: [
      'La macula est le centre de la rétine, riche en cônes : vision centrale, des détails et des couleurs.',
      'DMLA : lésions dégénératives de la macula liées à l’âge ; 1re cause de cécité après 55 ans dans les pays industrialisés ; 25 % des plus de 75 ans.',
      'Facteurs de risque de la DMLA : âge et tabac.',
      'DMLA sèche (atrophique) : baisse de vision lente, tache noire centrale (scotome).',
      'DMLA humide (exsudative) : néovaisseaux ; baisse de vision brutale d’un œil, lignes droites déformées (métamorphopsies), scotome central.',
      'La DMLA fait perdre la vision centrale (lecture impossible) mais pas la vision périphérique.',
      'Traitement : forme sèche = compléments (vitamines C, E, zinc, lutéine) et alimentation (poisson, légumes verts, huile d’olive) ; forme humide = injections intravitréennes d’anti-VEGF.',
      'Rétinopathie diabétique : atteinte des capillaires de la rétine ; 30 % des diabétiques ; aussi fréquente dans le type 1 que dans le type 2.',
      'Facteurs de risque : ancienneté du diabète, mauvais équilibre glycémique, hypertension artérielle.',
      'La rétinopathie diabétique est silencieuse : la vision ne baisse qu’après une longue évolution ; d’où le fond d’œil systématique.',
      'Premiers signes : microanévrysmes ; puis hémorragies, nodules cotonneux ; forme proliférante = néovaisseaux.',
      'Dépistage : fond d’œil à la découverte du diabète puis tous les ans ; 1re cause de cécité avant 55 ans.',
      'Occlusion veineuse rétinienne : obstruction du drainage veineux ; baisse de vision brutale, d’un seul œil, sans douleur ; veines dilatées et hémorragies au fond d’œil.',
      'Facteurs de risque de l’occlusion veineuse : âge, facteurs cardiovasculaires, glaucome ; traitement par injections intravitréennes et laser.'
    ],
    fiche_complete: {
      essentiel: [
        '<b>Macula</b> = vision centrale. <b>DMLA</b> : 1re cause de cécité <b>après 55 ans</b>.',
        'DMLA <b>humide</b> : baisse <b>brutale</b> + <b>métamorphopsies</b> → <b>anti-VEGF</b> en intravitréen.',
        '<b>Rétinopathie diabétique</b> : silencieuse ; <b>fond d’œil annuel</b> ; 1re cause de cécité <b>avant 55 ans</b>.',
        '<b>OVR</b> : baisse de vision <b>brutale, unilatérale, indolore</b>.',
        'Contrôler <b>glycémie et tension</b> protège la rétine.'
      ],
      sections: [
        { h: 'DMLA : définition', p: ['La macula, centre de la rétine, concentre les cônes : elle assure la vision centrale, des détails et des couleurs. La DMLA regroupe les lésions dégénératives de la macula apparaissant avec l’âge dans un œil auparavant normal.'], l: ['1re cause de cécité après 55 ans dans les pays industrialisés.', 'Touche 25 % des plus de 75 ans.', 'Facteurs de risque : âge, tabac.', 'Diagnostic : fond d’œil, OCT de la macula ; OCT-angiographie sans colorant ; angiographie à la fluorescéine et au vert d’indocyanine.'] },
        { h: 'DMLA : formes et traitements', tab: { h: ['', 'Forme sèche (atrophique)', 'Forme humide (exsudative)'], r: [
          ['Lésion', 'Atrophie de la macula', 'Néovaisseaux'],
          ['Signes', 'Baisse de vision lente, scotome central', 'Baisse brutale, unilatérale ; métamorphopsies ; scotome central'],
          ['Traitement', 'Compléments par voie orale (vitamines E et C, zinc, lutéine, zéaxanthine) ; poisson, légumes à feuilles vertes, huile d’olive', 'Injections intravitréennes d’anti-VEGF (Lucentis), mensuelles par séries de 3 si exsudation active']
        ] }, note: 'Évolution : perte totale de la vision centrale, lecture impossible, mais pas de cécité complète (vision périphérique conservée).' },
        { h: 'Rétinopathie diabétique : généralités', l: [
          'Altération des capillaires rétiniens : occlusion et/ou fuite (hyperperméabilité).',
          'Environ 1 million de patients en France (30 % des diabétiques) ; aussi fréquente dans le type 1 que le type 2.',
          'Facteurs de risque : ancienneté du diabète, mauvais équilibre glycémique (HbA1c élevée, instabilité), HTA.',
          'Affection silencieuse : la baisse d’acuité visuelle n’arrive qu’après une longue évolution.',
          'Cause majeure de malvoyance ; 1re cause de cécité avant 55 ans.'
        ] },
        { h: 'Rétinopathie diabétique : diagnostic et classification', l: [
          'Fond d’œil, souvent par rétinophotographies couleur (possibles sans dilatation).',
          'Microanévrysmes (premiers signes) : petites dilatations rouges des capillaires.',
          'Hémorragies punctiformes ; nodules cotonneux (petits foyers blancs d’infarctus, non spécifiques) ; plus tard hémorragies plus étendues, néovaisseaux.',
          'Classification : pas de RD ; RD non proliférante (sans néovaisseaux : minime, modérée, sévère) ; RD proliférante (avec néovaisseaux).'
        ] },
        { h: 'Rétinopathie diabétique : dépistage et traitement', l: [
          'Dépistage pour tous les diabétiques : examen ophtalmologique à la découverte du diabète puis fond d’œil tous les ans, puis selon la sévérité.',
          'Surveillance renforcée : puberté, grossesse, équilibration trop rapide de la glycémie, chirurgie bariatrique, chirurgie de la cataracte.',
          'Traitement : équilibre glycémique et tensionnel primordial, photocoagulation au laser, injections intravitréennes, chirurgie vitréo-rétinienne.'
        ] },
        { h: 'Occlusions veineuses rétiniennes (OVR)', l: [
          'Obstruction du drainage veineux de la rétine ; affection vasculaire rétinienne la plus fréquente après la rétinopathie diabétique.',
          'Facteurs de risque : âge surtout ; HTA, hypercholestérolémie, diabète, antécédent d’infarctus ou d’AVC ; glaucome primitif à angle ouvert.',
          'Signes : baisse d’acuité brutale, unilatérale, sans douleur ; fond d’œil : veines dilatées et tortueuses, nombreuses hémorragies.',
          'Examens : OCT (œdème maculaire), angiographie à la fluorescéine (forme ischémique ou non).',
          'Traitement des complications : injections intravitréennes (anti-VEGF ou corticoïdes), laser ; aucun traitement général n’a prouvé son efficacité.',
          'Formes : occlusion de branche (au croisement d’une artère et d’une veine), occlusion hémisphérique (moitié supérieure ou inférieure de la rétine).'
        ] }
      ],
      chiffres: [['> 55 ans', 'DMLA = 1re cause de cécité'], ['< 55 ans', 'rétinopathie diabétique = 1re cause de cécité'], ['25 %', 'des plus de 75 ans ont une DMLA'], ['30 %', 'des diabétiques ont une rétinopathie'], ['1 / an', 'fond d’œil de dépistage chez tout diabétique']],
      pieges: [
        'DMLA : la vision périphérique est conservée, pas de cécité complète.',
        'Métamorphopsies (lignes déformées) = forme humide.',
        'La rétinopathie diabétique ne fait pas baisser la vue au début : on ne l’attend pas pour dépister.',
        'Équilibrer trop vite la glycémie impose de surveiller plus la rétine.',
        'OVR = baisse brutale mais indolore.'
      ],
      cas: [{ t: 'Patiente de 78 ans, fumeuse, qui voit soudain les lignes droites déformées d’un œil.', r: ['Évoquer une DMLA exsudative (néovaisseaux).', 'Orienter rapidement vers l’ophtalmologiste (OCT) : le traitement par anti-VEGF intravitréen est d’autant plus utile qu’il est précoce.'] }],
      retenir: [
        'Macula = vision centrale ; DMLA sèche (lente) ou humide (brutale, métamorphopsies, anti-VEGF).',
        'RD : silencieuse, microanévrysmes en premier, fond d’œil annuel, équilibre glycémie et tension.',
        'OVR : brutale, unilatérale, indolore ; facteurs cardiovasculaires.',
        'IVT (injections intravitréennes) : DMLA humide, RD, OVR.'
      ],
      doutes: []
    },
    questions: [
      { t: 'qcm', q: 'Quel est le rôle de la macula ?', c: ['La vision périphérique et nocturne', 'La vision centrale, des détails et des couleurs', 'La production de l’humeur aqueuse', 'L’accommodation'], r: 1, e: 'Elle concentre les cônes.' },
      { t: 'qcm', q: 'Quelle est la 1re cause de cécité après 55 ans dans les pays industrialisés ?', c: ['La DMLA', 'La rétinopathie diabétique', 'La cataracte', 'L’otospongiose'], r: 0, e: '' },
      { t: 'multi', q: 'Quels sont les facteurs de risque de DMLA cités ?', c: ['L’âge', 'Le tabac', 'Le port de lunettes', 'La myopie'], r: [0, 1], e: '' },
      { t: 'qcm', q: 'Quel signe est typique de la DMLA exsudative ?', c: ['Une baisse de vision lente des deux yeux', 'Des métamorphopsies (lignes droites déformées)', 'Un œil rouge douloureux', 'Une perte de la vision périphérique'], r: 1, e: 'Avec une baisse brutale et unilatérale.' },
      { t: 'qcm', q: 'Qu’est-ce qu’un scotome central ?', c: ['Une tache noire fixe au centre de la vision', 'Une vision double', 'Une pupille dilatée', 'Une rougeur de l’œil'], r: 0, e: '' },
      { t: 'vf', q: 'La DMLA évolue vers une cécité complète.', r: false, e: 'La vision périphérique est conservée, mais la lecture devient impossible.' },
      { t: 'qcm', q: 'Quel est le traitement de la DMLA exsudative ?', c: ['Des injections intravitréennes d’anti-VEGF', 'Une chirurgie de la cataracte', 'Des collyres hypotonisants', 'Une trabéculoplastie laser'], r: 0, e: 'Mensuelles par séries de 3 si exsudation active.' },
      { t: 'multi', q: 'Que propose-t-on dans la forme sèche de DMLA ?', c: ['Des compléments (vitamines C et E, zinc, lutéine)', 'Manger du poisson et des légumes verts', 'Préférer l’huile d’olive', 'Des injections d’insuline'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Quelle proportion des diabétiques a une rétinopathie ?', c: ['3 %', '30 %', '75 %', '100 %'], r: 1, e: 'Environ 1 million de patients en France.' },
      { t: 'multi', q: 'Quels sont les facteurs de risque de rétinopathie diabétique ?', c: ['Ancienneté du diabète', 'Mauvais équilibre glycémique', 'Hypertension artérielle', 'Âge jeune'], r: [0, 1, 2], e: '' },
      { t: 'vf', q: 'La rétinopathie diabétique est plus fréquente dans le diabète de type 2 que dans le type 1.', r: false, e: 'Elle est aussi fréquente dans les deux.' },
      { t: 'qcm', q: 'Pourquoi faut-il dépister la rétinopathie diabétique par un fond d’œil ?', c: ['Parce qu’elle est silencieuse : la vision ne baisse qu’après une longue évolution', 'Parce qu’elle est toujours douloureuse', 'Parce qu’elle fait très mal', 'Parce qu’elle donne une cécité brutale'], r: 0, e: '' },
      { t: 'qcm', q: 'Quels sont les premiers signes de la rétinopathie diabétique au fond d’œil ?', c: ['Les microanévrysmes', 'Les néovaisseaux', 'Le décollement de rétine', 'Les nodules cotonneux'], r: 0, e: 'Petites dilatations rouges des capillaires.' },
      { t: 'qcm', q: 'Qu’est-ce qui définit la rétinopathie diabétique proliférante ?', c: ['La présence de néovaisseaux', 'L’absence de lésion', 'Un microanévrysme isolé', 'Une cataracte'], r: 0, e: '' },
      { t: 'qcm', q: 'À quel rythme surveille-t-on le fond d’œil d’un diabétique sans rétinopathie ?', c: ['Tous les mois', 'Tous les ans', 'Tous les 10 ans', 'Tous les 5 ans'], r: 1, e: 'Puis selon la sévérité.' },
      { t: 'multi', q: 'Dans quelles situations renforce-t-on la surveillance de la rétine d’un diabétique ?', c: ['Grossesse', 'Puberté', 'Équilibration trop rapide de la glycémie', 'Changement d’insuline lente pour un analogue équivalent'], r: [0, 1, 2], e: 'Aussi : chirurgie bariatrique, chirurgie de la cataracte.' },
      { t: 'qcm', q: 'Quelle est la 1re cause de cécité avant 55 ans ?', c: ['La DMLA', 'La rétinopathie diabétique', 'Le glaucome', 'La presbytie'], r: 1, e: '' },
      { t: 'qcm', q: 'Comment se manifeste une occlusion veineuse rétinienne ?', c: ['Baisse de vision brutale, unilatérale et indolore', 'Œil rouge très douloureux', 'Baisse lente des deux yeux', 'Vision normale'], r: 0, e: '' },
      { t: 'multi', q: 'Quels sont les facteurs de risque des occlusions veineuses rétiniennes ?', c: ['Âge', 'HTA', 'Diabète', 'Glaucome primitif à angle ouvert'], r: [0, 1, 2, 3], e: 'L’âge est le principal.' },
      { t: 'vf', q: 'Un traitement général (par voie orale) a prouvé son efficacité dans les occlusions veineuses rétiniennes.', r: false, e: 'On traite les complications par injections intravitréennes et laser.' }
    ],
    ouvertes: [
      { q: 'Compare la forme sèche et la forme humide de la DMLA.', attendu: 'La DMLA est une dégénérescence de la macula liée à l’âge (facteurs : âge, tabac). La forme sèche (atrophique) donne une baisse de vision lente avec un scotome central ; on propose des compléments (vitamines E et C, zinc, lutéine, zéaxanthine) et une alimentation riche en poisson, légumes verts, huile d’olive. La forme humide (exsudative) est due à des néovaisseaux : baisse de vision brutale d’un œil, métamorphopsies, scotome central ; elle se traite par injections intravitréennes d’anti-VEGF. Dans les deux cas, la vision centrale est perdue mais la vision périphérique est conservée.', cles: ['macula', 'âge', 'tabac', 'lente', 'scotome', 'néovaisseaux', 'brutale', 'métamorphopsies', 'anti-VEGF'] },
      { q: 'Pourquoi et comment dépister la rétinopathie diabétique ?', attendu: 'La rétinopathie diabétique touche environ 30 % des diabétiques et reste longtemps silencieuse : la vision ne baisse qu’après une longue évolution, alors qu’elle est la 1re cause de cécité avant 55 ans. On la dépiste par un fond d’œil (rétinophotographies) à la découverte du diabète puis tous les ans, plus souvent selon la sévérité et dans les situations à risque (puberté, grossesse, équilibration rapide de la glycémie, chirurgie). La prévention repose sur l’équilibre glycémique et tensionnel ; les traitements sont le laser, les injections intravitréennes et la chirurgie.', cles: ['silencieuse', 'fond d’œil', 'découverte du diabète', 'annuel', 'grossesse', 'équilibre glycémique', 'tension', 'laser'] }
    ]
  });

  /* ---------- 03 - Le vieillissement physiologique (1/2) ---------- */
  IFSI.ifsi({ id: 'e-b1e-vieillissement', chapitre: CH, nom: 'Vieillissement et fragilité', icone: '👵', couleur: '#6d597a', lieu: 'Gériatrie',
    sources: ['Vieillissement de la population ; mécanismes du vieillissement ; vulnérabilité de la personne âgée (Dr C. Roubaud Baudron)'],
    fiche: [
      'Gérontologie : science qui étudie le vieillissement sous tous ses aspects. Gériatrie : médecine de la personne âgée.',
      'Le vieillissement est un processus physiologique progressif, universel, inéluctable et irréversible ; c’est une perte d’adaptation par diminution des réserves.',
      'Repères d’âge : 60 ans (retraite), 65 ans (définition OMS), 75 ans (services de gériatrie), 85 ans (âge moyen en EHPAD ou en gériatrie).',
      'Aujourd’hui, les plus de 65 ans représentent 20 % de la population (15 000 centenaires) ; demain, 33 %.',
      '84 % des personnes de 85 à 89 ans vivent à domicile ; l’enjeu majeur est d’éviter l’entrée dans la dépendance.',
      'Mécanismes : génétique, glycation non enzymatique des protéines, stress oxydant, modifications hormonales, sénescence cellulaire, épuisement des cellules souches, dysfonction mitochondriale.',
      'Tabac, alcool, sédentarité, radiations et médicaments accélèrent le vieillissement.',
      'Effets : moins de capacité à réagir à un stress aigu ; grande variabilité d’un organe à l’autre et d’une personne à l’autre.',
      'Corps : moins de masse maigre, plus de masse grasse (distribution des médicaments modifiée, sarcopénie) ; relative insulinorésistance.',
      'Cœur et poumons : rigidité artérielle, trouble de la relaxation du cœur, rôle accru de la systole auriculaire, FEVG normale, capacité ventilatoire diminuée.',
      'Système nerveux : troubles de l’attention (double tâche), moins de sensation de soif, temps de réaction allongé ; rein : réduction du nombre de néphrons.',
      'Vieillissement normal ≠ maladie : troubles attentionnels ≠ maladie d’Alzheimer ; altération de la relaxation cardiaque ≠ insuffisance cardiaque.',
      'Fragilité : état dynamique et réversible ; personne autonome mais vulnérable, à risque d’événements indésirables. Critères de Fried : 0 = robuste, 1-2 = intermédiaire, 3 ou plus = fragile.',
      'Modèle 1 + 2 + 3 de Bouchon : vieillissement (1) + maladie chronique (2) + facteur aigu (3) → franchissement du seuil d’insuffisance d’organe.',
      'Sémiologie atypique : infarctus sans douleur thoracique, infection sans fièvre ; une confusion, une chute, une perte d’autonomie ou une anorexie peuvent révéler une maladie aiguë.'
    ],
    fiche_complete: {
      essentiel: [
        'Vieillissement = <b>progressif, universel, inéluctable, irréversible</b> ; <b>baisse des réserves</b> et de l’adaptation.',
        '<b>Vieillissement ≠ pathologie</b>.',
        '<b>Fragilité</b> = état <b>dynamique et réversible</b> ; Fried <b>≥ 3 critères</b> = fragile.',
        '<b>1 + 2 + 3</b> : vieillissement + maladie chronique + facteur aigu → décompensation.',
        'Personne âgée : <b>signes atypiques</b> (confusion, chute, anorexie) ; <b>évaluation gériatrique standardisée</b>.'
      ],
      sections: [
        { h: 'Gérontologie et gériatrie', def: [
          ['Gérontologie', 'Science qui étudie le vieillissement dans tous ses aspects (biomédical, éthique, socio-économique, culturel).'],
          ['Gériatrie', 'Médecine de la personne âgée : physiologie modifiée, sémiologie modifiée, prévention et traitement des maladies fréquentes, approche globale (comorbidités, situation psychosociale).']
        ] },
        { h: 'Démographie', tab: { h: ['Repère', 'Valeur du cours'], r: [
          ['Plus de 65 ans aujourd’hui', '20 % de la population'],
          ['Plus de 65 ans demain', '33 %'],
          ['Centenaires', '15 000 aujourd’hui ; 120 000 à 200 000 demain ?'],
          ['85-89 ans vivant à domicile', '84 %'],
          ['Âge « OMS » de la personne âgée', '65 ans'],
          ['Âge moyen en EHPAD ou en gériatrie', '85 ans']
        ] }, note: 'La dépendance a un coût financier majeur : la prévenir est un enjeu prioritaire.' },
        { h: 'Mécanismes du vieillissement', l: ['Génétique et épigénétique ; sénescence cellulaire ; épuisement des cellules souches ; dysfonction mitochondriale.', 'Glycation non enzymatique et modifications des protéines ; stress oxydant ; modifications hormonales.', 'Accélérateurs : tabac, alcool, sédentarité, radiations, médicaments.', 'Conséquences : moindre réserve, régulation et adaptation ; un stress peut entraîner insuffisance ou défaillance d’organe.'] },
        { h: 'Effets sur les organes', tab: { h: ['Domaine', 'Modifications'], r: [
          ['Composition corporelle', '↓ masse maigre, ↑ masse grasse (distribution des médicaments modifiée, sarcopénie), relative insulinorésistance'],
          ['Cœur, vaisseaux, poumons', 'Rigidité artérielle (HVG, HTA), trouble de la relaxation, rôle accru de la systole auriculaire, FEVG non modifiée, ↓ capacité ventilatoire'],
          ['Système nerveux', 'Troubles de l’attention (double tâche), ↓ sensation de soif, ↑ temps de réaction'],
          ['Appareil locomoteur', '↓ masse et force musculaires, ↓ masse osseuse, arthrose'],
          ['Rein', 'Réduction néphronique'],
          ['Immunité', '↓ cellules naïves, ↑ compartiment mémoire, état pro-inflammatoire, ↓ renouvellement des cellules souches']
        ] } },
        { h: 'Vieillissement normal ou maladie ?', tab: { h: ['Vieillissement normal', 'Pathologie'], r: [
          ['Troubles attentionnels', 'Maladie d’Alzheimer'],
          ['Altération de la fonction diastolique', 'Insuffisance cardiaque']
        ] } },
        { h: 'Modes de vieillissement', tab: { h: ['Niveau', 'Description'], r: [
          ['4 : vieillissement réussi', 'Personnes en bonne santé'],
          ['3 : fragiles', 'Autonomes pour les actes de la vie quotidienne, peu d’incapacités, à domicile, mais vulnérables'],
          ['2 : à risque de dépendance', '≥ 2 comorbidités, ≥ 1 incapacité, hospitalisations, polymédication, seul à domicile'],
          ['1 : vieillissement pathologique avec dépendance', '5 à 10 % des plus de 65 ans ; maladies chroniques sévères ; souvent hospitalisés ou en institution']
        ] } },
        { h: 'La fragilité', l: [
          'Réserve fonctionnelle très diminuée : mauvaise réponse à un stress aigu ; risque de perte d’indépendance, d’hospitalisation prolongée, de décès.',
          'Exemple du cours : deux patientes de 85 ans, mêmes maladies, même autonomie, même pyélonéphrite ; l’une rentre à J4, l’autre fait confusion, déshydratation, chute et fracture du col : elle est fragile.',
          'État dynamique et réversible : le repérer permet d’agir.',
          'Critères de Fried : 0 = robuste ; 1 ou 2 = intermédiaire ; 3 ou plus = fragile.',
          'Vitesse de marche : plus de 4 secondes pour parcourir 4 m = ralentissement ; elle est corrélée à l’espérance de vie.',
          'Intérêt du repérage (≥ 65 ans) : prédire perte d’autonomie, chutes, institutionnalisation, hospitalisation, décès ; prévenir (exercice, nutrition, réduction de la polymédication, aides sociales, liens sociaux).'
        ] },
        { h: 'Évaluation gériatrique standardisée (EGS)', l: ['Évaluation médico-psycho-sociale complète et multidisciplinaire (médecin, assistante sociale, kinésithérapeute, ergothérapeute…).', 'Domaines : cognition, thymie, nutrition, statut fonctionnel et sarcopénie, risque de chute, polymédication et iatrogénie, comorbidités, indépendance, conditions de vie.', 'Buts : résoudre les problèmes complexes, prévenir la perte d’indépendance, aider à la décision (cancer, chirurgie), prévenir les crises (hospitalisation, iatrogénie) ; aboutit à un plan de soins personnalisé.'] },
        { h: 'Modèle 1 + 2 + 3 et cascades', l: [
          '1 = vieillissement physiologique ; 2 = maladie chronique ; 3 = facteur aigu (stress, infection, anémie…).',
          'La décompensation survient par 1 + 2 + 3 ou par 1 + 3 seul : on agit sur le facteur aigu.',
          'Pathologies en cascade : par exemple fièvre → déshydratation → insuffisance rénale → surdosage d’un antihypertenseur → hypotension orthostatique → chute → fracture, immobilisation au sol, confusion.',
          'Sémiologie d’emprunt : une anémie peut se révéler par une décompensation cardiaque chez un coronarien.'
        ] },
        { h: 'Atypies sémiologiques', l: ['Signes révélateurs non spécifiques : confusion, chute, alitement, perte d’autonomie, anorexie.', 'Syndrome coronarien aigu sans douleur thoracique ; infection sans fièvre.', 'Défense au lieu d’une contracture dans les péritonites ; ulcère révélé par une anorexie plutôt que par la douleur.', 'Pneumopathie parfois révélée seulement par des râles ronchi.'] }
      ],
      chiffres: [['65 ans', 'définition OMS de la personne âgée'], ['20 % → 33 %', 'part des plus de 65 ans aujourd’hui / demain'], ['84 %', 'des 85-89 ans vivent à domicile'], ['5-10 %', 'des plus de 65 ans sont dépendants'], ['≥ 3', 'critères de Fried = fragile'], ['> 4 s pour 4 m', 'vitesse de marche ralentie']],
      pieges: [
        'Fragile ne veut pas dire dépendant : la personne fragile est encore autonome.',
        'La fragilité est réversible.',
        'La FEVG n’est pas modifiée par le vieillissement normal.',
        'La soif diminue avec l’âge : risque de déshydratation.',
        'Une confusion ou une chute peuvent être le seul signe d’une infection ou d’un infarctus.'
      ],
      cas: [{ t: 'Mme D., 87 ans, hypertendue, devient confuse et chute ; elle n’a pas de fièvre.', r: ['Ne pas attribuer la confusion à l’âge : chercher un facteur aigu (infection sans fièvre, déshydratation, médicament).', 'Penser à la cascade : déshydratation, insuffisance rénale, surdosage, hypotension orthostatique.', 'Surveiller l’hydratation, les constantes (dont la PA couchée-debout), transmettre.'] }],
      retenir: [
        'Vieillissement : progressif, universel, inéluctable, irréversible ; réserves diminuées.',
        'Vieillissement normal ≠ maladie.',
        'Fragilité : réversible, repérable (Fried, vitesse de marche), à prévenir.',
        '1 + 2 + 3 et cascades : traiter le facteur aigu.',
        'Signes atypiques ; EGS multidisciplinaire.'
      ],
      doutes: ['Dans le texte extrait, les flèches de hausse et de baisse sont remplacées par des symboles ; elles ont été interprétées (↓ masse maigre, ↑ masse grasse, ↓ soif, ↑ temps de réaction, ↑ rôle de la systole auriculaire). Les critères de Fried eux-mêmes sont dans une image non lisible : seul le seuil (0, 1-2, ≥ 3) est repris.']
    },
    questions: [
      { t: 'qcm', q: 'Quelle est la différence entre gérontologie et gériatrie ?', c: ['La gériatrie étudie le vieillissement sous tous ses aspects, la gérontologie est la médecine', 'La gérontologie étudie le vieillissement sous tous ses aspects, la gériatrie est la médecine de la personne âgée', 'Ce sont deux synonymes', 'La gérontologie ne concerne que les centenaires'], r: 1, e: '' },
      { t: 'multi', q: 'Quels qualificatifs le cours donne-t-il au vieillissement physiologique ?', c: ['Progressif', 'Universel', 'Réversible', 'Inéluctable', 'Irréversible'], r: [0, 1, 3, 4], e: 'Il est irréversible ; c’est la fragilité qui est réversible.' },
      { t: 'qcm', q: 'Quel âge correspond à la définition OMS de la personne âgée ?', c: ['60 ans', '65 ans', '75 ans', '85 ans'], r: 1, e: '60 ans = prestations sociales ; 75 ans = services de gériatrie ; 85 ans = âge moyen en EHPAD.' },
      { t: 'qcm', q: 'Quelle part de la population ont les plus de 65 ans aujourd’hui selon le cours ?', c: ['10 %', '20 %', '33 %', '50 %'], r: 1, e: '33 % est la projection pour demain.' },
      { t: 'qcm', q: 'Quelle proportion des 85-89 ans vit à domicile ?', c: ['24 %', '48 %', '84 %', '98 %'], r: 2, e: '' },
      { t: 'multi', q: 'Quels mécanismes du vieillissement sont cités ?', c: ['Stress oxydant', 'Glycation non enzymatique des protéines', 'Dysfonction mitochondriale', 'Épuisement des cellules souches', 'Augmentation du nombre de néphrons'], r: [0, 1, 2, 3], e: 'Le rein subit au contraire une réduction néphronique.' },
      { t: 'multi', q: 'Quels facteurs accélèrent le vieillissement ?', c: ['Tabac', 'Alcool', 'Sédentarité', 'Médicaments', 'Activité physique régulière'], r: [0, 1, 2, 3], e: 'L’activité physique fait partie de la prévention.' },
      { t: 'qcm', q: 'Comment évolue la composition corporelle avec l’âge ?', c: ['↑ masse maigre, ↓ masse grasse', '↓ masse maigre, ↑ masse grasse', 'Pas de changement', '↓ des deux'], r: 1, e: 'D’où une sarcopénie et une distribution des médicaments modifiée.' },
      { t: 'qcm', q: 'Pourquoi la baisse de la masse maigre et la hausse de la masse grasse comptent-elles pour l’infirmier ?', c: ['Elles modifient la distribution des médicaments', 'Elles protègent des chutes', 'Elles augmentent la soif', 'Elles n’ont pas de conséquence'], r: 0, e: 'Un médicament liposoluble se répartit autrement : risque de surdosage ou d’effet prolongé.' },
      { t: 'qcm', q: 'Laquelle de ces modifications cardiovasculaires est FAUSSE pour le vieillissement normal ?', c: ['Rigidité artérielle', 'Trouble de la relaxation du cœur', 'Baisse de la fraction d’éjection du ventricule gauche', 'Rôle accru de la systole auriculaire'], r: 2, e: 'La FEVG n’est pas modifiée par le vieillissement normal.' },
      { t: 'qcm', q: 'M. R., 86 ans, ne réclame jamais à boire. Quel effet du vieillissement l’explique et quel risque en découle ?', c: ['Une baisse de la sensation de soif, avec un risque de déshydratation', 'Une hausse de la soif, avec un risque d’hyponatrémie', 'Un trouble de l’attention, sans risque', 'Une réduction néphronique qui protège de la déshydratation'], r: 0, e: 'La soif diminue avec l’âge : il faut proposer à boire.' },
      { t: 'multi', q: 'Quelles modifications du système nerveux sont liées au vieillissement normal ?', c: ['Troubles de l’attention en double tâche', 'Temps de réaction allongé', 'Baisse de la sensation de soif', 'Maladie d’Alzheimer', 'Démence systématique'], r: [0, 1, 2], e: 'Alzheimer est une maladie, pas le vieillissement normal.' },
      { t: 'qcm', q: 'Une altération de la fonction diastolique chez un patient âgé correspond à…', c: ['une insuffisance cardiaque obligatoirement', 'un effet du vieillissement normal, à distinguer de l’insuffisance cardiaque', 'une maladie d’Alzheimer', 'un infarctus'], r: 1, e: 'Vieillissement ≠ pathologie.' },
      { t: 'multi', q: 'Comment évolue l’immunité avec l’âge ?', c: ['Baisse des cellules naïves', 'Augmentation du compartiment mémoire', 'État pro-inflammatoire', 'Baisse du renouvellement des cellules souches hématopoïétiques', 'Augmentation des cellules naïves'], r: [0, 1, 2, 3], e: '' },
      { t: 'qcm', q: 'Quelle définition de la personne âgée fragile est juste ?', c: ['Personne dépendante pour toutes les activités', 'Personne autonome, à domicile, peu d’incapacités, mais vulnérable aux événements indésirables', 'Personne en institution', 'Personne de plus de 85 ans'], r: 1, e: 'Fragile ≠ dépendant.' },
      { t: 'vf', q: 'La fragilité est un état dynamique et réversible.', r: true, e: 'D’où l’intérêt du repérage et de la prévention.' },
      { t: 'qcm', q: 'Avec les critères de Fried, une personne qui en présente 2 est…', c: ['robuste', 'intermédiaire (pré-fragile)', 'fragile', 'dépendante'], r: 1, e: '0 = robuste ; 1-2 = intermédiaire ; ≥ 3 = fragile.' },
      { t: 'qcm', q: 'À partir de combien de critères de Fried une personne est-elle fragile ?', c: ['1', '2', '3', '5'], r: 2, e: '' },
      { t: 'qcm', q: 'Quel temps pour parcourir 4 mètres signe un ralentissement de la marche ?', c: ['Plus de 2 secondes', 'Plus de 4 secondes', 'Plus de 10 secondes', 'Plus de 30 secondes'], r: 1, e: 'La vitesse de marche est corrélée à l’espérance de vie.' },
      { t: 'qcm', q: 'Deux patientes de 85 ans, mêmes maladies et même autonomie, ont une pyélonéphrite. L’une rentre à J4, l’autre fait confusion, déshydratation, chute et fracture du col. Que montre cet exemple ?', c: ['Que l’âge seul détermine l’évolution', 'Que la seconde est fragile : sa réserve fonctionnelle ne lui permet pas de faire face au stress aigu', 'Que la pyélonéphrite est toujours bénigne', 'Que la seconde était dépendante avant'], r: 1, e: 'À âge et maladies égaux, la fragilité fait la différence.' },
      { t: 'multi', q: 'Quels critères définissent la personne âgée « à risque de dépendance » ?', c: ['Au moins 2 comorbidités', 'Au moins 1 incapacité (ADL)', 'Polymédication', 'Vivre seul à domicile', 'Âge supérieur à 65 ans seul'], r: [0, 1, 2, 3], e: 'Avec aussi des hospitalisations (urgences).' },
      { t: 'qcm', q: 'Quelle part des plus de 65 ans est dépendante ?', c: ['1 %', '5 à 10 %', '30 à 40 %', '60 %'], r: 1, e: '' },
      { t: 'qcm', q: 'Dans le modèle de Bouchon, que représente le « 3 » ?', c: ['Le vieillissement physiologique', 'Une maladie chronique', 'Un facteur aigu (stress, infection, anémie…)', 'Le nombre de médicaments'], r: 2, e: '1 = vieillissement, 2 = maladie chronique.' },
      { t: 'qcm', q: 'Selon le modèle 1 + 2 + 3, que faut-il traiter en priorité lors d’une décompensation ?', c: ['Le vieillissement', 'Le facteur aigu déclenchant', 'L’ensemble des maladies chroniques en même temps', 'Uniquement la maladie chronique'], r: 1, e: 'La décompensation peut survenir avec 1 + 3 seulement.' },
      { t: 'qcm', q: 'Mme T., 84 ans, hypertendue, fébrile depuis 2 jours, boit peu ; elle chute en se levant. Quel enchaînement le cours décrit-il ?', c: ['Fièvre → déshydratation → insuffisance rénale → surdosage de l’antihypertenseur → hypotension orthostatique → chute', 'Fièvre → hypertension → AVC', 'Chute → fièvre → infection', 'Aucun lien entre ces éléments'], r: 0, e: 'C’est la « pathologie en cascade ».' },
      { t: 'multi', q: 'Quels signes peuvent révéler une maladie aiguë chez la personne âgée ?', c: ['Confusion', 'Chute', 'Perte d’autonomie', 'Anorexie', 'Une fièvre toujours plus élevée que chez l’adulte jeune'], r: [0, 1, 2, 3], e: 'Atypies sémiologiques.' },
      { t: 'qcm', q: 'Laquelle de ces atypies sémiologiques n’est PAS décrite dans le cours ?', c: ['Infarctus sans douleur thoracique', 'Infection sans fièvre', 'Défense au lieu d’une contracture dans une péritonite', 'Fièvre toujours plus élevée que chez l’adulte jeune'], r: 3, e: 'Au contraire, la fièvre peut manquer.' },
      { t: 'qcm', q: 'Un patient âgé coronarien et anémié fait une décompensation cardiaque. Comment le cours nomme-t-il ce phénomène ?', c: ['Sémiologie d’emprunt', 'Vieillissement réussi', 'Fragilité inverse', 'Réserve fonctionnelle'], r: 0, e: 'L’anémie se révèle par la décompensation d’un autre organe.' },
      { t: 'multi', q: 'Quels domaines explore l’évaluation gériatrique standardisée ?', c: ['Cognition', 'Thymie', 'Nutrition', 'Risque de chute et polymédication', 'Groupe sanguin et rhésus'], r: [0, 1, 2, 3], e: 'Aussi : statut fonctionnel, comorbidités, conditions de vie.' },
      { t: 'vf', q: 'L’évaluation gériatrique standardisée est réalisée par le médecin seul.', r: false, e: 'Elle est multidisciplinaire (assistante sociale, kiné, ergothérapeute…).' },
      { t: 'multi', q: 'Quelles actions découlent du repérage de la fragilité ?', c: ['Exercice physique et intervention nutritionnelle', 'Réduction de la polymédication', 'Mise en place d’aides sociales', 'Mobilisation des liens sociaux', 'Hospitalisation systématique'], r: [0, 1, 2, 3], e: '' },
      { t: 'qcm', q: 'M. B., 80 ans, se plaint d’un oubli de la clé quand il téléphone en même temps. Selon le cours, c’est d’abord…', c: ['une maladie d’Alzheimer certaine', 'un trouble attentionnel en double tâche, possible dans le vieillissement normal', 'un AVC', 'une démence vasculaire'], r: 1, e: 'Il faut distinguer vieillissement et pathologie ; ce signe seul ne fait pas un diagnostic.' }
    ],
    ouvertes: [
      { q: 'Explique le modèle « 1 + 2 + 3 » de Bouchon et son intérêt pour l’infirmier.', attendu: 'La fonction d’un organe baisse lentement avec le vieillissement (1) sans atteindre le seuil d’insuffisance. Une maladie chronique (2) la diminue davantage. Un facteur aigu (3) – infection, déshydratation, anémie, médicament – fait franchir le seuil et déclenche la décompensation ; chez une personne très âgée, 1 + 3 peut suffire. L’infirmier repère et corrige vite les facteurs aigus (hydratation, fièvre, iatrogénie) et sait que les maladies s’enchaînent en cascade (fièvre, déshydratation, insuffisance rénale, surdosage, hypotension, chute).', cles: ['vieillissement', 'maladie chronique', 'facteur aigu', 'seuil d’insuffisance', 'décompensation', 'cascade', 'déshydratation'] },
      { q: 'Qu’est-ce que la fragilité et pourquoi la repérer ?', attendu: 'La fragilité est un état de réserve fonctionnelle diminuée chez une personne encore autonome, vivant à domicile, avec peu d’incapacités, mais vulnérable : face à un stress aigu, elle risque perte d’indépendance, chutes, hospitalisation prolongée, institutionnalisation et décès. C’est un état dynamique et réversible. On la repère par les critères de Fried (≥ 3 = fragile, 1-2 = intermédiaire) ou la vitesse de marche (> 4 s pour 4 m). Le repérage permet des actions de prévention : exercice physique, nutrition, réduction de la polymédication, aides sociales, liens sociaux.', cles: ['réserve', 'autonome', 'vulnérable', 'réversible', 'Fried', 'vitesse de marche', 'prévention', 'polymédication'] }
    ]
  });

  /* ---------- 03 - Le vieillissement physiologique (2/2) ---------- */
  IFSI.ifsi({ id: 'e-b1e-dependance', chapitre: CH, nom: 'Autonomie, dépendance et dénutrition', icone: '🦯', couleur: '#6d597a', lieu: 'Gériatrie',
    sources: ['Autonomie et dépendance (Dr M. Faillé)', 'Dénutrition des personnes âgées (Dr A. Redjai, Dr F. Guerville)'],
    fiche: [
      'Autonomie : capacité à se gouverner soi-même (juger, choisir, agir, accepter ou refuser).',
      'Dépendance : impossibilité de réaliser sans aide humaine les activités de la vie quotidienne (perte d’indépendance fonctionnelle).',
      'ADL de Katz : 6 activités de base (se laver, s’habiller, aller aux toilettes, transferts, continence, se nourrir), 1 point chacune ; score < 3 = forte dépendance.',
      'IADL de Lawton : 8 activités instrumentales (téléphone, courses, cuisine, ménage, linge, transports, médicaments, budget) ; coté sur 8 chez la femme, sur 5 chez l’homme ; souvent lié au déclin cognitif.',
      'Indice de Barthel : 10 items, score sur 100 ; sert à suivre la rééducation.',
      'Grille AGGIR : classe les plus de 60 ans en 6 groupes (GIR 1 = le plus dépendant, GIR 6 = sans besoin d’aide) ; outil médico-économique français pour l’APA.',
      'APA : 60 ans ou plus, résidant en France depuis au moins 3 mois, GIR 1 à 4 ; demande au CCAS ou au conseil départemental.',
      '1re cause de dépendance après 80 ans : les troubles neurocognitifs.',
      'Dépendance iatrogène : liée à l’hospitalisation (immobilisation → amyotrophie ; dénutrition → escarre ; chute → fracture).',
      'Lieux de vie : résidence autonomie si fragile, EHPAD si dépendant, UVP ou UHR si troubles cognitifs ou du comportement, USLD si dépendance lourde ; respecter le choix de la personne.',
      'Dénutrition : bilan énergétique et/ou protéique négatif (HAS) ; besoins habituels 30 à 40 kcal/kg/j et 1 à 1,2 g de protéines/kg/j.',
      'Causes de dénutrition : manque d’apports (anorexie, dépression, troubles cognitifs), cancer, inflammation, infection, chirurgie, insuffisance d’organe, malabsorption.',
      'Surveillance : état bucco-dentaire, troubles digestifs, déglutition ; pesée reproductible ; implique patient, proches et tous les soignants.',
      'Conséquences : asthénie, chutes, dépendance, carences, escarres, infections, ostéoporose.',
      'Plan de soins : traiter la cause ; objectif 30 à 40 kcal/kg/j et 1,2 à 1,5 g de protéines/kg/j ; alimentation enrichie, compléments oraux, parfois nutrition entérale, rarement parentérale.'
    ],
    fiche_complete: {
      essentiel: [
        '<b>Autonomie</b> = se gouverner ; <b>dépendance</b> = besoin d’une aide humaine pour les AVQ.',
        '<b>ADL</b> (6, &lt; 3 = forte dépendance) ; <b>IADL</b> (8 femmes, 5 hommes) ; <b>Barthel</b> (/100).',
        '<b>AGGIR</b> : GIR 1 (le plus dépendant) à 6 ; <b>APA</b> pour GIR 1 à 4, dès 60 ans.',
        'Dénutrition : besoins <b>30-40 kcal/kg/j</b> ; renutrition avec <b>1,2-1,5 g/kg/j</b> de protéines.',
        'Attention à la <b>dépendance iatrogène</b> à l’hôpital.'
      ],
      sections: [
        { h: 'Définitions', def: [
          ['Autonomie', 'Capacité à se gouverner soi-même : capacité de jugement (prévoir, choisir) et liberté d’agir, d’accepter ou de refuser.'],
          ['Dépendance', 'Impossibilité d’effectuer sans aide humaine les activités de la vie quotidienne = perte d’indépendance fonctionnelle.']
        ], note: 'Une personne peut être dépendante physiquement et rester autonome (elle décide).' },
        { h: 'Les échelles', tab: { h: ['Échelle', 'Contenu', 'Cotation', 'Usage'], r: [
          ['ADL de Katz', '6 activités de base : toilette, habillage, toilettes, transferts, continence, alimentation', '0 ou 1 par activité, sur 6 ; < 3 = forte dépendance', 'Pratique clinique'],
          ['IADL de Lawton', '8 activités instrumentales : téléphone, courses, cuisine, ménage, linge, transports, médicaments, budget', '0 ou 1 ; sur 8 (femmes), sur 5 (hommes, sans ménage, cuisine, linge)', 'Pratique clinique ; dépendance souvent liée au déclin cognitif'],
          ['Indice de Barthel', '10 items (continence, alimentation, toilette, locomotion…)', '0, 5, 10 ou 15 par item, sur 100', 'Suivi en rééducation'],
          ['Grille AGGIR', 'Personnes de plus de 60 ans', '6 groupes : GIR 1 (aide maximale) à GIR 6 (sans aide)', 'Administratif : APA, admission en EHPAD ; outil médico-économique, uniquement en France']
        ] } },
        { h: 'L’APA (allocation personnalisée d’autonomie)', l: [
          'Conditions : au moins 60 ans, résider en France depuis au moins 3 mois, perte d’autonomie nécessitant une aide, GIR 1 à 4.',
          'Demande au CCAS de la commune ou au conseil départemental ; évaluation médico-sociale avec la grille AGGIR.',
          'Montant selon la dépendance, les revenus et le lieu de vie.',
          'Finance : aides à domicile (auxiliaire de vie, téléalarme, portage des repas, aménagements) ou une partie du tarif en EHPAD.'
        ] },
        { h: 'Repérer une perte d’indépendance', tab: { h: ['Signes directs', 'Signes indirects'], r: [
          ['Difficultés de marche, chutes à répétition, incurie, ne sort plus, ne prend plus les transports, ne gère plus ses comptes', 'Présence d’une aide à domicile : familiale, informelle (voisin, concierge) ou professionnelle']
        ] } },
        { h: 'Causes de dépendance', l: [
          'Toute maladie peut en être la cause ; 1re cause après 80 ans : troubles neurocognitifs.',
          'Aggravation d’une maladie chronique (insuffisance d’organe), décompensation aiguë ; causes souvent intriquées (polypathologie).',
          'Facteurs psychiques et sociaux : dépression, isolement.',
          'Dépendance iatrogène (hospitalisation, parcours de soins) : immobilisation → amyotrophie, enraidissement ; dénutrition → amyotrophie, escarre ; chute → traumatisme, fracture du col du fémur.',
          'Perte motrice récente + capacité à suivre les consignes : intérêt majeur d’un séjour en soins de suite et réadaptation (SSR).'
        ] },
        { h: 'Aides et lieux de vie', l: [
          'Aides professionnelles : IDE, aide-soignant, auxiliaires de vie, aide ménagère, kinésithérapeute, orthophoniste, ergothérapeute.',
          'Aides matérielles : téléalarme, portage des repas, lit médicalisé, chaise percée, lève-malade, fauteuil adapté.',
          'Lieux : fragilité → résidence senior, résidence autonomie, famille d’accueil ; dépendance → EHPAD ; avec troubles cognitifs ou du comportement → UVP, UHR ; dépendance lourde ou maladie évolutive → USLD.',
          'Conséquences : hospitalisations répétées, isolement, entrée en institution ; pour les aidants : épuisement, risque de maltraitance.'
        ] },
        { h: 'Mise en situation du cours', p: ['M. L., 85 ans, chutes à répétition, diabétique, hypertendu, troubles de la mémoire ; infection pulmonaire pendant une immobilisation ; ADL 3/6, IADL 0/8 ; épouse épuisée qui refuse le SSR.', 'Propositions : passage infirmier (médicaments, aide à la toilette, glycémie), kinésithérapie et orthophonie à domicile, matériel (fauteuil adapté), dossier APA (portage des repas, protections), auxiliaires de vie pour soulager l’épouse.'] },
        { h: 'Dénutrition : définition et causes', l: [
          'État de déséquilibre nutritionnel avec bilan énergétique et/ou protéique négatif (HAS).',
          'Besoins : 30 à 40 kcal/kg/j ; 1 à 1,2 g de protéines/kg/j.',
          'Mécanismes : apports insuffisants, dépenses augmentées, pertes augmentées.',
          'Causes : carence d’apports (anorexie, dépression, troubles cognitifs), cancers, maladies inflammatoires ou infectieuses, traumatismes sévères, chirurgie majeure, insuffisance d’organe, malabsorption.',
          'Diagnostic selon les critères HAS 2021 (phénotypiques et étiologiques) ; sarcopénie = baisse de la force et de la masse musculaires (une perte de force suffit à déclencher une intervention).'
        ] },
        { h: 'Dénutrition : surveillance, conséquences, soins', tab: { h: ['Volet', 'Contenu'], r: [
          ['Surveillance', 'État bucco-dentaire, troubles digestifs, déglutition ; pesée reproductible ; patient, proches et tous les professionnels impliqués'],
          ['Conséquences', 'Asthénie, chutes, dépendance, carences (anémie, troubles cognitifs, neuropathie), escarres, infections, ostéoporose'],
          ['Plan de soins', 'Traiter la cause ; 30 à 40 kcal/kg/j et 1,2 à 1,5 g de protéines/kg/j ; enrichissement « maison », compléments nutritionnels oraux ; parfois entérale (sonde nasogastrique, gastrostomie) ; rarement parentérale']
        ] } }
      ],
      chiffres: [['6', 'items de l’ADL'], ['< 3/6', 'ADL : forte dépendance'], ['8 / 5', 'IADL : cotation femmes / hommes'], ['100', 'score maximal de Barthel (10 items)'], ['GIR 1-4', 'ouvrent droit à l’APA'], ['60 ans', 'âge minimal AGGIR et APA'], ['3 mois', 'résidence en France exigée pour l’APA'], ['30-40 kcal/kg/j', 'besoins énergétiques'], ['1-1,2 g/kg/j', 'besoins protéiques habituels'], ['1,2-1,5 g/kg/j', 'objectif protéique de renutrition']],
      pieges: [
        'GIR 1 = le plus dépendant ; GIR 6 = autonome (ordre inversé par rapport à l’intuition).',
        'AGGIR n’est pas une échelle médicale de dépendance : elle sert au financement.',
        'L’IADL est coté sur 5 chez l’homme.',
        'Besoins protéiques habituels (1-1,2 g/kg/j) ≠ objectif de renutrition (1,2-1,5 g/kg/j).',
        'Autonomie (décider) ≠ indépendance (faire seul).'
      ],
      cas: [{ t: 'Mme F., 82 ans, 50 kg, dénutrie après une pneumopathie.', r: ['Objectif énergétique : 30 à 40 kcal/kg/j, soit 1500 à 2000 kcal/j.', 'Objectif protéique : 1,2 à 1,5 g/kg/j, soit 60 à 75 g/j.', 'Enrichir l’alimentation, compléments oraux, peser de façon reproductible, vérifier les dents et la déglutition.'] }],
      retenir: [
        'ADL (6), IADL (8/5), Barthel (100) : outils cliniques ; AGGIR (GIR 1-6) : outil administratif.',
        'APA : ≥ 60 ans, GIR 1-4, CCAS ou conseil départemental.',
        'Repérer les signes directs et indirects ; prévenir la dépendance iatrogène.',
        'Dénutrition : 30-40 kcal/kg/j, protéines 1,2-1,5 g/kg/j en renutrition ; pesée reproductible.',
        'Soutenir les aidants (épuisement, maltraitance).'
      ],
      doutes: ['Les critères diagnostiques de la dénutrition (HAS 2021) et la grille de l’IMC sont des images non lisibles dans le texte : ils n’ont pas été repris.']
    },
    questions: [
      { t: 'qcm', q: 'Quelle est la définition de l’autonomie dans le cours ?', c: ['Faire seul toutes les activités de la vie quotidienne', 'Capacité à se gouverner soi-même : juger, choisir, agir, accepter ou refuser', 'Ne recevoir aucune aide financière', 'Vivre à domicile'], r: 1, e: 'Faire seul relève de l’indépendance.' },
      { t: 'qcm', q: 'Mme P., tétraplégique, choisit elle-même ses soins et ses horaires. Elle est…', c: ['autonome mais dépendante', 'indépendante et autonome', 'ni autonome ni dépendante', 'dépendante donc non autonome'], r: 0, e: 'Elle a besoin d’une aide humaine (dépendance) mais décide pour elle-même (autonomie).' },
      { t: 'qcm', q: 'Combien d’activités comporte l’ADL de Katz ?', c: ['4', '6', '8', '10'], r: 1, e: 'L’IADL en compte 8 ; le Barthel 10 items.' },
      { t: 'multi', q: 'Quelles activités font partie de l’ADL de Katz ?', c: ['Se laver', 'Être continent', 'Effectuer les transferts', 'Gérer son budget', 'Utiliser le téléphone'], r: [0, 1, 2], e: 'Budget et téléphone sont des activités instrumentales (IADL).' },
      { t: 'qcm', q: 'Quel score ADL traduit une forte dépendance ?', c: ['< 3', '< 5', '= 6', '> 4'], r: 0, e: '6/6 = indépendant pour les 6 activités.' },
      { t: 'multi', q: 'Quelles activités relèvent de l’IADL de Lawton ?', c: ['Prendre ses médicaments', 'Faire les courses', 'Utiliser les transports', 'S’habiller', 'Se nourrir'], r: [0, 1, 2], e: 'S’habiller et se nourrir sont des ADL.' },
      { t: 'qcm', q: 'Sur combien est coté l’IADL chez un homme ?', c: ['Sur 5', 'Sur 6', 'Sur 8', 'Sur 100'], r: 0, e: 'Sans ménage, cuisine et linge ; sur 8 chez la femme.' },
      { t: 'qcm', q: 'Une dépendance aux IADL est souvent associée à…', c: ['un déclin cognitif', 'une fracture du poignet uniquement', 'une hypertension', 'une surdité'], r: 0, e: '' },
      { t: 'qcm', q: 'Quel outil sert surtout à suivre l’évolution en rééducation ?', c: ['L’indice de Barthel', 'La grille AGGIR', 'L’IADL', 'Le score de Glasgow'], r: 0, e: '10 items, score sur 100.' },
      { t: 'qcm', q: 'Dans la grille AGGIR, quel groupe correspond au besoin d’aide le plus important ?', c: ['GIR 6', 'GIR 4', 'GIR 1', 'GIR 3'], r: 2, e: 'GIR 6 = personnes sans besoin d’aide.' },
      { t: 'qcm', q: 'Laquelle de ces affirmations sur la grille AGGIR est FAUSSE ?', c: ['Elle classe les plus de 60 ans en 6 groupes', 'Elle n’est utilisée qu’en France', 'C’est une échelle médicale de dépendance utile au diagnostic', 'Elle sert à l’attribution de l’APA'], r: 2, e: 'C’est un outil médico-économique, sans utilité dans la démarche médicale.' },
      { t: 'multi', q: 'Quelles conditions faut-il remplir pour l’APA ?', c: ['Avoir au moins 60 ans', 'Résider en France depuis au moins 3 mois', 'Être classé GIR 1 à 4', 'Être classé GIR 5 ou 6', 'Avoir plus de 75 ans'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Où fait-on la demande d’APA ?', c: ['À la CPAM', 'Au CCAS de la commune ou au conseil départemental', 'À l’hôpital', 'À la mairie de naissance'], r: 1, e: '' },
      { t: 'qcm', q: 'M. V., 78 ans, est classé GIR 5. Peut-il bénéficier de l’APA ?', c: ['Oui, dès GIR 6', 'Non, l’APA concerne les GIR 1 à 4', 'Oui, à partir de 75 ans', 'Seulement en EHPAD'], r: 1, e: '' },
      { t: 'multi', q: 'Quels sont des signes indirects de perte d’indépendance ?', c: ['Présence d’une aide familiale', 'Un voisin qui fait les courses', 'Une aide-ménagère', 'Des chutes à répétition', 'L’incurie'], r: [0, 1, 2], e: 'Chutes et incurie sont des signes directs.' },
      { t: 'qcm', q: 'Quelle est la 1re cause de dépendance chez les plus de 80 ans ?', c: ['Les troubles neurocognitifs', 'L’arthrose', 'La surdité', 'La cataracte'], r: 0, e: '' },
      { t: 'qcm', q: 'Mme G., 88 ans, reste alitée 10 jours à l’hôpital pour une pneumopathie et ne marche plus à la sortie. De quoi s’agit-il ?', c: ['D’une dépendance iatrogène par immobilisation (amyotrophie, enraidissement)', 'D’une maladie d’Alzheimer', 'D’un vieillissement normal', 'D’une fragilité inévitable'], r: 0, e: 'L’hospitalisation peut créer la dépendance : mobiliser tôt.' },
      { t: 'multi', q: 'Quels enchaînements de dépendance iatrogène cite le cours ?', c: ['Immobilisation → amyotrophie', 'Dénutrition → escarre', 'Chute → fracture du col du fémur', 'Hydratation → escarre', 'Marche → amyotrophie'], r: [0, 1, 2], e: '' },
      { t: 'qcm', q: 'Un patient a perdu la marche récemment mais comprend les consignes. Quelle orientation est la plus utile ?', c: ['Un séjour en soins de suite et réadaptation (SSR)', 'Une USLD d’emblée', 'Un retour à domicile sans aide', 'Une UHR'], r: 0, e: '' },
      { t: 'qcm', q: 'Personne âgée dépendante avec troubles du comportement : quel lieu de vie est adapté ?', c: ['Résidence autonomie', 'UVP ou UHR', 'Famille d’accueil seule', 'Domicile sans aide'], r: 1, e: 'USLD si dépendance lourde ou maladie sévère évolutive.' },
      { t: 'multi', q: 'Quelles conséquences de la dépendance pour les aidants cite le cours ?', c: ['Épuisement', 'Risque de maltraitance', 'Isolement', 'Amélioration de la santé'], r: [0, 1], e: 'L’isolement est cité pour la personne âgée elle-même.' },
      { t: 'qcm', q: 'Quels sont les besoins énergétiques habituels d’un adulte âgé ?', c: ['10 à 20 kcal/kg/j', '30 à 40 kcal/kg/j', '50 à 60 kcal/kg/j', '80 kcal/kg/j'], r: 1, e: '' },
      { t: 'qcm', q: 'Quel est l’objectif protéique lors de la renutrition d’une personne âgée dénutrie ?', c: ['0,5 à 0,8 g/kg/j', '1 à 1,2 g/kg/j', '1,2 à 1,5 g/kg/j', '3 g/kg/j'], r: 2, e: '1 à 1,2 g/kg/j correspond aux besoins habituels, pas à la renutrition.' },
      { t: 'num', q: 'Mme F., 50 kg, dénutrie : quel est l’objectif énergétique minimal (en kcal/j) avec 30 kcal/kg/j ?', r: 1500, u: 'kcal/j', e: '50 × 30 = 1500 kcal/j (et jusqu’à 50 × 40 = 2000).' },
      { t: 'num', q: 'Même patiente de 50 kg : quel est l’objectif protéique maximal (en g/j) avec 1,5 g/kg/j ?', r: 75, u: 'g/j', e: '50 × 1,5 = 75 g/j (minimum 50 × 1,2 = 60 g).' },
      { t: 'multi', q: 'Quelles sont des causes de dénutrition ?', c: ['Dépression', 'Troubles cognitifs', 'Cancer', 'Insuffisance cardiaque', 'Alimentation enrichie'], r: [0, 1, 2, 3], e: '' },
      { t: 'multi', q: 'Que faut-il vérifier dans la surveillance nutritionnelle ?', c: ['L’état bucco-dentaire', 'La déglutition', 'Les troubles digestifs', 'Une pesée reproductible', 'Le périmètre crânien'], r: [0, 1, 2, 3], e: '' },
      { t: 'multi', q: 'Quelles conséquences a la dénutrition ?', c: ['Chutes', 'Escarres', 'Infections', 'Ostéoporose', 'Meilleure cicatrisation'], r: [0, 1, 2, 3], e: '' },
      { t: 'qcm', q: 'Dans le plan de soins de la dénutrition, quelle voie est la plus rarement utilisée ?', c: ['L’alimentation enrichie « maison »', 'Les compléments nutritionnels oraux', 'La nutrition entérale', 'La nutrition parentérale'], r: 3, e: 'On privilégie la voie orale, puis entérale si besoin.' },
      { t: 'qcm', q: 'Qu’est-ce que la sarcopénie ?', c: ['Une baisse de la force et de la masse musculaires', 'Une perte de poids d’origine digestive', 'Une ostéoporose', 'Une fonte de la graisse'], r: 0, e: 'Une perte de force (sarcopénie probable) suffit pour agir.' },
      { t: 'qcm', q: 'M. L., 85 ans, ADL 3/6, épouse épuisée qui refuse le SSR. Laquelle de ces propositions n’est PAS dans le plan du cours ?', c: ['Passage infirmier à domicile (médicaments, toilette, glycémie)', 'Kinésithérapie et orthophonie à domicile', 'Dossier d’APA (portage des repas, protections)', 'Entrée immédiate en USLD contre l’avis du couple'], r: 3, e: 'Il faut respecter le choix de la personne et soutenir l’aidant.' }
    ],
    ouvertes: [
      { q: 'Présente les principales échelles d’évaluation de la dépendance et leur usage.', attendu: 'L’ADL de Katz évalue 6 activités de base (toilette, habillage, toilettes, transferts, continence, alimentation), cotées 0 ou 1, sur 6 ; un score < 3 signe une forte dépendance. L’IADL de Lawton évalue 8 activités instrumentales (téléphone, courses, cuisine, ménage, linge, transports, médicaments, budget), sur 8 chez la femme et 5 chez l’homme ; elle est souvent altérée en cas de déclin cognitif. L’indice de Barthel (10 items, sur 100) suit la rééducation. La grille AGGIR classe les plus de 60 ans en 6 GIR (1 = le plus dépendant) ; c’est un outil médico-économique français pour l’APA (GIR 1 à 4) et l’entrée en EHPAD.', cles: ['ADL', '6', 'IADL', '8', 'Barthel', '100', 'AGGIR', 'GIR 1', 'APA'] },
      { q: 'Décris la prise en charge infirmière d’une personne âgée dénutrie.', attendu: 'Repérer et traiter la cause (dépression, maladie intercurrente, troubles cognitifs, problème dentaire ou de déglutition). Viser 30 à 40 kcal/kg/j et 1,2 à 1,5 g de protéines/kg/j : alimentation enrichie, compléments nutritionnels oraux, fractionnement, puis si besoin nutrition entérale (sonde nasogastrique, gastrostomie), rarement parentérale. Surveiller le poids avec une pesée reproductible, l’état bucco-dentaire, la déglutition, les troubles digestifs ; prévenir les conséquences (chutes, escarres, infections) ; impliquer le patient, les proches et toute l’équipe.', cles: ['cause', '30 à 40 kcal', '1,2 à 1,5 g', 'enrichie', 'compléments oraux', 'entérale', 'pesée', 'bucco-dentaire', 'escarres'] }
    ]
  });
})();

/* ---------- Questions de niveau partiel (difficiles), ajoutées à chaque thème ---------- */
(() => {
  const add = (id, qs) => IFSI.services.find(s => s.id === id).questions.push(...qs);

  add('e-b1d-endocrinien', [
    { t: 'qcm', q: 'L’insuline ne pénètre pas dans la cellule et agit pourtant en quelques minutes. Quel mécanisme l’explique ?', c: ['Fixation sur un récepteur cytosolique puis synthèse de nouvelles protéines', 'Fixation sur un récepteur membranaire et activation de protéines déjà présentes par un second messager', 'Diffusion à travers la membrane puis fixation sur l’ADN', 'Action directe sur le noyau sans récepteur'], r: 1, e: 'Hormone hydrosoluble : récepteur membranaire + second messager, ce qui active des protéines existantes (rapide). La fixation sur l’ADN concerne les hormones liposolubles.' },
    { t: 'qcm', q: 'Pourquoi l’action du cortisol est-elle plus lente à apparaître que celle de l’adrénaline ?', c: ['Parce qu’il doit faire fabriquer de nouvelles protéines via l’ADN', 'Parce qu’il utilise l’AMPc', 'Parce qu’il est stocké dans la colloïde', 'Parce qu’il agit seulement par voie nerveuse'], r: 0, e: 'Liposoluble : récepteur cytosolique, complexe sur l’ADN, traduction de nouvelles protéines. L’AMPc est le second messager des hormones hydrosolubles.' },
    { t: 'qcm', q: 'Laquelle de ces associations hormone / famille est FAUSSE d’après le cours ?', c: ['Insuline : hydrosoluble', 'FSH : hydrosoluble', 'T4 : liposoluble', 'Cortisol : hydrosoluble'], r: 3, e: 'Le cortisol est liposoluble (récepteur cytosolique).' },
    { t: 'multi', q: 'Une hormone A n’agit que sur le foie et le muscle. Quelles affirmations sont justes ?', c: ['Le foie et le muscle possèdent le récepteur spécifique de A', 'Les autres tissus n’ont pas ce récepteur', 'Foie et muscle sont les tissus cibles de A', 'A est forcément liposoluble', 'A est forcément sécrétée par une glande exocrine'], r: [0, 1, 2], e: 'Tissu cible = cellules qui ont le récepteur. La spécificité ne dit rien de la solubilité, et une hormone vient d’une glande endocrine.' },
    { t: 'qcm', q: 'La T4 augmente dans le sang. Selon le schéma d’axe du cours, que se passe-t-il en amont ?', c: ['L’hypothalamus et l’hypophyse sont stimulés', 'L’hypothalamus et l’hypophyse sont freinés (rétrocontrôle négatif)', 'Seul le tissu cible est freiné', 'L’axe n’est pas influencé'], r: 1, e: 'L’hormone finale exerce un rétrocontrôle négatif sur les glandes en amont : moins de TRH et de TSH.' },
    { t: 'qcm', q: 'Une hypocalcémie déclenche la sécrétion des parathyroïdes. Quelle proposition décrit le mieux ce stimulus ?', c: ['Stimulus nerveux, très rapide, par neurotransmetteurs', 'Stimulus humoral : variation de la concentration sanguine d’un ion captée par un récepteur au calcium', 'Stimulus hormonal par la TSH', 'Stimulus exocrine'], r: 1, e: 'Humoral = variation d’un ion ou d’un nutriment dans le sang (calcémie, glycémie).' },
    { t: 'multi', q: 'Classe correctement ces exemples. Lesquels sont des stimulus humoraux ?', c: ['Hausse de la glycémie captée par les cellules β du pancréas', 'Baisse de la calcémie captée par les parathyroïdes', 'Libération d’adrénaline par la médullosurrénale', 'Sécrétion de T4 sous l’effet de la TSH', 'Baisse de la glycémie captée par les cellules α'], r: [0, 1, 4], e: 'Médullosurrénale = stimulus nerveux ; TSH → T4 = stimulus hormonal.' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur les glandes est FAUSSE ?', c: ['Une glande endocrine déverse ses produits dans le sang ou la lymphe', 'Une hormone agit à distance de son lieu de production', 'Un axe endocrinien est un groupe de glandes communiquant par hormones', 'Une glande endocrine déverse ses hormones dans un canal vers la peau'], r: 3, e: 'Déverser vers l’extérieur ou une cavité, c’est le propre d’une glande exocrine.' },
    { t: 'qcm', q: 'Dans le schéma d’axe du cours (glande 1 → hormone 1 → glande 2 → hormone 2 → tissu cible), si on retire la glande 2, que devient l’hormone 1 ?', c: ['Elle diminue car plus rien ne la stimule', 'Elle augmente car le rétrocontrôle négatif de l’hormone 2 disparaît', 'Elle reste stable', 'Elle devient exocrine'], r: 1, e: 'Sans hormone 2, plus de frein sur la glande 1 : l’hormone 1 augmente. Raisonnement direct sur le rétrocontrôle.' },
    { t: 'multi', q: 'Quelles hormones citées dans le cours agissent via un récepteur membranaire ?', c: ['Insuline', 'FSH', 'Adrénaline', 'T3', 'Cortisol'], r: [0, 1, 2], e: 'T3 et cortisol sont liposolubles : récepteurs intracellulaires.' },
    { t: 'qcm', q: 'Quelle situation illustre un stimulus hormonal ?', c: ['La TSH qui fait libérer T4 et T3 par les cellules folliculaires', 'La glycémie qui stimule les cellules β', 'Le sympathique qui stimule la médullosurrénale', 'La calcémie qui stimule les parathyroïdes'], r: 0, e: 'Une 1re hormone fait sécréter une 2e.' },
    { t: 'vf', q: 'Une cellule dépourvue du récepteur d’une hormone peut quand même répondre à cette hormone si sa concentration est très élevée.', r: false, e: 'Sans récepteur spécifique, la cellule n’est pas un tissu cible.' },
    { t: 'qcm', q: 'Quel stimulus permet la réponse la plus rapide face à un danger brutal ?', c: ['Humoral (glycémie)', 'Hormonal (TSH → T4)', 'Nerveux (sympathique → adrénaline)', 'Liposoluble (cortisol)'], r: 2, e: 'Le stimulus nerveux est noté « très rapide » dans le cours.' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur les hormones liposolubles est FAUSSE ?', c: ['Elles se fixent sur un récepteur cytosolique', 'Le complexe hormone-récepteur se fixe sur l’ADN', 'Elles font traduire de nouvelles protéines', 'Elles utilisent l’AMPc comme second messager'], r: 3, e: 'L’AMPc est le second messager des hormones hydrosolubles.' },
    { t: 'multi', q: 'À propos de l’adrénaline, quelles affirmations sont conformes au cours ?', c: ['C’est un dérivé d’acide aminé', 'Elle est hydrosoluble', 'Elle est libérée par la médullosurrénale sous stimulus nerveux', 'Elle agit sur un récepteur cytosolique', 'Elle se fixe directement sur l’ADN'], r: [0, 1, 2], e: 'Hydrosoluble : récepteur membranaire.' }
  ]);

  add('e-b1d-thyroide', [
    { t: 'qcm', q: 'Mme A., 38 ans, a perdu 6 kg malgré un bon appétit, transpire, a des palpitations et un goitre. Les anticorps anti-récepteur de la TSH sont positifs. Quel diagnostic ?', c: ['Thyroïdite de Hashimoto', 'Maladie de Basedow', 'Nodule toxique', 'Hypothyroïdie centrale'], r: 1, e: 'Hypermétabolisme chez une femme de 30-50 ans + anticorps anti-récepteur de la TSH, spécifiques de Basedow. Hashimoto donne une hypothyroïdie avec anticorps anti-peroxydase.' },
    { t: 'qcm', q: 'Mme L., 62 ans, se plaint de fatigue, de frilosité nouvelle, de constipation et a pris 3 kg en mangeant moins. Quel dosage fait-on en premier ?', c: ['La TSH', 'Les anticorps anti-récepteur de la TSH', 'La scintigraphie', 'La T3 seule'], r: 0, e: 'TSH = dépistage ; TSH + T4L confirment ; les anticorps cherchent la cause ensuite.' },
    { t: 'multi', q: 'Chez la même patiente, l’hypothyroïdie est confirmée. Quels anticorps et quelle cause sont les plus probables ?', c: ['Anticorps anti-thyroperoxydase', 'Thyroïdite de Hashimoto', 'Anticorps anti-récepteur de la TSH', 'Maladie de Basedow', 'Destruction auto-immune irréversible de la glande'], r: [0, 1, 4], e: 'Hashimoto : thyroïdite destructrice, anticorps anti-peroxydase, femme > 50 ans.' },
    { t: 'qcm', q: 'M. C., 78 ans, sous amiodarone depuis 2 ans, maigrit, ne mange plus, est déprimé et fait une FA rapide. Que suspectes-tu ?', c: ['Une hypothyroïdie par carence en iode', 'Une hyperthyroïdie par surcharge iodée, forme sournoise du sujet âgé', 'Une maladie de Basedow typique', 'Un simple vieillissement'], r: 1, e: 'L’amiodarone apporte beaucoup d’iode ; chez le sujet âgé, l’hyperthyroïdie se présente par anorexie, cachexie, dépression et troubles du rythme.' },
    { t: 'qcm', q: 'Chez ce patient, que prévoit le cours ?', c: ['Augmenter l’amiodarone', 'Arrêt de l’amiodarone, renutrition et surveillance cardiaque et générale', 'Abstention, c’est toujours bref', 'Lévothyroxine'], r: 1, e: 'L’abstention concerne les surcharges par produits de contraste, souvent brèves ; celle de l’amiodarone est persistante et grave.' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur la maladie de Basedow est FAUSSE ?', c: ['C’est une maladie auto-immune', 'Les anticorps stimulent en permanence le récepteur de la TSH', 'Elle peut toucher des cibles hors de la thyroïde (yeux)', 'Elle est due à des anticorps anti-peroxydase qui détruisent la glande'], r: 3, e: 'Anti-peroxydase et destruction = Hashimoto.' },
    { t: 'multi', q: 'Quels signes orientent vers une HYPOthyroïdie plutôt qu’une hyperthyroïdie ?', c: ['Voix rauque', 'Perte de la queue des sourcils', 'Main moite', 'Syndrome du canal carpien', 'Tremblement fin des extrémités'], r: [0, 1, 3], e: 'Main moite et tremblement fin = hyperthyroïdie. Voix rauque (myxœdème du larynx) et canal carpien (infiltration) = hypothyroïdie.' },
    { t: 'qcm', q: 'Une patiente traitée par lévothyroxine depuis 3 ans change de traitement pour un pansement gastrique et perd 10 kg. Que faut-il faire ?', c: ['Attendre le contrôle annuel prévu', 'Recontrôler la TSH, car un changement digestif, de poids ou de médicament justifie une surveillance', 'Arrêter la lévothyroxine', 'Doubler la dose sans contrôle'], r: 1, e: 'Le cours précise de surveiller en cas de modification digestive, de poids ou de médicaments.' },
    { t: 'qcm', q: 'Un patient sous antithyroïdiens de synthèse a une angine fébrile. Quel examen est prioritaire d’après la surveillance du cours ?', c: ['La NFS', 'La scintigraphie', 'La T3', 'L’échographie thyroïdienne'], r: 0, e: 'Sous ATS on surveille la NFS (et les enzymes hépatiques) : une infection doit faire contrôler les globules blancs.' },
    { t: 'qcm', q: 'Après un traitement par iode radioactif (131I), quelle complication à distance faut-il dépister ?', c: ['Une hypothyroïdie', 'Un diabète', 'Une hyperkaliémie', 'Une insuffisance surrénale'], r: 0, e: 'Hypothyroïdie secondaire fréquente après chirurgie ou 131I : dosages hormonaux annuels.' },
    { t: 'multi', q: 'Quelles causes peuvent donner une HYPERthyroïdie selon le cours ?', c: ['Surdosage en lévothyroxine', 'Nodule unique toxique', 'Goitre multihétéronodulaire', 'Thyroïdite de Hashimoto', 'Prise cachée d’hormones thyroïdiennes'], r: [0, 1, 2, 4], e: 'Hashimoto est une cause d’hypothyroïdie.' },
    { t: 'qcm', q: 'Quel est le traitement habituel d’un goitre multihétéronodulaire toxique ?', c: ['Une chirurgie sélective du nodule', 'Une thyroïdectomie totale en général', 'Une abstention', 'La lévothyroxine seule'], r: 1, e: 'Nodule unique = chirurgie sélective ; nodules multiples = thyroïdectomie totale en général.' },
    { t: 'qcm', q: 'Pourquoi la femme enceinte doit-elle augmenter ses apports en iode ?', c: ['Parce que l’iode est le facteur limitant de la synthèse des hormones thyroïdiennes', 'Pour éviter un diabète', 'Pour freiner la TSH', 'Pour traiter une maladie de Basedow'], r: 0, e: 'Les besoins augmentent pendant la grossesse.' },
    { t: 'qcm', q: 'Les hormones thyroïdiennes augmentent la fréquence et la contractilité cardiaques. Quelle conséquence clinique en découle dans l’hyperthyroïdie ?', c: ['Bradycardie et hypotension', 'Tachycardie, palpitations, risque de FA et de décompensation cardiaque', 'Un bloc auriculo-ventriculaire', 'Hypertrophie de la prostate'], r: 1, e: 'Lien mécanisme → signe : effet β-stimulant et hausse du débit.' },
    { t: 'qcm', q: 'Pourquoi la thyroïde se prête-t-elle bien au diagnostic clinique ?', c: ['C’est une glande antérieure du cou, facile à palper et à voir à l’échographie', 'Elle est dans le thorax', 'Elle n’est pas vascularisée', 'Elle se voit à la radio du crâne'], r: 0, e: 'Les anomalies morphologiques sont aisément détectables à l’examen et à l’échographie.' },
    { t: 'multi', q: 'Quel suivi correspond à une hypothyroïdie commune bien équilibrée sous lévothyroxine ?', c: ['TSH à 6 semaines après le début', 'Puis TSH annuelle', 'Scintigraphie annuelle', 'NFS mensuelle', 'Contrôle si changement de poids ou de médicaments'], r: [0, 1, 4], e: 'La NFS concerne les antithyroïdiens de synthèse.' },
    { t: 'qcm', q: 'Laquelle de ces associations signe / mécanisme est juste ?', c: ['Thermophobie → hypométabolisme', 'Constipation → hypermétabolisme', 'Amaigrissement avec appétit conservé → catabolisme de l’hyperthyroïdie', 'Bradycardie → hyperthyroïdie'], r: 2, e: 'Les trois autres sont inversées.' }
  ]);

  add('e-b1d-diabete-dt2', [
    { t: 'qcm', q: 'M. Martin, 52 ans, découvre un DT2 avec une glycémie à jeun de 1,42 puis 1,51 g/L. Que fait-on au diagnostic ?', c: ['Metformine d’emblée', 'Modifications du mode de vie et réévaluation à 3 mois', 'Insuline basale', 'Sulfamide hypoglycémiant'], r: 1, e: 'Le médicament d’emblée est réservé au diabète très déséquilibré (par exemple > 3 g/L).' },
    { t: 'multi', q: 'Bilan à 3 mois : glycémie 1,58 g/L, HbA1c 7,9 %, DFG 85 mL/min, kaliémie 4,2 mmol/L, microalbuminurie/créatininurie 1,8 mg/mmol. Quelles valeurs sont anormales ?', c: ['Glycémie à jeun', 'HbA1c', 'DFG', 'Kaliémie', 'Rapport microalbuminurie/créatininurie'], r: [0, 1], e: 'DFG > 60, kaliémie entre 3,5 et 5, rapport < 3 : bilan rénal normal, la metformine est possible.' },
    { t: 'qcm', q: 'Pourquoi le bilan rénal normal de M. Martin est-il important avant la metformine ?', c: ['Parce que la metformine est éliminée par le rein et s’accumule en cas d’insuffisance rénale (acidose lactique)', 'Parce que la metformine abîme le foie', 'Parce que la metformine fait monter la kaliémie', 'Parce que la metformine fait chuter le DFG chez tous les patients'], r: 0, e: 'Insuffisance rénale → accumulation → acidose lactique.' },
    { t: 'qcm', q: 'Un an plus tard, sous metformine + gliclazide, M. Martin saute son petit-déjeuner et fait un malaise à 11 h 30 (0,52 g/L, conscient). Quel médicament est le principal responsable ?', c: ['La metformine', 'Le gliclazide (sulfamide hypoglycémiant)', 'Les deux de façon égale', 'Le régime alimentaire'], r: 1, e: 'Le sulfamide fait baisser la glycémie même sans repas ; la metformine seule ne donne pas d’hypoglycémie.' },
    { t: 'qcm', q: 'Après 15 g de sucre, la glycémie de contrôle à 15 min est à 0,60 g/L. Que fais-tu ?', c: ['Tu donnes de l’insuline', 'Tu redonnes 15 g de sucre rapide et recontrôles', 'Tu arrêtes la surveillance', 'Tu attends le déjeuner'], r: 1, e: 'Répéter si l’hypoglycémie persiste, puis prévenir la récidive par une collation (sucres lents).' },
    { t: 'qcm', q: 'Laquelle de ces conduites face à une hypoglycémie est FAUSSE ?', c: ['Patient conscient : 15 g de glucides rapides', 'Contrôle de la glycémie à 15 minutes', 'Patient inconscient : faire boire du jus sucré à petites gorgées', 'Patient inconscient : glucagon ou glucose injectable selon le protocole'], r: 2, e: 'Jamais rien par la bouche chez une personne inconsciente (risque de fausse route).' },
    { t: 'multi', q: 'Laquelle ou lesquelles de ces quantités correspondent à environ 15 g de sucre rapide selon le cours ?', c: ['3 morceaux de sucre', '150 mL de jus de fruits', '1 morceau de sucre', '500 mL de jus', '6 morceaux de sucre'], r: [0, 1], e: '' },
    { t: 'qcm', q: 'M. Martin a la grippe : 3 jours de fièvre, soif intense, polyurie, perte de 2 kg, glycémie 3,40 g/L. Quelle est la priorité ?', c: ['Donner 15 g de sucre', 'Rechercher les cétones, faire boire, appliquer le protocole et prévenir le médecin', 'Arrêter tous les traitements', 'Attendre la fin de la grippe'], r: 1, e: 'Hyperglycémie déclenchée par l’infection ; cétones à rechercher car glycémie > 2,5 g/L.' },
    { t: 'num', q: 'Protocole de rattrapage du cas : combien d’unités d’insuline rapide pour une glycémie de 3,40 g/L ?', r: 6, u: 'UI', e: '> 3 g/L : 6 UI (et recherche de cétones car > 2,5 g/L).' },
    { t: 'num', q: 'Même protocole : combien d’unités pour une glycémie de 2,2 g/L ?', r: 2, u: 'UI', e: 'Entre 2 et 2,5 g/L : 2 UI ; pas de recherche de cétones obligatoire (< 2,5 g/L).' },
    { t: 'qcm', q: 'Les cétones capillaires sont à 1,2 mmol/L. Qu’en conclus-tu ?', c: ['Valeur normale', 'Insulinopénie : avis médical urgent', 'Hypoglycémie', 'Surdosage en metformine'], r: 1, e: 'Présence ≥ 0,6 mmol/L = le corps manque d’insuline et brûle ses graisses.' },
    { t: 'qcm', q: 'Quelle différence d’installation distingue hypo- et hyperglycémie ?', c: ['Hypo brutale (minutes), hyper progressive (jours)', 'Hypo progressive, hyper brutale', 'Les deux brutales', 'Les deux progressives'], r: 0, e: '' },
    { t: 'qcm', q: 'M. Bernard (sous basal-bolus) a fait le double de sa dose d’insuline rapide ; à 14 h il transpire et tremble (0,48 g/L), conscient. Laquelle de ces actions n’est PAS indiquée ?', c: ['Alerter l’équipe', 'Donner 15 g de glucides rapides', 'Recontrôler à 15 minutes', 'Injecter sa prochaine insuline rapide plus tôt'], r: 3, e: 'On resucre, on recontrôle, on prévient la récidive ; on n’injecte pas d’insuline.' },
    { t: 'qcm', q: 'Pourquoi l’oubli d’insuline lente expose-t-il moins à l’acidocétose chez M. Bernard que chez un diabétique de type 1 ?', c: ['Parce qu’en type 2 il reste une sécrétion d’insuline : le risque d’acidocétose est faible', 'Parce que la glargine n’agit pas', 'Parce que le type 2 n’a jamais d’hyperglycémie', 'Parce que la metformine remplace l’insuline'], r: 0, e: 'Le type 1 est insulinopénique : risque d’acidocétose.' },
    { t: 'multi', q: 'Quels conseils de prise donnes-tu pour le sémaglutide ?', c: ['1 injection par semaine à horaire fixe', 'Alterner les sites d’injection', 'Nausées possibles', 'Prendre à chaque repas', 'Diminue l’appétit, perte de poids possible'], r: [0, 1, 2, 4], e: '' },
    { t: 'qcm', q: 'Quelle mesure ne fait PAS partie des modifications thérapeutiques du mode de vie du cours ?', c: ['Repas réguliers avec moins de sucres rapides', 'Au moins 150 min d’activité modérée par semaine', 'Régime strict très restrictif', 'Perte de 5 à 10 % du poids si surpoids'], r: 2, e: 'Le cours précise « jamais de régime strict ».' },
    { t: 'qcm', q: 'Quel autre indicateur de suivi le cours propose-t-il à côté de l’HbA1c ?', c: ['Le temps dans la cible (> 70 %)', 'La glycémie postprandiale annuelle', 'Le poids seul', 'La kaliémie'], r: 0, e: '' },
    { t: 'qcm', q: 'Un patient diabétique devient soudain agressif et incohérent dans le service. Quel est le premier réflexe ?', c: ['Appeler le psychiatre', 'Mesurer la glycémie capillaire', 'Lui donner un anxiolytique', 'Le laisser se calmer'], r: 1, e: 'Tout comportement anormal ou signe neurologique chez un diabétique impose une glycémie.' }
  ]);

  add('e-b1d-antidiabetiques', [
    { t: 'qcm', q: 'Un patient reçoit une insuline humaine rapide. Quand faut-il l’injecter par rapport au repas ?', c: ['Au moment du repas', '10 à 15 min avant le repas', '1 h après le repas', 'Au coucher'], r: 1, e: 'Insuline humaine rapide : active en 30 min ; l’analogue rapide (actif en 15 min) se fait au moment du repas.' },
    { t: 'qcm', q: 'Laquelle de ces associations insuline / durée d’action est FAUSSE ?', c: ['Analogue rapide : 2 à 5 h', 'Insuline humaine rapide : 4 à 6 h', 'NPH : 12 h', 'Analogue lent : 6 h'], r: 3, e: 'L’analogue lent (Lantus, Levemir) dure 24 h.' },
    { t: 'multi', q: 'Mme S., sous insuline depuis 10 ans, a des glycémies très instables. Tu découvres une zone indurée sur le ventre où elle pique toujours. Quelles affirmations sont justes ?', c: ['Il s’agit probablement d’une lipodystrophie', 'Elle est due aux injections répétées au même site', 'Elle peut perturber l’absorption de l’insuline', 'Il faut rééduquer à la rotation des sites', 'C’est une allergie grave à l’insuline'], r: [0, 1, 2, 3], e: 'Le cours rappelle que délais et durées dépendent du site d’injection ; la lipodystrophie se prévient par la rotation.' },
    { t: 'qcm', q: 'Pourquoi l’insuline NPH ne doit-elle jamais être injectée en IV ?', c: ['C’est une suspension (insuline + protamine + zinc)', 'Elle agit trop lentement', 'Elle est trop concentrée', 'Elle est hydrosoluble'], r: 0, e: 'Suspension = voie SC exclusivement.' },
    { t: 'qcm', q: 'Un patient sous gliclazide reçoit un AINS et un bêtabloquant. Quel risque surveilles-tu ?', c: ['Une hyperglycémie', 'Une hypoglycémie', 'Une acidose lactique', 'Une hyperkaliémie'], r: 1, e: 'Interactions : bêtabloquants, AINS, IEC majorent le risque d’hypoglycémie des sulfamides.' },
    { t: 'qcm', q: 'Un patient sous insuline débute une corticothérapie. Quelle conséquence attends-tu ?', c: ['Une baisse des glycémies', 'Une hausse des glycémies (effet de l’insuline réduit)', 'Une hypoglycémie retardée', 'Une acidose lactique'], r: 1, e: 'Les corticoïdes réduisent l’effet hypoglycémiant.' },
    { t: 'multi', q: 'Quelles classes exposent le plus aux hypoglycémies ?', c: ['Insulines', 'Sulfamides hypoglycémiants', 'Glinides', 'Metformine seule', 'Glifozines seules'], r: [0, 1, 2], e: 'Metformine et glifozines seules ne donnent pas d’hypoglycémie.' },
    { t: 'qcm', q: 'Mme N., 80 ans, sous metformine + vildagliptine, a des vomissements depuis 5 jours, des douleurs abdominales, une créatinine à 220 µmol/L, des lactates à 15 mmol/L. Quel est le mécanisme ?', c: ['Hypoglycémie due à la vildagliptine', 'Surdosage en metformine lié à une insuffisance rénale aiguë, avec acidose lactique', 'Pancréatite due à la metformine', 'Acidocétose due à une glifozine'], r: 1, e: 'Cas du cours : insuffisance rénale aiguë → accumulation de metformine (39 mg/L) → acidose lactique.' },
    { t: 'multi', q: 'Laquelle ou lesquelles de ces situations imposent d’arrêter temporairement la metformine ?', c: ['Anesthésie', 'Scanner avec produit de contraste iodé', 'Insuffisance rénale sévère', 'Repas un peu plus léger', 'Prise de paracétamol'], r: [0, 1, 2], e: 'Reprise 48 h après le contraste iodé, avec contrôle de la fonction rénale.' },
    { t: 'qcm', q: 'Un patient prend du répaglinide et ne déjeune pas ce midi. Que lui dis-tu ?', c: ['Prendre quand même le comprimé', 'Pas de repas, pas de prise', 'Doubler la dose du soir', 'Prendre du sucre à la place'], r: 1, e: 'Glinide : 15 à 30 min avant le repas, jamais sans repas.' },
    { t: 'qcm', q: 'Pourquoi les glifozines exposent-elles aux infections urogénitales ?', c: ['Elles augmentent l’élimination urinaire du glucose', 'Elles diminuent l’immunité', 'Elles assèchent la peau', 'Elles provoquent une rétention d’urine'], r: 0, e: 'Lien mécanisme → effet indésirable : glucose dans les urines.' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur les incrétinomimétiques est FAUSSE ?', c: ['Ils stimulent la sécrétion d’insuline de façon dépendante de la glycémie', 'Seuls, ils ne donnent pas d’hypoglycémie', 'Ils peuvent donner des pancréatites', 'Associés à un sulfamide, ils diminuent le risque d’hypoglycémie'], r: 3, e: 'L’association avec un insulinosécréteur majore le risque d’hypoglycémie.' },
    { t: 'multi', q: 'Quels effets indésirables sont décrits avec les inhibiteurs des α-glucosidases (acarbose) ?', c: ['Flatulences', 'Diarrhée', 'Hausse des transaminases', 'Hypoglycémie sévère fréquente', 'Occlusions intestinales'], r: [0, 1, 2, 4], e: 'Contre-indiqués en cas d’antécédent d’occlusion ou de maladie digestive chronique.' },
    { t: 'qcm', q: 'Une femme enceinte a un diabète de type 2 traité par metformine. Que prévoit le cours ?', c: ['Poursuivre la metformine', 'Passer à l’insuline : les antidiabétiques oraux sont contre-indiqués pendant la grossesse', 'Passer à un sulfamide', 'Arrêter tout traitement'], r: 1, e: 'Le DT2 de la femme enceinte est une indication de l’insuline.' },
    { t: 'qcm', q: 'Dans le DT2, quelle bithérapie le cours cite-t-il en exemple après échec de la metformine seule ?', c: ['Metformine + sulfamide hypoglycémiant', 'Metformine + corticoïde', 'Glinide + sulfamide', 'Insuline + glinide'], r: 0, e: 'Puis trithérapie ou insuline si l’objectif n’est pas atteint.' },
    { t: 'qcm', q: 'Comparaison type 1 / type 2 : laquelle de ces affirmations est juste ?', c: ['Type 1 : complications souvent présentes au diagnostic', 'Type 2 : complications souvent présentes au diagnostic, beaucoup de patients non diagnostiqués', 'Type 2 : destruction auto-immune des cellules β', 'Type 1 : surtout après 40 ans en surpoids'], r: 1, e: 'Le type 2 est longtemps silencieux.' },
    { t: 'qcm', q: 'Avant ouverture, où conserve-t-on les stylos d’insuline ?', c: ['À température ambiante', 'Au réfrigérateur', 'Au congélateur', 'Au congélateur pour la conserver plus longtemps'], r: 1, e: 'Puis à température ambiante (< 25 °C) une fois entamés.' },
    { t: 'num', q: 'D’après le cours, combien de mg de metformine apportent 700 mg de metformine embonate (Stagid) ?', r: 280, u: 'mg', e: '700 mg d’embonate = 280 mg de metformine : pas d’équivalence de dose entre les sels.' }
  ]);

  add('e-b1d-genetique-t21', [
    { t: 'qcm', q: 'Quelle formule de caryotype correspond à une trisomie 21 libre chez un garçon ?', c: ['46,XY', '47,XY,+21', '45,XY,der(14;21)', '47,XXY'], r: 1, e: '47,XXY = syndrome de Klinefelter.' },
    { t: 'qcm', q: 'Un parent a le caryotype 45,XX,der(14;21) et est en bonne santé. Que signifie-t-il ?', c: ['Elle est porteuse saine d’une translocation robertsonienne équilibrée, avec un risque de trisomie 21 pour ses enfants', 'Elle a une trisomie 21', 'Elle a une monosomie grave', 'Il n’y a aucun risque pour la descendance'], r: 0, e: 'Translocation équilibrée = porteur sain ; héritée par l’enfant de façon déséquilibrée, elle donne une T21 (risque de récidive +++).' },
    { t: 'multi', q: 'Quelles trisomies sont viables d’après le cours ?', c: ['Trisomie 13', 'Trisomie 18', 'Trisomie 21', 'Trisomie 8 en mosaïque', 'Trisomie 1 homogène'], r: [0, 1, 2, 3], e: 'Aussi trisomie 9 en mosaïque et les trisomies des gonosomes.' },
    { t: 'qcm', q: 'Laquelle de ces associations est FAUSSE ?', c: ['XXY : syndrome de Klinefelter', 'XYY : syndrome de Jacob', 'Trisomie X : syndrome triple X', 'Trisomie 21 : 1re anomalie découverte en 1990'], r: 3, e: 'La trisomie 21 a été découverte en 1959.' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur la méiose est FAUSSE ?', c: ['La méiose I sépare les paires de chromosomes', 'La méiose II sépare les chromatides sœurs', 'Elle produit 4 cellules haploïdes', 'Elle produit des cellules génétiquement identiques à la cellule mère'], r: 3, e: 'C’est la mitose qui donne des cellules identiques.' },
    { t: 'qcm', q: 'Pourquoi deux frères non jumeaux ne sont-ils jamais génétiquement identiques ?', c: ['À cause du brassage de la méiose (crossing-over et répartition des chromosomes)', 'À cause de la mitose', 'Parce que l’ADN change après la naissance', 'Parce qu’ils n’ont pas le même nombre de chromosomes'], r: 0, e: 'Chaque gamète contient un assortiment unique.' },
    { t: 'qcm', q: 'Dans l’ARN messager, quelle base remplace la thymine ?', c: ['L’adénine', 'L’uracile', 'La cytosine', 'La guanine'], r: 1, e: '« Le nucléotide T devient U » lors de la transcription.' },
    { t: 'qcm', q: 'Comment appelle-t-on l’étape de maturation des ARNm primaires ?', c: ['La traduction', 'L’épissage', 'La méiose', 'La fécondation'], r: 1, e: '' },
    { t: 'multi', q: 'Quels marqueurs sériques du 1er trimestre sont utilisés pour le dépistage de la T21 ?', c: ['βHCG libre', 'PAPP-A', 'αFP', 'Œstriol non conjugué', 'TSH'], r: [0, 1], e: 'αFP et œstriol sont des marqueurs du 2e trimestre.' },
    { t: 'qcm', q: 'Une femme enceinte découvre tardivement sa grossesse et a dépassé 14 SA. Quel dépistage reste possible selon le cours ?', c: ['Le dépistage combiné du 1er trimestre', 'Les marqueurs sériques du 2e trimestre', 'Une amniocentèse d’emblée sans dépistage', 'La clarté nucale'], r: 1, e: 'La clarté nucale se mesure entre 11 SA et 13 SA + 6 j.' },
    { t: 'qcm', q: 'Le DPNI est positif. Quelle est la suite ?', c: ['Annonce du diagnostic de T21', 'Confirmation par un caryotype fœtal (prélèvement invasif)', 'Refaire un DPNI dans un an', 'Échographie seule'], r: 1, e: 'Le DPNI reste un dépistage.' },
    { t: 'qcm', q: 'Quelle technique donne un résultat plus rapide que le caryotype mais sans renseigner la structure de l’anomalie ?', c: ['La FISH interphasique (13, 18, 21, X, Y)', 'Le DPNI', 'L’échographie', 'La PAPP-A'], r: 0, e: '' },
    { t: 'multi', q: 'Quels signes échographiques peuvent faire évoquer une T21 ?', c: ['Clarté nucale augmentée', 'Hypoplasie des os propres du nez', 'Os longs courts', 'Canal atrio-ventriculaire', 'Polyhydramnios isolé'], r: [0, 1, 2, 3], e: 'Aussi : hyperéchogénicité intestinale ou rénale, RCIU.' },
    { t: 'multi', q: 'Un enfant de 6 ans porteur de T21 a des otites à répétition. Quels risques le cours relie-t-il ?', c: ['Trompes d’Eustache étroites', 'Surdité de transmission', 'Surdité neurosensorielle possible par anomalie de l’oreille interne', 'Cataracte congénitale obligatoire', 'Glaucome systématique'], r: [0, 1, 2], e: 'Glaucome et cataracte sont plus fréquents, pas obligatoires.' },
    { t: 'qcm', q: 'À 60 ans, quelle proportion des personnes porteuses de T21 a une démence selon le cours ?', c: ['5 à 13 %', '20 %', '50 à 70 %', '100 %'], r: 2, e: '5 à 13 % correspond à l’épilepsie.' },
    { t: 'qcm', q: 'Quelle trisomie 21 a le plus fort risque de récidive dans une même famille ?', c: ['Libre homogène', 'Mosaïque de novo', 'Translocation robertsonienne héritée d’un parent porteur', 'Elles ont toutes le même risque'], r: 2, e: '' },
    { t: 'qcm', q: 'Pourquoi le nombre de grossesses avec T21 a-t-il augmenté entre 1980 et 2004 ?', c: ['Parce que l’âge maternel moyen a augmenté (26 → 30 ans)', 'Parce que le dépistage a disparu', 'À cause du tabac', 'À cause de l’âge paternel uniquement'], r: 0, e: 'Le risque augmente avec l’âge maternel ; les naissances ont baissé grâce au dépistage.' }
  ]);

  add('e-b1d-drepano-muco', [
    { t: 'qcm', q: 'Un enfant est hétérozygote composite S/β0. Qu’est-ce que cela signifie ?', c: ['Il est porteur sain', 'Il est malade : un variant S sur un allèle et un autre variant pathogène sur l’autre', 'Il a deux variants S', 'Il n’a pas de variant'], r: 1, e: 'Homozygote S/S = forme la plus sévère ; hétérozygote composite = forme souvent moins sévère ; un seul variant = trait drépanocytaire.' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur le « trait drépanocytaire » est juste ?', c: ['C’est un malade homozygote S/S', 'C’est un porteur sain d’un seul variant S', 'C’est une forme sévère', 'C’est une infection'], r: 1, e: '' },
    { t: 'qcm', q: 'Pourquoi la prévalence de la drépanocytose est-elle corrélée à celle du paludisme ?', c: ['Le cours le constate sans détailler le mécanisme : la maladie est plus fréquente dans les régions où le paludisme l’est', 'Le paludisme cause la drépanocytose', 'La drépanocytose est transmise par le moustique', 'La drépanocytose rend sensible au paludisme'], r: 0, e: 'Le cours mentionne seulement cette corrélation géographique.' },
    { t: 'qcm', q: 'Pierre, 4 ans, drépanocytaire, a une fièvre, une pâleur brutale et un ventre douloureux avec grosse rate. Que suspectes-tu ?', c: ['Une crise vaso-occlusive simple', 'Une séquestration splénique avec anémie aiguë', 'Une mucoviscidose', 'Une otite'], r: 1, e: 'Augmentation douloureuse de la rate et baisse de l’hémoglobine.' },
    { t: 'qcm', q: 'Pourquoi les drépanocytaires sont-ils plus sensibles aux infections ?', c: ['À cause de la dysfonction de la rate et des dommages tissulaires', 'À cause d’un excès de globules blancs', 'À cause de l’hydroxyurée uniquement', 'À cause de la transfusion systématique'], r: 0, e: 'D’où vaccination élargie et pénicilline préventive.' },
    { t: 'qcm', q: 'Un drépanocytaire infecté par le parvovirus B19 risque…', c: ['une crise aplasique', 'une polyglobulie', 'une hyperkaliémie', 'une hypothyroïdie'], r: 0, e: '' },
    { t: 'multi', q: 'Quels éléments biologiques évoquent une drépanocytose ?', c: ['Hémoglobine basse', 'Globules rouges falciformes', 'Présence d’Hb S', 'Hb A diminuée ou absente', 'Hb A > 97 %'], r: [0, 1, 2, 3], e: 'Hb A > 97 % est le profil normal de l’adulte.' },
    { t: 'qcm', q: 'Laquelle de ces mesures n’est PAS un traitement de la drépanocytose cité dans le cours ?', c: ['Hydroxyurée', 'Acide folique', 'Pénicilline préventive', 'Extraits pancréatiques'], r: 3, e: 'Les extraits pancréatiques concernent la mucoviscidose.' },
    { t: 'multi', q: 'Comparaison : quelles affirmations sont justes ?', c: ['Drépanocytose : gène HBB, chromosome 11', 'Mucoviscidose : gène CFTR, chromosome 7', 'Les deux sont autosomiques récessives', 'La mucoviscidose est la maladie génétique la plus fréquente en France', 'Les deux ont un dépistage néonatal sur buvard'], r: [0, 1, 2, 4], e: 'La plus fréquente est la drépanocytose.' },
    { t: 'qcm', q: 'Un nouveau-né a une TIR élevée et un seul variant CFTR retrouvé sur le kit. Que prévoit le cours ?', c: ['Exclure la maladie', 'Rechercher une seconde variation rare par séquençage complet (NGS) et faire un test de la sueur', 'Commencer une greffe', 'Refaire la TIR à 10 ans'], r: 1, e: 'Le séquençage complet sert si forte suspicion avec une seule variation, ou si origine non caucasienne.' },
    { t: 'qcm', q: 'Pourquoi un patient atteint de mucoviscidose doit-il saler davantage son alimentation, surtout l’été ?', c: ['Sa sueur est anormale et il perd du sel : risque de déshydratation à la chaleur et à l’effort', 'Le sel fluidifie le mucus bronchique directement', 'Pour lutter contre l’hypertension', 'Pour augmenter la sécrétion d’insuline'], r: 0, e: 'Lien mécanisme (canal chlore) → perte de sel → conseil.' },
    { t: 'qcm', q: 'Un adulte consulte pour infertilité et sinusite chronique ; on découvre deux variants CFTR. Ce tableau est…', c: ['incompatible avec une mucoviscidose', 'compatible : l’expression de la mucoviscidose est variable selon les variants', 'une drépanocytose', 'une trisomie 21'], r: 1, e: 'Infertilité masculine et encombrement rhinosinusien font partie des signes.' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur les modulateurs de CFTR est FAUSSE ?', c: ['Ils ciblent la cause de la maladie', 'Les correcteurs aident la protéine à rejoindre la membrane', 'Les potentiateurs améliorent son fonctionnement', 'Ils sont prescrits à tous, quel que soit le génotype'], r: 3, e: 'L’indication dépend de l’âge et des variants portés.' },
    { t: 'qcm', q: 'Où se fait le dépistage néonatal de la mucoviscidose, et quand ?', c: ['En maternité à J3', 'Au domicile à 1 mois', 'En maternité à J10, par le test de la sueur', 'En prénatal uniquement'], r: 0, e: '' },
    { t: 'qcm', q: 'Avant de rechercher des variants CFTR après une TIR élevée, qu’est-il obligatoire d’obtenir ?', c: ['Le consentement parental', 'Un scanner', 'Une prise de sang des grands-parents', 'Un test de la sueur préalable chez les parents'], r: 0, e: '' },
    { t: 'qcm', q: 'Comment a évolué la survie médiane dans la mucoviscidose avec les nouveaux traitements ?', c: ['De 20 à 30 ans', 'De 36 ans (2006) à 53 ans (2021)', 'De 54 à 80 ans', 'De 53 ans à 60 ans'], r: 1, e: '54 ans est l’espérance de vie citée pour la drépanocytose.' },
    { t: 'num', q: 'Dans la mucoviscidose, environ combien de personnes sur 100 sont porteuses saines (1 sur 34) ? Arrondis à l’entier.', r: 3, u: '%', e: '1/34 ≈ 3 % de la population.' }
  ]);

  add('e-b1d-urinaire-genital', [
    { t: 'qcm', q: 'M. P., 76 ans, opéré hier, sous morphine, n’a pas uriné depuis 10 h ; il est agité et une masse sus-pubienne douloureuse est palpable. Que suspectes-tu ?', c: ['Une anurie par insuffisance rénale', 'Une rétention aiguë d’urine (globe vésical)', 'Une polyurie', 'Une infection urinaire simple'], r: 1, e: 'Globe palpable = la vessie est pleine : ce n’est pas une anurie (le rein produit). Morphine et prostate favorisent la rétention.' },
    { t: 'qcm', q: 'Quelle différence fondamentale entre anurie et rétention aiguë d’urine ?', c: ['Dans l’anurie la vessie est vide ; dans la rétention la vessie est pleine mais ne se vide pas', 'Ce sont des synonymes', 'L’anurie est toujours douloureuse', 'La rétention signe une insuffisance rénale'], r: 0, e: 'D’où l’importance de rechercher un globe.' },
    { t: 'num', q: 'Patient de 70 kg : en dessous de quelle diurèse horaire (en mL/h) parle-t-on d’oligurie selon le critère de 0,5 mL/kg/h ?', r: 35, u: 'mL/h', e: '0,5 × 70 = 35 mL/h pendant au moins 6 h.' },
    { t: 'qcm', q: 'Une diurèse de 350 mL sur 24 h correspond à…', c: ['une diurèse normale', 'une oligurie', 'une anurie', 'une polyurie'], r: 1, e: 'Oligurie < 500 mL ; anurie < 100 mL.' },
    { t: 'qcm', q: 'Une diurèse de 80 mL sur 24 h correspond à…', c: ['une oligurie', 'une anurie', 'une diurèse normale', 'une rétention'], r: 1, e: '< 100 mL/24 h.' },
    { t: 'qcm', q: 'La pression artérielle d’un patient chute. Que libèrent les cellules juxtaglomérulaires ?', c: ['De l’EPO', 'De la rénine', 'De l’ADH', 'Du calcitriol'], r: 1, e: 'La cascade rénine-angiotensine-aldostérone restaure la PA et le volume.' },
    { t: 'qcm', q: 'Un insuffisant rénal chronique a une anémie. Quel mécanisme du cours l’explique ?', c: ['Le rein produit moins d’EPO', 'Le rein produit trop de rénine', 'Le rein ne filtre plus le fer', 'L’ADH détruit les globules rouges'], r: 0, e: 'L’EPO, surtout produite par le rein, stimule la moelle.' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur l’aldostérone est FAUSSE ?', c: ['Elle est produite par le cortex surrénalien', 'Elle augmente la réabsorption du sodium', 'Elle favorise la sécrétion du potassium', 'Elle est fabriquée par l’hypothalamus'], r: 3, e: 'C’est l’ADH qui est fabriquée par l’hypothalamus.' },
    { t: 'multi', q: 'Quelles affirmations sur la vessie sont justes ?', c: ['Le trigone est peu extensible et très sensible', 'Le trajet oblique des uretères crée une valve anti-reflux', 'L’urothélium est imperméable à l’urine', 'Le détrusor est un muscle strié volontaire', 'Pleine, elle devient palpable au-dessus du pubis'], r: [0, 1, 2, 4], e: 'Le détrusor est fait de fibres musculaires lisses.' },
    { t: 'qcm', q: 'Pendant la phase de remplissage vésical, quel est l’état du détrusor et du sphincter externe ?', c: ['Détrusor contracté, sphincter relâché', 'Détrusor relâché (sympathique), sphincter externe contracté (nerf pudendal)', 'Les deux relâchés', 'Les deux contractés par le parasympathique'], r: 1, e: 'La miction inverse : détrusor contracté (parasympathique), sphincter relâché.' },
    { t: 'qcm', q: 'Quelle structure permet de différer volontairement la miction ?', c: ['Le cortex cérébral', 'Le trigone', 'Le rein', 'L’uretère'], r: 0, e: 'Le centre pontique coordonne ; le cortex autorise ou diffère.' },
    { t: 'qcm', q: 'Lors d’un sondage vésical chez l’homme, quelle portion de l’urètre traverse le sphincter et les muscles du périnée ?', c: ['L’urètre prostatique', 'L’urètre membraneux', 'L’urètre spongieux', 'Le col vésical'], r: 1, e: 'C’est la partie la plus courte.' },
    { t: 'multi', q: 'Une bandelette urinaire montre des leucocytes et des nitrites. Quelles conclusions sont justes ?', c: ['Ces éléments sont absents d’une urine normale', 'Ils sont recherchés en cas de suspicion d’infection', 'Ils sont normaux le matin', 'Il faut transmettre le résultat', 'Ils prouvent une insuffisance rénale'], r: [0, 1, 3], e: '' },
    { t: 'qcm', q: 'Quel rôle a l’anse de Henlé ?', c: ['Filtrer le plasma', 'Créer le gradient osmotique de la médullaire', 'Fabriquer l’EPO', 'Stocker l’urine'], r: 1, e: 'Ce gradient permet, avec l’ADH, de concentrer l’urine.' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur le cortex et la médullaire rénale est juste ?', c: ['Le cortex contient les corpuscules rénaux et les tubules contournés', 'La médullaire contient les glomérules', 'Le cortex est la partie profonde', 'La médullaire ne participe pas à la concentration de l’urine'], r: 0, e: 'La médullaire (pyramides) contient anses de Henlé et tubes collecteurs.' },
    { t: 'qcm', q: 'Pourquoi les testicules sont-ils situés dans le scrotum ?', c: ['Pour être maintenus à une température un peu plus basse que celle du corps, nécessaire aux spermatozoïdes', 'Pour être plus chauds', 'Pour produire l’urine', 'Pour être près de la prostate'], r: 0, e: '' },
    { t: 'multi', q: 'Quelles structures interviennent dans l’éjaculation selon le cours ?', c: ['Muscles du périnée', 'Prostate', 'Vésicules séminales', 'Sphincter urétral', 'Reins'], r: [0, 1, 2, 3], e: 'L’urètre aussi.' },
    { t: 'qcm', q: 'Où le canal éjaculateur se jette-t-il ?', c: ['Dans la vessie', 'Dans l’urètre prostatique, au veru montanum', 'Dans l’épididyme', 'Dans l’uretère'], r: 1, e: '' }
  ]);

  add('e-b1e-audition', [
    { t: 'qcm', q: 'M. F., 45 ans, se réveille avec une baisse d’audition brutale de l’oreille gauche ; l’otoscopie est normale. Que fais-tu ?', c: ['Rendez-vous ORL dans 2 mois', 'C’est une urgence : orienter rapidement (audiogramme, corticoïdes)', 'Lavage d’oreille', 'Antibiotiques locaux'], r: 1, e: 'Surdité brusque : le traitement en urgence augmente les chances de récupération.' },
    { t: 'qcm', q: 'Audiogramme : CO à 10 dB, CA à 45 dB sur toutes les fréquences, à droite. Quel type de surdité ?', c: ['Perception', 'Transmission', 'Mixte', 'Normale'], r: 1, e: 'CO normale, CA abaissée : Rinne ouvert.' },
    { t: 'qcm', q: 'Audiogramme : CO et CA toutes deux à 50 dB, accolées, surtout sur les aigus, des deux côtés, chez un homme de 72 ans. Quel diagnostic ?', c: ['Otospongiose', 'Presbyacousie', 'Otite séromuqueuse', 'Otite externe'], r: 1, e: 'Perception, bilatérale, symétrique, aigus, sujet âgé.' },
    { t: 'qcm', q: 'CO abaissée et CA encore plus abaissée, courbes non accolées. Quel type de surdité ?', c: ['Transmission pure', 'Perception pure', 'Mixte', 'Normale'], r: 2, e: 'Rinne ouvert sur les graves, qui se ferme sur les aigus le plus souvent.' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur l’audiométrie est FAUSSE ?', c: ['La CO est normale dans une surdité de transmission', 'Les surdités de transmission sont souvent dues au conduit ou au système tympano-ossiculaire', 'Une surdité mixte associe une surdité de perception et une atteinte du nerf auditif', 'Des variations de 5 à 10 dB sont souvent peu significatives'], r: 2, e: 'Une surdité mixte associe une composante de transmission et une de perception.' },
    { t: 'multi', q: 'Mme R., 32 ans, enceinte de son 2e enfant, a une baisse d’audition progressive, tympan normal, réflexe stapédien aboli. Quelles propositions sont justes ?', c: ['On évoque une otospongiose', 'C’est une surdité de transmission', 'Les grossesses favorisent cette maladie', 'Le traitement peut être chirurgical ou un appareil auditif', 'C’est une surdité de perception'], r: [0, 1, 2, 3], e: 'L’étrier est bloqué : transmission à tympan normal.' },
    { t: 'qcm', q: 'Quelle triade évoque une maladie de Ménière ?', c: ['Otalgie, fièvre, otorrhée', 'Vertiges de plusieurs heures, acouphènes, hypoacousie', 'Surdité brutale isolée', 'Vertige de quelques secondes au changement de position'], r: 1, e: 'Par hyperpression des liquides de l’oreille interne.' },
    { t: 'qcm', q: 'Un enfant a un tympanogramme plat des deux côtés et une baisse d’audition. Que suspectes-tu ?', c: ['Un épanchement derrière les tympans (otite séromuqueuse)', 'Une rupture de la chaîne ossiculaire', 'Une presbyacousie', 'Une audition normale'], r: 0, e: 'Type B = tympan qui ne bouge pas.' },
    { t: 'qcm', q: 'Classification de Jerger : que signifie « AS » ?', c: ['Pic centré sur 0 mais compliance trop basse', 'Pic centré sur 0 avec compliance trop haute', 'Courbe plate', 'Pic à -200 daPa'], r: 0, e: 'AD = compliance trop haute ; B = plate ; C = pic dévié vers les pressions négatives.' },
    { t: 'qcm', q: 'Pourquoi la tympanométrie est-elle peu utile dans une surdité de perception ?', c: ['Parce qu’elle explore le système tympano-ossiculaire, pas l’oreille interne', 'Parce qu’elle est douloureuse', 'Parce qu’elle mesure l’intelligibilité', 'Parce qu’elle est réservée aux nouveau-nés'], r: 0, e: '' },
    { t: 'multi', q: 'Quels examens comporte le bilan d’une surdité brusque ?', c: ['Audiogramme', 'Bilan biologique (NFS, lipides, hémostase)', 'IRM pour écarter un neurinome', 'Tympanoplastie', 'Paracentèse'], r: [0, 1, 2], e: '' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur la presbyacousie est FAUSSE ?', c: ['Elle touche surtout les fréquences aiguës', 'Elle est bilatérale et symétrique', 'Elle apparaît le plus souvent vers 50 ans', 'Elle peut s’accompagner d’acouphènes'], r: 2, e: 'Le cours la situe vers 60-65 ans (la correction du QCM 6 donne « vers 50 ans » faux).' },
    { t: 'multi', q: 'Quels facteurs aggravent la presbyacousie ?', c: ['Traumatismes sonores', 'Traitements ototoxiques', 'Génétique', 'Port de l’appareil auditif', 'Lecture labiale'], r: [0, 1, 2], e: '' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur l’otoscopie est juste ?', c: ['Un tympan normal est mat et opaque', 'Elle permet de voir toute la chaîne des osselets', 'Un tympan normal présente un triangle lumineux', 'Elle est inutile pour l’oreille moyenne'], r: 2, e: 'Correction du QCM 2 du cours : B et C justes.' },
    { t: 'qcm', q: 'Un nouveau-né a un premier test auditif anormal en maternité. Quelle est l’étape suivante ?', c: ['Appareillage immédiat', 'Un deuxième test', 'Un audiogramme tonal immédiat', 'IRM en urgence'], r: 1, e: 'Si le 2e est aussi anormal : service ORL référent.' },
    { t: 'qcm', q: 'Quel est le rôle des cellules ciliées internes ?', c: ['Amplifier la déformation', 'Générer le message nerveux transmis au nerf auditif', 'Faire vibrer le tympan', 'Fabriquer l’endolymphe'], r: 1, e: 'Les cellules ciliées externes amplifient.' },
    { t: 'qcm', q: 'Laquelle de ces associations conduction / oreille est FAUSSE selon la correction du cours ?', c: ['Oreille externe : conduction aérienne', 'Oreille interne : conduction liquidienne', 'Oreille moyenne : conduction liquidienne', 'Deux fenêtres perméables nécessaires à la cochlée'], r: 2, e: 'La proposition B du QCM 1 (oreille moyenne liquidienne) est fausse : la chaîne des osselets transmet mécaniquement.' }
  ]);

  add('e-b1e-otites', [
    { t: 'qcm', q: 'Lucas, 18 mois, en crèche, rhume depuis 4 jours, fièvre à 39 °C, pleure et se frotte l’oreille ; tympan rouge et bombé, reliefs effacés. Quel diagnostic ?', c: ['OMA congestive', 'OMA purulente', 'Otite externe', 'Otite séromuqueuse'], r: 1, e: 'Bombement important et reliefs absents = purulente ; reliefs conservés = congestive.' },
    { t: 'qcm', q: 'Mme K., 30 ans, revient de vacances au bord de la mer : otalgie intense quand on tire le pavillon, conduit gonflé et purulent, pas de fièvre. Quel diagnostic ?', c: ['OMA', 'Otite externe', 'Cholestéatome', 'Surdité brusque'], r: 1, e: 'Baignade + douleur à la mobilisation + pas de fièvre + tympan normal.' },
    { t: 'multi', q: 'Quels éléments permettent de distinguer otite externe et OMA ?', c: ['Douleur à la mobilisation du pavillon dans l’otite externe', 'Fièvre dans l’OMA, absente dans l’otite externe', 'Tympan normal dans l’otite externe', 'Contexte de rhinopharyngite dans l’OMA', 'Otorrhée possible uniquement dans l’otite externe'], r: [0, 1, 2, 3], e: 'L’OMA perforée donne aussi une otorrhée.' },
    { t: 'qcm', q: 'Un nourrisson de 2 mois a une OMA. Que prévoit le cours ?', c: ['Une simple surveillance', 'Une paracentèse (germes particuliers, risque de complications)', 'Des aérateurs', 'Des gouttes seules'], r: 1, e: 'Enfant < 3 mois : indication de paracentèse.' },
    { t: 'qcm', q: 'Laquelle de ces indications de paracentèse est FAUSSE ?', c: ['Enfant de moins de 3 mois', 'Otite résistante à 2 lignes d’antibiotiques', 'Immunodépression', 'Toute otite externe purulente'], r: 3, e: 'L’otite externe se traite par antibiotiques locaux.' },
    { t: 'qcm', q: 'Pourquoi la paracentèse se fait-elle dans le quadrant antéro-inférieur du tympan ?', c: ['Pour rester loin des structures à risque situées derrière le tympan', 'Parce que c’est là que se trouve le pus', 'Parce que c’est moins douloureux', 'Parce que le tympan y est plus épais'], r: 0, e: '' },
    { t: 'multi', q: 'Quelles complications de l’OMA sont intracrâniennes ?', c: ['Méningite', 'Empyème', 'Thrombose veineuse intracrânienne', 'Mastoïdite', 'Labyrinthite'], r: [0, 1, 2], e: 'Mastoïdite, labyrinthite et paralysie faciale sont extracrâniennes.' },
    { t: 'qcm', q: 'Après une OMA traitée, l’enfant garde 4 mois plus tard une baisse d’audition sans douleur ni fièvre, liquide derrière le tympan. De quoi s’agit-il ?', c: ['D’une OMA récidivante', 'D’une otite séromuqueuse', 'D’un cholestéatome', 'D’une presbyacousie'], r: 1, e: 'Épanchement > 3 mois sans signes aigus, possible après une OMA.' },
    { t: 'multi', q: 'Quelles sont les indications d’aérateurs transtympaniques dans l’OSM ?', c: ['Persistance avec retentissement auditif', 'OMA répétées', 'Poche de rétraction', 'Premier épisode d’OMA', 'Otite externe'], r: [0, 1, 2], e: 'Souvent associés à l’ablation des végétations.' },
    { t: 'qcm', q: 'Quel conseil d’éducation est central dans l’OSM de l’enfant ?', c: ['Apprendre à se moucher et faire des lavages de nez', 'Éviter la crèche à vie', 'Nettoyer l’oreille au coton-tige', 'Arrêter de manger'], r: 0, e: 'Avec la prise en charge du tabagisme passif, des allergies, du reflux.' },
    { t: 'qcm', q: 'Un patient a une otorrhée chronique et l’otoscopie montre une masse blanche croûteuse. Quel examen et quel traitement ?', c: ['TDM puis chirurgie (cholestéatome)', 'Audiogramme puis gouttes', 'Tympanométrie puis aérateurs', 'Paracentèse'], r: 0, e: 'Le bilan nécessite une TDM ; le traitement est chirurgical avec surveillance (récidive).' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur le cholestéatome est FAUSSE ?', c: ['C’est une tumeur faite de peau', 'Il détruit les structures de l’oreille moyenne', 'Il peut donner une paralysie faciale ou une méningite', 'Il guérit sans chirurgie avec des gouttes'], r: 3, e: 'Le traitement est chirurgical.' },
    { t: 'qcm', q: 'Quelle est la séquence de formation de l’OMA selon le cours ?', c: ['Rhinopharyngite virale → dysfonction de la trompe → sécrétions bloquées (congestive) → bactéries (purulente)', 'Baignade → otite externe → OMA', 'Bouchon de cérumen → OMA', 'Bactéries dans le sang → oreille'], r: 0, e: '' },
    { t: 'qcm', q: 'Une OMA est perforée et coule. Quand contrôle-t-on la fermeture du tympan ?', c: ['À 48 h', 'À 6 semaines', 'À 6 mois', 'À 15 jours'], r: 1, e: 'Avec des gouttes antibiotiques locales.' },
    { t: 'multi', q: 'Quels germes sont cités pour l’otite externe ?', c: ['Pseudomonas aeruginosa', 'Staphylococcus aureus', 'Aspergillus', 'Candida', 'Moraxella catarrhalis'], r: [0, 1, 2, 3], e: 'Moraxella est un germe de l’OMA.' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur l’otite chronique non cholestéatomateuse est juste ?', c: ['Elle est souvent secondaire à une OSM non guérie dans l’enfance', 'Elle ne donne jamais d’hypoacousie', 'Elle n’évolue jamais', 'Elle se traite toujours par paracentèse'], r: 0, e: 'Danger : évolution vers un cholestéatome, d’où la surveillance.' }
  ]);

  add('e-b1e-acouphenes', [
    { t: 'qcm', q: 'M. H. entend un souffle dans l’oreille droite au rythme de son pouls ; le médecin l’entend aussi au stéthoscope. Quel type d’acouphène ?', c: ['Subjectif rythmique', 'Objectif pulsatile', 'Subjectif sifflant', 'Structuré'], r: 1, e: 'Perçu par un tiers = objectif ; synchrone du pouls = pulsatile : cause vasculaire à chercher.' },
    { t: 'qcm', q: 'Mme E., 68 ans, presbyacousique, entend un sifflement permanent que personne d’autre n’entend. De quel type s’agit-il le plus probablement ?', c: ['Acouphène objectif pulsatile', 'Acouphène subjectif associé à une baisse d’audition', 'Bruit vasculaire', 'Hallucination psychiatrique'], r: 1, e: 'Les acouphènes subjectifs sont très souvent associés à une baisse d’audition ; la presbyacousie en est une cause majeure.' },
    { t: 'multi', q: 'Quels conseils sont CONTRAIRES aux recommandations du cours ?', c: ['Rester dans le silence total le plus possible', 'Porter des bouchons d’oreille en permanence', 'Éviter les médicaments ototoxiques', 'Pratiquer la relaxation', 'S’isoler pour éviter tout bruit'], r: [0, 1, 4], e: 'Il faut éviter le silence total et la surprotection ; « faire attention ne veut pas dire s’isoler ».' },
    { t: 'qcm', q: 'Un patient sous cisplatine signale des acouphènes depuis sa dernière cure. Que fais-tu ?', c: ['Lui proposer des bouchons en permanence', 'Transmettre : consultation ORL (médicament ototoxique)', 'Arrêter seul la chimiothérapie', 'Lui conseiller un casque antibruit permanent'], r: 1, e: 'Sels de platine = ototoxiques ; ne pas décider seul de l’arrêt.' },
    { t: 'multi', q: 'Quels médicaments du cours exposent à l’ototoxicité ?', c: ['Cisplatine', 'Gentamicine (aminoside)', 'Quinine', 'Amoxicilline', 'Lévothyroxine'], r: [0, 1, 2], e: '' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur la prise en charge des acouphènes est FAUSSE ?', c: ['Traiter la cause si elle est trouvée', 'Éviter les messages négatifs', 'Prescrire une imagerie à tous les patients', 'Adapter la prise en charge au handicap réel'], r: 2, e: 'L’imagerie n’est pas systématique.' },
    { t: 'qcm', q: 'Quel est l’intérêt de l’appareil auditif chez un patient presbyacousique avec acouphènes ?', c: ['Corriger la perte et réduire le contraste avec le silence', 'Détruire l’acouphène', 'Protéger l’oreille du bruit ambiant', 'Protéger du bruit'], r: 0, e: 'Enrichissement sonore et correction de la perte.' },
    { t: 'qcm', q: 'Quel élément de l’interrogatoire évalue le retentissement de l’acouphène ?', c: ['Le questionnaire THI', 'Le score ADL', 'Le test de Weber', 'La tympanométrie'], r: 0, e: 'Avec l’EVA, l’impact sur le sommeil, le travail, le moral.' },
    { t: 'multi', q: 'Quelles structures voisines peuvent être à l’origine d’acouphènes objectifs ?', c: ['Artères', 'Veines', 'LCS', 'Trompe d’Eustache', 'Cristallin'], r: [0, 1, 2, 3], e: '' },
    { t: 'qcm', q: 'Dans quel ordre se forme le message auditif ?', c: ['Fenêtre ovale → membrane basilaire → amplification par CCE → message par CCI → nerf auditif', 'Nerf auditif → CCI → CCE → tympan', 'CCI → CCE → fenêtre ovale', 'Membrane basilaire → tympan → nerf'], r: 0, e: 'Transmission glutamatergique au nerf auditif.' },
    { t: 'qcm', q: 'Un acouphène apparu brutalement avec une baisse d’audition aiguë justifie…', c: ['une simple relaxation', 'un traitement médicamenteux (corticoïdes) rapide', 'un implant cochléaire immédiat', 'aucune consultation'], r: 1, e: '' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur l’olfaction est FAUSSE ?', c: ['Les récepteurs sont des cellules olfactives ciliées', 'Le message traverse la plaque cribriforme', 'Il rejoint le bulbe olfactif', 'Il passe par la trompe d’Eustache'], r: 3, e: 'La trompe relie l’oreille moyenne au rhinopharynx.' },
    { t: 'multi', q: 'D’après le cours, à quoi servent l’odorat et le goût ?', c: ['Se protéger d’agressions extérieures', 'Participer au renforcement positif (systèmes de récompense)', 'Reconnaître un aliment en associant les deux signaux', 'Réguler la glycémie', 'Maintenir l’équilibre'], r: [0, 1, 2], e: '' },
    { t: 'qcm', q: 'Quelles régions interviennent dans l’interprétation commune du goût et de l’odorat ?', c: ['Système limbique et cortex temporal et pariétal associatifs', 'Cervelet uniquement', 'Moelle épinière', 'Lobe occipital'], r: 0, e: '' }
  ]);

  add('e-b1e-oeil', [
    { t: 'qcm', q: 'Mme J., 74 ans, voit « comme dans le brouillard » de loin depuis un an, aux deux yeux, et est gênée par la lumière des phares. Que suspectes-tu ?', c: ['Un glaucome', 'Une cataracte', 'Une DMLA exsudative', 'Une occlusion veineuse'], r: 1, e: 'Baisse progressive bilatérale, de loin, en brouillard, photophobie.' },
    { t: 'qcm', q: 'M. O., 66 ans, a 10/10 aux deux yeux mais son champ visuel montre un rétrécissement périphérique ; la papille est excavée. Quel diagnostic ?', c: ['Cataracte', 'Glaucome', 'DMLA', 'Rétinopathie diabétique'], r: 1, e: 'Vision centrale longtemps préservée ; d’où l’importance du champ visuel.' },
    { t: 'multi', q: 'Comparaison cataracte / glaucome : quelles affirmations sont justes ?', c: ['La cataracte touche le cristallin, le glaucome le nerf optique', 'La cataracte est la 1re cause de malvoyance, le glaucome la 1re cause de cécité irréversible', 'La perte visuelle du glaucome est définitive', 'La cataracte se traite par collyres à vie', 'Le glaucome se traite par phakoémulsification'], r: [0, 1, 2], e: 'Cataracte = chirurgie ; glaucome = collyres, laser, chirurgie filtrante.' },
    { t: 'qcm', q: 'Laquelle de ces causes de cataracte secondaire est FAUSSE d’après le cours ?', c: ['Corticothérapie', 'Diabète', 'Radiothérapie', 'Hypertonie oculaire'], r: 3, e: 'L’hypertonie oculaire est le facteur de risque du glaucome.' },
    { t: 'qcm', q: 'Pourquoi réalise-t-on une kératométrie et une échographie avant une chirurgie de la cataracte ?', c: ['Pour calculer la puissance de l’implant', 'Pour mesurer la pression oculaire', 'Pour dépister une DMLA', 'Pour choisir l’anesthésie'], r: 0, e: 'Courbure de la cornée + longueur axiale de l’œil.' },
    { t: 'multi', q: 'Quelles complications sont postopératoires après une chirurgie de la cataracte ?', c: ['Endophtalmie', 'Décollement de rétine', 'Rupture capsulaire', 'Chute de l’implant'], r: [0, 1], e: 'Rupture capsulaire et chute de l’implant sont peropératoires.' },
    { t: 'qcm', q: 'Quel est le risque d’endophtalmie après chirurgie de la cataracte ?', c: ['2 cas sur 100', '2 cas sur 1000', '2 cas sur 10 000', '20 %'], r: 1, e: '' },
    { t: 'qcm', q: 'Lors de l’accueil avant chirurgie de la cataracte, tu remarques une sécrétion et une rougeur de l’œil à opérer. Que fais-tu ?', c: ['Tu nettoies et tu continues', 'Tu le signales au chirurgien', 'Tu poses le Mydriasert quand même', 'Tu annules toi-même l’intervention'], r: 1, e: 'Risque infectieux : c’est au chirurgien de décider.' },
    { t: 'qcm', q: 'Laquelle de ces actions de préparation n’est PAS citée dans le cours ?', c: ['Douche la veille et le matin', 'Retrait des bijoux et prothèses', 'Jeûne de 6 h', 'Instillation de collyres hypotonisants à vie'], r: 3, e: 'Les hypotonisants concernent le glaucome.' },
    { t: 'qcm', q: 'Quel mécanisme relie l’hypertonie oculaire au glaucome ?', c: ['Un déséquilibre entre production et élimination de l’humeur aqueuse qui agresse les cellules ganglionnaires', 'Une opacification du cristallin', 'Des néovaisseaux maculaires', 'Une occlusion veineuse'], r: 0, e: '' },
    { t: 'multi', q: 'Comment les collyres du glaucome font-ils baisser la pression ?', c: ['En diminuant la production d’humeur aqueuse', 'En augmentant son élimination', 'En régénérant le nerf optique', 'En opacifiant la cornée', 'En dilatant la pupille'], r: [0, 1], e: 'Ils ne récupèrent pas les fibres perdues.' },
    { t: 'qcm', q: 'Un patient glaucomateux arrête ses collyres car « il voit bien ». Quel message lui donnes-tu ?', c: ['Il a raison, la maladie est guérie', 'Le glaucome est silencieux : la vision centrale reste bonne alors que le champ visuel se perd définitivement ; il faut poursuivre le traitement', 'Il peut les reprendre en cas de douleur', 'Il doit plutôt se faire opérer de la cataracte'], r: 1, e: 'Observance : action courte, traitement souvent à vie.' },
    { t: 'qcm', q: 'Quel est le principe de la chirurgie du glaucome ?', c: ['Créer un court-circuit pour évacuer l’humeur aqueuse sous la conjonctive', 'Remplacer le cristallin', 'Injecter un anti-VEGF', 'Greffer la rétine'], r: 0, e: 'Trabéculectomie (pleine épaisseur) ou sclérectomie (partielle).' },
    { t: 'qcm', q: 'Laquelle de ces propositions d’anatomie est FAUSSE ?', c: ['La choroïde est très vascularisée', 'Le cristallin est tenu par la zonule de Zinn', 'Le corps vitré occupe le compartiment antérieur', 'Le chiasma optique fait se croiser une partie des fibres'], r: 2, e: 'Le vitré est dans le compartiment postérieur ; l’humeur aqueuse dans l’antérieur.' },
    { t: 'qcm', q: 'Quel relais thalamique précède le lobe occipital dans les voies visuelles ?', c: ['Le corps genouillé latéral', 'Le bulbe olfactif', 'Le gyrus cingulaire', 'Le corps strié'], r: 0, e: '' },
    { t: 'qcm', q: 'Comment se fait l’anesthésie pour une chirurgie de la cataracte ?', c: ['Anesthésie générale systématique', 'Anesthésie locale par collyres ou injection péri-oculaire de xylocaïne', 'Rachianesthésie', 'Sans anesthésie'], r: 1, e: 'En ambulatoire.' }
  ]);

  add('e-b1e-retine', [
    { t: 'qcm', q: 'M. N., 80 ans, ancien fumeur, voit depuis hier une tache noire centrale et les carreaux de sa salle de bain déformés à l’œil gauche. Que suspectes-tu ?', c: ['DMLA atrophique', 'DMLA exsudative', 'Glaucome', 'Cataracte'], r: 1, e: 'Brutal, unilatéral, métamorphopsies, scotome : néovaisseaux. La forme atrophique est lente.' },
    { t: 'qcm', q: 'Quel examen permet de voir les vaisseaux rétiniens sans injection de colorant ?', c: ['L’OCT-angiographie', 'L’angiographie à la fluorescéine', 'La kératométrie', 'Le champ visuel'], r: 0, e: '' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur la DMLA est FAUSSE ?', c: ['Elle touche 25 % des plus de 75 ans', 'Ses facteurs de risque sont l’âge et le tabac', 'Elle aboutit à une cécité totale', 'La forme humide se traite par anti-VEGF'], r: 2, e: 'La vision périphérique est conservée.' },
    { t: 'qcm', q: 'Un patient atteint de DMLA demande s’il pourra encore lire. Que réponds-tu d’après le cours ?', c: ['Oui sans difficulté', 'La perte de la vision centrale peut rendre la lecture impossible, mais il garde sa vision périphérique pour se déplacer', 'Il deviendra totalement aveugle', 'Seule une chirurgie de la cataracte le permettra'], r: 1, e: '' },
    { t: 'qcm', q: 'Comment sont réalisées les injections d’anti-VEGF dans la DMLA exsudative ?', c: ['En intravitréen, mensuelles par séries de 3 si exsudation active', 'Par voie orale', 'En collyre 3 fois par jour', 'En intramusculaire'], r: 0, e: '' },
    { t: 'qcm', q: 'M. D., 45 ans, diabétique de type 2 depuis 15 ans, HbA1c à 9 %, hypertendu, n’a jamais eu de fond d’œil ; il voit bien. Que fais-tu ?', c: ['Attendre une baisse de vision pour l’adresser', 'Organiser un fond d’œil : la rétinopathie est silencieuse et ses facteurs de risque sont réunis', 'Attendre une baisse de vision', 'Prescrire des lunettes'], r: 1, e: 'Ancienneté + mauvais équilibre + HTA.' },
    { t: 'multi', q: 'Quels signes du fond d’œil évoquent une rétinopathie diabétique non proliférante ?', c: ['Microanévrysmes', 'Hémorragies punctiformes', 'Nodules cotonneux', 'Néovaisseaux', 'Excavation de la papille'], r: [0, 1, 2], e: 'Néovaisseaux = forme proliférante ; excavation = glaucome.' },
    { t: 'qcm', q: 'Une diabétique dont la glycémie a été équilibrée très rapidement doit…', c: ['espacer ses fonds d’œil', 'avoir une surveillance rétinienne renforcée', 'arrêter son traitement', 'se faire opérer de la cataracte'], r: 1, e: 'Situation à risque citée dans le cours, comme la grossesse et la puberté.' },
    { t: 'multi', q: 'Quels traitements le cours cite-t-il pour la rétinopathie diabétique ?', c: ['Équilibre glycémique et tensionnel', 'Photocoagulation au laser', 'Injections intravitréennes', 'Chirurgie vitréo-rétinienne', 'Collyres hypotonisants'], r: [0, 1, 2, 3], e: '' },
    { t: 'qcm', q: 'Comparaison : laquelle de ces associations âge / première cause de cécité est juste ?', c: ['Avant 55 ans : DMLA ; après 55 ans : rétinopathie diabétique', 'Avant 55 ans : rétinopathie diabétique ; après 55 ans (pays industrialisés) : DMLA', 'Les deux : glaucome', 'Avant 55 ans : cataracte'], r: 1, e: '' },
    { t: 'qcm', q: 'Mme V., 72 ans, hypertendue, a perdu brutalement la vue d’un œil, sans douleur ; le fond d’œil montre des veines dilatées et tortueuses et de nombreuses hémorragies. Quel diagnostic ?', c: ['DMLA atrophique', 'Occlusion veineuse rétinienne', 'Glaucome aigu', 'Cataracte'], r: 1, e: 'Brutal, unilatéral, indolore, veines dilatées.' },
    { t: 'multi', q: 'Quels examens complètent le diagnostic d’occlusion veineuse rétinienne ?', c: ['OCT pour quantifier un œdème maculaire', 'Angiographie à la fluorescéine pour distinguer forme ischémique ou non', 'Kératométrie', 'Échographie A', 'Audiogramme'], r: [0, 1], e: '' },
    { t: 'qcm', q: 'Où se situe l’occlusion dans une OBVR ?', c: ['Au croisement d’une artère et d’une veine', 'Dans le nerf optique', 'Dans la macula', 'Dans la choroïde'], r: 0, e: 'OBVR = occlusion de branche veineuse rétinienne.' },
    { t: 'qcm', q: 'Laquelle de ces propositions sur les OVR est FAUSSE ?', c: ['Le principal facteur de risque est l’âge', 'Le glaucome primitif à angle ouvert est un facteur de risque', 'Les injections intravitréennes traitent les complications', 'Un anticoagulant oral a prouvé son efficacité'], r: 3, e: 'Aucun traitement systémique n’a prouvé son efficacité.' },
    { t: 'qcm', q: 'Pourquoi la DMLA altère-t-elle la vision des couleurs et des détails ?', c: ['Parce que la macula concentre les cônes', 'Parce que la macula contient surtout des bâtonnets', 'Parce que le cristallin s’opacifie', 'Parce que le nerf optique est atteint'], r: 0, e: 'Lien structure → fonction.' },
    { t: 'qcm', q: 'Quel conseil alimentaire le cours donne-t-il dans la DMLA atrophique ?', c: ['Poissons, légumes à feuilles vertes, huile d’olive', 'Régime sans sel strict', 'Régime riche en sucres rapides', 'Jeûne intermittent'], r: 0, e: 'Avec des compléments (vitamines E et C, zinc, lutéine, zéaxanthine).' }
  ]);

  add('e-b1e-vieillissement', [
    { t: 'qcm', q: 'Laquelle de ces propositions sur la fragilité est FAUSSE ?', c: ['Elle expose à la perte d’indépendance et aux hospitalisations prolongées', 'Elle peut régresser avec une intervention', 'La personne fragile est encore autonome', 'Elle est synonyme de dépendance'], r: 3, e: 'Fragile = autonome mais vulnérable ; la dépendance est le niveau suivant.' },
    { t: 'qcm', q: 'M. S., 90 ans, a une pneumopathie sans fièvre ni toux ; seule une confusion a alerté. Qu’illustre ce cas ?', c: ['Une atypie sémiologique de la personne âgée', 'Un vieillissement normal', 'Une maladie d’Alzheimer', 'Une sémiologie d’emprunt cardiaque'], r: 0, e: 'Infection sans fièvre, révélée par une confusion.' },
    { t: 'qcm', q: 'Mme W., 85 ans, ne présente aucune douleur thoracique mais un malaise et une perte d’autonomie brutale. Quel diagnostic grave le cours invite-t-il à ne pas écarter ?', c: ['Un syndrome coronarien aigu', 'Une cataracte', 'Une presbyacousie', 'Une arthrose'], r: 0, e: 'Le SCA peut être sans douleur thoracique chez le sujet âgé.' },
    { t: 'multi', q: 'Quelles sont des conséquences générales du vieillissement selon le cours ?', c: ['Diminution des capacités de réaction face à un stress aigu', 'Variabilité d’un organe à l’autre', 'Variabilité d’une personne à l’autre', 'Vieillissement identique chez tous', 'Augmentation des réserves fonctionnelles'], r: [0, 1, 2], e: '' }
  ]);

  add('e-b1e-dependance', [
    { t: 'qcm', q: 'Laquelle de ces propositions sur l’indice de Barthel est FAUSSE ?', c: ['Il comporte 10 items', 'Il est coté sur 100', 'Il sert au suivi en réadaptation', 'Il sert à attribuer l’APA'], r: 3, e: 'L’APA s’attribue avec la grille AGGIR.' },
    { t: 'qcm', q: 'Une personne âgée fragile, encore autonome, ne veut plus vivre seule. Quel lieu de vie le cours propose-t-il ?', c: ['USLD', 'Résidence senior ou résidence autonomie, famille d’accueil', 'UHR', 'Service de réanimation'], r: 1, e: 'EHPAD pour la dépendance ; USLD pour la dépendance lourde.' },
    { t: 'qcm', q: 'Comparaison : quels sont les besoins protéiques habituels et l’objectif de renutrition ?', c: ['1 à 1,2 g/kg/j habituellement ; 1,2 à 1,5 g/kg/j en renutrition', '0,5 g/kg/j ; 1 g/kg/j', '2 g/kg/j ; 3 g/kg/j', '1,2 à 1,5 ; 1 à 1,2'], r: 0, e: '' }
  ]);
})();

/* Répartit la position de la bonne réponse des QCM de ces thèmes (l’ordre écrit ci-dessus la met souvent en 1re ou 2e position). */
(() => {
  IFSI.services.filter(s => /^e-b1[de]-/.test(s.id)).forEach(s => s.questions.forEach((q, i) => {
    if (q.t !== 'qcm' || !Array.isArray(q.c)) return;
    const n = q.c.length, cible = (i * 3 + s.id.length) % n;
    if (cible === q.r) return;
    const bonne = q.c.splice(q.r, 1)[0];
    q.c.splice(cible, 0, bonne); q.r = cible;
  }));
})();
