const FormationsData = [
  {
    id: 'form-montage-video',
    title: 'Réalisation & Montage Vidéo',
    shortDescription: 'Apprenez à cadrer, réaliser et monter des vidéos professionnelles pour le cinéma, le web et les réseaux sociaux.',
    fullDescription: 'Cette formation complète vous guide à travers les étapes de la production audiovisuelle : de la prise de vue au montage vidéo dynamique, en passant par l\'étalonnage et le traitement du son sur les logiciels de référence.',
    level: 'Tous niveaux',
    duration: '40 heures (4 semaines)',
    price: '150 000 FC',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
    prerequisites: 'Avoir un ordinateur ou un smartphone récent',
    skillsAcquired: [
      'Techniques de cadrage et gestion de l\'éclairage',
      'Montage vidéo professionnel et transitions fluides',
      'Étalonnage des couleurs et mixage audio',
      'Exportation optimisée pour le web et les réseaux sociaux'
    ],
    modulesCount: 6
  },
  {
    id: 'form-anglais',
    title: 'Anglais Professionnel & Pratique',
    shortDescription: 'Développez votre aisance à l\'oral comme à l\'écrit pour booster votre carrière et vos opportunités internationales.',
    fullDescription: 'Une formation interactive axée sur la pratique quotidienne, le vocabulaire professionnel, la rédaction de mails et la tenue de réunions ou présentations en anglais.',
    level: 'Débutant à Intermédiaire',
    duration: '36 heures (6 semaines)',
    price: '100 000 FC',
    image: '/anglais.jpeg',
    prerequisites: 'Aucun prérequis requis',
    skillsAcquired: [
      'Expression orale fluide en situation professionnelle',
      'Rédaction de courriels et CV en anglais',
      'Compréhension auditive et vocabulaire des affaires',
      'Préparation aux entretiens d\'embauche'
    ],
    modulesCount: 5
  },
  {
    id: 'form-excel',
    title: 'Informatique Excel (Débutant à Avancé)',
    shortDescription: 'Maîtrisez les formules, les tableaux croisés dynamiques et l\'analyse de données pour automatiser vos tâches.',
    fullDescription: 'Devenez un expert de la gestion de données sous Microsoft Excel. Vous apprendrez à manipuler de grands volumes de données, concevoir des graphiques parlants et automatiser vos rapports administratifs ou financiers.',
    level: 'Tous niveaux',
    duration: '30 heures (3 semaines)',
    price: '120 000 FC',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    prerequisites: 'Notions de base en informatique',
    skillsAcquired: [
      'Formules complexes et fonctions conditionnelles (RECHERCHEV, SI, etc.)',
      'Création et analyse par tableaux croisés dynamiques',
      'Mise en page et conception de tableaux de bord',
      'Automatisation et gestion efficace des données'
    ],
    modulesCount: 5
  },
  {
    id: 'form-initiation-informatique',
    title: 'Initiation à l\'Informatique & Pack Bureautique',
    shortDescription: 'Prenez en main l\'ordinateur, Internet et les outils essentiels (Word, Windows) en toute confiance.',
    fullDescription: 'Idéal pour démarrer sur de bonnes bases. Cette formation vous enseigne le fonctionnement de l\'ordinateur, la gestion des fichiers, la navigation sécurisée sur Internet et l\'utilisation pratique de Microsoft Word.',
    level: 'Débutant',
    duration: '25 heures (3 semaines)',
    price: '80 000 FC',
    image: '/informatique.jpeg',
    prerequisites: 'Aucun prérequis',
    skillsAcquired: [
      'Prise en main et organisation du système Windows',
      'Saisie et mise en page de documents sous Word',
      'Navigation efficace et recherche sur Internet',
      'Sécurité informatique de base et gestion des e-mails'
    ],
    modulesCount: 4
  },
  {
    id: 'form-programmation',
    title: 'Programmation & Développement Web',
    shortDescription: 'Apprenez à coder et concevoir des applications et sites web modernes (HTML, CSS, JavaScript).',
    fullDescription: 'Concevez vos propres sites et applications web à partir de zéro. Cette formation vous initie à la logique de programmation, à la création d\'interfaces attrayantes et au fonctionnement des langages phares du web.',
    level: 'Débutant à Intermédiaire',
    duration: '50 heures (6 semaines)',
    price: '200 000 FC',
    image: '/progra.jpeg',
    prerequisites: 'Avoir une bonne aisance avec l\'ordinateur',
    skillsAcquired: [
      'Logique d\'algorithme et bases de la programmation',
      'Création de pages web en HTML5 et CSS3',
      'Dynamisation avec JavaScript moderne',
      'Déploiement et mise en ligne de projets web'
    ],
    modulesCount: 8
  },
  {
    id: 'form-journalisme',
    title: 'Journalisme & Techniques Rédactionnelles',
    shortDescription: 'Maîtrisez la collecte d\'informations, la rédaction d\'articles et le journalisme numérique.',
    fullDescription: 'Découvrez les règles d\'or du journalisme moderne : vérification de l\'information, conduite d\'interviews, écriture d\'articles percutants et diffusion de contenus d\'actualité sur les plateformes web.',
    level: 'Tous niveaux',
    duration: '35 heures (4 semaines)',
    price: '130 000 FC',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80',
    prerequisites: 'Bonne maîtrise du français écrit',
    skillsAcquired: [
      'Techniques d\'investigation et de collecte de données',
      'Conduite d\'interviews et reportages du terrain',
      'Rédaction d\'articles, titres et synthèses de presse',
      'Règles d\'éthique, déontologie et journalisme web'
    ],
    modulesCount: 5
  }
];

export { FormationsData };