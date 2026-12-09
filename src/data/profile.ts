export interface WorkSlide {
  src: string;
  alt: string;
}

export interface WorkProject {
  id: string;
  title: string;
  category: string;
  description: string;
  liveUrl?: string;
  slidesLabel: string;
  slides: WorkSlide[];
}

export interface ProfileFactLink {
  label: string;
  href: string;
}

export interface ProfileFactFlag {
  code: string;
  label: string;
}

export interface ProfileFact {
  term: string;
  value?: string;
  timeZone?: string;
  links?: ProfileFactLink[];
  flags?: ProfileFactFlag[];
}

export const profileMeta = {
  title: "Juan Andrés Maurelia · Senior Product Designer",
  description:
    "Senior Product Designer con 13 años de experiencia en UX/UI y front-end. Llevo productos digitales desde la investigación con usuarios hasta producción.",
};

export const heroData = {
  eyebrow: "JUAN ANDRÉS · Senior Product Designer",
  avatar: "/profile/juan-andres.webp",
  avatarAlt: "Juan Andrés Maurelia",
  title: "Diseño y construyo sitios web para empresas que superaron su primera versión.",
  lead: "Una sola persona desde la investigación con usuarios hasta un producto rápido en producción, para que nada se pierda entre diseño y código. 13 años trabajando así en productos de uso diario.",
  ctaLabel: "Hablemos",
  ctaHref: "#contact",
  availability: "Agendando proyectos para Q1 2027",
  capabilities: [
    { icon: "user-search", label: "Investigación UX" },
    { icon: "panels-top-left", label: "Producto y UI" },
    { icon: "component", label: "Sistemas de diseño" },
    { icon: "square-code", label: "Desarrollo front-end" },
    { icon: "sparkles", label: "IA en el proceso" },
  ] as const,
};

export const projectsData: WorkProject[] = [
  {
    id: "octalink",
    title: "Octalink",
    category: "Sitio web",
    description:
      "Pymes con su web siempre al día sin preocuparse de la parte técnica: diseño, hosting y soporte en una sola mensualidad. Cofundé Octalink y diseñé y desarrollé el sitio, que explica en simple cada plan y cómo se trabaja.",
    liveUrl: "https://octalink.cl",
    slidesLabel:
      "Octalink, sitio web de páginas web para pymes. Vistas de portada, problema, cómo funciona, casos y planes.",
    slides: [
      {
        src: "/work/octalink/01-portada.webp",
        alt: "Octalink portada con propuesta de valor y accesos por tipo de cliente",
      },
      {
        src: "/work/octalink/02-problema.webp",
        alt: "Octalink sección del problema con ejemplos de chats sin respuesta",
      },
      {
        src: "/work/octalink/03-como-funciona.webp",
        alt: "Octalink cómo funciona en cuatro pasos",
      },
      {
        src: "/work/octalink/04-casos.webp",
        alt: "Octalink caso de cliente con resultados",
      },
      {
        src: "/work/octalink/05-planes.webp",
        alt: "Octalink tabla de planes y precios",
      },
    ],
  },
  {
    id: "qforest",
    title: "QForest",
    category: "Plataforma web",
    description:
      "La operación forestal completa en un solo lugar: contratos, flota y rendimiento de máquinas, cámaras en streaming desde faena y GPS en tiempo real. Diseñé las interfaces y desarrollé el front-end de la plataforma.",
    slidesLabel:
      "QForest, plataforma de control forestal. Vistas de gestión de contratos, ficha de máquina, mapa GPS en tiempo real, listado de cámaras y grilla de streaming.",
    slides: [
      {
        src: "/work/qforest/01-contratos.webp",
        alt: "QForest gestión de contratos con indicadores y listado",
      },
      {
        src: "/work/qforest/02-maquina.webp",
        alt: "QForest ficha de máquina con especificaciones y tracker GPS",
      },
      {
        src: "/work/qforest/03-geotrack.webp",
        alt: "QForest mapa con la flota en tiempo real",
      },
      {
        src: "/work/qforest/04-vision.webp",
        alt: "QForest cámaras por contrato con estado en vivo",
      },
      {
        src: "/work/qforest/05-camaras.webp",
        alt: "QForest grilla de cámaras en streaming",
      },
    ],
  },
  {
    id: "rhl",
    title: "RHL Real Estate",
    category: "Sitio web",
    description:
      "La corredora publica cada propiedad una sola vez en EasyBroker y aparece sola en su web, siempre actualizada. Diseñé y desarrollé el portal y su integración por API.",
    liveUrl: "https://www.rhlrealestate.cl",
    slidesLabel:
      "RHL Real Estate, portal de propiedades. Vistas de portada con buscador, propiedades destacadas, propiedades exclusivas, listado con filtros y ficha de propiedad.",
    slides: [
      {
        src: "/work/rhl/01-portada.webp",
        alt: "RHL Real Estate portada con buscador de propiedades",
      },
      {
        src: "/work/rhl/02-propiedades-home.webp",
        alt: "RHL Real Estate propiedades destacadas",
      },
      {
        src: "/work/rhl/03-exclusivas.webp",
        alt: "RHL Real Estate carrusel de propiedades exclusivas",
      },
      {
        src: "/work/rhl/04-listado.webp",
        alt: "RHL Real Estate listado de propiedades con filtros",
      },
      {
        src: "/work/rhl/05-ficha.webp",
        alt: "RHL Real Estate ficha de propiedad con galería y contacto",
      },
    ],
  },
  {
    id: "micarro",
    title: "MiCarro · CCU",
    category: "App y web B2B",
    liveUrl: "https://micarroccu.cl/",
    description:
      "Un canal de pedidos en web y app que ayudó a aumentar las ventas digitales de CCU. Construí en Figma la librería de componentes sobre el diseño existente y la marca CCU, y con ella diseñé los flujos de pedido, de los wireframes a las pantallas finales.",
    slidesLabel:
      "MiCarro, portal B2B de pedidos de CCU. Vistas del catálogo web, componentes de botones y cantidades en Figma, pantallas de la app en celular y flujo de pedidos.",
    slides: [
      {
        src: "/work/micarro/05-web.webp",
        alt: "MiCarro catálogo web de productos con filtros",
      },
      {
        src: "/work/micarro/02-botones.webp",
        alt: "MiCarro variantes de botones y selector de cantidad",
      },
      {
        src: "/work/micarro/03-app.webp",
        alt: "MiCarro app en dos celulares: inicio con productos recomendados y listado de pedidos",
      },
      {
        src: "/work/micarro/04-pedidos.webp",
        alt: "MiCarro flujo de historial, detalle y facturas de pedidos",
      },
    ],
  },
  {
    id: "taller-porterias",
    title: "Automatización de porterías · Arauco",
    category: "Investigación UX",
    description:
      "Un equipo alineado en un alcance acotado y un MVP para automatizar el ingreso y egreso de camiones en la planta Cholguán. Mapeé el proceso real en portería y diseñé el taller: Scope Canvas, acuerdos de trabajo y prototipado.",
    slidesLabel:
      "Taller de automatización de porterías para Arauco, en FigJam. Vistas ampliadas del mapeo de ingreso de camiones, Scope Canvas, objetivo del taller, acuerdos para la jornada y agenda completa.",
    slides: [
      {
        src: "/work/taller/01-mapeo.webp",
        alt: "Tablero del taller con ampliación del mapeo de ingreso de camiones en seis pasos",
      },
      {
        src: "/work/taller/02-scope.webp",
        alt: "Ampliación del Scope Canvas con necesidades, propósito, objetivos, acciones y métricas",
      },
      {
        src: "/work/taller/03-objetivo.webp",
        alt: "Ampliación del objetivo del taller: alcance delimitado y un MVP",
      },
      {
        src: "/work/taller/04-acuerdos.webp",
        alt: "Ampliación de los acuerdos para la jornada, en tarjetas con íconos",
      },
      {
        src: "/work/taller/05-agenda.webp",
        alt: "Agenda del taller: presentación, alcance, break, prototipado y cierre en 175 minutos",
      },
    ],
  },
];

export const aboutData = {
  title: "Sobre mí",
  paragraphs: [
    "Soy Juan Andrés Maurelia González, Senior Product Designer con foco en UX/UI y desarrollo front-end.",
    "Llevo 13 años creando productos digitales para consumo masivo, industria forestal, geoespacial, salud y medios. Combino investigación de usuarios, diseño de interfaces y código, así que puedo llevar una idea desde el descubrimiento hasta producción sin que nada se pierda en el traspaso.",
    "Integro IA en todo el proceso, de la investigación al código, para entregar más rápido sin bajar la calidad. He liderado equipos de diseño y trabajado con equipos de distintos países.",
    "Fuera del trabajo: ciclismo, rugby y HYROX.",
  ],
  facts: [
    {
      term: "Ubicación",
      value: "Concepción, Chile",
      timeZone: "America/Santiago",
    },
    {
      term: "Proyectos en",
      flags: [
        { code: "cl", label: "Chile" },
        { code: "es", label: "España" },
        { code: "us", label: "Estados Unidos" },
        { code: "ar", label: "Argentina" },
        { code: "br", label: "Brasil" },
        { code: "uy", label: "Uruguay" },
      ],
    },
    {
      term: "Diseño",
      value:
        "Investigación de usuarios, arquitectura de información, UI, design systems, prototipado, testing de usabilidad, Figma",
    },
    {
      term: "Front-end",
      value:
        "HTML, CSS/SCSS, JavaScript, Vue.js, GSAP, Supabase, Firebase, Vercel, WordPress, apps Smart TV (Tizen, webOS)",
    },
    {
      term: "IA",
      value: "Uso avanzado en investigación, prototipado y desarrollo",
    },
    {
      term: "Gestión",
      value: "Liderazgo de equipos, metodologías ágiles, gestión de stakeholders",
    },
    {
      term: "Idiomas",
      value: "Español nativo · Inglés intermedio",
    },
    {
      term: "En otros lugares",
      links: [
        { label: "LinkedIn", href: "https://www.linkedin.com/in/juanmaurelia/" },
        { label: "Octalink", href: "https://octalink.cl" },
        { label: "Relevent", href: "https://app.relevent.cl" },
      ],
    },
  ] satisfies ProfileFact[],
};

export const testimonialData = {
  quote:
    "He trabajado con muchos diseñadores dirigiendo startups, pero trabajar con Juan Andres estuvo a otro nivel. Comunicación clara, ejecución precisa y resultados que se notaron desde el primer día.",
  author: "Camila Lagos, Estudio Norte",
  avatar: "https://placehold.co/64x64/242424/f9f9f9?text=CL",
  avatarAlt: "Camila Lagos",
};

export const contactCtaData = {
  title: "¿Tienes un proyecto en mente?",
  text: "Cuéntame en qué estás trabajando y dónde necesitas destrabar el diseño o el código.",
  email: "juan.maurelia@gmail.com",
  primary: {
    label: "Escríbeme",
    href: "mailto:juan.maurelia@gmail.com",
  },
  secondary: {
    label: "WhatsApp",
    href: `https://wa.me/56932393772?text=${encodeURIComponent(
      "Hola Juan Andrés, vi tu perfil y quería conversar sobre un proyecto.",
    )}`,
  },
};

export const navData = {
  pages: [
    { label: "Inicio", href: "/profile", current: true },
    { label: "Trabajos", href: "#work" },
    { label: "Sobre mí", href: "#about" },
    { label: "Contacto", href: "#contact" },
  ],
  elsewhere: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/juanmaurelia/" },
    { label: "Octalink", href: "https://octalink.cl" },
  ],
};

export const footerData = {
  copyright: "© 2026 JUAN ANDRÉS MAURELIA",
};
