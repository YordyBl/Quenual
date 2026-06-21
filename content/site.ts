export type NavItem = {
  label: string;
  href: string;
};

export type PageImage = {
  src: string;
  alt: string;
  category: "hero" | "services" | "impact" | "corporate";
};

export type MarketingPage = {
  title: string;
  eyebrow?: string;
  intro: string;
  ctaLabel?: string;
  secondaryCtaLabel?: string;
  image?: PageImage;
};

export type ProcessStep = {
  step: string;
  title: string;
  body: string;
};

export type ServiceGroup = {
  slug: "build" | "optimize" | "validate";
  title: string;
  shortLabel: string;
  description: string;
  situation: string;
  services: string[];
  ctaLabel: string;
};

export type ContactChannels = {
  whatsappHref: string;
  emailHref: string;
  emailLabel: string;
};

export type ImageRef = {
  src: string;
  alt: string;
};

export type ImageMap = {
  hero: ImageRef[];
  services: ImageRef[];
  impact: ImageRef[];
  corporate: ImageRef[];
};

export type SiteConfig = {
  brand: {
    name: string;
    tagline: string;
    description: string;
    thesis: string;
    proofPoints: { label: string; detail: string }[];
    trustSignal: string;
  };
  nav: NavItem[];
  contact: ContactChannels;
  services: ServiceGroup[];
  process: ProcessStep[];
  pages: {
    home: MarketingPage;
    services: MarketingPage;
    about: MarketingPage;
    approach: MarketingPage;
    contact: MarketingPage;
  };
  images: ImageMap;
};

export const siteConfig: SiteConfig = {
  brand: {
    name: "Quenual",
    tagline: "Soluciones digitales para startups y fundadores",
    description:
      "Somos socios de startups y fundadores que construyen, optimizan y validan productos digitales con impacto real. Desde MVPs hasta auditorías técnicas, Quenual entrega soluciones digitales corporativas y sociales con precisión.",
    thesis:
      "No somos una fábrica de software. Quenual es un socio de ingeniería disciplinado que ayuda a los fundadores a lanzar productos digitales a tiempo, escalar con intención y probar valor antes de que el capital se agote.",
    proofPoints: [
      {
        label: "Construir",
        detail: "MVP a producción, alcance consciente del calendario",
      },
      {
        label: "Optimizar",
        detail: "Automatización, IA y auditorías técnicas",
      },
      {
        label: "Validar",
        detail: "Estudios de impacto y aceptación con respaldo de datos",
      },
    ],
    trustSignal:
      "Trabajamos con la disciplina de una consultora corporativa y la velocidad de una startup. Cada entrega está pensada para reducir el riesgo del fundador.",
  },
  nav: [
    { label: "Inicio", href: "/" },
    { label: "Servicios", href: "/services" },
    { label: "¿Quiénes somos?", href: "/about" },
    { label: "Enfoque", href: "/approach" },
    { label: "Contacto", href: "/contact" },
  ],
  contact: {
    whatsappHref: "https://wa.me/51916998856",
    emailHref: "mailto:jordy_benites@hotmail.com",
    emailLabel: "jordy_benites@hotmail.com",
  },
  services: [
    {
      slug: "build",
      title: "Construir",
      shortLabel: "01",
      description:
        "De cero al lanzamiento — diseñamos y desarrollamos productos digitales listos para producción.",
      situation:
        "Tenés una idea validada o un prototipo inicial. Necesitás un equipo técnico que entienda producto y cumpla plazos sin desvíos.",
      services: ["Desarrollo de MVP", "Desarrollo Web"],
      ctaLabel: "Empezá a construir",
    },
    {
      slug: "optimize",
      title: "Optimizar",
      shortLabel: "02",
      description:
        "Mejoramos el rendimiento, automatizamos procesos y refinamos lo que ya existe para que escale con sentido.",
      situation:
        "Tu producto ya funciona pero sentís fricción, los costos crecen o el crecimiento se desordena. Necesitás estructura técnica sin reinventar todo.",
      services: [
        "Automatización",
        "Consultoría Técnica",
        "Auditorías Técnicas",
        "Servicios de IA",
      ],
      ctaLabel: "Optimizá ahora",
    },
    {
      slug: "validate",
      title: "Validar",
      shortLabel: "03",
      description:
        "Tomá decisiones informadas con estudios respaldados por datos que reducen el riesgo de tu próxima inversión.",
      situation:
        "Necesitás evidencia antes de comprometer presupuesto, pivotar o presentar a stakeholders. Validamos con datos, no con opiniones.",
      services: ["Estudios de Impacto", "Estudios de Aceptación de Producto"],
      ctaLabel: "Validá tu idea",
    },
  ],
  process: [
    {
      step: "01",
      title: "Escuchar y definir",
      body: "Entendemos tu contexto de negocio, tus plazos y lo que realmente necesitás construir, optimizar o validar. Definimos juntos el alcance mínimo con máximo impacto.",
    },
    {
      step: "02",
      title: "Ejecutar con disciplina",
      body: "Diseñamos, desarrollamos y entregamos en ciclos cortos con visibilidad constante. Cada iteración suma valor medible y reduce incertidumbre.",
    },
    {
      step: "03",
      title: "Transferir y escalar",
      body: "No desaparecemos después del lanzamiento. Documentamos, transferimos conocimiento y te dejamos listo para iterar por tu cuenta o escalar con nosotros.",
    },
  ],
  pages: {
    home: {
      title: "Inicio",
      intro:
        "Quenual acompaña a fundadores que necesitan un socio técnico de verdad, no un proveedor más.",
      ctaLabel: "Escribinos por WhatsApp",
      secondaryCtaLabel: "Explorá nuestros servicios",
      image: {
        src: "/images/hero/geralt-eam-10171012.jpg",
        alt: "Vista aérea de montañas andinas con textura de queñuales — símbolo de resiliencia y adaptación en altura",
        category: "hero",
      },
    },
    services: {
      title: "Servicios",
      eyebrow: "Tres fases, un solo socio",
      intro:
        "Cada servicio de Quenual responde a una fase clara: construir, optimizar o validar. Están pensados para apilarse — podés empezar donde estés y avanzar cuando estés listo.",
      ctaLabel: "¿No sabés por dónde empezar?",
      secondaryCtaLabel: "Escribinos y te orientamos",
      image: {
        src: "/images/services/software-team-collaboration-01.jpg",
        alt: "Equipo de software colaborando en una sesión de trabajo — representación del enfoque consultivo de Quenual",
        category: "services",
      },
    },
    about: {
      title: "¿Quiénes somos?",
      eyebrow: "Socio técnico, no proveedor",
      intro:
        "Quenual existe para fundadores que necesitan un equipo técnico que entienda producto, plazos y riesgo. No somos una fábrica de software genérica ni un marketplace de desarrolladores.",
      ctaLabel: "Conversemos por WhatsApp",
      secondaryCtaLabel: "Conocé nuestro enfoque",
      image: {
        src: "/images/corporate/lalmch-computer-767776.jpg",
        alt: "Entorno de trabajo colaborativo con enfoque en tecnología — reflejo de la cultura de Quenual",
        category: "corporate",
      },
    },
    approach: {
      title: "Enfoque",
      eyebrow: "Cómo trabajamos",
      intro:
        "Nuestro método reduce la incertidumbre del fundador. Escuchamos tu contexto, ejecutamos con disciplina de consultora y te preparamos para escalar con autonomía.",
      ctaLabel: "Aplicá este enfoque a tu proyecto",
      secondaryCtaLabel: "Escribinos",
      image: {
        src: "/images/impact/community-digital-impact.png",
        alt: "Impacto digital comunitario — evidencia tangible del resultado del trabajo metodológico de Quenual",
        category: "impact",
      },
    },
    contact: {
      title: "Contacto",
      eyebrow: "Conversación directa",
      intro:
        "Elegí cómo querés comunicarte. Sin formularios, sin bots — una conversación directa con el equipo detrás de Quenual.",
      ctaLabel: "Escribinos por WhatsApp",
      secondaryCtaLabel: "Mandanos un correo",
    },
  },
  images: {
    hero: [
      {
        src: "/images/hero/geralt-eam-10171012.jpg",
        alt: "Vista aérea de montañas andinas con textura de queñuales",
      },
      {
        src: "/images/hero/sgrunden-mountains-5884627.jpg",
        alt: "Paisaje montañoso con niebla — símbolo de claridad emergente",
      },
    ],
    services: [
      {
        src: "/images/services/software-team-collaboration-01.jpg",
        alt: "Equipo de software colaborando en una sesión de trabajo",
      },
      {
        src: "/images/services/startupstockphotos-laptops-593296.jpg",
        alt: "Fundadores trabajando con laptops — entorno de startup",
      },
    ],
    impact: [
      {
        src: "/images/impact/community-digital-impact.png",
        alt: "Impacto digital comunitario — resultado tangible del trabajo de Quenual",
      },
    ],
    corporate: [
      {
        src: "/images/corporate/lalmch-computer-767776.jpg",
        alt: "Entorno de trabajo colaborativo con enfoque en tecnología",
      },
      {
        src: "/images/corporate/zaidaysh_graphix-meeting-10222194.png",
        alt: "Reunión de equipo — cultura de trabajo de Quenual",
      },
    ],
  },
};
