/* UE B.1.b — Médicaments cardio-vasculaires et respiratoires : thèmes écrits à partir des cours e-Notitia de l'IFSI (référentiel 2026). */
(() => {
  const CH = "UE B.1.b · Médicaments cardio-respiratoires";
  const ROUGE = "#c1121f", BLEU = "#1d6fa5";

  /* ---------- 1. Anticoagulants ---------- */
  IFSI.ifsi({ id: "e-b1bm-anticoagulants", chapitre: CH, nom: "Les anticoagulants", icone: "🩸", couleur: ROUGE, lieu: "Cardiologie",
    sources: ["Les anticoagulants, partie 1 (héparines, héparinoïdes)", "Les anticoagulants, partie 2 (AVK, AOD)"],
    fiche: [
      "Hémostase = 3 systèmes en équilibre : hémostase primaire (plaquettes), coagulation, fibrinolyse. Antiagrégants, anticoagulants et fibrinolytiques agissent chacun sur l'un d'eux.",
      "Héparines (HNF et HBPM) : anticoagulants indirects, ils activent l'antithrombine III. Les HBPM agissent surtout contre le facteur Xa.",
      "HNF : héparine sodique en IV (action 3 h), héparine calcique en SC (8 à 12 h). HBPM (énoxaparine Lovenox, tinzaparine Innohep...) en SC, 1 à 2 fois par jour.",
      "Les héparines ne passent pas le placenta : utilisables pendant la grossesse.",
      "Surveillance : TCA pour l'HNF (1,5 à 2 fois le témoin), activité anti-Xa pour les HBPM, et numération plaquettaire régulière.",
      "Thrombopénie de type II (immuno-allergique) : 7e-20e jour, plaquettes < 50 G/L, thromboses, 30 % de mortalité : arrêt immédiat et définitif de l'héparine.",
      "Antidote des héparines : sulfate de protamine (effet immédiat).",
      "Danaparoïde (Orgaran) : en cas de thrombopénie induite par l'héparine. Fondaparinux (Arixtra) : anti-Xa pur, 1 injection SC par jour, pas de thrombopénie.",
      "AVK (warfarine, acénocoumarol, fluindione) : bloquent dans le foie la synthèse des facteurs II, VII, IX et X. Action différée : jamais en urgence.",
      "AVK : surveillance par l'INR. Cible 2 à 3 ; 3 à 4 pour une prothèse valvulaire mécanique. Prise le soir ; oubli rattrapable dans les 8 h.",
      "Surdosage en AVK : arrêt, vitamine K IV, PPSB, transfusion. Hémorragies sous AVK = 1re cause d'hospitalisation pour effet indésirable en France.",
      "Relais héparine-AVK : chevauchement d'au moins 4 jours, INR tous les jours jusqu'à 2 INR consécutifs dans la cible, puis arrêt de l'héparine.",
      "AOD : dabigatran (anti-IIa, 2 prises), rivaroxaban (1 prise) et apixaban (2 prises), anti-Xa. Action en 2-3 h, pas d'INR, pas d'interaction alimentaire, contre-indiqués si insuffisance rénale sévère.",
      "Antidote du dabigatran : idarucizumab (Praxbind). Éducation : carnet, pas d'automédication, signes de saignement."
    ],
    fiche_complete: {
      essentiel: [
        "Les anticoagulants empêchent la formation du caillot de fibrine : héparines et héparinoïdes injectables, AVK et AOD par voie orale.",
        "Risque n°1 commun à tous : l'<b>hémorragie</b>. Un sous-dosage expose à l'inverse à la <b>thrombose</b>.",
        "Héparines : surveillance <b>TCA</b> (HNF) ou <b>anti-Xa</b> (HBPM) et <b>plaquettes</b> ; antidote <b>sulfate de protamine</b>.",
        "AVK : surveillance <b>INR</b> (cible 2-3), nombreuses interactions, alimentation riche en vitamine K à équilibrer, relais avec l'héparine.",
        "AOD : dose fixe, pas d'INR, pas de relais héparine, mais contre-indiqués dans l'insuffisance rénale sévère."
      ],
      sections: [
        { h: "Rappel : les 3 systèmes de l'hémostase",
          l: ["Hémostase primaire (plaquettes) : bloquée par les antiagrégants plaquettaires.", "Coagulation (voies intrinsèque, extrinsèque puis voie finale commune : X activé, thrombine, fibrine) : bloquée par les anticoagulants.", "Fibrinolyse : stimulée par les fibrinolytiques qui dissolvent le caillot déjà formé."] },
        { h: "Les différents anticoagulants",
          tab: { h: ["Famille", "Molécules", "Cible", "Voie"], r: [
            ["Héparines", "HNF ; HBPM (énoxaparine, daltéparine, tinzaparine, nadroparine)", "Activation de l'antithrombine III ; HBPM surtout anti-Xa", "IV ou SC"],
            ["Héparinoïdes", "Danaparoïde (Orgaran), fondaparinux (Arixtra)", "Anti-Xa (par l'ATIII)", "SC"],
            ["AVK", "Warfarine, acénocoumarol, fluindione", "Synthèse hépatique des facteurs II, VII, IX, X", "Orale"],
            ["AOD", "Dabigatran ; rivaroxaban, apixaban (« xabans »)", "Anti-IIa direct ; anti-Xa direct", "Orale"]] } },
        { h: "Héparines (HNF et HBPM)",
          l: ["Indications : traitement curatif de la maladie veineuse thromboembolique (TVP, embolie pulmonaire) et du SCA ; prévention des accidents thromboemboliques veineux.", "Non résorbées par le tube digestif : uniquement injectables.", "Demi-vie courte pour l'HNF (30 min à 5 h), plus longue pour les HBPM (1 à 2 injections par jour).", "Activité anti-Xa visée : 0,6 à 0,8 UI/mL en curatif.", "Pas de passage placentaire : utilisables chez la femme enceinte."],
          def: [["Avantages des HBPM", "Moins de variabilité, pas de surveillance systématique, 1 à 2 injections par jour, moins d'hémorragies et de thrombopénies."]] },
        { h: "Les deux thrombopénies à l'héparine",
          tab: { h: ["", "Type I (bénigne)", "Type II (immuno-allergique)"], r: [
            ["Mécanisme", "Agrégation plaquettaire", "Destruction plaquettaire"],
            ["Date", "2e au 5e jour", "7e au 20e jour"],
            ["Caractères", "Modérée (> 100 G/L), asymptomatique, fréquente (10 %)", "Franche (< 50 G/L), brutale, embolies artérielles et veineuses, rare (1 %), 30 % de mortalité"],
            ["Conduite à tenir", "On poursuit l'héparine, plaquettes chaque jour jusqu'à normalisation", "Arrêt immédiat et définitif, confirmation biologique, danaparoïde ou désirudine puis relais AVK"]] } },
        { h: "Autres effets indésirables et contre-indications des héparines",
          l: ["Hémorragie (dose-dépendante, majorée par d'autres anticoagulants, antiagrégants, AINS, insuffisance rénale).", "HNF : allergie, hématomes au point d'injection, ostéoporose (longue durée, fortes doses), hyperéosinophilie, hyperkaliémie (insuffisant rénal).", "CI : antécédent de thrombopénie à l'héparine, maladie hémorragique, lésion susceptible de saigner, HTA sévère non contrôlée, endocardite infectieuse."] },
        { h: "Héparinoïdes",
          def: [["Danaparoïde (Orgaran)", "Indiqué dans la thrombopénie induite par l'héparine et en prévention de la MTEV chirurgicale. SC, élimination urinaire (attention à l'insuffisance rénale). Réaction croisée avec l'héparine dans environ 10 % des cas."],
            ["Fondaparinux (Arixtra)", "Pentasaccharide de synthèse, uniquement anti-Xa. Biodisponibilité proche de 100 %, 1 injection SC par jour, élimination rénale, pas de thrombopénie, peu d'allergie. CI : clairance < 20 mL/min, saignement évolutif."]] },
        { h: "Antivitamines K (AVK)",
          l: ["Action différée (elles bloquent la synthèse des nouveaux facteurs, pas ceux déjà circulants) : traitements de plus d'une semaine, jamais en urgence.", "Fluindione (Previscan) : plus en 1re intention.", "Indications : traitement et prévention des récidives de TVP/EP ; prévention des embolies artérielles (fibrillation auriculaire, thrombus intracardiaque, valve mécanique).", "Fixation aux protéines > 95 %, métabolisme hépatique (CYP 3A4) : nombreuses interactions.", "Une prise par jour, de préférence le soir (pour ajuster la dose dès le résultat de l'INR du matin).", "Oubli : rattrapable dans les 8 h, sinon sauter la prise."],
          tab: { h: ["AVK", "Demi-vie", "Délai d'action", "Retour à la normale"], r: [
            ["Acénocoumarol", "8 à 11 h", "18 à 24 h", "2 à 3 jours"],
            ["Fluindione", "31 h", "24 à 36 h", "3 à 4 jours"],
            ["Warfarine", "35 à 45 h", "36 à 60 h", "3 à 4 jours"]] } },
        { h: "INR et surveillance des AVK",
          l: ["INR = 1 chez un sujet non traité ; plus le sang est fluide, plus l'INR monte.", "Cible 2 à 3 (cas général, relais d'héparine) ; 3 à 4 si prothèse valvulaire.", "Contrôle tous les 2 à 4 jours jusqu'à 2 valeurs stables, 1er contrôle 3 jours après chaque changement de dose, puis espacement jusqu'à 1 fois par mois.", "Toujours dans le même laboratoire. Auto-mesure possible (Coaguchek) pour les porteurs de valve, après formation."],
          note: "Signes de saignement à repérer : gencives, nez, œil rouge, sang dans les urines ou les selles (ou selles noires), règles abondantes, hématomes, plaie qui saigne longtemps ; saignement interne : fatigue, essoufflement, pâleur, céphalée rebelle, malaise." },
        { h: "AVK : interactions, contre-indications, surdosage, alimentation",
          l: ["Interactions : inhibiteurs du CYP 3A4 (kétoconazole) augmentent l'effet ; inducteurs (carbamazépine) le diminuent ; aspirine, AINS, antiagrégants, héparines majorent le saignement.", "CI : allergie, insuffisance hépatique sévère, saignement évolutif, grossesse (1er et 3e trimestres), allaitement, aspirine ≥ 500 mg par prise, miconazole, millepertuis.", "Surdosage : arrêt, vitamine K IV, facteurs de coagulation (PPSB), transfusion.", "Alimentation : équilibrée et régulière ; attention aux excès de choux, épinards, brocolis, endives, salade frisée ; périodes à risque : changement de saison, jeûne, perte d'appétit, hospitalisation, régime."] },
        { h: "Relais héparine-AVK",
          l: ["Chevauchement héparine + AVK pendant au moins 4 jours.", "Dose d'héparine divisée par 2 le 2e jour puis décroissante.", "INR tous les jours jusqu'à 2 INR consécutifs identiques dans la cible, puis arrêt total de l'héparine."] },
        { h: "Anticoagulants oraux directs (AOD)",
          tab: { h: ["AOD", "Cible", "Prises", "Oubli", "Antidote"], r: [
            ["Dabigatran (Pradaxa)", "Thrombine (IIa)", "2 par jour, gélules non ouvrables", "Jusqu'à 6 h après", "Idarucizumab (Praxbind)"],
            ["Rivaroxaban (Xarelto)", "Facteur Xa", "1 par jour, comprimé écrasable", "Jusqu'à minuit", "Andexanet alfa (USA 2018)"],
            ["Apixaban (Eliquis)", "Facteur Xa", "2 par jour, comprimé écrasable", "Jusqu'à 6 h après", "Andexanet alfa (USA 2018)"]] },
          l: ["Différences avec les AVK : action en 2-3 h, pas de relais héparine, dose fixe, pas d'INR, pas d'interaction alimentaire, élimination rapide.", "Points communs : voie orale, interactions médicamenteuses (CYP 3A4, P-gp), risque si sous- ou surdosage.", "Tous contre-indiqués dans l'insuffisance rénale sévère (Cockcroft) ; dabigatran contre-indiqué si clairance < 30 mL/min et chez le porteur de valve mécanique ; tous CI pendant la grossesse et l'allaitement.", "Relais héparine vers AOD : 1er comprimé à l'heure de l'injection suivante. Relais AVK vers AOD : arrêter l'AVK, débuter le dabigatran si INR < 2, le rivaroxaban si INR < 3.", "Dosage spécifique seulement si hémorragie grave ou chirurgie urgente."] }
      ],
      chiffres: [["0,6 à 0,8 UI/mL", "activité anti-Xa visée en curatif"], ["1,5 à 2", "TCA visé (rapport au témoin) sous HNF"], ["2 à 3", "INR cible habituel sous AVK"], ["3 à 4", "INR cible si prothèse valvulaire mécanique"], ["8 h", "délai pour rattraper un oubli d'AVK"], ["4 jours", "chevauchement minimal héparine-AVK"], ["7e-20e jour", "thrombopénie immuno-allergique (type II)"], ["2-3 h", "délai d'action des AOD"], ["17 000", "hospitalisations par an pour hémorragie sous AVK"]],
      pieges: [
        "TCA = surveillance de l'héparine ; INR = surveillance des AVK. Ne pas les inverser.",
        "La protamine est l'antidote des héparines ; la vitamine K est celui des AVK.",
        "Thrombopénie de type I : on continue l'héparine. Type II : on arrête tout de suite et définitivement.",
        "Les AVK agissent en différé : jamais en urgence, d'où le relais avec l'héparine. Les AOD n'ont pas besoin de relais.",
        "Les héparines sont permises pendant la grossesse ; les AVK sont contre-indiqués aux 1er et 3e trimestres, les AOD pendant toute la grossesse."
      ],
      cas: [
        { t: "Patient sous HBPM depuis 10 jours, plaquettes passées de 250 à 40 G/L.", r: ["Penser à une thrombopénie immuno-allergique (type II).", "Prévenir le médecin, arrêt immédiat et définitif de l'héparine sur prescription.", "Confirmation biologique ; relais par danaparoïde (Orgaran) ou désirudine, puis AVK.", "Surveiller les signes de thrombose et de saignement."] },
        { t: "Patiente sous AVK qui a oublié sa prise du soir, il y a 4 heures.", r: ["Moins de 8 h : elle peut prendre sa dose maintenant.", "Au-delà de 8 h : ne pas la prendre, reprendre le lendemain à l'heure habituelle, sans doubler.", "Noter l'oubli dans le carnet."] }
      ],
      retenir: [
        "Héparines : SC ou IV, TCA ou anti-Xa, plaquettes, protamine.",
        "AVK : INR 2-3, prise le soir, interactions et alimentation, vitamine K en cas de surdosage.",
        "Relais héparine-AVK : au moins 4 jours, jusqu'à 2 INR consécutifs dans la cible.",
        "AOD : rapides, dose fixe, sans INR, mais CI dans l'insuffisance rénale sévère.",
        "Éducation : carnet, pas d'automédication, repérer tout saignement."
      ],
      doutes: [
        "Le cours donne pour le traitement préventif une activité anti-Xa « entre 0,2 et 0,8 UI/mL », fourchette qui chevauche celle du curatif (0,6 à 0,8) : valeur probablement mal recopiée, aucune question posée dessus.",
        "Le cours dit que l'INR « explore les facteurs I, II, V, VII et X », alors que les facteurs dépendants de la vitamine K cités plus haut sont II, VII, IX et X : pas de question sur cette liste.",
        "Pour l'oubli d'apixaban, le cours écrit « 6 h après ? » avec un point d'interrogation : délai à vérifier."
      ]
    },
    questions: [
      { t: "qcm", q: "Quel est le mécanisme d'action des héparines ?", c: ["Elles bloquent la synthèse hépatique des facteurs II, VII, IX, X", "Elles activent l'antithrombine III", "Elles inhibent la COX-1 des plaquettes", "Elles transforment le plasminogène en plasmine"], r: 1, e: "Ce sont des anticoagulants indirects : ils passent par l'antithrombine III. Les HBPM agissent surtout contre le facteur Xa." },
      { t: "qcm", q: "Quel examen surveille un traitement par héparine non fractionnée ?", c: ["L'INR", "La CRP", "Le TCA", "La glycémie"], r: 2, e: "TCA visé à 1,5 à 2 fois le témoin. L'activité anti-Xa sert pour les HBPM." },
      { t: "qcm", q: "Quel est l'antidote des héparines ?", c: ["La vitamine K", "L'idarucizumab", "Le glucagon", "Le sulfate de protamine"], r: 3, e: "Le sulfate de protamine a un effet immédiat." },
      { t: "qcm", q: "Une thrombopénie immuno-allergique (type II) à l'héparine survient typiquement...", c: ["Entre le 7e et le 20e jour", "Dans les 24 premières heures", "Entre le 2e et le 5e jour", "Après 6 mois de traitement"], r: 0, e: "Elle est brutale (< 50 G/L), rare (1 %) et grave (30 % de mortalité). La type I, bénigne, survient du 2e au 5e jour." },
      { t: "vf", q: "En cas de thrombopénie de type I (bénigne) à l'héparine, on arrête immédiatement et définitivement l'héparine.", r: false, e: "Type I : on poursuit l'héparine avec une numération plaquettaire quotidienne jusqu'à normalisation. L'arrêt définitif concerne le type II." },
      { t: "vf", q: "Les héparines peuvent être utilisées pendant la grossesse car elles ne passent pas la barrière placentaire.", r: true, e: "C'est un point fort des héparines par rapport aux AVK et aux AOD." },
      { t: "multi", q: "Quels sont des avantages des HBPM par rapport à l'HNF ?", c: ["Demi-vie plus longue (1 à 2 injections par jour)", "Moins de thrombopénies", "Administration par voie orale", "Moins de variabilité, pas de surveillance systématique"], r: [0, 1, 3], e: "Les HBPM restent injectables (SC) : aucune héparine n'est résorbée par le tube digestif." },
      { t: "qcm", q: "Quel médicament utilise-t-on en cas de thrombopénie induite par l'héparine ?", c: ["L'énoxaparine", "L'héparine calcique", "Le danaparoïde (Orgaran)", "L'aspirine"], r: 2, e: "Le danaparoïde traite la TIH, avec environ 10 % de réaction croisée à surveiller." },
      { t: "qcm", q: "Sur quels facteurs agissent les AVK ?", c: ["V et VIII", "XI et XII", "II, VII, IX et X", "Le fibrinogène seul"], r: 2, e: "Ils bloquent dans le foie la synthèse des facteurs dépendants de la vitamine K." },
      { t: "qcm", q: "Pourquoi les AVK ne sont-ils pas utilisés en urgence ?", c: ["Ils sont trop chers", "Ils n'existent qu'en injectable", "Ils sont éliminés trop vite", "Leur action est différée : ils n'agissent que sur les facteurs nouvellement synthétisés"], r: 3, e: "Les facteurs déjà circulants restent actifs, d'où le délai et le relais avec l'héparine." },
      { t: "qcm", q: "Quel INR vise-t-on chez un patient porteur d'une prothèse valvulaire mécanique sous AVK ?", c: ["Entre 3 et 4", "Entre 1 et 1,5", "Entre 2 et 3", "Au-dessus de 5"], r: 0, e: "Cible 2 à 3 dans le cas général, 3 à 4 pour une valve mécanique." },
      { t: "num", q: "Un patient sous AVK prend son comprimé à 20 h. Jusqu'à quelle heure (en heures, format 24 h) peut-il rattraper un oubli ?", r: 4, u: "h (du matin)", e: "Rattrapage possible dans les 8 h : 20 h + 8 h = 4 h du matin. Au-delà, on saute la prise." },
      { t: "qcm", q: "Pourquoi conseille-t-on de prendre l'AVK le soir ?", c: ["Pour éviter les nausées", "Pour ajuster la dose dès le résultat de l'INR, souvent prélevé le matin", "Parce que la vitamine K est absente du dîner", "Parce que l'absorption digestive est meilleure la nuit"], r: 1, e: "La dose du soir peut être modifiée le jour même du résultat." },
      { t: "multi", q: "Quel est le traitement d'un surdosage en AVK ?", c: ["Interruption de l'AVK", "Vitamine K en IV", "Sulfate de protamine", "Facteurs de coagulation (PPSB)"], r: [0, 1, 3], e: "La protamine est l'antidote des héparines, pas des AVK. Une transfusion est aussi possible." },
      { t: "multi", q: "Quels médicaments sont contre-indiqués avec un AVK d'après le cours ?", c: ["Le miconazole", "Le millepertuis", "L'aspirine à 500 mg ou plus par prise", "Le paracétamol à dose normale"], r: [0, 1, 2], e: "Le paracétamol ne figure pas parmi les contre-indications du cours." },
      { t: "qcm", q: "Quel conseil alimentaire donner à un patient sous AVK ?", c: ["Supprimer tous les légumes verts", "Manger beaucoup d'épinards pour se protéger", "Avoir une alimentation équilibrée et régulière, sans excès d'aliments riches en vitamine K", "Prendre chaque jour un complément de vitamine K"], r: 2, e: "Ce sont les excès et les changements brusques (saison, jeûne, régime) qui déséquilibrent l'INR." },
      { t: "qcm", q: "Relais héparine-AVK : quand arrête-t-on l'héparine ?", c: ["Dès la première prise d'AVK", "Quand les plaquettes baissent", "Au bout de 24 h", "Après 2 INR consécutifs dans la cible, au bout d'au moins 4 jours de chevauchement"], r: 3, e: "Chevauchement d'au moins 4 jours avec INR quotidien." },
      { t: "qcm", q: "Quel AOD est un inhibiteur direct de la thrombine (facteur II) ?", c: ["Le rivaroxaban", "L'apixaban", "Le fondaparinux", "Le dabigatran"], r: 3, e: "Rivaroxaban et apixaban sont des anti-Xa (les « xabans »)." },
      { t: "multi", q: "Quelles affirmations sur les AOD sont exactes ?", c: ["Ils agissent en 2 à 3 heures", "Ils nécessitent un INR régulier", "Ils n'ont pas d'interaction avec l'alimentation", "Ils sont contre-indiqués en cas d'insuffisance rénale sévère"], r: [0, 2, 3], e: "Pas d'INR avec les AOD ; un dosage spécifique n'est fait qu'en cas d'hémorragie grave ou de chirurgie urgente." },
      { t: "qcm", q: "Quel est l'antidote du dabigatran ?", c: ["L'idarucizumab (Praxbind)", "La vitamine K", "Le sulfate de protamine", "L'acide tranexamique"], r: 0, e: "Le dabigatran est aussi dialysable." },
      { t: "vf", q: "Le dabigatran peut être prescrit chez un porteur de prothèse valvulaire cardiaque.", r: false, e: "C'est une contre-indication du dabigatran ; les AVK restent le traitement de ces patients." },
      { t: "qcm", q: "Comment passer d'une HBPM à un AOD ?", c: ["Chevauchement de 4 jours", "Arrêt de l'HBPM 1 semaine avant", "Premier comprimé d'AOD à la place de l'injection suivante", "Contrôle de l'INR tous les jours"], r: 2, e: "Ni chevauchement ni arrêt prolongé." },
      { t: "multi", q: "Quels signes doivent faire penser à un saignement chez un patient sous anticoagulant ?", c: ["Selles noires", "Hématomes inexpliqués", "Fatigue, pâleur, essoufflement inhabituels", "Hausse de la tension artérielle"], r: [0, 1, 2], e: "Fatigue, pâleur, essoufflement, céphalée rebelle et malaise peuvent traduire un saignement interne." },
      { t: "qcm", q: "Mme L., 70 ans, reçoit une HBPM curative pour une TVP depuis 3 jours. Ses plaquettes passent de 250 à 180 G/L ; elle n'a aucun symptôme. Quelle conduite est conforme au cours ?", c: ["Arrêt immédiat et définitif de l'héparine", "Poursuite de l'héparine avec numération plaquettaire quotidienne jusqu'à normalisation", "Relais immédiat par danaparoïde", "Transfusion de plaquettes"], r: 1, e: "Baisse modérée (> 100 G/L), précoce (2e-5e jour), sans symptôme : profil de thrombopénie de type I, bénigne. L'arrêt définitif est réservé au type II (7e-20e jour, < 50 G/L, thromboses)." },
      { t: "qcm", q: "Laquelle de ces propositions sur les HBPM est FAUSSE ?", c: ["Leur activité est surtout anti-Xa", "Elles s'injectent par voie sous-cutanée", "Elles ne sont pas résorbées par le tube digestif", "Elles traversent la barrière placentaire et sont donc évitées pendant la grossesse"], r: 3, e: "C'est l'inverse : les héparines ne passent pas le placenta, ce qui permet leur usage chez la femme enceinte." },
      { t: "multi", q: "Quelles caractéristiques correspondent à la thrombopénie immuno-allergique (type II) à l'héparine ?", c: ["Survenue entre le 7e et le 20e jour", "Plaquettes souvent < 50 G/L, chute brutale", "Embolies artérielles et veineuses multiples", "Fréquente : environ 10 % des patients", "Arrêt immédiat et définitif de l'héparine"], r: [0, 1, 2, 4], e: "Le type II est rare (1 %) mais grave (30 % de mortalité). Les 10 % correspondent au type I, bénin." },
      { t: "qcm", q: "Quel AVK a la demi-vie la plus courte ?", c: ["La warfarine", "La fluindione", "L'acénocoumarol", "Les trois ont la même demi-vie"], r: 2, e: "Acénocoumarol 8-11 h (retour à la normale en 2-3 jours) ; fluindione 31 h ; warfarine 35-45 h (3-4 jours)." },
      { t: "qcm", q: "M. B., sous warfarine avec un INR stable, reçoit du kétoconazole. Quel risque anticipes-tu ?", c: ["Hausse de l'effet anticoagulant et hémorragie", "Baisse de l'effet anticoagulant et thrombose", "Thrombopénie immuno-allergique", "Aucun : pas d'interaction"], r: 0, e: "Le kétoconazole inhibe le CYP 3A4 qui métabolise l'AVK : l'AVK s'accumule, l'INR monte. Un inducteur comme la carbamazépine ferait l'inverse." },
      { t: "qcm", q: "Un patient sous AVK commence de la carbamazépine. Quelle conséquence attendre ?", c: ["Baisse d'efficacité de l'AVK, INR qui baisse, risque de thrombose", "INR qui monte, risque d'hémorragie", "Hyperkaliémie", "Aucune modification de l'INR"], r: 0, e: "La carbamazépine est un inducteur enzymatique : l'AVK est détruit plus vite. Il faut rapprocher les contrôles d'INR." },
      { t: "qcm", q: "Patient porteur d'une valve mécanique, sous AVK : INR à 2,5. Comment l'interpréter ?", c: ["Dans la cible, rien à signaler", "Au-dessus de la cible : risque hémorragique", "Sous la cible : risque de thrombose, à signaler", "Un INR n'a pas de valeur chez le porteur de valve"], r: 2, e: "Pour une valve mécanique, la cible est 3 à 4. 2,5 serait correct dans le cas général (2-3), pas ici." },
      { t: "multi", q: "Quelles propositions sont propres aux AOD et NON aux AVK ?", c: ["Délai d'action de 2 à 3 heures", "Pas de relais par l'héparine", "Absence totale d'interaction médicamenteuse", "Dose fixe sans adaptation à un INR", "Antidote : la vitamine K"], r: [0, 1, 3], e: "Les AOD ont aussi des interactions (CYP 3A4, P-gp). La vitamine K est l'antidote des AVK, pas des AOD." },
      { t: "qcm", q: "Laquelle de ces propositions sur le fondaparinux (Arixtra) est FAUSSE ?", c: ["Son activité est uniquement anti-Xa", "Il s'injecte une fois par jour en SC", "Il donne fréquemment des thrombopénies", "Il est contre-indiqué si la clairance est inférieure à 20 mL/min"], r: 2, e: "Le fondaparinux est d'origine synthétique : pas de thrombopénie et moins d'allergies, c'est un de ses avantages." },
      { t: "qcm", q: "On arrête un AVK pour passer au dabigatran. À partir de quel INR peut-on donner le dabigatran ?", c: ["INR < 3", "INR < 2", "INR < 1", "INR entre 2 et 3"], r: 1, e: "On arrête d'abord l'AVK et on contrôle l'INR : dabigatran si INR < 2, rivaroxaban si INR < 3." },
      { t: "qcm", q: "Une femme enceinte de 10 semaines présente une TVP. Quel anticoagulant est adapté d'après le cours ?", c: ["Un AVK", "Le rivaroxaban", "Le dabigatran", "Une héparine (HBPM)"], r: 3, e: "Les héparines ne passent pas le placenta. Les AVK sont contre-indiqués aux 1er et 3e trimestres, les AOD pendant toute la grossesse." },
      { t: "multi", q: "Quels effets indésirables sont décrits avec l'héparine non fractionnée ?", c: ["Ostéoporose en traitement long à forte dose", "Hyperkaliémie, surtout chez l'insuffisant rénal", "Hyperéosinophilie", "Toux sèche", "Hématomes au point d'injection"], r: [0, 1, 2, 4], e: "La toux sèche est un effet des IEC, pas des héparines." },
      { t: "qcm", q: "Après l'arrêt de l'acénocoumarol, en combien de temps la coagulation revient-elle à la normale ?", c: ["12 heures", "1 semaine", "3 à 4 jours", "2 à 3 jours"], r: 3, e: "2-3 jours pour l'acénocoumarol (demi-vie courte) ; 3-4 jours pour la fluindione et la warfarine." },
      { t: "qcm", q: "M. R., sous AVK, a un INR à 6 et une épistaxis abondante. Quel traitement prévoit le cours ?", c: ["Sulfate de protamine", "Idarucizumab", "Interruption de l'AVK, vitamine K IV, voire PPSB ou transfusion", "Doubler la dose du lendemain pour stabiliser"], r: 2, e: "La protamine neutralise l'héparine et l'idarucizumab le dabigatran : ce ne sont pas des antidotes des AVK." },
      { t: "qcm", q: "Quelle durée d'action a l'héparine calcique (Calciparine) injectée en SC ?", c: ["30 minutes", "3 heures", "8 à 12 heures", "48 heures"], r: 2, e: "Héparine sodique IV : 3 h ; héparine calcique SC : 8 à 12 h." }
    ],
    ouvertes: [
      { q: "Compare la surveillance biologique d'un traitement par héparine et par AVK.", attendu: "Sous HNF, on surveille le TCA (1,5 à 2 fois le témoin) ; sous HBPM, l'activité anti-Xa si besoin (0,6 à 0,8 UI/mL en curatif). Pour toutes les héparines, on surveille régulièrement les plaquettes à cause du risque de thrombopénie, surtout immuno-allergique (7e-20e jour). Sous AVK, on surveille l'INR : cible 2 à 3, ou 3 à 4 en cas de valve mécanique ; contrôle tous les 2 à 4 jours jusqu'à stabilisation, 3 jours après chaque changement de dose, puis au moins une fois par mois, dans le même laboratoire.", cles: ["TCA", "anti-Xa", "plaquettes", "thrombopénie", "INR", "2 à 3", "même laboratoire"] },
      { q: "Quels conseils d'éducation donnes-tu à un patient qui débute un AVK ?", attendu: "Expliquer pourquoi il le prend et le risque hémorragique. Prise une fois par jour, le soir, à heure fixe ; en cas d'oubli, rattraper dans les 8 h sinon sauter la prise sans doubler. Faire l'INR régulièrement dans le même laboratoire et tenir le carnet. Pas d'automédication (aspirine, AINS, millepertuis interdits). Alimentation équilibrée et régulière, sans excès d'aliments riches en vitamine K (choux, épinards, brocolis). Reconnaître les signes de saignement (gencives, nez, urines, selles noires, hématomes, fatigue, pâleur) et consulter.", cles: ["soir", "8 heures", "INR", "carnet", "automédication", "vitamine K", "saignement"] },
      { q: "Explique les différences entre AVK et AOD.", attendu: "Les AOD (dabigatran anti-IIa ; rivaroxaban et apixaban anti-Xa) agissent directement et vite (2-3 h), à dose fixe, sans relais héparine, sans INR et sans interaction alimentaire ; ils s'éliminent vite à l'arrêt mais sont contre-indiqués dans l'insuffisance rénale sévère et chez la femme enceinte. Les AVK bloquent la synthèse des facteurs II, VII, IX et X, agissent en différé, imposent un relais avec l'héparine, une surveillance de l'INR et une attention à l'alimentation. Les deux exposent à l'hémorragie et à des interactions médicamenteuses (CYP 3A4).", cles: ["action directe", "2-3 h", "pas d'INR", "insuffisance rénale", "action différée", "relais", "hémorragie"] }
    ]
  });

  /* ---------- 2. Antiagrégants plaquettaires et fibrinolytiques ---------- */
  IFSI.ifsi({ id: "e-b1bm-antiagregants-fibrinolytiques", chapitre: CH, nom: "Antiagrégants et fibrinolytiques", icone: "🧪", couleur: ROUGE, lieu: "Cardiologie",
    sources: ["Les anti-agrégants plaquettaires", "Les thrombolytiques ou fibrinolytiques"],
    fiche: [
      "Antiagrégants plaquettaires : diminuent l'activation et l'agrégation des plaquettes au niveau artériel.",
      "Indications : prévention primaire et secondaire de la thrombose artérielle (infarctus, AVC, AIT, AOMI) et phase aiguë de l'infarctus ; souvent bi-antiagrégation de 3 mois à 1 an.",
      "Aspirine à faible dose (< 500 mg) : inhibe de façon irréversible la COX-1, donc la synthèse de thromboxane A2. Effet de plusieurs jours : arrêt quelques jours avant une chirurgie.",
      "Aspirine en chronique : 75 à 300 mg, 1 fois par jour sans horaire imposé (Kardégic) ; en urgence 250 à 500 mg.",
      "Inhibiteurs de la voie de l'ADP : clopidogrel (Plavix) et prasugrel 1 fois par jour ; ticagrélor (Brilique) 2 fois par jour. Dose de charge au départ ; oubli de plus de 12 h : pas de prise ce jour-là.",
      "Effets particuliers : ticagrélor = dyspnée ; ticlopidine = agranulocytose ; clopidogrel = troubles digestifs.",
      "Dipyridamole : inhibiteur des phosphodiestérases, posologie augmentée progressivement à cause des céphalées.",
      "Anti-GPIIb/IIIa (abciximab, tirofiban, eptifibatide) : IV, cardiologie interventionnelle seulement ; plaquettes 4 à 6 h après le début puis chaque jour.",
      "Fibrinolytiques (altéplase, rétéplase, ténectéplase, urokinase) : transforment le plasminogène en plasmine qui dissout le caillot de fibrine. IV uniquement, à l'hôpital, en urgence.",
      "Indications des fibrinolytiques : infarctus avec sus-décalage du ST dans les 12 h, AVC ischémique dans les 4 h 30, embolie pulmonaire massive instable, désobstruction de cathéter.",
      "Plus le caillot est récent, plus le fibrinolytique est efficace. Effet indésirable majeur : l'hémorragie.",
      "Fibrinolytiques : liste I, réservés à l'hôpital, traçabilité (nom et numéro de lot dans le dossier).",
      "Antifibrinolytique : acide tranexamique, contre les hémorragies liées à une fibrinolyse ; contre-indiqué dans l'insuffisance rénale grave."
    ],
    fiche_complete: {
      essentiel: [
        "Antiagrégants = <b>artères</b> (plaquettes) ; anticoagulants = surtout <b>veines</b> (fibrine) ; fibrinolytiques = <b>dissolution</b> d'un caillot déjà formé.",
        "Aspirine : inhibition <b>irréversible de la COX-1</b>, effet qui dure plusieurs jours.",
        "Clopidogrel, prasugrel, ticagrélor : <b>voie de l'ADP</b>, souvent associés à l'aspirine 3 mois à 1 an après une angioplastie.",
        "Fibrinolytiques : <b>IV, urgence, hôpital</b>, d'autant plus efficaces que le caillot est récent ; risque hémorragique majeur.",
        "Surveillance commune : les <b>saignements</b>."
      ],
      sections: [
        { h: "Les classes d'antiagrégants",
          tab: { h: ["Classe", "Molécules", "Mécanisme", "Voie et rythme"], r: [
            ["Aspirine faible dose", "Kardégic, Aspirine protect, Résitune", "Inhibition irréversible de la COX-1 : plus de thromboxane A2", "Orale, 1 fois par jour"],
            ["Voie de l'ADP", "Clopidogrel, prasugrel, ticagrélor, ticlopidine", "Inhibition de la production ou de l'activation de l'ADP", "Orale ; ticagrélor 2 fois par jour"],
            ["Inhibiteur des phosphodiestérases", "Dipyridamole (Persantine, Asasantine avec aspirine)", "Antiagrégant et vasodilatateur", "Orale ; IV pour le diagnostic"],
            ["Anti-GPIIb/IIIa", "Abciximab, tirofiban, eptifibatide", "Empêchent le fibrinogène de se fixer sur son récepteur plaquettaire", "IV : bolus puis perfusion"]] } },
        { h: "Aspirine",
          l: ["Pic 30 min après ingestion ; métabolisme hépatique, élimination urinaire.", "Durée d'action de plusieurs jours (inhibition irréversible).", "Chronique : 75 à 300 mg 1 fois par jour ; une prescription « le midi » est souvent mal suivie.", "Interactions : AVK ; association contre-indiquée avec l'aspirine à doses anti-inflammatoires (≥ 1 g par prise ou ≥ 3 g par jour) ; AINS et héparine majorent le saignement.", "CI : hypersensibilité, maladie hémorragique, maladie ulcéreuse, grossesse à partir du 5e mois pour plus de 100 mg par jour.", "Effets indésirables : saignements, bleus, troubles digestifs (protection gastrique si facteurs de risque), insuffisance rénale, fœtotoxicité."] },
        { h: "Inhibiteurs de la voie de l'ADP",
          l: ["Indications : prévention secondaire cardiovasculaire, angioplastie coronaire à haut risque (avec l'aspirine, 3 mois à 1 an), prévention des événements thromboemboliques de la FA.", "Duoplavin = aspirine 75 mg + clopidogrel.", "Action retardée : début par une dose de charge.", "CI : hémorragie active, antécédent d'AVC hémorragique, trouble de la coagulation, insuffisance hépatique, allaitement.", "Ticagrélor : interactions via le CYP 3A4, contre-indiqué avec les inhibiteurs puissants (kétoconazole, clarithromycine, ritonavir...)."],
          tab: { h: ["Molécule", "Effet indésirable particulier"], r: [["Ticagrélor", "Dyspnée, hyperuricémie, vertiges"], ["Ticlopidine", "Agranulocytose"], ["Clopidogrel", "Diarrhées, douleurs abdominales, hausse des transaminases"]] } },
        { h: "Dipyridamole et anti-GPIIb/IIIa",
          l: ["Dipyridamole oral : posologie augmentée progressivement pour éviter les céphalées (vasodilatation) ; aussi bouffées de chaleur, hypotension.", "Dipyridamole IV : usage diagnostique seulement (explorations cardiaques), 0,56 à 0,80 mg/kg en 4 minutes.", "Anti-GPIIb/IIIa : en complément de l'héparine et de l'aspirine lors d'une angioplastie ou d'un angor instable réfractaire.", "Effets indésirables : hémorragie +++, hypotension, thrombopénie, troubles du rythme ; conservation au réfrigérateur."] },
        { h: "Fibrinolytiques : mécanisme et indications",
          p: ["En présence de fibrine, ils transforment le plasminogène en plasmine, qui dégrade la fibrine du caillot. Ils se fixent surtout sur le plasminogène lié au caillot : effet surtout local."],
          l: ["Embolie pulmonaire massive avec instabilité hémodynamique.", "Infarctus avec sus-décalage persistant du ST ou bloc de branche gauche récent, dans les 12 h.", "AVC ischémique à la phase aiguë, le plus tôt possible et dans les 4 h 30.", "Occlusion artérielle ou veineuse par un thrombus récent.", "Cathéter veineux central ou de dialyse bouché par un thrombus récent."] },
        { h: "Fibrinolytiques : administration et surveillance",
          l: ["Liste I, réservés à l'hôpital et à l'urgence ; traçabilité (nom, numéro de lot, dossier patient).", "Action rapide, demi-vie de quelques minutes à 2 h.", "Bolus puis perfusion IV de 1 à 2 h ; poudre à reconstituer et à utiliser tout de suite ; voie veineuse dédiée ; vérifier le solvant (Métalyse incompatible avec le glucose).", "Schéma « accéléré » (90 min) si début dans les 6 h ; schéma « des 3 heures » entre 6 et 12 h.", "Avec la rétéplase : héparine (bolus de 5 000 UI puis 1 000 UI/h, TCA 1,5 à 2) et aspirine (au moins 250 mg puis 75 à 150 mg/j) avant et après.", "Effets indésirables : hémorragie, hypotension, troubles du rythme, récidive d'ischémie, insuffisance cardiaque."] },
        { h: "Contre-indications des fibrinolytiques",
          l: ["Toute pathologie à risque hémorragique (néoplasie, ulcère, chirurgie récente).", "Antécédent de lésion grave du système nerveux central.", "AVC ischémique ou AIT dans les 6 mois (sauf AVC aigu de moins de 4 h 30).", "Plaquettes < 100 000/mm3, HTA sévère non contrôlée, endocardite, péricardite, pancréatite aiguë, hépatopathie sévère.", "Glycémie < 2,8 mmol/L ou > 22,2 mmol/L ; enfant et adolescent."] },
        { h: "Antifibrinolytiques",
          def: [["Acide tranexamique", "Prévention et traitement des hémorragies dues à une fibrinolyse (ménorragies, hémorragies digestives, chirurgie, surdosage en fibrinolytique). IV lente (1 mL/min). CI : insuffisance rénale grave."],
            ["Aprotinine", "Inhibe la plasmine ; prévention des saignements lors d'un pontage coronaire sous circulation extracorporelle."],
            ["Protéine C humaine", "Déficit en protéine C, épisodes thrombotiques, prévention si héparines et AVK contre-indiqués."]] }
      ],
      chiffres: [["< 500 mg", "aspirine à dose antiagrégante"], ["75 à 300 mg/j", "aspirine en traitement chronique"], ["12 h", "au-delà, l'oubli d'un anti-ADP n'est pas rattrapé"], ["4 h 30", "délai maximal de fibrinolyse d'un AVC ischémique"], ["12 h", "délai de fibrinolyse d'un infarctus avec sus-décalage du ST"], ["4 à 6 h", "1re numération plaquettaire sous anti-GPIIb/IIIa"], ["< 100 000/mm3", "plaquettes : contre-indication à la fibrinolyse"]],
      pieges: [
        "Les antiagrégants agissent sur les thromboses artérielles ; ils ne dissolvent pas un caillot.",
        "Fibrinolytique ≠ antifibrinolytique : l'acide tranexamique fait l'inverse et arrête un saignement.",
        "L'inhibition de la COX-1 par l'aspirine est irréversible : l'effet dure plusieurs jours après l'arrêt.",
        "Ticagrélor : 2 prises par jour ; clopidogrel et prasugrel : 1 prise."
      ],
      cas: [
        { t: "Patient de 60 ans, AVC ischémique dont les signes ont commencé il y a 2 heures.", r: ["La fibrinolyse est possible car on est dans les 4 h 30.", "Vérifier les contre-indications (saignement, plaquettes, glycémie, HTA sévère, AVC récent).", "Voie veineuse dédiée, reconstitution juste avant, traçabilité du lot.", "Surveillance étroite des saignements, de la TA et de l'état neurologique."] }
      ],
      retenir: [
        "Aspirine : COX-1 irréversible, 75 à 300 mg/j, arrêt quelques jours avant une chirurgie.",
        "Anti-ADP : clopidogrel, prasugrel (1/j), ticagrélor (2/j), souvent avec l'aspirine.",
        "Anti-GPIIb/IIIa : IV, cardiologie interventionnelle, surveillance des plaquettes.",
        "Fibrinolytiques : plasminogène → plasmine, IV en urgence, IDM < 12 h, AVC < 4 h 30.",
        "Toujours surveiller les saignements et l'adhésion au traitement chronique."
      ],
      doutes: [
        "Le cours des fibrinolytiques liste l'AVC ischémique dans les indications puis écrit qu'« Actilyse n'est pas indiqué pour le traitement de l'AVC ischémique » dans les contre-indications (sans doute une mention propre à l'enfant) : pas de question sur ce point.",
        "Le cours rappelle les « fibrinolytiques ou thrombolytiques ou antithrombotiques » comme synonymes, alors que « antithrombotique » désigne habituellement l'ensemble des trois familles.",
        "La diapositive des indications du dipyridamole est incomplète (dosages en IV seulement) ; l'indication orale précise n'est pas donnée."
      ]
    },
    questions: [
      { t: "qcm", q: "Quel est le mécanisme d'action de l'aspirine à dose antiagrégante ?", c: ["Activation de l'antithrombine III", "Inhibition irréversible de la COX-1 et donc du thromboxane A2", "Blocage du récepteur de l'ADP", "Transformation du plasminogène en plasmine"], r: 1, e: "L'inhibition étant irréversible, l'effet dure plusieurs jours." },
      { t: "qcm", q: "Quelle est la dose d'aspirine en traitement antiagrégant chronique ?", c: ["1 g 3 fois par jour", "500 mg à 1 g par jour", "75 à 300 mg par jour", "5 mg par jour"], r: 2, e: "Kardégic 75, 160 ou 300 mg ; 250 à 500 mg en traitement aigu." },
      { t: "multi", q: "Quelles sont des indications des antiagrégants plaquettaires ?", c: ["Prévention secondaire après un infarctus", "AVC ischémique ou AIT", "Artériopathie oblitérante des membres inférieurs", "Traitement curatif d'une thrombose veineuse profonde isolée"], r: [0, 1, 2], e: "Ils préviennent la thrombose artérielle." },
      { t: "vf", q: "L'aspirine doit être arrêtée quelques jours avant une chirurgie car son effet dure plusieurs jours.", r: true, e: "Inhibition irréversible de la COX-1 des plaquettes." },
      { t: "qcm", q: "Lequel de ces antiagrégants se prend 2 fois par jour ?", c: ["Le ticagrélor", "Le clopidogrel", "Le prasugrel", "Le Kardégic"], r: 0, e: "Clopidogrel, prasugrel et aspirine : 1 prise par jour." },
      { t: "qcm", q: "Quel effet indésirable est typique du ticagrélor ?", c: ["La toux sèche", "L'agranulocytose", "La dyspnée", "La pigmentation de la peau"], r: 2, e: "Dyspnée, hyperuricémie et vertiges. L'agranulocytose concerne la ticlopidine." },
      { t: "qcm", q: "Un patient a oublié son clopidogrel il y a plus de 12 heures. Que fait-il ?", c: ["Il prend 2 comprimés le lendemain", "Il prend le comprimé tout de suite", "Il ne prend pas de comprimé ce jour-là", "Il prend un demi-comprimé"], r: 2, e: "Au-delà de 12 h, pas de prise ce jour-là, sans doubler." },
      { t: "qcm", q: "Pourquoi augmente-t-on progressivement la dose de dipyridamole ?", c: ["Pour éviter les céphalées dues à la vasodilatation", "Pour éviter une hypoglycémie", "Pour éviter une thrombopénie", "Pour éviter la toux"], r: 0, e: "Il donne aussi bouffées de chaleur et hypotension." },
      { t: "multi", q: "Concernant les anti-GPIIb/IIIa (abciximab, tirofiban, eptifibatide) :", c: ["Ils sont réservés à la cardiologie interventionnelle", "Ils s'administrent par voie IV", "On contrôle les plaquettes 4 à 6 h après le début", "Ils se prennent en comprimés à domicile"], r: [0, 1, 2], e: "Ils se conservent au réfrigérateur et exposent à l'hémorragie et à la thrombopénie." },
      { t: "qcm", q: "Comment agissent les fibrinolytiques ?", c: ["Ils empêchent la synthèse des facteurs de coagulation", "Ils inhibent la plasmine", "Ils bloquent la COX-1", "Ils transforment le plasminogène en plasmine qui dissout la fibrine"], r: 3, e: "L'effet est surtout localisé au caillot (plasminogène lié à la fibrine)." },
      { t: "qcm", q: "Dans quel délai peut-on faire une fibrinolyse pour un AVC ischémique ?", c: ["Dans les 24 h", "Dans les 4 h 30", "Dans les 12 h", "Sans limite de temps"], r: 1, e: "Le plus tôt possible : l'efficacité est d'autant plus grande que le caillot est récent." },
      { t: "multi", q: "Quelles sont des indications des fibrinolytiques ?", c: ["Infarctus avec sus-décalage du ST dans les 12 h", "Embolie pulmonaire massive avec instabilité hémodynamique", "Cathéter central bouché par un thrombus récent", "Prévention au long cours de la fibrillation auriculaire"], r: [0, 1, 2], e: "La prévention au long cours relève des anticoagulants." },
      { t: "vf", q: "Les fibrinolytiques peuvent être donnés par voie orale à domicile.", r: false, e: "IV uniquement, médicaments hospitaliers d'urgence, liste I." },
      { t: "qcm", q: "Quelle information doit-on tracer pour un fibrinolytique ?", c: ["Uniquement l'heure de début de perfusion", "Le nom du médecin prescripteur seulement", "Le nom et le numéro de lot dans le dossier du patient", "Le nom commercial sur la feuille de transmissions seulement"], r: 2, e: "Ce sont des médicaments biologiques soumis à traçabilité." },
      { t: "multi", q: "Quelles sont des contre-indications de la fibrinolyse ?", c: ["Plaquettes inférieures à 100 000/mm3", "HTA sévère non contrôlée", "Ulcère ou pathologie à risque hémorragique", "Âge de plus de 50 ans"], r: [0, 1, 2], e: "L'âge n'est pas cité ; l'enfant et l'adolescent sont en revanche une contre-indication." },
      { t: "qcm", q: "Quel est l'effet indésirable principal des fibrinolytiques ?", c: ["L'hémorragie", "La toux", "La constipation", "L'hyperkaliémie"], r: 0, e: "Aussi hypotension et troubles du rythme." },
      { t: "qcm", q: "À quoi sert l'acide tranexamique ?", c: ["À dissoudre un caillot", "À traiter une HTA", "À fluidifier le sang au long cours", "À traiter une hémorragie due à une fibrinolyse"], r: 3, e: "C'est un antifibrinolytique ; contre-indiqué dans l'insuffisance rénale grave." },
      { t: "vf", q: "La Métalyse (ténectéplase) est incompatible avec les solutions de glucose.", r: true, e: "Il faut toujours vérifier la compatibilité du solvant." },
      { t: "qcm", q: "M. D., 58 ans, stenté il y a 2 mois, prend aspirine + ticagrélor. Il signale un essoufflement nouveau sans douleur. Quel lien fais-tu ?", c: ["Une allergie à l'aspirine", "La dyspnée, effet indésirable connu du ticagrélor", "Une hémorragie digestive certaine", "Un bronchospasme typique du clopidogrel"], r: 1, e: "La dyspnée est l'effet indésirable caractéristique du ticagrélor. On le signale au médecin ; on n'arrête jamais seul une bi-antiagrégation après stent." },
      { t: "qcm", q: "Laquelle de ces propositions sur l'aspirine antiagrégante est FAUSSE ?", c: ["Elle inhibe de façon irréversible la COX-1", "Son pic sanguin survient 30 minutes après ingestion", "Elle peut être associée aux AINS sans augmenter le risque de saignement", "Elle est arrêtée quelques jours avant une chirurgie"], r: 2, e: "AINS et héparine ont un effet additif sur le risque hémorragique." },
      { t: "multi", q: "Quelles sont des contre-indications de l'aspirine citées dans le cours ?", c: ["Hypersensibilité", "Maladie ulcéreuse", "Maladie hémorragique", "Grossesse à partir du 5e mois pour plus de 100 mg par jour", "Hypertension artérielle traitée"], r: [0, 1, 2, 3], e: "L'HTA traitée n'est pas une contre-indication de l'aspirine." },
      { t: "qcm", q: "À partir de quelle dose par prise l'aspirine est-elle à dose anti-inflammatoire (association contre-indiquée avec l'aspirine antiagrégante au sens du cours) ?", c: ["75 mg", "300 mg", "500 mg", "1 g"], r: 3, e: "Dose anti-inflammatoire : ≥ 1 g par prise et/ou ≥ 3 g par jour. 500 mg correspond au seuil des doses antalgiques." },
      { t: "qcm", q: "Quel couple médicament – mécanisme est exact ?", c: ["Clopidogrel – inhibition de la COX-1", "Aspirine – blocage du récepteur GPIIb/IIIa", "Ticagrélor – inhibition de la voie de l'ADP", "Dipyridamole – activation de l'antithrombine III"], r: 2, e: "Aspirine = COX-1 ; clopidogrel, prasugrel, ticagrélor = voie de l'ADP ; dipyridamole = phosphodiestérases ; abciximab = GPIIb/IIIa." },
      { t: "qcm", q: "Que contient le Duoplavin ?", c: ["Aspirine 75 mg + clopidogrel", "Aspirine + dipyridamole", "Clopidogrel + ticagrélor", "Aspirine + héparine"], r: 0, e: "1 prise par jour. L'Asasantine associe aspirine et dipyridamole." },
      { t: "qcm", q: "Un patient prend son clopidogrel à 8 h. À 14 h il réalise qu'il l'a oublié. Que lui conseilles-tu ?", c: ["Le prendre maintenant : l'oubli date de moins de 12 h", "Ne rien prendre aujourd'hui", "Prendre 2 comprimés demain matin", "Prendre de l'aspirine à la place"], r: 0, e: "La règle du cours : pas de prise si l'oubli dépasse 12 h. Ici 6 h : on rattrape." },
      { t: "qcm", q: "Laquelle de ces propositions sur les fibrinolytiques est FAUSSE ?", c: ["Ils s'administrent uniquement en IV", "Ils sont d'autant plus efficaces que le caillot est récent", "Leur demi-vie est de plusieurs jours", "Ils sont réservés à l'hôpital et à l'urgence"], r: 2, e: "Demi-vie courte, de quelques minutes à environ 2 h : action et élimination rapides." },
      { t: "qcm", q: "Infarctus avec sus-décalage du ST, symptômes depuis 8 heures. Quel schéma d'altéplase le cours associe-t-il à ce délai ?", c: ["Le schéma « accéléré » de 90 minutes", "Le schéma « des 3 heures »", "Aucune fibrinolyse, délai dépassé", "Un bolus unique en 2 minutes"], r: 1, e: "Accéléré si début dans les 6 h ; « 3 heures » entre 6 et 12 h. Au-delà de 12 h, l'indication tombe." },
      { t: "qcm", q: "Quelle glycémie contre-indique une fibrinolyse d'après le cours ?", c: ["Glycémie < 2,8 mmol/L ou > 22,2 mmol/L", "Glycémie < 4 mmol/L ou > 10 mmol/L", "Glycémie > 7 mmol/L", "Glycémie < 1 mmol/L uniquement"], r: 0, e: "Soit < 50 mg/dL ou > 400 mg/dL : une hypo- ou hyperglycémie peut imiter un AVC." },
      { t: "multi", q: "Après une fibrinolyse, que surveilles-tu ?", c: ["Les saignements (points de ponction, urines, selles, neurologique)", "La tension artérielle (hypotension)", "Le rythme cardiaque", "L'état neurologique", "L'INR toutes les heures"], r: [0, 1, 2, 3], e: "Effets indésirables : hémorragie, hypotension, troubles du rythme, récidive d'ischémie. L'INR n'est pas cité dans ce contexte." },
      { t: "qcm", q: "Avec la rétéplase, combien de temps poursuit-on l'héparine ?", c: ["6 heures", "On ne donne pas d'héparine", "7 jours obligatoirement", "Au moins 24 heures, de préférence 48 à 72 heures"], r: 3, e: "Bolus de 5 000 UI puis 1 000 UI/h, avec un TCA cible entre 1,5 et 2 fois le témoin." },
      { t: "qcm", q: "À quelle vitesse injecte-t-on l'acide tranexamique IV ?", c: ["1 mL par minute (IV lente)", "10 mL par minute", "En bolus rapide", "1 mL par heure"], r: 0, e: "Injection IV lente ; ajustement si insuffisance rénale légère à modérée, CI si insuffisance rénale grave." },
      { t: "vf", q: "Les anti-GPIIb/IIIa s'utilisent seuls, sans héparine ni aspirine.", r: false, e: "Ils sont donnés en complément de l'héparine et de l'aspirine lors d'une intervention coronaire percutanée." },
      { t: "qcm", q: "Laquelle de ces situations n'est PAS une contre-indication à la fibrinolyse d'un AVC ischémique selon le cours ?", c: ["Crise convulsive au début de l'AVC", "AVC jugé sévère (NIHSS > 25)", "Plaquettes à 250 000/mm3", "AVC ischémique survenu 3 mois avant"], r: 2, e: "Le seuil est < 100 000/mm3 ; 250 000 est normal. Un AVC ischémique dans les 6 mois précédents est une contre-indication." },
      { t: "qcm", q: "Pourquoi un antiagrégant est-il souvent prescrit le matin plutôt qu'à midi, d'après la remarque du cours ?", c: ["Parce qu'il est plus efficace le matin", "Parce qu'une prise le midi est difficile à respecter et nuit à l'adhésion", "Parce qu'il donne des insomnies", "Parce qu'il faut le prendre à jeun"], r: 1, e: "Aucun horaire n'est optimal ; le cours insiste sur l'adhésion au traitement chronique." }
    ],
    ouvertes: [
      { q: "Explique la différence d'action entre un antiagrégant plaquettaire, un anticoagulant et un fibrinolytique, avec un exemple pour chacun.", attendu: "L'antiagrégant (aspirine, clopidogrel) diminue l'activation et l'agrégation des plaquettes, surtout dans les artères, et prévient la formation du clou plaquettaire. L'anticoagulant (héparine, AVK, AOD) bloque la coagulation et empêche la formation du réseau de fibrine. Le fibrinolytique (altéplase, ténectéplase) transforme le plasminogène en plasmine et dissout un caillot déjà formé, en urgence et en IV. Les trois exposent au risque hémorragique.", cles: ["plaquettes", "artériel", "fibrine", "coagulation", "plasminogène", "plasmine", "dissoudre", "hémorragie"] },
      { q: "Quel est le rôle infirmier lors de l'administration d'un fibrinolytique ?", attendu: "Vérifier la prescription, l'indication et le délai (IDM < 12 h, AVC < 4 h 30) et les contre-indications. Reconstituer la poudre juste avant, vérifier la compatibilité du solvant, passer sur une voie veineuse dédiée selon le schéma (bolus puis perfusion). Assurer la traçabilité du nom et du numéro de lot dans le dossier. Administrer héparine et aspirine associées si prescrites. Surveiller les saignements, la TA (hypotension), le rythme cardiaque et l'état neurologique.", cles: ["délai", "contre-indications", "voie dédiée", "reconstitution", "traçabilité", "numéro de lot", "saignements", "tension"] }
    ]
  });

  /* ---------- 3. Antiarythmiques et digoxine ---------- */
  IFSI.ifsi({ id: "e-b1bm-antiarythmiques-digoxine", chapitre: CH, nom: "Antiarythmiques et digoxine", icone: "💓", couleur: ROUGE, lieu: "Cardiologie",
    sources: ["Les antiarythmiques", "Les digitaliques"],
    fiche: [
      "Antiarythmiques : traitent les troubles du rythme ventriculaires et supraventriculaires. Index thérapeutique étroit, effets indésirables parfois mortels.",
      "Classification de Vaughan-Williams : classe I = bloqueurs des canaux sodiques ; II = bêtabloquants ; III = bloqueurs des canaux potassiques ; IV = bloqueurs des canaux calciques lents.",
      "Classe I (flécaïnide, lidocaïne, hydroquinidine, disopyramide) : allonge le QRS. Contre-indiquée après un infarctus et dans l'insuffisance cardiaque.",
      "Classe II (propranolol, aténolol, acébutolol...) : allonge le PR, ralentit le cœur. Contre-indiquée dans l'asthme.",
      "Classe III (amiodarone, sotalol, dronédarone) : allonge le QT, risque de torsades de pointes.",
      "Classe IV (vérapamil, diltiazem, mais pas les dihydropyridines) : allonge le PR, ralentit le cœur. Contre-indiquée dans l'insuffisance cardiaque.",
      "Amiodarone : action lente à venir, imprégnation tissulaire, dose de charge, activité qui persiste 10 jours à 1 mois après l'arrêt. ECG avant de commencer.",
      "Amiodarone : photosensibilisation, pigmentation gris ardoisé, hypo- ou hyperthyroïdie, pneumopathie, dépôts cornéens, atteinte hépatique.",
      "Amiodarone IV : diluée dans du sérum glucosé. Arrêt cardiaque sur FV résistante aux chocs : 300 mg en IV rapide, puis 150 mg si besoin.",
      "Digoxine : inotrope +, chronotrope -, dromotrope -, bathmotrope + (règle des 3R : renforce, ralentit, régule).",
      "Digoxine : ralentit la fibrillation auriculaire ; marge thérapeutique étroite, élimination rénale à 90 %, demi-vie d'environ 36 h.",
      "Surdosage digitalique : nausées, vomissements, troubles de la vision des couleurs, troubles du rythme, bradycardie. Favorisé par l'insuffisance rénale, l'âge et l'hypokaliémie.",
      "Digoxine : surveiller kaliémie, fonction rénale et digoxinémie (prélevée au moins 8 h après la dernière prise)."
    ],
    fiche_complete: {
      essentiel: [
        "4 classes de Vaughan-Williams : <b>I sodium</b>, <b>II bêtabloquants</b>, <b>III potassium</b>, <b>IV calcium</b>.",
        "Chaque classe a sa signature ECG : I → <b>QRS large</b> ; II et IV → <b>PR long, bradycardie</b> ; III → <b>QT long</b> (torsades de pointes).",
        "L'<b>amiodarone</b> : longue à agir, longue à s'éliminer, nombreux effets indésirables (thyroïde, peau, poumon, œil, foie).",
        "La <b>digoxine</b> : marge thérapeutique étroite, élimination rénale, hypokaliémie dangereuse, signes de surdosage à connaître."
      ],
      sections: [
        { h: "Classification de Vaughan-Williams",
          tab: { h: ["Classe", "Mécanisme", "Effet ECG", "Exemples"], r: [
            ["I (Ia, Ib, Ic)", "Bloc des canaux sodiques rapides", "QRS allongé (± PR)", "Hydroquinidine, disopyramide (Ia) ; lidocaïne (Ib) ; flécaïnide, propafénone (Ic)"],
            ["II", "Bloc des récepteurs bêta-adrénergiques", "PR allongé, FC diminuée", "Propranolol, aténolol, acébutolol, nadolol, esmolol (IV)"],
            ["III", "Bloc des canaux potassiques", "QT allongé (± FC diminuée)", "Amiodarone, sotalol, dronédarone"],
            ["IV", "Bloc des canaux calciques lents", "PR allongé, FC diminuée", "Vérapamil, diltiazem (pas les dihydropyridines)"]] } },
        { h: "Indications",
          l: ["Flécaïnide : traitement et prévention des récidives de fibrillation auriculaire, des autres tachycardies supraventriculaires et de certains troubles du rythme ventriculaire.", "Lidocaïne (IV) : tachycardies ventriculaires en urgence lors d'un syndrome coronarien aigu.", "Classe III : fibrillation auriculaire et troubles du rythme ventriculaire, y compris chez l'insuffisant cardiaque (amiodarone).", "Bêtabloquants, diltiazem et vérapamil : ralentir la fréquence ventriculaire d'une FA permanente, prévenir certains troubles supraventriculaires."] },
        { h: "Effets indésirables cardiaques par classe",
          tab: { h: ["Classe", "Profil"], r: [
            ["I", "Arythmies (tachycardies, flutters, pas de torsades), inotrope négatif, blocs de conduction (QRS large)"],
            ["II", "Dysfonction sinusale, bradycardie, bloc auriculo-ventriculaire, inotrope négatif"],
            ["III", "Torsades de pointes, bradycardie"],
            ["IV", "Bloc auriculo-ventriculaire, inotrope négatif, bradycardie"]] } },
        { h: "Contre-indications principales",
          l: ["Classe I : insuffisance cardiaque même compensée, insuffisance coronaire, blocs de haut grade non appareillés.", "Classe II : asthme et bronchopathie obstructive, BAV de grade II-III non appareillés, bradycardie sévère.", "Classe III : antécédent de torsades, QT long congénital ou par médicaments, bradycardie sévère ; hypokaliémie et hypomagnésémie sont des situations à risque.", "Classe IV : insuffisance cardiaque, BAV II-III non appareillés, bradycardie sévère.", "Associer deux médicaments bradycardisants (bêtabloquant + vérapamil ou diltiazem) est délicat."] },
        { h: "Focus amiodarone",
          l: ["Activité thérapeutique en une semaine environ (quelques jours à 2 semaines) ; imprégnation tissulaire d'abord, d'où une dose de charge.", "Peu d'élimination urinaire : pas d'adaptation en cas d'insuffisance rénale.", "Activité persistante 10 jours à 1 mois après l'arrêt.", "Oral : ECG avant ; attaque 3 comprimés par jour pendant 8 à 10 jours, puis dose minimale efficace (exemple : 5 comprimés par semaine).", "IV : attaque 5 mg/kg dans du sérum glucosé, de préférence à la seringue électrique ; entretien 600 à 800 mg/24 h dans 250 mL de glucosé ; relais oral dès le 1er jour.", "Arrêt cardiaque sur FV résistante aux chocs : 300 mg (ou 5 mg/kg) dans 20 mL de G5 % injectés rapidement, puis 150 mg si la FV persiste ; ne rien ajouter dans la seringue.", "Interactions : métabolisée par le CYP 3A4 et inhibe le 2D6 et le 3A4 ; augmente l'effet des AVK.", "Grossesse : contre-indiquée à partir du 2e trimestre ; allaitement contre-indiqué (hypothyroïdie du nourrisson)."] },
        { h: "Effets indésirables de l'amiodarone",
          tab: { h: ["Atteinte", "Ce qu'il faut savoir"], r: [
            ["Peau", "Photosensibilisation : pas d'exposition au soleil ; pigmentation gris ardoisé lente à disparaître (10 à 24 mois)"],
            ["Thyroïde (hypo)", "Prise de poids, frilosité, apathie, TSH élevée : on peut poursuivre avec de la L-thyroxine"],
            ["Thyroïde (hyper)", "Amaigrissement, baisse d'efficacité, TSH très basse : arrêt impératif"],
            ["Poumon", "Pneumopathie pouvant évoluer en fibrose (dyspnée, toux sèche) : arrêt"],
            ["Œil", "Microdépôts cornéens, halos colorés : réversibles, n'imposent pas l'arrêt"],
            ["Système nerveux, foie", "Tremblements, cauchemars, neuropathies ; transaminases modérément élevées ou hépatite aiguë (arrêt)"]] } },
        { h: "Surveillance infirmière des antiarythmiques",
          l: ["Classe I : signes d'insuffisance cardiaque, palpitations, QRS et QT.", "Classe II : bronchospasme, bradycardie excessive, hypotension orthostatique.", "Classe III : palpitations, allongement excessif du QT (torsades de pointes).", "Classe IV : signes d'insuffisance cardiaque, bradycardie, hypotension orthostatique, PR."] },
        { h: "La digoxine",
          l: ["Seule molécule restante des digitaliques (extraite de la digitale) ; de moins en moins utilisée.", "Effets : inotrope +, chronotrope -, dromotrope -, bathmotrope +.", "Indications : ralentir une fibrillation auriculaire ; insuffisance cardiaque chronique (peu utilisée).", "Formes : IV (0,5 mg/2 mL, urgence seulement), comprimés de 0,25 mg (Digoxine) et 0,125 mg (Hémigoxine), solution buvable.", "Dose de charge puis d'entretien ; posologie adaptée à l'âge et à la fonction rénale ; dosage plasmatique en fin de 1re semaine, au moins 8 h après la dernière prise.", "CI : troubles de conduction non appareillés, hypokaliémie non corrigée ; sels de calcium IV et millepertuis contre-indiqués ; les hypokaliémiants potentialisent ses effets."],
          note: "Signes de surdosage : nausées, vomissements, diarrhées, troubles de la vision des couleurs, extrasystoles ventriculaires, tachysystolie, bradycardie, modifications ECG. Concentration toxique : au-delà de 2 ng/mL, parfois moins." }
      ],
      chiffres: [["90 %", "part de la digoxine éliminée par le rein sous forme inchangée"], ["~36 h", "demi-vie de la digoxine"], ["> 2 ng/mL", "digoxinémie toxique (parfois moins)"], ["8 h", "délai minimal entre la dernière prise et le dosage de digoxine"], ["300 mg", "amiodarone IV initiale dans la FV résistante aux chocs"], ["10 jours à 1 mois", "activité persistante de l'amiodarone après l'arrêt"]],
      pieges: [
        "Les dihydropyridines (amlodipine, nifédipine) ne sont PAS des antiarythmiques de classe IV : seuls le vérapamil et le diltiazem le sont.",
        "La classe III allonge le QT (torsades) ; la classe I élargit le QRS.",
        "L'hypokaliémie potentialise la digoxine et favorise les torsades sous classe III.",
        "Hypothyroïdie sous amiodarone : on peut continuer avec de la L-thyroxine. Hyperthyroïdie : arrêt impératif."
      ],
      cas: [
        { t: "Patient de 82 ans sous digoxine et furosémide : nausées, vomissements, voit les objets jaunes, pouls à 45/min.", r: ["Penser à un surdosage digitalique, favorisé par l'âge, la fonction rénale et l'hypokaliémie due au diurétique.", "Ne pas donner la prise suivante, prévenir le médecin.", "ECG, kaliémie, créatinine, digoxinémie selon prescription.", "Surveillance du rythme et de la tension."] }
      ],
      retenir: [
        "I sodium (QRS), II bêtabloquants (PR), III potassium (QT), IV vérapamil-diltiazem (PR).",
        "Classe I : jamais après un infarctus ni dans l'insuffisance cardiaque ; classe II : jamais chez l'asthmatique.",
        "Amiodarone : soleil interdit, bilan thyroïdien, ECG, poumons, yeux, foie.",
        "Digoxine : 3R, élimination rénale, kaliémie, signes de surdosage (digestifs, visuels, rythme)."
      ],
      doutes: [
        "Le cours donne pour l'amiodarone une « demi-vie longue : 24 h » puis une demi-vie de « 20 à 100 jours » : chiffres contradictoires, aucune question sur la valeur de la demi-vie.",
        "Sur la diapositive des indications, les titres « Classe II » et « Classe IV » semblent inversés (les inhibiteurs calciques sont rangés en classe II et les bêtabloquants en classe IV) ; la fiche suit la classification de Vaughan-Williams donnée au début du cours.",
        "Dans le tableau de la classe I, l'amiodarone et la dronédarone sont notées « (b) » entre parenthèses : propriété secondaire de classe Ib, à ne pas confondre avec leur classe principale (III).",
        "Le cours des digitaliques écrit « Hypercalcémie/hypokaliémie » sous le mécanisme d'action sans explication : pas de question posée dessus."
      ]
    },
    questions: [
      { t: "qcm", q: "Dans la classification de Vaughan-Williams, que bloquent les antiarythmiques de classe III ?", c: ["Les canaux sodiques rapides", "Les récepteurs bêta-adrénergiques", "Les canaux potassiques", "Les canaux calciques lents"], r: 2, e: "Amiodarone, sotalol, dronédarone : ils allongent le QT." },
      { t: "qcm", q: "À quelle classe appartiennent les bêtabloquants dans la classification de Vaughan-Williams ?", c: ["Classe II", "Classe I", "Classe III", "Classe IV"], r: 0, e: "I sodium, II bêtabloquants, III potassium, IV calcium." },
      { t: "qcm", q: "Quel effet ECG est typique de la classe I ?", c: ["Allongement du QT", "Sus-décalage du ST", "Élargissement du QRS", "Raccourcissement du PR"], r: 2, e: "Bloc des canaux sodiques : allongement du QRS (surtout Ic), parfois du PR." },
      { t: "qcm", q: "Quel est le risque principal des antiarythmiques de classe III ?", c: ["La toux", "L'hypoglycémie", "L'élargissement du QRS", "Les torsades de pointes par allongement du QT"], r: 3, e: "Risque rare mais potentiellement mortel ; moindre avec l'amiodarone." },
      { t: "multi", q: "Quels médicaments sont des antiarythmiques de classe IV ?", c: ["Vérapamil", "Diltiazem", "Amlodipine", "Nifédipine"], r: [0, 1], e: "Les dihydropyridines (amlodipine, nifédipine) n'en font pas partie." },
      { t: "vf", q: "Les antiarythmiques de classe I sont contre-indiqués après un infarctus du myocarde et chez l'insuffisant cardiaque.", r: true, e: "C'est leur principale toxicité retenue dans le résumé du cours." },
      { t: "qcm", q: "Chez quel patient un antiarythmique de classe II est-il contre-indiqué ?", c: ["Un patient hypertendu", "Un patient asthmatique", "Un patient en fibrillation auriculaire", "Un patient migraineux"], r: 1, e: "Risque de bronchospasme." },
      { t: "qcm", q: "Pourquoi l'amiodarone nécessite-t-elle une dose de charge ?", c: ["Parce qu'elle est éliminée en quelques minutes", "Pour éviter une hypokaliémie", "Pour créer vite l'imprégnation tissulaire nécessaire à son effet", "Pour protéger la thyroïde"], r: 2, e: "Son activité apparaît en une semaine environ." },
      { t: "qcm", q: "Quel conseil est indispensable pour un patient sous amiodarone ?", c: ["Éviter l'exposition au soleil", "Éviter les légumes riches en vitamine K", "Prendre le comprimé obligatoirement le soir", "Surveiller sa glycémie capillaire chaque jour"], r: 0, e: "Photosensibilisation et pigmentation gris ardoisé." },
      { t: "multi", q: "Quels sont des effets indésirables de l'amiodarone ?", c: ["Dysthyroïdie (hypo ou hyper)", "Pneumopathie pouvant évoluer en fibrose", "Dépôts cornéens", "Toux sèche par excès de bradykinine"], r: [0, 1, 2], e: "La toux par bradykinine est un effet des IEC." },
      { t: "qcm", q: "Sous amiodarone, une hyperthyroïdie est découverte. Que prévoit le cours ?", c: ["Poursuivre en ajoutant de la L-thyroxine", "Diminuer la dose de moitié", "Ne rien changer", "Arrêter impérativement l'amiodarone"], r: 3, e: "L'hypothyroïdie, elle, peut être compensée par la L-thyroxine sans arrêt." },
      { t: "vf", q: "Les microdépôts cornéens de l'amiodarone imposent l'arrêt du traitement.", r: false, e: "Ils sont réversibles à l'arrêt et ne contre-indiquent pas la poursuite." },
      { t: "qcm", q: "Dans quel soluté dilue-t-on l'amiodarone IV ?", c: ["Sérum physiologique uniquement", "Ringer lactate", "Bicarbonate", "Sérum glucosé"], r: 3, e: "Le cours indique toujours du sérum glucosé (G5 % en urgence)." },
      { t: "qcm", q: "Quelle est la dose IV initiale d'amiodarone lors d'un arrêt cardiaque sur fibrillation ventriculaire résistante aux chocs ?", c: ["50 mg", "1 g", "300 mg", "5 g"], r: 2, e: "300 mg (ou 5 mg/kg) dans 20 mL de G5 % en IV rapide, puis 150 mg si la FV persiste." },
      { t: "multi", q: "Quels sont les effets de la digoxine sur le cœur ?", c: ["Inotrope positif", "Chronotrope négatif", "Dromotrope négatif", "Inotrope négatif"], r: [0, 1, 2], e: "Règle des 3R : renforce, ralentit, régule ; elle est aussi bathmotrope positive." },
      { t: "qcm", q: "Quelle est la principale indication actuelle de la digoxine ?", c: ["L'hypertension artérielle", "Le ralentissement d'une fibrillation auriculaire", "L'angor stable", "La tachycardie ventriculaire en urgence"], r: 1, e: "Elle est peu utilisée dans l'insuffisance cardiaque chronique." },
      { t: "qcm", q: "Quel trouble ionique potentialise l'action (et la toxicité) de la digoxine ?", c: ["L'hyperkaliémie", "L'hypernatrémie", "L'hypokaliémie", "L'hypercalcémie seule"], r: 2, e: "D'où la surveillance de la kaliémie, surtout avec un diurétique hypokaliémiant." },
      { t: "multi", q: "Quels signes évoquent un surdosage en digoxine ?", c: ["Nausées, vomissements", "Troubles de la vision des couleurs", "Bradycardie, extrasystoles ventriculaires", "Hypertension sévère"], r: [0, 1, 2], e: "Le surdosage est favorisé par l'insuffisance rénale, l'âge et les interactions." },
      { t: "qcm", q: "Quand prélève-t-on la digoxinémie ?", c: ["Au moins 8 h après la dernière prise", "Juste après la prise", "1 h après la prise", "Uniquement le premier jour"], r: 0, e: "En fin de 1re semaine, au moins 8 h après la dernière prise." },
      { t: "vf", q: "La digoxine est éliminée surtout par le rein : l'insuffisance rénale favorise son surdosage.", r: true, e: "90 % éliminée par le rein sous forme inchangée." },
      { t: "qcm", q: "Mme F., sous sotalol et furosémide, a une kaliémie à 2,9 mmol/L. Quel est le risque principal ?", c: ["Une hyperthyroïdie", "Un élargissement isolé du QRS", "Des torsades de pointes", "Une hypertension"], r: 2, e: "Le sotalol (classe III) allonge le QT ; l'hypokaliémie (due au furosémide) est une situation à risque de torsades." },
      { t: "qcm", q: "Laquelle de ces propositions sur l'amiodarone est FAUSSE ?", c: ["Pas d'adaptation de dose en cas d'insuffisance rénale", "Son activité persiste 10 jours à 1 mois après l'arrêt", "Un ECG est fait avant de commencer", "On peut la poursuivre en cas d'hyperthyroïdie en ajoutant un traitement"], r: 3, e: "Hyperthyroïdie : arrêt impératif. C'est l'hypothyroïdie qui permet de poursuivre avec de la L-thyroxine." },
      { t: "multi", q: "Quels signes évoquent une hypothyroïdie sous amiodarone ?", c: ["Prise de poids", "Frilosité", "Apathie, somnolence", "TSH élevée", "Amaigrissement inexpliqué"], r: [0, 1, 2, 3], e: "L'amaigrissement inexpliqué et la baisse d'efficacité évoquent au contraire une hyperthyroïdie (TSH effondrée)." },
      { t: "qcm", q: "M. G., sous amiodarone depuis 6 mois, présente une dyspnée d'effort et une toux sèche. Que suspectes-tu ?", c: ["Une pneumopathie à l'amiodarone pouvant évoluer en fibrose", "Une toux aux IEC", "Un simple rhume sans lien", "Des dépôts cornéens"], r: 0, e: "Pneumopathie médicamenteuse : elle impose l'arrêt du traitement." },
      { t: "qcm", q: "Quel traitement d'attaque oral de l'amiodarone donne le cours ?", c: ["1 comprimé par jour pendant 1 mois", "3 comprimés par jour pendant 8 à 10 jours", "3 comprimés par jour pendant 3 mois", "10 comprimés en une prise"], r: 1, e: "Puis recherche de la dose minimale efficace (½ à 2 comprimés par jour, par exemple 5 par semaine)." },
      { t: "qcm", q: "Un patient sous AVK débute de l'amiodarone. Que surveilles-tu particulièrement ?", c: ["L'INR, car l'amiodarone augmente l'effet des AVK", "La glycémie", "La natrémie seule", "Rien de particulier"], r: 0, e: "L'amiodarone inhibe les CYP 2D6 et 3A4 et augmente l'effet des AVK : risque hémorragique." },
      { t: "qcm", q: "Patient sous flécaïnide (classe Ic) : quel élément ECG surveilles-tu en priorité ?", c: ["La durée du QRS", "Le sus-décalage du ST", "L'amplitude de l'onde P", "L'onde U uniquement"], r: 0, e: "La classe I bloque les canaux sodiques et élargit le QRS ; le cours cite la vérification du QRS et du QT." },
      { t: "multi", q: "Quelles situations favorisent un surdosage en digoxine ?", c: ["Insuffisance rénale mal prise en compte", "Sujet âgé", "Hypokaliémie (diurétique hypokaliémiant)", "Interactions médicamenteuses", "Hyperkaliémie"], r: [0, 1, 2, 3], e: "C'est l'hypokaliémie, et non l'hyperkaliémie, qui potentialise la digoxine." },
      { t: "qcm", q: "Quelle est la demi-vie approximative de la digoxine ?", c: ["8 heures", "24 heures", "36 heures", "10 jours"], r: 2, e: "Demi-vie d'environ 36 h, d'où une dose de charge puis d'entretien." },
      { t: "qcm", q: "Quelle association est contre-indiquée avec la digoxine ?", c: ["Le potassium oral", "Le paracétamol", "Le furosémide", "Les sels de calcium IV"], r: 3, e: "Sels de calcium IV et millepertuis sont contre-indiqués. Le furosémide n'est pas contre-indiqué mais potentialise la digoxine via l'hypokaliémie." },
      { t: "qcm", q: "M. A. prend du vérapamil ; on ajoute de l'aténolol. Quel est le risque ?", c: ["Hypertension", "Tachycardie", "Bradycardie et bloc auriculo-ventriculaire", "Hypokaliémie"], r: 2, e: "Deux médicaments bradycardisants qui ralentissent la conduction : association délicate." },
      { t: "qcm", q: "Laquelle de ces propositions sur la classe IV est FAUSSE ?", c: ["Le vérapamil en fait partie", "Le diltiazem en fait partie", "Elle allonge le PR et ralentit le cœur", "L'amlodipine en fait partie"], r: 3, e: "Les dihydropyridines (amlodipine, nifédipine) ne sont pas des antiarythmiques de classe IV." },
      { t: "qcm", q: "À partir de quand l'amiodarone est-elle contre-indiquée pendant la grossesse ?", c: ["Dès le 1er trimestre uniquement", "À partir du 2e trimestre", "Seulement au 3e trimestre", "Jamais"], r: 1, e: "Allaitement contre-indiqué aussi : passage dans le lait et risque d'hypothyroïdie du nourrisson." },
      { t: "multi", q: "Quelles sont des contre-indications des antiarythmiques de classe I ?", c: ["Insuffisance cardiaque même compensée", "Insuffisance coronaire ancienne ou active", "Blocs de haut grade non appareillés", "Asthme", "Hypertension artérielle"], r: [0, 1, 2], e: "L'asthme contre-indique la classe II (bêtabloquants)." },
      { t: "qcm", q: "Pourquoi l'effet de l'amiodarone persiste-t-il longtemps après l'arrêt ?", c: ["Elle est éliminée surtout par le rein", "Elle est transformée en digoxine", "Elle s'accumule dans les tissus (imprégnation tissulaire)", "Elle bloque définitivement les canaux"], r: 2, e: "L'imprégnation tissulaire explique à la fois la dose de charge et l'activité rémanente de 10 jours à 1 mois." }
    ],
    ouvertes: [
      { q: "Présente la classification de Vaughan-Williams : mécanisme, effet sur l'ECG et un exemple pour chaque classe.", attendu: "Classe I : bloqueurs des canaux sodiques rapides, élargissent le QRS (exemples : flécaïnide, lidocaïne). Classe II : bêtabloquants, allongent le PR et diminuent la fréquence (propranolol, aténolol). Classe III : bloqueurs des canaux potassiques, allongent le QT avec risque de torsades de pointes (amiodarone, sotalol). Classe IV : bloqueurs des canaux calciques lents, allongent le PR et ralentissent le cœur (vérapamil, diltiazem, mais pas les dihydropyridines).", cles: ["sodium", "QRS", "bêtabloquants", "PR", "potassium", "QT", "torsades", "vérapamil", "diltiazem"] },
      { q: "Quelle surveillance infirmière mets-tu en place chez un patient sous digoxine ?", attendu: "Surveiller le pouls et l'ECG (bradycardie, troubles du rythme). Rechercher les signes de surdosage : nausées, vomissements, diarrhées, troubles de la vision des couleurs. Surveiller la kaliémie (l'hypokaliémie potentialise la digoxine, attention aux diurétiques hypokaliémiants) et la fonction rénale (élimination rénale à 90 %). Faire la digoxinémie prescrite au moins 8 h après la dernière prise. Vigilance particulière chez le sujet âgé et l'insuffisant rénal ; pas de sels de calcium IV ni de millepertuis.", cles: ["pouls", "ECG", "nausées", "vision", "kaliémie", "fonction rénale", "digoxinémie", "sujet âgé"] }
    ]
  });

  /* ---------- 4. Bêtabloquants et inhibiteurs calciques ---------- */
  IFSI.ifsi({ id: "e-b1bm-betabloquants-ic", chapitre: CH, nom: "Bêtabloquants et inhibiteurs calciques", icone: "🫀", couleur: ROUGE, lieu: "Cardiologie",
    sources: ["Les β-bloquants (parties 1 et 2)", "Les inhibiteurs calciques (parties 1 et 2)"],
    fiche: [
      "Bêtabloquants (suffixe -olol) : bloquent les récepteurs β1 du cœur et du rein. Effets chronotrope, inotrope, dromotrope, bathmotrope et lusitrope négatifs, et baisse de la rénine.",
      "Indications des bêtabloquants : HTA, angor, certains troubles du rythme, insuffisance cardiaque ; aussi glaucome (collyre), anxiété, hyperthyroïdie, migraine.",
      "Cardiosélectif = bloque β1 sans bloquer β2 : préféré chez l'asthmatique léger, le diabétique, le patient avec troubles circulatoires. Ce n'est pas « sélectif du cœur ».",
      "ASI (activité sympathomimétique intrinsèque) = agoniste partiel : utile si le patient (souvent âgé) fait trop d'hypotension ou de bradycardie.",
      "Effets indésirables des bêtabloquants : bradycardie, hypotension, Raynaud, troubles sexuels, cauchemars, asthénie ; sans cardiosélectivité : bronchospasme, masquage des signes d'hypoglycémie.",
      "CI des bêtabloquants : asthme et BPCO, bradycardie et hypotension sévères, insuffisance cardiaque décompensée, BAV, choc cardiogénique, angor de Prinzmetal, phéochromocytome non traité.",
      "Jamais d'arrêt brutal d'un bêtabloquant : effet rebond (aggravation de l'angor). Si pouls < 50/min, la dose est diminuée.",
      "Antidote spécifique d'une intoxication aux bêtabloquants : le glucagon IV.",
      "Inhibiteurs calciques : bloquent les canaux calciques CaV1.2 (canaux L) du cœur et des vaisseaux.",
      "Vérapamil et diltiazem : effets cardiaques marqués (ralentissent le cœur). Dihydropyridines (suffixe -dipine) : surtout vasodilatatrices.",
      "Indications : HTA, angor, troubles du rythme (vérapamil, diltiazem) ; nicardipine IV pour l'HTA maligne ou la pré-éclampsie ; nimodipine après hémorragie méningée ; nifédipine dans le Raynaud.",
      "Effets indésirables : hypotension, œdèmes des membres inférieurs, céphalées et flush (DHP), constipation (vérapamil), bradycardie (vérapamil, diltiazem).",
      "CI : grossesse et allaitement, hypotension ; pour vérapamil et diltiazem, BAV 2-3 non appareillés et insuffisance cardiaque."
    ],
    fiche_complete: {
      essentiel: [
        "Bêtabloquants : bloquent les <b>récepteurs β1</b> ; ils ralentissent et économisent le cœur et font baisser la rénine.",
        "Inhibiteurs calciques : bloquent les <b>canaux calciques L</b> ; <b>vérapamil/diltiazem</b> = cœur, <b>DHP</b> = vaisseaux.",
        "Les deux : HTA, angor ; vérapamil, diltiazem et bêtabloquants aussi pour certains troubles du rythme.",
        "Associer bêtabloquant + vérapamil ou diltiazem expose à la <b>bradycardie</b> et au <b>bloc auriculo-ventriculaire</b>.",
        "Surveillance : <b>pouls, TA, ECG</b> ; bêtabloquant jamais arrêté brutalement."
      ],
      sections: [
        { h: "Rappel : les récepteurs β-adrénergiques",
          tab: { h: ["Récepteur", "Localisation", "Effet de l'activation"], r: [
            ["β1", "Cœur", "Fréquence, excitabilité, contraction, vitesse de conduction augmentées"],
            ["β1", "Rein (cellules juxtaglomérulaires)", "Sécrétion de rénine (angiotensine II, aldostérone)"],
            ["β2", "Poumons", "Bronchodilatation"],
            ["β2", "Foie, muscles", "Glycogénolyse"],
            ["β2, β3", "Vaisseaux", "Vasodilatation"]] } },
        { h: "Propriétés des bêtabloquants",
          def: [["Cardiosélectivité", "Bloque β1 et pas β2. Utile chez l'asthmatique ou le BPCO léger (à faible dose), le diabétique, le patient avec troubles circulatoires. Exemples : aténolol, bisoprolol, métoprolol, nébivolol."],
            ["Activité sympathomimétique intrinsèque (ASI)", "Le bêtabloquant est un agoniste partiel : il remplace l'adrénaline sans bloquer totalement. Utile quand le patient fait trop d'hypotension ou de bradycardie (sujet âgé). Exemples : acébutolol, céliprolol, pindolol."],
            ["Vasodilatation directe", "Exemple du nébivolol (antagoniste α1, agoniste β3, antioxydant) : meilleure baisse de TA à plus faible dose."]],
          l: ["Lipophiles (propranolol, métoprolol, carvédilol) : passent la barrière hémato-encéphalique, d'où cauchemars, insomnie. Peu lipophiles (aténolol, nadolol) : élimination rénale.", "Demi-vie très variable : 2 h (pindolol) à 27 h (nébivolol).", "Formes IV (propranolol, aténolol, labétalol, esmolol) : crise hypertensive sévère, troubles du rythme, phase aiguë de l'infarctus. Collyres pour le glaucome."] },
        { h: "Bêtabloquants : effets indésirables et contre-indications",
          l: ["Bradycardie, hypotension, syndrome de Raynaud, troubles sexuels, asthénie, cauchemars et insomnie (passage cérébral).", "Non cardiosélectifs : aggravation de l'asthme ou de la BPCO, de l'artériopathie ; hypoglycémie et masquage de ses signes (diabétique : renforcer l'autosurveillance).", "CI : asthme et BPCO, bradycardie sévère, hypotension sévère, insuffisance cardiaque décompensée, troubles de conduction graves et BAV, choc cardiogénique, angor de Prinzmetal, phéochromocytome non traité."] },
        { h: "Bêtabloquants : surveillance et précautions",
          l: ["Pouls et TA ; diminuer la dose si bradycardie < 50/min ; ECG avant le début du traitement.", "Arrêt toujours progressif : après un traitement prolongé, les récepteurs β1 sont plus nombreux (upregulation) et un arrêt brutal provoque un effet rebond avec aggravation de l'angor.", "Associations déconseillées : antiarythmiques de classes I et III, vérapamil et diltiazem (bloc AV, inotrope négatif). À prendre en compte : DHP, antihypertenseurs centraux, antidépresseurs, antipsychotiques (hypotension)."] },
        { h: "Intoxication aux bêtabloquants",
          l: ["Signes : bradycardie, hypotension, BAV, choc cardiogénique, QRS élargis, QT long, torsades ; bronchospasme ; convulsions, confusion, coma.", "Traitement symptomatique : atropine ou isoprénaline, électrodes externes, remplissage et adrénaline, oxygène, β2-mimétiques, benzodiazépines si convulsions ; charbon activé dans l'heure.", "Antidote spécifique : glucagon IV."] },
        { h: "Inhibiteurs calciques : les familles",
          tab: { h: ["Famille", "Molécules", "Site d'action préférentiel", "Effet dominant"], r: [
            ["Phénylalkylamine", "Vérapamil (Isoptine)", "Cœur (canaux ouverts, inhibition fréquence-dépendante)", "Inotrope, chronotrope et dromotrope négatifs marqués"],
            ["Benzothiazépine", "Diltiazem (Tildiem)", "Cœur", "Effets cardiaques marqués + vasodilatation"],
            ["Dihydropyridines (DHP, -dipine)", "Amlodipine, nicardipine, nifédipine, lercanidipine, félodipine...", "Vaisseaux (canaux inactivés, inhibition voltage-dépendante)", "Vasodilatation, effets cardiaques faibles"]] } },
        { h: "Inhibiteurs calciques : indications",
          l: ["Majeures : HTA (baisse du débit pour vérapamil/diltiazem, baisse des résistances pour les DHP) ; angor (moins de travail cardiaque ou plus d'apport en O2 par dilatation coronaire) ; certains troubles du rythme (vérapamil, diltiazem).", "Mineures : syndrome de Raynaud (nifédipine) ; HTA péri-opératoire (clévidipine, nicardipine IV) ; HTA maligne et pré-éclampsie (nicardipine IV) ; déficits neurologiques après hémorragie méningée (nimodipine).", "Hors cardiologie : traitement de fond de 2e intention des migraines et algies vasculaires de la face (vérapamil).", "Diltiazem IV : certaines crises de tachycardie."] },
        { h: "Inhibiteurs calciques : pharmacocinétique, effets indésirables, CI",
          l: ["Absorption > 90 % mais 1er passage hépatique ; métabolisme par les CYP450.", "Demi-vie courte (nicardipine 4 h : formes LP), intermédiaire (lacidipine 19 h) ou longue (amlodipine > 35 h : 1 prise par jour, moins de tachycardie réflexe).", "Communs : hypotension, œdèmes des membres inférieurs (surtout DHP), céphalées et vertiges (surtout DHP), constipation (surtout vérapamil).", "Propres aux DHP : flush, tachycardie réflexe transitoire (sauf LP). Propres à vérapamil/diltiazem : bradycardie, baisse de la contractilité.", "CI communes : grossesse et allaitement, hypersensibilité, hypotension. Vérapamil/diltiazem : BAV 2e-3e degré non appareillés, insuffisance cardiaque.", "Pas d'adaptation dans l'insuffisance rénale pour amlodipine, vérapamil, diltiazem ; prudence chez le cirrhotique ; chez le sujet âgé, augmentation progressive des doses."] },
        { h: "Inhibiteurs calciques : interactions et surdosage",
          l: ["Vérapamil ou diltiazem + dantrolène : contre-indiqué (fibrillation ventriculaire).", "Vérapamil ou diltiazem + bradycardisants (amiodarone, ivabradine, bêtabloquants, digoxine) : déconseillé (bradycardie, bloc AV).", "Diltiazem + dérivés de l'ergot de seigle (nécrose des extrémités) ou + nifédipine (hypotension sévère) : contre-indiqués.", "Intoxication (1 à 3 h après) : bradycardie, BAV, hypotension, choc, coma, hyperglycémie. Traitement non spécifique : remplissage, amines, sels de calcium, glucagon, insuline-glucose, assistance circulatoire."] }
      ],
      chiffres: [["< 50 bpm", "fréquence qui impose de diminuer le bêtabloquant"], ["2 à 27 h", "demi-vie des bêtabloquants (pindolol à nébivolol)"], ["> 35 h", "demi-vie de l'amlodipine"], ["4 h", "demi-vie de la nicardipine"], ["1 à 3 h", "délai d'apparition d'une intoxication aux inhibiteurs calciques"]],
      pieges: [
        "« Cardiosélectif » veut dire sélectif des récepteurs β1, pas « qui n'agit que sur le cœur » (les β1 sont aussi dans le rein).",
        "Un bêtabloquant masque les signes d'hypoglycémie (tachycardie, tremblements) : attention chez le diabétique.",
        "Les DHP ne ralentissent pas le cœur : elles peuvent même donner une tachycardie réflexe.",
        "Les œdèmes des chevilles sous amlodipine sont un effet indésirable, pas un signe d'insuffisance cardiaque par défaut.",
        "Bêtabloquant + vérapamil ou diltiazem : association déconseillée."
      ],
      cas: [
        { t: "Patient sous bisoprolol, pouls à 46/min, fatigue, TA 95/60.", r: ["Ne pas administrer la dose sans avis médical.", "Prévenir le médecin : la posologie doit être diminuée (bradycardie < 50/min).", "ECG, recherche d'un autre médicament bradycardisant (vérapamil, diltiazem, amiodarone, digoxine).", "Ne jamais arrêter brutalement : risque de rebond angineux."] }
      ],
      retenir: [
        "Bêtabloquants : -olol, β1, ralentissent le cœur, CI dans l'asthme, arrêt progressif, antidote glucagon.",
        "Cardiosélectif pour l'asthmatique léger, le diabétique, l'artéritique ; ASI pour celui qui baisse trop.",
        "Inhibiteurs calciques : vérapamil/diltiazem = cœur ; -dipine = vaisseaux.",
        "DHP : œdèmes des chevilles, céphalées, flush ; vérapamil : constipation.",
        "Surveiller pouls, TA, ECG, et les associations bradycardisantes."
      ],
      doutes: [
        "Pour l'insuffisance cardiaque, le cours indique « Effets ? » sans expliquer pourquoi les bêtabloquants sont utilisés ; aucune question sur ce mécanisme.",
        "Le cours cite la nicardipine IV dans la pré-éclampsie alors que la grossesse figure dans les contre-indications communes des inhibiteurs calciques : à faire préciser par le formateur."
      ]
    },
    questions: [
      { t: "qcm", q: "Quels récepteurs les bêtabloquants bloquent-ils principalement pour leurs effets cardiovasculaires ?", c: ["Les récepteurs alpha-1", "Les récepteurs bêta-1", "Les récepteurs H1", "Les récepteurs muscariniques"], r: 1, e: "Récepteurs β1 du cœur et des cellules juxtaglomérulaires du rein." },
      { t: "multi", q: "Quels effets cardiaques produisent les bêtabloquants ?", c: ["Chronotrope négatif", "Inotrope négatif", "Dromotrope négatif", "Inotrope positif"], r: [0, 1, 2], e: "Ils sont aussi bathmotrope et lusitrope négatifs." },
      { t: "qcm", q: "Que signifie « bêtabloquant cardiosélectif » ?", c: ["Il n'agit que sur le cœur", "Il ne passe pas dans le sang", "Il bloque les récepteurs β2 seulement", "Il bloque les récepteurs β1 sans bloquer les β2"], r: 3, e: "Les récepteurs β1 existent aussi dans le rein : cardiosélectif ne veut pas dire sélectif du cœur." },
      { t: "qcm", q: "Chez quel patient préfère-t-on un bêtabloquant avec ASI ?", c: ["Un patient âgé dont la TA et le pouls baissent trop", "Un patient asthmatique sévère", "Un patient en choc cardiogénique", "Un patient jeune très tachycarde"], r: 0, e: "L'agoniste partiel ne bloque pas totalement les récepteurs." },
      { t: "multi", q: "Quelles sont des contre-indications des bêtabloquants ?", c: ["Asthme et BPCO", "Bradycardie sévère", "Insuffisance cardiaque décompensée", "Hypertension artérielle"], r: [0, 1, 2], e: "L'HTA est une indication. Aussi : BAV, choc cardiogénique, angor de Prinzmetal, phéochromocytome non traité." },
      { t: "qcm", q: "Pourquoi un bêtabloquant demande-t-il une vigilance particulière chez le diabétique ?", c: ["Il provoque une hyperglycémie majeure", "Il masque les signes d'hypoglycémie", "Il augmente systématiquement les besoins en insuline", "Il est contre-indiqué chez tout diabétique"], r: 1, e: "Il faut renforcer l'autosurveillance glycémique." },
      { t: "vf", q: "On peut arrêter brutalement un bêtabloquant pris depuis plusieurs années.", r: false, e: "Risque d'effet rebond (upregulation des récepteurs β1) avec aggravation de l'angor : arrêt progressif." },
      { t: "qcm", q: "Sous bêtabloquant, en dessous de quelle fréquence cardiaque le cours indique-t-il de diminuer la posologie ?", c: ["50/min", "80/min", "60/min", "30/min"], r: 0, e: "Bradycardie < 50 bpm : réduction de dose." },
      { t: "qcm", q: "Quel est l'antidote spécifique d'une intoxication aux bêtabloquants ?", c: ["La naloxone", "Le flumazénil", "Le glucagon IV", "La vitamine K"], r: 2, e: "Le glucagon agit sur un autre mécanisme que les récepteurs bêta." },
      { t: "qcm", q: "Quel effet indésirable central est favorisé par les bêtabloquants lipophiles ?", c: ["Les cauchemars et l'insomnie", "La toux sèche", "L'œdème des chevilles", "La gynécomastie"], r: 0, e: "Les plus lipophiles (propranolol, métoprolol) passent la barrière hémato-encéphalique." },
      { t: "qcm", q: "Quelle est la cible des inhibiteurs calciques ?", c: ["Les canaux sodiques rapides", "Les récepteurs de l'angiotensine II", "Les canaux potassiques", "Les canaux calciques CaV1.2 (canaux L)"], r: 3, e: "Présents dans le cœur et les muscles lisses des vaisseaux." },
      { t: "qcm", q: "Quels inhibiteurs calciques ont des effets cardiaques marqués (ralentissent le cœur) ?", c: ["Amlodipine et nifédipine", "Vérapamil et diltiazem", "Lercanidipine et félodipine", "Nicardipine et nimodipine"], r: 1, e: "Les dihydropyridines (-dipine) agissent surtout sur les vaisseaux." },
      { t: "qcm", q: "Quel effet indésirable est typique de l'amlodipine (dihydropyridine) ?", c: ["Œdèmes des membres inférieurs", "Bradycardie sévère", "Toux sèche", "Hypokaliémie"], r: 0, e: "Aussi céphalées, vertiges, flush." },
      { t: "qcm", q: "Quel inhibiteur calcique donne surtout de la constipation ?", c: ["L'amlodipine", "La nicardipine", "Le vérapamil", "La nimodipine"], r: 2, e: "La constipation est surtout liée au vérapamil." },
      { t: "qcm", q: "Quel inhibiteur calcique est utilisé en IV pour une HTA maligne ou une pré-éclampsie ?", c: ["Le vérapamil", "Le diltiazem oral", "L'amlodipine", "La nicardipine"], r: 3, e: "La clévidipine sert à l'HTA péri-opératoire, la nimodipine après une hémorragie méningée." },
      { t: "multi", q: "Quelles sont les contre-indications propres au vérapamil et au diltiazem ?", c: ["BAV du 2e ou 3e degré non appareillé", "Insuffisance cardiaque", "Hypertension artérielle", "Angor stable"], r: [0, 1], e: "HTA et angor sont des indications." },
      { t: "vf", q: "Associer un bêtabloquant au vérapamil ou au diltiazem est déconseillé car cela expose à une bradycardie et à un bloc auriculo-ventriculaire.", r: true, e: "Les deux ralentissent le cœur et la conduction." },
      { t: "vf", q: "Les inhibiteurs calciques sont dépourvus d'effet sur la tension artérielle.", r: false, e: "L'hypotension est même leur premier effet indésirable commun ; l'HTA est une de leurs indications majeures." },
      { t: "qcm", q: "Pourquoi l'amlodipine se prend-elle une seule fois par jour ?", c: ["Elle est très toxique", "Elle s'élimine en 30 minutes", "Elle n'est active que la nuit", "Sa demi-vie est longue (plus de 35 h)"], r: 3, e: "Les formes à demi-vie longue lissent les concentrations et donnent moins de tachycardie réflexe." },
      { t: "qcm", q: "M. T., diabétique sous insuline et propranolol, fait un malaise : glycémie 0,45 g/L, sans tremblements ni palpitations. Comment l'expliquer ?", c: ["Le propranolol provoque une hyperglycémie", "Le bêtabloquant non cardiosélectif masque les signes adrénergiques de l'hypoglycémie", "L'insuline est inactivée par le propranolol", "Ce n'est pas une hypoglycémie"], r: 1, e: "Tachycardie et tremblements sont bloqués : l'hypoglycémie passe inaperçue. D'où un renforcement de l'autosurveillance." },
      { t: "multi", q: "Quels bêtabloquants sont cardiosélectifs ?", c: ["Aténolol", "Bisoprolol", "Métoprolol", "Propranolol", "Nadolol"], r: [0, 1, 2], e: "Propranolol et nadolol sont non cardiosélectifs : à éviter chez l'asthmatique." },
      { t: "qcm", q: "Laquelle de ces propositions sur les bêtabloquants est FAUSSE ?", c: ["Ils sont contre-indiqués dans l'asthme", "Leur arrêt doit être progressif", "Le glucagon IV est leur antidote", "Ils augmentent la sécrétion de rénine"], r: 3, e: "Ils bloquent les β1 des cellules juxtaglomérulaires : la rénine baisse, ce qui participe à la baisse de TA." },
      { t: "qcm", q: "Un patient a un asthme léger et une indication de bêtabloquant. Que prévoit le cours ?", c: ["Bêtabloquant non cardiosélectif à forte dose", "Aucun bêtabloquant n'est jamais possible", "Bêtabloquant cardiosélectif à faible posologie", "Bêtabloquant en collyre uniquement"], r: 2, e: "Formes légères d'asthme ou de BPCO : cardiosélectif à faible dose. L'asthme reste une contre-indication des formes non sélectives." },
      { t: "qcm", q: "Quel bêtabloquant passe le plus facilement la barrière hémato-encéphalique ?", c: ["L'aténolol", "Le nadolol", "Le propranolol", "Le pindolol"], r: 2, e: "Propranolol, métoprolol, carvédilol sont très lipophiles (cauchemars, insomnie). Aténolol, nadolol, pindolol sont peu lipophiles." },
      { t: "qcm", q: "Pourquoi l'arrêt brutal d'un bêtabloquant aggrave-t-il l'angor ?", c: ["Le cœur a fabriqué plus de récepteurs β1 et devient hypersensible aux catécholamines", "Le bêtabloquant se transforme en adrénaline", "Les coronaires se bouchent par un caillot", "Les récepteurs β2 disparaissent"], r: 0, e: "Upregulation : sans blocage, l'adrénaline stimule beaucoup de récepteurs d'un coup (effet rebond)." },
      { t: "qcm", q: "Dans une intoxication aux bêtabloquants, comment traite-t-on la bradycardie (traitement symptomatique) ?", c: ["Furosémide IV", "Vérapamil IV", "Atropine ou isoprénaline IV, électrodes externes", "Amiodarone IV"], r: 2, e: "Le glucagon IV reste l'antidote spécifique ; vérapamil et amiodarone aggraveraient la bradycardie." },
      { t: "multi", q: "Lors d'une intoxication aux inhibiteurs calciques avec hypotension, quels traitements cite le cours ?", c: ["Remplissage vasculaire", "Sels de calcium", "Glucagon", "Insuline-glucose", "Flumazénil"], r: [0, 1, 2, 3], e: "Le flumazénil est l'antidote des benzodiazépines. On cite aussi les amines pressives et l'assistance circulatoire." },
      { t: "qcm", q: "Quelle association est contre-indiquée avec le diltiazem ?", c: ["La nifédipine", "L'amlodipine en collyre", "Le paracétamol", "Le furosémide"], r: 0, e: "Diltiazem + nifédipine : surdosage en nifédipine et hypotension sévère. Les dérivés de l'ergot de seigle sont aussi contre-indiqués." },
      { t: "qcm", q: "Vérapamil ou diltiazem associés au dantrolène : quel risque ?", c: ["Hypoglycémie", "Fibrillation ventriculaire", "Toux", "Œdème des chevilles"], r: 1, e: "Association contre-indiquée." },
      { t: "qcm", q: "Quelle dihydropyridine a une demi-vie courte justifiant des formes LP ?", c: ["L'amlodipine", "La lacidipine", "La nicardipine", "Toutes ont la même demi-vie"], r: 2, e: "Nicardipine 4 h ; lacidipine 19 h ; amlodipine > 35 h (1 prise par jour)." },
      { t: "qcm", q: "Mme G., 70 ans, sous amlodipine, a des chevilles gonflées, sans essoufflement ni prise de poids rapide. Quelle est l'hypothèse la plus probable ?", c: ["Un effet indésirable fréquent des dihydropyridines", "Une hyperkaliémie", "Un surdosage digitalique", "Une thrombopénie"], r: 0, e: "Œdème des membres inférieurs = effet indésirable typique des DHP. On le signale ; une insuffisance cardiaque reste à éliminer si d'autres signes apparaissent." },
      { t: "qcm", q: "Laquelle de ces propositions sur les inhibiteurs calciques est FAUSSE ?", c: ["Pas d'adaptation de dose de l'amlodipine en cas d'insuffisance rénale", "Les DHP se fixent sur la face extracellulaire du canal", "Le vérapamil a besoin que le canal soit ouvert pour s'y fixer", "Les DHP agissent surtout sur le cœur"], r: 3, e: "Les DHP agissent surtout sur les vaisseaux (canaux inactivés) ; vérapamil et diltiazem sur le cœur." },
      { t: "multi", q: "Quelles sont des indications non cardiovasculaires des bêtabloquants ?", c: ["Glaucome (collyre)", "Hyperthyroïdie", "Traitement de fond des migraines", "Troubles anxieux (tachycardie, tremblements)", "Toux chronique"], r: [0, 1, 2, 3], e: "La toux n'est pas une indication ; ils peuvent au contraire aggraver un bronchospasme." },
      { t: "qcm", q: "Dans quel délai apparaissent les signes d'une intoxication aux inhibiteurs calciques ?", c: ["En quelques secondes", "Une semaine", "24 à 48 heures", "1 à 3 heures"], r: 3, e: "Toxicité dose-dépendante ; le charbon activé est réservé aux intoxications vues dans l'heure." }
    ],
    ouvertes: [
      { q: "Quelle surveillance infirmière et quels conseils pour un patient qui débute un bêtabloquant ?", attendu: "Mesurer pouls et TA avant chaque prise au début ; prévenir si le pouls est sous 50/min ou en cas d'hypotension ; ECG avant le début. Rechercher un bronchospasme (dyspnée, sifflements), un Raynaud, une fatigue, des cauchemars, des troubles sexuels. Chez le diabétique, renforcer l'autosurveillance glycémique car les signes d'hypoglycémie sont masqués. Expliquer qu'il ne faut jamais arrêter brutalement (rebond angineux) et signaler les autres médicaments ralentissant le cœur.", cles: ["pouls", "tension", "50", "bronchospasme", "hypoglycémie", "arrêt progressif", "rebond"] },
      { q: "Compare vérapamil-diltiazem et dihydropyridines : site d'action, indications et effets indésirables.", attendu: "Vérapamil et diltiazem se fixent dans le canal calcique ouvert et agissent surtout sur le cœur : effets inotrope, chronotrope et dromotrope négatifs. Indications : HTA, angor, certains troubles du rythme. Effets indésirables : bradycardie, baisse de contractilité, constipation (vérapamil) ; CI en cas de BAV 2-3 non appareillé ou d'insuffisance cardiaque. Les dihydropyridines (amlodipine, nicardipine) se fixent sur le canal inactivé des vaisseaux : vasodilatation. Indications : HTA, angor, Raynaud, nicardipine IV pour l'HTA maligne. Effets indésirables : œdèmes des chevilles, céphalées, flush, tachycardie réflexe.", cles: ["cœur", "vaisseaux", "bradycardie", "constipation", "vasodilatation", "œdèmes", "céphalées", "flush"] }
    ]
  });

  /* ---------- 5. IEC, sartans et diurétiques ---------- */
  IFSI.ifsi({ id: "e-b1bm-iec-sartans-diuretiques", chapitre: CH, nom: "IEC, sartans et diurétiques", icone: "💧", couleur: ROUGE, lieu: "Cardiologie",
    sources: ["Les IEC et les sartans", "Les diurétiques (parties 1 et 2)"],
    fiche: [
      "IEC (suffixe -pril : ramipril, périndopril, captopril) : bloquent la transformation de l'angiotensine I en angiotensine II et augmentent la bradykinine.",
      "Sartans ou ARA II (suffixe -sartan : losartan, valsartan, candésartan) : bloquent les récepteurs de l'angiotensine II.",
      "Indications : HTA (IEC en 1re intention), après un SCA, insuffisance cardiaque ; néphropathie diabétique pour les IEC.",
      "Effets indésirables des IEC : toux sèche (fréquente), hypotension orthostatique, hyperkaliémie, insuffisance rénale fonctionnelle, angioœdème (excès de bradykinine).",
      "IEC et sartans : contre-indiqués aux 2e et 3e trimestres de grossesse et en cas d'hyperkaliémie. Surveiller TA, kaliémie et créatinine.",
      "Attention aux associations hyperkaliémiantes : sels de potassium, spironolactone, AINS.",
      "Sacubitril (inhibiteur de la néprilysine) + sartan : insuffisance cardiaque avec FEVG ≤ 35 %.",
      "Diurétiques : font éliminer le sodium et donc l'eau. Indications : insuffisance cardiaque, HTA, œdèmes, ascite.",
      "Diurétique de l'anse (furosémide, Lasilix) : le plus puissant et le plus rapide ; IV dans l'OAP et la poussée hypertensive sévère.",
      "Thiazidiques (hydrochlorothiazide, indapamide) : tube contourné distal, moins puissants.",
      "Anse et thiazidiques sont hypokaliémiants ; spironolactone et amiloride épargnent le potassium (hyperkaliémiants).",
      "Spironolactone : gynécomastie et impuissance chez l'homme, troubles des règles chez la femme.",
      "Surveillance des diurétiques : ionogramme (Na, K), poids, signes de déshydratation, TA, fonction rénale, glycémie et uricémie. Attention au lithium et au sujet âgé."
    ],
    fiche_complete: {
      essentiel: [
        "IEC (-pril) et sartans (-sartan) agissent sur le <b>système rénine-angiotensine</b> : ce sont des antihypertenseurs.",
        "Leurs risques : <b>hyperkaliémie</b>, <b>insuffisance rénale fonctionnelle</b>, hypotension ; la <b>toux sèche</b> et l'angioœdème sont propres aux IEC.",
        "Diurétiques : <b>anse</b> (furosémide, le plus puissant), <b>thiazidiques</b>, <b>épargneurs de potassium</b> (spironolactone, amiloride).",
        "Anse et thiazidiques font <b>baisser</b> le potassium ; les épargneurs le font <b>monter</b>.",
        "Surveillance : TA, <b>kaliémie</b>, créatinine, poids, hydratation."
      ],
      sections: [
        { h: "IEC et sartans : généralités",
          l: ["Voie orale, en général 1 prise par jour, souvent le matin (sauf captopril) ; alimentation sans importance.", "Élimination rénale sous forme active : adaptation de la dose à la fonction rénale."],
          tab: { h: ["", "IEC", "Sartans (ARA II)"], r: [
            ["Suffixe", "-pril", "-sartan"],
            ["Mécanisme", "Bloquent l'enzyme de conversion (angiotensine I → II) ; la bradykinine augmente", "Bloquent les récepteurs de l'angiotensine II"],
            ["Indications", "HTA (1re intention), post-SCA, insuffisance cardiaque (FEVG ≤ 40 %), néphropathie diabétique", "HTA, post-SCA, insuffisance cardiaque"],
            ["Effets propres", "Toux sèche, angioœdème", "Entéropathie grave rare sous olmésartan (diarrhée chronique, perte de poids)"],
            ["Effets communs", "Hypotension orthostatique, hyperkaliémie, insuffisance rénale fonctionnelle", "Idem (IR surtout avec un AINS)"]] } },
        { h: "IEC et sartans : contre-indications et interactions",
          l: ["IEC : allergie, hyperkaliémie, sténose bilatérale des artères rénales, antécédent d'angioœdème, grossesse (2e et 3e trimestres), allaitement.", "Sartans : allergie, hyperkaliémie, insuffisance rénale sévère, grossesse (2e et 3e trimestres) ; sténose bilatérale des artères rénales = précaution d'emploi.", "Grossesse : risque d'hypotension fœtale, d'oligoamnios, de retard de croissance et de mort fœtale in utero.", "Interactions : médicaments hyperkaliémiants (sels de potassium, spironolactone, diurétiques épargneurs) et AINS (hyperkaliémie + insuffisance rénale).", "2019 : retrait de lots de valsartan à cause d'impuretés de fabrication."] },
        { h: "Sacubitril",
          p: ["Inhibe la néprilysine, enzyme qui détruit les peptides natriurétiques : leurs effets vasodilatateur et diurétique augmentent. Toujours associé à un sartan, par voie orale avec un repas léger. Indication : insuffisance cardiaque symptomatique avec FEVG ≤ 35 %. Effets indésirables : ceux des sartans + angioœdème."] },
        { h: "Surveillance des IEC et sartans",
          l: ["Efficacité et surdosage : mesure de la TA.", "Biologie : kaliémie et clairance de la créatinine.", "Interrogatoire : toux, diarrhées.", "Pas de dosage du médicament dans le sang."] },
        { h: "Les familles de diurétiques",
          tab: { h: ["Famille", "Site", "Exemple", "Effet sur le potassium"], r: [
            ["De l'anse", "Branche ascendante de l'anse de Henlé (transporteur Na/K/2Cl)", "Furosémide (Lasilix), bumétanide", "Hypokaliémiant"],
            ["Thiazidiques", "Tube contourné distal (transporteur Na/Cl)", "Hydrochlorothiazide (Esidrex), indapamide (Fludex)", "Hypokaliémiant"],
            ["Anti-aldostérones", "Fin du tube distal, tube collecteur", "Spironolactone (Aldactone), éplérénone", "Épargneur (hyperkaliémiant)"],
            ["Bloqueurs des canaux sodiques", "Fin du tube distal, tube collecteur", "Amiloride (Modamide), triamtérène", "Épargneur (hyperkaliémiant)"],
            ["Anti-vasopressine", "Tube collecteur (récepteur V2)", "Tolvaptan", "Élimine l'eau sans sodium"]] },
          l: ["Épargneurs : effet diurétique faible et retardé de quelques heures, surtout utilisés en association pour corriger la kaliémie.", "Mannitol (IV) : diurétique osmotique pour les oligo-anuries récentes, certains œdèmes cérébraux, l'hypertension intraoculaire.", "Acétazolamide : inhibiteur de l'anhydrase carbonique (hypertension oculaire, alcalose métabolique)."] },
        { h: "Indications des diurétiques",
          l: ["Insuffisance cardiaque (œdèmes), HTA, œdèmes rénaux, hépatiques, pulmonaires, ascite cirrhotique.", "Furosémide, bumétanide, canrénone injectables : urgences (poussée hypertensive sévère, œdème aigu du poumon).", "Rarement seuls : dans l'HTA avec un bêtabloquant, un IEC ou un inhibiteur calcique ; dans l'insuffisance cardiaque avec un IEC.", "Anti-aldostérones : hyperaldostéronisme primaire ou secondaire. Tolvaptan : polykystose rénale (Jinarc), hyponatrémie du SIADH (Samsca)."] },
        { h: "Effets indésirables des diurétiques",
          tab: { h: ["Famille", "Effets indésirables"], r: [
            ["Hypokaliémiants (anse, thiazidiques)", "Hyponatrémie, hypokaliémie (fatigue, crampes, troubles du rythme), hypovolémie (hypotension orthostatique), hyperuricémie (goutte), hyperglycémie"],
            ["Anse en plus", "Hypocalcémie, troubles auditifs transitoires, néphrotoxicité"],
            ["Thiazidiques en plus", "Hypercalcémie, hausse du cholestérol et des triglycérides, allergie cutanée, photosensibilisation"],
            ["Hyperkaliémiants", "Hyperkaliémie (troubles du rythme), hyperchlorémie, hypocalcémie"],
            ["Spironolactone en plus", "Gynécomastie et impuissance (homme), douleurs des seins et troubles des règles (femme)"]] } },
        { h: "Contre-indications, surveillance et interactions des diurétiques",
          l: ["Anse : grossesse et allaitement, allergie aux sulfamides, hypovolémie ou déshydratation, obstacle sur les voies urinaires, encéphalopathie hépatique.", "Thiazidiques : allergie aux sulfamides, insuffisance rénale sévère, encéphalopathie hépatique.", "Épargneurs : hyperkaliémie, association au potassium.", "Surveillance : ionogramme (natrémie, kaliémie), signes de déshydratation, poids, fonction rénale, TA, ECG, glycémie (diabétique), uricémie (goutteux).", "Hypokaliémiants au long cours : sels de potassium ou association à un épargneur (Modurétic = hydrochlorothiazide + amiloride).", "Sujet âgé : risque de déshydratation (boit moins). Insuffisance rénale : risque d'hyperkaliémie ; les diurétiques de l'anse restent utilisables.", "Interactions : lithium (surdosage), AINS (insuffisance rénale), autres hypokaliémiants (corticoïdes, laxatifs, digitaliques), médicaments donnant des torsades, IEC (hypotension brutale avec l'anse, insuffisance rénale)."],
          note: "Surdosage : déshydratation, troubles électrolytiques, soif, bouche sèche, confusion, crampes, troubles du rythme. Correction progressive de l'hyponatrémie." }
      ],
      chiffres: [["≤ 40 %", "FEVG : IEC en 1re intention dans l'insuffisance cardiaque"], ["≤ 35 %", "FEVG : indication du sacubitril-sartan"], ["2e et 3e trimestres", "grossesse : contre-indication des IEC et sartans"], ["0,5 à 3 h", "demi-vie du furosémide"], ["13 à 25 h", "demi-vie de l'indapamide"], ["180 L/j", "urine primitive filtrée par les glomérules"]],
      pieges: [
        "La toux sèche est un effet des IEC (bradykinine), pas des sartans : on peut passer à un sartan.",
        "IEC + spironolactone ou sels de potassium : risque d'hyperkaliémie, pas d'hypokaliémie.",
        "Furosémide = hypokaliémiant ; spironolactone = hyperkaliémiant (épargneur).",
        "Diurétique de l'anse = hypocalcémie ; thiazidique = hypercalcémie.",
        "Diurétique + lithium : risque de surdosage en lithium."
      ],
      cas: [
        { t: "Patient de 85 ans sous furosémide, peu d'appétit, boit peu, crampes, malaise au lever.", r: ["Penser à une déshydratation et à une hypokaliémie dues au diurétique.", "Prendre la TA couché et debout, peser, rechercher les signes de déshydratation.", "Ionogramme (Na, K) et créatinine sur prescription, ECG si hypokaliémie.", "Prévenir le médecin ; encourager l'hydratation si elle est autorisée."] }
      ],
      retenir: [
        "-pril = IEC (toux sèche, angioœdème) ; -sartan = ARA II.",
        "IEC et sartans : TA, kaliémie, créatinine ; CI grossesse T2-T3 et hyperkaliémie.",
        "Furosémide : puissant, rapide, IV dans l'OAP, hypokaliémiant.",
        "Spironolactone : épargneur de potassium, gynécomastie.",
        "Diurétiques : ionogramme, poids, déshydratation (sujet âgé), lithium et AINS."
      ],
      doutes: [
        "Le cours des diurétiques donne un volume urinaire normal de « 3 à 5 L par jour », valeur haute par rapport aux autres cours : aucune question sur ce chiffre.",
        "Sur le schéma des thiazidiques, le cours écrit « blocage réabsorption K+ » alors qu'ils sont présentés ensuite comme hypokaliémiants : on retient qu'ils sont hypokaliémiants."
      ]
    },
    questions: [
      { t: "qcm", q: "Quel est le mécanisme d'action des IEC ?", c: ["Ils bloquent les récepteurs de l'angiotensine II", "Ils bloquent la transformation de l'angiotensine I en angiotensine II", "Ils bloquent les canaux calciques", "Ils bloquent les récepteurs β1"], r: 1, e: "Ils augmentent aussi la bradykinine, d'où la toux et l'angioœdème." },
      { t: "qcm", q: "Quel suffixe désigne un sartan (ARA II) ?", c: ["-pril", "-olol", "-dipine", "-sartan"], r: 3, e: "Losartan, valsartan, candésartan, irbésartan, olmésartan." },
      { t: "qcm", q: "Quel effet indésirable fréquent des IEC est lié à l'excès de bradykinine ?", c: ["La toux sèche", "La constipation", "L'hypoglycémie", "La bradycardie"], r: 0, e: "Peu grave mais invalidante ; l'angioœdème est l'autre effet lié à la bradykinine." },
      { t: "multi", q: "Quels sont des effets indésirables communs aux IEC et aux sartans ?", c: ["Hyperkaliémie", "Hypotension orthostatique", "Insuffisance rénale fonctionnelle", "Hypokaliémie"], r: [0, 1, 2], e: "Ils font monter le potassium, pas baisser." },
      { t: "qcm", q: "À quel moment de la grossesse les IEC et les sartans sont-ils contre-indiqués ?", c: ["Uniquement le 1er mois", "Jamais", "Aux 2e et 3e trimestres", "Uniquement pendant l'accouchement"], r: 2, e: "Risque d'hypotension fœtale, d'oligoamnios, de retard de croissance et de mort fœtale in utero." },
      { t: "multi", q: "Avec un IEC, quelles associations exposent à une hyperkaliémie ?", c: ["Sels de potassium", "Spironolactone", "AINS", "Furosémide"], r: [0, 1, 2], e: "Le furosémide est hypokaliémiant. Les AINS ajoutent un risque d'insuffisance rénale." },
      { t: "multi", q: "Quelle surveillance biologique sous IEC ou sartan ?", c: ["Kaliémie", "Clairance de la créatinine", "INR", "Dosage sanguin du médicament"], r: [0, 1], e: "Pas de dosage pharmacologique ; la TA surveille l'efficacité." },
      { t: "vf", q: "Un patient qui tousse sous IEC peut se voir proposer un sartan, qui ne donne pas cette toux.", r: true, e: "La toux est liée à la bradykinine non dégradée, propre aux IEC." },
      { t: "qcm", q: "Quelle est l'indication du sacubitril associé à un sartan ?", c: ["L'insuffisance cardiaque symptomatique avec FEVG ≤ 35 %", "L'HTA légère", "L'angor stable", "La fibrillation auriculaire"], r: 0, e: "Il inhibe la néprilysine et renforce les peptides natriurétiques." },
      { t: "qcm", q: "Où agit le furosémide ?", c: ["Sur le tube collecteur", "Sur le glomérule", "Sur le tube contourné distal", "Sur la branche ascendante de l'anse de Henlé"], r: 3, e: "Il bloque le transporteur Na/K/2Cl : c'est un diurétique de l'anse." },
      { t: "qcm", q: "Quel diurétique est utilisé en IV dans l'œdème aigu du poumon ?", c: ["Le furosémide", "La spironolactone orale", "L'hydrochlorothiazide", "Le tolvaptan"], r: 0, e: "Diurétique puissant à effet rapide ; aussi bumétanide." },
      { t: "qcm", q: "Lequel de ces diurétiques est un épargneur de potassium ?", c: ["L'indapamide", "La spironolactone", "Le furosémide", "L'hydrochlorothiazide"], r: 1, e: "Anti-aldostérone : hyperkaliémiant." },
      { t: "multi", q: "Quels sont des effets indésirables des diurétiques hypokaliémiants ?", c: ["Hypokaliémie", "Hyperuricémie (crises de goutte)", "Hypotension orthostatique", "Gynécomastie"], r: [0, 1, 2], e: "La gynécomastie est propre à la spironolactone." },
      { t: "qcm", q: "Quel trouble du calcium est propre aux thiazidiques ?", c: ["L'hypocalcémie", "Aucun", "L'hypercalcémie", "La calcification des reins"], r: 2, e: "Les diurétiques de l'anse donnent au contraire une hypocalcémie." },
      { t: "qcm", q: "Quel effet indésirable est propre à la spironolactone chez l'homme ?", c: ["La gynécomastie", "La toux", "L'œdème des chevilles", "La photosensibilisation"], r: 0, e: "Par antagonisme des récepteurs aux hormones sexuelles ; impuissance aussi." },
      { t: "vf", q: "Un diurétique peut entraîner un surdosage en lithium.", r: true, e: "Le lithium est moins excrété (compétition avec le sodium dans le tubule)." },
      { t: "multi", q: "Quelle surveillance chez un patient sous diurétique ?", c: ["Ionogramme sanguin (natrémie, kaliémie)", "Poids et signes de déshydratation", "Tension artérielle et fonction rénale", "Taux de prothrombine uniquement"], r: [0, 1, 2], e: "Aussi glycémie chez le diabétique, uricémie chez le goutteux, ECG." },
      { t: "qcm", q: "Pourquoi le sujet âgé sous diurétique est-il particulièrement à risque ?", c: ["Il élimine trop vite le médicament", "Il est souvent allergique", "Il ne peut pas avaler les comprimés", "Il boit souvent moins : risque de déshydratation"], r: 3, e: "Ses apports hydriques diminuent souvent." },
      { t: "qcm", q: "Quelle association fixe sert à limiter l'hypokaliémie d'un thiazidique ?", c: ["Hydrochlorothiazide + amiloride (Modurétic)", "Furosémide + potassium IV systématique", "Aténolol + chlortalidone", "Furosémide + indapamide"], r: 0, e: "L'amiloride épargne le potassium." },
      { t: "qcm", q: "M. K., sous ramipril et spironolactone, a une kaliémie à 6,2 mmol/L. Quelle est la cause la plus probable ?", c: ["Un régime trop pauvre en potassium", "Une erreur de prélèvement certaine", "Une hypovolémie due au ramipril seul", "L'association de deux médicaments hyperkaliémiants"], r: 3, e: "IEC et anti-aldostérone font monter tous deux le potassium : association à surveiller de près." },
      { t: "qcm", q: "Laquelle de ces propositions sur les IEC est FAUSSE ?", c: ["Leur suffixe est -pril", "Ils peuvent donner une toux sèche", "La sténose bilatérale des artères rénales les contre-indique", "Ils sont recommandés au 3e trimestre de grossesse"], r: 3, e: "Contre-indiqués aux 2e et 3e trimestres : hypotension fœtale, oligoamnios, retard de croissance, mort fœtale." },
      { t: "qcm", q: "Mme N., sous périndopril, présente un gonflement brutal des lèvres et de la langue. Que suspectes-tu ?", c: ["Une toux aux IEC", "Un angioœdème lié à l'excès de bradykinine", "Une hyperkaliémie", "Une hypotension orthostatique"], r: 1, e: "Urgence : risque d'obstruction des voies aériennes. Un antécédent d'angioœdème contre-indique ensuite les IEC." },
      { t: "multi", q: "Quelles sont des contre-indications des IEC ?", c: ["Hyperkaliémie", "Sténose bilatérale des artères rénales", "Antécédent d'angioœdème aux IEC", "Grossesse aux 2e et 3e trimestres", "Hypokaliémie"], r: [0, 1, 2, 3], e: "Les IEC font monter le potassium : l'hypokaliémie n'est pas une contre-indication." },
      { t: "qcm", q: "Pour les sartans, la sténose bilatérale des artères rénales est...", c: ["Une contre-indication absolue", "Une indication", "Une précaution d'emploi", "Sans importance"], r: 2, e: "Comparaison piège : contre-indication pour les IEC, précaution d'emploi pour les sartans dans le cours." },
      { t: "qcm", q: "Pourquoi éviter d'associer un AINS à un IEC ?", c: ["Risque d'hyperkaliémie et d'insuffisance rénale", "Risque d'hypokaliémie", "Risque de toux", "Risque d'hypoglycémie"], r: 0, e: "L'AINS est hyperkaliémiant et diminue la filtration rénale." },
      { t: "qcm", q: "Pour quelle FEVG le cours place-t-il les IEC en 1re intention dans l'insuffisance cardiaque ?", c: ["FEVG ≤ 30 %", "FEVG ≤ 35 %", "FEVG ≤ 40 %", "FEVG ≤ 50 %"], r: 2, e: "≤ 40 % pour les IEC ; le sacubitril-sartan est indiqué pour une FEVG ≤ 35 %." },
      { t: "qcm", q: "M. P., 80 ans, sous lithium, débute un diurétique. Quel risque surveilles-tu ?", c: ["Un sous-dosage en lithium", "Un surdosage en lithium", "Une thrombopénie", "Une toux sèche"], r: 1, e: "Le lithium est moins excrété (compétition avec le sodium dans le tubule proximal)." },
      { t: "qcm", q: "Une hypercalcémie apparaît sous diurétique. Quelle famille est la plus probablement en cause ?", c: ["Un diurétique de l'anse", "Le tolvaptan", "Le mannitol", "Un thiazidique"], r: 3, e: "Thiazidiques = hypercalcémie ; diurétiques de l'anse = hypocalcémie." },
      { t: "multi", q: "Quelles sont des contre-indications des diurétiques de l'anse ?", c: ["Grossesse et allaitement", "Allergie aux sulfamides", "Hypovolémie ou déshydratation", "Obstacle sur les voies urinaires", "Œdème aigu du poumon"], r: [0, 1, 2, 3], e: "L'OAP est au contraire une indication du furosémide IV. L'encéphalopathie hépatique est aussi une CI." },
      { t: "qcm", q: "Comment agit le tolvaptan ?", c: ["Il bloque le transporteur Na/K/2Cl", "Il bloque les récepteurs V2 de la vasopressine et fait éliminer l'eau sans sodium", "Il bloque l'aldostérone", "Il augmente l'osmolarité tubulaire"], r: 1, e: "Indications : hyponatrémie du SIADH (Samsca), polykystose rénale (Jinarc)." },
      { t: "qcm", q: "Chez l'insuffisant rénal, quel diurétique le cours dit-il encore utilisable ?", c: ["La spironolactone", "Le triamtérène", "Le furosémide (diurétique de l'anse)", "L'amiloride"], r: 2, e: "Les épargneurs exposent à l'hyperkaliémie dans l'insuffisance rénale ; le triamtérène y est même contre-indiqué si elle est sévère." },
      { t: "qcm", q: "Dans quelle situation utilise-t-on le mannitol IV ?", c: ["Réduction de certains œdèmes cérébraux", "HTA chronique", "Hyperkaliémie", "Insuffisance cardiaque chronique"], r: 0, e: "Diurétique osmotique : aussi oligo-anuries récentes et hypertension intraoculaire." },
      { t: "qcm", q: "Laquelle de ces propositions sur la spironolactone est FAUSSE ?", c: ["C'est un anti-aldostérone", "Elle épargne le potassium", "Elle peut donner une gynécomastie", "On peut l'associer sans risque à des sels de potassium"], r: 3, e: "Association au potassium = contre-indication des diurétiques hyperkaliémiants." },
      { t: "qcm", q: "M. S., sous hydrochlorothiazide, fait une crise de goutte. Quel mécanisme ?", c: ["Hypercalcémie", "Hyperuricémie par moindre élimination des urates", "Hyperkaliémie", "Hypoglycémie"], r: 1, e: "Les diurétiques hypokaliémiants augmentent l'uricémie : contrôle de l'uricémie chez le goutteux." },
      { t: "qcm", q: "Pourquoi les sartans ne donnent-ils pas la toux des IEC ?", c: ["Parce qu'ils n'agissent pas sur la dégradation de la bradykinine", "Parce qu'ils sont injectables", "Parce qu'ils sont bronchodilatateurs", "Parce qu'ils ne baissent pas la tension"], r: 0, e: "Ils bloquent le récepteur de l'angiotensine II sans toucher à l'enzyme de conversion, qui dégrade aussi la bradykinine." }
    ],
    ouvertes: [
      { q: "Quels sont les principaux effets indésirables et la surveillance d'un traitement par IEC ?", attendu: "Toux sèche fréquente et angioœdème (excès de bradykinine), hypotension orthostatique, hyperkaliémie, insuffisance rénale fonctionnelle. Surveillance : TA (efficacité et surdosage), kaliémie et clairance de la créatinine, interrogatoire sur la toux. Éviter les associations hyperkaliémiantes (sels de potassium, spironolactone) et les AINS. Contre-indiqués aux 2e et 3e trimestres de grossesse.", cles: ["toux", "angioœdème", "hypotension", "hyperkaliémie", "insuffisance rénale", "kaliémie", "créatinine", "grossesse"] },
      { q: "Compare le furosémide et la spironolactone : site d'action, effet sur le potassium, effets indésirables et indications.", attendu: "Le furosémide est un diurétique de l'anse : il bloque le transporteur Na/K/2Cl de la branche ascendante de l'anse de Henlé ; puissant et rapide, utilisé en IV dans l'OAP et la poussée hypertensive, ainsi que dans l'insuffisance cardiaque et les œdèmes. Il est hypokaliémiant et donne hyponatrémie, hypovolémie, hypocalcémie, hyperuricémie, troubles auditifs. La spironolactone est un anti-aldostérone agissant sur la fin du tube distal et le tube collecteur ; effet faible et retardé ; épargneur de potassium donc hyperkaliémiant ; elle donne gynécomastie, impuissance, troubles des règles ; utilisée en association et dans l'hyperaldostéronisme.", cles: ["anse de Henlé", "puissant", "OAP", "hypokaliémie", "anti-aldostérone", "épargneur", "hyperkaliémie", "gynécomastie"] }
    ]
  });

  /* ---------- 6. Dérivés nitrés et hypolipémiants ---------- */
  IFSI.ifsi({ id: "e-b1bm-nitres-hypolipemiants", chapitre: CH, nom: "Dérivés nitrés et hypolipémiants", icone: "💊", couleur: ROUGE, lieu: "Cardiologie",
    sources: ["Les dérivés nitrés", "Les hypolipémiants"],
    fiche: [
      "Dérivés nitrés (trinitrine, mono- et dinitrate d'isosorbide) : relâchent les muscles lisses des vaisseaux via le NO.",
      "Vasodilatation surtout veineuse (baisse de la précharge), artérielle à forte dose (baisse de la postcharge) et coronaire : moins de besoins et plus d'apport en oxygène pour le cœur.",
      "Spray sublingual (Natispray) : crise d'angor ou prévention avant un effort. 1 bouffée, assis. Si la douleur persiste après usage : appeler le 15 ou le 112.",
      "Trinitrine : action en environ 4 minutes, demi-vie de 1 à 3 minutes, fort effet de 1er passage hépatique.",
      "Patch (5, 10, 15 mg/24 h) : prévention ; maximum 15 mg par jour ; intervalle libre d'au moins 8 h par jour pour éviter la tolérance.",
      "Patch : thorax ou face externe du haut du bras, peau saine, sans pli, en changeant de zone à chaque fois.",
      "Voie IV : OAP cardiogénique, insuffisance ventriculaire gauche de l'infarctus, angor instable.",
      "Effets indésirables : céphalées (vasodilatation cérébrale), hypotension, rougeurs au site du patch.",
      "Contre-indication absolue : association au sildénafil et autres inhibiteurs de la phosphodiestérase 5 (hypotension grave). Aussi choc et hypotension sévère.",
      "Hypolipémiants : diminuent le LDL-cholestérol et les triglycérides. Toujours après et avec un rééquilibrage alimentaire (au moins 3 mois) et de l'exercice.",
      "Statines (atorvastatine, rosuvastatine, simvastatine...) : inhibent l'HMG-CoA réductase du foie. Les plus efficaces.",
      "Statines : atteinte musculaire (myalgies, rhabdomyolyse : doser les CPK si symptômes) et hépatique (transaminases avant et 3 mois après). CI : grossesse, allaitement, maladie du foie évolutive.",
      "Autres : ézétimibe (absorption intestinale), cholestyramine (acides biliaires), anti-PCSK9 en SC (alirocumab, évolocumab), fibrates (triglycérides)."
    ],
    fiche_complete: {
      essentiel: [
        "Dérivés nitrés : <b>vasodilatateurs</b> (surtout veineux) qui soulagent ou préviennent la <b>crise d'angor</b>.",
        "Spray sublingual = crise ; patch = prévention avec un <b>intervalle libre</b> d'au moins 8 h ; IV = OAP, infarctus, angor instable.",
        "Jamais avec un <b>inhibiteur de la PDE5</b> (sildénafil) : hypotension grave.",
        "Hypolipémiants : d'abord <b>l'alimentation</b> ; <b>statines</b> en 1re ligne, surveillance des <b>muscles</b> (CPK) et du <b>foie</b> (transaminases).",
        "Efficacité : statines (± anti-PCSK9) > ézétimibe > fibrates > résines."
      ],
      sections: [
        { h: "Mécanisme des dérivés nitrés",
          l: ["Relâchement des fibres musculaires lisses vasculaires via le monoxyde d'azote (NO).", "Vasodilatation veineuse prédominante : moins de retour veineux, donc moins de précharge.", "Vasodilatation artériolaire à forte dose : moins de résistances, donc moins de postcharge.", "Vasodilatation coronaire et action antispastique.", "Résultat : moins de besoins en oxygène du myocarde et plus d'apports."] },
        { h: "Formes et usages",
          tab: { h: ["Forme", "Délai et durée", "Usage"], r: [
            ["Spray sublingual (Natispray, Isocard)", "Action rapide (environ 4 min)", "Crise d'angor (curatif) et avant un effort (préventif)"],
            ["Patch 5, 10, 15 mg/24 h", "Action prolongée", "Prévention des crises"],
            ["Ampoules IV", "Action rapide", "OAP cardiogénique, insuffisance ventriculaire gauche de l'infarctus, angor instable"],
            ["Voie intracoronaire", "Immédiate", "Lever un spasme, dilater les coronaires pendant une coronarographie"]] } },
        { h: "Éducation : le spray",
          l: ["Le garder toujours sur soi.", "1 bouffée sous la langue si douleur d'angor, en position assise (risque d'hypotension).", "Si la douleur nécessite le spray, appeler le 15 ou le 112 : le danger est de retarder la prise en charge."] },
        { h: "Le patch de trinitrine",
          l: ["Dose adaptée à chacun, maximum 15 mg par jour ; un patch de 5 mg/24 h délivre environ 0,2 mg/h.", "Administration discontinue : un intervalle libre d'au moins 8 h par jour évite la tolérance ; angor nocturne : patch la nuit et intervalle libre le jour.", "Pose sur la peau du thorax ou la face externe du haut du bras, sans rougeur ni irritation, hors plis et zones de frottement ; on peut raser.", "Changer de zone à chaque patch ; il tient pendant la douche et le sport."] },
        { h: "Effets indésirables, contre-indications, interactions des nitrés",
          l: ["Céphalées dose-dépendantes (vasodilatation cérébrale), souvent régressives en quelques jours ; antalgique léger, sinon réduction de dose.", "Hypotension ; rougeurs au site du patch.", "CI absolues : hypersensibilité, choc, hypotension sévère, association aux inhibiteurs de la PDE5 (sildénafil : délai d'au moins 24 h).", "CI relatives : cardiomyopathie obstructive, infarctus inférieur étendu au ventricule droit, hypertension intracrânienne, allaitement.", "Riociguat : hypotension. À prendre en compte : autres antihypertenseurs, antidépresseurs, neuroleptiques, alcool (hypotension) ; dihydroergotamine (s'oppose à l'effet).", "Surveillance : clinique seulement (efficacité, effets indésirables), aucune biologie."] },
        { h: "Lipides et risque",
          l: ["Hypercholestérolémie (LDL) : risque d'athérosclérose (infarctus, AVC, AOMI).", "Hypertriglycéridémie : risque de pancréatite aiguë.", "Le cholestérol vient de l'alimentation et du foie (synthèse par l'HMG-CoA réductase).", "Premier traitement : alimentation équilibrée et adaptée au moins 3 mois (et à vie), exercice physique."] },
        { h: "Les classes d'hypolipémiants",
          tab: { h: ["Classe", "Mécanisme", "Points clés"], r: [
            ["Statines", "Inhibent l'HMG-CoA réductase (synthèse du cholestérol dans le foie)", "1 prise par jour (simvastatine, pravastatine le soir) ; CYP 3A4 pour atorva- et simvastatine"],
            ["Ézétimibe", "Bloque l'absorption intestinale du cholestérol", "Seul ou avec une statine ; aucune interaction"],
            ["Cholestyramine (résine)", "Fixe les acides biliaires, éliminés dans les selles", "3 prises par jour, non absorbée ; autres médicaments à distance (AVK, digitaliques, hormones thyroïdiennes) ; constipation, ballonnements"],
            ["Anti-PCSK9", "Anticorps : plus de récepteurs LDL sur le foie, donc plus de LDL capté", "SC (alirocumab tous les 15 jours, évolocumab), réfrigérateur, médicament d'exception, prescription de spécialiste"],
            ["Fibrates", "Activent les PPAR : baissent surtout les triglycérides", "Interactions AVK ; rhabdomyolyse avec les statines ; foie surveillé tous les 3 mois pendant 1 an"]] } },
        { h: "Statines : effets indésirables et surveillance",
          l: ["Indications : hypercholestérolémie et dyslipidémie mixte avec régime ; prévention des événements cardiovasculaires (surtout secondaire).", "Foie : ALAT et ASAT avant et 3 mois après le début.", "Muscles : crampes, faiblesse, myalgies, myopathie, rhabdomyolyse ; doser les CPK si symptôme ou patient à risque.", "Aussi arthralgies, céphalées, hyperglycémie.", "CI : maladie du foie évolutive ou transaminases élevées persistantes, grossesse, allaitement, traitement antiviral de l'hépatite C.", "Interactions : inhibiteurs du CYP 3A4 (azolés, macrolides, antiprotéases, ciclosporine), AVK, fibrates (rhabdomyolyse).", "Adhésion difficile : traitement chronique sans bénéfice ressenti à court terme.", "Levure de riz rouge : contient une substance proche d'une statine, contre-indiquée si myalgies antérieures sous statine."] },
        { h: "Anti-PCSK9 en pratique",
          l: ["Indications : hypercholestérolémie familiale homozygote ; hypercholestérolémie ou dyslipidémie mixte non contrôlée sous statine à dose maximale tolérée, ou si statine impossible.", "Stylo sorti du réfrigérateur : température ambiante, utilisé dans le mois ; injections faites dans les 30 minutes, abdomen, cuisse ou haut du bras en alternance.", "Effets indésirables : réactions au point d'injection, rhinopharyngites, nausées, douleurs dorsales et articulaires.", "Pas d'interaction, pas d'adaptation de dose ; seul le LDL est surveillé."] }
      ],
      chiffres: [["4 min", "délai d'action de la trinitrine"], ["15 mg/j", "dose maximale de trinitrine en patch"], ["≥ 8 h", "intervalle libre quotidien sans patch"], ["24 h", "délai minimal entre un inhibiteur de PDE5 et un dérivé nitré"], ["3 mois", "régime seul avant les médicaments ; contrôle des transaminases après une statine"], ["15 jours", "rythme d'injection de l'alirocumab"]],
      pieges: [
        "Le patch de trinitrine ne traite pas une crise : c'est le spray sublingual.",
        "Le patch se retire chaque jour pour un intervalle libre ; sinon tolérance et perte d'efficacité.",
        "Dérivé nitré + sildénafil (Viagra) : contre-indication absolue.",
        "Douleurs musculaires sous statine : penser à la rhabdomyolyse et doser les CPK, ne pas banaliser.",
        "Les fibrates baissent surtout les triglycérides, les statines surtout le LDL."
      ],
      cas: [
        { t: "Patient angineux : douleur thoracique au repos, il a pris une bouffée de Natispray.", r: ["Le faire asseoir ou allonger (risque d'hypotension).", "Si la douleur persiste ou a nécessité le spray : appeler le 15.", "Surveiller TA, pouls, douleur, ECG dès que possible.", "Vérifier qu'il n'a pas pris de sildénafil."] }
      ],
      retenir: [
        "Nitrés : NO, vasodilatation veineuse, spray en crise (assis, puis 15), patch en prévention avec intervalle libre.",
        "Céphalées et hypotension ; jamais avec un inhibiteur de PDE5.",
        "Statines : HMG-CoA réductase ; surveiller CPK et transaminases ; CI grossesse.",
        "Ézétimibe = intestin ; résine = acides biliaires ; anti-PCSK9 = SC ; fibrates = triglycérides.",
        "Alimentation et exercice d'abord, et toujours."
      ],
      doutes: [
        "La diapositive sur les oméga-3 est incomplète (le texte parle d'une augmentation du temps de saignement sous AVK, sans indication claire) : pas de question sur les oméga-3.",
        "L'heptaminol est présenté comme augmentant le retour veineux « au niveau du membre postérieur » (formule sans doute recopiée d'une notice) : pas de question.",
        "L'âge minimal pour les anti-PCSK9 dans l'hypercholestérolémie familiale homozygote manque dans le texte."
      ]
    },
    questions: [
      { t: "qcm", q: "Comment agissent les dérivés nitrés ?", c: ["Ils bloquent les récepteurs β1", "Ils augmentent la force du cœur", "Ils bloquent l'enzyme de conversion", "Ils relâchent les muscles lisses des vaisseaux via le NO"], r: 3, e: "Vasodilatation surtout veineuse, coronaire, et artérielle à forte dose." },
      { t: "qcm", q: "Quel est l'effet principal de la vasodilatation veineuse due aux nitrés ?", c: ["Une hausse de la précharge", "Une baisse du retour veineux et donc de la précharge", "Une hausse de la postcharge", "Une baisse de la contractilité"], r: 1, e: "Le cœur travaille moins et consomme moins d'oxygène." },
      { t: "qcm", q: "Quelle forme de trinitrine utilise-t-on pour traiter une crise d'angor ?", c: ["Le patch", "Le comprimé à avaler LP", "Le spray sublingual", "La pommade"], r: 2, e: "Action en quelques minutes ; le patch sert à la prévention." },
      { t: "multi", q: "Quels conseils donner à un patient qui a un spray de trinitrine ?", c: ["Le garder toujours sur soi", "L'utiliser en position assise", "Appeler le 15 ou le 112 s'il a dû l'utiliser", "Prendre 10 bouffées d'affilée si la douleur persiste"], r: [0, 1, 2], e: "Posologie : 1 bouffée ; le danger est de retarder la prise en charge." },
      { t: "qcm", q: "Pourquoi laisse-t-on chaque jour un intervalle libre sans patch de trinitrine ?", c: ["Pour éviter une tolérance aux dérivés nitrés", "Pour éviter une irritation cutanée", "Parce que le patch n'agit que la nuit", "Pour supprimer les céphalées"], r: 0, e: "Intervalle d'au moins 8 h, sur une période sans crise." },
      { t: "num", q: "Avec un intervalle libre minimal de 8 heures, combien d'heures au maximum le patch de trinitrine reste-t-il posé par 24 h ?", r: 16, u: "heures", e: "24 h − 8 h d'intervalle libre = 16 h au maximum." },
      { t: "num", q: "Un patch de trinitrine dosé à 15 mg/24 h : quelle quantité délivre-t-il par heure ?", r: 0.625, u: "mg/h", e: "15 ÷ 24 = 0,625 mg/h (le cours donne 0,2 mg/h pour un patch de 5 mg/24 h)." },
      { t: "multi", q: "Où peut-on coller un patch de trinitrine ?", c: ["Sur la peau du thorax", "Sur la face externe du haut du bras", "Sur un pli de flexion", "Sur une zone rouge et irritée"], r: [0, 1], e: "Peau saine, hors plis et frottements, en changeant de zone à chaque patch." },
      { t: "qcm", q: "Quel est l'effet indésirable le plus fréquent des dérivés nitrés ?", c: ["La toux", "Les céphalées", "La constipation", "La gynécomastie"], r: 1, e: "Dues à la vasodilatation cérébrale ; elles régressent souvent en quelques jours." },
      { t: "qcm", q: "Quelle association est contre-indiquée avec un dérivé nitré ?", c: ["Le bisoprolol", "L'amlodipine", "Le sildénafil (inhibiteur de la PDE5)", "Le ramipril"], r: 2, e: "Hypotension importante pouvant provoquer un accident coronarien ; délai d'au moins 24 h. Bisoprolol, amlodipine et ramipril sont seulement « à prendre en compte » (risque d'hypotension), pas contre-indiqués." },
      { t: "multi", q: "Dans quelles situations utilise-t-on la trinitrine IV ?", c: ["Œdème aigu du poumon cardiogénique", "Insuffisance ventriculaire gauche à la phase aiguë de l'infarctus", "Angor instable", "État de choc"], r: [0, 1, 2], e: "Le choc et l'hypotension sévère sont des contre-indications absolues." },
      { t: "qcm", q: "Quel est le traitement de 1re intention d'une hypercholestérolémie ?", c: ["Une statine d'emblée", "Un anti-PCSK9", "Le rééquilibrage alimentaire pendant au moins 3 mois", "Un fibrate"], r: 2, e: "Puis médicament si besoin, toujours avec alimentation et exercice." },
      { t: "qcm", q: "Quel est le mécanisme d'action des statines ?", c: ["Elles bloquent l'absorption intestinale du cholestérol", "Elles activent les PPAR", "Elles fixent les acides biliaires", "Elles inhibent l'HMG-CoA réductase du foie"], r: 3, e: "Elles diminuent la synthèse du cholestérol." },
      { t: "qcm", q: "Un patient sous statine se plaint de douleurs et de faiblesse musculaires. Quel examen fait-on ?", c: ["Le dosage des CPK", "L'INR", "La glycémie capillaire seule", "La TSH"], r: 0, e: "Risque de rhabdomyolyse : vigilance devant toute douleur, crampe ou faiblesse." },
      { t: "multi", q: "Quelles sont des contre-indications des statines ?", c: ["Grossesse", "Allaitement", "Maladie du foie évolutive", "Hypertension artérielle"], r: [0, 1, 2], e: "Aussi : traitement antiviral de l'hépatite C." },
      { t: "vf", q: "Associer une statine et un fibrate augmente le risque de rhabdomyolyse.", r: true, e: "Interaction citée pour les deux classes." },
      { t: "qcm", q: "Quel hypolipémiant agit en bloquant l'absorption du cholestérol par l'intestin ?", c: ["La rosuvastatine", "Le fénofibrate", "L'alirocumab", "L'ézétimibe"], r: 3, e: "Seul ou associé à une statine." },
      { t: "qcm", q: "Pourquoi prend-on les autres médicaments à distance de la cholestyramine ?", c: ["Parce qu'elle les fixe dans l'intestin et diminue leur absorption", "Parce qu'elle donne des nausées", "Parce qu'elle est toxique pour le foie", "Parce qu'elle augmente leur effet"], r: 0, e: "Exemples cités : AVK, digitaliques, hormones thyroïdiennes." },
      { t: "qcm", q: "Comment s'administrent les anti-PCSK9 (alirocumab, évolocumab) ?", c: ["Par voie orale chaque soir", "En sous-cutané avec un stylo prérempli", "En IV continue", "En patch"], r: 1, e: "Conservation au réfrigérateur ; injection dans l'abdomen, la cuisse ou le haut du bras." },
      { t: "qcm", q: "Quelle classe d'hypolipémiants baisse surtout les triglycérides ?", c: ["Les fibrates", "Les résines", "L'ézétimibe", "Les anti-PCSK9"], r: 0, e: "Indication : hypertriglycéridémie, ou hyperlipidémie mixte si statine impossible." },
      { t: "qcm", q: "M. V., angineux, a pris du sildénafil hier soir. Il fait une crise d'angor ce matin. Que retiens-tu ?", c: ["La trinitrine est contre-indiquée (moins de 24 h) : appel du 15", "Il peut prendre 2 bouffées de trinitrine", "Il doit prendre un 2e comprimé de sildénafil", "Il suffit de coller un patch"], r: 0, e: "Inhibiteur de PDE5 + dérivé nitré : hypotension majeure pouvant aggraver l'ischémie. Délai d'au moins 24 h." },
      { t: "qcm", q: "Laquelle de ces propositions sur le patch de trinitrine est FAUSSE ?", c: ["La dose maximale est de 15 mg par jour", "L'intervalle libre dure au moins 8 heures", "Il doit rester posé 24 h sur 24 pour être efficace", "On alterne les zones d'application"], r: 2, e: "Une pose continue entraîne une tolérance : il faut un intervalle libre quotidien." },
      { t: "qcm", q: "Un patient a un angor surtout nocturne. Comment organiser le patch ?", c: ["Patch le jour, intervalle libre la nuit", "Patch la nuit, intervalle libre le jour", "Patch 24 h sur 24", "Pas de patch possible"], r: 1, e: "L'intervalle libre doit tomber sur une période sans crise." },
      { t: "qcm", q: "Quelle est la demi-vie de la trinitrine ?", c: ["1 à 3 minutes", "1 à 3 heures", "12 heures", "24 heures"], r: 0, e: "Action en environ 4 minutes, courte durée d'action, fort 1er passage hépatique." },
      { t: "multi", q: "Quelles sont des contre-indications relatives des dérivés nitrés ?", c: ["Cardiomyopathie obstructive", "Infarctus inférieur étendu au ventricule droit à la phase aiguë", "Hypertension intracrânienne", "Allaitement", "Hypertension artérielle"], r: [0, 1, 2, 3], e: "L'HTA n'est pas une contre-indication. Choc et hypotension sévère sont des contre-indications absolues." },
      { t: "qcm", q: "Des céphalées persistent sous trinitrine en traitement intermittent. Que prévoit le cours ?", c: ["Arrêt immédiat dans tous les cas", "Ajouter du sildénafil", "Doubler la dose de trinitrine", "Antalgique léger, puis réduction de dose ou arrêt si inefficace"], r: 3, e: "Elles régressent souvent en quelques jours ; sinon antalgique léger, puis adaptation." },
      { t: "qcm", q: "D'après le cours, quelle classe d'hypolipémiants est la moins efficace ?", c: ["Les statines", "L'ézétimibe", "Les fibrates", "Les résines"], r: 3, e: "Ordre : statines (± anti-PCSK9) > ézétimibe > fibrates > résines." },
      { t: "qcm", q: "Mme H., sous simvastatine, reçoit de la clarithromycine (macrolide). Quel risque anticipes-tu ?", c: ["Baisse d'efficacité de la statine", "Hausse des concentrations de statine et risque musculaire (rhabdomyolyse)", "Hypokaliémie", "Toux"], r: 1, e: "Les macrolides inhibent le CYP 3A4 qui métabolise simva- et atorvastatine." },
      { t: "multi", q: "Quelle surveillance prévoit le cours sous statine ?", c: ["Bilan lipidique", "Transaminases avant et 3 mois après le début", "CPK si symptômes musculaires ou patient à risque", "INR systématique", "Kaliémie mensuelle"], r: [0, 1, 2], e: "L'INR n'est utile que si le patient est aussi sous AVK (interaction)." },
      { t: "qcm", q: "Pourquoi la levure de riz rouge n'est-elle pas anodine ?", c: ["Elle contient une substance proche de la lovastatine", "Elle contient de la vitamine K", "Elle est un fibrate", "Elle bloque l'absorption intestinale du cholestérol"], r: 0, e: "Contre-indiquée en cas d'antécédent de myalgies sous statine ; efficacité variable et moindre." },
      { t: "qcm", q: "Laquelle de ces propositions sur la cholestyramine est FAUSSE ?", c: ["Elle fixe les acides biliaires", "Elle donne constipation et ballonnements", "Elle peut augmenter les triglycérides", "Elle est fortement absorbée par l'intestin"], r: 3, e: "Elle n'est pas absorbée : elle agit dans l'intestin, d'où les interactions par fixation des autres médicaments." },
      { t: "qcm", q: "Une fois le stylo d'anti-PCSK9 à température ambiante, dans quel délai faire l'injection ?", c: ["30 minutes", "2 heures", "24 heures", "1 semaine"], r: 0, e: "Toutes les injections dans les 30 minutes, même si plusieurs stylos ; un stylo sorti du frigo s'utilise dans le mois." },
      { t: "qcm", q: "Quel est le principal risque d'une hypertriglycéridémie, par comparaison avec l'hypercholestérolémie ?", c: ["L'athérosclérose uniquement", "L'hémorragie cérébrale", "La pancréatite aiguë", "L'hypoglycémie"], r: 2, e: "Hypercholestérolémie (LDL) = athérosclérose ; hypertriglycéridémie = pancréatite aiguë." },
      { t: "qcm", q: "Sous fibrate, à quel rythme le cours propose-t-il de surveiller le foie ?", c: ["Tous les ans", "Tous les 3 mois pendant 12 mois", "Chaque semaine", "Jamais"], r: 1, e: "Atteinte hépatique et musculaire possibles ; troubles digestifs fréquents." }
    ],
    ouvertes: [
      { q: "Quels conseils donnes-tu à un patient angineux à qui on prescrit un spray et un patch de trinitrine ?", attendu: "Le spray sert à la crise ou avant un effort : le garder toujours sur soi, 1 bouffée sous la langue, assis (risque d'hypotension) ; s'il a dû l'utiliser, appeler le 15 ou le 112 sans attendre. Le patch sert à la prévention : le poser sur une peau saine du thorax ou du haut du bras, hors plis, en changeant de zone, et le retirer chaque jour pour un intervalle libre d'au moins 8 h (tolérance). Prévenir des céphalées en début de traitement et de l'hypotension. Ne jamais prendre de sildénafil ou autre inhibiteur de PDE5.", cles: ["sur soi", "assis", "15", "prévention", "intervalle libre", "8 h", "céphalées", "sildénafil"] },
      { q: "Explique le mécanisme, les effets indésirables et la surveillance d'un traitement par statine.", attendu: "Les statines inhibent l'HMG-CoA réductase dans le foie et diminuent la synthèse du cholestérol, donc le LDL. Elles sont prescrites en complément du régime, en prévention cardiovasculaire surtout secondaire. Effets indésirables : atteinte musculaire (crampes, myalgies, rhabdomyolyse), atteinte hépatique, arthralgies, céphalées, hyperglycémie. Surveillance : bilan lipidique (efficacité et observance), transaminases avant et 3 mois après le début, CPK si symptômes musculaires ou patient à risque. Attention aux inhibiteurs du CYP 3A4 et aux fibrates ; CI pendant la grossesse et l'allaitement.", cles: ["HMG-CoA réductase", "LDL", "rhabdomyolyse", "CPK", "transaminases", "bilan lipidique", "fibrates", "grossesse"] }
    ]
  });

  /* ---------- 7. Médicaments de l'appareil respiratoire et de l'allergie ---------- */
  IFSI.ifsi({ id: "e-b1bm-respiratoire-allergie", chapitre: CH, nom: "Médicaments respiratoires et de l'allergie", icone: "🫁", couleur: BLEU, lieu: "Pneumologie",
    sources: ["Pharmacologie des médicaments de l'appareil respiratoire", "Pharmacologie des médicaments de l'allergie"],
    fiche: [
      "Bêta-2 mimétiques de courte durée (4-6 h) : salbutamol (Ventoline), terbutaline, fénotérol. Ce sont les traitements de la crise.",
      "Bêta-2 mimétiques de longue durée : formotérol et salmétérol (12 h), indacatérol (24 h, inhalé), bambutérol (24 h, oral).",
      "Effets indésirables des bêta-2 : tremblements des extrémités, crampes, tachycardie, céphalées ; en injectable aussi troubles du rythme, sueurs, hypokaliémie, hyperglycémie.",
      "Anticholinergiques inhalés : ipratropium (5-6 h), tiotropium et glycopyrronium (> 24 h). Effets : bouche sèche, irritation de la gorge, toux, bronchospasme paradoxal.",
      "Glucocorticoïdes : anti-inflammatoires, immunosuppresseurs, anti-allergiques. Inhalés : raucité de la voix, dysphonie, candidose buccale, d'où le rinçage de la bouche après chaque prise.",
      "Autres : théophylline (bronchodilatateur, PO ou IV), montélukast (anti-leucotriène, PO), omalizumab (anti-IgE, SC, asthme allergique).",
      "Rôle infirmier : repérer les signes d'aggravation (l'asthme aigu grave est une urgence vitale), vérifier la technique d'inhalation, l'observance ; tabac arrêté (BPCO), vaccin antigrippal, prudence lors des pics de pollution.",
      "Antitussifs opiacés (codéine, dextrométhorphane, pholcodine, noscapine) : somnolence, constipation, dépression respiratoire, dépendance.",
      "Antitussifs antihistaminiques (oxomémazine, alimémazine) : effets anticholinergiques (somnolence, rétention urinaire), prudence chez le sujet âgé.",
      "Un antitussif : jamais sans connaître la cause de la toux, contre-indiqué dans la toux productive, traitement court, non conseillé dans l'asthme et la BPCO.",
      "Fluidifiants (acétylcystéine, carbocistéine, ambroxol) : surveiller les crachats (quantité, couleur), pas de prise le soir.",
      "Anti-H1 : rhinite, conjonctivite allergique, urticaire. 1re génération (hydroxyzine, dexchlorphéniramine) sédatifs et anticholinergiques ; 2e génération (cétirizine, loratadine) peu sédatifs.",
      "Réaction anaphylactique de grade ≥ 2 : adrénaline IM en stylo auto-injectable (0,3 mg chez l'adulte et l'enfant de plus de 12 ans). Pas de contre-indication absolue.",
      "Corticoïde systémique prolongé : 1 prise le matin, pas d'arrêt brutal, surveiller poids, TA, glycémie, kaliémie, infections."
    ],
    fiche_complete: {
      essentiel: [
        "Asthme et BPCO : <b>bronchodilatateurs</b> (bêta-2 mimétiques, anticholinergiques) et <b>anti-inflammatoires</b> (corticoïdes inhalés).",
        "Courte durée (salbutamol) = <b>crise</b> ; longue durée (formotérol, salmétérol, tiotropium) = <b>fond</b>.",
        "Corticoïde inhalé : <b>rincer la bouche</b> pour éviter la candidose et la raucité de la voix.",
        "Antitussif : jamais dans une <b>toux productive</b> ; opiacés = risque de <b>dépression respiratoire</b> et de dépendance.",
        "Anaphylaxie grade ≥ 2 : <b>adrénaline IM</b> sans attendre ; anti-H1 de 2e génération et corticoïdes locaux pour l'allergie bénigne."
      ],
      sections: [
        { h: "Bêta-2 mimétiques",
          tab: { h: ["Molécule", "Durée", "Voie"], r: [
            ["Salbutamol", "4-6 h", "Inhalée, IV, SC"],
            ["Terbutaline", "4-6 h", "Inhalée, IV, SC"],
            ["Fénotérol", "4-6 h", "Inhalée"],
            ["Formotérol", "12 h", "Inhalée"],
            ["Salmétérol", "12 h", "Inhalée"],
            ["Indacatérol", "24 h", "Inhalée"],
            ["Bambutérol", "24 h", "Orale"]] },
          l: ["Voie inhalée : tremblements des extrémités, crampes, tachycardie sinusale, céphalées.", "Voie injectable : en plus troubles du rythme, sueurs, vertiges, hypokaliémie, hyperglycémie."] },
        { h: "Anticholinergiques inhalés",
          tab: { h: ["Molécule", "Durée", "Voie"], r: [["Ipratropium", "5-6 h", "Inhalée"], ["Tiotropium", "> 24 h", "Inhalée"], ["Glycopyrronium", "> 24 h", "Inhalée"]] },
          l: ["Effets locaux : sécheresse de la bouche, irritation du pharynx, toux, bronchospasme paradoxal.", "Effets anticholinergiques généraux limités."] },
        { h: "Glucocorticoïdes",
          l: ["3 propriétés : anti-inflammatoire, immunosuppresseur, anti-allergique.", "Voies : inhalée (asthme, BPCO), orale ; en allergie aussi IV (anaphylaxie), nasale (rhinite), oculaire (conjonctivite), cutanée (eczéma).", "Topiques : effets surtout locaux. Inhalés : toux, raucité de la voix, dysphonie, candidose buccale ; cutanés : atrophie de la peau si traitement prolongé. Un passage dans le sang reste possible.", "Conseils : inhalés = rincer la bouche (eau de Vichy) ; peau = 1 application par jour en couche fine après la douche ; voie orale ou IV = 1 prise le matin, jamais d'arrêt brutal d'un traitement prolongé (rebond, insuffisance surrénalienne).", "Traitement prolongé : surveiller poids et œdèmes, TA, glycémie, bilan lipidique, kaliémie, infections, état cutané ; alimentation pauvre en sel, sucres et graisses, riche en potassium, protéines et calcium ; activité physique."] },
        { h: "Autres médicaments de l'asthme et de la BPCO",
          tab: { h: ["Classe", "Molécule", "Propriétés", "Voie"], r: [
            ["Xanthine", "Théophylline", "Bronchodilatateur, anti-inflammatoire", "PO, IV"],
            ["Anti-leucotriène", "Montélukast", "Anti-inflammatoire, anti-allergique", "PO"],
            ["Anti-IgE", "Omalizumab", "Anti-allergique (asthme allergique)", "SC"]] } },
        { h: "Rôle infirmier dans l'asthme et la BPCO",
          l: ["Éducation du patient et de sa famille : détecter les signes d'aggravation (asthme aigu grave = urgence vitale), maîtriser le traitement de la crise.", "Surveillance : observance, technique d'inhalation, fréquence des prises, évolution (crises moins fréquentes et moins intenses), effets indésirables (palpitations, tremblements, crampes, céphalées, bouche sèche).", "Asthme allergique : fréquence des symptômes de jour et de nuit, consommation de bêta-2 inhalés, limitation des activités, VEMS ou DEP.", "Dispositifs : aérosol doseur pressurisé (avec ou sans chambre d'inhalation), aérosol auto-déclenché (Autohaler), inhalateur de poudre, brumisateur (Respimat), nébuliseur.", "Conseils : arrêt du tabac (BPCO +++), vaccination antigrippale, vigilance lors des pics de pollution."] },
        { h: "Antitussifs",
          tab: { h: ["Famille", "Exemples", "Effets indésirables"], r: [
            ["Opiacés d'action centrale", "Codéine (Néocodion), dextrométhorphane (Tussidane), noscapine, pholcodine", "Somnolence, vertiges, nausées, constipation, dépression respiratoire, abus et dépendance"],
            ["Antihistaminiques H1", "Oxomémazine (Toplexil), alimémazine (Théralène)", "Anticholinergiques : somnolence, tachycardie, constipation, rétention urinaire"],
            ["Non opiacés non antihistaminiques", "Oxéladine, pentoxyvérine", "Effets anticholinergiques (pentoxyvérine)"]] },
          l: ["Ne jamais donner un sirop antitussif sans avoir identifié la cause de la toux.", "Contre-indiqué dans la toux productive ; durée courte.", "Risques : dépression respiratoire, dépendance (détournement en « purple drank »), somnolence et vertiges : attention à l'alcool et à la conduite.", "Antihistaminiques : prudence chez le sujet âgé. Non conseillés dans l'asthme et la BPCO."] },
        { h: "Fluidifiants bronchiques",
          l: ["Acétylcystéine (Exomuc, Mucomyst), ambroxol (Surbronc), carbocistéine (Bronchokod) : fluidifiants et expectorants.", "Effets indésirables : troubles digestifs, céphalées, somnolence, vertiges.", "Surveiller la quantité et la couleur des expectorations ; ne pas les donner le soir (encombrement nocturne)."] },
        { h: "Antihistaminiques H1",
          tab: { h: ["", "1re génération", "2e génération"], r: [
            ["Exemples", "Dexchlorphéniramine, prométhazine, hydroxyzine, alimémazine, kétotifène, cyproheptadine", "Cétirizine, lévocétirizine, loratadine, desloratadine, fexofénadine, bilastine, ébastine, mizolastine"],
            ["Sédation", "Constante", "Peu ou pas"],
            ["Effets anticholinergiques", "Confusion, constipation, sécheresse oculaire, mydriase, tachycardie, rétention urinaire", "Peu"],
            ["Conseils", "Pas d'alcool, prise le soir, prudence au volant, sujet âgé", "Traitement des allergies bénignes"]] },
          l: ["Indications : rhinite et conjonctivite allergiques, urticaire. Voies orale, nasale, oculaire.", "Allongement du QT avec l'ébastine et la mizolastine."] },
        { h: "Adrénaline et anaphylaxie",
          l: ["Indication : réaction anaphylactique de grade ≥ 2 : urgence.", "IM avec un stylo auto-injectable : adulte et enfant de plus de 12 ans 0,3 mg ; enfant de 6 à 12 ans 0,15 à 0,3 mg ; enfant de 6 mois à 6 ans 0,05 à 0,15 mg.", "L'adrénaline IV est réservée aux urgentistes et réanimateurs.", "Effets indésirables : palpitations, tachycardie, pâleur, extrémités froides, sueurs, nausées, céphalées, anxiété.", "Pas de contre-indication absolue à l'injection IM.", "Choc anaphylactique : monitorage cardiovasculaire ; +/- corticothérapie systémique.", "Prévention : éviction des allergènes (acariens, animaux, pollens)."] }
      ],
      chiffres: [["4-6 h", "durée d'action du salbutamol, de la terbutaline, du fénotérol"], ["12 h", "formotérol, salmétérol"], ["24 h", "indacatérol (inhalé), bambutérol (oral)"], ["5-6 h", "ipratropium"], ["> 24 h", "tiotropium, glycopyrronium"], ["0,3 mg", "adrénaline IM chez l'adulte et l'enfant de plus de 12 ans"], ["0,15 à 0,3 mg", "adrénaline IM de 6 à 12 ans"], ["0,05 à 0,15 mg", "adrénaline IM de 6 mois à 6 ans"]],
      pieges: [
        "Le formotérol est un bêta-2 de LONGUE durée (12 h), même s'il agit vite : ce n'est pas le salbutamol.",
        "La candidose buccale vient du corticoïde inhalé, pas du bêta-2 : on rince la bouche après le corticoïde.",
        "Un bêta-2 en injectable peut donner une hypokaliémie et une hyperglycémie.",
        "Antitussif dans une toux grasse : contre-indiqué. Fluidifiant : pas le soir.",
        "Cétirizine = anti-H1 de 2e génération, peu sédatif ; hydroxyzine = 1re génération, sédatif.",
        "Anaphylaxie : l'adrénaline IM passe avant l'antihistaminique et le corticoïde."
      ],
      cas: [
        { t: "Mme P., 25 ans, asthme : Innovair (formotérol + béclométhasone) 1 inhalation 2 fois par jour, Ventoline 2 bouffées toutes les 10 min en cas de crise.", r: ["Le formotérol est un bêta-2 de longue durée : c'est le traitement de fond, avec le corticoïde inhalé.", "La Ventoline (salbutamol, courte durée) sert à la crise.", "Après l'Innovair, rincer la bouche : le corticoïde inhalé expose à la raucité de la voix et à la candidose buccale.", "Vérifier la technique d'inhalation et l'observance, enseigner les signes d'asthme aigu grave."] },
        { t: "Mme A., 30 ans, rhinite allergique et allergie aux crustacés : cétirizine le soir, Pivalone nasal, Anapen 300 µg.", r: ["La cétirizine est un anti-H1 de 2e génération, peu sédatif.", "La Pivalone est un corticoïde nasal.", "L'Anapen (adrénaline 0,3 mg IM) s'utilise dès les signes d'une réaction anaphylactique de grade ≥ 2, sans attendre, puis appel des secours."] }
      ],
      retenir: [
        "Salbutamol = crise ; formotérol, salmétérol, tiotropium = fond.",
        "Bêta-2 : tremblements, tachycardie, crampes ; anticholinergiques : bouche sèche.",
        "Corticoïde inhalé : rinçage de bouche. Corticoïde oral prolongé : matin, pas d'arrêt brutal, surveillance.",
        "Antitussif : cause d'abord, jamais en toux productive, opiacés = dépression respiratoire.",
        "Allergie : anti-H1 (2e génération de préférence) ; anaphylaxie grade ≥ 2 = adrénaline IM 0,3 mg chez l'adulte."
      ],
      doutes: [
        "Le cours de l'allergie écrit « 0,05 à 1 mg/kg IM » pour l'adrénaline, valeur incohérente avec les doses fixes données juste après (0,05 à 0,3 mg selon l'âge) : seules les doses fixes sont utilisées dans les questions.",
        "Les parties « rappels physiopathologiques », « prise en charge GINA / GOLD » et « effets indésirables systémiques des corticoïdes » sont des images dans le PDF (renvoi au cours de S1) : elles ne sont pas lisibles dans le texte et ne sont pas traitées ici.",
        "Dans la liste des anti-H1, le cours écrit « doxolamine » (probablement la doxylamine) : non repris."
      ]
    },
    questions: [
      { t: "qcm", q: "Quel bêta-2 mimétique est de courte durée d'action (4 à 6 h) ?", c: ["Le formotérol", "Le salmétérol", "Le salbutamol", "L'indacatérol"], r: 2, e: "Salbutamol, terbutaline et fénotérol : 4-6 h. Formotérol et salmétérol : 12 h ; indacatérol : 24 h." },
      { t: "qcm", q: "Mme P. prend de l'Innovair (formotérol + béclométhasone). Le formotérol est...", c: ["Un bêta-2 de courte durée, traitement de la crise", "Un corticoïde inhalé", "Un anticholinergique", "Un bêta-2 de longue durée (12 h), traitement de fond"], r: 3, e: "C'est la réponse du cas clinique du cours. La béclométhasone est le corticoïde de l'association." },
      { t: "qcm", q: "Quelle est la durée d'action du formotérol ?", c: ["4 à 6 heures", "12 heures", "24 heures", "Plus de 48 heures"], r: 1, e: "Comme le salmétérol. 24 h : indacatérol (inhalé) et bambutérol (oral)." },
      { t: "qcm", q: "Quel bêta-2 mimétique s'administre par voie orale ?", c: ["Le bambutérol", "Le salmétérol", "Le fénotérol", "L'indacatérol"], r: 0, e: "Bambutérol : 24 h par voie orale. Les autres cités sont inhalés." },
      { t: "multi", q: "Quels sont les effets indésirables des bêta-2 mimétiques par voie inhalée ?", c: ["Tremblements des extrémités", "Crampes musculaires", "Tachycardie sinusale", "Céphalées", "Candidose buccale"], r: [0, 1, 2, 3], e: "La candidose buccale est due aux corticoïdes inhalés." },
      { t: "multi", q: "Quels effets indésirables supplémentaires peut donner un bêta-2 mimétique injectable ?", c: ["Hypokaliémie", "Hyperglycémie", "Troubles du rythme", "Sueurs, vertiges", "Hyperkaliémie"], r: [0, 1, 2, 3], e: "Le bêta-2 fait entrer le potassium dans les cellules : hypokaliémie, pas hyperkaliémie." },
      { t: "qcm", q: "Un patient asthmatique reçoit du salbutamol en perfusion IV. Quel examen biologique est le plus pertinent à surveiller ?", c: ["La kaliémie et la glycémie", "L'INR", "Les plaquettes", "La TSH"], r: 0, e: "En injectable, les bêta-2 donnent hypokaliémie et hyperglycémie." },
      { t: "qcm", q: "Quel anticholinergique inhalé a la durée d'action la plus courte ?", c: ["Le tiotropium", "Le glycopyrronium", "L'ipratropium", "Ils ont tous plus de 24 h"], r: 2, e: "Ipratropium 5-6 h ; tiotropium et glycopyrronium > 24 h." },
      { t: "multi", q: "Quels sont les effets indésirables locaux des anticholinergiques inhalés ?", c: ["Sécheresse de la bouche", "Irritation pharyngée", "Toux", "Bronchospasme paradoxal", "Hypokaliémie"], r: [0, 1, 2, 3], e: "L'hypokaliémie concerne les bêta-2 en injectable. Les effets anticholinergiques généraux sont limités." },
      { t: "qcm", q: "Laquelle de ces propositions sur les bêta-2 et les anticholinergiques inhalés est FAUSSE ?", c: ["Les deux sont des bronchodilatateurs", "Le salbutamol agit 4 à 6 h", "Le tiotropium agit plus de 24 h", "La sécheresse de bouche est l'effet typique des bêta-2"], r: 3, e: "La bouche sèche est typique des anticholinergiques ; les bêta-2 donnent tremblements, tachycardie, crampes." },
      { t: "multi", q: "Quelles sont les 3 propriétés des glucocorticoïdes citées dans le cours ?", c: ["Anti-inflammatoire", "Immunosuppresseur", "Anti-allergique", "Bronchodilatateur immédiat", "Anticoagulant"], r: [0, 1, 2], e: "Ils ne sont pas des bronchodilatateurs de la crise : ils agissent sur l'inflammation." },
      { t: "qcm", q: "Quel conseil évite la candidose buccale sous corticoïde inhalé ?", c: ["Rincer la bouche après chaque inhalation", "Prendre l'inhalation au coucher", "Associer un anti-H1", "Prendre le salbutamol juste après"], r: 0, e: "Le cours cite l'eau de Vichy. Effets locaux : raucité de la voix, dysphonie, candidose, toux." },
      { t: "qcm", q: "Mme P. a une voix rauque et des dépôts blancs dans la bouche. Quel médicament de son ordonnance est le plus probablement en cause ?", c: ["Le salbutamol (Ventoline)", "La béclométhasone de l'Innovair", "Le formotérol de l'Innovair", "Aucun, c'est sans rapport"], r: 1, e: "Corticoïde inhalé : dysphonie et candidose buccale, surtout sans rinçage de la bouche." },
      { t: "qcm", q: "Quel médicament de l'asthme est un anti-IgE administré en sous-cutané ?", c: ["Le montélukast", "La théophylline", "L'omalizumab", "Le tiotropium"], r: 2, e: "Indiqué dans l'asthme allergique. Montélukast : anti-leucotriène oral ; théophylline : xanthine PO ou IV." },
      { t: "qcm", q: "Quel couple molécule – classe est exact ?", c: ["Montélukast – anti-leucotriène", "Théophylline – anticholinergique", "Omalizumab – bêta-2 mimétique", "Tiotropium – corticoïde"], r: 0, e: "Théophylline = xanthine ; omalizumab = anti-IgE ; tiotropium = anticholinergique." },
      { t: "qcm", q: "Dans l'éducation d'un asthmatique, quel signe impose d'appeler les secours ?", c: ["Une toux isolée le matin", "Des tremblements légers après la Ventoline", "Une voix un peu rauque", "Des signes d'asthme aigu grave"], r: 3, e: "L'asthme aigu grave est une urgence vitale. Les tremblements sont un effet attendu du bêta-2." },
      { t: "multi", q: "Quels éléments suivre pour juger le contrôle d'un asthme allergique ?", c: ["Fréquence des symptômes de jour et de nuit", "Consommation de bêta-2 inhalés", "Limitation des activités", "Valeurs du VEMS ou du DEP", "Valeur de l'INR"], r: [0, 1, 2, 3], e: "Plus il consomme de Ventoline, moins l'asthme est contrôlé." },
      { t: "multi", q: "Quels conseils généraux donner à un patient atteint de BPCO ?", c: ["Arrêt du tabac", "Vaccination antigrippale", "Vigilance lors des pics de pollution", "Bonne technique des dispositifs inhalés", "Sirop antitussif dès qu'il tousse"], r: [0, 1, 2, 3], e: "Les antitussifs ne sont pas conseillés dans la BPCO et l'asthme." },
      { t: "qcm", q: "Quel est le risque majeur d'un antitussif opiacé comme la codéine ?", c: ["L'hyperglycémie", "La dépression respiratoire", "L'hyperkaliémie", "La candidose buccale"], r: 1, e: "Aussi somnolence, constipation, abus et dépendance, surtout en surdosage." },
      { t: "qcm", q: "M. L., 45 ans, a une toux grasse avec crachats depuis 5 jours et demande un sirop antitussif. Que réponds-tu d'après le cours ?", c: ["Un antitussif opiacé est le meilleur choix", "Un antitussif antihistaminique est sans risque", "Un antitussif est contre-indiqué dans la toux productive ; la cause doit être cherchée", "Il faut doubler la dose habituelle"], r: 2, e: "Bloquer une toux productive empêche l'évacuation des sécrétions. Jamais de sirop sans cause identifiée." },
      { t: "qcm", q: "Mme R., 84 ans, prend du Toplexil (oxomémazine) et n'arrive plus à uriner. Quel mécanisme ?", c: ["Effet opiacé central", "Effet anticholinergique de l'antitussif antihistaminique", "Hypokaliémie", "Effet fluidifiant"], r: 1, e: "Oxomémazine et alimémazine : somnolence, tachycardie, constipation, rétention urinaire. Prudence chez le sujet âgé." },
      { t: "multi", q: "Quelles affirmations sur les antitussifs sont exactes ?", c: ["Identifier la cause de la toux avant tout sirop", "Traitement de courte durée", "Attention à l'alcool et à la conduite", "Non conseillés dans l'asthme et la BPCO", "Indiqués en priorité dans la toux productive"], r: [0, 1, 2, 3], e: "La toux productive est justement une contre-indication." },
      { t: "qcm", q: "Laquelle de ces molécules est un antitussif opiacé d'action centrale ?", c: ["L'oxéladine", "La carbocistéine", "L'oxomémazine", "La dextrométhorphane"], r: 3, e: "Opiacés : codéine, dextrométhorphane, noscapine, pholcodine. Oxomémazine = antihistaminique ; carbocistéine = fluidifiant." },
      { t: "qcm", q: "Pourquoi ne donne-t-on pas un fluidifiant bronchique le soir ?", c: ["Il est inactif la nuit", "Il augmente les sécrétions à évacuer, ce qui gênerait la nuit", "Il provoque une hypoglycémie nocturne", "Il interagit avec le dîner"], r: 1, e: "On surveille aussi la quantité et la couleur des expectorations." },
      { t: "multi", q: "Quels médicaments sont des fluidifiants bronchiques ?", c: ["Acétylcystéine", "Carbocistéine", "Ambroxol", "Pholcodine", "Ipratropium"], r: [0, 1, 2], e: "Pholcodine = antitussif opiacé ; ipratropium = anticholinergique inhalé." },
      { t: "qcm", q: "À quelle classe appartient la cétirizine ?", c: ["Anti-H1 de 2e génération, peu sédatif", "Anti-H1 de 1re génération, sédatif", "Corticoïde nasal", "Anti-leucotriène"], r: 0, e: "C'est la réponse du cas de Mme A. dans le cours." },
      { t: "multi", q: "Quels antihistaminiques H1 sont de 1re génération ?", c: ["Hydroxyzine", "Dexchlorphéniramine", "Prométhazine", "Loratadine", "Desloratadine"], r: [0, 1, 2], e: "Loratadine et desloratadine sont de 2e génération." },
      { t: "multi", q: "Quels effets anticholinergiques peut donner un anti-H1 de 1re génération ?", c: ["Confusion", "Constipation", "Mydriase, sécheresse oculaire", "Rétention urinaire", "Bradycardie"], r: [0, 1, 2, 3], e: "Les anticholinergiques donnent une tachycardie et des palpitations, pas une bradycardie." },
      { t: "qcm", q: "Quels anti-H1 le cours signale-t-il pour un allongement du QT ?", c: ["Cétirizine et loratadine", "Ébastine et mizolastine", "Hydroxyzine et prométhazine", "Desloratadine et bilastine"], r: 1, e: "Effet cardiaque à connaître, surtout chez le sujet âgé." },
      { t: "qcm", q: "Laquelle de ces propositions sur les anti-H1 est FAUSSE ?", c: ["Indiqués dans la rhinite et la conjonctivite allergiques et l'urticaire", "La 1re génération est constamment sédative", "La 2e génération est peu ou pas sédative", "La 1re génération est conseillée de préférence le matin avant de conduire"], r: 3, e: "1re génération : prise plutôt le soir, prudence au volant et avec l'alcool." },
      { t: "qcm", q: "Quelle est l'indication de l'adrénaline IM en stylo auto-injectable ?", c: ["Toute rhinite allergique", "Une urticaire localisée isolée", "Une réaction anaphylactique de grade ≥ 2", "Une crise d'asthme légère"], r: 2, e: "Grade ≥ 2 = urgence ; l'allergie bénigne relève des anti-H1 et des corticoïdes locaux." },
      { t: "qcm", q: "Quelle dose d'adrénaline IM chez un adulte ?", c: ["0,05 mg", "0,15 mg", "0,3 mg", "1 mg"], r: 2, e: "Adulte et enfant > 12 ans : 0,3 mg ; 6-12 ans : 0,15 à 0,3 mg ; 6 mois-6 ans : 0,05 à 0,15 mg." },
      { t: "qcm", q: "Quelle dose d'adrénaline IM pour un enfant de 4 ans ?", c: ["0,05 à 0,15 mg", "0,15 à 0,3 mg", "0,3 mg", "0,5 mg"], r: 0, e: "De 6 mois à 6 ans : 0,05 à 0,15 mg." },
      { t: "vf", q: "Il existe plusieurs contre-indications absolues à l'injection IM d'adrénaline lors d'une anaphylaxie.", r: false, e: "Le cours précise : pas de contre-indication absolue à l'adrénaline IM." },
      { t: "multi", q: "Quels sont des effets indésirables attendus de l'adrénaline IM ?", c: ["Palpitations, tachycardie", "Pâleur, extrémités froides", "Sueurs, nausées", "Céphalées, anxiété", "Somnolence profonde"], r: [0, 1, 2, 3], e: "L'adrénaline stimule : elle ne fait pas dormir." },
      { t: "qcm", q: "Mme A., allergique aux crustacés, mange une paella : urticaire généralisée, gêne respiratoire, malaise. Que doit-elle faire en premier ?", c: ["Prendre 2 comprimés de cétirizine et attendre", "Faire une pulvérisation de Pivalone", "S'injecter l'adrénaline IM (Anapen) puis appeler les secours", "Aller se coucher"], r: 2, e: "Signes en faveur d'une réaction de grade ≥ 2 : l'adrénaline IM passe en premier." },
      { t: "qcm", q: "Qui peut administrer l'adrénaline par voie IV d'après le cours ?", c: ["Le patient lui-même", "Le pharmacien", "Tout soignant en ville", "Les urgentistes et réanimateurs"], r: 3, e: "Le patient utilise la voie IM (stylo)." },
      { t: "multi", q: "Quelle surveillance pour un patient sous corticoïde oral au long cours ?", c: ["Poids et œdèmes, TA", "Glycémie et bilan lipidique", "Kaliémie", "Recherche d'un foyer infectieux, état cutané", "Plaquettes quotidiennes"], r: [0, 1, 2, 3], e: "Rétention hydrosodée, troubles métaboliques, hypokaliémie, infections." },
      { t: "qcm", q: "Pourquoi ne faut-il jamais arrêter brutalement un corticoïde pris longtemps ?", c: ["Risque d'hyperkaliémie", "Risque d'effet rebond ou d'insuffisance surrénalienne", "Risque de candidose buccale", "Risque de tachycardie"], r: 1, e: "Par ailleurs : 1 prise le matin, régime pauvre en sel et en sucres, riche en potassium, protéines et calcium." },
      { t: "qcm", q: "Comment appliquer un dermocorticoïde d'après le cours ?", c: ["3 fois par jour en couche épaisse", "Uniquement le soir sous pansement occlusif", "1 fois par jour en couche fine après la douche", "1 fois par semaine"], r: 2, e: "Traitement prolongé : risque d'atrophie cutanée." }
    ],
    ouvertes: [
      { q: "Mme P., 25 ans, asthmatique, a Innovair (formotérol + béclométhasone) 2 fois par jour et Ventoline en cas de crise. Explique le rôle de chaque médicament et les conseils à lui donner.", attendu: "L'Innovair est le traitement de fond : le formotérol est un bêta-2 mimétique de longue durée (12 h) bronchodilatateur, la béclométhasone un corticoïde inhalé anti-inflammatoire. La Ventoline (salbutamol) est un bêta-2 de courte durée (4-6 h) pour la crise. Conseils : prendre le fond même sans symptôme (observance), maîtriser la technique d'inhalation, rincer la bouche après l'Innovair pour éviter raucité de la voix et candidose, connaître les effets du bêta-2 (tremblements, tachycardie, crampes, céphalées), noter l'utilisation de la Ventoline, reconnaître les signes d'asthme aigu grave et appeler les secours, éviter tabac et pics de pollution, vaccin antigrippal.", cles: ["fond", "longue durée", "corticoïde inhalé", "crise", "courte durée", "rincer la bouche", "candidose", "technique d'inhalation", "asthme aigu grave"] },
      { q: "Quelles précautions et quelle surveillance infirmière pour les antitussifs ?", attendu: "Ne jamais donner un antitussif sans avoir identifié la cause de la toux ; contre-indiqué dans la toux productive ; traitement court ; non conseillé dans l'asthme et la BPCO. Les opiacés (codéine, dextrométhorphane, pholcodine) exposent à la somnolence, aux vertiges, à la constipation, à la dépression respiratoire et à la dépendance (détournement). Les antihistaminiques (oxomémazine, alimémazine) ont des effets anticholinergiques (somnolence, tachycardie, constipation, rétention urinaire), surtout chez le sujet âgé. Conseils : pas d'alcool, prudence au volant.", cles: ["cause", "toux productive", "courte durée", "dépression respiratoire", "dépendance", "anticholinergiques", "sujet âgé", "alcool"] },
      { q: "Compare les antihistaminiques H1 de 1re et de 2e génération et précise la place de l'adrénaline dans l'allergie.", attendu: "Les anti-H1 traitent la rhinite, la conjonctivite allergique et l'urticaire. La 1re génération (hydroxyzine, dexchlorphéniramine, prométhazine) est constamment sédative et anticholinergique (confusion, constipation, mydriase, tachycardie, rétention urinaire) : prise le soir, pas d'alcool, prudence au volant et chez le sujet âgé. La 2e génération (cétirizine, loratadine, desloratadine) est peu sédative et préférée pour l'allergie bénigne ; ébastine et mizolastine allongent le QT. En cas de réaction anaphylactique de grade ≥ 2, l'urgence est l'adrénaline IM en stylo (0,3 mg chez l'adulte), sans contre-indication absolue, avec ou sans corticothérapie systémique.", cles: ["sédatif", "anticholinergique", "1re génération", "2e génération", "cétirizine", "QT", "anaphylaxie", "adrénaline IM", "0,3 mg"] }
    ]
  });
})();
