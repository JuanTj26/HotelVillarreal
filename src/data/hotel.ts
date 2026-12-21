export interface RoomFeature {
  id: string;
  code: string;
  title: string;
  description: string;
  icon: "bed" | "snowflake" | "credit-card" | "tv" | "bath";
  span: "wide" | "narrow";
  tone: "dark" | "light";
  image?: {
    src: string;
    alt: string;
  };
}

export type StayHighlightIcon =
  | "snowflake"
  | "tv"
  | "credit-card"
  | "wifi"
  | "car"
  | "clock";

export interface StayHighlight {
  label: string;
  icon: StayHighlightIcon;
}

export interface StayOption {
  id: string;
  tag: string;
  duration: string;
  price: string;
  priceIsItalicAccent?: boolean;
  featured?: boolean;
  description: string;
  highlights: StayHighlight[];
  image: {
    src: string;
    alt: string;
  };
}

export interface AmenityBadge {
  id: string;
  label: string;
  icon: "wifi" | "car" | "clock" | "concierge-bell" | "coffee";
}

export interface ReviewHighlight {
  id: string;
  title: string;
  summary: string;
  metricLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface StatItem {
  id: string;
  value: string;
  numericTarget?: number;
  decimals?: number;
  suffix?: string;
  label: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface HotelData {
  name: string;
  legalName: string;
  cityLabel: string;
  address: {
    street: string;
    neighborhood: string;
    postalCode: string;
    city: string;
    state: string;
    country: string;
    full: string;
  };
  phone: {
    display: string;
    href: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  mapsUrl: string;
  rating: {
    score: string;
    numericScore: number;
    maxScore: number;
    count: number;
    label: string;
    source: string;
  };
  images: {
    facadeDay: { src: string; alt: string };
    facadeNight: { src: string; alt: string };
    hero: { src: string; alt: string };
    remodeledRoom: { src: string; alt: string };
    bathroom: { src: string; alt: string };
    warmSuite: { src: string; alt: string };
    monochromeBed: { src: string; alt: string };
  };
  navLinks: NavLink[];
  hero: {
    eyebrow: string;
    statusBadge: string;
    titleLine1: string;
    titleLine2Accent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  stats: StatItem[];
  rooms: {
    eyebrow: string;
    titleLine1: string;
    titleLine2Accent: string;
    subtitle: string;
    features: RoomFeature[];
    amenities: AmenityBadge[];
  };
  stays: {
    eyebrow: string;
    titleLine1: string;
    titleLine2Accent: string;
    disclaimer: string;
    options: StayOption[];
  };
  reviews: {
    eyebrow: string;
    summaryLine: string;
    sourceNote: string;
    highlights: ReviewHighlight[];
  };
  location: {
    eyebrow: string;
    titleLine1: string;
    titleLine2Accent: string;
    hoursNote: string;
    proximityNote: string;
    mapsCta: string;
    callCta: string;
    copyCta: string;
  };
  faq: {
    eyebrow: string;
    titleLine1: string;
    titleLine2Accent: string;
    items: FaqItem[];
  };
  finalCta: {
    eyebrow: string;
    titleLine1: string;
    titleLine2Accent: string;
    buttonLabel: string;
  };
  footer: {
    copyrightYear: number;
    rightsText: string;
  };
}

export const HOTEL: HotelData = {
  name: "Hotel Villarreal",
  legalName: "Hotel Villareal S.A. de C.V.",
  cityLabel: "Cd. Nezahualcóyotl",
  address: {
    street: "Av. Pantitlán 360",
    neighborhood: "Col. Evolución",
    postalCode: "C.P. 57700",
    city: "Cd. Nezahualcóyotl",
    state: "Estado de México",
    country: "MX",
    full: "Av. Pantitlán 360, Col. Evolución, C.P. 57700, Cd. Nezahualcóyotl, Estado de México",
  },
  phone: {
    display: "+52 55 5797 5055",
    href: "tel:+525557975055",
  },
  coordinates: {
    lat: 19.39741646,
    lng: -99.0226226,
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Hotel+Villarreal+Av.+Pantitl%C3%A1n+360+Nezahualc%C3%B3yotl",
  rating: {
    score: "4.1",
    numericScore: 4.1,
    maxScore: 5,
    count: 863,
    label: "Muy buena",
    source: "Google",
  },
  images: {
    facadeDay: {
      src: "/images/hotel-villarreal-dia.jpg",
      alt: "Fachada de día de Hotel Villarreal en Av. Pantitlán 360, Cd. Nezahualcóyotl",
    },
    facadeNight: {
      src: "/images/hotel-villarreal-noche.jpg",
      alt: "Fachada iluminada de noche de Hotel Villarreal en Av. Pantitlán 360, Cd. Nezahualcóyotl",
    },
    hero: {
      src: "https://images.unsplash.com/photo-1552858725-2758b5fb1286?auto=format&fit=crop&w=1800&q=85",
      alt: "Habitación de descanso con iluminación cálida de lámpara nocturna y ropa de cama confortable",
    },
    remodeledRoom: {
      src: "https://images.unsplash.com/photo-1680210851458-b7dc5685e06e?auto=format&fit=crop&w=1600&q=85",
      alt: "Habitación recién remodelada con cabecera de luz indirecta, persiana y pantalla en muro",
    },
    bathroom: {
      src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&q=85",
      alt: "Baño renovado con cancel de cristal, espejo amplio y acabados limpios",
    },
    warmSuite: {
      src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600&q=85",
      alt: "Interior acogedor de habitación con lámparas cálidas de noche y cama matrimonial",
    },
    monochromeBed: {
      src: "https://images.pexels.com/photos/11063185/pexels-photo-11063185.jpeg?auto=compress&cs=tinysrgb&w=1400",
      alt: "Detalle editorial de cama confortable con lámpara de lectura",
    },
  },
  navLinks: [
    { label: "Estancias", href: "#estancias" },
    { label: "Opiniones", href: "#opiniones" },
    { label: "Ubicación", href: "#ubicacion" },
  ],
  hero: {
    eyebrow: "Cd. Nezahualcóyotl · Av. Pantitlán 360",
    statusBadge: "Recepción abierta 24 h",
    titleLine1: "Tu espacio.",
    titleLine2Accent: "A tu ritmo.",
    subtitle:
      "Habitaciones recién remodeladas con aire acondicionado, persiana eléctrica, pantalla grande y acceso con tarjeta electrónica.",
    primaryCta: "Llamar ahora",
    secondaryCta: "Cómo llegar",
  },
  stats: [
    {
      id: "rating",
      value: "4.1",
      numericTarget: 4.1,
      decimals: 1,
      label: "Calificación en Google",
    },
    {
      id: "reviews",
      value: "863",
      numericTarget: 863,
      decimals: 0,
      label: "Opiniones en Google",
    },
    { id: "hours", value: "24 h", label: "Recepción abierta" },
    { id: "wifi", value: "Wi-Fi", label: "Gratis para huéspedes" },
  ],
  rooms: {
    eyebrow: "Habitaciones",
    titleLine1: "Remodelado.",
    titleLine2Accent: "Pensado para descansar.",
    subtitle:
      "Espacios tranquilos y funcionales sobre Av. Pantitlán, equipados para descansar sin distracciones.",
    features: [
      {
        id: "remodeled",
        code: "01",
        title: "Habitaciones recién remodeladas",
        description:
          "Colchones cómodos, luz cálida indirecta, persiana eléctrica y pantalla grande en un ambiente renovado.",
        icon: "bed",
        span: "wide",
        tone: "dark",
        image: {
          src: "https://images.unsplash.com/photo-1680210851458-b7dc5685e06e?auto=format&fit=crop&w=1600&q=85",
          alt: "Habitación recién remodelada con iluminación cálida y persiana",
        },
      },
      {
        id: "bath",
        code: "02",
        title: "Baños renovados y agua caliente",
        description:
          "Baños privados renovados con agua caliente continua y acabados cuidados para tu estancia.",
        icon: "bath",
        span: "narrow",
        tone: "light",
        image: {
          src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&q=85",
          alt: "Baño renovado con cancel de cristal y espejo",
        },
      },
      {
        id: "access",
        code: "03",
        title: "Acceso con tarjeta electrónica",
        description:
          "Ingreso ágil con tarjeta electrónica, aire acondicionado y persiana eléctrica para regular luz y clima.",
        icon: "credit-card",
        span: "narrow",
        tone: "light",
      },
      {
        id: "entertainment",
        code: "04",
        title: "Pantalla grande, minibar y descanso real",
        description:
          "Disfruta pantalla grande, minibar en habitación, servicio a la habitación y desayuno disponible.",
        icon: "tv",
        span: "wide",
        tone: "light",
        image: {
          src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600&q=85",
          alt: "Habitación con cama matrimonial y lámparas de noche",
        },
      },
    ],
    amenities: [
      { id: "wifi", label: "Wi-Fi gratis", icon: "wifi" },
      { id: "parking", label: "Estacionamiento amplio", icon: "car" },
      { id: "reception", label: "Recepción 24 horas", icon: "clock" },
      {
        id: "room-service",
        label: "Servicio a la habitación",
        icon: "concierge-bell",
      },
      { id: "breakfast", label: "Desayuno", icon: "coffee" },
    ],
  },
  stays: {
    eyebrow: "Estancias",
    titleLine1: "Elige cuánto tiempo",
    titleLine2Accent: "quedarte.",
    disclaimer:
      "Tarifas de referencia. Confirma precio y disponibilidad por teléfono.",
    options: [
      {
        id: "6h",
        tag: "Estancia corta",
        duration: "6 horas",
        price: "$400",
        description:
          "Estancia de 6 horas para descansar en una habitación recién remodelada.",
        highlights: [
          { icon: "snowflake", label: "Aire acondicionado" },
          { icon: "tv", label: "Pantalla grande" },
          { icon: "credit-card", label: "Tarjeta electrónica" },
          { icon: "wifi", label: "Wi-Fi gratis" },
          { icon: "car", label: "Estacionamiento amplio (confirma costo)" },
        ],
        image: {
          src: "https://images.unsplash.com/photo-1552858725-2758b5fb1286?auto=format&fit=crop&w=1200&q=80",
          alt: "Habitación cómoda con iluminación cálida para estancia de 6 horas",
        },
      },
      {
        id: "12h",
        tag: "Estancia amplia",
        duration: "12 horas",
        price: "$650",
        featured: true,
        description:
          "Estancia de 12 horas en la misma habitación recién remodelada, con más tiempo para descansar.",
        highlights: [
          { icon: "snowflake", label: "Aire acondicionado" },
          { icon: "tv", label: "Pantalla grande" },
          { icon: "credit-card", label: "Tarjeta electrónica" },
          { icon: "wifi", label: "Wi-Fi gratis" },
          { icon: "car", label: "Estacionamiento amplio (confirma costo)" },
        ],
        image: {
          src: "https://images.unsplash.com/photo-1680210851458-b7dc5685e06e?auto=format&fit=crop&w=1200&q=80",
          alt: "Habitación recién remodelada con luz indirecta para estancia de 12 horas",
        },
      },
      {
        id: "night",
        tag: "Pernocta",
        duration: "Noche completa",
        price: "Consulta tarifa",
        priceIsItalicAccent: true,
        description:
          "Estancia por noche completa; consulta tarifa y disponibilidad directamente por teléfono.",
        highlights: [
          { icon: "snowflake", label: "Aire acondicionado" },
          { icon: "tv", label: "Pantalla grande" },
          { icon: "credit-card", label: "Tarjeta electrónica" },
          { icon: "wifi", label: "Wi-Fi gratis" },
          { icon: "clock", label: "Recepción 24 horas" },
        ],
        image: {
          src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
          alt: "Habitación amplia con lámparas cálidas para noche completa",
        },
      },
    ],
  },
  reviews: {
    eyebrow: "Opiniones",
    summaryLine: "Muy buena, según 863 huéspedes.",
    sourceNote: "Resumen de reseñas públicas en Google.",
    highlights: [
      {
        id: "cleanliness",
        title: "Limpieza y confort",
        metricLabel: "Habitaciones renovadas",
        summary:
          "Las reseñas suelen destacar habitaciones limpias, baños renovados y colchones cómodos para descansar.",
      },
      {
        id: "service",
        title: "Buen trato",
        metricLabel: "Atención 24 horas",
        summary:
          "Se valora positivamente la amabilidad del personal de recepción y la atención disponible las 24 horas.",
      },
      {
        id: "practical",
        title: "Práctico y accesible",
        metricLabel: "Av. Pantitlán 360",
        summary:
          "Destacan el estacionamiento amplio, la ubicación directa sobre Av. Pantitlán y sus tarifas accesibles.",
      },
    ],
  },
  location: {
    eyebrow: "Ubicación",
    titleLine1: "En el corazón de",
    titleLine2Accent: "Nezahualcóyotl.",
    hoursNote: "Recepción abierta las 24 horas",
    proximityNote:
      "Sobre Av. Pantitlán, una de las avenidas principales de Ciudad Nezahualcóyotl.",
    mapsCta: "Abrir en Maps",
    callCta: "Llamar",
    copyCta: "Copiar dirección",
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    titleLine1: "Todo claro",
    titleLine2Accent: "antes de llegar.",
    items: [
      {
        id: "parking",
        question: "¿Hay estacionamiento?",
        answer:
          "Sí, las reseñas mencionan estacionamiento amplio. Confirma disponibilidad y costo directamente por teléfono.",
      },
      {
        id: "wifi",
        question: "¿Tienen Wi-Fi?",
        answer:
          "Sí, ofrecemos Wi-Fi gratis para huéspedes dentro de las instalaciones.",
      },
      {
        id: "night-reception",
        question: "¿Hay recepción de noche?",
        answer:
          "Sí, nuestra recepción está abierta las 24 horas, todos los días, para recibirte a la hora que llegues.",
      },
      {
        id: "rates",
        question: "¿Cuánto cuesta?",
        answer:
          "Las tarifas de referencia son $400 por 6 horas y $650 por 12 horas; para noche completa, consulta tarifa directamente. Tarifas de referencia. Confirma precio y disponibilidad por teléfono.",
      },
      {
        id: "rooms-included",
        question: "¿Qué incluyen las habitaciones remodeladas?",
        answer:
          "Cuentan con aire acondicionado, persiana eléctrica, acceso con tarjeta electrónica, pantalla grande, minibar, colchones cómodos, agua caliente y baños renovados.",
      },
      {
        id: "pool",
        question: "¿Tienen alberca o gimnasio?",
        answer: "No, el hotel no cuenta con alberca ni gimnasio.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Atención directa las 24 h",
    titleLine1: "Llámanos.",
    titleLine2Accent: "Te atendemos a cualquier hora.",
    buttonLabel: "Llamar ahora",
  },
  footer: {
    copyrightYear: 2026,
    rightsText: "Todos los derechos reservados.",
  },
};
