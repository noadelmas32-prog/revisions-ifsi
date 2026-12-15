/* UE B.1.h — Pharmacologie générale : thèmes écrits à partir des cours e-Notitia de l'IFSI (référentiel 2026). */
(() => {
  const CH = "UE B.1.h · Pharmacologie générale";

  /* ───────────── 01 — Introduction sur les médicaments ───────────── */
  IFSI.ifsi({ id: "e-b1h-intro", chapitre: CH, nom: "Le médicament : définitions, noms, AMM", icone: "💊", couleur: "#2a9d8f", lieu: "Pharmacie",
    sources: ["UE B.1.h — Introduction à la pharmacologie (C. Lafay-Chebassier)"],
    fiche: [
      "Pharmacologie : étude des médicaments, de leur action et de leur emploi.",
      "Posologie : le bon médicament, à la bonne dose, à la bonne fréquence, pendant la bonne durée.",
      "But : un maximum d'effet thérapeutique et un minimum d'effets indésirables, donc une balance bénéfice/risque favorable au malade.",
      "Médicament (art. L.5111-1 du CSP) : substance présentée comme curative ou préventive, ou administrée pour un diagnostic ou pour restaurer, corriger ou modifier une fonction physiologique.",
      "Fonctions : préventive, curative (étiologique, substitutive, symptomatique), diagnostique (produit de contraste), modification d'une fonction physiologique (contraception).",
      "Un médicament = un ou plusieurs principes actifs (effet thérapeutique) + des excipients (fabrication, administration, goût, conservation).",
      "Certains excipients sont dits « à effet notoire ». Forme galénique = forme pharmaceutique = forme médicamenteuse.",
      "Conditionnement primaire (blister, ampoule, flacon) : protège de la lumière, de l'humidité, de la température. Secondaire : emballage + notice.",
      "Trois noms : le nom chimique, la DCI (nom du principe actif, indépendant du fabricant) et le nom de spécialité (marque ®).",
      "Segments de DCI : -olol = bêtabloquant, -prazole = IPP, -parine = héparine, -oxacine = quinolone, -navir = antiprotéase.",
      "Générique : même principe actif et même dose que le princeps, même qualité, efficacité et sécurité, moins cher ; le pharmacien peut substituer sauf avis du prescripteur.",
      "Biosimilaire : similaire à un médicament biologique de référence (fabriqué à partir d'une cellule ou d'un organisme vivant), évalué par l'Agence européenne (EMA).",
      "AMM : fixe les indications, l'administration, les précautions, les contre-indications, les interactions et les effets indésirables (RCP + notice). Hors de ce cadre = utilisation hors AMM.",
      "Pictogramme conduite : niveau 1 jaune (soyez prudent), niveau 2 orange (très prudent, avis d'un professionnel), niveau 3 rouge (ne pas conduire)."
    ],
    fiche_complete: {
      essentiel: [
        "Le médicament se définit par la loi (<b>article L.5111-1 du Code de la santé publique</b>).",
        "Composition : <b>principe(s) actif(s)</b> + <b>excipients</b>, présentés sous une <b>forme galénique</b>.",
        "Trois dénominations : <b>nom chimique</b>, <b>DCI</b>, <b>nom de spécialité</b>.",
        "L'<b>AMM</b> donne le <b>RCP</b> et la notice ; source fiable : la <b>base de données publique des médicaments</b>."
      ],
      sections: [
        { h: "Quelques définitions", def: [
          ["Pharmacologie", "Étude des médicaments, de leur action et de leur emploi. Le spécialiste est le pharmacologue."],
          ["Pharmacie", "Science de la préparation et du contrôle des médicaments."],
          ["Thérapeutique", "Partie de la médecine qui étudie et applique les moyens de guérir et de soulager les malades."],
          ["Posologie", "Le médicament approprié, à la bonne dose, à la bonne fréquence, pendant la bonne durée."]
        ] },
        { h: "Qu'est-ce qu'un médicament ?", l: [
          "Pour le scientifique : une entité (molécule, voire cellule) qui agit sur un processus biologique avec un intérêt thérapeutique : le principe actif.",
          "Pour le pharmacien : une forme galénique qui contient un ou plusieurs principes actifs et des excipients.",
          "Pour le médecin : un des outils thérapeutiques à sa disposition.",
          "Définition légale (CSP L.5111-1) : propriétés curatives ou préventives, ou usage pour établir un diagnostic ou restaurer, corriger, modifier une fonction physiologique."
        ] },
        { h: "Les fonctions du médicament", tab: { h: ["Fonction", "Détail ou exemple"], r: [
          ["Préventive individuelle", "Vaccins, prévention du paludisme"],
          ["Préventive collective", "Méningite, tuberculose"],
          ["Curative étiologique", "Agit sur la cause de la maladie"],
          ["Curative substitutive", "Apporte l'élément manquant"],
          ["Curative symptomatique", "Agit sur les manifestations de la maladie"],
          ["Diagnostique", "Produits de contraste en imagerie"],
          ["Modifier une fonction physiologique", "Contraception"]
        ] } },
        { h: "Composition et conditionnement", l: [
          "Principe actif : porte l'activité pharmacologique et l'effet thérapeutique.",
          "Excipients : servent à la fabrication, à l'administration, au goût, à la conservation ; certains sont « à effet notoire ».",
          "Conditionnement primaire (au contact du médicament) : blister, ampoule, flacon ; protège de la lumière, de l'humidité et de la température jusqu'à la péremption.",
          "Conditionnement secondaire : emballage extérieur + notice explicative."
        ] },
        { h: "Les dénominations", tab: { h: ["Nom", "Exemple"], r: [
          ["Nom chimique", "N-acétyl para-amino-phénol"],
          ["DCI (dénomination commune internationale)", "Paracétamol"],
          ["Nom de spécialité (®)", "Efferalgan®, Doliprane®, Dafalgan®"]
        ] }, note: "Segments clés : -olol (bêtabloquants), -prazole (IPP, anti-ulcéreux), -parine (héparines, anticoagulants), -oxacine (quinolones), -oxetine (antidépresseurs), -navir (antiprotéases, antirétroviraux), -phylline (anti-asthmatiques)." },
        { h: "Générique et biosimilaire", def: [
          ["Générique", "Même principe actif et même dose unitaire que la spécialité de référence (princeps), même garantie de qualité, d'efficacité et de sécurité, moins cher. Substitution possible par le pharmacien sauf avis du prescripteur."],
          ["Biosimilaire", "Similaire à un médicament biologique de référence (produit à partir d'une cellule ou d'un organisme vivant : vaccins, facteurs de croissance, dérivés du sang). Évalué par l'Agence européenne des médicaments."]
        ] },
        { h: "Classifications", l: [
          "Chimique, pharmacologique, pharmacothérapeutique, selon les conditions de prescription.",
          "La classification ATC range les médicaments selon l'organe cible et l'action thérapeutique."
        ] },
        { h: "AMM, RCP et notice", l: [
          "Dossier déposé à la commission d'AMM de l'autorité compétente.",
          "Libellé d'AMM : indications, modalités d'administration (dose, rythme, durée), précautions, contre-indications, interactions, effets indésirables.",
          "Il donne le résumé des caractéristiques du produit (RCP) et la notice.",
          "Toute utilisation en dehors de ce libellé est une utilisation hors AMM.",
          "Source fiable et à jour : base de données publique des médicaments (base-donnees-publique.medicaments.gouv.fr)."
        ] },
        { h: "Pictogrammes sur les boîtes", tab: { h: ["Pictogramme", "Message"], r: [
          ["Niveau 1, jaune", "Soyez prudent, ne pas conduire sans avoir lu la notice (antalgiques, antitussifs, antiallergiques…)"],
          ["Niveau 2, orange", "Soyez très prudent, ne pas conduire sans l'avis d'un professionnel de santé (antimigraineux, antihistaminiques, tranquillisants, antidépresseurs)"],
          ["Niveau 3, rouge", "Danger, ne pas conduire ; reprise de la conduite après avis médical (somnifères)"],
          ["Grossesse = interdit", "Ne pas utiliser chez les personnes concernées"],
          ["Grossesse = danger", "Ne pas utiliser sauf absence d'alternative thérapeutique"],
          ["Photosensibilisation", "Ne pas exposer les zones traitées au soleil ni aux UVA"]
        ] } },
        { h: "Les 5 questions avant d'administrer", l: [
          "1. Quel est ce médicament ? (classe, pharmacodynamie)",
          "2. Puis-je l'administrer à ce patient ? (indication, contre-indication, population particulière, interaction, ordonnance conforme)",
          "3. Comment l'administrer ? (circuit du médicament, préparation, voie, forme, posologie, traçabilité)",
          "4. Que surveiller ? (efficacité, surdosage, effet indésirable attendu ou inattendu)",
          "5. Le patient a-t-il compris son traitement ? (éducation thérapeutique)"
        ] }
      ],
      chiffres: [["L.5111-1", "article du Code de la santé publique qui définit le médicament"], ["3", "niveaux du pictogramme conduite (jaune, orange, rouge)"]],
      pieges: [
        "La DCI est un nom, pas un composant du médicament.",
        "La DCI n'est ni le nom de marque ni le nom chimique complet.",
        "Un produit de contraste est un médicament (fonction diagnostique).",
        "Générique (molécule chimique copiée) ≠ biosimilaire (copie d'un médicament biologique).",
        "La classification ATC ne dépend pas des conditions de prescription."
      ],
      cas: [{ t: "Boîte d'Efferalgan 1000 mg, 8 comprimés effervescents", r: ["Spécialité : Efferalgan ; DCI : paracétamol ; dosage : 1000 mg.", "Forme : comprimé effervescent ; 8 unités.", "Lire aussi le numéro de lot, la date de péremption, les précautions de conservation (à l'abri de l'humidité) et les mises en garde (hors de portée des enfants)."] }],
      retenir: [
        "Médicament = principe actif + excipients sous une forme galénique.",
        "DCI = nom international du principe actif ; spécialité = nom commercial.",
        "Le générique peut être substitué par le pharmacien sauf mention du prescripteur.",
        "L'AMM fixe le cadre d'utilisation (RCP) : en dehors, c'est hors AMM.",
        "Avant d'administrer : 5 questions, du médicament jusqu'à la compréhension du patient."
      ],
      doutes: []
    },
    questions: [
      { t: "qcm", q: "Quelle est la définition de la pharmacologie ?", c: ["La préparation et le contrôle des médicaments", "La partie de la médecine qui soulage les malades", "L'étude des médicaments, de leur action et de leur emploi", "La vente des médicaments en officine"], r: 2, e: "La préparation et le contrôle, c'est la pharmacie." },
      { t: "qcm", q: "Que désigne la posologie ?", c: ["Le nom du principe actif", "La forme du médicament", "Le bon médicament, à la bonne dose, à la bonne fréquence et pendant la bonne durée", "La liste des effets indésirables"], r: 2, e: "Bon médicament, bonne dose, bonne fréquence, bonne durée : ce n'est ni le nom ni la forme." },
      { t: "qcm", q: "Quel article du Code de la santé publique définit le médicament ?", c: ["L.5111-1", "R.4311-5", "L.1110-4", "R.5121-150"], r: 0, e: "R.5121-150 concerne la pharmacovigilance." },
      { t: "qcm", q: "La DCI correspond :", c: ["au nom de marque du laboratoire", "au nom chimique complet de la molécule", "au nom du médicament dans un seul pays", "au nom du principe actif, indépendant du fabricant"], r: 3, e: "Exemple : paracétamol." },
      { t: "qcm", q: "Lequel n'est PAS un composant d'un médicament ?", c: ["Le principe actif", "Un excipient", "La DCI", "Un conservateur"], r: 2, e: "La DCI est un nom, pas un composant." },
      { t: "multi", q: "Quelles sont les fonctions curatives d'un médicament ?", c: ["Étiologique", "Substitutive", "Diagnostique", "Symptomatique"], r: [0, 1, 3], e: "La fonction diagnostique (produit de contraste) n'est pas curative." },
      { t: "qcm", q: "Un produit de contraste utilisé en imagerie a une fonction :", c: ["préventive", "substitutive", "symptomatique", "diagnostique"], r: 3, e: "Le produit de contraste sert à établir un diagnostic : c'est bien un médicament." },
      { t: "qcm", q: "La contraception est un exemple de médicament qui :", c: ["modifie une fonction physiologique", "traite la cause d'une maladie", "apporte un élément manquant", "sert au diagnostic"], r: 0, e: "La contraception modifie une fonction physiologique sans traiter de maladie." },
      { t: "qcm", q: "Un traitement qui apporte à l'organisme l'élément qui lui manque est :", c: ["étiologique", "symptomatique", "substitutif", "préventif"], r: 2, e: "Substitutive = apport de l'élément manquant ; étiologique = sur la cause ; symptomatique = sur les signes." },
      { t: "vf", q: "Les excipients portent l'effet thérapeutique du médicament.", r: false, e: "C'est le principe actif. Les excipients servent à la fabrication, au goût, à la conservation…" },
      { t: "qcm", q: "Lequel est un conditionnement primaire ?", c: ["La boîte en carton", "La notice", "Le blister", "Le carton de livraison"], r: 2, e: "Le primaire est au contact du médicament : blister, ampoule, flacon." },
      { t: "qcm", q: "Dans « Efferalgan® 1000 mg », Efferalgan est :", c: ["la DCI", "le nom de spécialité", "le nom chimique", "la forme galénique"], r: 1, e: "La DCI est le paracétamol." },
      { t: "qcm", q: "Une DCI qui se termine par « -olol » désigne :", c: ["un inhibiteur de la pompe à protons", "une héparine", "une quinolone", "un bêtabloquant"], r: 3, e: "Exemples : propranolol, métoprolol. Les IPP finissent en -prazole." },
      { t: "qcm", q: "Une DCI qui se termine par « -prazole » désigne :", c: ["un inhibiteur de la pompe à protons", "un antiviral", "un bêtabloquant", "un opioïde"], r: 0, e: "Exemple : oméprazole, anti-ulcéreux." },
      { t: "vf", q: "Le pharmacien peut remplacer un princeps par son générique, sauf si le prescripteur s'y oppose.", r: true, e: "Le prescripteur s'y oppose en écrivant « non substituable »." },
      { t: "qcm", q: "Un biosimilaire est :", c: ["un générique d'une molécule chimique", "un médicament à base de plantes", "un médicament similaire à un médicament biologique de référence", "un médicament homéopathique"], r: 2, e: "Un médicament biologique est produit à partir d'une cellule ou d'un organisme vivant." },
      { t: "qcm", q: "La classification ATC classe les médicaments selon :", c: ["leur organe cible et leur action thérapeutique", "leur condition de prescription", "leur prix", "leur mode de fabrication"], r: 0, e: "ATC = Anatomique (organe cible), Thérapeutique, Chimique ; les conditions de prescription sont une autre classification." },
      { t: "multi", q: "Que fixe le libellé d'AMM ?", c: ["Les indications", "Les contre-indications", "Le prix de vente en officine", "Les effets indésirables"], r: [0, 1, 3], e: "Il fixe aussi les modalités d'administration, les précautions et les interactions." },
      { t: "vf", q: "Utiliser un médicament en dehors de son libellé d'AMM, c'est une utilisation hors AMM.", r: true, e: "Toute utilisation en dehors du libellé d'AMM (indication, dose, population…) est hors AMM." },
      { t: "qcm", q: "Un pictogramme orange (niveau 2) sur une boîte signifie :", c: ["Soyez prudent, lisez la notice", "Ne conduisez pas", "Interdit pendant la grossesse", "Soyez très prudent, ne conduisez pas sans l'avis d'un professionnel de santé"], r: 3, e: "Jaune = prudent ; rouge = ne pas conduire." },
      { t: "qcm", q: "Le pictogramme rouge de niveau 3 se trouve typiquement sur :", c: ["les antitussifs", "les somnifères", "les antirhumes", "les antalgiques"], r: 1, e: "Risque de somnolence aiguë : on ne reprend le volant qu'après avis médical." },
      { t: "qcm", q: "Où trouver une information fiable et à jour sur un médicament (RCP, notice) ?", c: ["Sur un forum de patients", "Sur la publicité du laboratoire", "Dans la base de données publique des médicaments", "Dans un ancien livret thérapeutique du service"], r: 2, e: "La base de données publique des médicaments donne gratuitement le RCP et la notice à jour." },
      { t: "qcm", q: "Laquelle de ces propositions sur le médicament générique est FAUSSE ?", c: ["Il contient le même principe actif que le princeps", "Il a la même dose unitaire que le princeps", "Il est moins cher que le princeps", "Le pharmacien doit obtenir l'accord du prescripteur avant de le substituer", "Il offre la même garantie de qualité, d'efficacité et de sécurité"], r: 3, e: "Le pharmacien substitue sans demander l'accord ; seul le prescripteur peut s'y opposer en l'écrivant sur l'ordonnance." },
      { t: "multi", q: "Sur la boîte (conditionnement secondaire) d'Efferalgan 1000 mg, quelles informations peux-tu lire ?", c: ["Le nom de spécialité", "La DCI et le dosage", "Le numéro de lot", "La date de péremption", "Le nom du médecin prescripteur"], r: [0, 1, 2, 3], e: "Le nom du prescripteur figure sur l'ordonnance, pas sur la boîte. On lit aussi la forme, le nombre d'unités, la conservation et les mises en garde." },
      { t: "qcm", q: "Mme L., 80 ans, prend un antihistaminique dont la boîte porte un pictogramme orange (niveau 2). Elle veut conduire pour aller au marché. Que lui dis-tu ?", c: ["Elle peut conduire si elle a lu la notice", "Elle ne pourra reprendre le volant qu'après un avis médical, quoi qu'il arrive", "Aucun risque, les antihistaminiques ne donnent pas de somnolence", "Elle ne doit pas conduire sans l'avis d'un professionnel de santé"], r: 3, e: "Orange = soyez très prudent, avis d'un professionnel. « Lire la notice » correspond au jaune ; « reprise après avis médical » au rouge." },
      { t: "qcm", q: "Un patient sous somnifère (pictogramme rouge, niveau 3) te demande quand il pourra reconduire. Que réponds-tu ?", c: ["Dès qu'il ne se sent plus endormi", "Après l'avis d'un médecin", "Après avoir relu la notice", "Le lendemain matin, systématiquement"], r: 1, e: "Niveau 3 : ne pas conduire ; la reprise se fait après avis médical. La somnolence peut exister même sans la ressentir." },
      { t: "qcm", q: "Une boîte porte le pictogramme « médicament + grossesse = danger ». Que signifie-t-il, par rapport à « grossesse = interdit » ?", c: ["Ne pas utiliser chez la femme enceinte, sauf en l'absence d'alternative thérapeutique", "Ne pas utiliser chez la femme enceinte, sans exception", "Utilisation libre au 2e trimestre", "Danger uniquement pour la mère, pas pour l'enfant"], r: 0, e: "« Interdit » = ne pas utiliser ; « danger » = ne pas utiliser sauf absence d'alternative." },
      { t: "qcm", q: "Laquelle de ces propositions sur les excipients est FAUSSE ?", c: ["Ils facilitent la fabrication", "Ils peuvent améliorer le goût", "Ils participent à la conservation", "Certains sont dits « à effet notoire »", "Ils portent l'activité pharmacologique du médicament"], r: 4, e: "L'activité pharmacologique est portée par le principe actif." },
      { t: "qcm", q: "Un antipyrétique fait baisser la fièvre d'un patient infecté sans agir sur la bactérie. Son action est :", c: ["étiologique", "substitutive", "symptomatique", "préventive"], r: 2, e: "Il agit sur une manifestation (la fièvre), pas sur la cause (la bactérie)." },
      { t: "qcm", q: "Un antibiotique qui détruit la bactérie responsable d'une pneumonie a une action :", c: ["symptomatique", "substitutive", "diagnostique", "étiologique"], r: 3, e: "Étiologique = sur la cause de la maladie." },
      { t: "multi", q: "Quels couples segment de DCI / classe sont exacts ?", c: ["-olol / bêtabloquants", "-prazole / inhibiteurs de la pompe à protons", "-parine / dérivés de l'héparine", "-oxacine / antidépresseurs", "-navir / antiprotéases"], r: [0, 1, 2, 4], e: "-oxacine = quinolones (anti-infectieux) ; les antidépresseurs dérivés de la fluoxétine finissent en -oxetine." },
      { t: "qcm", q: "Une DCI qui se termine par « -oxetine » évoque :", c: ["une quinolone", "un antidépresseur dérivé de la fluoxétine", "un bêtabloquant", "un analogue des prostaglandines"], r: 1, e: "Ne pas confondre avec -oxacine (quinolones)." },
      { t: "qcm", q: "Une DCI qui se termine par « -phylline » évoque un médicament :", c: ["anticoagulant", "antalgique opiacé", "anti-asthmatique dérivé de la théophylline", "anti-ulcéreux"], r: 2, e: "-phylline = dérivés de la théophylline, anti-asthmatiques." },
      { t: "qcm", q: "La notice fait partie :", c: ["du conditionnement primaire", "de la forme galénique", "des excipients", "du conditionnement secondaire"], r: 3, e: "Secondaire = emballage extérieur + notice ; primaire = au contact du médicament." },
      { t: "qcm", q: "Avant d'administrer, tu vérifies l'absence d'interaction avec les autres traitements du patient. À laquelle des 5 questions cela répond-il ?", c: ["Quel est ce médicament ?", "Est-il possible de l'administrer au patient ?", "Comment dois-je l'administrer ?", "Que dois-je surveiller ?", "Le patient a-t-il compris son traitement ?"], r: 1, e: "Question 2 : indication, contre-indication, population particulière, interactions, ordonnance conforme." },
      { t: "qcm", q: "Rechercher des signes de surdosage après l'administration relève de la question :", c: ["Quel est ce médicament ?", "Comment dois-je l'administrer ?", "Que dois-je surveiller après l'administration ?", "Le patient a-t-il compris son traitement ?"], r: 2, e: "Question 4 : efficacité, surdosage, effet indésirable attendu ou inattendu." },
      { t: "vf", q: "Un médicament biologique est produit à partir d'une cellule ou d'un organisme vivant (vaccins, facteurs de croissance, dérivés du sang).", r: true, e: "C'est pourquoi sa « copie » est un biosimilaire et non un générique." },
      { t: "multi", q: "D'après la définition légale, est un médicament toute substance :", c: ["présentée comme ayant des propriétés curatives", "présentée comme ayant des propriétés préventives", "administrée pour établir un diagnostic médical", "administrée pour restaurer, corriger ou modifier une fonction physiologique", "utilisée uniquement pour améliorer l'apparence esthétique"], r: [0, 1, 2, 3], e: "L'usage purement esthétique ne fait pas partie de la définition de l'article L.5111-1." }
    ],
    ouvertes: [
      { q: "Donne la définition légale du médicament et cite ses différentes fonctions avec un exemple.", attendu: "Selon l'article L.5111-1 du CSP, un médicament est toute substance présentée comme ayant des propriétés curatives ou préventives à l'égard des maladies humaines ou animales, ou administrée pour établir un diagnostic ou restaurer, corriger ou modifier des fonctions physiologiques. Fonctions : préventive (vaccin), curative étiologique (sur la cause), substitutive (apport de l'élément manquant), symptomatique (sur les manifestations), diagnostique (produit de contraste), modification d'une fonction physiologique (contraception).", cles: ["L.5111-1", "curative", "préventive", "diagnostic", "étiologique", "substitutive", "symptomatique", "contraception"] },
      { q: "Différencie nom chimique, DCI, nom de spécialité et médicament générique, avec l'exemple du paracétamol.", attendu: "Le nom chimique décrit la molécule (N-acétyl para-amino-phénol). La DCI est le nom international du principe actif, indépendant du fabricant (paracétamol). Le nom de spécialité est le nom commercial déposé par un laboratoire (Doliprane®, Efferalgan®, Dafalgan®). Un générique contient le même principe actif à la même dose que la spécialité de référence, avec la même qualité, efficacité et sécurité, pour un prix moindre ; le pharmacien peut le substituer sauf opposition du prescripteur.", cles: ["nom chimique", "DCI", "principe actif", "spécialité", "générique", "princeps", "substitution"] },
      { q: "Quelles sont les 5 questions à se poser avant d'administrer un médicament ?", attendu: "1) Quel est ce médicament (classe, pharmacodynamie) ? 2) Peut-on l'administrer à ce patient (indication, contre-indication, population particulière, interactions, ordonnance conforme) ? 3) Comment l'administrer (circuit du médicament, préparation, voie, forme, posologie, traçabilité) ? 4) Que surveiller après (efficacité, surdosage, effets indésirables) ? 5) Le patient a-t-il compris son traitement (éducation thérapeutique) ?", cles: ["classe", "contre-indication", "interaction", "voie", "posologie", "traçabilité", "surveillance", "éducation thérapeutique"] }
    ]
  });

  /* ───────────── 02 — Notions de pharmacologie : pharmacodynamie ───────────── */
  IFSI.ifsi({ id: "e-b1h-pharmacodynamie", chapitre: CH, nom: "Pharmacodynamie : cibles, agonistes, variabilité", icone: "🎯", couleur: "#21867a", lieu: "Pharmacie",
    sources: ["UE B.1.h — Notions de pharmacodynamie, cours 1/2 et 2/2 (C. Lafay-Chebassier)"],
    fiche: [
      "Pharmacodynamie : ce que le médicament fait à l'organisme, c'est-à-dire son mécanisme d'action sur ses cibles moléculaires.",
      "Elle explique l'effet thérapeutique mais aussi les effets indésirables, et quantifie l'intensité de la réponse.",
      "Cibles : récepteurs, enzymes, canaux ioniques, transporteurs ; aussi des cibles non physiologiques (microbes, cellules cancéreuses) ou non spécifiques (laxatifs osmotiques, antiacides).",
      "Agoniste : se lie au récepteur et l'active, il mime le médiateur naturel (β2-agonistes bronchodilatateurs, opioïdes antalgiques).",
      "Antagoniste : se lie sans activer et empêche l'effet du médiateur (antihistaminiques H1, bêtabloquants β1).",
      "Inhibiteurs d'enzymes : AINS (cyclooxygénase), statines (HMG-CoA réductase).",
      "Canaux calciques : amlodipine (baisse de la pression artérielle), vérapamil (angor). Transporteurs : ISRS (antidépresseurs), IPP (ulcère).",
      "Relation dose-effet : l'efficacité et beaucoup d'effets indésirables dépendent de la concentration.",
      "Intervalle thérapeutique : entre la limite d'efficacité et la limite de toxicité. Étroit = risque de déséquilibre, surveillance et adaptation de la posologie.",
      "Tolérance : l'effet d'une même dose diminue avec les prises répétées (opioïdes, benzodiazépines).",
      "Pharmacodépendance : usage compulsif pour le plaisir ou pour éviter le sevrage ; physique et psychique (benzodiazépines, opioïdes).",
      "Sujet âgé : hypotension orthostatique, toxicité des AINS (estomac, rein), sensibilité accrue aux benzodiazépines et morphiniques.",
      "Grossesse : tout ou rien jusqu'au 8e jour, malformations au 1er trimestre, AINS contre-indiqués au 3e trimestre."
    ],
    fiche_complete: {
      essentiel: [
        "Pharmacodynamie = <b>que fait le médicament à l'organisme ?</b> (pharmacocinétique = que fait l'organisme au médicament ?)",
        "<b>Agoniste</b> = active le récepteur ; <b>antagoniste</b> = bloque l'effet du médiateur.",
        "<b>Intervalle thérapeutique</b> : entre efficacité et toxicité ; étroit = surveillance renforcée.",
        "La réponse varie selon : <b>tolérance/dépendance</b>, interactions, environnement, <b>âge</b>, <b>grossesse</b>, maladies."
      ],
      sections: [
        { h: "Définition", p: ["La pharmacodynamie étudie les mécanismes d'action des médicaments : comment ils interagissent avec leurs cibles moléculaires pour produire un effet thérapeutique, mais aussi des effets indésirables. Elle quantifie l'intensité de la réponse pharmacologique."] },
        { h: "Les cibles des médicaments", l: [
          "Cibles moléculaires spécifiques : récepteurs, enzymes, canaux ioniques, transporteurs.",
          "Cibles non physiologiques : micro-organismes (antibiotiques, antiviraux, antifongiques, antiparasitaires) et cellules malignes (anticancéreux).",
          "Cibles non spécifiques : modification physico-chimique sans structure cellulaire (laxatifs osmotiques, antiacides).",
          "Anticorps thérapeutiques (monoclonaux). Certaines cibles restent inconnues."
        ] },
        { h: "Agonistes et antagonistes", def: [
          ["Agoniste", "Se lie au récepteur et active sa fonction, en mimant le médiateur endogène."],
          ["Antagoniste", "Se lie à la cible sans l'activer et empêche l'effet du médiateur endogène."]
        ], tab: { h: ["Médicament", "Mécanisme et effet"], r: [
          ["Agonistes β2-adrénergiques", "Agonistes : bronchodilatation"],
          ["Agonistes opioïdes", "Agonistes : effet antalgique"],
          ["Antihistaminiques (loratadine, cétirizine)", "Antagonistes H1 : atténuent les réactions allergiques"],
          ["Bêtabloquants (propranolol, acébutolol, métoprolol)", "Antagonistes β1 du cœur : baisse du débit cardiaque et de la pression artérielle, troubles du rythme"]
        ] } },
        { h: "Inhibiteurs d'enzymes, de canaux et de transporteurs", tab: { h: ["Classe (exemples)", "Cible", "Effet"], r: [
          ["AINS (ibuprofène, kétoprofène)", "Cyclooxygénase (COX)", "Anti-inflammatoire et antalgique"],
          ["Statines (simvastatine, pravastatine)", "HMG-CoA réductase (synthèse du cholestérol dans le foie)", "Baisse du LDL-cholestérol et du risque cardiovasculaire"],
          ["Inhibiteurs calciques : amlodipine", "Canaux calciques des muscles lisses vasculaires", "Baisse du tonus vasculaire et de la pression artérielle"],
          ["Inhibiteurs calciques : vérapamil", "Canaux calciques du cœur", "Baisse de la contraction et de la demande en O2 : angor"],
          ["ISRS (fluoxétine, sertraline)", "Transporteur de la sérotonine (SERT)", "Antidépresseurs"],
          ["IPP (oméprazole, pantoprazole)", "Pompe H+/K+-ATPase gastrique", "Baisse de l'acidité : ulcère gastrique et duodénal"]
        ] } },
        { h: "Relation dose-effet et intervalle thérapeutique", l: [
          "La plupart des médicaments ont une efficacité concentration-dépendante ; de nombreux effets indésirables aussi.",
          "La « bonne concentration » équilibre efficacité suffisante et effets indésirables acceptables.",
          "Index ou fourchette thérapeutique : limite basse = efficacité attendue, limite haute = toxicité attendue.",
          "Intervalle large : dose efficace loin de la dose toxique, risque faible.",
          "Intervalle étroit : risque de déséquilibre du traitement, il faut adapter la posologie et surveiller davantage."
        ] },
        { h: "Tolérance et dépendance", def: [
          ["Tolérance", "Baisse de l'effet d'une même dose après administrations répétées : il faut augmenter les doses ou rapprocher les prises (opioïdes, benzodiazépines)."],
          ["Dépendance physiologique", "Un traitement prolongé modifie les boucles de régulation (corticoïdes et axe corticotrope)."],
          ["Pharmacodépendance (OMS)", "Usage répété et compulsif pour le plaisir ou pour éviter le syndrome de sevrage ; dépendance physique et psychique (benzodiazépines, opioïdes)."]
        ] },
        { h: "Interactions avec l'environnement", l: [
          "Alcool + psychotropes (benzodiazépines) ou opioïdes : effets sédatifs et dépresseurs du SNC qui s'additionnent.",
          "Alcool + AINS : irritation gastrique, risque d'hémorragie digestive.",
          "Compléments alimentaires + statines : atteintes musculaires et hépatiques.",
          "Médicaments photosensibilisants (AINS) + soleil ; médicaments et canicule."
        ] },
        { h: "Âge : enfant et sujet âgé", tab: { h: ["Population", "Particularités pharmacodynamiques"], r: [
          ["Enfant", "Organes cibles immatures, sensibilité aux opioïdes et benzodiazépines ; corticoïdes : retard de croissance ; fluoroquinolones : ossification précoce des cartilages ; tétracyclines : dyschromie dentaire"],
          ["Sujet âgé", "Barorécepteurs moins sensibles : hypotension orthostatique ; vidange gastrique ralentie : toxicité des AINS ; fonction rénale diminuée : insuffisance rénale sous AINS ; sensibilité accrue aux benzodiazépines et morphiniques"]
        ] } },
        { h: "Grossesse", tab: { h: ["Période", "Risque"], r: [
          ["Jusqu'au 8e jour", "Loi du « tout ou rien »"],
          ["1er trimestre", "Malformations : médicaments tératogènes contre-indiqués"],
          ["2e trimestre", "Insuffisance rénale fœtale avec IEC et sartans"],
          ["3e trimestre", "AINS contre-indiqués : HTAP, insuffisance rénale"],
          ["Fin de grossesse", "Effets néonataux, syndrome de sevrage (benzodiazépines, morphiniques)"],
          ["À distance", "Troubles neurocomportementaux avec l'acide valproïque"]
        ] } },
        { h: "Situations pathologiques", l: [
          "Cardiopathie : troubles du rythme avec certains médicaments (antiarythmiques de classe III, neuroleptiques, macrolides).",
          "Insuffisance respiratoire : effet dépresseur respiratoire majoré des morphiniques."
        ] }
      ],
      pieges: [
        "Pharmacodynamie (action du médicament) ≠ pharmacocinétique (devenir du médicament).",
        "Un agoniste déclenche une réponse ; c'est l'antagoniste qui se lie sans activer.",
        "Un agoniste n'agit pas uniquement sur les canaux ioniques.",
        "Sous la concentration minimale efficace, pas d'effet ; la toxicité correspond à la limite haute.",
        "Tolérance = moins d'effet à dose égale, pas une meilleure tolérance digestive."
      ],
      retenir: [
        "Cibles : récepteurs, enzymes, canaux, transporteurs (+ microbes, cellules cancéreuses, cibles non spécifiques).",
        "β2-agonistes et opioïdes = agonistes ; antihistaminiques H1 et bêtabloquants = antagonistes.",
        "Intervalle thérapeutique étroit = surveillance et adaptation de dose.",
        "Opioïdes et benzodiazépines : tolérance et pharmacodépendance.",
        "AINS contre-indiqués au 3e trimestre de grossesse."
      ],
      doutes: []
    },
    questions: [
      { t: "qcm", q: "La pharmacodynamie étudie :", c: ["les effets du médicament sur l'organisme et ses mécanismes d'action", "le devenir du médicament dans l'organisme", "la synthèse chimique des principes actifs", "la formulation galénique"], r: 0, e: "Le devenir du médicament, c'est la pharmacocinétique." },
      { t: "multi", q: "Concernant le mécanisme d'action des médicaments, quelles propositions sont exactes ?", c: ["Ils peuvent agir sur des récepteurs", "Ils peuvent bloquer une enzyme", "Ils peuvent bloquer la multiplication de cellules cancéreuses", "Ils peuvent remplacer une substance nécessaire à l'organisme"], r: [0, 1, 2, 3], e: "Toutes sont exactes d'après le cours." },
      { t: "multi", q: "Quelles propositions sont justes ?", c: ["Un agoniste se lie au récepteur sans déclencher de réponse", "Un agoniste mime les effets du médiateur endogène", "Un antagoniste bloque l'activité du récepteur", "Un agoniste agit uniquement sur les canaux ioniques"], r: [1, 2], e: "C'est l'antagoniste qui se lie sans activer." },
      { t: "qcm", q: "Les β2-agonistes ont un effet :", c: ["antalgique", "antihistaminique", "hypocholestérolémiant", "bronchodilatateur"], r: 3, e: "Agonistes des récepteurs β2-adrénergiques : bronchodilatation. Les opioïdes agonistes sont antalgiques." },
      { t: "qcm", q: "La cétirizine et la loratadine sont :", c: ["des agonistes β2", "des antagonistes des récepteurs H1 de l'histamine", "des inhibiteurs de la COX", "des statines"], r: 1, e: "Ce sont des antihistaminiques." },
      { t: "qcm", q: "Les bêtabloquants agissent comme :", c: ["agonistes des récepteurs β2", "inhibiteurs de la pompe à protons", "antagonistes des récepteurs β1-adrénergiques du cœur", "inhibiteurs de la recapture de la sérotonine"], r: 2, e: "Ils baissent le débit cardiaque et la pression artérielle." },
      { t: "qcm", q: "Quelle enzyme les AINS inhibent-ils ?", c: ["La HMG-CoA réductase", "La pompe H+/K+-ATPase", "La cyclooxygénase (COX)", "Le cytochrome P450"], r: 2, e: "D'où l'effet anti-inflammatoire et antalgique." },
      { t: "qcm", q: "Les statines inhibent :", c: ["la HMG-CoA réductase", "la cyclooxygénase", "le transporteur de la sérotonine", "les canaux calciques"], r: 0, e: "Enzyme clé de la synthèse du cholestérol dans le foie." },
      { t: "qcm", q: "L'oméprazole agit sur :", c: ["les récepteurs H1", "les canaux calciques", "la pompe H+/K+-ATPase des cellules gastriques", "le transporteur SERT"], r: 2, e: "C'est un IPP : baisse de la sécrétion acide." },
      { t: "qcm", q: "La fluoxétine et la sertraline sont :", c: ["des IPP", "des inhibiteurs calciques", "des antihistaminiques", "des ISRS, antidépresseurs"], r: 3, e: "Elles bloquent le transporteur SERT." },
      { t: "qcm", q: "Quel inhibiteur calcique le cours cite-t-il pour l'angor, car il réduit la contraction et la demande en oxygène du myocarde ?", c: ["Amlodipine", "Vérapamil", "Pravastatine", "Métoprolol"], r: 1, e: "L'amlodipine agit surtout sur les vaisseaux (pression artérielle)." },
      { t: "qcm", q: "Un laxatif osmotique agit sur une cible :", c: ["non spécifique (modification physico-chimique)", "enzymatique", "réceptorielle", "microbienne"], r: 0, e: "Comme les antiacides." },
      { t: "multi", q: "Concernant la marge thérapeutique, quelles propositions sont exactes ?", c: ["Si elle est large, le risque de déséquilibre du traitement est faible", "La concentration minimale efficace est la limite supérieure", "En dessous de la concentration minimale efficace, il n'y a pas d'effet", "Une marge étroite nécessite une surveillance plus importante"], r: [0, 2, 3], e: "La limite supérieure correspond à la toxicité." },
      { t: "qcm", q: "La tolérance à un médicament se définit comme :", c: ["la diminution de l'effet d'une même dose après administrations répétées", "l'absence d'effets indésirables", "une allergie au médicament", "la bonne acceptation du goût"], r: 0, e: "Il faut augmenter la dose ou rapprocher les prises." },
      { t: "multi", q: "Quels médicaments le cours cite-t-il comme à risque de pharmacodépendance ?", c: ["Benzodiazépines", "Analgésiques opioïdes", "Statines", "IPP"], r: [0, 1], e: "Benzodiazépines et opioïdes : dépendance physique et psychique, syndrome de sevrage." },
      { t: "qcm", q: "Un traitement prolongé par corticoïdes modifie l'axe corticotrope. C'est un exemple de :", c: ["tolérance", "interaction médicamenteuse", "effet de premier passage", "dépendance physiologique"], r: 3, e: "Dépendance physiologique : le traitement prolongé modifie une boucle de régulation (axe corticotrope)." },
      { t: "qcm", q: "Alcool et AINS exposent surtout au risque :", c: ["d'hémorragie digestive", "d'hypoglycémie", "d'hypertension", "de photosensibilisation"], r: 0, e: "Irritation gastrique et sécrétion acide." },
      { t: "qcm", q: "Chez l'enfant, les fluoroquinolones exposent à :", c: ["une dyschromie dentaire", "un retard de croissance", "une ossification précoce des cartilages", "une hypotension orthostatique"], r: 2, e: "Dyschromie : tétracyclines ; retard de croissance : corticoïdes." },
      { t: "qcm", q: "Pourquoi le sujet âgé fait-il plus facilement une hypotension orthostatique sous traitement ?", c: ["Les barorécepteurs sont moins sensibles", "La vidange gastrique est accélérée", "Le foie est plus gros", "Les récepteurs sont plus nombreux"], r: 0, e: "La baisse de sensibilité des barorécepteurs avec l'âge favorise l'hypotension orthostatique." },
      { t: "qcm", q: "Pendant la grossesse, les AINS sont contre-indiqués surtout au :", c: ["1er trimestre seulement", "3e trimestre (risque d'HTAP et d'insuffisance rénale)", "jusqu'au 8e jour seulement", "post-partum"], r: 1, e: "Au 3e trimestre : risque d'HTAP et d'insuffisance rénale ; le 1er trimestre concerne surtout les malformations." },
      { t: "vf", q: "Jusqu'au 8e jour de grossesse s'applique la loi du « tout ou rien ».", r: true, e: "Avant le 8e jour, soit l'embryon meurt, soit il se développe sans séquelle." },
      { t: "qcm", q: "Chez l'insuffisant respiratoire, quels médicaments ont un effet dépresseur respiratoire majoré ?", c: ["Les morphiniques", "Les IPP", "Les statines", "Les antihistaminiques H1"], r: 0, e: "Les morphiniques dépriment la respiration ; l'insuffisance respiratoire majore cet effet." },
      { t: "qcm", q: "M. B., 70 ans, prend la même dose de benzodiazépine depuis 3 mois. Il dit que « le comprimé ne lui fait plus rien ». De quoi s'agit-il ?", c: ["D'une dépendance physiologique", "D'une pharmacodépendance", "D'une tolérance", "D'une interaction médicamenteuse"], r: 2, e: "Tolérance = baisse de l'effet d'une même dose après prises répétées. La pharmacodépendance est un usage compulsif ; la dépendance physiologique, une modification des boucles de régulation." },
      { t: "qcm", q: "Mme C. prend une benzodiazépine le soir et boit deux verres de vin au dîner. Quel est le risque principal ?", c: ["Une hémorragie digestive", "Une perte d'effet de la benzodiazépine", "Une photosensibilisation", "Une majoration de la sédation et de la dépression du SNC"], r: 3, e: "Alcool et psychotropes ont des effets sédatifs qui s'additionnent. L'hémorragie digestive concerne l'association alcool + AINS." },
      { t: "qcm", q: "M. D. prend du kétoprofène et part une semaine à la plage. Quel conseil le cours justifie-t-il ?", c: ["Éviter l'exposition au soleil : les AINS peuvent être photosensibilisants", "Doubler la dose en cas de chaleur", "Aucun, les AINS n'interagissent pas avec l'environnement", "Prendre le médicament avec de l'alcool pour mieux le tolérer"], r: 0, e: "Les AINS sont cités comme médicaments photosensibilisants." },
      { t: "qcm", q: "Mme E., enceinte de 32 semaines, demande de l'ibuprofène pour un mal de dos. Que sais-tu ?", c: ["C'est possible car le risque malformatif du 1er trimestre est passé", "Les AINS sont contre-indiqués au 3e trimestre (HTAP, insuffisance rénale)", "Il suffit de réduire la dose de moitié", "Le risque ne concerne que l'allaitement"], r: 1, e: "Au 3e trimestre, le risque n'est plus malformatif mais fonctionnel : HTAP et insuffisance rénale." },
      { t: "qcm", q: "Une femme enceinte au 2e trimestre est traitée par IEC. Quel risque le cours signale-t-il ?", c: ["Insuffisance rénale", "Malformations morphologiques", "Syndrome de sevrage néonatal", "Troubles neurocomportementaux"], r: 0, e: "Le risque persiste au 2e trimestre : insuffisance rénale avec IEC et sartans." },
      { t: "qcm", q: "Quel médicament pris pendant la grossesse expose l'enfant, à distance, à des troubles neurocomportementaux ?", c: ["Les benzodiazépines", "Les AINS", "Les IEC", "L'acide valproïque"], r: 3, e: "Les benzodiazépines exposent plutôt à un syndrome de sevrage néonatal en fin de grossesse." },
      { t: "qcm", q: "Chez l'enfant, quel effet indésirable est associé aux tétracyclines ?", c: ["Ossification précoce des cartilages", "Retard de croissance", "Dyschromie ou hypoplasie dentaire", "Hypotension orthostatique"], r: 2, e: "Cartilages : fluoroquinolones ; retard de croissance : corticoïdes." },
      { t: "qcm", q: "Chez le sujet âgé, laquelle de ces propositions est FAUSSE ?", c: ["Les barorécepteurs sont moins sensibles", "La sécrétion et la vidange gastriques diminuent", "La fonction rénale diminue", "La sensibilité aux benzodiazépines diminue", "Le risque d'insuffisance rénale sous AINS augmente"], r: 3, e: "Au contraire, la sensibilité aux effets dépresseurs centraux des benzodiazépines et morphiniques augmente." },
      { t: "multi", q: "Quelles sont des cibles moléculaires spécifiques des médicaments ?", c: ["Les récepteurs", "Les enzymes", "Les canaux ioniques", "Les transporteurs", "La modification du pH gastrique"], r: [0, 1, 2, 3], e: "Modifier le pH (antiacides) est une action non spécifique, sans structure cellulaire." },
      { t: "qcm", q: "Comment un bêtabloquant fait-il baisser la pression artérielle ?", c: ["En bloquant les canaux calciques des vaisseaux", "En bloquant les récepteurs β1 du cœur, ce qui baisse la fréquence, la force de contraction et le débit", "En inhibant la synthèse du cholestérol", "En stimulant les récepteurs β2"], r: 1, e: "Le blocage des canaux calciques vasculaires, c'est l'amlodipine." },
      { t: "qcm", q: "Un antibiotique agit sur une cible :", c: ["non physiologique, au sein d'un micro-organisme", "non spécifique, par modification physico-chimique", "réceptorielle humaine", "enzymatique hépatique humaine"], r: 0, e: "Comme les antiviraux, antifongiques et antiparasitaires ; les anticancéreux visent les cellules malignes." },
      { t: "qcm", q: "Un patient cardiaque reçoit un macrolide. Quel risque pharmacodynamique le cours signale-t-il ?", c: ["Une dépression respiratoire", "Une hémorragie digestive", "Des troubles du rythme cardiaque", "Une hypoglycémie"], r: 2, e: "Comme les antiarythmiques de classe III et les neuroleptiques." },
      { t: "qcm", q: "Un insuffisant respiratoire reçoit de la morphine. Que surveilles-tu en priorité ?", c: ["La glycémie", "La température", "Le transit uniquement", "La fréquence respiratoire, car l'effet dépresseur respiratoire est majoré"], r: 3, e: "Situation pathologique qui majore la réponse au médicament." },
      { t: "multi", q: "Concernant les AINS, quelles propositions sont exactes ?", c: ["Ils inhibent la cyclooxygénase", "Ils ont un effet anti-inflammatoire", "Ils ont un effet antalgique", "L'ibuprofène et le kétoprofène en font partie", "Ils inhibent la HMG-CoA réductase"], r: [0, 1, 2, 3], e: "La HMG-CoA réductase est la cible des statines." },
      { t: "qcm", q: "L'association de compléments alimentaires et de statines expose à :", c: ["des atteintes musculaires et hépatiques", "une hémorragie digestive", "une hypotension orthostatique", "une ototoxicité"], r: 0, e: "Exemple d'interaction entre médicament et alimentation." },
      { t: "vf", q: "Comme l'efficacité, de nombreux effets indésirables sont concentration-dépendants.", r: true, e: "D'où la recherche de la « bonne concentration »." }
    ],
    ouvertes: [
      { q: "Définis agoniste et antagoniste et donne deux exemples de médicaments pour chacun.", attendu: "Un agoniste se lie au récepteur et l'active, en mimant le médiateur endogène : β2-agonistes (bronchodilatateurs), agonistes opioïdes (antalgiques). Un antagoniste se lie à la cible sans l'activer et empêche l'effet du médiateur : antihistaminiques H1 (loratadine, cétirizine) contre les réactions allergiques, bêtabloquants (propranolol, métoprolol) qui bloquent les récepteurs β1 du cœur et baissent débit cardiaque et pression artérielle.", cles: ["récepteur", "active", "mime", "bloque", "β2", "opioïdes", "antihistaminiques", "bêtabloquants"] },
      { q: "Qu'est-ce que l'intervalle thérapeutique et quelle est sa conséquence pour l'infirmier quand il est étroit ?", attendu: "C'est la zone de concentrations optimales d'un médicament, entre la limite d'efficacité attendue (en dessous, pas d'effet) et la limite de toxicité attendue. S'il est large, la dose efficace est loin de la dose toxique et le risque est faible. S'il est étroit, le moindre écart peut rendre le traitement inefficace ou toxique : il faut adapter la posologie et renforcer la surveillance (signes d'efficacité, de surdosage, dosages sanguins).", cles: ["concentration", "efficacité", "toxicité", "étroit", "adapter la posologie", "surveillance"] },
      { q: "Cite les facteurs de variabilité pharmacodynamique et illustre chez le sujet âgé.", attendu: "Facteurs : effets propres du médicament (tolérance, dépendance), interactions avec d'autres médicaments ou l'environnement (alcool, alimentation, soleil, canicule), facteurs physiologiques (âge, grossesse), situations pathologiques (cardiopathie, insuffisance respiratoire). Sujet âgé : barorécepteurs moins sensibles donc hypotension orthostatique, vidange gastrique ralentie donc toxicité des AINS, fonction rénale diminuée donc insuffisance rénale sous AINS, sensibilité accrue aux benzodiazépines et morphiniques.", cles: ["tolérance", "dépendance", "interactions", "âge", "grossesse", "hypotension orthostatique", "AINS", "benzodiazépines"] }
    ]
  });

  /* ───────────── 02 — Notions de pharmacologie : pharmacocinétique ───────────── */
  IFSI.ifsi({ id: "e-b1h-pharmacocinetique", chapitre: CH, nom: "Pharmacocinétique (ADME) et suivi thérapeutique", icone: "🔄", couleur: "#2a9d8f", lieu: "Pharmacie",
    sources: ["UE B.1.h — Notions de pharmacocinétique, cours 1/2 et 2/2 (C. Lafay-Chebassier)"],
    fiche: [
      "Pharmacocinétique : devenir du médicament dans l'organisme, de l'administration à l'élimination (« que fait l'organisme au médicament ? »).",
      "4 étapes plus ou moins simultanées : Absorption, Distribution, Métabolisme, Excrétion (ADME).",
      "Absorption : passage du site d'administration vers le sang. Par voie orale, l'effet de premier passage hépatique peut réduire beaucoup la dose qui arrive dans le sang.",
      "Biodisponibilité : part de la dose qui atteint inchangée la circulation générale (0 à 100 %). Morphine : 100 % en IV, environ 30 % par voie orale.",
      "Équivalence morphine : 1 mg en IV = 3 mg per os.",
      "Distribution : du sang vers les tissus ; volume de distribution élevé = forte diffusion tissulaire (digoxine 500 L), faible = peu de diffusion (warfarine 10 L).",
      "Métabolisme : surtout dans le foie, par les cytochromes P450 (CYP3A4, 2C9, 2D6) et la glucuronoconjugaison (UGT).",
      "Excrétion : rénale (filtration, sécrétion, réabsorption), hépatobiliaire (cycle entéro-hépatique), voies secondaires dont le lait maternel.",
      "Clairance (mL/min) : plus elle est élevée, plus l'élimination est rapide. Demi-vie : temps pour que la concentration baisse de moitié.",
      "Insuffisance rénale : élimination diminuée, concentrations augmentées : baisser ou espacer les doses selon la clairance de la créatinine.",
      "Génétique : métaboliseur lent = risque de toxicité ; ultra-rapide = risque de perte d'effet.",
      "STP : dosage sanguin d'un médicament pour adapter la posologie au patient, utile si l'intervalle thérapeutique est étroit.",
      "Concentration résiduelle (Cmin) : juste avant la dose suivante. Pic (Cmax) : 30 min après la fin de la perfusion."
    ],
    fiche_complete: {
      essentiel: [
        "Pharmacocinétique = <b>ADME</b> : Absorption, Distribution, Métabolisme, Excrétion.",
        "<b>Biodisponibilité</b> : part de la dose qui atteint inchangée la circulation ; diminuée par l'<b>effet de premier passage hépatique</b>.",
        "<b>Foie</b> = principal site du métabolisme (cytochromes P450) ; <b>rein</b> = principale voie d'élimination.",
        "Le <b>STP</b> (dosage sanguin) sert à adapter la posologie ; l'IDE respecte l'<b>horaire</b>, le <b>tube</b>, la <b>conservation</b> et l'<b>acheminement</b>."
      ],
      sections: [
        { h: "Pourquoi la pharmacocinétique compte pour l'IDE", l: [
          "Choisir la voie d'administration adaptée.",
          "Surveiller l'efficacité et la sécurité d'emploi des traitements.",
          "Anticiper les risques : inefficacité, interactions, toxicité.",
          "Participer au suivi thérapeutique et pharmacologique (STP)."
        ] },
        { h: "Absorption", l: [
          "Passage du site d'administration vers la circulation sanguine, selon la voie, la capacité à traverser les membranes et les dégradations.",
          "Effet de premier passage (EPP) hépatique après la voie orale : biodisponibilité faible si EPP important.",
          "Biodisponibilité = proportion de la dose qui atteint inchangée la circulation générale, de 0 à 100 %.",
          "Morphine : 100 % en IV, environ 30 % per os, d'où 1 mg IV = 3 mg PO. Attention aux équivalences entre formes !"
        ] },
        { h: "Distribution", l: [
          "Diffusion du sang vers les tissus selon la liaison aux protéines plasmatiques, le passage des membranes et la vascularisation des organes.",
          "Volume apparent de distribution (Vd, en L ou L/kg) : volume théorique où se répartit le médicament.",
          "Vd élevé : diffusion tissulaire rapide et importante (digoxine, 500 L). Vd faible : très peu de diffusion (warfarine, 10 L)."
        ] },
        { h: "Métabolisme", l: [
          "Transformation en métabolites par des enzymes, surtout dans le foie (moins dans l'intestin, le rein, le poumon).",
          "Cytochromes P450 : CYP3A4, 2C9, 2D6 très impliqués.",
          "UGT : glucuronoconjugaison, qui rend le médicament inactif et facilite son élimination.",
          "Un métabolite peut être actif (codéine transformée en morphine) ou toxique (surdosage en paracétamol : métabolite hépatotoxique)."
        ] },
        { h: "Excrétion", tab: { h: ["Voie", "Détail"], r: [
          ["Rénale", "Filtration glomérulaire et sécrétion tubulaire (vers l'urine), réabsorption tubulaire (de l'urine vers le sang)"],
          ["Hépatobiliaire", "Élimination par la bile, avec possible cycle entéro-hépatique"],
          ["Voies secondaires", "Air expiré, salive, sueur, cheveux, sperme, lait maternel (voir le RCP pour l'allaitement)"]
        ] } },
        { h: "Clairance et demi-vie", def: [
          ["Clairance (Cl)", "Volume de plasma totalement épuré du médicament par unité de temps, en mL/min. Plus elle est élevée, plus l'élimination est rapide."],
          ["Demi-vie (T1/2)", "Temps nécessaire pour que la concentration plasmatique diminue de moitié. Plus elle est courte, plus l'élimination est rapide. Elle guide la posologie et le rythme des prises."]
        ] },
        { h: "Facteurs de variabilité", tab: { h: ["Facteur", "Conséquence"], r: [
          ["Nouveau-né, jeune enfant", "Enzymes hépatiques et rein immatures : élimination diminuée ; adapter au poids et à la fonction rénale ; comprimés contre-indiqués avant 6 ans ; pipettes graduées en dose-kg"],
          ["Sujet âgé", "Insuffisance rénale ou hépatique possible, grande hétérogénéité ; adapter à la clairance de la créatinine (ex. metformine)"],
          ["Insuffisance rénale", "Élimination diminuée, concentrations augmentées ; baisser ou espacer les doses selon la sévérité ; intérêt du STP"],
          ["Insuffisance hépatique", "Métabolisme et élimination biliaire diminués ; adaptation moins fréquente que dans l'IR mais précautions (ex. paracétamol)"],
          ["Génétique", "Métaboliseur lent : élimination diminuée, risque de toxicité ; métaboliseur ultra-rapide : élimination accrue, perte d'effet"],
          ["Interactions, voie, forme", "Voir les cours dédiés"]
        ] }, note: "Pharmacogénétique : étude de l'influence des variations de l'ADN sur la réponse aux médicaments, pour prédire cette réponse." },
        { h: "Suivi thérapeutique et pharmacologique (STP)", p: ["Mesure de la concentration sanguine ou plasmatique d'un médicament chez un patient pour adapter individuellement sa posologie. On vise la zone thérapeutique : limite basse = efficacité, limite haute = toxicité."], l: [
          "Médicaments à intervalle thérapeutique étroit.",
          "Effet impossible à contrôler autrement : immunosuppresseurs chez le greffé (ciclosporine, tacrolimus : Cmin).",
          "Toxicité importante difficile à repérer à temps : rein et audition sous aminosides.",
          "Signes de sous- ou surdosage, interactions, contrôle de l'observance.",
          "Digoxine : posologie ajustée selon la Cmin."
        ] },
        { h: "Protocole IDE pour un STP", l: [
          "1. Vérifier l'ordonnance : médicament, dose, horaire de la dernière prise, moment du prélèvement (pic ou résiduel).",
          "2. Prélever : tube sec (sans anticoagulant) ou hépariné selon le médicament ; Cmin juste avant la dose suivante (digoxine prise à 8 h : prélever à 7 h 45) ; pic 30 min après la fin de la perfusion (aminosides).",
          "En perfusion continue : prélever au bras opposé ou rincer la chambre selon le protocole.",
          "3. Conserver : centrifuger vite si besoin (vancomycine), à l'abri de la lumière (phénytoïne).",
          "4. Acheminer : dans les délais (aminosides analysés dans les 2 h) avec une fiche indiquant médicament, dose, horaire de la dernière prise et du prélèvement.",
          "Erreurs à éviter : prélever trop tôt (faux pic), mauvais tube, oubli de l'horaire de la dernière prise."
        ] }
      ],
      chiffres: [["1 mg IV = 3 mg PO", "équivalence de la morphine"], ["~30 %", "biodisponibilité orale de la morphine"], ["500 L / 10 L", "volume de distribution de la digoxine / de la warfarine"], ["30 min", "après la fin de la perfusion : prélèvement du pic"], ["2 h", "délai d'analyse des aminosides"], ["< 6 ans", "comprimés contre-indiqués chez l'enfant"]],
      pieges: [
        "La pharmacocinétique ne comprend ni la préparation ni le mécanisme d'action du principe actif.",
        "Biodisponibilité orale faible ≠ médicament inefficace : il faut adapter la dose (morphine × 3).",
        "Cmin = juste AVANT la dose suivante, pas juste après.",
        "Métaboliseur lent = toxicité ; ultra-rapide = inefficacité.",
        "Le STP n'est pas possible ni utile pour tous les médicaments."
      ],
      cas: [{ t: "Dosage de digoxine chez un patient qui la prend à 8 h", r: ["Prélèvement de la concentration résiduelle juste avant la prise, vers 7 h 45.", "Noter sur la fiche le médicament, la dose, l'horaire de la dernière prise et celui du prélèvement.", "Acheminer rapidement au laboratoire."] }],
      retenir: [
        "ADME : absorption, distribution, métabolisme, excrétion.",
        "Effet de premier passage hépatique = biodisponibilité orale diminuée.",
        "Morphine : 1 mg IV = 3 mg per os.",
        "Insuffisance rénale : baisser ou espacer les doses selon la clairance de la créatinine.",
        "STP : bon horaire, bon tube, bonne conservation, acheminement rapide, fiche complète."
      ],
      doutes: ["Le cours indique de prélever le pic 30 min après la fin de la perfusion (aminosides), puis cite le pic de l'amikacine à 1 h après le début de la perfusion : les deux horaires ne sont compatibles que pour une perfusion de 30 min. Aucune question n'est posée sur l'horaire du pic de l'amikacine."]
    },
    questions: [
      { t: "qcm", q: "La pharmacocinétique étudie principalement :", c: ["les effets du médicament sur l'organisme", "le devenir du médicament dans l'organisme", "la synthèse des médicaments", "les mécanismes moléculaires de l'action"], r: 1, e: "ADME." },
      { t: "multi", q: "La pharmacocinétique d'un principe actif comprend :", c: ["sa préparation", "sa résorption", "son métabolisme", "son mécanisme d'action"], r: [1, 2], e: "Le mécanisme d'action relève de la pharmacodynamie." },
      { t: "qcm", q: "Que signifie « biodisponibilité » ?", c: ["La part de la dose qui atteint inchangée la circulation générale", "La durée d'action d'un médicament", "Le volume de plasma épuré par minute", "Le temps pour que la concentration baisse de moitié"], r: 0, e: "Exprimée de 0 à 100 %." },
      { t: "qcm", q: "Pourquoi la biodisponibilité orale de la morphine n'est-elle que d'environ 30 % ?", c: ["Elle n'est pas absorbée du tout", "Elle est éliminée par les poumons", "Elle se fixe dans les os", "À cause de l'effet de premier passage hépatique"], r: 3, e: "Une grande partie de la dose est transformée par le foie avant d'atteindre la circulation générale." },
      { t: "num", q: "Un patient reçoit 10 mg de morphine IV par jour. Quelle dose de morphine per os est équivalente ?", r: 30, u: "mg", e: "1 mg IV = 3 mg PO : 10 × 3 = 30 mg." },
      { t: "num", q: "Un patient prend 60 mg de morphine per os par jour. Quelle dose IV est équivalente ?", r: 20, u: "mg", e: "60 ÷ 3 = 20 mg IV." },
      { t: "qcm", q: "Un volume de distribution élevé (digoxine, 500 L) signifie :", c: ["une très faible diffusion dans les tissus", "une forte diffusion vers les tissus", "une élimination très rapide", "une mauvaise absorption"], r: 1, e: "La warfarine (10 L) diffuse peu." },
      { t: "qcm", q: "Quel organe est le principal site de métabolisme des médicaments ?", c: ["Les reins", "Les poumons", "Le foie", "La rate"], r: 2, e: "Grâce aux cytochromes P450." },
      { t: "multi", q: "Quels cytochromes P450 le cours cite-t-il comme très impliqués ?", c: ["CYP3A4", "CYP2C9", "CYP2D6", "CYP1Z1"], r: [0, 1, 2], e: "CYP3A4, 2C9 et 2D6 sont particulièrement impliqués dans le métabolisme des médicaments." },
      { t: "qcm", q: "La codéine est transformée par le métabolisme en :", c: ["paracétamol", "un métabolite inactif uniquement", "morphine, active", "aspirine"], r: 2, e: "Un métabolite peut être actif." },
      { t: "vf", q: "En cas de surdosage en paracétamol, un métabolite hépatotoxique est produit.", r: true, e: "Le métabolisme peut produire un métabolite toxique : ici pour le foie." },
      { t: "qcm", q: "La réabsorption tubulaire correspond au passage :", c: ["du sang vers l'urine", "de la bile vers l'intestin", "du plasma vers les tissus", "de l'urine vers le sang"], r: 3, e: "Filtration et sécrétion vont vers l'urine." },
      { t: "qcm", q: "La demi-vie d'élimination est :", c: ["le volume de plasma épuré par minute", "le temps pour que la concentration plasmatique diminue de moitié", "la moitié de la dose prescrite", "le temps pour atteindre le pic"], r: 1, e: "Plus elle est courte, plus l'élimination est rapide. Le volume épuré par minute, c'est la clairance." },
      { t: "num", q: "La concentration d'un médicament est de 40 mg/L. Sa demi-vie est de 4 h. Quelle sera sa concentration 8 h plus tard (sans nouvelle prise) ?", r: 10, u: "mg/L", e: "8 h = 2 demi-vies : 40 → 20 → 10 mg/L." },
      { t: "vf", q: "Plus la clairance d'un médicament est élevée, plus il est éliminé lentement.", r: false, e: "Plus elle est élevée, plus l'élimination est rapide." },
      { t: "qcm", q: "Chez un insuffisant rénal, pour un médicament éliminé par le rein, on :", c: ["diminue les doses ou espace les prises", "augmente les doses", "ne change rien", "passe toujours en IV"], r: 0, e: "Selon la sévérité (clairance de la créatinine)." },
      { t: "qcm", q: "Un patient métaboliseur lent pour une enzyme risque :", c: ["une perte d'effet", "une meilleure absorption", "aucune conséquence", "une toxicité par accumulation"], r: 3, e: "Le métaboliseur ultra-rapide risque, lui, la perte d'effet." },
      { t: "qcm", q: "Lequel n'influence pas la pharmacocinétique ?", c: ["L'âge", "L'insuffisance rénale", "La couleur des yeux", "La génétique"], r: 2, e: "Âge, insuffisance rénale ou hépatique, génétique modifient la pharmacocinétique ; pas la couleur des yeux." },
      { t: "qcm", q: "Pour un dosage de concentration résiduelle (Cmin), on prélève :", c: ["juste après la prise", "juste avant la dose suivante", "30 min après la prise", "n'importe quand"], r: 1, e: "Digoxine prise à 8 h : prélèvement à 7 h 45." },
      { t: "qcm", q: "Le pic (Cmax) d'un aminoside se prélève :", c: ["juste avant la perfusion", "le lendemain", "30 min après la fin de la perfusion", "au milieu de la perfusion, au même bras"], r: 2, e: "Prélever trop tôt donne un faux pic ; le résiduel se prélève avant la dose suivante." },
      { t: "qcm", q: "Pour un médicament en perfusion continue, le prélèvement de STP se fait :", c: ["au bras de la perfusion", "sur la tubulure", "uniquement au doigt", "au bras opposé à la perfusion (ou après lavage de la chambre)"], r: 3, e: "Prélever au bras de la perfusion fausserait le dosage." },
      { t: "multi", q: "Quelles sont des erreurs à éviter lors d'un STP ?", c: ["Prélever trop tôt après la dose (faux pic)", "Se tromper de tube", "Oublier de noter l'horaire de la dernière prise", "Remplir la fiche de demande"], r: [0, 1, 2], e: "Il faut au contraire remplir la fiche : médicament, dose, horaire de la dernière prise et du prélèvement." },
      { t: "multi", q: "Le suivi thérapeutique pharmacologique :", c: ["repose sur la mesure des concentrations sanguines du principe actif", "vise à améliorer la prise en charge du patient", "est possible pour tous les médicaments", "est utile pour les médicaments à intervalle thérapeutique étroit"], r: [0, 1, 3], e: "Il n'est pas possible ni utile pour tous les médicaments." },
      { t: "qcm", q: "Quel prélèvement de STP doit être conservé à l'abri de la lumière ?", c: ["Phénytoïne", "Vancomycine", "Digoxine", "Gentamicine"], r: 0, e: "La vancomycine doit être centrifugée rapidement." },
      { t: "num", q: "M. F. reçoit 15 mg de morphine IV par jour. Le médecin passe à la voie orale à dose équivalente. Combien de mg per os par jour ?", r: 45, u: "mg", e: "1 mg IV = 3 mg PO : 15 × 3 = 45 mg." },
      { t: "num", q: "Un patient prend 120 mg de morphine per os par jour. Quelle dose IV quotidienne est équivalente ?", r: 40, u: "mg", e: "120 ÷ 3 = 40 mg IV." },
      { t: "num", q: "Concentration plasmatique : 100 mg/L. Demi-vie : 6 h. Quelle concentration 18 h plus tard, sans nouvelle prise ?", r: 12.5, u: "mg/L", e: "18 h = 3 demi-vies : 100 → 50 → 25 → 12,5 mg/L." },
      { t: "qcm", q: "Mme D., 82 ans, est traitée par metformine (éliminée par le rein). Sa clairance de la créatinine a baissé. Quelle conduite le cours justifie-t-il ?", c: ["Augmenter la dose pour compenser", "Adapter la posologie à sa clairance rénale (diminuer ou espacer)", "Ne rien changer, seul le foie compte", "Passer systématiquement en IV"], r: 1, e: "Élimination rénale diminuée = concentrations augmentées : adaptation selon la clairance de la créatinine." },
      { t: "qcm", q: "Un patient est métaboliseur ultra-rapide pour l'enzyme qui élimine son médicament. Quel est le risque ?", c: ["Une perte d'effet par élimination accélérée", "Une toxicité par accumulation", "Une meilleure absorption", "Aucun"], r: 0, e: "Ultra-rapide = élimination accrue, il faut adapter pour maintenir l'effet ; lent = toxicité." },
      { t: "qcm", q: "La digoxine est prise à 8 h. À quelle heure prélèves-tu la concentration résiduelle ?", c: ["7 h 45", "8 h 15", "8 h 30", "12 h"], r: 0, e: "Cmin = juste avant la dose suivante." },
      { t: "qcm", q: "Dans quel délai un dosage d'aminoside doit-il être analysé ?", c: ["30 minutes", "6 heures", "24 heures", "2 heures"], r: 3, e: "Respect du délai d'acheminement." },
      { t: "qcm", q: "Pour un dosage de vancomycine, la consigne de conservation est :", c: ["à l'abri de la lumière", "centrifuger rapidement", "congeler immédiatement", "conserver 24 h à température ambiante"], r: 1, e: "L'abri de la lumière concerne la phénytoïne." },
      { t: "multi", q: "Quand le STP est-il utile ?", c: ["Médicament à intervalle thérapeutique étroit", "Immunosuppresseurs chez le greffé", "Aminosides, pour prévenir la toxicité rénale et auditive", "Contrôle de l'observance", "Pour tous les médicaments, en routine"], r: [0, 1, 2, 3], e: "Le STP n'est ni possible ni utile pour tous les médicaments." },
      { t: "qcm", q: "Laquelle de ces propositions sur l'excrétion est FAUSSE ?", c: ["La filtration glomérulaire fait passer des substances du sang vers l'urine", "La sécrétion tubulaire fait passer des substances du plasma vers l'urine", "La réabsorption tubulaire fait passer des substances de l'urine vers le sang", "Le lait maternel est une voie d'élimination secondaire", "La réabsorption tubulaire accélère l'élimination du médicament"], r: 4, e: "La réabsorption ramène le médicament dans le sang : elle freine son élimination." },
      { t: "qcm", q: "Un enfant de 4 ans doit recevoir un traitement oral. Quelle forme le cours privilégie-t-il ?", c: ["Un comprimé à avaler", "Un comprimé écrasé dans un biberon systématiquement", "Une forme liquide avec pipette graduée en dose-kg", "Une forme LP"], r: 2, e: "Les comprimés sont contre-indiqués avant 6 ans." },
      { t: "qcm", q: "La warfarine a un volume de distribution de 10 L. Qu'en déduis-tu ?", c: ["Elle diffuse massivement dans les tissus", "Elle n'est pas absorbée", "Elle est éliminée par le poumon", "Elle diffuse très peu dans les tissus"], r: 3, e: "Vd faible = très faible diffusion tissulaire ; la digoxine (500 L) diffuse beaucoup." },
      { t: "qcm", q: "Chez l'insuffisant hépatique, quels médicaments voient leurs concentrations augmenter ?", c: ["Ceux à élimination biliaire ou fortement métabolisés par le foie", "Uniquement ceux éliminés par le rein", "Uniquement les formes injectables", "Aucun"], r: 0, e: "L'adaptation est moins fréquente que dans l'IR mais concerne de nombreux médicaments (ex. paracétamol)." },
      { t: "qcm", q: "La glucuronoconjugaison par les UGT :", c: ["active toujours le médicament", "rend le médicament inactif et facilite son élimination", "augmente la biodisponibilité", "se fait surtout dans les poumons"], r: 1, e: "La glucuronoconjugaison inactive le médicament et facilite son élimination ; elle a lieu surtout dans le foie." },
      { t: "qcm", q: "Le cycle entéro-hépatique est lié à quelle voie d'élimination ?", c: ["Hépatobiliaire", "Rénale", "Pulmonaire", "Cutanée (sueur)"], r: 0, e: "Le médicament éliminé dans la bile peut être réabsorbé par l'intestin." }
    ],
    ouvertes: [
      { q: "Décris les 4 étapes de la pharmacocinétique.", attendu: "Absorption : passage du site d'administration vers la circulation sanguine, réduit par voie orale par l'effet de premier passage hépatique (notion de biodisponibilité). Distribution : diffusion du sang vers les tissus selon la liaison aux protéines plasmatiques, le passage des membranes et la vascularisation (volume de distribution). Métabolisme : transformation en métabolites, surtout dans le foie par les cytochromes P450 et la glucuronoconjugaison. Excrétion : surtout rénale (filtration, sécrétion, réabsorption) et hépatobiliaire, plus des voies secondaires comme le lait maternel ; on la mesure par la clairance et la demi-vie.", cles: ["absorption", "premier passage", "biodisponibilité", "distribution", "métabolisme", "foie", "cytochromes P450", "excrétion", "rein", "clairance"] },
      { q: "Quel est le rôle de l'infirmier dans un suivi thérapeutique et pharmacologique ?", attendu: "Vérifier l'ordonnance (médicament, dose, horaire de la dernière prise, type de prélèvement : pic ou résiduel). Prélever dans le bon tube (sec ou hépariné) et au bon moment : résiduel juste avant la dose suivante, pic 30 min après la fin de la perfusion ; prélever au bras opposé à une perfusion continue. Respecter les conditions de conservation (centrifugation rapide, abri de la lumière). Acheminer rapidement avec une fiche complète. Éviter les erreurs : faux pic, mauvais tube, oubli de l'horaire.", cles: ["ordonnance", "horaire", "résiduel", "pic", "tube", "bras opposé", "conservation", "acheminement", "fiche"] }
    ]
  });

  /* ───────────── 02 — Notions de pharmacologie : interactions médicamenteuses ───────────── */
  IFSI.ifsi({ id: "e-b1h-interactions", chapitre: CH, nom: "Interactions médicamenteuses", icone: "⚠️", couleur: "#1f7a70", lieu: "Pharmacie",
    sources: ["UE B.1.h — Interactions médicamenteuses (C. Lafay-Chebassier)"],
    fiche: [
      "Interaction médicamenteuse : l'administration simultanée de 2 médicaments ou plus modifie l'effet d'au moins l'un d'eux.",
      "Elle n'est retenue que si elle a une traduction clinique significative : effets indésirables majorés ou efficacité diminuée.",
      "4 niveaux : contre-indication, association déconseillée, précaution d'emploi, à prendre en compte.",
      "Interaction pharmacocinétique : un médicament modifie les concentrations de l'autre. Pharmacodynamique : modification directe des effets.",
      "Incompatibilité physico-chimique : réaction hors de l'organisme (entre 2 principes actifs, un principe actif et un excipient ou le contenant).",
      "Absorption : complexes insolubles (tétracyclines + calcium), pansements gastriques, pH (IPP + atazanavir) : respecter un délai entre les prises.",
      "P-glycoprotéine : transporteur d'efflux qui réduit l'absorption intestinale et le passage dans le cerveau, et augmente l'élimination rénale.",
      "Induction enzymatique : métabolisme accéléré, concentrations diminuées. Inhibition enzymatique : métabolisme ralenti, accumulation et toxicité.",
      "Exemple : ritonavir et atazanavir inhibent le CYP3A4, d'où un surdosage en docétaxel (chimiothérapie).",
      "Méthotrexate + aspirine : toxicité hématologique par surdosage en méthotrexate.",
      "Interactions pharmacodynamiques : additivité, potentialisation, antagonisme.",
      "Interactions utiles : antidotes (naloxone pour les opioïdes, flumazénil pour les benzodiazépines), associations d'antihypertenseurs, d'antibiotiques…",
      "Interactions dangereuses : AVK + antiagrégants (hémorragie), aminosides + vancomycine (ototoxicité), morphiniques + dépresseurs du SNC.",
      "Facteurs de risque : polymédication, marge thérapeutique étroite, CYP450, âge, comorbidités, reins et foie, automédication."
    ],
    fiche_complete: {
      essentiel: [
        "Une interaction compte si elle a une <b>traduction clinique</b> : plus d'effets indésirables ou moins d'efficacité.",
        "4 niveaux : <b>contre-indication</b>, <b>association déconseillée</b>, <b>précaution d'emploi</b>, <b>à prendre en compte</b>.",
        "<b>Pharmacocinétique</b> (concentrations modifiées, souvent via les CYP450) ou <b>pharmacodynamique</b> (effets modifiés).",
        "<b>Inducteur</b> = moins d'effet ; <b>inhibiteur</b> enzymatique = accumulation et toxicité."
      ],
      sections: [
        { h: "Définition et poids de la iatrogénie", l: [
          "Interaction : l'administration simultanée de plusieurs médicaments modifie l'effet d'au moins l'un d'eux.",
          "Pour être retenue : traduction clinique significative, décrite ou potentiellement grave (effets indésirables majorés ou efficacité diminuée).",
          "En France, la iatrogénie médicamenteuse représente 1 million de journées d'hospitalisation pour 130 000 patients par an ; les interactions en causent 20 %."
        ] },
        { h: "Niveaux de contrainte", tab: { h: ["Niveau", "Sens"], r: [
          ["Contre-indication", "Association interdite"],
          ["Association déconseillée", "À éviter"],
          ["Précaution d'emploi", "Possible avec des mesures (adaptation de dose, surveillance)"],
          ["À prendre en compte", "Risque à garder en tête"]
        ] }, note: "Dans tous les cas : surveillance particulière du patient." },
        { h: "Types d'interactions", def: [
          ["Pharmacocinétique", "Un médicament modifie les concentrations plasmatiques de l'autre (absorption, distribution, métabolisme, élimination)."],
          ["Pharmacodynamique", "Modification directe des effets pharmacologiques ; généralement prévisible."],
          ["Incompatibilité physico-chimique", "Réaction hors de l'organisme, entre 2 principes actifs, un principe actif et un excipient, ou avec le contenant."]
        ] },
        { h: "Interactions à l'absorption", l: [
          "pH gastrique ou intestinal modifié : IPP (oméprazole) et atazanavir.",
          "Complexes insolubles : tétracyclines et calcium.",
          "Vidange gastrique et motilité : les ralentisseurs (lopéramide) augmentent le temps de contact dans l'intestin.",
          "Effet de premier passage (CYP), transporteurs d'efflux (P-gp), alimentation (teneur en graisses du repas).",
          "Barrière physique : pansements gastriques (Maalox).",
          "Conduite pratique : respecter le délai entre les prises."
        ] },
        { h: "La P-glycoprotéine (P-gp)", l: [
          "Transporteur qui expulse les médicaments hors des cellules.",
          "Intestin : absorption réduite, biodisponibilité diminuée. Rein : sécrétion tubulaire et élimination augmentées. Barrière hémato-encéphalique : passage cérébral réduit.",
          "Ses substrats sont souvent aussi métabolisés par le CYP3A4 ; elle est sensible aux mêmes inhibiteurs et inducteurs."
        ] },
        { h: "Distribution, métabolisme, élimination", l: [
          "Distribution : déplacement de la liaison aux protéines plasmatiques, d'où une hausse transitoire des concentrations ; rarement grave, sauf albumine très basse (syndrome néphrotique, cirrhose avancée, grands brûlés, dénutrition majeure).",
          "Métabolisme : l'induction enzymatique accélère le métabolisme ; l'inhibition le ralentit et augmente la toxicité.",
          "Cas du cours : patiente sous ritonavir et atazanavir (VIH) traitée par docétaxel : inhibition du CYP3A4, accumulation du docétaxel, pancytopénie et agranulocytose fébrile.",
          "Élimination : pH urinaire, compétition pour la sécrétion tubulaire ; méthotrexate + aspirine : toxicité hématologique."
        ] },
        { h: "Interactions utiles", l: [
          "Pharmacocinétiques : cidofovir + probénécide ; inhibiteurs de protéase du VIH « boostés » par le ritonavir.",
          "Pharmacodynamiques : associations d'antihypertenseurs, d'antibiotiques, d'antirétroviraux, d'hypoglycémiants.",
          "Antidotes : naloxone (antagoniste des opioïdes) en cas d'intoxication aux opioïdes ; flumazénil (antagoniste des benzodiazépines) en cas d'intoxication aux benzodiazépines."
        ] },
        { h: "Interactions pharmacodynamiques dangereuses", tab: { h: ["Association", "Risque"], r: [
          ["Aminosides + vancomycine", "Ototoxicité majorée (synergie)"],
          ["Anti-vitamines K + antiagrégants plaquettaires", "Risque hémorragique (synergie)"],
          ["Morphiniques + dépresseurs du SNC", "Dépression centrale majorée (synergie)"],
          ["Neuroleptiques + L-Dopa", "Antagonisme sur les récepteurs dopaminergiques"],
          ["Bêtabloquants + AINS", "Effet antihypertenseur diminué (les AINS bloquent les prostaglandines vasodilatatrices)"]
        ] }, note: "Prévention : adaptation de la posologie ou surveillance particulière." },
        { h: "Qui est à risque ?", l: [
          "Nombre de médicaments (polymédication).",
          "Médicaments à marge thérapeutique étroite ou qui interagissent avec les CYP450.",
          "Patients âgés, avec comorbidités, ou fonction rénale ou hépatique altérée.",
          "Automédication !"
        ] }
      ],
      chiffres: [["20 %", "part de la iatrogénie médicamenteuse liée aux interactions"], ["1 million", "journées d'hospitalisation par an liées à la iatrogénie médicamenteuse (130 000 patients)"]],
      pieges: [
        "Une incompatibilité physico-chimique se produit hors de l'organisme : ce n'est pas une interaction pharmacologique.",
        "Inducteur enzymatique = concentrations qui baissent (risque d'inefficacité), pas de toxicité.",
        "Toutes les interactions ne sont pas néfastes (antidotes, ritonavir « booster »).",
        "Le déplacement de la liaison aux protéines a rarement des conséquences cliniques."
      ],
      cas: [{ t: "Patiente de 58 ans sous ritonavir et atazanavir, 1re cure de docétaxel, pancytopénie 10 jours après", r: ["Penser à une interaction pharmacocinétique.", "Ritonavir et atazanavir inhibent le CYP3A4 qui métabolise le docétaxel.", "Le docétaxel s'accumule : surdosage et toxicité hématologique."] }],
      retenir: [
        "4 niveaux : CI, déconseillée, précaution d'emploi, à prendre en compte.",
        "Inhibiteur du CYP3A4 = accumulation de l'autre médicament.",
        "Tétracyclines + calcium : espacer les prises.",
        "Naloxone (opioïdes) et flumazénil (benzodiazépines) = antidotes.",
        "AVK + antiagrégants = hémorragie ; bêtabloquants + AINS = moins d'effet antihypertenseur."
      ],
      doutes: []
    },
    questions: [
      { t: "qcm", q: "Une interaction médicamenteuse est retenue quand :", c: ["deux médicaments sont dans la même armoire", "deux médicaments ont la même couleur", "les médicaments viennent du même laboratoire", "elle a une traduction clinique significative"], r: 3, e: "Effets indésirables majorés ou efficacité diminuée." },
      { t: "qcm", q: "Quel est le niveau de contrainte le plus fort ?", c: ["À prendre en compte", "Précaution d'emploi", "Association déconseillée", "Contre-indication"], r: 3, e: "Contre-indication > association déconseillée > précaution d'emploi > à prendre en compte." },
      { t: "qcm", q: "Une réaction entre deux produits mélangés dans une seringue, hors de l'organisme, est :", c: ["une interaction pharmacodynamique", "une interaction pharmacocinétique", "une incompatibilité physico-chimique", "une induction enzymatique"], r: 2, e: "L'incompatibilité se produit hors de l'organisme, entre principes actifs, excipient ou contenant." },
      { t: "qcm", q: "Les interactions pharmacocinétiques modifient :", c: ["les concentrations plasmatiques d'un médicament", "uniquement les effets sur les récepteurs", "le goût du médicament", "la date de péremption"], r: 0, e: "La modification directe des effets relève des interactions pharmacodynamiques." },
      { t: "qcm", q: "Tétracyclines et calcium pris ensemble :", c: ["forment des complexes insolubles qui réduisent l'absorption", "augmentent la toxicité rénale", "n'ont aucune interaction", "provoquent une hypoglycémie"], r: 0, e: "Il faut respecter un délai entre les prises." },
      { t: "qcm", q: "Un inducteur enzymatique :", c: ["ralentit le métabolisme de l'autre médicament", "accélère le métabolisme de l'autre médicament", "bloque la P-gp", "augmente toujours la toxicité"], r: 1, e: "Les concentrations baissent : risque d'inefficacité." },
      { t: "qcm", q: "Un inhibiteur enzymatique expose surtout à :", c: ["une inefficacité", "une meilleure élimination", "une accumulation et une toxicité de l'autre médicament", "un effet de premier passage plus fort"], r: 2, e: "L'inhibition ralentit le métabolisme : le médicament s'accumule. L'inefficacité, c'est l'induction." },
      { t: "qcm", q: "Dans le cas du cours, pourquoi la patiente sous ritonavir/atazanavir a-t-elle fait un surdosage en docétaxel ?", c: ["Induction du CYP3A4", "Complexe insoluble dans l'estomac", "Déplacement de l'albumine", "Inhibition du CYP3A4"], r: 3, e: "Le docétaxel n'est plus métabolisé et s'accumule." },
      { t: "multi", q: "Quels sont les effets de la P-glycoprotéine ?", c: ["Réduire l'absorption intestinale", "Augmenter l'élimination rénale", "Réduire le passage dans le cerveau", "Augmenter la biodisponibilité"], r: [0, 1, 2], e: "Elle diminue la biodisponibilité." },
      { t: "vf", q: "Le déplacement de la liaison aux protéines plasmatiques a rarement une conséquence clinique significative.", r: true, e: "Sauf albumine très basse : syndrome néphrotique, cirrhose avancée, grands brûlés, dénutrition." },
      { t: "qcm", q: "Méthotrexate + aspirine exposent à :", c: ["une toxicité hématologique par surdosage en méthotrexate", "une hypertension", "une perte d'efficacité de l'aspirine", "une photosensibilisation"], r: 0, e: "Compétition à l'élimination rénale." },
      { t: "qcm", q: "Quel est l'antidote d'une intoxication aux opioïdes ?", c: ["Flumazénil", "Naloxone", "Vitamine K", "Probénécide"], r: 1, e: "Antagoniste des récepteurs aux opioïdes." },
      { t: "qcm", q: "Quel est l'antidote d'une intoxication aux benzodiazépines ?", c: ["Naloxone", "Atropine", "Flumazénil", "Ritonavir"], r: 2, e: "Antagoniste des récepteurs aux benzodiazépines ; la naloxone concerne les opioïdes." },
      { t: "qcm", q: "Anti-vitamines K et antiagrégants plaquettaires associés exposent à :", c: ["un risque hémorragique", "une thrombose", "une ototoxicité", "une hypotension orthostatique"], r: 0, e: "Synergie des deux effets anticoagulant et antiagrégant." },
      { t: "qcm", q: "Aminosides et vancomycine associés majorent :", c: ["l'ototoxicité", "le risque hémorragique", "la dépression respiratoire", "la photosensibilité"], r: 0, e: "Synergie ototoxique : surveiller l'audition." },
      { t: "qcm", q: "Pourquoi les AINS diminuent-ils l'effet antihypertenseur des bêtabloquants ?", c: ["Ils accélèrent le métabolisme des bêtabloquants", "Ils forment un complexe dans l'estomac", "Ils bloquent les récepteurs β1", "Ils inhibent la synthèse des prostaglandines vasodilatatrices"], r: 3, e: "C'est un antagonisme pharmacodynamique." },
      { t: "qcm", q: "Neuroleptiques et L-Dopa :", c: ["se potentialisent", "s'antagonisent sur les récepteurs dopaminergiques", "n'ont aucun lien", "forment un complexe insoluble"], r: 1, e: "Neuroleptique = antagoniste ; L-Dopa = agoniste de la dopamine." },
      { t: "vf", q: "L'association d'un inhibiteur de protéase du VIH avec du ritonavir est une interaction recherchée.", r: true, e: "C'est une interaction pharmacocinétique positive." },
      { t: "multi", q: "Quels facteurs augmentent le risque d'interaction ?", c: ["La polymédication", "Une marge thérapeutique étroite", "L'automédication", "Un patient jeune sans traitement"], r: [0, 1, 2], e: "Aussi : âge, comorbidités, reins et foie, CYP450." },
      { t: "qcm", q: "Quelle part de la iatrogénie médicamenteuse est due aux interactions selon le cours ?", c: ["2 %", "50 %", "20 %", "80 %"], r: 2, e: "1 million de journées d'hospitalisation par an liées à la iatrogénie, dont 20 % dues aux interactions." },
      { t: "qcm", q: "M. G. prend un antibiotique de la famille des tétracyclines et un supplément de calcium. Que fais-tu ?", c: ["Je les donne ensemble pour simplifier", "J'arrête le calcium définitivement sans avis", "J'augmente la dose de tétracycline", "Je respecte un délai entre les prises"], r: 3, e: "Tétracyclines + calcium forment des complexes insolubles qui réduisent l'absorption." },
      { t: "qcm", q: "Mme H., sous anti-vitamine K, se voit prescrire un antiagrégant plaquettaire. Que surveilles-tu en priorité ?", c: ["Les signes de saignement", "La glycémie", "L'audition", "La température"], r: 0, e: "Synergie : risque hémorragique majoré." },
      { t: "qcm", q: "M. I., hypertendu sous bêtabloquant, prend de l'ibuprofène en automédication. Que risque-t-il ?", c: ["Une hypotension sévère", "Une moins bonne efficacité de son traitement antihypertenseur", "Une ototoxicité", "Aucun effet"], r: 1, e: "Les AINS inhibent les prostaglandines vasodilatatrices : antagonisme de l'effet antihypertenseur." },
      { t: "qcm", q: "Un patient sous morphine reçoit en plus un autre dépresseur du SNC. Que surveilles-tu ?", c: ["La vigilance et la respiration", "Uniquement la diurèse", "La couleur des selles", "La glycémie capillaire"], r: 0, e: "Effet dépresseur central majoré." },
      { t: "qcm", q: "Un patient parkinsonien traité par L-Dopa reçoit un neuroleptique. À quoi faut-il s'attendre ?", c: ["À un antagonisme : moindre effet de la L-Dopa", "À une potentialisation de la L-Dopa", "À une incompatibilité physico-chimique", "À aucune interaction"], r: 0, e: "Neuroleptique = antagoniste de la dopamine ; L-Dopa = agoniste dopaminergique." },
      { t: "qcm", q: "Un patient reçoit un inducteur du CYP3A4 en plus d'un médicament métabolisé par ce cytochrome. Quel est le risque ?", c: ["Accumulation et toxicité", "Complexe insoluble", "Aucun risque", "Baisse des concentrations et inefficacité"], r: 3, e: "L'induction accélère le métabolisme ; c'est l'inhibition qui provoque l'accumulation." },
      { t: "multi", q: "Quelles interactions se situent au niveau de l'absorption ?", c: ["IPP et atazanavir (pH gastrique)", "Tétracyclines et calcium", "Pansements gastriques type Maalox", "Lopéramide (motilité intestinale)", "Méthotrexate et aspirine"], r: [0, 1, 2, 3], e: "Méthotrexate + aspirine : interaction à l'élimination (sécrétion tubulaire)." },
      { t: "qcm", q: "Laquelle de ces propositions sur la P-glycoprotéine est FAUSSE ?", c: ["C'est un transporteur d'efflux", "Elle réduit l'absorption intestinale", "Elle augmente l'élimination par sécrétion tubulaire", "Elle augmente le passage des médicaments dans le cerveau", "Elle est sensible à des inhibiteurs et inducteurs"], r: 3, e: "Au niveau de la barrière hémato-encéphalique, elle réduit le passage cérébral." },
      { t: "multi", q: "Dans quelles situations le déplacement de la liaison à l'albumine peut-il devenir significatif ?", c: ["Syndrome néphrotique", "Cirrhose avancée", "Grands brûlés", "Dénutrition majeure", "Hypertension artérielle isolée"], r: [0, 1, 2, 3], e: "Ce sont des situations où l'albumine est très basse." },
      { t: "qcm", q: "L'association cidofovir + probénécide est :", c: ["une interaction pharmacocinétique recherchée", "une contre-indication absolue", "une incompatibilité physico-chimique", "une interaction pharmacodynamique dangereuse"], r: 0, e: "C'est un exemple d'interaction pharmacocinétique positive." },
      { t: "qcm", q: "Morphiniques + autres dépresseurs du SNC : quel type d'interaction pharmacodynamique ?", c: ["Synergie (effet majoré)", "Antagonisme", "Induction enzymatique", "Incompatibilité"], r: 0, e: "Synergie négative : effet dépresseur central majoré." },
      { t: "qcm", q: "Un patient reçoit un aminoside et de la vancomycine. Quelle surveillance spécifique ?", c: ["L'audition", "La glycémie", "La coagulation", "La pression artérielle uniquement"], r: 0, e: "Ototoxicité majorée par synergie." },
      { t: "vf", q: "Les interactions pharmacodynamiques sont généralement prévisibles.", r: true, e: "Elles découlent des effets connus des médicaments associés." },
      { t: "qcm", q: "Une association classée « précaution d'emploi » signifie :", c: ["qu'elle est interdite", "qu'elle est possible avec des mesures (adaptation de dose, surveillance)", "qu'il n'y a aucun risque", "qu'elle n'est possible qu'à l'hôpital"], r: 1, e: "Interdite = contre-indication ; à éviter = association déconseillée." }
    ],
    ouvertes: [
      { q: "Différencie interaction pharmacocinétique, interaction pharmacodynamique et incompatibilité physico-chimique, avec un exemple pour chacune.", attendu: "Interaction pharmacocinétique : un médicament modifie les concentrations de l'autre, à l'absorption, la distribution, le métabolisme ou l'élimination (ex. ritonavir qui inhibe le CYP3A4 et fait s'accumuler le docétaxel ; tétracyclines + calcium). Interaction pharmacodynamique : modification directe des effets, par additivité, potentialisation ou antagonisme (ex. AVK + antiagrégants : hémorragie ; bêtabloquants + AINS : moins d'effet antihypertenseur). Incompatibilité physico-chimique : réaction hors de l'organisme entre deux principes actifs, un principe actif et un excipient ou le contenant.", cles: ["concentrations", "CYP3A4", "effets", "additivité", "antagonisme", "hors de l'organisme", "excipient"] },
      { q: "Quel est le rôle de l'infirmier face au risque d'interactions médicamenteuses ?", attendu: "Repérer les patients à risque (polymédication, sujet âgé, comorbidités, insuffisance rénale ou hépatique, médicaments à marge étroite), interroger sur l'automédication, respecter les délais entre les prises (tétracyclines et calcium, pansements gastriques), connaître les niveaux de contrainte (contre-indication, association déconseillée, précaution d'emploi, à prendre en compte), surveiller les signes de surdosage ou d'inefficacité, et alerter le prescripteur ou le pharmacien en cas de doute.", cles: ["polymédication", "automédication", "délai entre les prises", "contre-indication", "surveillance", "alerter"] }
    ]
  });

  /* ───────────── 02 — Notions de pharmacologie : voies d'administration ───────────── */
  IFSI.ifsi({ id: "e-b1h-voies", chapitre: CH, nom: "Voies d'administration et formes galéniques", icone: "💉", couleur: "#268f84", lieu: "Pharmacie",
    sources: ["UE B.1.h — Voies d'administration et formes galéniques, cours 1/2 et 2/2 (C. Lafay-Chebassier)"],
    fiche: [
      "Voie d'administration : façon dont le médicament est donné au patient ; elle dépend de l'action voulue (locale ou systémique), de l'urgence, du médicament et du patient.",
      "Voie orale (per os) : médicament avalé ; pratique, économique, mais latence d'action, premier passage et besoin d'un patient coopérant.",
      "Comprimé simple : se désagrège en moins de 15 min ; enrobé : 30 à 60 min ; gastro-résistant : protège le principe actif de l'acidité et l'estomac du principe actif.",
      "Formes LP (libération prolongée) et gastro-résistantes : ne pas écraser, ne pas ouvrir. En cas de doute : RCP, pharmacien ou médecin.",
      "Prendre un comprimé avec un verre d'eau, en position assise : risque d'ulcération de l'œsophage.",
      "Voie parentérale (avec effraction) : IV, IM, SC ; préparations stériles, apyrogènes, isotoniques, pH proche du sang.",
      "IV : action immédiate, c'est la voie d'urgence ; solutions hypo- ou hypertoniques interdites ; pas de suspensions ni de solutions huileuses.",
      "IM : suspensions et solutions huileuses possibles, formes retard (neuroleptiques) ; pas une voie d'urgence ; contre-indiquée chez l'hémophile et sous anticoagulant.",
      "SC : aiguille fine et courte, auto-administration possible (insulines, héparines).",
      "Sublinguale : pas de premier passage hépatique, action rapide, voie d'urgence. Ce n'est pas une voie orale (pas avalée).",
      "Rectale : enfant, patient inconscient ou qui vomit ; premier passage hépatique en partie évité.",
      "Pulmonaire : voie d'urgence de la crise d'asthme ; coordination main-respiration difficile, chambre d'inhalation chez l'enfant.",
      "Patch (voie percutanée) : action générale ; enlever l'ancien, alterner les sites, ne pas découper, ne pas écrire dessus."
    ],
    fiche_complete: {
      essentiel: [
        "Choix de la voie : action <b>locale ou systémique</b>, <b>urgence</b>, propriétés du médicament, âge, observance, pathologies.",
        "<b>IV = voie d'urgence</b>, action immédiate ; <b>sublinguale</b> et <b>pulmonaire</b> aussi en urgence.",
        "Ne jamais écraser ou ouvrir une forme <b>LP</b> ou <b>gastro-résistante</b> sans vérification (RCP, pharmacien).",
        "Parentérale : <b>stérile, apyrogène, isotonique</b> ; pas de suspension ni de solution huileuse en IV."
      ],
      sections: [
        { h: "Définitions", def: [
          ["Voie d'administration", "Façon dont le médicament est administré au patient."],
          ["Forme galénique", "Aspect physique sous lequel le médicament est administré (principe actif + excipients), prêt à l'emploi ou préparé extemporanément (au moment de l'administration)."],
          ["Unidose / multidose", "Multidose : le patient mesure sa dose (cuillère, pipette, gobelet doseur). Avantage : dose facile à adapter ; inconvénient : précision moindre."]
        ], l: [
          "Critères de choix : action locale ou systémique ; urgence ou maladie chronique ; volume, propriétés physico-chimiques, résistance à l'acidité ; âge, acceptabilité, observance, pathologies associées."
        ] },
        { h: "Voie orale : avantages et inconvénients", tab: { h: ["Avantages", "Inconvénients"], r: [
          ["Pratique, bien acceptée", "Intolérance, instabilité du médicament"],
          ["Aucun apprentissage, aucun geste technique", "Non-résorption possible"],
          ["Ambulatoire, économique", "Coopération nécessaire (coma, enfant), troubles digestifs"],
          ["Grandes quantités possibles", "Interférences avec alimentation, tabac, alcool ; latence d'action ; premier passage intestinal et hépatique"]
        ] } },
        { h: "Formes solides orales", tab: { h: ["Forme", "Particularité"], r: [
          ["Comprimé simple non enrobé", "Se désagrège en moins de 15 min"],
          ["Comprimé enrobé", "Se désagrège en 30 à 60 min ; masque le goût, protège de la lumière"],
          ["Gastro-résistant (libération retardée)", "Protège le principe actif de l'acidité gastrique et la muqueuse gastrique du principe actif"],
          ["Effervescent, dispersible (libération accélérée)", "À dissoudre dans l'eau avant la prise (effervescent : une fois l'effervescence finie)"],
          ["Libération prolongée (LP)", "Libération lente, une prise couvre plus longtemps (1 cp LP au lieu de 3/j) : meilleure observance"],
          ["Gélule", "Capsule dure en deux parties emboîtées (poudre ou granules) ; LP ou gastro-résistante : ne pas ouvrir"],
          ["Capsule molle", "Paroi souple et épaisse en une seule partie, contenu liquide"]
        ] } },
        { h: "Écraser un comprimé ou ouvrir une gélule", l: [
          "Pas toujours possible : vérifier que ce n'est pas contre-indiqué et que la dose reste juste.",
          "Chercher une alternative galénique ou thérapeutique, vérifier le RCP, demander au pharmacien ou au médecin.",
          "Bonnes pratiques : hygiène des mains, gants et masque (inhalation), mortier propre lavé ensuite, administrer tout de suite.",
          "Ne pas mélanger les médicaments broyés (incompatibilités), éviter un récipient intermédiaire (perte de produit), véhicule le plus neutre possible.",
          "Exemple : l'halofantrine prise avec du jus de pamplemousse voit sa concentration augmenter : risque d'effets indésirables."
        ] },
        { h: "Formes liquides orales", l: [
          "Solutions, suspensions (particules solides dispersées), émulsions, sirops (riches en sucre) ; poudres et granulés à mélanger à l'eau (sachets, sticks).",
          "Agiter les suspensions avant emploi.",
          "Utiliser le dispositif fourni et propre (compte-gouttes, seringue, cuillère doseuse).",
          "Respecter la durée de conservation après ouverture ou reconstitution et noter la date d'ouverture sur le flacon."
        ] },
        { h: "Voie parentérale", l: [
          "Effraction de la peau, administration dans le sang ou les tissus, sans passer par le tube digestif : IV, IM, SC (aussi intradermique, intra-artérielle, intrarachidienne).",
          "Préparations stériles, apyrogènes, pH proche de 7,35-7,40 (tolérance de 4 à 10), isotoniques (respect des hématies).",
          "SC et IM : solutions non isotoniques possibles si petit volume. IV : solutions hypo- et hypertoniques proscrites.",
          "Avantages : rapidité, pas de dégradation digestive, dose précise, possible chez le patient inconscient.",
          "Inconvénients : matériel et personnel formés, douleur, risque infectieux, points d'injection limités."
        ] },
        { h: "IV, IM, SC", tab: { h: ["Voie", "Points clés"], r: [
          ["IV", "Action immédiate, voie d'urgence. Périphérique ou centrale. IVD ou perfusion (continue ou intermittente, moins irritante). Risques : choc anaphylactique, irritation veineuse, extravasation, infection. Pas de suspensions ni de solutions huileuses."],
          ["IM", "Muscle profond, aiguille longue, visée générale. Suspensions et solutions huileuses possibles, formes retard (neuroleptiques). Pas une voie d'urgence, parfois douloureuse. Contre-indiquée : hémophilie, anticoagulants."],
          ["SC", "Tissu sous-cutané, aiguille fine et courte, auto-administration (héparines, insulines en stylos). Déconseillée si mauvaise irrigation ou peau abîmée, ou grand volume. Risques : abcès, piqûre de nerf ou de veine."]
        ] }, note: "Insuline en SC : l'IDE éduque le patient (conservation, préparation, zones d'injection, gestes, moment, surveillance)." },
        { h: "Voies transmuqueuses", tab: { h: ["Voie", "Points clés"], r: [
          ["Sublinguale / perlinguale", "Pas avalée ; pas de premier passage, action rapide, voie d'urgence ; utile si troubles de déglutition ; ulcérations si usage répété"],
          ["Rectale", "Local (constipation, hémorroïdes) ou général (fièvre, convulsions de l'enfant) ; premier passage partiellement évité ; enfant, patient inconscient ou nauséeux ; pas si diarrhée"],
          ["Vaginale", "Action locale : antifongique, antiseptique, hormonale, contraceptive…"],
          ["Pulmonaire", "Local (asthme) ou général (anesthésie) ; voie d'urgence de la crise d'asthme ; coordination main-respiration ; chambre d'inhalation chez l'enfant"],
          ["Nasale", "Surtout action locale (décongestionnant, anti-inflammatoire…)"],
          ["Auriculaire", "Action locale ; ne pas administrer si tympan perforé"],
          ["Ophtalmique", "Collyres et pommades stériles ; durée d'utilisation limitée après ouverture"]
        ] } },
        { h: "Voies cutanée et percutanée", l: [
          "Cutanée : action locale (pommades, crèmes, gels, lotions) ; sur une peau lésée, absorption générale possible : appliquer sur une peau non lésée.",
          "Le passage dépend du principe actif, de l'état cutané (âge : prématuré, sujet âgé), de la surface, de la durée, de l'occlusion.",
          "Percutanée (transdermique, patch) : action générale, plusieurs jours ; pour des principes actifs mal absorbés ou à fort premier passage.",
          "Exemples : nicotine, trinitrine, scopolamine (derrière l'oreille), morphiniques, anesthésie locale, traitement hormonal de la ménopause.",
          "Patch : retirer l'ancien, alterner les sites, ne pas découper, ne pas écrire dessus."
        ] }
      ],
      chiffres: [["< 15 min", "désagrégation d'un comprimé simple"], ["30 à 60 min", "désagrégation d'un comprimé enrobé"], ["7,35-7,40", "pH visé pour une préparation injectable (tolérance 4 à 10)"]],
      pieges: [
        "La voie sublinguale n'est pas une voie orale : le médicament n'est pas avalé.",
        "La voie transcutanée (patch) n'est pas parentérale : pas d'effraction.",
        "L'IM n'est pas une voie d'urgence ; la sublinguale, oui.",
        "Un flacon pour IM (suspension, solution huileuse) ne s'injecte pas en IV.",
        "Les 4 phases de la pharmacocinétique varient selon la voie d'administration."
      ],
      cas: [{ t: "Ceftriaxone 1 g IV : que vérifier sur le flacon ?", r: ["Nom et dosage (1 g et non 500 mg).", "Date de péremption, intégrité (pas de fissure, de trouble, de particules).", "Voie : le flacon est bien pour l'IV (un flacon pour IM n'est pas injectable en IV).", "Solvant compatible et conditions de conservation."] }],
      retenir: [
        "IV = urgence, action immédiate ; IM = formes retard ; SC = auto-injection.",
        "LP et gastro-résistant : ni écrasé ni ouvert sans avis.",
        "Sublinguale : pas de premier passage, action rapide.",
        "IM contre-indiquée chez l'hémophile et sous anticoagulant.",
        "Patch : ancien retiré, site alterné, jamais découpé."
      ],
      doutes: []
    },
    questions: [
      { t: "qcm", q: "Laquelle n'est pas une voie entérale ?", c: ["Voie orale", "Voie rectale", "Voie intraveineuse", "Voie nasogastrique"], r: 2, e: "L'IV est une voie parentérale." },
      { t: "qcm", q: "Quel est l'avantage majeur de la voie orale pour le patient ?", c: ["Action en quelques secondes", "Pas de premier passage hépatique", "Observance facile, autonomie du patient", "Adaptée au patient inconscient"], r: 2, e: "Pratique, acceptée, sans geste technique : le patient est autonome. Elle a une latence d'action et un premier passage." },
      { t: "multi", q: "Quelles propositions sont justes ?", c: ["La voie orale peut être utilisée à visée locale", "La voie sublinguale est une voie orale", "L'injection IM permet des médicaments à durée d'action prolongée", "Les voies IV, SC et transcutanée sont parentérales"], r: [0, 2], e: "La sublinguale est buccale (pas avalée) ; le patch n'est pas parentéral." },
      { t: "vf", q: "Les 4 phases de la pharmacocinétique sont identiques quelle que soit la voie d'administration.", r: false, e: "Elles varient selon la voie." },
      { t: "qcm", q: "En combien de temps un comprimé simple non enrobé se désagrège-t-il ?", c: ["Moins de 15 min", "30 à 60 min", "2 heures", "24 heures"], r: 0, e: "Enrobé : 30 à 60 min." },
      { t: "qcm", q: "Un comprimé gastro-résistant sert à :", c: ["accélérer l'effet", "masquer uniquement le goût", "être croqué", "protéger le principe actif de l'acidité et l'estomac du principe actif"], r: 3, e: "Libération retardée : le comprimé passe l'estomac avant de libérer le principe actif." },
      { t: "qcm", q: "Quel est l'intérêt d'un comprimé à libération prolongée ?", c: ["Effet plus rapide", "Moins de prises par jour, meilleure observance", "Il peut être écrasé", "Il se prend en sublingual"], r: 1, e: "Exemple : 1 cp LP par jour au lieu de 3." },
      { t: "vf", q: "On peut ouvrir une gélule à libération prolongée pour faciliter la prise.", r: false, e: "Les gélules LP ou gastro-résistantes ne doivent pas être ouvertes, dissoutes ou écrasées." },
      { t: "multi", q: "Bonnes pratiques pour écraser un comprimé autorisé :", c: ["Porter gants et masque", "Mélanger tous les médicaments broyés ensemble", "Administrer immédiatement", "Utiliser un mortier propre puis le laver"], r: [0, 2, 3], e: "Ne pas mélanger les médicaments broyés : risque d'incompatibilité." },
      { t: "qcm", q: "Pourquoi prendre un comprimé en position assise avec un verre d'eau ?", c: ["Pour éviter une ulcération de l'œsophage", "Pour mieux le goûter", "Pour éviter l'effet de premier passage", "Pour qu'il agisse en sublingual"], r: 0, e: "Un comprimé qui reste dans l'œsophage peut l'ulcérer." },
      { t: "qcm", q: "Que faut-il faire avant de donner une suspension buvable ?", c: ["La chauffer", "La diluer dans du lait", "La filtrer", "L'agiter"], r: 3, e: "Et noter la date d'ouverture sur le flacon." },
      { t: "qcm", q: "Quelle voie est la voie d'urgence par excellence, avec une action immédiate ?", c: ["Intramusculaire", "Sous-cutanée", "Intraveineuse", "Rectale"], r: 2, e: "Le médicament arrive directement dans le sang. L'IM n'est pas une voie d'urgence." },
      { t: "qcm", q: "Laquelle est proscrite en IV ?", c: ["Le NaCl 0,9 %", "Le G5 %", "Une solution huileuse", "Une poudre reconstituée pour IV"], r: 2, e: "Ni suspension ni solution huileuse en IV." },
      { t: "multi", q: "Exigences pour une préparation injectable :", c: ["Stérile", "Apyrogène", "pH proche de celui du sang", "Toujours hypertonique"], r: [0, 1, 2], e: "Isotonique ; hypo- et hypertoniques proscrites en IV." },
      { t: "qcm", q: "La voie IM est contre-indiquée chez :", c: ["le patient diabétique", "le patient sous anticoagulant", "l'adolescent", "le patient sous IPP"], r: 1, e: "Et chez l'hémophile." },
      { t: "qcm", q: "Quelle voie permet l'injection de formes « retard » comme certains neuroleptiques ?", c: ["IV", "Sublinguale", "IM", "Nasale"], r: 2, e: "L'IM accepte suspensions et solutions huileuses à libération retardée." },
      { t: "qcm", q: "Quelle voie est utilisée pour l'auto-injection d'insuline ou d'héparine ?", c: ["IM", "IV", "SC", "Intradermique"], r: 2, e: "Aiguille fine et courte, stylos injecteurs : auto-administration possible." },
      { t: "qcm", q: "Avantage de la voie sublinguale :", c: ["Pas d'effet de premier passage hépatique, action rapide", "Grandes quantités possibles", "Aucun risque d'ulcération", "Action très lente et prolongée"], r: 0, e: "C'est une voie d'urgence." },
      { t: "qcm", q: "La voie rectale est utile chez :", c: ["le patient qui a une diarrhée", "le patient sous anticoagulant uniquement", "le patient qui doit recevoir une grande quantité", "l'enfant ou le patient inconscient ou nauséeux"], r: 3, e: "La diarrhée la rend inefficace." },
      { t: "qcm", q: "En pédiatrie, pour la voie pulmonaire, on privilégie :", c: ["une chambre d'inhalation", "la voie IV", "un patch", "un comprimé effervescent"], r: 0, e: "La coordination main-respiration est difficile." },
      { t: "qcm", q: "Les gouttes auriculaires ne doivent pas être administrées si :", c: ["le patient a de la fièvre", "le tympan est perforé", "le patient est diabétique", "le patient est âgé"], r: 1, e: "Risque de passage dans l'oreille moyenne." },
      { t: "multi", q: "Bonnes pratiques avec un patch transdermique :", c: ["Retirer l'ancien patch", "Alterner les sites d'application", "Le découper pour adapter la dose", "Ne pas écrire dessus"], r: [0, 1, 3], e: "Ne jamais découper un patch." },
      { t: "qcm", q: "M. J., sous anticoagulant, a une prescription d'injection : quelle voie est contre-indiquée chez lui ?", c: ["La voie IM", "La voie IV", "La voie orale", "La voie sublinguale"], r: 0, e: "L'IM est contre-indiquée chez l'hémophile et le patient sous anticoagulants (risque d'hématome)." },
      { t: "qcm", q: "Un patient fait une crise d'asthme. Quelle voie permet un traitement d'urgence local rapide ?", c: ["Voie pulmonaire (inhalée)", "Voie IM", "Voie percutanée (patch)", "Voie rectale"], r: 0, e: "La voie pulmonaire est la voie d'urgence de la crise d'asthme." },
      { t: "qcm", q: "Un enfant fébrile vomit tout ce qu'il avale. Quelle voie le cours cite-t-il comme utile ?", c: ["Voie rectale", "Voie orale avec un grand verre d'eau", "Voie IM systématique", "Voie auriculaire"], r: 0, e: "Voie rectale : enfant, patient inconscient, nauséeux ou incapable d'avaler (pas en cas de diarrhée)." },
      { t: "qcm", q: "On te prescrit un médicament en IV mais le flacon disponible est une suspension prévue pour l'IM. Que fais-tu ?", c: ["Je l'injecte en IV lentement", "Je le dilue et je l'injecte en IV", "Je ne l'injecte pas en IV et je vérifie avec le pharmacien ou le médecin", "Je l'injecte en SC à la place"], r: 2, e: "Les suspensions et solutions huileuses ne s'injectent jamais en IV." },
      { t: "multi", q: "Ceftriaxone 1 g IV : que vérifies-tu sur le flacon avant l'administration ?", c: ["Le nom et le dosage", "La date de péremption", "L'intégrité (pas de fissure, de trouble, de particules)", "Que le flacon est bien destiné à la voie IV", "Le prix du flacon"], r: [0, 1, 2, 3], e: "Aussi : compatibilité avec le solvant et conditions de conservation." },
      { t: "qcm", q: "Laquelle de ces propositions sur la voie IV est FAUSSE ?", c: ["Son action est immédiate", "C'est la voie d'urgence", "Elle expose à l'extravasation", "Les solutions hypertoniques y sont autorisées", "Elle expose au risque infectieux"], r: 3, e: "En IV, les solutions hypo- et hypertoniques sont proscrites (respect des hématies)." },
      { t: "qcm", q: "Quelle est la différence entre un comprimé effervescent et un comprimé à libération prolongée ?", c: ["L'effervescent libère vite le principe actif après dissolution ; le LP le libère lentement", "Les deux se croquent", "Le LP se dissout dans l'eau avant la prise", "L'effervescent couvre 24 h avec une prise"], r: 0, e: "Effervescent = libération accélérée ; LP = une prise couvre un plus long intervalle." },
      { t: "qcm", q: "La voie SC est déconseillée chez un patient :", c: ["diabétique bien équilibré", "qui sait s'auto-injecter", "sous insuline", "dont la peau est brûlée ou mal irriguée"], r: 3, e: "Aussi si le volume à injecter est important." },
      { t: "qcm", q: "Quelle plage de pH est tolérée pour une préparation injectable ?", c: ["6 à 8", "7,35 à 7,40 strictement", "4 à 10", "2 à 12"], r: 2, e: "On vise la neutralité (7,35-7,40) mais la tolérance va de 4 à 10." },
      { t: "qcm", q: "Pourquoi ne pas appliquer une crème médicamenteuse sur une peau lésée ?", c: ["Parce que la crème ne tient pas", "Parce que le principe actif peut passer dans le sang et donner des effets généraux", "Parce que la peau lésée détruit le principe actif", "Ce n'est pas un problème"], r: 1, e: "En cas d'altération cutanée, une absorption générale est possible." },
      { t: "qcm", q: "L'halofantrine prise avec du jus de pamplemousse :", c: ["voit sa concentration diminuer", "n'est pas modifiée", "voit sa concentration augmenter, avec risque d'effets indésirables", "devient inactive"], r: 2, e: "Exemple du cours : choisir un véhicule le plus neutre possible." },
      { t: "qcm", q: "Qu'est-ce qui distingue une capsule molle d'une gélule ?", c: ["La capsule molle a une paroi souple en une seule partie et un contenu liquide", "La capsule molle est toujours LP", "La gélule contient toujours un liquide", "Aucune différence"], r: 0, e: "La gélule : deux parties emboîtées, paroi dure, poudre ou granules." },
      { t: "qcm", q: "Pour le mal des transports, la scopolamine en patch se colle :", c: ["sur le thorax", "sur la plante du pied", "sur une plaie", "derrière l'oreille"], r: 3, e: "Patch collé derrière l'oreille." },
      { t: "qcm", q: "Pourquoi la voie percutanée (patch) est-elle choisie pour certains principes actifs ?", c: ["Ils sont mal absorbés par d'autres voies ou ont un effet de premier passage hépatique important", "Elle agit plus vite que l'IV", "Elle évite toute surveillance", "Elle permet de grands volumes"], r: 0, e: "Elle donne une action générale sur plusieurs jours." }
    ],
    ouvertes: [
      { q: "Compare les voies IV, IM et SC (avantages, inconvénients, exemples).", attendu: "IV : injection dans une veine, action immédiate, voie d'urgence, dose précise ; risques de choc anaphylactique, d'irritation veineuse, d'extravasation et d'infection ; pas de suspension ni de solution huileuse, solutions isotoniques. IM : injection dans un muscle profond avec une aiguille longue, visée générale ; permet suspensions, solutions huileuses et formes retard (neuroleptiques) ; pas une voie d'urgence, parfois douloureuse, contre-indiquée chez l'hémophile et sous anticoagulants. SC : sous la peau avec une aiguille fine et courte, auto-administration possible (insulines, héparines) ; déconseillée si peau abîmée, mauvaise irrigation ou grand volume ; risque d'abcès.", cles: ["urgence", "immédiate", "extravasation", "solution huileuse", "retard", "anticoagulants", "hémophile", "auto-administration", "insuline"] },
      { q: "Un patient a des troubles de la déglutition. Peut-on écraser ses comprimés ? Explique ta démarche.", attendu: "Pas toujours : les formes à libération prolongée et gastro-résistantes ne doivent être ni écrasées ni ouvertes. Il faut vérifier dans le RCP et auprès du pharmacien ou du médecin, chercher une alternative galénique (forme liquide, orodispersible, sublinguale) ou thérapeutique. Si l'écrasement est autorisé : hygiène des mains, gants et masque, mortier propre lavé ensuite, un médicament à la fois sans les mélanger, pas de récipient intermédiaire, véhicule neutre, administration immédiate.", cles: ["libération prolongée", "gastro-résistant", "RCP", "pharmacien", "alternative", "gants", "masque", "ne pas mélanger", "immédiatement"] }
    ]
  });

  /* ───────────── 03 — Risques et dangers de la médication ───────────── */
  IFSI.ifsi({ id: "e-b1h-iatrogenie", chapitre: CH, nom: "Iatrogénie, pharmacovigilance, erreurs médicamenteuses", icone: "🚨", couleur: "#1a6b62", lieu: "Pharmacie",
    sources: ["UE B.1.h — Risques et dangers de la médication, parties 1 à 3 (H. Geniaux)"],
    fiche: [
      "Iatrogénie : conséquences néfastes, potentielles ou avérées, d'une intervention médicale, d'un recours aux soins ou d'un produit de santé.",
      "Iatrogène ne veut pas dire médicamenteux : il existe une iatrogénie non médicamenteuse.",
      "Effet indésirable : réaction nocive et non voulue à un médicament.",
      "Mésusage : utilisation intentionnelle et inappropriée, non conforme à l'AMM ou aux recommandations (Diane 35 comme contraceptif).",
      "Erreur médicamenteuse : écart non intentionnel et évitable lors de la prescription, la dispensation ou l'administration. Elle peut être avérée (avec ou sans effet indésirable) ou potentielle.",
      "Surdosage : dose supérieure à la dose maximale du RCP. Abus : usage excessif intentionnel avec effets nocifs. Exposition professionnelle : ex. soignants et cytostatiques.",
      "Tout médicament a un effet thérapeutique et des effets indésirables : sa prise est toujours une prise de risque (balance bénéfice/risque).",
      "Effet indésirable grave : décès, mise en jeu du pronostic vital, invalidité, hospitalisation (ou prolongation), malformation, ou médicalement significatif.",
      "Effet inattendu : nature, sévérité ou évolution non décrite dans le RCP.",
      "Pharmacovigilance : surveillance, évaluation, prévention et gestion du risque d'effet indésirable des médicaments ; née après le drame du thalidomide (1961).",
      "Les essais cliniques sont trop brefs, trop étroits, trop peu nombreux, trop simples : il faut surveiller le médicament en vie réelle.",
      "Déclaration au centre régional de pharmacovigilance (31 CRPV) ; l'IDE peut déclarer, les patients aussi (depuis 2011).",
      "Le médicament est à l'origine de 20 % des événements indésirables associés aux soins ; une erreur médicamenteuse se déclare, elle ne se cache pas."
    ],
    fiche_complete: {
      essentiel: [
        "<b>Effet indésirable</b> (utilisation normale) ≠ <b>mésusage</b> (intentionnel) ≠ <b>erreur médicamenteuse</b> (non intentionnelle, évitable).",
        "Un EI est <b>grave</b> s'il entraîne décès, menace vitale, séquelles, hospitalisation, malformation ou s'il est médicalement significatif.",
        "<b>Pharmacovigilance</b> : surveillance du médicament après l'AMM, en vie réelle ; déclaration au <b>CRPV</b>.",
        "Une erreur se <b>déclare</b> (gestion des risques) pour comprendre, apprendre et partager."
      ],
      sections: [
        { h: "Iatrogénie et événement indésirable", def: [
          ["Iatrogénie", "Ensemble des conséquences néfastes pour la santé, potentielles ou avérées, d'une intervention médicale, d'un recours aux soins ou d'un produit de santé (médicament, dispositif médical). « Iatros » = médecin, par extension les autres soignants."],
          ["Événement indésirable", "Événement négatif pour le patient lié aux soins de prévention, de diagnostic ou de traitement."],
          ["Événement indésirable médicamenteux", "Conséquence négative de l'utilisation d'un médicament, évitable ou non."]
        ] },
        { h: "Les types d'événements indésirables médicamenteux", tab: { h: ["Terme", "Définition", "Exemple"], r: [
          ["Effet indésirable", "Réaction nocive et non voulue, en conditions normales d'utilisation", "Éruption, hémorragie, hépatite"],
          ["Mésusage", "Utilisation intentionnelle et inappropriée, non conforme à l'AMM ou aux recommandations", "Diane 35 comme contraceptif ; Mediator comme coupe-faim ; paracétamol 3 g/j chez un sujet âgé fragile"],
          ["Surdosage", "Quantité par prise ou par jour supérieure à la dose maximale du RCP", ""],
          ["Abus", "Usage excessif intentionnel, persistant ou ponctuel, avec effets nocifs", "Laxatifs, antalgiques"],
          ["Exposition professionnelle", "Exposition au médicament dans le cadre du travail", "Soignants et cytostatiques"],
          ["Erreur médicamenteuse", "Erreur non intentionnelle lors de la prescription, la dispensation ou l'administration ; avérée (avec ou sans EI) ou potentielle", "Erreur de patient, de dose, de voie"]
        ] } },
        { h: "Effets indésirables", l: [
          "Tout médicament a un effet principal recherché (thérapeutique) et des effets secondaires en général indésirables.",
          "Les médicaments ont des actions multiples et diffusent hors de leur cible ; pas d'efficacité sans un certain degré de nocivité.",
          "Exemple de l'ibuprofène : antalgique, antipyrétique, anti-inflammatoire, mais effets digestifs, nerveux, hématologiques, rénaux, allergiques.",
          "Tous les organes peuvent être touchés : peau, foie, rein, poumon, cœur, SNC, système immunitaire, muscles et os.",
          "Un EI mime souvent une maladie banale : toujours penser au médicament, le rechercher, l'analyser, le traiter (arrêt, changement de dose ou de médicament), le signaler."
        ] },
        { h: "Gravité et caractère attendu", def: [
          ["EI grave", "Décès ; mise en jeu du pronostic vital ; invalidité ou incapacité importante et durable ; hospitalisation provoquée ou prolongée ; malformation congénitale ; médicalement significatif."],
          ["EI attendu", "Décrit dans le RCP."],
          ["EI inattendu", "Nature, sévérité ou évolution qui ne correspondent pas au RCP."]
        ] },
        { h: "Histoire de la pharmacovigilance", l: [
          "19e siècle : premiers décès décrits sous chloroforme.",
          "1937 : décès après sulfanilamide aux États-Unis, données de sécurité rendues obligatoires par la FDA.",
          "Années 1960 : thalidomide (sédatif et anti-nauséeux pris au 1er trimestre) responsable de phocomélies ; retiré du marché mondial en 1961 ; 4 000 à 6 000 cas, 40 % de létalité.",
          "1963 : programme OMS et centres nationaux dans 10 pays. 1973 : premiers centres en France."
        ] },
        { h: "Pourquoi surveiller après l'AMM ?", tab: { h: ["Essais cliniques avant l'AMM", "Vie réelle après l'AMM"], r: [
          ["Peu de patients", "Très grand nombre de patients"],
          ["Sujets âgés, enfants, femmes enceintes exclus", "Patients polypathologiques, utilisation large"],
          ["Conditions optimales", "Conditions variables selon prescripteurs et patients"],
          ["Durée brève", "Durée longue dans les maladies chroniques"]
        ] }, note: "Les essais sont « trop brefs, trop étroits, trop petits, trop simples » : interactions et polypathologies apparaissent en vie réelle." },
        { h: "But et organisation de la pharmacovigilance", l: [
          "Améliorer le rapport bénéfice/risque, pour chaque patient et pour la population.",
          "Mesures possibles : modifier le RCP et la notice, informer (lettres, communiqués), restreindre l'utilisation, suspendre ou retirer l'AMM (Mediator).",
          "Réseau : professionnels et patients → CRPV (31 centres) → ANSM → agence européenne (base Eudravigilance) et OMS (Vigibase).",
          "Déclaration obligatoire pour médecins, chirurgiens-dentistes, sages-femmes, pharmaciens et industriels ; possible pour tout autre soignant (IDE, kinés).",
          "Les patients et associations peuvent déclarer depuis juin 2011.",
          "Que déclarer : tous les EI, surtout graves, et tout effet jugé pertinent dès qu'un lien est suspecté, même incertain.",
          "Comment : au CRPV de sa région, par le moyen le plus simple (courrier, téléphone, mail, portail du ministère, logiciel de l'établissement)."
        ] },
        { h: "Iatrogénie évitable", l: [
          "Le risque dépend du médicament mais aussi de la prescription, de l'administration, de la surveillance, du terrain (rein, foie, dénutrition), de l'âge, des comorbidités, de la polymédication et de l'observance.",
          "Événement indésirable associé aux soins (EIS) : lié aux soins, avec critère de gravité, conséquences inattendues. EIS grave : déclaration obligatoire sans délai.",
          "Une erreur médicamenteuse peut arriver à tout le monde, soignant comme patient, et plusieurs erreurs peuvent s'enchaîner dans la chaîne de soins."
        ] },
        { h: "Exemples d'erreurs médicamenteuses", tab: { h: ["Type", "Exemple du cours"], r: [
          ["Dose / calcul", "125 mg de propofol au lieu de 25 mg"],
          ["Débit", "Nicardipine à 20 mL/h au lieu de 2 mL/h"],
          ["Voie", "Antibiotique injecté en IV au lieu d'IM"],
          ["Lecture de la prescription", "10 mg d'Hypnovel au lieu de 1 mg"],
          ["Patient", "Traitement donné à la voisine de chambre"],
          ["Médicament", "Kalinox branché au lieu de l'oxygène"],
          ["Manipulation", "Oubli du régulateur : 1000 mL de nutrition parentérale passés en 1 h au lieu de 63 mL/h"],
          ["Prescription", "Clamoxyl prescrit malgré une allergie aux bêtalactamines notée au dossier"]
        ] } },
        { h: "Gestion du risque : le cas du KCl", p: ["Monsieur A, 79 ans, hypokaliémique : KCl 1 g prescrit en IVSE sans dilution précisée, administré pur en IVD. Troubles du rythme ventriculaire, chocs électriques, massage, amines. Le patient récupère."], l: [
          "C'est un événement indésirable grave associé aux soins.",
          "C'est une erreur médicamenteuse avérée avec effet indésirable.",
          "Elle doit être déclarée à la gestion des risques de l'établissement, même si le patient va bien.",
          "Démarche : déclarer, analyser collectivement, mettre en place des mesures, évaluer (retour d'expérience : comprendre, apprendre, partager)."
        ] }
      ],
      chiffres: [["20 %", "des événements indésirables associés aux soins sont dus au médicament"], ["31", "centres régionaux de pharmacovigilance"], ["1961", "retrait mondial du thalidomide"], ["1973", "premiers centres de pharmacovigilance en France"], ["2011", "les patients peuvent déclarer eux-mêmes"]],
      pieges: [
        "Mésusage = intentionnel ; erreur médicamenteuse = non intentionnelle.",
        "Iatrogène ne veut pas dire médicamenteux.",
        "Un EI se déclare même si le lien avec le médicament n'est pas certain.",
        "On ne renonce pas à déclarer une erreur parce que le patient va bien ou par peur de la sanction.",
        "Le retrait d'AMM est la mesure la plus médiatisée, pas la plus fréquente."
      ],
      cas: [{ t: "KCl 1 g injecté pur en IVD au lieu d'une IVSE diluée", r: ["Prendre en charge l'urgence vitale.", "Qualifier : EIS grave, erreur médicamenteuse avérée avec effet indésirable.", "Déclarer à la gestion des risques, sans délai.", "Participer à l'analyse collective et aux mesures correctives."] }],
      retenir: [
        "Effet indésirable, mésusage, surdosage, abus, exposition professionnelle, erreur médicamenteuse : 6 notions à distinguer.",
        "6 critères de gravité d'un effet indésirable.",
        "Pharmacovigilance = surveiller le médicament en vie réelle ; déclarer au CRPV.",
        "L'IDE peut déclarer un effet indésirable ; une erreur se déclare toujours."
      ],
      doutes: ["Dans la mise en situation, la norme de la kaliémie est donnée à 3,5-4,5 mmol/L ; la borne haute est souvent citée plus élevée ailleurs. Aucune question n'est posée sur cette norme."]
    },
    questions: [
      { t: "qcm", q: "La iatrogénie correspond :", c: ["aux seules conséquences des erreurs des médecins", "aux conséquences néfastes, potentielles ou avérées, d'une intervention médicale, d'un recours aux soins ou d'un produit de santé", "aux maladies génétiques", "aux effets bénéfiques des médicaments"], r: 1, e: "Elle inclut les médicaments, les dispositifs médicaux et, par extension, tous les soignants." },
      { t: "vf", q: "Toute pathologie iatrogène est d'origine médicamenteuse.", r: false, e: "Il existe une iatrogénie non médicamenteuse." },
      { t: "qcm", q: "Prescrire Diane 35 comme contraceptif chez une jeune fille ayant une acné modérée est :", c: ["un mésusage", "une erreur médicamenteuse", "un effet indésirable", "une exposition professionnelle"], r: 0, e: "Utilisation intentionnelle non conforme à l'AMM." },
      { t: "qcm", q: "Une erreur médicamenteuse est :", c: ["intentionnelle", "toujours sans conséquence", "uniquement le fait du médecin", "non intentionnelle et évitable"], r: 3, e: "Elle peut venir d'un soignant, du patient ou d'un tiers." },
      { t: "qcm", q: "L'exposition d'une infirmière aux cytostatiques qu'elle prépare est :", c: ["un abus", "un mésusage", "une exposition professionnelle", "un surdosage"], r: 2, e: "Exposition dans le cadre de l'activité professionnelle." },
      { t: "qcm", q: "Un usage excessif et intentionnel de laxatifs avec effets nocifs est :", c: ["un abus", "une erreur médicamenteuse", "un effet indésirable attendu", "une exposition professionnelle"], r: 0, e: "Abus = usage excessif intentionnel avec effets nocifs ; mésusage = utilisation inappropriée non conforme à l'AMM." },
      { t: "multi", q: "Quels sont des critères de gravité d'un effet indésirable ?", c: ["Hospitalisation provoquée ou prolongée", "Malformation congénitale", "Effet décrit dans la notice", "Mise en jeu du pronostic vital"], r: [0, 1, 3], e: "Être décrit dans le RCP rend l'effet « attendu », pas grave." },
      { t: "qcm", q: "Un effet indésirable dont la nature ou la sévérité ne correspond pas au RCP est dit :", c: ["attendu", "inattendu", "grave", "évitable"], r: 1, e: "Attendu = décrit dans le RCP ; grave = critère de gravité : ce sont deux notions différentes." },
      { t: "qcm", q: "Quel médicament a été à l'origine de phocomélies et a conduit à créer la pharmacovigilance ?", c: ["Le paracétamol", "Le Mediator", "Le thalidomide", "La pénicilline"], r: 2, e: "Retiré du marché mondial en 1961." },
      { t: "multi", q: "Pourquoi les essais cliniques ne suffisent-ils pas à connaître tous les risques ?", c: ["Peu de patients", "Durée brève", "Sujets âgés, enfants et femmes enceintes exclus", "Patients polymédiqués nombreux"], r: [0, 1, 2], e: "La polymédication apparaît en vie réelle, pas dans les essais." },
      { t: "qcm", q: "À qui un infirmier déclare-t-il un effet indésirable ?", c: ["À l'Agence européenne du médicament directement", "À la caisse d'assurance maladie", "Au laboratoire uniquement", "Au centre régional de pharmacovigilance"], r: 3, e: "31 CRPV en France." },
      { t: "vf", q: "Un infirmier peut déclarer un effet indésirable même si le lien avec le médicament n'est pas certain.", r: true, e: "Il suffit qu'un lien soit suspecté." },
      { t: "vf", q: "Les patients ne peuvent pas déclarer eux-mêmes un effet indésirable.", r: false, e: "Ils le peuvent depuis juin 2011." },
      { t: "qcm", q: "Quelle mesure de pharmacovigilance est la plus médiatisée mais pas la plus fréquente ?", c: ["La modification de la notice", "Le retrait ou la suspension d'AMM", "La lettre d'information", "La mise en garde dans le RCP"], r: 1, e: "Exemple : Mediator." },
      { t: "qcm", q: "Quelle part des événements indésirables associés aux soins est due au médicament ?", c: ["20 %", "5 %", "50 %", "90 %"], r: 0, e: "Le médicament est en cause dans 20 % des EIS." },
      { t: "qcm", q: "Brancher du Kalinox à la place de l'oxygène est une erreur :", c: ["de dose", "de voie", "de patient", "de médicament"], r: 3, e: "Confusion entre deux gaz : erreur de médicament." },
      { t: "num", q: "Nicardipine passée à 20 mL/h au lieu de 2 mL/h : combien de fois le débit prescrit le patient a-t-il reçu ?", r: 10, u: "fois", e: "20 ÷ 2 = 10." },
      { t: "num", q: "125 mg de propofol ont été injectés au lieu de 25 mg. Combien de fois la dose prescrite ?", r: 5, u: "fois", e: "125 ÷ 25 = 5." },
      { t: "multi", q: "KCl 1 g injecté pur en IVD au lieu d'une IVSE, troubles du rythme puis récupération. Quelles attitudes sont justes ?", c: ["C'est un événement indésirable grave associé aux soins", "C'est une erreur médicamenteuse avérée avec effet indésirable", "Pas la peine de signaler puisque le patient va bien", "L'erreur doit être déclarée à la gestion des risques"], r: [0, 1, 3], e: "Ne jamais renoncer à déclarer, ni par peur de la sanction." },
      { t: "qcm", q: "Face à un effet indésirable possible, la bonne démarche est de :", c: ["l'ignorer s'il ressemble à une maladie banale", "penser au médicament, l'identifier, l'analyser, le traiter et le signaler", "arrêter tous les traitements sans avis", "attendre la prochaine hospitalisation"], r: 1, e: "Un effet indésirable mime souvent une maladie banale : toujours penser au médicament." },
      { t: "qcm", q: "1000 mL de nutrition parentérale sont passés en 1 h au lieu de 63 mL/h, faute de régulateur de débit. Quel type d'erreur ?", c: ["Erreur de patient", "Erreur de prescription", "Défaut de manipulation", "Erreur d'équivalence"], r: 2, e: "Oubli du régulateur de débit = défaut de manipulation." },
      { t: "num", q: "10 mg d'Hypnovel ont été administrés au lieu de 1 mg (erreur de lecture). Combien de fois la dose prescrite ?", r: 10, u: "fois", e: "10 ÷ 1 = 10." },
      { t: "qcm", q: "Mme A. reçoit par erreur le traitement de sa voisine de chambre ; elle ne présente aucun symptôme. Comment qualifier l'événement ?", c: ["Ce n'est pas une erreur puisqu'il n'y a pas d'effet", "Un mésusage", "Un effet indésirable attendu", "Une erreur médicamenteuse avérée sans effet indésirable, à déclarer"], r: 3, e: "L'erreur a atteint le patient (avérée) ; l'absence d'effet ne dispense pas de la déclarer." },
      { t: "qcm", q: "Un effet indésirable décrit dans le RCP provoque une hospitalisation. Il est :", c: ["grave et attendu", "non grave et inattendu", "grave et inattendu", "non grave et attendu"], r: 0, e: "Grave (hospitalisation) et attendu (décrit dans le RCP) : les deux notions sont indépendantes." },
      { t: "qcm", q: "Laquelle de ces propositions sur la déclaration en pharmacovigilance est FAUSSE ?", c: ["Les médecins ont l'obligation de déclarer", "Les infirmiers peuvent déclarer", "Les patients peuvent déclarer depuis 2011", "Seuls les effets graves et certains doivent être déclarés", "On déclare au CRPV de sa région"], r: 3, e: "Tous les EI se déclarent, surtout graves, dès qu'un lien est suspecté, même incertain." },
      { t: "qcm", q: "Combien y a-t-il de centres régionaux de pharmacovigilance en France ?", c: ["13", "22", "31", "101"], r: 2, e: "Les 31 CRPV transmettent à l'ANSM." },
      { t: "qcm", q: "Pourquoi le risque du thalidomide n'avait-il pas été détecté avant sa commercialisation ?", c: ["Il n'avait jamais été testé", "Les études de tératogénèse avaient été faites sur une seule espèce animale insensible (rongeur)", "Il était vendu sans AMM", "Les effets étaient connus mais cachés"], r: 1, e: "Le rongeur était insensible à l'effet tératogène ; d'où la phocomélie découverte après commercialisation." },
      { t: "qcm", q: "En quelle année sont apparus les premiers centres de pharmacovigilance en France ?", c: ["1961", "1963", "1973", "1999"], r: 2, e: "1961 : retrait du thalidomide ; 1963 : programme OMS." },
      { t: "qcm", q: "Donner 3 g/j de paracétamol à un sujet âgé fragilisé, au-delà des recommandations, est :", c: ["un mésusage, avec un risque hépatique", "un effet indésirable", "un abus", "une exposition professionnelle"], r: 0, e: "Non-respect de la dose maximale recommandée, de façon intentionnelle." },
      { t: "multi", q: "De quoi dépend le risque médicamenteux évitable ?", c: ["De la prescription", "De l'administration et de la surveillance", "Du terrain (fonction rénale, hépatique, dénutrition)", "De la polymédication et des interactions", "Du prix du médicament"], r: [0, 1, 2, 3], e: "Aussi : âge, populations particulières, comorbidités, observance." },
      { t: "qcm", q: "Du Clamoxyl est prescrit alors qu'une allergie aux bêtalactamines est notée au dossier. Quel type d'erreur ?", c: ["Erreur d'administration", "Erreur de dispensation uniquement", "Mésusage", "Erreur de prescription"], r: 3, e: "L'IDE qui connaît l'allergie doit alerter avant d'administrer." },
      { t: "multi", q: "Quels sont les 3 critères d'un événement indésirable associé aux soins (EIS) grave ?", c: ["Une relation avec les soins", "Un critère de gravité (décès, menace vitale, déficit permanent, anomalie fœtale)", "Des conséquences inattendues", "Une intention de nuire", "Une survenue uniquement à domicile"], r: [0, 1, 2], e: "Une erreur est par définition non intentionnelle." },
      { t: "qcm", q: "Un EIS grave doit être déclaré :", c: ["sans délai, obligatoirement", "seulement si le patient porte plainte", "à l'appréciation du déclarant", "dans l'année"], r: 0, e: "Les EIS non graves sont déclarés à l'appréciation du déclarant." },
      { t: "multi", q: "Quels effets indésirables le cours cite-t-il pour l'ibuprofène ?", c: ["Gastro-intestinaux", "Rénaux", "Hématologiques", "Réactions d'hypersensibilité", "Effet antipyrétique"], r: [0, 1, 2, 3], e: "L'effet antipyrétique est un effet thérapeutique, pas indésirable." }
    ],
    ouvertes: [
      { q: "Définis effet indésirable, mésusage et erreur médicamenteuse, avec un exemple pour chacun.", attendu: "Effet indésirable : réaction nocive et non voulue à un médicament utilisé normalement (éruption, hémorragie, hépatite). Mésusage : utilisation intentionnelle et inappropriée, non conforme à l'AMM ou aux recommandations (Diane 35 comme contraceptif, Mediator comme coupe-faim, paracétamol 3 g/j chez un sujet âgé fragile). Erreur médicamenteuse : écart non intentionnel et évitable lors de la prescription, la dispensation ou l'administration, avérée avec ou sans effet indésirable ou potentielle (erreur de patient, de dose, de voie, KCl injecté pur en IVD).", cles: ["nocive", "non voulue", "intentionnel", "AMM", "non intentionnelle", "évitable", "prescription", "administration"] },
      { q: "Qu'est-ce que la pharmacovigilance et quel est le rôle de l'infirmier ?", attendu: "La pharmacovigilance est la surveillance, l'évaluation, la prévention et la gestion du risque d'effet indésirable des médicaments, notamment après l'AMM, en vie réelle, car les essais cliniques sont trop brefs, trop étroits et sur trop peu de patients. Son but est d'améliorer le rapport bénéfice/risque (modification du RCP, information, restriction, retrait d'AMM). L'infirmier repère les effets indésirables (toujours penser au médicament), les signale au centre régional de pharmacovigilance dès qu'un lien est suspecté, surtout s'ils sont graves, par le moyen le plus simple, et déclare les erreurs à la gestion des risques.", cles: ["surveillance", "effet indésirable", "après l'AMM", "bénéfice/risque", "CRPV", "déclarer", "suspecté", "grave"] },
      { q: "Monsieur A reçoit 1 g de KCl pur en IVD au lieu d'une IVSE et fait un trouble du rythme. Quelle attitude adopter ?", attendu: "Prendre en charge l'urgence vitale. Qualifier l'événement : événement indésirable grave associé aux soins, erreur médicamenteuse avérée avec effet indésirable. Le déclarer sans délai à la gestion des risques de l'établissement, même si le patient récupère, sans crainte de sanction. Participer à l'analyse collective (causes : prescription sans dilution, administration en IVD), aux mesures correctives et à leur évaluation : comprendre, apprendre, partager.", cles: ["urgence", "EIS grave", "erreur médicamenteuse avérée", "déclarer", "gestion des risques", "analyse", "retour d'expérience"] }
    ]
  });

  /* ───────────── 04 — Réglementation concernant les médicaments ───────────── */
  IFSI.ifsi({ id: "e-b1h-reglementation", chapitre: CH, nom: "Réglementation : listes, ordonnances, stockage", icone: "🔐", couleur: "#2a9d8f", lieu: "Pharmacie",
    sources: ["UE B.1.h — Réglementation des médicaments listés et stupéfiants (C. Lafay-Chebassier)"],
    fiche: [
      "Listes I et II : médicaments dangereux qui demandent une surveillance médicale ; la liste I présente plus de risques que la liste II.",
      "Exemples : amoxicilline en liste I ; diclofénac oral ou injectable en liste II (gel à 1 % exonéré).",
      "Stupéfiants : potentiel d'abus et de dépendance (morphine). Certains médicaments listés sont assimilés stupéfiants (buprénorphine, zolpidem).",
      "Hors liste : délivrables sans ordonnance, automédication (paracétamol) ; certains médicaments listés sont exonérés à faible dose ou courte durée (oméprazole < 2 semaines).",
      "Étiquetage : cadre rouge pour la liste I, cadre vert pour la liste II, pas de cadre hors liste.",
      "Médicaments à prescription restreinte : RH (réservé hôpital), PH (prescription hospitalière), PIH (initiale hospitalière), PRS (spécialistes), SP (surveillance particulière).",
      "Ordonnance simple pour les listes I et II ; sécurisée pour les stupéfiants ; bizone pour les ALD ; spécifique pour les médicaments d'exception.",
      "Une ordonnance comporte : prescripteur (nom, qualité, RPPS, adresse, signature), date, patient (nom, prénom, sexe, âge, poids obligatoire avant 15 ans), médicaments, durée, renouvellements.",
      "Pour chaque médicament : DCI, dosage, forme, posologie, durée ou nombre d'unités.",
      "Mentions : « je dis bien » si dépassement de posologie, « non substituable » si refus du générique, « prescription hors AMM » (non remboursé, patient informé).",
      "Stupéfiants : ordonnance sécurisée, en toutes lettres, durée limitée (souvent 28 jours), délivrance fractionnée possible.",
      "Stockage : listes I et II dans un local ou une armoire fermés à clé ; stupéfiants dans un coffre spécifique, verrouillé et inamovible.",
      "Liste I : hypnotiques 4 semaines maximum, anxiolytiques 12 semaines maximum."
    ],
    fiche_complete: {
      essentiel: [
        "4 catégories : <b>liste I</b> (cadre rouge), <b>liste II</b> (cadre vert), <b>stupéfiants</b>, <b>hors liste</b>.",
        "Stupéfiants : <b>ordonnance sécurisée</b>, en <b>toutes lettres</b>, <b>coffre verrouillé et inamovible</b>.",
        "Mentions : <b>« je dis bien »</b>, <b>« non substituable »</b>, <b>« prescription hors AMM »</b>.",
        "Le pharmacien peut substituer un générique et refuser de délivrer s'il juge le patient en danger."
      ],
      sections: [
        { h: "Les listes", tab: { h: ["Catégorie", "Définition", "Exemple"], r: [
          ["Liste I", "Risques plus élevés pour la santé, surveillance médicale", "Amoxicilline"],
          ["Liste II", "Risques moins élevés que la liste I", "Diclofénac oral, injectable, rectal"],
          ["Stupéfiants", "Potentiel d'abus et de dépendance, risque pour la santé publique", "Morphine ; assimilés : buprénorphine (liste I), zolpidem"],
          ["Hors liste", "N'entre dans aucune liste ; automédication possible", "Paracétamol"],
          ["Exonérés", "Substance listée mais risque négligeable à faible dose ou durée très courte", "Diclofénac gel 1 % ; oméprazole faible dose < 2 semaines"]
        ] }, def: [["Abus", "Utilisation excessive et volontaire, permanente ou intermittente, avec des conséquences néfastes pour la santé physique ou psychique."]] },
        { h: "Étiquetage", l: [
          "Liste I : cadre rouge sur la boîte.",
          "Liste II : cadre vert.",
          "Hors liste : pas de cadre."
        ] },
        { h: "Qui prescrit ?", l: [
          "En ville : médecins inscrits à l'Ordre (droit large, mais limité pour les médicaments à prescription restreinte), chirurgiens-dentistes et sages-femmes (dans leur spécialité), vétérinaires, kinés et pédicures-podologues (listes limitées).",
          "Infirmiers : renouvellement des contraceptifs oraux prescrits depuis moins d'un an. IPA : renouvellement ou adaptation des traitements des pathologies qu'ils suivent.",
          "À l'hôpital : liste des prescripteurs habilités établie par le directeur.",
          "Le médecin doit prescrire le moins de médicaments possible tout en assurant des soins efficaces et sûrs."
        ] },
        { h: "Médicaments à prescription restreinte", tab: { h: ["Sigle", "Sens"], r: [
          ["RH", "Réservé à l'usage hospitalier"],
          ["PH", "Prescription hospitalière"],
          ["PIH", "Prescription initiale hospitalière"],
          ["PRS", "Prescription réservée à certains spécialistes"],
          ["SP", "Surveillance particulière pendant le traitement"]
        ] } },
        { h: "Types d'ordonnances", tab: { h: ["Ordonnance", "Utilisation"], r: [
          ["Simple", "Médicaments des listes I et II"],
          ["Sécurisée", "Stupéfiants, pour éviter la falsification"],
          ["Bizone", "Patients en ALD : zone haute = soins liés à l'ALD (remboursés à 100 %), zone basse = autres soins"],
          ["Médicaments d'exception", "Médicaments coûteux aux indications précises"]
        ] } },
        { h: "Contenu obligatoire d'une ordonnance", l: [
          "1. Prescripteur : nom, qualité, numéro RPPS, adresse, signature.",
          "2. Date de rédaction.",
          "3. Patient : nom, prénom, sexe, âge ; taille et poids si nécessaire ; poids obligatoire pour l'enfant de moins de 15 ans.",
          "4. Pour chaque médicament : DCI (éventuellement marque), dosage, forme galénique, posologie et mode d'emploi, durée ou nombre d'unités.",
          "5. Nombre de renouvellements."
        ] },
        { h: "Règles particulières", def: [
          ["Dépassement de posologie", "Mention « je dis bien » suivie de la posologie en toutes lettres ; engage la responsabilité du médecin."],
          ["Refus de substitution", "Mention « non substituable » à côté du nom de la spécialité, justifiée."],
          ["Hors AMM", "Mention « prescription hors AMM », patient informé, pas de remboursement, responsabilité du médecin."],
          ["Hors liste", "Délivrance sans ordonnance possible ; la prescription permet le remboursement."],
          ["Stupéfiants", "Ordonnance sécurisée ; nombre d'unités par prise, nombre de prises et dosage en toutes lettres ; durée limitée (souvent 28 jours) ; délivrance fractionnée possible ; parfois nom du pharmacien indiqué (traitements de substitution aux opiacés)."]
        ] },
        { h: "Prescription et délivrance : listes I, II, stupéfiants", tab: { h: ["Règle", "Liste I", "Liste II", "Stupéfiants"], r: [
          ["1re délivrance", "Ordonnance de moins de 3 mois", "Ordonnance de moins de 3 mois", "Ordonnance sécurisée"],
          ["Type d'ordonnance", "Sécurisée ou non", "Sécurisée ou non", "Obligatoirement sécurisée"],
          ["Durée de prescription", "12 mois max ; hypnotiques 4 semaines ; anxiolytiques 12 semaines", "12 mois max sauf interdiction du médecin", "7 à 28 jours selon le produit et la forme"],
          ["Quantité délivrée", "Par fraction d'un mois max (3 mois pour contraceptifs oraux et certains traitements)", "Par fraction d'un mois max", "7 à 28 jours max"],
          ["Renouvellement", "Seulement si le prescripteur l'indique", "Possible sauf interdiction", "Interdit"]
        ] } },
        { h: "Délivrance et stockage", l: [
          "Délivrance par le pharmacien, en officine (ville) ou en pharmacie à usage intérieur (PUI, hôpital).",
          "Le pharmacien peut refuser de délivrer s'il juge la sécurité du patient menacée (il en informe le prescripteur).",
          "Il peut substituer un générique sans prévenir le prescripteur, sauf mention contraire sur l'ordonnance.",
          "Listes I et II : pas en accès direct au public ; à l'hôpital, locaux ou armoires fermés à clé (dispositions particulières pour l'urgence).",
          "Stupéfiants : coffre spécifique, verrouillé et inamovible (contre le vol et le détournement).",
          "À domicile : ranger hors de portée des enfants, respecter la chaîne du froid ; pilulier possible (sans ouvrir les blisters) pour l'observance."
        ] }
      ],
      chiffres: [["4 semaines", "durée maximale de prescription des hypnotiques"], ["12 semaines", "durée maximale de prescription des anxiolytiques"], ["12 mois", "durée maximale de prescription des listes I et II"], ["3 mois", "ancienneté maximale de l'ordonnance pour la 1re délivrance (listes I et II)"], ["< 15 ans", "poids obligatoire sur l'ordonnance"], ["28 jours", "durée de prescription fréquente des stupéfiants"]],
      pieges: [
        "Liste I = cadre rouge (pas vert).",
        "Liste I : renouvellement seulement si écrit ; liste II : renouvellement possible sauf interdiction.",
        "Stupéfiants : renouvellement interdit.",
        "La mention hors AMM est « prescription hors AMM », pas « hors AMM acceptée ».",
        "Hors liste ne veut pas dire sans risque : c'est l'automédication."
      ],
      retenir: [
        "Liste I rouge, liste II verte, stupéfiants en ordonnance sécurisée.",
        "Coffre verrouillé et inamovible pour les stupéfiants.",
        "Hypnotiques 4 semaines, anxiolytiques 12 semaines.",
        "« Je dis bien », « non substituable », « prescription hors AMM ».",
        "Poids obligatoire sur l'ordonnance avant 15 ans."
      ],
      doutes: ["Les infirmiers figurent parmi les prescripteurs de médicaments en ville (contraceptifs oraux) et les kinésithérapeutes aussi « dans leur spécialité » : le cours Prescriptions limite surtout les kinés aux dispositifs médicaux et aux substituts nicotiniques. Aucune question n'est posée sur les droits de prescription des kinésithérapeutes."]
    },
    questions: [
      { t: "qcm", q: "Quel élément identifie un médicament de la liste I sur sa boîte ?", c: ["Un cadre vert", "Un cadre rouge", "Un triangle noir", "Une pastille holographique"], r: 1, e: "Liste II : cadre vert." },
      { t: "qcm", q: "Un médicament hors liste se reconnaît :", c: ["à son cadre rouge", "à son cadre vert", "à l'absence de cadre", "à son cadre bleu"], r: 2, e: "Liste I : cadre rouge ; liste II : cadre vert ; hors liste : pas de cadre." },
      { t: "qcm", q: "Quelle liste présente le plus de risques pour la santé ?", c: ["Liste I", "Liste II", "Hors liste", "Exonérés"], r: 0, e: "La liste II présente des risques moins élevés." },
      { t: "qcm", q: "L'amoxicilline est inscrite :", c: ["sur la liste I", "sur la liste II", "aux stupéfiants", "hors liste"], r: 0, e: "Le diclofénac oral est un exemple de liste II." },
      { t: "qcm", q: "Le paracétamol est un exemple de médicament :", c: ["de la liste I", "stupéfiant", "hors liste", "réservé à l'hôpital"], r: 2, e: "Accessible en automédication." },
      { t: "multi", q: "Quels médicaments le cours cite-t-il comme stupéfiants ou assimilés ?", c: ["Morphine", "Buprénorphine", "Zolpidem", "Amoxicilline"], r: [0, 1, 2], e: "Buprénorphine (liste I, assimilée stupéfiant) et zolpidem suivent des règles proches des stupéfiants." },
      { t: "qcm", q: "Comment doivent être stockés les stupéfiants dans un établissement de santé ?", c: ["Dans un placard non verrouillé", "Dans le réfrigérateur commun", "Dans un coffre spécifique, verrouillé et inamovible", "Dans le tiroir du cadre de santé"], r: 2, e: "Contre le vol et le détournement." },
      { t: "qcm", q: "Quelle mention le médecin porte-t-il pour une prescription en dehors des indications de l'AMM ?", c: ["Hors AMM acceptée", "Usage compassionnel validé", "Prescription hors AMM", "Traitement dérogatoire"], r: 2, e: "Patient informé, pas de remboursement." },
      { t: "qcm", q: "Pour dépasser la posologie usuelle, le médecin écrit :", c: ["« non substituable »", "« urgent »", "« hors AMM »", "« je dis bien » suivi de la posologie en toutes lettres"], r: 3, e: "Cette mention engage la responsabilité du médecin." },
      { t: "qcm", q: "Pour refuser la substitution par un générique, le médecin écrit :", c: ["« je dis bien »", "« non substituable » à côté de la spécialité", "« NR »", "rien, c'est impossible"], r: 1, e: "Le refus doit être justifié." },
      { t: "qcm", q: "Durée maximale de prescription des anxiolytiques (liste I) par voie orale :", c: ["2 semaines", "4 semaines", "12 semaines", "12 mois"], r: 2, e: "Hypnotiques : 4 semaines." },
      { t: "qcm", q: "Durée maximale de prescription des hypnotiques :", c: ["4 semaines", "12 semaines", "6 mois", "12 mois"], r: 0, e: "Les anxiolytiques sont limités à 12 semaines." },
      { t: "qcm", q: "Les stupéfiants se prescrivent sur :", c: ["une ordonnance sécurisée", "une ordonnance simple", "une ordonnance bizone", "une ordonnance orale"], r: 0, e: "Pour éviter la falsification." },
      { t: "qcm", q: "Une ordonnance bizone est utilisée pour :", c: ["les stupéfiants", "les médicaments d'exception", "les enfants", "les patients en affection de longue durée (ALD)"], r: 3, e: "Zone haute : soins liés à l'ALD, remboursés à 100 %." },
      { t: "qcm", q: "Le poids du patient est obligatoire sur l'ordonnance :", c: ["chez l'enfant de moins de 15 ans", "jamais", "seulement après 75 ans", "seulement pour les antibiotiques"], r: 0, e: "Âge, sexe, poids et taille si nécessaire ; le poids est obligatoire avant 15 ans." },
      { t: "multi", q: "Que doit comporter l'ordonnance pour chaque médicament ?", c: ["DCI", "Dosage", "Forme galénique", "Prix du médicament"], r: [0, 1, 2], e: "Aussi : posologie, durée ou nombre d'unités." },
      { t: "qcm", q: "Que signifie le sigle PIH ?", c: ["Prescription initiale hospitalière", "Produit interdit à l'hôpital", "Prescription infirmière habituelle", "Protocole d'intervention hospitalier"], r: 0, e: "PH = prescription hospitalière ; RH = réservé à l'usage hospitalier." },
      { t: "qcm", q: "Le renouvellement d'une ordonnance de stupéfiants est :", c: ["possible sauf interdiction", "possible si le médecin l'écrit", "interdit", "automatique"], r: 2, e: "Liste I : seulement si mentionné ; liste II : possible sauf interdiction ; stupéfiants : jamais." },
      { t: "vf", q: "Pour la liste II, le renouvellement est possible sauf interdiction du prescripteur.", r: true, e: "Pour la liste I, il faut au contraire que le prescripteur l'écrive." },
      { t: "vf", q: "Le pharmacien peut refuser de délivrer un médicament s'il juge que la sécurité du patient est en jeu.", r: true, e: "Il en informe le prescripteur." },
      { t: "qcm", q: "Que peuvent prescrire les infirmiers (hors IPA) selon ce cours ?", c: ["Tous les antibiotiques", "Le renouvellement des contraceptifs oraux prescrits depuis moins d'un an", "Les stupéfiants", "Les médicaments d'exception"], r: 1, e: "Les IPA peuvent en plus renouveler ou adapter certains traitements." },
      { t: "qcm", q: "Un patient doit prendre du zolpidem (hypnotique). Quelle est la durée maximale de prescription ?", c: ["4 semaines", "12 semaines", "28 jours renouvelables sans limite", "12 mois"], r: 0, e: "Hypnotiques : 4 semaines ; anxiolytiques : 12 semaines." },
      { t: "qcm", q: "Un patient présente pour une première délivrance une ordonnance de liste I datant de 4 mois. Peut-il être servi ?", c: ["Oui, une ordonnance est valable 12 mois", "Oui, si le médicament est un générique", "Non, la première délivrance exige une ordonnance de moins de 3 mois", "Oui, mais seulement pour 1 semaine"], r: 2, e: "Les 12 mois concernent la durée de prescription, pas le délai de première présentation." },
      { t: "qcm", q: "Le diclofénac en gel à 1 % est :", c: ["en liste I", "en liste II", "exonéré", "stupéfiant"], r: 2, e: "Les formes orales, injectables et rectales sont en liste II." },
      { t: "qcm", q: "L'oméprazole délivré à faible dose et pour moins de 2 semaines est :", c: ["exonéré", "en liste I", "stupéfiant", "réservé à l'hôpital"], r: 0, e: "Il est normalement en liste II." },
      { t: "multi", q: "Concernant la prescription de stupéfiants, quelles propositions sont exactes ?", c: ["Ordonnance sécurisée obligatoire", "Nombre d'unités par prise et dosage écrits en toutes lettres", "Durée de prescription limitée, souvent 28 jours", "Délivrance fractionnée possible", "Renouvellement possible si le médecin le mentionne"], r: [0, 1, 2, 3], e: "Le renouvellement des stupéfiants est interdit." },
      { t: "qcm", q: "Laquelle de ces propositions sur la prescription hors AMM est FAUSSE ?", c: ["Elle engage la responsabilité du médecin", "La mention « prescription hors AMM » est obligatoire", "Le patient doit être informé", "Le médicament est remboursé par l'assurance maladie"], r: 3, e: "Pas de remboursement en hors AMM." },
      { t: "qcm", q: "Un médicament classé « RH » est :", c: ["réservé à l'usage hospitalier", "à prescription hospitalière mais délivré en ville", "à renouvellement hebdomadaire", "remboursé à 100 %"], r: 0, e: "PH = prescription hospitalière ; PIH = prescription initiale hospitalière." },
      { t: "qcm", q: "Pour un contraceptif oral (liste I), quelle quantité peut être délivrée en une fois ?", c: ["1 semaine", "1 mois", "3 mois", "12 mois"], r: 2, e: "Exception à la règle du mois pour la liste I." },
      { t: "qcm", q: "Quel conseil donnes-tu à un patient pour le stockage à domicile ?", c: ["Ranger les médicaments hors de portée des enfants et respecter la chaîne du froid si besoin", "Déconditionner tous les blisters dans le pilulier une semaine à l'avance", "Garder les médicaments au chaud près du radiateur", "Mélanger les boîtes pour gagner de la place"], r: 0, e: "Pilulier possible, mais sans ouvrir les blisters en cas de semainier." },
      { t: "qcm", q: "À l'hôpital, la délivrance des médicaments est assurée par :", c: ["l'officine de ville", "le cadre de santé", "le service des urgences", "la pharmacie à usage intérieur (PUI)"], r: 3, e: "La PUI est la pharmacie de l'hôpital ; l'officine délivre en ville." },
      { t: "qcm", q: "Que peut faire un infirmier en pratique avancée (IPA) ?", c: ["Prescrire tous les stupéfiants", "Renouveler ou adapter les traitements des pathologies dont il assure le suivi", "Prescrire uniquement des pansements", "Rien de plus qu'un IDE"], r: 1, e: "Pour les pathologies dont il assure le suivi." },
      { t: "qcm", q: "Un pharmacien remplace une spécialité par son générique. Doit-il prévenir le prescripteur ?", c: ["Non, sauf si l'ordonnance porte « non substituable » il ne peut pas substituer", "Oui, toujours par écrit", "Oui, par téléphone avant la délivrance", "Il n'a jamais le droit de substituer"], r: 0, e: "Droit de substitution sans informer le prescripteur ; la mention « non substituable » l'interdit." },
      { t: "qcm", q: "Quelle est la durée maximale de prescription d'un médicament de la liste II ?", c: ["4 semaines", "3 mois", "12 mois sauf interdiction du médecin", "28 jours"], r: 2, e: "Le renouvellement est possible sauf interdiction du prescripteur." }
    ],
    ouvertes: [
      { q: "Quelles sont les mentions obligatoires d'une ordonnance ?", attendu: "Identification du prescripteur (nom, qualité, numéro RPPS, adresse, signature), date de rédaction, identification du patient (nom, prénom, sexe, âge, taille et poids si nécessaire, poids obligatoire avant 15 ans), et pour chaque médicament la DCI (éventuellement la marque), le dosage, la forme galénique, la posologie et le mode d'emploi, la durée de traitement ou le nombre d'unités, enfin le nombre de renouvellements. L'ordonnance doit être lisible et non ambiguë.", cles: ["prescripteur", "RPPS", "signature", "date", "patient", "poids", "DCI", "dosage", "forme", "posologie", "durée", "renouvellement"] },
      { q: "Compare les règles des listes I, II et des stupéfiants (ordonnance, durée, renouvellement, stockage).", attendu: "Listes I et II : ordonnance simple (sécurisée ou non) de moins de 3 mois pour la 1re délivrance, prescription jusqu'à 12 mois, délivrance par fraction d'un mois ; liste I : renouvellement seulement si le prescripteur l'indique, hypnotiques 4 semaines et anxiolytiques 12 semaines maximum ; liste II : renouvellement possible sauf interdiction. Stockage dans des armoires fermées à clé. Stupéfiants : ordonnance sécurisée obligatoire, posologie en toutes lettres, prescription de 7 à 28 jours, délivrance fractionnée possible, renouvellement interdit, stockage dans un coffre spécifique, verrouillé et inamovible.", cles: ["cadre rouge", "ordonnance simple", "12 mois", "4 semaines", "12 semaines", "sécurisée", "toutes lettres", "28 jours", "renouvellement interdit", "coffre"] }
    ]
  });

  /* ───────────── 05 — Prescriptions ───────────── */
  IFSI.ifsi({ id: "e-b1h-prescription", chapitre: CH, nom: "La prescription médicale et l'ordonnance", icone: "📝", couleur: "#1f7a70", lieu: "Pharmacie",
    sources: ["UE B.1.h — Prescription, parties 1 et 2 (K. Martin-Latry)"],
    fiche: [
      "Prescription : acte par lequel un professionnel de santé indique au malade ce qu'il lui conseille pour sa santé ; c'est un conseil, jamais un ordre.",
      "Elle est écrite (ordonnance) : pas de prescription orale, sauf exception encadrée.",
      "L'écrit sert de mémoire au médecin, protège juridiquement, garantit que tous comprennent, permet le remboursement.",
      "Prescrivent des médicaments : médecins (et internes par délégation, sous responsabilité), chirurgiens-dentistes, sages-femmes, vétérinaires (listes limitatives).",
      "L'infirmier peut prescrire certains dispositifs médicaux (arrêté du 20 mars 2012), des substituts nicotiniques (loi de 2016) et renouveler les contraceptifs oraux de moins d'un an.",
      "Renouvellement infirmier : sur l'ordonnance originale, avec cachet, mention « renouvellement infirmier », durée et date.",
      "Le médecin respecte la qualité (nécessaire, fondé sur la science, clair) et l'économie des soins.",
      "À l'hôpital : plan de soins informatisé ; identité vérifiée (homonymes !), date et heure de prescription.",
      "Posologie : dose par prise en général ; en mg/kg en pédiatrie ; débit pour une perfusion.",
      "Protocole écrit, daté, signé par un médecin : l'IDE peut adapter des antalgiques et, en l'absence de médecin, appliquer des protocoles d'urgence.",
      "Liste I : risque élevé (toxicité, interactions, marge étroite). Liste II : risque moins élevé. Stupéfiants : risque d'abus et de pharmacodépendance.",
      "Seuls les médicaments à prescription facultative peuvent être vendus sur Internet ; certains sont en accès direct en pharmacie.",
      "Stupéfiants : ordonnance sécurisée (filigrane caducée), dosages en toutes lettres, durée de 7 à 28/30 jours, pas de chevauchement, carré du nombre de spécialités."
    ],
    fiche_complete: {
      essentiel: [
        "La prescription est <b>écrite</b>, c'est un <b>conseil</b> : mémoire, communication, aspect <b>juridique</b>, remboursement.",
        "L'IDE administre sur <b>prescription écrite, datée, signée</b> ou selon un <b>protocole écrit, daté, signé</b>.",
        "L'IDE peut prescrire des <b>dispositifs médicaux</b>, des <b>substituts nicotiniques</b> et renouveler des <b>contraceptifs oraux</b>.",
        "Liste I, liste II, stupéfiants : règles différentes de support, durée, délivrance et renouvellement."
      ],
      sections: [
        { h: "Définition et raisons de l'écrit", l: [
          "Prescription : acte par lequel un professionnel de santé conseille un traitement au malade ; un conseil, jamais un ordre.",
          "Écrite (ordonnance) ; pas de prescription orale sauf exception encadrée.",
          "Pour le médecin : mémoire et aspect juridique. Pour le pharmacien : respect de la prescription. Pour l'IDE : indications d'actes. Pour le patient : rappel et remboursement.",
          "Elle peut comporter : médicaments, soins infirmiers, kiné, examens, radiologie, hospitalisation, transports, conseils diététiques et d'hygiène de vie.",
          "Un médicament est toujours dispensé par un pharmacien ; sa prescription peut être obligatoire, facultative ou restreinte."
        ] },
        { h: "Qui prescrit ?", tab: { h: ["Professionnel", "Droit de prescription"], r: [
          ["Médecin", "Médicaments ; l'interne par délégation, sous responsabilité, à l'hôpital"],
          ["Chirurgien-dentiste, sage-femme, vétérinaire", "Médicaments d'une liste limitative"],
          ["Infirmier", "Certains dispositifs médicaux ; substituts nicotiniques ; renouvellement des contraceptifs oraux"],
          ["Masseur-kinésithérapeute", "Certains dispositifs médicaux ; substituts nicotiniques"],
          ["Pédicure-podologue", "Certains dispositifs médicaux et certains médicaments (liste limitative)"]
        ] } },
        { h: "Ce que l'infirmier peut prescrire", l: [
          "Dispositifs médicaux (arrêté du 20 mars 2012), inscrits à la LPPR, à 3 conditions : pendant une prescription médicale d'une série d'actes infirmiers, dans le cadre de sa compétence, sans indication contraire du médecin.",
          "Substituts nicotiniques (loi du 26 janvier 2016), comme les médecins, sages-femmes, médecins du travail, dentistes et kinés.",
          "Renouvellement des contraceptifs oraux (décret du 10 janvier 2012) : prescription de moins d'un an, hors liste exclue par arrêté ; sur l'ordonnance originale, avec cachet, mention « renouvellement infirmier », durée et date."
        ] },
        { h: "Règles générales de prescription", l: [
          "Liberté de prescription dans les limites de la loi (médicaments à prescription restreinte).",
          "Qualité : se limiter au nécessaire, s'appuyer sur les données de la science, rédiger clairement et vérifier la compréhension du patient.",
          "Économie : la plus stricte économie compatible avec la qualité, la sécurité et l'efficacité des soins.",
          "Hôpital : plan de soins, logiciels, patients plutôt observants. Ville : ordonnance, beaucoup de réglementation, patients moins observants."
        ] },
        { h: "Prescription à l'hôpital", l: [
          "Patient : nom (et nom de naissance), prénom, date de naissance, poids, taille ; vérifier les homonymes.",
          "Médecin identifié, date et horaire de prescription.",
          "Médicament : nom (DCI ou spécialité), forme, voie, dosage, posologie, durée, modalités de prise.",
          "Posologie : dose par prise ou unité de prise ; mg/kg en pédiatrie ; débit pour une perfusion.",
          "Modalités : à jeun ou non, horaires, répartition des prises, précautions (rubrique du RCP)."
        ] },
        { h: "Protocoles (décret du 29 juillet 2004)", l: [
          "L'IDE réalise des actes sur prescription médicale écrite, qualitative et quantitative, datée et signée (sauf urgence), ou selon un protocole écrit, qualitatif et quantitatif, daté et signé par un médecin.",
          "Il peut entreprendre et adapter un traitement antalgique selon un protocole préétabli intégré au dossier de soins.",
          "En l'absence de médecin, face à une urgence ou une détresse psychologique, il applique les protocoles de soins d'urgence écrits, datés et signés."
        ] },
        { h: "L'ordonnance de ville", l: [
          "Écrite, lisible, intelligible, précise, rédigée selon les règles, expliquée à l'oral (évite le rejet, détecte une erreur, prévient la iatrogénie).",
          "Une ordonnance illisible et des noms de médicaments qui se ressemblent sont source d'erreurs.",
          "Contenu : prescripteur (RPPS ; FINESS à l'hôpital), date, bénéficiaire (nom, prénom, sexe, âge, taille et poids si besoin), médicaments (DCI, forme, voie, dosage, posologie, durée, renouvellement).",
          "Mentions : « je dis bien » (dépassement de posologie), « non substituable » (manuscrite), « NR » (non remboursable, hors indication remboursable).",
          "Signature sans laisser d'espace, trait pour empêcher l'ajout de médicaments."
        ] },
        { h: "Les listes et la prescription facultative", def: [
          ["Liste I", "Risque élevé : toxicité directe, effets secondaires, interactions, marge thérapeutique étroite."],
          ["Liste II", "Risques directs ou indirects moins élevés."],
          ["Stupéfiants", "Substances psychoactives pouvant, en usage détourné, entraîner pharmacodépendance ou abus."],
          ["Prescription facultative", "Délivrance sans ordonnance possible ; seuls ces médicaments peuvent être vendus sur Internet ; certains en accès direct."]
        ], note: "Accès direct : liste fixée par l'ANSM ; exclus les médicaments à contre-indications majeures, à fort risque d'interactions, ou destinés aux enfants sans sécurité suffisante." },
        { h: "Règles des listes I et II et des stupéfiants", tab: { h: ["Règle", "Liste I", "Liste II", "Stupéfiants"], r: [
          ["Délivrance", "Ordonnance de moins de 3 mois", "Ordonnance de moins de 3 mois", "Ordonnance sécurisée"],
          ["Durée de prescription", "12 mois si spécifié ; hypnotiques 4 sem. ; anxiolytiques 12 sem.", "12 mois sauf interdiction", "7 à 28/30 jours selon la substance et la forme"],
          ["Quantité délivrée", "1 mois par fraction (3 mois : contraceptifs, certains chroniques)", "1 mois par fraction", "7 à 28/30 jours"],
          ["Renouvellement", "Seulement si mentionné (nombre ou durée)", "Possible sauf interdiction", "Interdit"]
        ] } },
        { h: "Ordonnance sécurisée des stupéfiants", l: [
          "Obligatoire depuis le 1er juillet 1999 ; pré-imprimée, papier filigrané au caducée, avec duplicata.",
          "Identification du patient et du prescripteur, numéro de l'établissement (FINESS).",
          "Posologie et dosages en toutes lettres ; carré indiquant le nombre de spécialités prescrites.",
          "Durées : 7, 14, 28 ou 30 jours ; pas de chevauchement.",
          "Un médicament à la fois liste I et stupéfiant suit la règle des stupéfiants."
        ] },
        { h: "Statuts particuliers et types d'ordonnances", l: [
          "Prescription restreinte : réservé à l'hôpital (Actilyse), prescription hospitalière (Revlimid), prescription initiale hospitalière (antirétroviraux), surveillance particulière (Léponex), compétence particulière.",
          "Autres statuts : médicaments d'exception, ATU (autorisation temporaire d'utilisation), RTU (recommandation temporaire d'utilisation).",
          "Ordonnances : classique, sécurisée, hospitalière, bizone (ALD), d'exception (4 volets), régimes particuliers.",
          "Remboursement : 100 % (ALD, médicaments d'exception), 65 %, 30 %, 15 % ou 0 %."
        ] }
      ],
      chiffres: [["20 mars 2012", "arrêté : prescription de dispositifs médicaux par l'IDE"], ["10 janvier 2012", "décret : renouvellement infirmier des contraceptifs oraux"], ["26 janvier 2016", "loi : substituts nicotiniques prescrits par l'IDE"], ["29 juillet 2004", "décret sur les actes infirmiers et les protocoles"], ["1er juillet 1999", "ordonnance sécurisée obligatoire pour les stupéfiants"], ["7 à 28/30 jours", "durée de prescription des stupéfiants"]],
      pieges: [
        "La prescription est un conseil, pas un ordre.",
        "L'IDE ne prescrit pas de médicaments en général : dispositifs médicaux, substituts nicotiniques, renouvellement de contraceptifs oraux.",
        "Liste I : renouvellement seulement s'il est écrit ; stupéfiants : jamais.",
        "Un médicament liste I et stupéfiant suit la règle des stupéfiants.",
        "Seuls les médicaments à prescription facultative peuvent être vendus sur Internet."
      ],
      retenir: [
        "Prescription = écrite, datée, signée ; protocole = écrit, daté, signé par un médecin.",
        "IDE : dispositifs médicaux (3 conditions), substituts nicotiniques, renouvellement des contraceptifs oraux.",
        "Pédiatrie : posologie en mg/kg ; perfusion : débit.",
        "Stupéfiants : ordonnance sécurisée, toutes lettres, 7 à 28/30 jours, sans renouvellement."
      ],
      doutes: [
        "Le délai de présentation de l'ordonnance de stupéfiants diffère : une diapositive indique 24 heures après la rédaction (et « invalide passée 28 jours »), le tableau du même cours et le cours Réglementation indiquent 3 jours. Aucune question n'est posée sur ce délai.",
        "Pour identifier le prescripteur, une diapositive sur les stupéfiants parle du numéro ADELI, alors que le reste des cours utilise le numéro RPPS. Aucune question n'est posée sur ce numéro."
      ]
    },
    questions: [
      { t: "qcm", q: "La prescription est :", c: ["un ordre donné au patient", "une simple formalité de remboursement", "toujours orale", "un conseil donné au patient"], r: 3, e: "« Un conseil, jamais un ordre »." },
      { t: "vf", q: "En dehors d'exceptions encadrées, il n'y a pas de prescription orale.", r: true, e: "Prescription écrite, qualitative, quantitative, datée et signée, sauf urgence." },
      { t: "multi", q: "Pourquoi la prescription est-elle écrite ?", c: ["Elle sert de mémoire au médecin", "Elle a une valeur juridique", "Elle permet le remboursement", "Elle dispense d'expliquer le traitement"], r: [0, 1, 2], e: "Elle doit en plus être expliquée à l'oral." },
      { t: "qcm", q: "Qui peut prescrire des médicaments par délégation, sous responsabilité, à l'hôpital ?", c: ["L'aide-soignant", "L'interne", "L'étudiant infirmier", "L'étudiant en pharmacie"], r: 1, e: "L'interne prescrit par délégation, sous la responsabilité du médecin." },
      { t: "multi", q: "L'infirmier peut prescrire des dispositifs médicaux si :", c: ["il agit pendant une prescription médicale d'une série d'actes infirmiers", "il agit dans le cadre de sa compétence", "il n'y a pas d'indication contraire du médecin", "le patient le demande, sans autre condition"], r: [0, 1, 2], e: "Arrêté du 20 mars 2012." },
      { t: "qcm", q: "Depuis la loi du 26 janvier 2016, l'infirmier peut prescrire :", c: ["des antibiotiques", "des stupéfiants", "des substituts nicotiniques", "des anxiolytiques"], r: 2, e: "Les kinés, sages-femmes, médecins du travail et dentistes le peuvent aussi." },
      { t: "qcm", q: "Pour renouveler un contraceptif oral, l'infirmier :", c: ["rédige une nouvelle ordonnance", "appelle le pharmacien seulement", "n'a aucun droit", "inscrit sur l'ordonnance originale son cachet, « renouvellement infirmier », la durée et la date"], r: 3, e: "La prescription doit dater de moins d'un an." },
      { t: "qcm", q: "En pédiatrie, la posologie s'exprime le plus souvent :", c: ["en mg/kg", "en gouttes par jour sans poids", "en mL/h", "en nombre de boîtes"], r: 0, e: "La dose dépend du poids de l'enfant." },
      { t: "qcm", q: "Pour une perfusion, la prescription doit préciser en particulier :", c: ["le volume de la tubulure", "le débit", "le nom du fabricant de tubulure", "le poids de la poche"], r: 1, e: "Débit et particularités de la perfusion." },
      { t: "qcm", q: "Selon le décret du 29 juillet 2004, l'IDE peut adapter un traitement antalgique :", c: ["dans le cadre d'un protocole écrit, daté et signé par un médecin", "sur simple demande orale du patient", "jamais", "selon son habitude"], r: 0, e: "Le protocole est intégré au dossier de soins." },
      { t: "vf", q: "En l'absence de médecin, l'IDE peut appliquer un protocole de soins d'urgence écrit, daté et signé.", r: true, e: "Après avoir reconnu une situation d'urgence ou de détresse psychologique." },
      { t: "qcm", q: "Sur une ordonnance de ville, à quoi sert le trait tiré après la dernière ligne ?", c: ["À indiquer la fin du traitement", "À indiquer le remboursement", "À séparer les ALD", "À empêcher l'ajout frauduleux de médicaments"], r: 3, e: "Signature sans laisser d'espace." },
      { t: "qcm", q: "Les médicaments de la liste I présentent :", c: ["un risque moins élevé que ceux de la liste II", "un risque élevé (toxicité, interactions, marge étroite)", "aucun risque", "un risque uniquement d'abus"], r: 1, e: "Toxicité directe, effets secondaires, interactions, marge thérapeutique étroite." },
      { t: "qcm", q: "Quels médicaments peuvent être vendus par Internet ?", c: ["Tous", "Les médicaments de la liste I", "Les médicaments à prescription médicale facultative", "Les stupéfiants"], r: 2, e: "Seuls les médicaments à prescription médicale facultative peuvent être vendus en ligne." },
      { t: "multi", q: "Quels médicaments ne peuvent pas être en accès direct en pharmacie ?", c: ["Ceux à contre-indications majeures", "Ceux à risque important d'interactions", "Certains médicaments pédiatriques à sécurité insuffisante", "Tous les médicaments à prescription facultative"], r: [0, 1, 2], e: "Liste d'accès direct fixée par l'ANSM pour garantir la sécurité des patients." },
      { t: "qcm", q: "Pour une ordonnance de liste I, le renouvellement est :", c: ["interdit", "automatique", "possible sauf interdiction", "possible seulement si le prescripteur le mentionne"], r: 3, e: "Liste II : possible sauf interdiction." },
      { t: "qcm", q: "Quelle quantité de liste I est délivrée au maximum à la fois (cas général) ?", c: ["1 semaine", "1 mois", "6 mois", "12 mois"], r: 1, e: "3 mois pour les contraceptifs oraux et certains traitements chroniques." },
      { t: "multi", q: "Caractéristiques de l'ordonnance sécurisée des stupéfiants :", c: ["Papier filigrané au caducée", "Dosages et posologie en toutes lettres", "Carré pour le nombre de spécialités prescrites", "Renouvellement possible"], r: [0, 1, 2], e: "Renouvellement interdit." },
      { t: "qcm", q: "Un médicament à la fois sur la liste I et stupéfiant suit :", c: ["la règle des stupéfiants", "la règle de la liste I", "la règle la plus souple", "aucune règle"], r: 0, e: "C'est la règle la plus stricte, celle des stupéfiants, qui prévaut." },
      { t: "qcm", q: "Le Léponex (clozapine) est cité comme médicament :", c: ["réservé à l'usage hospitalier", "hors liste", "en accès direct", "nécessitant une surveillance particulière"], r: 3, e: "Clozapine : surveillance particulière pendant le traitement." },
      { t: "qcm", q: "Les médicaments d'exception sont prescrits sur :", c: ["une ordonnance simple", "une ordonnance d'exception (4 volets)", "une ordonnance bizone uniquement", "aucune ordonnance"], r: 1, e: "Médicaments coûteux aux indications précises (ex. Protopic)." },
      { t: "qcm", q: "Sur une ordonnance bizone, la zone haute est réservée :", c: ["aux soins sans rapport avec l'ALD", "aux stupéfiants", "aux soins en rapport avec l'ALD, remboursés à 100 %", "aux conseils d'hygiène"], r: 2, e: "La zone basse concerne les soins sans rapport avec l'ALD." },
      { t: "qcm", q: "Hors urgence, un médecin te dicte une prescription au téléphone. Que fais-tu ?", c: ["Je l'administre puisque le médecin l'a dit", "Je l'écris moi-même et je signe", "Je demande au patient s'il est d'accord", "Je demande une prescription écrite, datée et signée"], r: 3, e: "Pas de prescription orale sauf exception encadrée (urgence, protocole)." },
      { t: "multi", q: "Quelles durées de prescription de stupéfiants le cours cite-t-il ?", c: ["7 jours", "14 jours", "21 jours", "28 jours", "30 jours"], r: [0, 1, 3, 4], e: "7, 14, 28 ou 30 jours, sans chevauchement." },
      { t: "qcm", q: "Depuis quand l'ordonnance sécurisée est-elle obligatoire pour les stupéfiants ?", c: ["1er juillet 1999", "29 juillet 2004", "10 janvier 2012", "26 janvier 2016"], r: 0, e: "2004 : décret actes infirmiers ; 2012 : contraceptifs ; 2016 : substituts nicotiniques." },
      { t: "qcm", q: "Les antirétroviraux sont cités comme médicaments :", c: ["réservés à l'usage hospitalier", "à prescription initiale hospitalière", "hors liste", "en accès direct"], r: 1, e: "Actilyse : réservé à l'hôpital ; Revlimid : prescription hospitalière." },
      { t: "qcm", q: "Le principe d'économie impose au médecin :", c: ["la plus stricte économie compatible avec la qualité, la sécurité et l'efficacité des soins", "de prescrire le médicament le moins cher, quoi qu'il arrive", "de ne jamais prescrire de spécialité", "de limiter ses consultations"], r: 0, e: "L'économie ne doit pas nuire à la qualité ni à la sécurité." },
      { t: "qcm", q: "Laquelle de ces propositions sur le renouvellement infirmier des contraceptifs oraux est FAUSSE ?", c: ["La prescription initiale doit dater de moins d'un an", "Il se fait sur l'ordonnance originale", "L'infirmier appose son cachet et la mention « renouvellement infirmier »", "L'infirmier rédige une nouvelle ordonnance à son nom"], r: 3, e: "Le renouvellement se fait sur l'ordonnance médicale originale, avec durée et date." },
      { t: "qcm", q: "Lequel n'est PAS un taux de remboursement cité dans le cours ?", c: ["100 %", "65 %", "50 %", "15 %"], r: 2, e: "Taux cités : 100, 65, 30, 15 et 0 %." },
      { t: "qcm", q: "Quelle différence le cours fait-il entre hôpital et ville ?", c: ["Hôpital : plan de soins et logiciels ; ville : ordonnance et réglementation très présente", "Hôpital : ordonnance papier ; ville : plan de soins informatisé", "Aucune différence", "En ville, les patients sont plus observants"], r: 0, e: "Le cours décrit des patients plutôt observants à l'hôpital et moins en ville." },
      { t: "qcm", q: "Que signifie la mention « NR » sur une ordonnance ?", c: ["Non renouvelable", "Non respecté", "Nouveau remède", "Non remboursable : prescription hors indication thérapeutique remboursable"], r: 3, e: "Mention du caractère non remboursable : prescription hors indication thérapeutique remboursable." },
      { t: "qcm", q: "Une ordonnance pour un enfant de 12 ans ne mentionne pas son poids. Qu'en penses-tu ?", c: ["Elle est conforme, le poids est facultatif", "Elle est incomplète : le poids est obligatoire avant 15 ans et la posologie pédiatrique se calcule en mg/kg", "Le poids n'est obligatoire qu'avant 2 ans", "Seul l'âge compte"], r: 1, e: "Sans poids, impossible de vérifier une posologie en mg/kg." },
      { t: "qcm", q: "Pour l'ordonnance d'un médicament liste I, en cas général, la quantité délivrée l'est :", c: ["par fraction d'un mois au maximum", "en une seule fois pour 12 mois", "par fraction de 7 jours", "sans limite"], r: 0, e: "Sauf contraceptifs oraux et certains traitements chroniques : 3 mois." }
    ],
    ouvertes: [
      { q: "Dans quels cas l'infirmier peut-il prescrire ? Précise les conditions.", attendu: "Dispositifs médicaux (arrêté du 20 mars 2012) inscrits à la LPPR, à trois conditions : agir pendant une prescription médicale d'une série d'actes infirmiers, dans le cadre de sa compétence, sans indication contraire du médecin. Substituts nicotiniques (loi du 26 janvier 2016). Renouvellement des contraceptifs oraux prescrits depuis moins d'un an (décret du 10 janvier 2012), sur l'ordonnance originale avec cachet, mention « renouvellement infirmier », durée et date. Il peut aussi adapter un traitement antalgique ou appliquer un protocole d'urgence dans le cadre de protocoles écrits, datés et signés par un médecin.", cles: ["dispositifs médicaux", "LPPR", "série d'actes", "compétence", "substituts nicotiniques", "contraceptifs oraux", "renouvellement infirmier", "protocole"] },
      { q: "Pourquoi la prescription doit-elle être écrite, et que doit faire l'infirmier avant d'administrer un médicament prescrit à l'hôpital ?", attendu: "L'écrit sert de mémoire au médecin, garantit que tous comprennent la même chose, permet de contrôler les risques, a une valeur juridique pour le prescripteur, le pharmacien et l'infirmier, et permet le remboursement. Avant d'administrer, l'IDE vérifie que la prescription est écrite, datée et signée (ou qu'un protocole écrit, daté, signé s'applique), l'identité du patient (homonymes), le nom du médicament, la forme, la voie, le dosage, la posologie, la durée et les modalités de prise ; en cas de doute ou d'ordonnance ambiguë, il demande au prescripteur.", cles: ["mémoire", "juridique", "remboursement", "datée", "signée", "identité", "homonymes", "dosage", "voie", "posologie"] }
    ]
  });
})();
