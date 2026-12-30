import { Language } from '../config/hotel';

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    rooms: string;
    services: string;
    destination: string;
    gallery: string;
    contact: string;
    inquire: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    slides: Array<{
      kicker: string;
      headline: string;
      subline: string;
      ctaPrimary: string;
      ctaSecondary: string;
      plate: 'hero-lagoon' | 'hero-architecture' | 'hero-dunes';
    }>;
    prevSlide: string;
    nextSlide: string;
    slideLabel: string;
    quickBar: {
      checkIn: string;
      checkOut: string;
      guests: string;
      submit: string;
      guestOption: string;
      guestsOption: string;
    };
  };
  intro: {
    kicker: string;
    title: string;
    p1: string;
    p2: string;
    highlights: Array<{ label: string; value: string }>;
    cta: string;
  };
  rooms: {
    kicker: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterRooms: string;
    filterSuites: string;
    rateNotice: string;
    viewDetails: string;
    inquireCategory: string;
    close: string;
    featuresTitle: string;
    verificationNote: string;
  };
  dining: {
    kicker: string;
    title: string;
    subtitle: string;
    items: Array<{
      plate: 'dining-restaurant' | 'dining-terrace';
      title: string;
      description: string;
      note: string;
    }>;
  };
  services: {
    kicker: string;
    title: string;
    subtitle: string;
    items: Array<{
      index: string;
      title: string;
      description: string;
    }>;
  };
  events: {
    kicker: string;
    title: string;
    description: string;
    capacityLabel: string;
    capacityValue: string;
    note: string;
    cta: string;
  };
  destination: {
    kicker: string;
    title: string;
    subtitle: string;
    cards: Array<{
      plate: 'dest-dune' | 'dest-lagoon' | 'dest-desert' | 'dest-atlantic';
      title: string;
      description: string;
      distanceNote: string;
    }>;
  };
  gallery: {
    kicker: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterHotel: string;
    filterRooms: string;
    filterDestination: string;
    close: string;
    prev: string;
    next: string;
    officialPendingLabel: string;
    destinationArtLabel: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    infoTitle: string;
    addressLabel: string;
    phoneLabel: string;
    faxLabel: string;
    emailLabel: string;
    emailUnconfirmedNote: string;
    coordinatesLabel: string;
    whatsappPendingNote: string;
    openInMaps: string;
    callNow: string;
    form: {
      title: string;
      disclaimer: string;
      fullName: string;
      fullNamePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      checkIn: string;
      checkOut: string;
      guests: string;
      roomPreference: string;
      roomAny: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      errors: {
        fullName: string;
        email: string;
        phone: string;
        dates: string;
        guests: string;
      };
      success: {
        title: string;
        body: string;
        referenceLabel: string;
        emailClientCta: string;
        newInquiryCta: string;
      };
    };
  };
  footer: {
    tagline: string;
    navTitle: string;
    contactTitle: string;
    languagesTitle: string;
    sourcesLink: string;
    copyright: string;
    templateAttribution: string;
  };
  sourcesModal: {
    title: string;
    subtitle: string;
    verifiedTitle: string;
    pendingTitle: string;
    assetsTitle: string;
    close: string;
    licenseNote: string;
  };
  plateBadges: {
    officialPending: string;
    destinationArt: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  fr: {
    meta: {
      title: 'Sahara Regency Dakhla – Hôtel à Dakhla, Maroc',
      description:
        "Découvrez l'Hôtel Sahara Regency sur l'Avenue El Oualaa à Dakhla, Maroc. Chambres et suites, restaurant, terrasse, bien-être et demandes de séjour.",
    },
    nav: {
      rooms: 'Chambres',
      services: 'Services',
      destination: 'Dakhla',
      gallery: 'Galerie',
      contact: 'Contact',
      inquire: 'Demande de séjour',
      menuOpen: 'Ouvrir le menu',
      menuClose: 'Fermer le menu',
    },
    hero: {
      slides: [
        {
          kicker: 'Avenue El Oualaa · Dakhla, Maroc',
          headline: 'L’hospitalité contemporaine entre désert et lagune',
          subline:
            'Situé au cœur de Dakhla, l’Hôtel Sahara Regency accueille voyageurs d’affaires et visiteurs de la péninsule saharienne dans un cadre serein de 82 chambres et suites.',
          ctaPrimary: 'Demander un séjour',
          ctaSecondary: 'Explorer les chambres',
          plate: 'hero-lagoon',
        },
        {
          kicker: 'Architecture & Confort · Dakhla',
          headline: 'Un port d’attache apaisant sur la côte atlantique',
          subline:
            'Inspiré par la sobriété des dunes et le raffinement de l’accueil marocain, l’établissement relie facilement le centre-ville, l’aéroport et les paysages de la baie.',
          ctaPrimary: 'Demander un séjour',
          ctaSecondary: 'Découvrir les services',
          plate: 'hero-architecture',
        },
        {
          kicker: 'Destination Dakhla · Sahara Atlantique',
          headline: 'À la croisée de la Dune Blanche et de l’océan',
          subline:
            'Point de départ idéal vers la lagune, les excursions sahariennes et les panoramas uniques du sud marocain.',
          ctaPrimary: 'Demander un séjour',
          ctaSecondary: 'Explorer Dakhla',
          plate: 'hero-dunes',
        },
      ],
      prevSlide: 'Diapositive précédente',
      nextSlide: 'Diapositive suivante',
      slideLabel: 'Diapositive',
      quickBar: {
        checkIn: 'Arrivée',
        checkOut: 'Départ',
        guests: 'Voyageurs',
        submit: 'Préparer une demande',
        guestOption: '1 voyageur',
        guestsOption: 'voyageurs',
      },
    },
    intro: {
      kicker: 'L’Hôtel',
      title: 'Une adresse reconnue au cœur de Dakhla',
      p1: 'Implanté sur l’Avenue El Oualaa, l’Hôtel Sahara Regency s’inscrit dans la tradition de l’hospitalité marocaine du sud : calme, accueil attentif et accès direct aux principaux axes de la ville.',
      p2: 'Conçu pour accueillir séjours individuels, déplacements professionnels et découvertes en groupe, l’établissement réunit hébergement climatisé, espaces de restauration, terrasse en toiture et organisation d’excursions locales.',
      highlights: [
        { label: 'Capacité annoncée', value: '82 clés' },
        { label: 'Emplacement', value: 'Avenue El Oualaa' },
        { label: 'Salle de réunion', value: '~100 pers.' },
        { label: 'Latitude / Longitude', value: '23.70° N · 15.93° W' },
      ],
      cta: 'Contacter la réception',
    },
    rooms: {
      kicker: 'Hébergement',
      title: 'Chambres et Suites',
      subtitle:
        'Catégories répertoriées dans les annuaires hôteliers publics. Les tarifs, disponibilités et aménagements exacts sont confirmés directement sur demande auprès de l’établissement.',
      filterAll: 'Toutes les catégories',
      filterRooms: 'Chambres',
      filterSuites: 'Suites',
      rateNotice: 'Tarif sur demande · confirmation directe',
      viewDetails: 'Voir les détails',
      inquireCategory: 'Demander cette catégorie',
      close: 'Fermer',
      featuresTitle: 'Équipements mentionnés',
      verificationNote:
        'Les photographies officielles des chambres, superficies exactes en m² et politiques de réservation seront intégrées après validation par la direction de l’hôtel.',
    },
    dining: {
      kicker: 'Restauration',
      title: 'Saveurs locales et moments de détente',
      subtitle:
        'Les espaces de restauration ci-dessous sont mentionnés dans plusieurs guides touristiques consacrés à l’établissement. Les cartes et horaires restent à confirmer par la direction.',
      items: [
        {
          plate: 'dining-restaurant',
          title: 'Restaurant de l’hôtel',
          description:
            'Cuisine marocaine et internationale mettant en valeur les produits de la mer et les saveurs régionales dans une salle conviviale.',
          note: 'Horaires et carte à confirmer',
        },
        {
          plate: 'dining-terrace',
          title: 'Bar terrasse & Salon de thé',
          description:
            'Espace panoramique sur la terrasse et salon de thé calme pour prolonger la journée face à la lumière de Dakhla.',
          note: 'Service et accès à confirmer',
        },
      ],
    },
    services: {
      kicker: 'Équipements & Services',
      title: 'Confort et services au quotidien',
      subtitle:
        'Synthèse des équipements et prestations couramment associés à l’Hôtel Sahara Regency dans les sources publiques.',
      items: [
        {
          index: '01.',
          title: 'Piscine extérieure en terrasse',
          description: 'Bassin situé sur le toit-terrasse offrant un espace de repos et une vue dégagée sur la ville et les environs.',
        },
        {
          index: '02.',
          title: 'Bien-être, sauna & fitness',
          description: 'Espace détente avec sauna traditionnel, soins/massages et salle de remise en forme (horaires sur confirmation).',
        },
        {
          index: '03.',
          title: 'Connectivité & stationnement',
          description: 'Accès Wi-Fi dans l’établissement, ascenseur et parking sur place pour faciliter les séjours professionnels.',
        },
        {
          index: '04.',
          title: 'Services pratiques',
          description: 'Blanchisserie, service de change et boutiques locales signalés au sein ou à proximité immédiate de l’hôtel.',
        },
        {
          index: '05.',
          title: 'Accompagnement excursions',
          description: 'Organisation sur demande de sorties 4x4 dans le désert, découverte de la lagune et activités nautiques.',
        },
        {
          index: '06.',
          title: 'Accueil groupes & affaires',
          description: 'Espace modulable pour réunions, séminaires et délégations de passage dans la région Dakhla-Oued Ed-Dahab.',
        },
      ],
    },
    events: {
      kicker: 'Réunions & Événements',
      title: 'Un cadre sobre pour vos séminaires à Dakhla',
      description:
        'Les répertoires professionnels mentionnent une salle de conférence et des espaces de réunion adaptés aux rencontres institutionnelles, formations et événements d’entreprise.',
      capacityLabel: 'Capacité indicative (annuaires)',
      capacityValue: 'Jusqu’à env. 100 personnes',
      note: 'Dispositions (théâtre, U, cocktail), équipements audiovisuels et offres pauses/déjeuners confirmés sur devis par l’hôtel.',
      cta: 'Demander un devis événementiel',
    },
    destination: {
      kicker: 'Destination Dakhla',
      title: 'Entre lagune turquoise et horizon saharien',
      subtitle:
        'Visuels éditoriaux évoquant la destination Dakhla uniquement — distincts des photographies officielles de l’hôtel.',
      cards: [
        {
          plate: 'dest-dune',
          title: 'La Dune Blanche',
          description:
            'Formation naturelle emblématique qui plonge dans les eaux calmes de la lagune de Dakhla.',
          distanceNote: 'Excursion incontournable de la baie',
        },
        {
          plate: 'dest-lagoon',
          title: 'Lagune & sports de glisse',
          description:
            'Plan d’eau renommé à l’international pour le kitesurf, la voile et l’observation des oiseaux côtiers.',
          distanceNote: 'À proximité de la péninsule',
        },
        {
          plate: 'dest-desert',
          title: 'Désert & pistes sahariennes',
          description:
            'Sorties guidées en 4x4 entre regs dorés, reliefs minéraux et bivouacs traditionnels du sud.',
          distanceNote: 'Excursions organisées sur demande',
        },
        {
          plate: 'dest-atlantic',
          title: 'Littoral atlantique',
          description:
            'Falaises côtières, plages sauvages et découvertes ostréicoles qui font la singularité de Dakhla.',
          distanceNote: 'Côte ouest de la péninsule',
        },
      ],
    },
    gallery: {
      kicker: 'Galerie',
      title: 'Aperçu visuel & repères',
      subtitle:
        'Des visuels concept haute résolution illustrent l’atmosphère du projet pour la présentation à la direction. Ils seront remplacés par les photographies officielles de l’hôtel avant mise en ligne.',
      filterAll: 'Tout',
      filterHotel: 'Hôtel',
      filterRooms: 'Chambres',
      filterDestination: 'Dakhla',
      close: 'Fermer la galerie',
      prev: 'Image précédente',
      next: 'Image suivante',
      officialPendingLabel: 'Visuel concept · photo officielle à intégrer',
      destinationArtLabel: 'Visuel destination Dakhla',
    },
    contact: {
      kicker: 'Réservation & Contact',
      title: 'Envoyer une demande de séjour',
      subtitle:
        'Ce formulaire transmet une demande d’information et de disponibilité. Il ne constitue pas une réservation confirmée et ne prélève aucun paiement.',
      infoTitle: 'Coordonnées & accès',
      addressLabel: 'Adresse',
      phoneLabel: 'Téléphone',
      faxLabel: 'Fax',
      emailLabel: 'E-mail (annuaire)',
      emailUnconfirmedNote: 'À confirmer avec la direction avant mise en ligne finale',
      coordinatesLabel: 'Coordonnées GPS',
      whatsappPendingNote:
        'Contact WhatsApp volontairement masqué jusqu’à confirmation d’un numéro officiel vérifié par l’hôtel.',
      openInMaps: 'Ouvrir dans Google Maps',
      callNow: 'Appeler la réception',
      form: {
        title: 'Formulaire de demande',
        disclaimer:
          'Aucune confirmation automatique : l’équipe de l’hôtel répond selon la disponibilité réelle et communique les conditions et tarifs officiels.',
        fullName: 'Nom complet',
        fullNamePlaceholder: 'Ex. Karim Benali',
        email: 'Adresse e-mail',
        emailPlaceholder: 'nom@exemple.com',
        phone: 'Téléphone',
        phonePlaceholder: '+212 6 00 00 00 00',
        checkIn: 'Arrivée souhaitée',
        checkOut: 'Départ souhaité',
        guests: 'Nombre de voyageurs',
        roomPreference: 'Catégorie souhaitée',
        roomAny: 'Indifférent / À conseiller',
        message: 'Message ou besoins particuliers',
        messagePlaceholder: 'Précisez vos horaires d’arrivée, demandes de groupe, transfert aéroport...',
        submit: 'Préparer ma demande de séjour',
        submitting: 'Validation en cours…',
        errors: {
          fullName: 'Veuillez indiquer votre nom complet (min. 2 caractères).',
          email: 'Veuillez saisir une adresse e-mail valide.',
          phone: 'Veuillez saisir un numéro de téléphone valide.',
          dates: 'La date de départ doit être postérieure à la date d’arrivée.',
          guests: 'Veuillez sélectionner entre 1 et 20 voyageurs.',
        },
        success: {
          title: 'Demande préparée — en attente de confirmation hôtelière',
          body: 'Attention : cette demande n’est pas une réservation confirmée. Dans cette version de démonstration, aucun serveur de messagerie n’est encore raccordé. Vous pouvez transmettre votre récapitulatif directement par e-mail ou appeler la réception au +212 5289-31666.',
          referenceLabel: 'Référence de brouillon',
          emailClientCta: 'Ouvrir dans ma messagerie',
          newInquiryCta: 'Modifier ou créer une autre demande',
        },
      },
    },
    footer: {
      tagline:
        'Hôtel sur l’Avenue El Oualaa à Dakhla — hospitalité marocaine contemporaine entre lagune et désert.',
      navTitle: 'Navigation',
      contactTitle: 'Contact',
      languagesTitle: 'Langues',
      sourcesLink: 'Sources visuelles & audit des données',
      copyright: 'Sahara Regency Dakhla. Maquette de présentation MVP.',
      templateAttribution: 'Structure inspirée du modèle Sona (Colorlib, CC BY 3.0).',
    },
    sourcesModal: {
      title: 'Audit des données & sources visuelles',
      subtitle:
        'Transparence documentaire pour la présentation à la direction de l’Hôtel Sahara Regency.',
      verifiedTitle: 'Informations issues d’annuaires publics',
      pendingTitle: 'Éléments à confirmer avant mise en production',
      assetsTitle: 'Références destination Dakhla (Wikimedia Commons)',
      close: 'Fermer',
      licenseNote:
        'Note de licence : l’archive initiale fournie correspond au modèle Sona de Colorlib (CC BY 3.0). L’attribution doit rester visible sauf acquisition d’une licence commerciale.',
    },
    plateBadges: {
      officialPending: 'Photo officielle requise',
      destinationArt: 'Destination Dakhla',
    },
  },
  en: {
    meta: {
      title: 'Sahara Regency Dakhla – Hotel in Dakhla, Morocco',
      description:
        'Discover Hotel Sahara Regency on Avenue El Oualaa in Dakhla, Morocco. Rooms and suites, dining, rooftop terrace, wellness, and reservation inquiries.',
    },
    nav: {
      rooms: 'Rooms',
      services: 'Services',
      destination: 'Dakhla',
      gallery: 'Gallery',
      contact: 'Contact',
      inquire: 'Stay Inquiry',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      slides: [
        {
          kicker: 'Avenue El Oualaa · Dakhla, Morocco',
          headline: 'Contemporary hospitality between desert and lagoon',
          subline:
            'Located in central Dakhla, Hotel Sahara Regency welcomes business and leisure travelers to the Saharan peninsula with 82 rooms and suites.',
          ctaPrimary: 'Request a Stay',
          ctaSecondary: 'Explore Rooms',
          plate: 'hero-lagoon',
        },
        {
          kicker: 'Architecture & Calm · Dakhla',
          headline: 'A serene home base on the Atlantic coast',
          subline:
            'Inspired by the restraint of the dunes and Moroccan hospitality, the hotel connects easily to the city center, airport, and bay.',
          ctaPrimary: 'Request a Stay',
          ctaSecondary: 'Discover Services',
          plate: 'hero-architecture',
        },
        {
          kicker: 'Destination Dakhla · Atlantic Sahara',
          headline: 'Where the White Dune meets the Atlantic horizon',
          subline:
            'An ideal starting point toward Dakhla Lagoon, desert excursions, and the coastal landscapes of southern Morocco.',
          ctaPrimary: 'Request a Stay',
          ctaSecondary: 'Explore Dakhla',
          plate: 'hero-dunes',
        },
      ],
      prevSlide: 'Previous slide',
      nextSlide: 'Next slide',
      slideLabel: 'Slide',
      quickBar: {
        checkIn: 'Check-in',
        checkOut: 'Check-out',
        guests: 'Guests',
        submit: 'Prepare Inquiry',
        guestOption: '1 guest',
        guestsOption: 'guests',
      },
    },
    intro: {
      kicker: 'The Hotel',
      title: 'An established address in central Dakhla',
      p1: 'Set on Avenue El Oualaa, Hotel Sahara Regency reflects the calm character of southern Moroccan hospitality, pairing attentive service with convenient access across the city.',
      p2: 'Suited to individual travelers, corporate visits, and small groups, the property brings together air-conditioned accommodations, dining spaces, a rooftop terrace, and local excursion assistance.',
      highlights: [
        { label: 'Listed capacity', value: '82 keys' },
        { label: 'Location', value: 'Avenue El Oualaa' },
        { label: 'Meeting space', value: '~100 guests' },
        { label: 'Coordinates', value: '23.70° N · 15.93° W' },
      ],
      cta: 'Contact Reception',
    },
    rooms: {
      kicker: 'Accommodation',
      title: 'Rooms & Suites',
      subtitle:
        'Categories referenced across public hospitality directories. Exact rates, availability, and specifications are confirmed directly upon inquiry.',
      filterAll: 'All categories',
      filterRooms: 'Rooms',
      filterSuites: 'Suites',
      rateNotice: 'Rate upon request · direct confirmation',
      viewDetails: 'View details',
      inquireCategory: 'Inquire about this category',
      close: 'Close',
      featuresTitle: 'Listed features',
      verificationNote:
        'Official room photography, verified floor areas (m²), and reservation policies will be published following confirmation by hotel management.',
    },
    dining: {
      kicker: 'Dining',
      title: 'Local flavors and quiet moments',
      subtitle:
        'The dining venues below appear in multiple public travel guides covering the hotel. Menus and opening hours remain to be confirmed by management.',
      items: [
        {
          plate: 'dining-restaurant',
          title: 'Hotel Restaurant',
          description:
            'Moroccan and international cuisine highlighting regional produce and fresh seafood in a welcoming setting.',
          note: 'Hours and menu to be confirmed',
        },
        {
          plate: 'dining-terrace',
          title: 'Terrace Bar & Tea Room',
          description:
            'An elevated terrace bar and quiet Moroccan tea room suited for relaxing at the end of the day in Dakhla.',
          note: 'Service hours to be confirmed',
        },
      ],
    },
    services: {
      kicker: 'Facilities & Services',
      title: 'Everyday comfort and guest services',
      subtitle:
        'Overview of amenities and services commonly associated with Hotel Sahara Regency across public listings.',
      items: [
        {
          index: '01.',
          title: 'Rooftop outdoor pool',
          description: 'Terrace-level swimming pool overlooking the city and the wide Dakhla horizon.',
        },
        {
          index: '02.',
          title: 'Wellness, sauna & fitness',
          description: 'Relaxation spaces including a traditional sauna, massage rooms, and a fitness area (schedules to confirm).',
        },
        {
          index: '03.',
          title: 'Wi-Fi & on-site parking',
          description: 'Wireless internet access, elevator service, and parking facilities supporting business and road travelers.',
        },
        {
          index: '04.',
          title: 'Guest essentials',
          description: 'Laundry service, currency exchange, and on-site or nearby souvenir shops noted in travel guides.',
        },
        {
          index: '05.',
          title: 'Excursion coordination',
          description: 'Assistance arranging desert 4x4 tours, lagoon trips, and local watersports upon request.',
        },
        {
          index: '06.',
          title: 'Business & group hosting',
          description: 'Functional space suited for corporate meetings, seminars, and visiting delegations in Dakhla.',
        },
      ],
    },
    events: {
      kicker: 'Meetings & Events',
      title: 'A composed venue for gatherings in Dakhla',
      description:
        'Business event directories list meeting and conference facilities accommodating institutional gatherings, workshops, and corporate stays.',
      capacityLabel: 'Indicative capacity (directories)',
      capacityValue: 'Up to approx. 100 guests',
      note: 'Seating layouts (theater, U-shape, reception), audiovisual setup, and catering options are confirmed directly by the hotel.',
      cta: 'Request an Event Quote',
    },
    destination: {
      kicker: 'Destination Dakhla',
      title: 'Between turquoise lagoon and Saharan dunes',
      subtitle:
        'Editorial destination artwork representing Dakhla only — distinct from official hotel photography.',
      cards: [
        {
          plate: 'dest-dune',
          title: 'The White Dune',
          description:
            'A signature natural sandbar rising directly out of the calm waters of Dakhla Lagoon.',
          distanceNote: 'Iconic bay excursion',
        },
        {
          plate: 'dest-lagoon',
          title: 'Lagoon & watersports',
          description:
            'An internationally recognized stretch of water for kitesurfing, sailing, and coastal birdlife.',
          distanceNote: 'Along the Dakhla peninsula',
        },
        {
          plate: 'dest-desert',
          title: 'Desert & 4x4 trails',
          description:
            'Guided overland journeys across golden flats, desert cliffs, and traditional southern camps.',
          distanceNote: 'Tours arranged on request',
        },
        {
          plate: 'dest-atlantic',
          title: 'Atlantic shoreline',
          description:
            'Dramatic coastal cliffs, open beaches, and local oyster farms shaping Dakhla’s identity.',
          distanceNote: 'Western edge of the peninsula',
        },
      ],
    },
    gallery: {
      kicker: 'Gallery',
      title: 'Visual overview & asset slots',
      subtitle:
        'High-resolution concept visuals illustrate the redesign direction for management review. Replace hotel slots with official property photography prior to launch.',
      filterAll: 'All',
      filterHotel: 'Hotel',
      filterRooms: 'Rooms',
      filterDestination: 'Dakhla',
      close: 'Close gallery',
      prev: 'Previous image',
      next: 'Next image',
      officialPendingLabel: 'Concept visual · official photo pending',
      destinationArtLabel: 'Dakhla destination visual',
    },
    contact: {
      kicker: 'Reservations & Contact',
      title: 'Send a stay inquiry',
      subtitle:
        'This form prepares an availability and information request. It does not confirm a reservation or process payments.',
      infoTitle: 'Contact & location',
      addressLabel: 'Address',
      phoneLabel: 'Phone',
      faxLabel: 'Fax',
      emailLabel: 'Email (directory)',
      emailUnconfirmedNote: 'To be confirmed with management prior to launch',
      coordinatesLabel: 'GPS Coordinates',
      whatsappPendingNote:
        'WhatsApp link intentionally omitted until an official verified number is provided by the hotel.',
      openInMaps: 'Open in Google Maps',
      callNow: 'Call Reception',
      form: {
        title: 'Inquiry form',
        disclaimer:
          'No automatic confirmation: hotel staff respond based on actual room availability and share official rates and policies.',
        fullName: 'Full name',
        fullNamePlaceholder: 'e.g. Nadia Mansouri',
        email: 'Email address',
        emailPlaceholder: 'name@example.com',
        phone: 'Phone number',
        phonePlaceholder: '+212 6 00 00 00 00',
        checkIn: 'Preferred check-in',
        checkOut: 'Preferred check-out',
        guests: 'Number of guests',
        roomPreference: 'Preferred category',
        roomAny: 'No preference / Advise me',
        message: 'Message or special requests',
        messagePlaceholder: 'Share arrival times, group details, or transfer needs...',
        submit: 'Prepare Stay Inquiry',
        submitting: 'Validating…',
        errors: {
          fullName: 'Please enter your full name (at least 2 characters).',
          email: 'Please enter a valid email address.',
          phone: 'Please enter a valid phone number.',
          dates: 'Check-out date must be after check-in date.',
          guests: 'Please select between 1 and 20 guests.',
        },
        success: {
          title: 'Inquiry prepared — pending hotel confirmation',
          body: 'Please note: this is not a confirmed booking. In this MVP demonstration, no live backend mail server is connected yet. You may forward your prepared summary via your email client or call reception at +212 5289-31666.',
          referenceLabel: 'Draft reference',
          emailClientCta: 'Open in email client',
          newInquiryCta: 'Edit or submit another inquiry',
        },
      },
    },
    footer: {
      tagline:
        'Hotel on Avenue El Oualaa in Dakhla — contemporary Moroccan hospitality between lagoon and desert.',
      navTitle: 'Navigation',
      contactTitle: 'Contact',
      languagesTitle: 'Languages',
      sourcesLink: 'Visual sources & data audit',
      copyright: 'Sahara Regency Dakhla. MVP presentation build.',
      templateAttribution: 'Layout architecture adapted from Sona (Colorlib, CC BY 3.0).',
    },
    sourcesModal: {
      title: 'Data audit & visual sources',
      subtitle:
        'Documentation prepared for transparency during review by Sahara Regency management.',
      verifiedTitle: 'Public directory details',
      pendingTitle: 'Items requiring hotel confirmation before launch',
      assetsTitle: 'Dakhla destination references (Wikimedia Commons)',
      close: 'Close',
      licenseNote:
        'License notice: the starter HTML files provided originate from Colorlib’s Sona template (CC BY 3.0). Attribution must remain unless a commercial license is purchased.',
    },
    plateBadges: {
      officialPending: 'Official photo required',
      destinationArt: 'Destination Dakhla',
    },
  },
  ar: {
    meta: {
      title: 'صحراء ريجنسي الداخلة – فندق في الداخلة، المغرب',
      description:
        'اكتشف فندق صحراء ريجنسي في شارع الولاء بمدينة الداخلة، المغرب. غرف وأجنحة، مطعم، شرفة، مساحة استجمام وطلبات الإقامة.',
    },
    nav: {
      rooms: 'الغرف',
      services: 'الخدمات',
      destination: 'الداخلة',
      gallery: 'المعرض',
      contact: 'اتصل بنا',
      inquire: 'طلب إقامة',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
    },
    hero: {
      slides: [
        {
          kicker: 'شارع الولاء · الداخلة، المغرب',
          headline: 'ضيافة مغربية معاصرة بين الصحراء والبحيرة',
          subline:
            'يقع فندق صحراء ريجنسي في قلب الداخلة، ويستقبل المسافرين لرجال الأعمال والسياحة في شبه الجزيرة الصحراوية عبر 82 غرفة وجناحاً.',
          ctaPrimary: 'إرسال طلب إقامة',
          ctaSecondary: 'استعراض الغرف',
          plate: 'hero-lagoon',
        },
        {
          kicker: 'عمارة وهدوء · الداخلة',
          headline: 'ملاذ هادئ على الساحل الأطلسي للجنوب المغربي',
          subline:
            'بتصميم يستحضر صفاء الكثبان وكرم الضيافة المغربية، يتيح الفندق وصولاً سهلاً إلى وسط المدينة والمطار وشواطئ الخليج.',
          ctaPrimary: 'إرسال طلب إقامة',
          ctaSecondary: 'اكتشف الخدمات',
          plate: 'hero-architecture',
        },
        {
          kicker: 'وجهة الداخلة · الصحراء الأطلسية',
          headline: 'عند التقاء الكثبان البيضاء بأفق المحيط الأطلسي',
          subline:
            'نقطة انطلاق مثالية لاستكشاف بحيرة الداخلة والرحلات الصحراوية والمناظر الفريدة في جنوب المغرب.',
          ctaPrimary: 'إرسال طلب إقامة',
          ctaSecondary: 'استكشف الداخلة',
          plate: 'hero-dunes',
        },
      ],
      prevSlide: 'الشريحة السابقة',
      nextSlide: 'الشريحة التالية',
      slideLabel: 'شريحة',
      quickBar: {
        checkIn: 'الوصول',
        checkOut: 'المغادرة',
        guests: 'النزلاء',
        submit: 'إعداد طلب إقامة',
        guestOption: 'نزيل واحد',
        guestsOption: 'نزلاء',
      },
    },
    intro: {
      kicker: 'الفندق',
      title: 'عنوان معروف في قلب مدينة الداخلة',
      p1: 'يقع فندق صحراء ريجنسي على شارع الولاء، ويجسّد تقاليد الضيافة المغربية الجنوبية في أجواء هادئة مع وصول مباشر إلى أهم محاور المدينة.',
      p2: 'يستقبل الفندق الأفراد والوفود ومهام العمل، ويجمع بين الغرف المكيفة وفضاءات الإطعام والشرفة العلوية وتنظيم الرحلات الاستكشافية.',
      highlights: [
        { label: 'السعة المسجلة', value: '82 غرفة وجناحاً' },
        { label: 'الموقع', value: 'شارع الولاء' },
        { label: 'قاعة الاجتماعات', value: 'نحو 100 شخص' },
        { label: 'الإحداثيات', value: '23.70° N · 15.93° W' },
      ],
      cta: 'التواصل مع الاستقبال',
    },
    rooms: {
      kicker: 'الإقامة',
      title: 'الغرف والأجنحة',
      subtitle:
        'فئات الإقامة المذكورة في الأدلة الفندقية العامة. يتم تأكيد الأسعار والتوفر والمواصفات الدقيقة مباشرة عند إرسال الطلب.',
      filterAll: 'جميع الفئات',
      filterRooms: 'الغرف',
      filterSuites: 'الأجنحة',
      rateNotice: 'السعر عند الطلب · تأكيد مباشر',
      viewDetails: 'عرض التفاصيل',
      inquireCategory: 'طلب هذه الفئة',
      close: 'إغلاق',
      featuresTitle: 'التجهيزات المذكورة',
      verificationNote:
        'سيتم إدراج الصور الرسمية للغرف والمساحات الدقيقة بالمتر المربع وشروط الحجز فور مصادقة إدارة الفندق.',
    },
    dining: {
      kicker: 'المطعم وفضاءات الاستراحة',
      title: 'نكهات محلية ولحظات هادئة',
      subtitle:
        'الفضاءات التالية واردة في عدة أدلة سياحية عن الفندق. تبقى قوائم الطعام وأوقات العمل قيد التأكيد الرسمي من الإدارة.',
      items: [
        {
          plate: 'dining-restaurant',
          title: 'مطعم الفندق',
          description:
            'مأكولات مغربية وعالمية تبرز خيرات البحر والنكهات المحلية في أجواء مريحة ومضيافة.',
          note: 'الأوقات والقائمة قيد التأكيد',
        },
        {
          plate: 'dining-terrace',
          title: 'شرفة وصالون الشاي',
          description:
            'فضاء مرتفع في الشرفة وصالون شاي هادئ للاستمتاع بأمسيات الداخلة وأضوائها الساحلية.',
          note: 'مواعيد الخدمة قيد التأكيد',
        },
      ],
    },
    services: {
      kicker: 'المرافق والخدمات',
      title: 'راحة وخدمات يومية متكاملة',
      subtitle:
        'ملخص للمرافق والخدمات المرتبطة بفندق صحراء ريجنسي في المصادر والأدلة العامة.',
      items: [
        {
          index: '01.',
          title: 'مسبح خارجي في الشرفة العلوية',
          description: 'مسبح على السطح يتيح لحظات استرخاء مع إطلالة مفتوحة على المدينة والمناطق المحيطة.',
        },
        {
          index: '02.',
          title: 'الاستجمام والساونا واللياقة',
          description: 'فضاءات للراحة تضم ساونا تقليدية وغرف تدليك وقاعة لياقة بدنية (الأوقات قيد التأكيد).',
        },
        {
          index: '03.',
          title: 'الإنترنت وموقف السيارات',
          description: 'خدمة واي فاي، مصعد، وموقف سيارات في الموقع لتسهيل تنقلات الضيوف والزوار.',
        },
        {
          index: '04.',
          title: 'خدمات الضيوف',
          description: 'خدمة غسيل الملابس، الصرف، ومتاجر قريبة أو داخل الفندق كما تذكر الأدلة السياحية.',
        },
        {
          index: '05.',
          title: 'تنظيم الرحلات والأنشطة',
          description: 'مساعدة في ترتيب جولات رباعية الدفع في الصحراء، زيارات للبحيرة وأنشطة بحرية عند الطلب.',
        },
        {
          index: '06.',
          title: 'استقبال الأعمال والمجموعات',
          description: 'مساحة مناسبة للاجتماعات المهنية والندوات والوفود الزائرة لجهة الداخلة وادي الذهب.',
        },
      ],
    },
    events: {
      kicker: 'الاجتماعات والفعاليات',
      title: 'إطار رصين لندواتكم ولقاءاتكم بالداخلة',
      description:
        'تذكر أدلة الفعاليات المهنية توفر قاعة مؤتمرات ومساحات اجتماع مناسبة للقاءات المؤسسية والدورات التدريبية واجتماعات الشركات.',
      capacityLabel: 'السعة التقريبية (الأدلة العامة)',
      capacityValue: 'حتى نحو 100 مشارك',
      note: 'تُؤكَّد الترتيبات الداخلية والمعدات السمعية البصرية وخيارات الاستراحة مباشرة من الفندق عبر عرض سعر.',
      cta: 'طلب عرض سعر لفعالية',
    },
    destination: {
      kicker: 'وجهة الداخلة',
      title: 'بين البحيرة الفيروزية والكثبان الصحراوية',
      subtitle:
        'رسوم تحريرية تعرّف بوجهة الداخلة فقط — وهي منفصلة عن الصور الرسمية الخاصة بالفندق.',
      cards: [
        {
          plate: 'dest-dune',
          title: 'الكثبان البيضاء',
          description:
            'معلم طبيعي بارز ينحدر مباشرة نحو المياه الهادئة لبحيرة الداخلة.',
          distanceNote: 'إحدى أشهر رحلات الخليج',
        },
        {
          plate: 'dest-lagoon',
          title: 'البحيرة والرياضات المائية',
          description:
            'وجهة عالمية لرياضة الكايت سيرف والإبحار ومشاهدة الطيور الساحلية.',
          distanceNote: 'على طول شبه جزيرة الداخلة',
        },
        {
          plate: 'dest-desert',
          title: 'الصحراء والمسارات الرملية',
          description:
            'رحلات برية موجهة بسيارات الدفع الرباعي بين السهول الذهبية والمخيمات الصحراوية التقليدية.',
          distanceNote: 'تُنظم عند الطلب',
        },
        {
          plate: 'dest-atlantic',
          title: 'الساحل الأطلسي',
          description:
            'منحدرات بحرية وشواطئ ممتدة ومزارع المحار المحلية التي تميّز هوية الداخلة.',
          distanceNote: 'الواجهة الغربية لشبه الجزيرة',
        },
      ],
    },
    gallery: {
      kicker: 'المعرض',
      title: 'نظرة بصرية ومساحات الصور',
      subtitle:
        'تعرض هذه اللوحات تصورات بصرية عالية الدقة لأغراض العرض أمام الإدارة. يجب استبدال صور الفندق بصور رسمية حقيقية قبل الإطلاق النهائي.',
      filterAll: 'الكل',
      filterHotel: 'الفندق',
      filterRooms: 'الغرف',
      filterDestination: 'الداخلة',
      close: 'إغلاق المعرض',
      prev: 'الصورة السابقة',
      next: 'الصورة التالية',
      officialPendingLabel: 'تصور بصري · بانتظار الصورة الرسمية',
      destinationArtLabel: 'مشهد تعريفي بوجهة الداخلة',
    },
    contact: {
      kicker: 'الحجز والتواصل',
      title: 'إرسال طلب إقامة',
      subtitle:
        'يُعد هذا النموذج طلب استعلام عن التوفر والمعلومات فقط، ولا يمثل حجزاً مؤكداً ولا يتضمن أي دفع إلكتروني.',
      infoTitle: 'بيانات التواصل والموقع',
      addressLabel: 'العنوان',
      phoneLabel: 'الهاتف',
      faxLabel: 'الفاكس',
      emailLabel: 'البريد الإلكتروني (الدليل)',
      emailUnconfirmedNote: 'يتطلب التأكيد من الإدارة قبل الإطلاق النهائي',
      coordinatesLabel: 'إحداثيات GPS',
      whatsappPendingNote:
        'تم إخفاء زر واتساب عمداً حتى تزوّدنا إدارة الفندق برقم رسمي موثّق.',
      openInMaps: 'فتح في خرائط جوجل',
      callNow: 'الاتصال بالاستقبال',
      form: {
        title: 'نموذج الاستفسار',
        disclaimer:
          'لا يوجد تأكيد تلقائي: يرد فريق الفندق حسب التوفر الفعلي ويزوّدكم بالأسعار والشروط الرسمية.',
        fullName: 'الاسم الكامل',
        fullNamePlaceholder: 'مثال: أمين الإدريسي',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'name@example.com',
        phone: 'رقم الهاتف',
        phonePlaceholder: '+212 6 00 00 00 00',
        checkIn: 'تاريخ الوصول المطلوب',
        checkOut: 'تاريخ المغادرة المطلوب',
        guests: 'عدد النزلاء',
        roomPreference: 'الفئة المطلوبة',
        roomAny: 'دون تفضيل محدد / اقتراح الفندق',
        message: 'رسالة أو طلبات خاصة',
        messagePlaceholder: 'حدد موعد الوصول أو تفاصيل المجموعة أو طلب النقل...',
        submit: 'إعداد طلب الإقامة',
        submitting: 'جارٍ التحقق…',
        errors: {
          fullName: 'يرجى إدخال الاسم الكامل (حرفان على الأقل).',
          email: 'يرجى إدخال بريد إلكتروني صحيح.',
          phone: 'يرجى إدخال رقم هاتف صحيح.',
          dates: 'يجب أن يكون تاريخ المغادرة بعد تاريخ الوصول.',
          guests: 'يرجى اختيار عدد النزلاء بين 1 و20.',
        },
        success: {
          title: 'تم إعداد الطلب — بانتظار تأكيد الفندق',
          body: 'تنبيه: هذا الطلب لا يُعد حجزاً مؤكداً. في هذه النسخة العرضية لم يتم ربط خادم بريد مباشر بعد. يمكنك إرسال الملخص عبر تطبيق البريد لديك أو الاتصال بالاستقبال على الرقم ‎+212 5289-31666.',
          referenceLabel: 'رقم المسودة المرجعي',
          emailClientCta: 'فتح في تطبيق البريد',
          newInquiryCta: 'تعديل أو إنشاء طلب آخر',
        },
      },
    },
    footer: {
      tagline:
        'فندق على شارع الولاء بالداخلة — ضيافة مغربية معاصرة بين البحيرة والصحراء.',
      navTitle: 'التنقل',
      contactTitle: 'التواصل',
      languagesTitle: 'اللغات',
      sourcesLink: 'مصادر الصور وتدقيق البيانات',
      copyright: 'صحراء ريجنسي الداخلة. نسخة عرض MVP.',
      templateAttribution: 'البنية مستوحاة من قالب Sona (Colorlib, CC BY 3.0).',
    },
    sourcesModal: {
      title: 'تدقيق البيانات ومصادر الصور',
      subtitle: 'وثيقة شفافية مخصصة للعرض أمام إدارة فندق صحراء ريجنسي.',
      verifiedTitle: 'المعلومات المستخرجة من الأدلة العامة',
      pendingTitle: 'بيانات تتطلب التأكيد قبل الإطلاق الرسمي',
      assetsTitle: 'مراجع صور وجهة الداخلة (Wikimedia Commons)',
      close: 'إغلاق',
      licenseNote:
        'ملاحظة الترخيص: الملفات الأولية المرفقة مستندة إلى قالب Sona من Colorlib (CC BY 3.0). يجب الإبقاء على الإشارة المرجعية ما لم يُقتَنَ ترخيص تجاري.',
    },
    plateBadges: {
      officialPending: 'يتطلب صورة رسمية',
      destinationArt: 'وجهة الداخلة',
    },
  },
};
