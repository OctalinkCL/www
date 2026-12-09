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
    id: "altura",
    title: "Altura",
    category: "Sitio web",
    description:
      "Software de reservas y check-in para centros de escalada. El sitio muestra cómo los socios reservan su bloque horario, firman el descargo y entran sin fila.",
    liveUrl: "https://example.com/altura",
    slidesLabel:
      "Altura, sitio web para software de reservas. Vistas de portada, funcionalidades, proceso en tres pasos, caso de cliente y planes.",
    slides: [
      {
        src: "https://placehold.co/1200x1020/f3f4f6/18181b?text=Altura+%C2%B7+01+Portada",
        alt: "Altura portada con selector de horario",
      },
      {
        src: "https://placehold.co/1200x1020/e5e7eb/18181b?text=Altura+%C2%B7+02+Funciones",
        alt: "Altura sección de funcionalidades",
      },
      {
        src: "https://placehold.co/1200x1020/f3f4f6/18181b?text=Altura+%C2%B7+03+Proceso",
        alt: "Altura cómo funciona en tres pasos",
      },
      {
        src: "https://placehold.co/1200x1020/e5e7eb/18181b?text=Altura+%C2%B7+04+Casos",
        alt: "Altura historia de cliente y resultados",
      },
      {
        src: "https://placehold.co/1200x1020/f3f4f6/18181b?text=Altura+%C2%B7+05+Planes",
        alt: "Altura tabla de planes y precios",
      },
    ],
  },
  {
    id: "bruma",
    title: "Bruma",
    category: "Sitio web",
    description:
      "Analista con IA para equipos de seguridad saturados de alertas. Explica cómo Bruma verifica cada incidente, contiene riesgos reales y respeta reglas del equipo.",
    slidesLabel:
      "Bruma, sitio web para plataforma de seguridad. Vistas de portada, flujo de alertas, automatización y métricas.",
    slides: [
      {
        src: "https://placehold.co/1200x1020/14161a/e5e7eb?text=Bruma+%C2%B7+01+Portada",
        alt: "Bruma portada oscura",
      },
      {
        src: "https://placehold.co/1200x1020/1d2026/e5e7eb?text=Bruma+%C2%B7+02+Alertas",
        alt: "Bruma flujo de verificación de alertas",
      },
      {
        src: "https://placehold.co/1200x1020/14161a/e5e7eb?text=Bruma+%C2%B7+03+Reglas",
        alt: "Bruma panel de automatización",
      },
      {
        src: "https://placehold.co/1200x1020/1d2026/e5e7eb?text=Bruma+%C2%B7+04+M%C3%A9tricas",
        alt: "Bruma resultados e impacto",
      },
    ],
  },
  {
    id: "refugio",
    title: "Refugio",
    category: "Sitio web",
    description:
      "Red de cabañas privadas en el sur para escapadas tranquilas. Permite filtrar por ubicación, revisar comodidades y reservar estadías en pocos clics.",
    liveUrl: "https://example.com/refugio",
    slidesLabel:
      "Refugio, sitio web de cabañas privadas. Vistas de portada, catálogo, detalles de cabaña y reserva.",
    slides: [
      {
        src: "https://placehold.co/1200x1020/ece8e1/292524?text=Refugio+%C2%B7+01+Portada",
        alt: "Refugio portada editorial",
      },
      {
        src: "https://placehold.co/1200x1020/e2ddd3/292524?text=Refugio+%C2%B7+02+Destinos",
        alt: "Refugio catálogo de ubicaciones",
      },
      {
        src: "https://placehold.co/1200x1020/ece8e1/292524?text=Refugio+%C2%B7+03+Caba%C3%B1a",
        alt: "Refugio ficha de cabaña",
      },
      {
        src: "https://placehold.co/1200x1020/e2ddd3/292524?text=Refugio+%C2%B7+04+Galer%C3%ADa",
        alt: "Refugio galería interior",
      },
      {
        src: "https://placehold.co/1200x1020/ece8e1/292524?text=Refugio+%C2%B7+05+Reserva",
        alt: "Refugio flujo de reserva",
      },
    ],
  },
  {
    id: "nexo",
    title: "Nexo",
    category: "Sitio web",
    description:
      "Espacio de trabajo para equipos que reparten tareas entre demasiadas herramientas. Recorre funciones clave, puesta en marcha en tres pasos, precios e integraciones.",
    liveUrl: "https://example.com/nexo",
    slidesLabel:
      "Nexo, sitio web para app de productividad. Vistas de portada, funciones, integraciones y precios.",
    slides: [
      {
        src: "https://placehold.co/1200x1020/18181b/f4f4f5?text=Nexo+%C2%B7+01+Portada",
        alt: "Nexo portada de producto",
      },
      {
        src: "https://placehold.co/1200x1020/27272a/f4f4f5?text=Nexo+%C2%B7+02+Funciones",
        alt: "Nexo funciones principales",
      },
      {
        src: "https://placehold.co/1200x1020/18181b/f4f4f5?text=Nexo+%C2%B7+03+Setup",
        alt: "Nexo configuración rápida",
      },
      {
        src: "https://placehold.co/1200x1020/27272a/f4f4f5?text=Nexo+%C2%B7+04+Integraciones",
        alt: "Nexo ecosistema de integraciones",
      },
    ],
  },
  {
    id: "pulso",
    title: "Pulso",
    category: "Sitio web",
    description:
      "Agencia de crecimiento digital enfocada en métricas medibles. La página abre con resultados de campañas, proceso en cuatro pasos y testimonios de clientes.",
    liveUrl: "https://example.com/pulso",
    slidesLabel:
      "Pulso, sitio web para agencia digital. Vistas de portada, resultados, proceso y testimonios.",
    slides: [
      {
        src: "https://placehold.co/1200x1020/1f2937/f9fafb?text=Pulso+%C2%B7+01+Portada",
        alt: "Pulso portada principal",
      },
      {
        src: "https://placehold.co/1200x1020/111827/f9fafb?text=Pulso+%C2%B7+02+Resultados",
        alt: "Pulso casos con métricas",
      },
      {
        src: "https://placehold.co/1200x1020/1f2937/f9fafb?text=Pulso+%C2%B7+03+Proceso",
        alt: "Pulso metodología de trabajo",
      },
      {
        src: "https://placehold.co/1200x1020/111827/f9fafb?text=Pulso+%C2%B7+04+Testimonios",
        alt: "Pulso reseñas de clientes",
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
