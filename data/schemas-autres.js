/* Schémas à compléter des UE A.1, A.2, B.3, C.1, D.1 et E.1, construits à partir de ce que les cours décrivent. */
(() => {
  const D = IFSI.dessin;

  // ---------- UE A.1 ----------
  D.ajouter({ id: 's-a1-demarche', theme: 'c-a1-clinique', titre: 'La démarche clinique en 5 étapes', source: 'CM Modes fonctionnels de santé (Gordon)' },
    D.chaine({ parLigne: 3, w: 210, titre: 'Élaboration diagnostique (étapes 1 et 2), puis projet de soins (étapes 3 à 5)', etapes: [
      { n: 'Collecter les données', alt: ['collecte des donnees', 'recueil de donnees', 'recueillir les donnees'], sous: 'étape 1' },
      { n: 'Analyser et interpréter', alt: ['analyser', 'analyse', 'analyser et interpreter les donnees', 'analyse des donnees'], sous: 'étape 2' },
      { n: 'Planifier et organiser', alt: ['planifier', 'planification', 'planifier les soins'], sous: 'étape 3' },
      { n: 'Mettre en œuvre', alt: ['mettre en oeuvre', 'realiser', 'mise en oeuvre', 'realiser les soins'], sous: 'étape 4' },
      { n: 'Évaluer ou réévaluer', alt: ['evaluer', 'evaluation', 'reevaluer'], sous: 'étape 5' }] }));

  D.ajouter({ id: 's-a1-fawcett', theme: 'c-a1-concepts', titre: 'Le métaparadigme de Fawcett appliqué à Mme A.', source: 'CM Sciences infirmières : de la profession à la discipline' },
    D.tableau({ cols: ['Dans la situation de Mme A., 78 ans', 'Métaconcept'], larg: [470, 210], lignes: [
      ['=Âge, histoire, autonomie, peur, souhait de rentrer', { n: 'La personne', alt: ['personne'] }],
      ['=Domicile, isolement, entourage, aides disponibles', { n: 'L\'environnement', alt: ['environnement'] }],
      ['=Conséquences de la chute, mobilité, vécu', { n: 'La santé', alt: ['sante'] }],
      ['=Évaluation, prévention, éducation, coordination', { n: 'Les soins infirmiers', alt: ['soins infirmiers', 'soins', 'le soin'] }]] }));

  D.ajouter({ id: 's-a1-frise', theme: 'c-a1-histoire', titre: 'Frise : les dates de la profession', source: 'CM Histoire de la profession' },
    D.tableau({ cols: ['Événement', 'Date'], larg: [500, 180], haut: 40, lignes: [
      ['=Première école d\'infirmières à la Pitié-Salpêtrière (Bourneville)', { n: '1878' }],
      ['=Création du diplôme d\'État infirmier', { n: '1922', alt: ['27 fevrier 1922'] }],
      ['=Création de la fonction d\'aide-soignante', { n: '1956' }],
      ['=Loi qui fait apparaître le rôle propre', { n: '1978', alt: ['31 mai 1978'] }],
      ['=Ordre national des infirmiers (date du cours)', { n: '2007' }],
      ['=Universitarisation des études', { n: '2009' }],
      ['=Loi sur la profession d\'infirmier (nouvelles compétences)', { n: '2025', alt: ['27 juin 2025'] }],
      ['=Nouvelle formation, nouveau référentiel', { n: '2026', alt: ['20 fevrier 2026', 'septembre 2026'] }]] }));

  D.ajouter({ id: 's-a1-pqrst', theme: 'c-a1-clinique', titre: 'La méthode PQRST', source: 'CM L\'analyse des données' },
    D.tableau({ cols: ['Lettre', 'Ce que je fais décrire au patient'], larg: [120, 480], lignes: [
      ['=P', { n: 'Ce qui provoque et ce qui pallie', alt: ['provoque pallie', 'provoque', 'provoquer pallier', 'ce qui provoque le symptome et ce qui le pallie'] }],
      ['=Q', { n: 'Qualité et quantité', alt: ['qualite quantite', 'qualite', 'la qualite et la quantite du symptome'] }],
      ['=R', { n: 'Région concernée', alt: ['region', 'la region', 'region et irradiations'] }],
      ['=S', { n: 'Symptômes : début et durée', alt: ['symptomes', 'symptome', 'debut et duree', 'moment d apparition et duree'] }],
      ['=T', { n: 'Temporalité', alt: ['temps', 'nombre de fois', 'frequence'] }]] }));

  D.ajouter({ id: 's-a1-paradigmes', theme: 'c-a1-concepts', titre: 'Les paradigmes, du plus ancien au plus récent', source: 'CM Théories de soins' },
    D.chaine({ w: 160, etapes: [{ n: 'Catégorisation', sous: 'le plus ancien' }, { n: 'Intégration' }, { n: 'Transformation' }, { n: 'Complexité', alt: ['complexite'], sous: 'le plus récent' }] }));

  // ---------- UE A.2 ----------
  D.ajouter({ id: 's-a2-sources', theme: 'c-a2-juridique', titre: 'La hiérarchie des sources du droit', source: 'CM Cadre juridique de l\'exercice professionnel' },
    D.pyramide({ couleurs: ['#b8d8e8', '#cfe6d8', '#f6e3b4', '#f4cfc4', '#e3d3ef'], niveaux: [{ n: 'Constitution', alt: ['la constitution'] }, { n: 'Lois', alt: ['loi', 'les lois'] }, { n: 'Décrets', alt: ['decret', 'les decrets'] }, { n: 'Arrêtés', alt: ['arrete', 'les arretes'] }, { n: 'Circulaires', alt: ['circulaire'] }] }));

  D.ajouter({ id: 's-a2-responsabilites', theme: 'c-a2-juridique', titre: 'Les 4 régimes de responsabilité', source: 'CM Exercice professionnel' },
    D.tableau({ cols: ['Son but ou sa sanction', 'Régime'], larg: [480, 220], lignes: [
      ['=Réparer le dommage causé à autrui', { n: 'Civile', alt: ['responsabilite civile'] }],
      ['=Réparer un dommage lié au fonctionnement de l\'hôpital public', { n: 'Administrative', alt: ['responsabilite administrative'] }],
      ['=Punir une infraction : amende, emprisonnement', { n: 'Pénale', alt: ['penale', 'responsabilite penale'] }],
      ['=Blâme, mise à pied, licenciement par l\'employeur', { n: 'Professionnelle', alt: ['disciplinaire', 'professionnelle disciplinaire', 'responsabilite professionnelle'] }]] }));

  D.ajouter({ id: 's-a2-roles', theme: 'c-a2-collab', titre: 'Qui fait quoi : rôle propre, prescription, collaboration', source: 'CM Exercice professionnel · CM Collaboration IDE / AS' },
    D.tableau({ cols: ['Acte ou soin', 'Cadre'], larg: [430, 270], lignes: [
      ['=Évaluation clinique, surveillance, éducation', { n: 'Rôle propre', alt: ['role propre infirmier', 'autonomie'] }],
      ['=Perfusion, prélèvement, oxygénothérapie', { n: 'Sur prescription médicale', alt: ['prescription', 'role prescrit', 'sur prescription'] }],
      ['=Aide à la toilette, alimentation, habillage', { n: 'Confié à l\'aide-soignant', alt: ['collaboration', 'aide soignant', 'confie a l aide soignant', 'en collaboration avec l aide soignant'] }],
      ['=Injection de produit sanguin', { n: 'Présence médicale nécessaire', alt: ['presence medicale', 'en presence d un medecin', 'presence du medecin'] }]] }));

  // ---------- UE B.3 ----------
  D.ajouter({ id: 's-b3-chaine', theme: 'c-b3-infectieux', titre: 'La chaîne de transmission en 6 maillons', source: 'CM Prévention du risque infectieux et précautions standard' },
    D.chaine({ parLigne: 3, w: 200, titre: 'Il suffit de casser un maillon pour empêcher l\'infection', etapes: [
      { n: 'Agent infectieux', alt: ['agent', 'micro organisme', 'germe'], sous: 'maillon 1' }, { n: 'Réservoir', alt: ['reservoir', 'source', 'reservoir ou source'], sous: 'maillon 2' }, { n: 'Porte de sortie', alt: ['moyen de sortie', 'voie de sortie'], sous: 'maillon 3' },
      { n: 'Mode de transmission', alt: ['transmission'], sous: 'maillon 4' }, { n: 'Porte d\'entrée', alt: ['porte d entree', 'moyen d entree', 'voie d entree'], sous: 'maillon 5' }, { n: 'Hôte réceptif', alt: ['hote receptif', 'hote susceptible', 'hote'], sous: 'maillon 6' }] }));

  D.ajouter({ id: 's-b3-precautions', theme: 'c-b3-complementaires', titre: 'Quelle hygiène des mains, quel équipement ?', source: 'CM Précautions complémentaires' },
    D.tableau({ cols: ['Situation', 'Hygiène des mains', 'Protection de la tenue'], larg: [200, 270, 250], lignes: [
      ['=BHRe', { n: 'Friction hydroalcoolique', alt: ['friction', 'SHA', 'solution hydroalcoolique'] }, { n: 'Tablier à usage unique', alt: ['tablier', 'tablier uu'] }],
      ['=Gale', { n: 'Lavage au savon puis friction', alt: ['lavage puis friction', 'lavage eau savon puis friction', 'lavage et friction', 'lavage au savon'] }, { n: 'Surblouse à manches longues', alt: ['surblouse', 'surblouse manches longues'] }],
      ['=Clostridioides difficile', { n: 'Lavage au savon puis friction', alt: ['lavage puis friction', 'lavage eau savon puis friction', 'lavage et friction', 'lavage au savon'] }, { n: 'Surblouse à manches longues', alt: ['surblouse', 'surblouse manches longues'] }]] }));

  D.ajouter({ id: 's-b3-dechets', theme: 'c-b3-complementaires', titre: 'Trier les déchets de soins', source: 'CM Circuits du linge et des déchets' },
    D.tableau({ cols: ['Déchet', 'Filière'], larg: [450, 250], lignes: [
      ['=Aiguille, lame de bistouri', { n: 'DASRI', alt: ['dasri collecteur', 'collecteur', 'collecteur a aiguilles'] }],
      ['=Compresse imbibée de sang, qui goutte', { n: 'DASRI' }],
      ['=Emballage, papier, carton', { n: 'Déchets non dangereux', alt: ['dechets menagers', 'ordures menageres', 'dechets assimilables aux ordures menageres', 'non dangereux', 'DAOM'] }],
      ['=Compresse à peine tachée, sans risque infectieux', { n: 'Déchets non dangereux', alt: ['dechets menagers', 'ordures menageres', 'dechets assimilables aux ordures menageres', 'non dangereux', 'DAOM'] }],
      ['=Poche de sang périmée ou entamée', { n: 'DASRI' }]] }));

  D.ajouter({ id: 's-b3-maslow', theme: 'c-b3-toilette', titre: 'La hiérarchie des besoins selon Maslow', source: 'CM Les besoins fondamentaux' },
    D.pyramide({ couleurs: ['#e3d3ef', '#f4cfc4', '#f6e3b4', '#cfe6d8', '#b8d8e8'], niveaux: [{ n: 'Accomplissement', alt: ['accomplissement de soi', 'realisation de soi'] }, { n: 'Estime de soi', alt: ['estime'] }, { n: 'Appartenance et amour', alt: ['appartenance', 'amour', 'appartenance amour'] }, { n: 'Sécurité', alt: ['securite', 'besoins de securite'] }, { n: 'Besoins physiologiques', alt: ['physiologiques', 'physiologique'] }] }));

  D.ajouter({ id: 's-b3-getup', theme: 'c-b3-mobilite', titre: 'Interpréter le test « Get up and go »', source: 'CM Mobilité et prévention des chutes' },
    D.tableau({ cols: ['Temps mesuré', 'Interprétation'], larg: [260, 420], lignes: [
      ['=Moins de 10 à 12 secondes', { n: 'Mobilité normale, risque faible', alt: ['normal', 'mobilite normale', 'risque faible', 'risque de chute faible'] }],
      ['=14 à 20 secondes', { n: 'Risque de chute augmenté', alt: ['risque augmente', 'risque de chute commence a etre augmente'] }],
      ['=Plus de 20 à 30 secondes', { n: 'Mobilité réduite, risque élevé', alt: ['risque eleve', 'risque de chute eleve', 'mobilite reduite'] }]] }));

  // ---------- UE C.1 ----------
  D.ajouter({ id: 's-c1-determinants', theme: 'c-c1-determinants', titre: 'Les 4 champs de déterminants de santé', source: 'Séance 3 Les déterminants de santé' },
    D.tableau({ cols: ['Exemples', 'Champ'], larg: [440, 260], lignes: [
      ['=Biologie, compétences, habitudes de vie', { n: 'Caractéristiques individuelles', alt: ['individuel', 'individuelles', 'caracteristiques individuelles'] }],
      ['=Famille, études, travail, logement, quartier', { n: 'Milieux de vie', alt: ['milieu de vie', 'milieux'] }],
      ['=Éducation, santé, services sociaux, transport', { n: 'Systèmes', alt: ['systeme', 'les systemes'] }],
      ['=Politiques, économie, culture, environnement', { n: 'Contexte global', alt: ['contexte', 'global'] }]] }));

  D.ajouter({ id: 's-c1-prevention', theme: 'c-c1-determinants', titre: 'Les niveaux de prévention (classification OMS)', source: 'Capsule Préventions pour la santé' },
    D.tableau({ cols: ['Population et but', 'Niveau', 'Exemple'], larg: [330, 170, 240], lignes: [
      ['=Population saine : réduire l\'incidence', { n: 'Primaire', alt: ['prevention primaire'] }, { n: 'Vaccination', alt: ['vaccin', 'vaccinations'] }],
      ['=Malade sans symptôme : détecter tôt', { n: 'Secondaire', alt: ['prevention secondaire'] }, { n: 'Dépistage', alt: ['depistage', 'depistage des cancers', 'depistage du vih'] }],
      ['=Malade avec symptômes : limiter l\'évolution', { n: 'Tertiaire', alt: ['prevention tertiaire'] }, { n: 'Éducation thérapeutique', alt: ['education therapeutique', 'readaptation', 'reeducation', 'ETP'] }],
      ['=Stade évolué : accompagner', { n: 'Quaternaire', alt: ['prevention quaternaire'] }, { n: 'Soins palliatifs', alt: ['palliatif', 'accompagnement'] }]] }));

  D.ajouter({ id: 's-c1-incidence', theme: 'c-c1-indicateurs', titre: 'Les formules des indicateurs', source: 'CM Indicateurs et état de santé d\'une population' },
    D.tableau({ cols: ['Indicateur', 'Numérateur', 'Dénominateur'], larg: [220, 240, 270], lignes: [
      ['=Taux de natalité', { n: 'Naissances vivantes', alt: ['naissances'] }, { n: 'Population totale', alt: ['population', 'population totale moyenne'] }],
      ['=Taux de fécondité', { n: 'Naissances vivantes', alt: ['naissances'] }, { n: 'Femmes de 15 à 49 ans', alt: ['femmes 15 49 ans', 'femmes de 15 a 49 ans', 'population feminine de 15 a 49 ans'] }],
      ['=Taux de mortalité', { n: 'Décès', alt: ['deces', 'nombre de deces'] }, { n: 'Population totale', alt: ['population', 'population totale moyenne'] }],
      ['=Mortalité infantile', { n: 'Décès avant 1 an', alt: ['deces avant un an', 'deces de moins d un an', 'deces < 1 an'] }, { n: 'Naissances vivantes', alt: ['naissances'] }]] }));

  // ---------- UE D.1 ----------
  D.ajouter({ id: 's-d1-shannon', theme: 'c-d1-bases', titre: 'Le modèle de Shannon et Weaver', source: 'CM Les bases de la communication' },
    D.chaine({ parLigne: 4, w: 150, titre: 'Transmettre une information (1949)', etapes: [
      { n: 'Émetteur', alt: ['emetteur', 'source', 'source emetteur'] }, { n: 'Message' }, { n: 'Canal' }, { n: 'Récepteur', alt: ['recepteur'] },
      { n: 'Bruit', alt: ['bruits', 'perturbations', 'bruit perturbations'], sous: 'ce qui altère la transmission' }] }));

  D.ajouter({ id: 's-d1-jakobson', theme: 'c-d1-bases', titre: 'Les fonctions du langage selon Jakobson', source: 'CM Les bases de la communication' },
    D.tableau({ cols: ['Exemple', 'Fonction'], larg: [430, 230], lignes: [
      ['=« Votre température est de 38,5 °C. »', { n: 'Référentielle', alt: ['referentielle', 'informer'] }],
      ['=« Je suis inquiet. »', { n: 'Expressive' }],
      ['=« Pouvez-vous vous asseoir ? »', { n: 'Conative' }],
      ['=« Vous m\'entendez bien ? »', { n: 'Phatique' }],
      ['=« Que signifie ce mot pour vous ? »', { n: 'Métalinguistique', alt: ['metalinguistique'] }]] }));

  D.ajouter({ id: 's-d1-emotion', theme: 'c-d1-inclusive', titre: 'Les 3 temps d\'une émotion', source: 'CM Le repérage des émotions' },
    D.chaine({ w: 230, etapes: [{ n: 'Une situation la déclenche', alt: ['situation', 'declenchement', 'declenchee par une situation', 'situation declenchante'], sous: 'je vois un serpent' }, { n: 'Activation du corps', alt: ['activation physiologique', 'le corps s active', 'reaction du corps', 'activation'], sous: 'je sursaute, mon cœur accélère' }, { n: 'Prise de conscience', alt: ['je prends conscience', 'conscience', 'j identifie l emotion', 'identification'], sous: '« j\'ai peur ! »' }] }));

  // ---------- UE E.1 ----------
  D.ajouter({ id: 's-e1-imrad', theme: 'c-e1-recherche', titre: 'La structure IMRaD d\'un article scientifique', source: 'CM Articles scientifiques' },
    D.tableau({ cols: ['Ce que contient la partie', 'Partie'], larg: [470, 210], lignes: [
      ['=Contexte, justification, problématique, objectif', { n: 'Introduction' }],
      ['=Cadre méthodologique, outils de recueil, plan d\'analyse', { n: 'Méthode', alt: ['methode', 'methodes'] }],
      ['=Présentation fidèle, sans interprétation', { n: 'Résultats', alt: ['resultats', 'resultat'] }],
      ['=Interprétation, comparaison aux autres recherches, limites', { n: 'Discussion', alt: ['discussion et conclusion', 'discussion conclusion'] }]] }));
})();
