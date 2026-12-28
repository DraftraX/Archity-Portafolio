export type Text = { es: string; en: string };

const t = (es: string, en: string): Text => ({ es, en });

export const contact = {
  email: "contacto@archity.pe",
  phone: "+51 940 771 896",
  whatsapp: "https://wa.me/51940771896?text=Hola%20Archity%2C%20quiero%20contarles%20sobre%20mi%20proyecto.",
  linkedin: "https://www.linkedin.com/company/archit-tech/",
  facebook: "https://www.facebook.com/profile.php?id=61590953622590",
  places: "Tarapoto y Lima, Perú",
};

export const cta = t("Cuéntanos tu proyecto", "Tell us about your project");

export const nav = [
  { href: "/#servicios", label: t("Qué hacemos", "What we do") },
  { href: "/case-studies", label: t("Casos", "Work") },
  { href: "/about", label: t("Nosotros", "About") },
  { href: "/contact", label: t("Contacto", "Contact") },
];

export const services = [
  {
    id: "dev",
    lockup: "dev" as const,
    name: "Archity Dev",
    title: t("Desarrollo a medida", "Custom development"),
    summary: t(
      "Sistemas y páginas web hechos para la forma en que trabaja tu negocio.",
      "Systems and websites built around the way your business works.",
    ),
    delivers: [
      t("Sistemas de gestión: ventas, contratos, cobranzas, almacén", "Management systems: sales, contracts, collections, inventory"),
      t("Páginas web, portales y tiendas en línea", "Websites, portals and online stores"),
      t("Facturación electrónica y pagos en línea", "Electronic invoicing and online payments"),
    ],
  },
  {
    id: "cloud",
    lockup: "cloud" as const,
    name: "Archity Cloud",
    title: t("Infraestructura y operación", "Infrastructure and operations"),
    summary: t(
      "Ponemos tu sistema en internet y nos ocupamos de que siga funcionando.",
      "We put your system online and keep it running.",
    ),
    delivers: [
      t("Servidores, dominios y certificados de seguridad", "Servers, domains and security certificates"),
      t("Publicación de versiones nuevas", "Releasing new versions"),
      t("Seguimiento del funcionamiento y corrección de fallas", "Monitoring and fixing failures"),
    ],
  },
  {
    id: "ai",
    lockup: "ai" as const,
    name: "Archity AI",
    title: t("Automatización y asistentes", "Automation and assistants"),
    summary: t(
      "Quitamos tareas repetitivas y respondemos consultas con la información de tu empresa.",
      "We remove repetitive tasks and answer questions using your company's information.",
    ),
    delivers: [
      t("Asistentes de chat para tu web", "Chat assistants for your website"),
      t("Conexión con WhatsApp para atender prospectos", "WhatsApp integration to handle leads"),
      t("Tareas que pasan solas de un sistema a otro", "Tasks that move from one system to another on their own"),
    ],
  },
  {
    id: "labs",
    lockup: "labs" as const,
    name: "Archity Labs",
    title: t("Productos propios", "Our own products"),
    summary: t(
      "Creamos y mantenemos nuestro propio software, y lo usamos para aprender qué funciona.",
      "We build and maintain our own software, and use it to learn what works.",
    ),
    delivers: [
      t("Vinkula: seguimiento de clientes y ventas", "Vinkula: customer and sales follow-up"),
      t("Sencillo: contratos, cuotas y cobranzas", "Sencillo: contracts, instalments and collections"),
    ],
  },
];

export interface Shot {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export const shots = {
  altoplanta: {
    src: "/shots/altoplanta-inicio.webp",
    width: 1440,
    height: 792,
    alt: "Portada de altoplanta.com con el buscador de terrenos y viviendas por ciudad o distrito",
  },
  altoplantaMapa: {
    src: "/shots/altoplanta-mapa.webp",
    width: 1440,
    height: 440,
    alt: "Mapa del Perú en AltoPlanta junto a la lista de propiedades publicadas",
  },
  flamingo: {
    src: "/shots/flamingo-inicio.webp",
    width: 1440,
    height: 870,
    alt: "Portada de flamingo.pe con la vista aérea del proyecto en Tarapoto",
  },
  flamingoPlano: {
    src: "/shots/flamingo-masterplan.webp",
    width: 1136,
    height: 612,
    alt: "Masterplan 360° de Flamingo Residencial: foto aérea con los lotes marcados por manzana",
  },
} satisfies Record<string, Shot>;

export interface Case {
  name: string;
  href: string;
  logo: { src: string; width: number; height: number };
  shot?: Shot;
  problem: Text;
  built: Text;
  result: Text;
  live?: { href: string; label: string };
}

export const cases: Case[] = [
  {
    name: "AltoPlanta",
    href: "/productos/altoplanta",
    logo: { src: "/logos/altoplanta-logo.webp", width: 512, height: 512 },
    shot: shots.altoplanta,
    problem: t(
      "Quien busca un terreno necesita saber dónde está y cómo se ve antes de ir a visitarlo.",
      "Land buyers need to know where a plot is and what it looks like before visiting.",
    ),
    built: t(
      "Un portal inmobiliario con búsqueda en mapa, planos de lotes, recorridos 360° y una página propia para cada inmobiliaria.",
      "A real estate portal with map search, lot plans, 360° tours and a dedicated page for each agency.",
    ),
    result: t(
      "Está en línea: se pueden buscar propiedades por ciudad y verlas sobre el mapa.",
      "It is live: you can search properties by city and see them on the map.",
    ),
    live: { href: "https://altoplanta.com/", label: "altoplanta.com" },
  },
  {
    name: "Flamingo Residencial",
    href: "/productos/proyect-flamingo",
    logo: { src: "/logos/flamingo-trusted.png", width: 1311, height: 380 },
    shot: shots.flamingo,
    problem: t(
      "Mostrar un proyecto de lotes a personas que todavía no pueden recorrerlo.",
      "Showing a land development to people who cannot walk through it yet.",
    ),
    built: t(
      "La web del proyecto, con vista aérea y un masterplan 360° sobre foto de dron que muestra los lotes y el entorno.",
      "The project website, with aerial views and a 360° masterplan on drone photography showing the lots and surroundings.",
    ),
    result: t(
      "Está en línea: el visitante recorre el masterplan y puede escribir por WhatsApp.",
      "It is live: visitors explore the masterplan and can message on WhatsApp.",
    ),
    live: { href: "https://flamingo.pe/", label: "flamingo.pe" },
  },
  {
    name: "ERP Grupo Pineda",
    href: "/productos/grupo-pineda",
    logo: { src: "/logos/grupo-pineda-logo.svg", width: 1150, height: 550 },
    problem: t(
      "Varias empresas del grupo, de concreto, cantera, maquinaria y distribución, que había que gestionar juntas.",
      "Several group companies, in concrete, quarry, machinery and distribution, that had to be managed together.",
    ),
    built: t(
      "Un sistema de gestión para varias empresas: plantas de concreto, producción de cantera, flota, almacenes y facturación electrónica.",
      "A multi-company management system: concrete plants, quarry output, fleet, warehouses and electronic invoicing.",
    ),
    result: t(
      "Es de uso interno del grupo, por eso no publicamos capturas.",
      "It is used internally by the group, so we do not publish screenshots.",
    ),
  },
];

export const products = [
  {
    name: "Vinkula",
    href: "/productos/vinkula",
    logo: { src: "/logos/vinkula-logo.svg", width: 400, height: 395 },
    text: t(
      "Organiza prospectos, conversaciones y oportunidades de venta en una sola bandeja.",
      "Organizes leads, conversations and sales opportunities in a single inbox.",
    ),
  },
  {
    name: "Sencillo",
    href: "/productos/sencillo",
    logo: { src: "/logos/sencillo-logo.svg", width: 897, height: 789 },
    text: t(
      "Gestiona contratos, cronogramas de cuotas y cobranzas de cada venta.",
      "Manages contracts, payment schedules and collections for every sale.",
    ),
  },
];

export const steps = [
  {
    title: t("Primero entendemos el problema", "First we understand the problem"),
    text: t(
      "Antes de diseñar nada, definimos qué necesita resolver el negocio y quién va a usar el sistema.",
      "Before designing anything, we define what the business needs to solve and who will use the system.",
    ),
  },
  {
    title: t("Probamos con quienes lo usarán", "We test with the people who will use it"),
    text: t(
      "Mostramos bocetos y versiones tempranas a tu equipo, y corregimos cuando todavía cuesta poco.",
      "We show sketches and early versions to your team, and fix things while it is still cheap.",
    ),
  },
  {
    title: t("Diseñamos para un mal día", "We design for a bad day"),
    text: t(
      "Señal débil, cierre de mes, cliente apurado: el sistema tiene que seguir siendo claro.",
      "Weak signal, month-end, a customer in a hurry: the system still has to be clear.",
    ),
  },
];

export const clients = [
  { name: "Flamingo Residencial", logo: "/logos/flamingo-trusted.png", width: 1311, height: 380 },
  { name: "Grupo Pineda", logo: "/logos/grupo-pineda-logo.svg", width: 1150, height: 550 },
  { name: "Peru Builds", logo: "/logos/peru-builds-logo.png", width: 1600, height: 560 },
  { name: "Ikigai Condominio Campestre", logo: "/logos/ikigai-logo.png", width: 554, height: 554 },
];
