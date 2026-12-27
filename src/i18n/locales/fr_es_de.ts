import type { TranslationDictionary } from '../../types';

export const fr: TranslationDictionary = {
  meta: {
    siteTitle: 'NS Labz.in',
    tagline: 'Petites idées. Solutions utiles. Un avenir meilleur.',
    madeInIndia: 'Créé en Inde.',
    copyright: '© 2027 NS Labz.in. Tous droits réservés.',
  },
  nav: {
    home: 'Accueil',
    about: 'À propos',
    apps: 'Apps',
    categories: 'Catégories',
    updates: 'Actualités',
    feedback: 'Avis',
    contact: 'Contact',
    privacy: 'Politique de confidentialité',
    terms: 'Conditions d’utilisation',
    admin: 'Admin',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    languageLabel: 'Choisir la langue',
    backToSite: 'Retour au site',
  },
  emblem: {
    reservedTitle: 'Emplacement réservé à l’emblème doré officiel NS Labz.in',
    reservedShort: 'Emblème',
    reservedHint: 'Espace temporaire réservé à l’emblème doré officiel de NS Labz.in jusqu’à son import.',
  },
  hero: {
    kicker: 'NS LABZ · Inde',
    subtitle:
      'Nous concevons des applications numériques pratiques qui font gagner du temps, réduisent les efforts et résolvent des problèmes du quotidien, accessibles dans le monde entier.',
    primaryCta: 'Découvrir les apps',
    secondaryCta: 'Voir les catégories',
    imageAlt: 'Bureau de conception logicielle moderne avec ordinateur portable, pied à coulisse en laiton et carnet',
    statCategoriesLabel: 'Catégories',
    statCategoriesDetail: 'Dont WoodCut Pro dédié',
    statLanguagesLabel: 'Langues',
    statLanguagesDetail: 'Avec prise en charge arabe RTL',
    statCadenceValue: '1 / mois',
    statCadenceLabel: 'Rythme prévu',
    statCadenceDetail: 'Une application testée par mois',
    statModerationLabel: 'Avis modérés',
    statModerationDetail: 'Validés avant publication',
  },
  about: {
    kicker: 'À propos de NS LABZ',
    heading: 'Des outils numériques réfléchis pour le quotidien et l’apprentissage.',
    lead:
      'NS LABZ développe des solutions numériques pratiques pour économiser du temps, réduire l’effort et résoudre des besoins concrets.',
    body:
      'Notre objectif est de rendre la technologie utile accessible partout dans le monde : calculs de découpe du bois, apprentissage sécurisé pour enfants sous supervision parentale, électronique Arduino ou dépannage domestique. Chaque application est publiée uniquement après tests.',
    imageAlt: 'Équerre de menuiserie en noyer et laiton, carte microcontrôleur et blocs éducatifs en bois',
    taglineLabel: 'Devise',
    founderLabel: 'Fondateur',
    founderPlaceholder: 'Facultatif — peut être ajouté ultérieurement',
    principles: [
      {
        number: '01.',
        title: 'Utilité concrète',
        description: 'Chaque outil répond à un besoin précis sans surcharge ni complexité superflue.',
      },
      {
        number: '02.',
        title: 'Sorties mensuelles testées',
        description: 'Nous visons environ une nouvelle application par mois après vérification complète.',
      },
      {
        number: '03.',
        title: 'Accessibilité internationale',
        description: 'Interface adaptative mobile/ordinateur et vingt langues incluant l’arabe en RTL.',
      },
      {
        number: '04.',
        title: 'Respect de la vie privée',
        description: 'Collecte minimale, modération préalable et aucune donnée collectée directement auprès des enfants.',
      },
    ],
  },
  categories: {
    kicker: 'Catégories d’applications',
    heading: 'Les domaines que nous développons.',
    subtitle:
      'Explorez chaque catégorie. Les applications en préparation sont clairement indiquées comme « Bientôt disponible ».',
    exploreBtn: 'Explorer',
    childSafeNote: 'Commentaires réservés aux parents ou tuteurs',
    plannedLabel: 'prévues',
    releasedSingular: 'publiée',
    releasedPlural: 'publiées',
    items: {
      'woodcut-pro': {
        name: 'WoodCut Pro',
        description: 'Outils dédiés aux calculs de menuiserie : plan de coupe de panneaux, trait de scie et rendement matière.',
      },
      'woodworking-calculators': {
        name: 'Menuiserie et calculateurs bois',
        description: 'Volume de bois, conversions d’unités et mesures d’assemblage pour ateliers et artisans.',
      },
      'early-childhood': {
        name: 'Éveil petite enfance (1–5 ans)',
        description: 'Applications calmes et adaptées aux tout-petits avec l’accompagnement des parents.',
      },
      'kids-learning': {
        name: 'Apprentissage enfants (5–10 ans)',
        description: 'Exercices structurés en calcul, lecture et logique pour jeunes apprenants.',
      },
      'electronics-arduino': {
        name: 'Électronique et projets Arduino',
        description: 'Brochages, codes couleur de résistances, loi d’Ohm et utilitaires de laboratoire.',
      },
      'repair-troubleshooting': {
        name: 'Réparation et dépannage',
        description: 'Listes de contrôle étape par étape pour diagnostiquer et entretenir vos appareils.',
      },
      'remote-utility': {
        name: 'Télécommande et utilitaires',
        description: 'Applications légères et fiables pour simplifier les tâches courantes.',
      },
      'other-useful': {
        name: 'Autres applications utiles',
        description: 'Outils indépendants conçus pour répondre à des besoins pratiques variés.',
      },
    },
  },
  apps: {
    kicker: 'Apps et solutions',
    heading: 'Catalogue d’applications et feuille de route.',
    subtitle:
      'Consultez les fonctionnalités prévues et le statut de sortie. Les boutons d’ouverture ou de téléchargement n’apparaissent qu’avec un lien réel.',
    honestyNotice:
      'Toutes les entrées ci-dessous sont actuellement en statut « Bientôt disponible » durant leur préparation. Aucun faux lien de téléchargement n’est affiché.',
    allCategories: 'Toutes',
    searchPlaceholder: 'Rechercher une application…',
    noResults: 'Aucune application ne correspond à votre filtre.',
    clearFilters: 'Afficher tout',
    viewDetails: 'Détails',
    comingSoon: 'Bientôt disponible',
    comingSoonBtn: 'Bientôt disponible — Non publiée',
    inTesting: 'En test',
    released: 'Publiée',
    openApp: 'Ouvrir l’app',
    downloadApp: 'Télécharger',
    versionLabel: 'Version',
    releaseDateLabel: 'Date de sortie',
    statusLabel: 'Statut',
    categoryLabel: 'Catégorie',
    platformsLabel: 'Plateformes visées',
    featuresHeading: 'Fonctionnalités prévues',
    screenshotsHeading: 'Aperçus et captures',
    conceptLabel: 'Aperçu de développement',
    noScreenshots: 'Les captures d’écran seront ajoutées dès la finalisation des tests.',
    tba: 'À annoncer',
    plannedVersion: 'Prévue',
    suggestFeature: 'Suggérer une idée',
    reportIssue: 'Signaler un bug',
    writeReview: 'Écrire un avis',
    reviewsHeading: 'Avis approuvés',
    noApprovedReviews: 'Aucun avis public approuvé pour le moment.',
    closeModal: 'Fermer',
    childFocusedNotice:
      'Application destinée aux enfants. NS LABZ ne collecte aucune donnée personnelle directement auprès des enfants ; seuls les parents ou tuteurs peuvent envoyer un avis.',
    shortDescriptions: {
      'app-woodcut-pro':
        'Planificateur de découpe de panneaux et optimiseur d’épaisseur de lame pour contreplaqué, MDF et atelier.',
      'app-room-planner':
        'Planifiez facilement l’agencement des pièces, la disposition des meubles et les mesures directement dans votre navigateur.',
      'app-timber-volume':
        'Estimateur rapide en pieds cubes, mètres cubes et pieds-planche pour l’achat et le débit du bois.',
      'app-early-discovery':
        'Cartes d’éveil calmes et sans distraction pour les 1–5 ans, avec accompagnement parental et sans suivi.',
      'app-kids-math-steps':
        'Exercices de calcul, tables de multiplication et logique à son rythme pour les enfants de 5 à 10 ans.',
      'app-arduino-bench':
        'Compagnon d’atelier pour codes couleur des résistances, résistances LED, loi d’Ohm et brochages courants.',
      'app-repair-check':
        'Listes de contrôle structurées et rappels de sécurité pour diagnostiquer les outils domestiques et d’atelier.',
      'app-utility-toolbox':
        'Conversion d’unités claire, minuteur précis et utilitaires locaux sans autorisations inutiles.',
    },
  },
  updates: {
    kicker: 'Dernières actualités',
    heading: 'Sorties, améliorations et annonces.',
    subtitle: 'Suivez les lancements d’applications, nouvelles fonctionnalités, correctifs et communications officielles.',
    demoBanner: 'Les publications initiales ci-dessous sont clairement indiquées comme contenu de démonstration.',
    demoTag: 'Contenu de démonstration',
    emptyState: 'Aucune actualité dans cette catégorie pour le moment.',
    filters: {
      all: 'Tout',
      new_release: 'Sorties',
      new_feature: 'Fonctionnalités',
      bug_fix: 'Correctifs',
      version_update: 'Versions',
      announcement: 'Annonces',
    },
  },
  feedback: {
    kicker: 'Avis et suggestions',
    heading: 'Contribuez à améliorer nos outils.',
    subtitle: 'Sélectionnez le formulaire adapté pour envoyer un avis, signaler un bug ou proposer une amélioration.',
    moderationNotice:
      'Modération : chaque envoi reçoit le statut PENDING et n’est jamais publié automatiquement sans validation de l’administrateur.',
    tabs: {
      review: 'Avis sur une app',
      bug: 'Signalement de bug',
      suggestion: 'Suggestions',
      general: 'Message général',
    },
    fields: {
      selectApp: 'Application',
      selectAppPlaceholder: 'Choisir une application',
      selectCategory: 'Catégorie associée',
      generalOption: 'Général / Site web',
      rating: 'Note',
      name: 'Votre nom',
      guardianName: 'Nom du parent ou tuteur',
      email: 'Adresse e-mail',
      emailOptional: 'Adresse e-mail (facultative)',
      emailGuardianOptional: 'E-mail du parent / tuteur (facultatif)',
      title: 'Titre',
      reviewMessage: 'Votre avis',
      bugMessage: 'Que s’est-il passé ?',
      stepsToReproduce: 'Étapes pour reproduire (facultatif)',
      deviceInfo: 'Appareil et navigateur (facultatif)',
      appVersion: 'Version de l’app (facultatif)',
      severity: 'Gravité',
      severityLow: 'Faible',
      severityMedium: 'Moyenne',
      severityHigh: 'Élevée',
      suggestionTitle: 'Titre de la suggestion',
      suggestionMessage: 'Décrivez votre idée et son utilité',
      generalTopic: 'Sujet',
      generalMessage: 'Message',
    },
    childPrivacyHeading: 'Confirmation parentale requise',
    childPrivacyBody:
      'Cet élément est destiné aux enfants. NS LABZ ne collecte pas sciemment de données personnelles directement auprès des enfants.',
    guardianCheckbox: 'Je confirme être un parent ou tuteur légal et ne pas transmettre de données personnelles d’un enfant.',
    submitBtn: 'Envoyer pour validation',
    statusPendingLabel: 'Statut : PENDING',
    confirmHeading: 'Envoi enregistré pour vérification.',
    confirmBody: 'Merci. Votre contribution porte le statut PENDING et reste privée jusqu’à examen par l’administrateur.',
    confirmRef: 'Référence',
    confirmStorageNote: 'Mode aperçu : sans base de données cloud configurée, cette entrée est stockée uniquement dans votre navigateur.',
    submitAnother: 'Envoyer un autre message',
    errors: {
      required: 'Ce champ est obligatoire.',
      invalidEmail: 'Veuillez saisir une adresse e-mail valide.',
      ratingRequired: 'Veuillez sélectionner une note de 1 à 5.',
      guardianRequired: 'La confirmation d’un parent ou tuteur est requise.',
      minLength: 'Veuillez saisir au moins 10 caractères.',
    },
    publishedHeading: 'Avis publiés',
    publishedEmpty: 'Aucun avis public n’a encore été publié.',
    starsOutOfFive: 'sur 5',
  },
  contact: {
    kicker: 'Contact',
    heading: 'Contacter NS LABZ.',
    subtitle: 'Pour toute question, demande d’assistance ou question de confidentialité, écrivez-nous directement par e-mail.',
    emailLabel: 'E-mail officiel',
    copyEmail: 'Copier',
    copied: 'Copié',
    locationLabel: 'Origine',
    locationValue: 'Inde',
    deliveryNoticeTitle: 'Information d’envoi e-mail',
    deliveryNoticeBody:
      'Les notifications e-mail automatiques ne sont pas encore configurées côté serveur. Ce formulaire enregistre votre message en aperçu local ; utilisez ensuite le bouton dédié pour écrire à nslabz.india@gmail.com.',
    formName: 'Nom complet',
    formEmail: 'Adresse e-mail',
    formSubject: 'Objet',
    formMessage: 'Message',
    sendBtn: 'Enregistrer la demande',
    confirmHeading: 'Demande validée et enregistrée.',
    confirmBody: 'Aucun e-mail automatique n’a été envoyé car aucun service d’envoi externe n’est encore connecté.',
    confirmRef: 'Référence',
    openEmailClient: 'Ouvrir dans votre messagerie',
    sendAnother: 'Écrire un autre message',
  },
  legal: {
    privacyTitle: 'Politique de confidentialité',
    privacyUpdated: 'Dernière mise à jour : janvier 2027',
    termsTitle: 'Conditions d’utilisation',
    termsUpdated: 'Dernière mise à jour : janvier 2027',
    englishNotice: 'Le texte juridique complet ci-dessous est fourni en anglais par souci de précision. Contact : nslabz.india@gmail.com.',
  },
  footer: {
    navigationHeading: 'Navigation',
    legalHeading: 'Mentions & accès',
    emailHeading: 'Contact direct',
    adminLink: 'Espace administrateur',
    backToTop: 'Haut de page',
  },
  admin: {
    title: 'Espace administrateur',
    subtitle: 'Gérer les applications, versions, catégories, actualités et avis en attente.',
    notConfiguredTitle: 'Authentification et base cloud non encore configurées',
    notConfiguredBody:
      'Aucun mot de passe administrateur n’est stocké dans le code frontend. Connectez Firebase Authentication, Cloud Firestore et déployez firestore.rules pour activer la gestion sécurisée.',
    authorizedEmailLabel: 'E-mail administrateur autorisé',
    providerSignInBtn: 'Connexion fournisseur (configuration requise)',
    openPreviewBtn: 'Ouvrir l’aperçu local',
    previewBanner: 'Aperçu local uniquement — aucune authentification serveur ni base cloud n’est active.',
    exitPreviewBtn: 'Quitter l’aperçu',
  },
  roomPlannerModal: {
    aboutHeading: 'À propos',
    description:
      'Room Planner by NS LABZ est un outil gratuit de planification de pièces fonctionnant directement dans le navigateur. Il aide les propriétaires et les menuisiers à organiser facilement l’agencement d’une pièce avant d’acheter des meubles ou de commencer des rénovations. Mesurez votre pièce, disposez le mobilier et vérifiez l’espace de circulation avant de décider afin d’éviter les pertes d’espace et les erreurs, tout en gagnant du temps, des efforts et de l’argent.',
    platformWeb: 'Web',
    previewHeading: 'Aperçus et captures',
    previewAlt:
      'Comparaison avant et après de l’aménagement d’une chambre montrant comment réorganiser les meubles libère le passage, améliore la lumière naturelle et facilite la circulation.',
    previewCaption:
      'Comparaison avant et après — voyez comment un agencement réfléchi améliore l’espace de circulation, le confort et la fluidité au quotidien.',
    featuresHeading: 'Fonctionnalités clés',
    features: [
      {
        number: '01',
        title: 'Planifiez des pièces neuves ou existantes',
        description:
          'Saisissez les dimensions exactes avec des formes rectangulaires, en L ou des murs personnalisés. Placez précisément les portes et les fenêtres pour refléter votre pièce réelle.',
      },
      {
        number: '02',
        title: 'Disposez vos meubles visuellement',
        description:
          'Faites glisser, déposez et pivotez lits, armoires et tables pour vérifier leur encombrement. Contrôlez l’espace de circulation et créez un aménagement confortable et pratique.',
      },
      {
        number: '03',
        title: 'Enregistrez et partagez vos plans',
        description:
          'Utilisez l’application directement dans le navigateur de votre mobile ou de votre ordinateur, sans installation. Sauvegardez votre plan ou exportez-le pour le partager avec votre famille ou votre menuisier.',
      },
    ],
    howToUseHeading: 'Comment utiliser',
    steps: [
      {
        label: 'Étape 1',
        title: 'Saisissez les mesures de la pièce',
        description:
          'Indiquez la longueur exacte, la largeur ainsi que l’emplacement des portes et des fenêtres.',
      },
      {
        label: 'Étape 2',
        title: 'Disposez votre mobilier',
        description:
          'Ajoutez vos meubles puis déplacez ou faites pivoter chaque élément jusqu’à obtenir une pièce dégagée et pratique.',
      },
      {
        label: 'Étape 3',
        title: 'Vérifiez et enregistrez votre plan',
        description:
          'Contrôlez les dimensions finales et l’espace de circulation, puis sauvegardez ou exportez votre plan.',
      },
    ],
  },
};

export const es: TranslationDictionary = {
  meta: {
    siteTitle: 'NS Labz.in',
    tagline: 'Pequeñas ideas. Soluciones significativas. Un mañana mejor.',
    madeInIndia: 'Hecho en India.',
    copyright: '© 2027 NS Labz.in. Todos los derechos reservados.',
  },
  nav: {
    home: 'Inicio',
    about: 'Acerca',
    apps: 'Apps',
    categories: 'Categorías',
    updates: 'Novedades',
    feedback: 'Opiniones',
    contact: 'Contacto',
    privacy: 'Política de privacidad',
    terms: 'Términos y condiciones',
    admin: 'Admin',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    languageLabel: 'Seleccionar idioma',
    backToSite: 'Volver al sitio',
  },
  emblem: {
    reservedTitle: 'Espacio reservado para el emblema dorado oficial de NS Labz.in',
    reservedShort: 'Emblema',
    reservedHint: 'Espacio temporal reservado para el emblema dorado oficial de NS Labz.in hasta que se cargue.',
  },
  hero: {
    kicker: 'NS LABZ · India',
    subtitle:
      'Creamos aplicaciones digitales prácticas que ahorran tiempo, reducen el esfuerzo y resuelven problemas cotidianos, pensadas para personas de todo el mundo.',
    primaryCta: 'Explorar aplicaciones',
    secondaryCta: 'Ver categorías',
    imageAlt: 'Escritorio moderno de diseño de software con portátil, calibrador de latón y cuaderno',
    statCategoriesLabel: 'Categorías',
    statCategoriesDetail: 'Incluye WoodCut Pro',
    statLanguagesLabel: 'Idiomas',
    statLanguagesDetail: 'Con soporte RTL para árabe',
    statCadenceValue: '1 / mes',
    statCadenceLabel: 'Meta de lanzamientos',
    statCadenceDetail: 'Una app probada cada mes',
    statModerationLabel: 'Comentarios moderados',
    statModerationDetail: 'Revisados antes de publicar',
  },
  about: {
    kicker: 'Sobre NS LABZ',
    heading: 'Herramientas digitales prácticas para el trabajo diario y el aprendizaje.',
    lead:
      'NS LABZ desarrolla soluciones digitales prácticas que ayudan a ahorrar tiempo, reducir esfuerzo y resolver problemas cotidianos.',
    body:
      'Nuestro objetivo es acercar la tecnología útil a personas en todo el mundo: desde cálculos precisos de carpintería hasta apps seguras de aprendizaje infantil, proyectos con Arduino y guías de reparación. Cada aplicación se lanza únicamente tras ser probada.',
    imageAlt: 'Escuadra de carpintería de nogal y latón, placa microcontroladora y bloques educativos de madera',
    taglineLabel: 'Lema',
    founderLabel: 'Fundador',
    founderPlaceholder: 'Opcional — puede añadirse más adelante',
    principles: [
      {
        number: '01.',
        title: 'Utilidad real primero',
        description: 'Cada app resuelve una tarea concreta sin adornos ni complejidad innecesaria.',
      },
      {
        number: '02.',
        title: 'Lanzamientos mensuales probados',
        description: 'Planificamos publicar aproximadamente una nueva app por mes tras pruebas de calidad.',
      },
      {
        number: '03.',
        title: 'Accesible globalmente',
        description: 'Diseño adaptable a móviles y ordenadores en veinte idiomas, incluido árabe RTL.',
      },
      {
        number: '04.',
        title: 'Privacidad por diseño',
        description: 'Recopilamos solo lo necesario y nunca solicitamos datos personales directamente a niños.',
      },
    ],
  },
  categories: {
    kicker: 'Categorías de apps',
    heading: 'Áreas en las que estamos trabajando.',
    subtitle:
      'Explora cada categoría. Las aplicaciones en planificación o desarrollo se marcan claramente como «Próximamente».',
    exploreBtn: 'Explorar',
    childSafeNote: 'Solo comentarios de padres o tutores',
    plannedLabel: 'planificadas',
    releasedSingular: 'publicada',
    releasedPlural: 'publicadas',
    items: {
      'woodcut-pro': {
        name: 'WoodCut Pro',
        description: 'Herramientas dedicadas al cálculo de cortes en tableros, grosor de sierra y aprovechamiento de madera.',
      },
      'woodworking-calculators': {
        name: 'Carpintería y calculadoras de madera',
        description: 'Cálculo de volumen, pies tablares, ensambles y conversiones para el taller.',
      },
      'early-childhood': {
        name: 'Aprendizaje infantil temprano (1–5 años)',
        description: 'Aplicaciones tranquilas de descubrimiento inicial con acompañamiento de padres.',
      },
      'kids-learning': {
        name: 'Aprendizaje para niños (5–10 años)',
        description: 'Práctica guiada de matemáticas, lectura y lógica para estudiantes de primaria.',
      },
      'electronics-arduino': {
        name: 'Electrónica y proyectos Arduino',
        description: 'Guías de pines, códigos de resistencias, ley de Ohm y utilidades de circuito.',
      },
      'repair-troubleshooting': {
        name: 'Reparación y diagnóstico',
        description: 'Listas paso a paso para identificar fallas y mantener equipos del hogar.',
      },
      'remote-utility': {
        name: 'Aplicaciones remotas y utilidades',
        description: 'Herramientas ligeras y confiables para simplificar tareas diarias.',
      },
      'other-useful': {
        name: 'Otras aplicaciones útiles',
        description: 'Soluciones prácticas independientes para necesidades cotidianas variadas.',
      },
    },
  },
  apps: {
    kicker: 'Apps y soluciones',
    heading: 'Catálogo de aplicaciones y hoja de ruta.',
    subtitle:
      'Consulta funciones planificadas y estado actual. Los botones de abrir o descargar solo se muestran cuando existe un enlace real.',
    honestyNotice:
      'Todas las aplicaciones mostradas figuran como «Próximamente» mientras se desarrollan y prueban. No se incluyen enlaces falsos.',
    allCategories: 'Todas',
    searchPlaceholder: 'Buscar aplicaciones…',
    noResults: 'No hay aplicaciones que coincidan con tu filtro.',
    clearFilters: 'Mostrar todas',
    viewDetails: 'Ver detalles',
    comingSoon: 'Próximamente',
    comingSoonBtn: 'Próximamente — Aún no disponible',
    inTesting: 'En pruebas',
    released: 'Publicada',
    openApp: 'Abrir app',
    downloadApp: 'Descargar',
    versionLabel: 'Versión',
    releaseDateLabel: 'Fecha de lanzamiento',
    statusLabel: 'Estado',
    categoryLabel: 'Categoría',
    platformsLabel: 'Plataformas previstas',
    featuresHeading: 'Funciones planificadas',
    screenshotsHeading: 'Vistas previas y capturas',
    conceptLabel: 'Vista previa de desarrollo',
    noScreenshots: 'Las capturas se publicarán cuando finalicen las pruebas.',
    tba: 'Por anunciar',
    plannedVersion: 'Planificada',
    suggestFeature: 'Sugerir mejora',
    reportIssue: 'Reportar error',
    writeReview: 'Escribir reseña',
    reviewsHeading: 'Reseñas aprobadas',
    noApprovedReviews: 'Aún no hay reseñas públicas aprobadas.',
    closeModal: 'Cerrar',
    childFocusedNotice:
      'Aplicación enfocada en niños. NS LABZ no recopila datos personales directamente de menores; solo padres o tutores deben enviar comentarios.',
    shortDescriptions: {
      'app-woodcut-pro':
        'Planificador de listas de corte y optimizador de grosor de sierra para contrachapado, MDF y paneles de taller.',
      'app-room-planner':
        'Planifica fácilmente la distribución de habitaciones, la ubicación de muebles y las medidas desde tu navegador.',
      'app-timber-volume':
        'Estimador rápido de pies cúbicos, metros cúbicos y pies tablares para comprar y dimensionar madera.',
      'app-early-discovery':
        'Tarjetas tranquilas y sin distracciones para niños de 1 a 5 años, guiadas por padres y sin rastreo.',
      'app-kids-math-steps':
        'Prácticas de aritmética, tablas de multiplicar y lógica a tu propio ritmo para edades de 5 a 10 años.',
      'app-arduino-bench':
        'Herramienta de banco para bandas de color de resistencias, resistencias LED, ley de Ohm y pines de placas.',
      'app-repair-check':
        'Listas estructuradas para detectar fallos y recordatorios de seguridad para herramientas del hogar y taller.',
      'app-utility-toolbox':
        'Conversión de unidades sencilla, temporizador preciso y utilidades locales sin permisos innecesarios.',
    },
  },
  updates: {
    kicker: 'Últimas novedades',
    heading: 'Lanzamientos, mejoras y avisos.',
    subtitle: 'Consulta nuevas aplicaciones, funciones, correcciones y anuncios oficiales.',
    demoBanner: 'Las entradas iniciales están marcadas claramente como Contenido de demostración.',
    demoTag: 'Contenido de demostración',
    emptyState: 'Aún no hay novedades en esta categoría.',
    filters: {
      all: 'Todo',
      new_release: 'Lanzamientos',
      new_feature: 'Funciones',
      bug_fix: 'Correcciones',
      version_update: 'Versiones',
      announcement: 'Anuncios',
    },
  },
  feedback: {
    kicker: 'Comentarios y sugerencias',
    heading: 'Ayúdanos a crear herramientas útiles.',
    subtitle: 'Elige el formulario adecuado para enviar una reseña, reportar un error, proponer una idea o escribirnos.',
    moderationNotice:
      'Política de moderación: cada envío entra con estado PENDING y nunca se publica automáticamente sin aprobación del administrador.',
    tabs: {
      review: 'Reseñas de apps',
      bug: 'Reportar error',
      suggestion: 'Sugerencias',
      general: 'General',
    },
    fields: {
      selectApp: 'Aplicación',
      selectAppPlaceholder: 'Selecciona una aplicación',
      selectCategory: 'Categoría relacionada',
      generalOption: 'General / Sitio web',
      rating: 'Calificación',
      name: 'Tu nombre',
      guardianName: 'Nombre del padre, madre o tutor',
      email: 'Correo electrónico',
      emailOptional: 'Correo electrónico (opcional)',
      emailGuardianOptional: 'Correo del padre / tutor (opcional)',
      title: 'Título',
      reviewMessage: 'Tu reseña',
      bugMessage: '¿Qué ocurrió?',
      stepsToReproduce: 'Pasos para reproducir (opcional)',
      deviceInfo: 'Dispositivo y navegador (opcional)',
      appVersion: 'Versión de la app (opcional)',
      severity: 'Nivel de impacto',
      severityLow: 'Bajo',
      severityMedium: 'Medio',
      severityHigh: 'Alto',
      suggestionTitle: 'Título de la sugerencia',
      suggestionMessage: 'Describe tu idea y cómo ayuda',
      generalTopic: 'Tema',
      generalMessage: 'Mensaje',
    },
    childPrivacyHeading: 'Se requiere confirmación de padre, madre o tutor',
    childPrivacyBody:
      'El elemento seleccionado está orientado a niños. NS LABZ no recopila intencionalmente datos personales directamente de menores.',
    guardianCheckbox: 'Confirmo que soy padre, madre o tutor legal y no incluyo datos personales de un menor.',
    submitBtn: 'Enviar para revisión',
    statusPendingLabel: 'Estado: PENDING',
    confirmHeading: 'Envío recibido para revisión.',
    confirmBody: 'Gracias. Tu mensaje quedó registrado con estado PENDING y permanecerá privado hasta ser revisado.',
    confirmRef: 'Referencia',
    confirmStorageNote: 'Aviso de vista previa: aún no hay base de datos en la nube configurada; este registro se guarda solo en tu navegador.',
    submitAnother: 'Enviar otro mensaje',
    errors: {
      required: 'Este campo es obligatorio.',
      invalidEmail: 'Introduce un correo electrónico válido.',
      ratingRequired: 'Selecciona una calificación del 1 al 5.',
      guardianRequired: 'Se requiere confirmación del padre o tutor.',
      minLength: 'Escribe al menos 10 caracteres.',
    },
    publishedHeading: 'Reseñas publicadas',
    publishedEmpty: 'Todavía no hay reseñas públicas aprobadas.',
    starsOutOfFive: 'de 5',
  },
  contact: {
    kicker: 'Contacto',
    heading: 'Comunícate con NS LABZ.',
    subtitle: 'Escríbenos directamente por correo electrónico o prepara tu consulta con este formulario.',
    emailLabel: 'Correo oficial',
    copyEmail: 'Copiar',
    copied: 'Copiado',
    locationLabel: 'Origen',
    locationValue: 'India',
    deliveryNoticeTitle: 'Aviso sobre envío de correo',
    deliveryNoticeBody:
      'Las notificaciones automáticas por correo no están configuradas todavía. Este formulario guarda tu consulta en vista previa local; luego puedes enviarla desde tu app de correo a nslabz.india@gmail.com.',
    formName: 'Nombre completo',
    formEmail: 'Correo electrónico',
    formSubject: 'Asunto',
    formMessage: 'Mensaje',
    sendBtn: 'Registrar consulta',
    confirmHeading: 'Consulta validada y registrada.',
    confirmBody: 'No se envió un correo automático porque aún no hay un servicio externo conectado.',
    confirmRef: 'Referencia',
    openEmailClient: 'Enviar desde tu correo',
    sendAnother: 'Escribir otro mensaje',
  },
  legal: {
    privacyTitle: 'Política de privacidad',
    privacyUpdated: 'Última actualización: enero de 2027',
    termsTitle: 'Términos y condiciones',
    termsUpdated: 'Última actualización: enero de 2027',
    englishNotice: 'El texto legal completo se muestra en inglés para mayor precisión. Consultas: nslabz.india@gmail.com.',
  },
  footer: {
    navigationHeading: 'Explorar',
    legalHeading: 'Legal y acceso',
    emailHeading: 'Contacto directo',
    adminLink: 'Área de administración',
    backToTop: 'Volver arriba',
  },
  admin: {
    title: 'Área de administración',
    subtitle: 'Gestiona aplicaciones, versiones, categorías, novedades y comentarios pendientes.',
    notConfiguredTitle: 'La autenticación y la base en la nube aún no están configuradas',
    notConfiguredBody:
      'No existe ninguna contraseña incrustada en el frontend. Configura Firebase Authentication, Cloud Firestore y firestore.rules para habilitar el acceso seguro.',
    authorizedEmailLabel: 'Correo de administrador autorizado',
    providerSignInBtn: 'Iniciar sesión (requiere configuración)',
    openPreviewBtn: 'Abrir vista previa local',
    previewBanner: 'Vista previa local — no hay autenticación de servidor ni base de datos conectada.',
    exitPreviewBtn: 'Salir de vista previa',
  },
  roomPlannerModal: {
    aboutHeading: 'Acerca de',
    description:
      'Room Planner by NS LABZ es una herramienta gratuita basada en el navegador que ayuda a propietarios y carpinteros a planificar la distribución de habitaciones fácilmente antes de comprar muebles o iniciar renovaciones. Mide tu espacio, acomoda los muebles y comprueba el área de paso antes de decidir. Así evitas desperdiciar espacio y cometer errores, ahorrando tiempo, esfuerzo y dinero.',
    platformWeb: 'Web',
    previewHeading: 'Vistas previas y capturas',
    previewAlt:
      'Comparación de antes y después de la distribución de una habitación que muestra cómo reordenar los muebles libera el paso, aprovecha la luz natural y mejora la comodidad.',
    previewCaption:
      'Comparación antes y después — observa cómo una buena ubicación de los muebles mejora el espacio de paso, la comodidad y la circulación diaria.',
    featuresHeading: 'Funciones clave',
    features: [
      {
        number: '01',
        title: 'Planifica habitaciones nuevas y existentes',
        description:
          'Introduce las medidas exactas usando formato rectangular, en L o paredes personalizadas. Ubica puertas y ventanas con precisión para coincidir con tu habitación real.',
      },
      {
        number: '02',
        title: 'Organiza los muebles visualmente',
        description:
          'Arrastra, suelta y gira camas, armarios y mesas para ver cómo encajan. Comprueba el espacio para caminar y crea una distribución cómoda y práctica.',
      },
      {
        number: '03',
        title: 'Guarda y comparte tus planos',
        description:
          'Usa la aplicación directamente en el navegador de tu móvil u ordenador sin instalar programas. Guarda tu diseño o expórtalo para compartirlo con tu familia o carpintero.',
      },
    ],
    howToUseHeading: 'Cómo usar',
    steps: [
      {
        label: 'Paso 1',
        title: 'Introduce las medidas de la habitación',
        description:
          'Escribe el largo exacto, el ancho y la posición de puertas y ventanas.',
      },
      {
        label: 'Paso 2',
        title: 'Coloca tus muebles',
        description:
          'Añade muebles y mueve o gira cada pieza hasta que la habitación se sienta amplia y práctica.',
      },
      {
        label: 'Paso 3',
        title: 'Revisa y guarda tu plano',
        description:
          'Comprueba las medidas finales y el espacio de paso, y luego guarda o exporta tu plano.',
      },
    ],
  },
};

export const de: TranslationDictionary = {
  meta: {
    siteTitle: 'NS Labz.in',
    tagline: 'Kleine Ideen. Sinnvolle Lösungen. Ein besseres Morgen.',
    madeInIndia: 'Entwickelt in Indien.',
    copyright: '© 2027 NS Labz.in. Alle Rechte vorbehalten.',
  },
  nav: {
    home: 'Start',
    about: 'Über uns',
    apps: 'Apps',
    categories: 'Kategorien',
    updates: 'Updates',
    feedback: 'Feedback',
    contact: 'Kontakt',
    privacy: 'Datenschutz',
    terms: 'Nutzungsbedingungen',
    admin: 'Admin',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    languageLabel: 'Sprache wählen',
    backToSite: 'Zurück zur Website',
  },
  emblem: {
    reservedTitle: 'Platzhalter für das offizielle goldene NS Labz.in Emblem',
    reservedShort: 'Emblem',
    reservedHint: 'Vorübergehender Platzhalter bis zum Hochladen des offiziellen goldenen NS Labz.in Emblems.',
  },
  hero: {
    kicker: 'NS LABZ · Indien',
    subtitle:
      'Wir entwickeln praktische digitale Anwendungen, die Zeit sparen, Aufwand reduzieren und Alltagsprobleme lösen—klar, zuverlässig und weltweit zugänglich.',
    primaryCta: 'Apps entdecken',
    secondaryCta: 'Kategorien ansehen',
    imageAlt: 'Moderner Software-Design-Arbeitsplatz mit Laptop, Messing-Messschieber und Notizbuch',
    statCategoriesLabel: 'App-Kategorien',
    statCategoriesDetail: 'Inklusive WoodCut Pro',
    statLanguagesLabel: 'Sprachen',
    statLanguagesDetail: 'Mit arabischem RTL-Layout',
    statCadenceValue: '1 / Monat',
    statCadenceLabel: 'Release-Ziel',
    statCadenceDetail: 'Eine getestete App pro Monat',
    statModerationLabel: 'Moderiertes Feedback',
    statModerationDetail: 'Prüfung vor Veröffentlichung',
  },
  about: {
    kicker: 'Über NS LABZ',
    heading: 'Durchdachte digitale Werkzeuge für Alltag, Werkstatt und Lernen.',
    lead:
      'NS LABZ entwickelt praktische digitale Lösungen, die Menschen helfen, Zeit zu sparen, Aufwand zu verringern und tägliche Aufgaben zu lösen.',
    body:
      'Unser Ziel ist es, nützliche Technologie weltweit zugänglich zu machen—von präzisen Holzzuschnitt-Berechnungen über elternfreundliche Lern-Apps bis hin zu Arduino-Hilfen und Reparatur-Checklisten. Jede App wird erst nach sorgfältiger Prüfung veröffentlicht.',
    imageAlt: 'Holzwinkel mit Messing, Mikrocontroller-Platine und einfache Holzbausteine auf hellem Stein',
    taglineLabel: 'Leitgedanke',
    founderLabel: 'Gründer',
    founderPlaceholder: 'Optional — kann später ergänzt werden',
    principles: [
      {
        number: '01.',
        title: 'Praktischer Nutzen zuerst',
        description: 'Jede Anwendung konzentriert sich auf ein konkretes Problem ohne unnötigen Ballast.',
      },
      {
        number: '02.',
        title: 'Geprüfte monatliche Releases',
        description: 'Nach Tests planen wir etwa eine neue Anwendung pro Monat.',
      },
      {
        number: '03.',
        title: 'Weltweit nutzbar',
        description: 'Responsives Design auf allen Geräten und zwanzig Sprachen inklusive Arabisch (RTL).',
      },
      {
        number: '04.',
        title: 'Datensparsam gestaltet',
        description: 'Wir erfassen nur nötige Angaben und sammeln keine personenbezogenen Daten direkt von Kindern.',
      },
    ],
  },
  categories: {
    kicker: 'App-Kategorien',
    heading: 'Unsere Entwicklungsbereiche.',
    subtitle:
      'Entdecken Sie alle Bereiche. Geplante oder in Arbeit befindliche Apps sind offen als „Demnächst“ gekennzeichnet.',
    exploreBtn: 'Entdecken',
    childSafeNote: 'Feedback nur durch Eltern oder Erziehungsberechtigte',
    plannedLabel: 'geplant',
    releasedSingular: 'veröffentlicht',
    releasedPlural: 'veröffentlicht',
    items: {
      'woodcut-pro': {
        name: 'WoodCut Pro',
        description: 'Spezialisierte Holzzuschnitt-Rechner für Plattenplanung, Sägeblattbreite und Materialausnutzung.',
      },
      'woodworking-calculators': {
        name: 'Holzbearbeitung & Holzrechner',
        description: 'Holzvolumen, Einheitenumrechner und Maßhilfen für Werkstatt und Handwerk.',
      },
      'early-childhood': {
        name: 'Frühkindliches Lernen (1–5 Jahre)',
        description: 'Ruhige, elternbegleitete Lern-Apps für Kleinkinder.',
      },
      'kids-learning': {
        name: 'Lernen für Kinder (5–10 Jahre)',
        description: 'Übungs-Apps für Rechnen, Lesen und logisches Denken im Grundschulalter.',
      },
      'electronics-arduino': {
        name: 'Elektronik & Arduino-Projekte',
        description: 'Pinout-Übersichten, Widerstandsrechner und Schaltungshilfen.',
      },
      'repair-troubleshooting': {
        name: 'Reparatur & Fehlersuche',
        description: 'Strukturierte Schritt-für-Schritt-Checklisten für Wartung und Diagnose.',
      },
      'remote-utility': {
        name: 'Remote- & Dienstprogramme',
        description: 'Schlanke Alltagshelfer und zuverlässige Utility-Anwendungen.',
      },
      'other-useful': {
        name: 'Weitere nützliche Apps',
        description: 'Praktische Einzelanwendungen für vielfältige Alltagsaufgaben.',
      },
    },
  },
  apps: {
    kicker: 'Apps & Lösungen',
    heading: 'Anwendungskatalog und Roadmap.',
    subtitle:
      'Sehen Sie geplante Funktionen und den aktuellen Status. Download-Buttons erscheinen erst bei echten Ziel-Links.',
    honestyNotice:
      'Alle Einträge unten befinden sich in Vorbereitung und tragen den Status „Demnächst“. Es gibt keine vorgetäuschten Downloads.',
    allCategories: 'Alle',
    searchPlaceholder: 'Apps suchen…',
    noResults: 'Keine passenden Anwendungen gefunden.',
    clearFilters: 'Alle anzeigen',
    viewDetails: 'Details',
    comingSoon: 'Demnächst',
    comingSoonBtn: 'Demnächst — Noch nicht verfügbar',
    inTesting: 'Im Test',
    released: 'Veröffentlicht',
    openApp: 'App öffnen',
    downloadApp: 'Herunterladen',
    versionLabel: 'Version',
    releaseDateLabel: 'Veröffentlichung',
    statusLabel: 'Status',
    categoryLabel: 'Kategorie',
    platformsLabel: 'Zielplattformen',
    featuresHeading: 'Geplante Funktionen',
    screenshotsHeading: 'Vorschauen & Screenshots',
    conceptLabel: 'Entwicklungsvorschau',
    noScreenshots: 'Screenshots folgen, sobald Testversionen abgeschlossen sind.',
    tba: 'Wird bekannt gegeben',
    plannedVersion: 'Geplant',
    suggestFeature: 'Funktion vorschlagen',
    reportIssue: 'Fehler melden',
    writeReview: 'Bewertung schreiben',
    reviewsHeading: 'Freigegebene Bewertungen',
    noApprovedReviews: 'Noch keine freigegebenen öffentlichen Bewertungen.',
    closeModal: 'Schließen',
    childFocusedNotice:
      'App für Kinder. NS LABZ erhebt keine personenbezogenen Daten direkt von Kindern; bitte geben nur Eltern oder Erziehungsberechtigte Feedback ab.',
    shortDescriptions: {
      'app-woodcut-pro':
        'Zuschnittplaner und Sägeblatt-Optimierer für Sperrholz, MDF und Werkstattplatten.',
      'app-room-planner':
        'Planen Sie Raumaufteilungen, Möbelplatzierung und Raummaße übersichtlich direkt im Browser.',
      'app-timber-volume':
        'Schneller Rechner für Kubikfuß, Kubikmeter und Board-Feet beim Holzeinkauf und Zuschnitt.',
      'app-early-discovery':
        'Ruhige, ablenkungsfreie Lernkarten für Kinder von 1–5 Jahren mit Elternbegleitung und ohne Tracking.',
      'app-kids-math-steps':
        'Selbstbestimmte Rechen-, Einmaleins- und Logikübungen für Kinder von 5–10 Jahren.',
      'app-arduino-bench':
        'Werkbank-Helfer für Widerstandsfarbringe, LED-Vorwiderstände, Ohmsches Gesetz und Board-Pinouts.',
      'app-repair-check':
        'Strukturierte Fehlersuche-Checklisten und Sicherheitshinweise für Haushalts- und Werkstattgeräte.',
      'app-utility-toolbox':
        'Übersichtlicher Einheitenrechner, präziser Timer und lokale Hilfstools ohne unnötige Berechtigungen.',
    },
  },
  updates: {
    kicker: 'Aktuelle Updates',
    heading: 'Releases, Verbesserungen und Hinweise.',
    subtitle: 'Neuigkeiten zu App-Veröffentlichungen, Funktionen, Fehlerbehebungen und Ankündigungen.',
    demoBanner: 'Die ersten Einträge unten sind ausdrücklich als Demonstrationsinhalte gekennzeichnet.',
    demoTag: 'Demonstrationsinhalt',
    emptyState: 'In dieser Kategorie liegen noch keine Einträge vor.',
    filters: {
      all: 'Alle',
      new_release: 'Neue Apps',
      new_feature: 'Funktionen',
      bug_fix: 'Fehlerbehebungen',
      version_update: 'Versionen',
      announcement: 'Ankündigungen',
    },
  },
  feedback: {
    kicker: 'Feedback & Vorschläge',
    heading: 'Helfen Sie mit, bessere Tools zu gestalten.',
    subtitle: 'Wählen Sie das passende Formular für Bewertungen, Fehlerberichte, Vorschläge oder allgemeines Feedback.',
    moderationNotice:
      'Moderation: Jede Einsendung erhält den Status PENDING und wird niemals automatisch veröffentlicht.',
    tabs: {
      review: 'App-Bewertung',
      bug: 'Fehlerbericht',
      suggestion: 'Vorschläge',
      general: 'Allgemein',
    },
    fields: {
      selectApp: 'Anwendung',
      selectAppPlaceholder: 'Anwendung wählen',
      selectCategory: 'Kategorie',
      generalOption: 'Allgemein / Website',
      rating: 'Bewertung',
      name: 'Ihr Name',
      guardianName: 'Name eines Elternteils / Erziehungsberechtigten',
      email: 'E-Mail-Adresse',
      emailOptional: 'E-Mail-Adresse (optional)',
      emailGuardianOptional: 'E-Mail des Elternteils (optional)',
      title: 'Titel',
      reviewMessage: 'Ihre Bewertung',
      bugMessage: 'Was ist passiert?',
      stepsToReproduce: 'Schritte zur Nachstellung (optional)',
      deviceInfo: 'Gerät & Browser (optional)',
      appVersion: 'App-Version (optional)',
      severity: 'Auswirkung',
      severityLow: 'Gering',
      severityMedium: 'Mittel',
      severityHigh: 'Hoch',
      suggestionTitle: 'Titel des Vorschlags',
      suggestionMessage: 'Beschreiben Sie Ihre Idee',
      generalTopic: 'Thema',
      generalMessage: 'Nachricht',
    },
    childPrivacyHeading: 'Bestätigung durch Eltern erforderlich',
    childPrivacyBody:
      'Diese Auswahl richtet sich an Kinder. NS LABZ erhebt wissentlich keine personenbezogenen Daten direkt von Kindern.',
    guardianCheckbox: 'Ich bestätige, dass ich ein Elternteil oder Erziehungsberechtigter bin und keine Kinderdaten angebe.',
    submitBtn: 'Zur Prüfung senden',
    statusPendingLabel: 'Status: PENDING',
    confirmHeading: 'Einsendung zur Prüfung erhalten.',
    confirmBody: 'Vielen Dank. Ihr Eintrag wurde mit dem Status PENDING gespeichert und bleibt bis zur Freigabe privat.',
    confirmRef: 'Referenz-ID',
    confirmStorageNote: 'Vorschau-Hinweis: Ohne konfigurierte Cloud-Datenbank wird der Eintrag nur in diesem Browser gespeichert.',
    submitAnother: 'Weiteren Eintrag senden',
    errors: {
      required: 'Dieses Feld ist erforderlich.',
      invalidEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      ratingRequired: 'Bitte wählen Sie eine Bewertung von 1 bis 5.',
      guardianRequired: 'Bestätigung durch Eltern oder Erziehungsberechtigte erforderlich.',
      minLength: 'Bitte geben Sie mindestens 10 Zeichen ein.',
    },
    publishedHeading: 'Veröffentlichte Bewertungen',
    publishedEmpty: 'Es wurden noch keine öffentlichen Bewertungen freigegeben.',
    starsOutOfFive: 'von 5',
  },
  contact: {
    kicker: 'Kontakt',
    heading: 'Kontakt zu NS LABZ.',
    subtitle: 'Schreiben Sie uns direkt per E-Mail oder nutzen Sie das Kontaktformular.',
    emailLabel: 'Offizielle E-Mail',
    copyEmail: 'Kopieren',
    copied: 'Kopiert',
    locationLabel: 'Herkunft',
    locationValue: 'Indien',
    deliveryNoticeTitle: 'Hinweis zum E-Mail-Versand',
    deliveryNoticeBody:
      'Automatische E-Mail-Benachrichtigungen sind noch nicht konfiguriert. Das Formular speichert Ihre Anfrage lokal in dieser Vorschau—oder senden Sie direkt an nslabz.india@gmail.com.',
    formName: 'Vollständiger Name',
    formEmail: 'E-Mail-Adresse',
    formSubject: 'Betreff',
    formMessage: 'Nachricht',
    sendBtn: 'Anfrage erfassen',
    confirmHeading: 'Anfrage geprüft und erfasst.',
    confirmBody: 'Es wurde keine automatische E-Mail versendet, da noch kein externer Maildienst angebunden ist.',
    confirmRef: 'Referenz-ID',
    openEmailClient: 'Im E-Mail-Programm öffnen',
    sendAnother: 'Weitere Nachricht schreiben',
  },
  legal: {
    privacyTitle: 'Datenschutzerklärung',
    privacyUpdated: 'Zuletzt aktualisiert: Januar 2027',
    termsTitle: 'Nutzungsbedingungen',
    termsUpdated: 'Zuletzt aktualisiert: Januar 2027',
    englishNotice: 'Der vollständige Rechtstext steht unten aus Gründen der Genauigkeit auf Englisch. Kontakt: nslabz.india@gmail.com.',
  },
  footer: {
    navigationHeading: 'Navigation',
    legalHeading: 'Rechtliches & Zugang',
    emailHeading: 'Direktkontakt',
    adminLink: 'Admin-Bereich',
    backToTop: 'Nach oben',
  },
  admin: {
    title: 'Admin-Bereich',
    subtitle: 'Anwendungen, Versionen, Kategorien, Updates und offenes Feedback verwalten.',
    notConfiguredTitle: 'Live-Authentifizierung & Cloud-Datenbank noch nicht eingerichtet',
    notConfiguredBody:
      'Im Frontend-Code ist kein Admin-Passwort hinterlegt. Richten Sie Firebase Authentication, Cloud Firestore und firestore.rules ein, um den echten Schutz zu aktivieren.',
    authorizedEmailLabel: 'Autorisierte Admin-E-Mail',
    providerSignInBtn: 'Anmeldung (Einrichtung erforderlich)',
    openPreviewBtn: 'Lokale Vorschau öffnen',
    previewBanner: 'Lokale Browser-Vorschau — keine Server-Authentifizierung oder Cloud-Datenbank verbunden.',
    exitPreviewBtn: 'Vorschau beenden',
  },
  roomPlannerModal: {
    aboutHeading: 'Über die App',
    description:
      'Room Planner by NS LABZ ist ein kostenloses, browserbasiertes Raumplanungstool, mit dem Hausbesitzer und Tischler Raumaufteilungen einfach planen können, bevor sie Möbel kaufen oder Renovierungen starten. Messen Sie Ihren Raum aus, ordnen Sie Möbel an und prüfen Sie freie Gehwege vor wichtigen Entscheidungen. So vermeiden Sie verschenkten Platz und Planungsfehler und sparen Zeit, Mühe und Geld.',
    platformWeb: 'Web',
    previewHeading: 'Vorschauen & Screenshots',
    previewAlt:
      'Vorher-Nachher-Vergleich einer Raumaufteilung, der zeigt, wie das Umstellen der Möbel mehr Bewegungsfreiheit, Tageslicht und klare Laufwege schafft.',
    previewCaption:
      'Vorher-Nachher-Vergleich der Raumaufteilung — sehen Sie, wie eine durchdachte Möbelanordnung Gehwege, Komfort und Alltagstauglichkeit verbessert.',
    featuresHeading: 'Hauptfunktionen',
    features: [
      {
        number: '01',
        title: 'Neue und bestehende Räume planen',
        description:
          'Geben Sie genaue Raummaße mit Rechteck, L-Form oder freien Wänden ein. Positionieren Sie Türen und Fenster präzise entsprechend Ihrem tatsächlichen Raum.',
      },
      {
        number: '02',
        title: 'Möbel visuell anordnen',
        description:
          'Ziehen, platzieren und drehen Sie Betten, Schränke und Tische, um sofort zu sehen, wie sie passen. Prüfen Sie die Laufwege und gestalten Sie eine bequeme, praktische Aufteilung.',
      },
      {
        number: '03',
        title: 'Grundrisse speichern und teilen',
        description:
          'Nutzen Sie die Anwendung direkt im Mobil- oder Computer-Browser ohne Software-Installation. Speichern Sie Ihren Entwurf oder exportieren Sie ihn für Familie oder Tischler.',
      },
    ],
    howToUseHeading: 'So funktioniert’s',
    steps: [
      {
        label: 'Schritt 1',
        title: 'Raummaße eingeben',
        description:
          'Tragen Sie die genaue Länge, Breite sowie die Position von Türen und Fenstern ein.',
      },
      {
        label: 'Schritt 2',
        title: 'Möbel anordnen',
        description:
          'Fügen Sie Möbel hinzu und verschieben oder drehen Sie jedes Stück, bis der Raum offen und praktisch wirkt.',
      },
      {
        label: 'Schritt 3',
        title: 'Plan prüfen und speichern',
        description:
          'Kontrollieren Sie die Endmaße und Laufwege und speichern oder exportieren Sie anschließend Ihren Grundriss.',
      },
    ],
  },
};
