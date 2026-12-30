export type Language = 'fr' | 'en' | 'ar';

export type PlateVariant =
  | 'hero-lagoon'
  | 'hero-architecture'
  | 'hero-dunes'
  | 'intro-facade'
  | 'intro-courtyard'
  | 'room-standard'
  | 'room-junior'
  | 'room-senior'
  | 'dining-restaurant'
  | 'dining-terrace'
  | 'pool-rooftop'
  | 'wellness-spa'
  | 'events-hall'
  | 'dest-dune'
  | 'dest-lagoon'
  | 'dest-desert'
  | 'dest-atlantic';

export interface LocalizedText {
  fr: string;
  en: string;
  ar: string;
}

export interface RoomCategoryConfig {
  id: 'standard' | 'junior-suite' | 'senior-suite';
  group: 'rooms' | 'suites';
  plate: PlateVariant;
  inventoryNote?: LocalizedText;
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  viewNote: LocalizedText;
  features: LocalizedText[];
  verificationStatus: 'directory-listed';
}

export interface GalleryItemConfig {
  id: string;
  category: 'hotel' | 'rooms' | 'destination';
  plate: PlateVariant;
  title: LocalizedText;
  caption: LocalizedText;
  sourceType: 'official-required' | 'destination-art';
  referenceNote?: string;
}

/**
 * Centralized hotel configuration for Sahara Regency Dakhla.
 * Only publicly reported facts are listed; no invented rates, ratings,
 * room dimensions, policies, or unverified WhatsApp numbers.
 */
export const HOTEL_CONFIG = {
  brandName: 'Sahara Regency',
  fullName: 'Hôtel Sahara Regency',
  city: 'Dakhla',
  country: {
    fr: 'Maroc',
    en: 'Morocco',
    ar: 'المغرب',
  },
  address: {
    street: 'Avenue El Oualaa',
    altSpelling: 'Avenue El Walae',
    postalCode: '73000',
    city: 'Dakhla',
    country: 'Maroc',
  },
  coordinates: {
    lat: 23.7021,
    lng: -15.9281,
    display: '23.7021° N, 15.9281° W',
  },
  phone: {
    display: '+212 5289-31666',
    href: 'tel:+212528931666',
  },
  fax: {
    display: '+212 5289-30006',
  },
  /**
   * Historically listed in public directories (Northstar / Meetings & Conventions).
   * Must be confirmed directly with hotel management before production mail routing.
   */
  directoryEmail: {
    value: 'sahararegency@yahoo.fr',
    confirmed: false,
  },
  /**
   * Intentionally null — do not publish a WhatsApp CTA without a verified hotel number.
   */
  whatsappNumber: null as string | null,
  starCategoryNote: {
    fr: 'Établissement classé 4 étoiles dans les guides publics (à confirmer)',
    en: 'Listed as a 4-star property in public directories (to be confirmed)',
    ar: 'مصنف كفندق 4 نجوم في الأدلة العامة (قيد التأكيد)',
  },
  totalRoomsCount: 82,
  meetingCapacityNote: '~100',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=23.7021,-15.9281',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=23.7021,-15.9281&z=15&output=embed',
} as const;

export const ROOM_CATEGORIES: RoomCategoryConfig[] = [
  {
    id: 'standard',
    group: 'rooms',
    plate: 'room-standard',
    inventoryNote: {
      fr: 'Catégorie principale (sur 82 clés au total)',
      en: 'Primary category (within 82 total rooms & suites)',
      ar: 'الفئة الأساسية (ضمن 82 غرفة وجناحاً)',
    },
    title: {
      fr: 'Chambre Standard',
      en: 'Standard Room',
      ar: 'غرفة قياسية',
    },
    shortDescription: {
      fr: 'Chambre confortable climatisée, pensée pour un séjour d’affaires ou de découverte au cœur de Dakhla.',
      en: 'Comfortable air-conditioned room designed for business or leisure stays in central Dakhla.',
      ar: 'غرفة مريحة ومكيفة، مصممة لإقامة العمل أو الاستكشاف في قلب مدينة الداخلة.',
    },
    fullDescription: {
      fr: 'Mentionnée dans les annuaires hôteliers publics en configuration simple, double ou triple, la chambre standard dispose de la climatisation, d’une salle de bains privative et d’une télévision satellite. Les superficies exactes, configurations de literie et tarifs sont confirmés directement par la réception.',
      en: 'Listed across public hotel directories in single, double, or triple configurations, the Standard Room includes air conditioning, an en-suite bathroom, and satellite television. Exact floor areas, bedding setups, and rates are confirmed directly by the front desk.',
      ar: 'تتوفر الغرفة القياسية وفق الأدلة الفندقية العامة بصيغة فردية أو مزدوجة أو ثلاثية، مع تكييف هواء وحمام خاص وتلفاز بقنوات فضائية. يتم تأكيد المساحات الدقيقة وأنواع الأسرّة والأسعار مباشرة من الاستقبال.',
    },
    viewNote: {
      fr: 'Vue ville ou vue lagune selon disponibilité',
      en: 'City or lagoon view subject to availability',
      ar: 'إطلالة على المدينة أو البحيرة حسب التوفر',
    },
    features: [
      { fr: 'Climatisation', en: 'Air conditioning', ar: 'تكييف هواء' },
      { fr: 'Salle de bains privative', en: 'En-suite bathroom', ar: 'حمام خاص' },
      { fr: 'Télévision satellite', en: 'Satellite television', ar: 'تلفاز بقنوات فضائية' },
      { fr: 'Téléphone direct', en: 'Direct-dial telephone', ar: 'هاتف مباشر' },
      { fr: 'Accès Wi-Fi', en: 'Wi-Fi access', ar: 'اتصال واي فاي' },
    ],
    verificationStatus: 'directory-listed',
  },
  {
    id: 'junior-suite',
    group: 'suites',
    plate: 'room-junior',
    inventoryNote: {
      fr: 'Environ 22 unités répertoriées (à confirmer)',
      en: 'Approx. 22 units listed (to be confirmed)',
      ar: 'حوالي 22 وحدة مسجلة (قيد التأكيد)',
    },
    title: {
      fr: 'Suite Junior',
      en: 'Junior Suite',
      ar: 'جناح جونيور',
    },
    shortDescription: {
      fr: 'Espace généreux d’inspiration marocaine avec coin détente séparé et atmosphère apaisante.',
      en: 'Spacious Moroccan-inspired accommodation featuring a separate seating area and calm atmosphere.',
      ar: 'مساحة رحبة بطابع مغربي مع ركن جلوس منفصل وأجواء هادئة ومريحة.',
    },
    fullDescription: {
      fr: 'Les guides de voyage mentionnent environ 22 suites junior offrant une décoration marocaine traditionnelle et, pour certaines unités, un coin salon et une ouverture vers la lagune de Dakhla. Les caractéristiques exactes et conditions de séjour sont à confirmer auprès de l’établissement.',
      en: 'Travel directories list approximately 22 Junior Suites featuring traditional Moroccan decor, with selected units offering a lounge area and views toward the Dakhla lagoon. Exact specifications and stay conditions are confirmed directly with the hotel.',
      ar: 'تشير الأدلة السياحية إلى توفر نحو 22 جناح جونيور بديكور مغربي تقليدي، وتضم بعض الوحدات ركن صالون وإطلالة نحو بحيرة الداخلة. تُؤكَّد المواصفات الدقيقة وشروط الإقامة مباشرة مع الفندق.',
    },
    viewNote: {
      fr: 'Orientation lagune sur certaines suites (à confirmer)',
      en: 'Lagoon orientation on select suites (to be confirmed)',
      ar: 'إطلالة على البحيرة في بعض الأجنحة (قيد التأكيد)',
    },
    features: [
      { fr: 'Espace salon séparé', en: 'Separate seating area', ar: 'منطقة جلوس منفصلة' },
      { fr: 'Décoration marocaine', en: 'Moroccan interior decor', ar: 'ديكور مغربي تقليدي' },
      { fr: 'Climatisation', en: 'Air conditioning', ar: 'تكييف هواء' },
      { fr: 'Salle de bains privative', en: 'En-suite bathroom', ar: 'حمام خاص' },
      { fr: 'Accès Wi-Fi', en: 'Wi-Fi access', ar: 'اتصال واي فاي' },
    ],
    verificationStatus: 'directory-listed',
  },
  {
    id: 'senior-suite',
    group: 'suites',
    plate: 'room-senior',
    inventoryNote: {
      fr: 'Environ 4 suites répertoriées (à confirmer)',
      en: 'Approx. 4 suites listed (to be confirmed)',
      ar: 'حوالي 4 أجنحة مسجلة (قيد التأكيد)',
    },
    title: {
      fr: 'Suite',
      en: 'Suite',
      ar: 'جناح',
    },
    shortDescription: {
      fr: 'Catégorie supérieure offrant un grand espace de vie dédié aux séjours prolongés et délégations.',
      en: 'Upper-tier category offering expanded living space for extended stays and visiting delegations.',
      ar: 'فئة عليا توفر مساحة معيشة أوسع للإقامات الطويلة والوفود الرسمية.',
    },
    fullDescription: {
      fr: 'Catégorie rare de l’établissement (environ 4 suites mentionnées dans les annuaires touristiques), conçue avec salon de réception séparé et finitions marocaines soignées. Demandez les plans, capacités maximales et disponibilités directement à l’équipe de réservation.',
      en: 'A limited category within the property (approximately 4 suites referenced in travel directories), appointed with a separate reception lounge and refined Moroccan finishes. Please request floor plans, capacities, and availability directly from reservations.',
      ar: 'فئة محدودة داخل الفندق (حوالي 4 أجنحة مذكورة في الأدلة السياحية)، مجهزة بصالون استقبال منفصل ولمسات مغربية أنيقة. يرجى طلب المخططات والسعة القصوى والتوفر مباشرة من فريق الحجز.',
    },
    viewNote: {
      fr: 'Vue panoramique selon l’étage (à confirmer)',
      en: 'Panoramic outlook depending on floor (to be confirmed)',
      ar: 'إطلالة بانورامية حسب الطابق (قيد التأكيد)',
    },
    features: [
      { fr: 'Grand salon séparé', en: 'Spacious separate lounge', ar: 'صالون استقبال منفصل' },
      { fr: 'Finitions marocaines', en: 'Refined Moroccan finishes', ar: 'تشطيبات مغربية راقية' },
      { fr: 'Climatisation', en: 'Air conditioning', ar: 'تكييف هواء' },
      { fr: 'Salle de bains privative', en: 'En-suite bathroom', ar: 'حمام خاص' },
      { fr: 'Accès Wi-Fi', en: 'Wi-Fi access', ar: 'اتصال واي فاي' },
    ],
    verificationStatus: 'directory-listed',
  },
];

export const GALLERY_ITEMS: GalleryItemConfig[] = [
  {
    id: 'gal-facade',
    category: 'hotel',
    plate: 'intro-facade',
    title: {
      fr: 'Façade & Entrée — Avenue El Oualaa',
      en: 'Facade & Entrance — Avenue El Oualaa',
      ar: 'الواجهة والمدخل — شارع الولاء',
    },
    caption: {
      fr: 'Visuel concept architectural — à remplacer par la photographie officielle de l’hôtel avant mise en ligne.',
      en: 'Architectural concept visual — replace with official hotel photography prior to launch.',
      ar: 'تصور معماري مقترح — يُستبدل بالصورة الرسمية للفندق قبل الإطلاق النهائي.',
    },
    sourceType: 'official-required',
  },
  {
    id: 'gal-lagoon',
    category: 'destination',
    plate: 'dest-lagoon',
    title: {
      fr: 'Lagune de Dakhla',
      en: 'Dakhla Lagoon',
      ar: 'بحيرة الداخلة',
    },
    caption: {
      fr: 'Visuel destination Dakhla (inspiration éditoriale) évoquant la lagune au crépuscule.',
      en: 'Dakhla destination editorial visual depicting the lagoon at golden hour.',
      ar: 'مشهد تعريفي لوجهة الداخلة يُبرز البحيرة عند الغروب.',
    },
    sourceType: 'destination-art',
    referenceNote: 'Editorial Dakhla Lagoon concept visual',
  },
  {
    id: 'gal-junior',
    category: 'rooms',
    plate: 'room-junior',
    title: {
      fr: 'Suite Junior',
      en: 'Junior Suite',
      ar: 'جناح جونيور',
    },
    caption: {
      fr: 'Visuel concept intérieur — à remplacer par les photos officielles de la Suite Junior.',
      en: 'Interior concept visual — replace with official Junior Suite photography.',
      ar: 'تصور داخلي مقترح — يُستبدل بالصور الرسمية لجناح جونيور.',
    },
    sourceType: 'official-required',
  },
  {
    id: 'gal-pool',
    category: 'hotel',
    plate: 'pool-rooftop',
    title: {
      fr: 'Piscine & Terrasse en toiture',
      en: 'Rooftop Pool & Terrace',
      ar: 'المسبح والشرفة العلوية',
    },
    caption: {
      fr: 'Visuel concept terrasse panoramique — à remplacer par la photographie officielle du rooftop.',
      en: 'Rooftop terrace concept visual — replace with official pool photography.',
      ar: 'تصور مقترح للشرفة العلوية — يُستبدل بالصورة الرسمية للمسبح.',
    },
    sourceType: 'official-required',
  },
  {
    id: 'gal-dune',
    category: 'destination',
    plate: 'dest-dune',
    title: {
      fr: 'La Dune Blanche',
      en: 'The White Dune',
      ar: 'الكثبان البيضاء',
    },
    caption: {
      fr: 'Visuel destination Dakhla illustrant la Dune Blanche et les eaux turquoise de la lagune.',
      en: 'Dakhla destination visual depicting the White Dune meeting the lagoon waters.',
      ar: 'مشهد تعريفي لوجهة الداخلة يُبرز الكثبان البيضاء ومياه البحيرة الفيروزية.',
    },
    sourceType: 'destination-art',
    referenceNote: 'Editorial White Dune visual · Ref: Wikimedia Commons',
  },
  {
    id: 'gal-dining',
    category: 'hotel',
    plate: 'dining-restaurant',
    title: {
      fr: 'Restaurant & Salon de thé',
      en: 'Restaurant & Tea Room',
      ar: 'المطعم وصالون الشاي',
    },
    caption: {
      fr: 'Visuel concept restauration — à remplacer par les photographies officielles de la salle.',
      en: 'Dining concept visual — replace with official restaurant photography.',
      ar: 'تصور مقترح للمطعم — يُستبدل بالصور الرسمية لقاعة الطعام.',
    },
    sourceType: 'official-required',
  },
  {
    id: 'gal-standard',
    category: 'rooms',
    plate: 'room-standard',
    title: {
      fr: 'Chambre Standard',
      en: 'Standard Room',
      ar: 'غرفة قياسية',
    },
    caption: {
      fr: 'Visuel concept intérieur — à remplacer par les photos officielles de la Chambre Standard.',
      en: 'Interior concept visual — replace with official Standard Room photography.',
      ar: 'تصور داخلي مقترح — يُستبدل بالصور الرسمية للغرفة القياسية.',
    },
    sourceType: 'official-required',
  },
  {
    id: 'gal-senior',
    category: 'rooms',
    plate: 'room-senior',
    title: {
      fr: 'Suite',
      en: 'Suite',
      ar: 'جناح',
    },
    caption: {
      fr: 'Visuel concept salon de suite — à remplacer par les photos officielles des Suites.',
      en: 'Suite lounge concept visual — replace with official Suite photography.',
      ar: 'تصور مقترح لصالون الجناح — يُستبدل بالصور الرسمية للأجنحة.',
    },
    sourceType: 'official-required',
  },
  {
    id: 'gal-events',
    category: 'hotel',
    plate: 'events-hall',
    title: {
      fr: 'Salle de conférence & réunions',
      en: 'Conference & Meeting Hall',
      ar: 'قاعة المؤتمرات والاجتماعات',
    },
    caption: {
      fr: 'Visuel concept espace séminaire — à remplacer par la photographie officielle de la salle.',
      en: 'Seminar venue concept visual — replace with official conference room photography.',
      ar: 'تصور مقترح لقاعة الندوات — يُستبدل بالصورة الرسمية للقاعة.',
    },
    sourceType: 'official-required',
  },
  {
    id: 'gal-desert',
    category: 'destination',
    plate: 'dest-desert',
    title: {
      fr: 'Désert & pistes sahariennes',
      en: 'Desert & 4x4 Trails',
      ar: 'الصحراء والمسارات الرملية',
    },
    caption: {
      fr: 'Visuel destination Dakhla illustrant les regs et dunes dorées du Sahara atlantique.',
      en: 'Dakhla destination visual showcasing golden Saharan desert trails.',
      ar: 'مشهد تعريفي لوجهة الداخلة يبرز الكثبان والمسارات الصحراوية الذهبية.',
    },
    sourceType: 'destination-art',
    referenceNote: 'Editorial Dakhla Desert concept visual',
  },
  {
    id: 'gal-atlantic',
    category: 'destination',
    plate: 'dest-atlantic',
    title: {
      fr: 'Littoral atlantique',
      en: 'Atlantic Shoreline',
      ar: 'الساحل الأطلسي',
    },
    caption: {
      fr: 'Visuel destination Dakhla illustrant les falaises côtières et vagues atlantiques.',
      en: 'Dakhla destination visual illustrating the sandstone cliffs and Atlantic surf.',
      ar: 'مشهد تعريفي لوجهة الداخلة يبرز المنحدرات البحرية والأمواج الأطلسية.',
    },
    sourceType: 'destination-art',
    referenceNote: 'Editorial Dakhla Atlantic concept visual',
  },
];

export const VERIFICATION_MATRIX = {
  verifiedFromDirectories: [
    { fr: 'Nom : Hôtel Sahara Regency', en: 'Name: Hôtel Sahara Regency', ar: 'الاسم: فندق صحراء ريجنسي' },
    { fr: 'Adresse : Avenue El Oualaa (El Walae), Dakhla 73000, Maroc', en: 'Address: Avenue El Oualaa (El Walae), Dakhla 73000, Morocco', ar: 'العنوان: شارع الولاء، الداخلة 73000، المغرب' },
    { fr: 'Coordonnées GPS : 23.7021° N, -15.9281° W', en: 'GPS Coordinates: 23.7021° N, -15.9281° W', ar: 'الإحداثيات: 23.7021° N, -15.9281° W' },
    { fr: 'Téléphone : +212 5289-31666 · Fax : +212 5289-30006', en: 'Phone: +212 5289-31666 · Fax: +212 5289-30006', ar: 'الهاتف: +212 5289-31666 · الفاكس: +212 5289-30006' },
    { fr: 'Capacité totale : 82 chambres et suites', en: 'Total capacity: 82 rooms and suites', ar: 'السعة الإجمالية: 82 غرفة وجناحاً' },
    { fr: 'Services cités : restaurant, bar terrasse, salon de thé, piscine terrasse, sauna, fitness, Wi-Fi, parking, salle de réunion (~100 pers.)', en: 'Listed facilities: restaurant, terrace bar, tea room, rooftop pool, sauna, fitness room, Wi-Fi, parking, meeting room (~100 guests)', ar: 'المرافق المذكورة: مطعم، شرفة، صالون شاي، مسبح علوي، ساونا، قاعة لياقة، واي فاي، موقف سيارات، قاعة اجتماعات (~100 شخص)' },
  ],
  pendingConfirmation: [
    { fr: 'Numéro WhatsApp officiel de la réception', en: 'Official reception WhatsApp number', ar: 'رقم واتساب الرسمي للاستقبال' },
    { fr: 'Adresse e-mail active (l’annuaire mentionne sahararegency@yahoo.fr)', en: 'Active reservation email (directory lists sahararegency@yahoo.fr)', ar: 'البريد الإلكتروني المعتمد (الأدلة تذكر sahararegency@yahoo.fr)' },
    { fr: 'Intitulés exacts des catégories, superficies en m² et capacités par chambre', en: 'Exact room category names, floor areas (m²), and occupancies', ar: 'الأسماء الدقيقة للفئات والمساحات والسعة القصوى لكل غرفة' },
    { fr: 'Tarifs saisonniers, conditions d’annulation et horaires check-in / check-out', en: 'Seasonal rates, cancellation policies, and check-in / check-out times', ar: 'الأسعار الموسمية وسياسات الإلغاء ومواعيد تسجيل الدخول والمغادرة' },
    { fr: 'Menus, horaires du restaurant, de la piscine et du spa', en: 'Restaurant menus, pool and spa opening hours', ar: 'قوائم الطعام ومواعيد عمل المطعم والمسبح والسبا' },
    { fr: 'Configuration détaillée et équipements audiovisuels de la salle de conférence', en: 'Detailed conference room layouts and audiovisual equipment', ar: 'تفاصيل تجهيز قاعة المؤتمرات والمعدات الصوتية والمرئية' },
    { fr: 'Photographies officielles haute résolution (aucune photo générique utilisée)', en: 'Official high-resolution hotel photography (no generic stock photos used)', ar: 'صور فندقية رسمية عالية الدقة (دون استخدام صور عامة)' },
    { fr: 'Nom de domaine final et licence commerciale Sona / Colorlib si applicable', en: 'Final domain name and Colorlib Sona commercial license if required', ar: 'اسم النطاق النهائي والترخيص التجاري لقالب Sona / Colorlib إن لزم' },
  ],
  destinationReferences: [
    { label: 'Wikimedia Commons — Category:Dakhla', note: 'CC BY-SA / Wiki Loves Earth Morocco (destination reference)' },
    { label: 'Désert de Dakhla (dunes blanches).jpg', note: 'Wikimedia Commons — White Dune landscape reference' },
    { label: 'Dakhla-Dune-Blanche.jpg / Dunes blanches dakhla.jpg', note: 'Wikimedia Commons — Lagoon & desert horizon references' },
  ],
};
