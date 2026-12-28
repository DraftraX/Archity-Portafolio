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
    title: t("Software web a medida", "Custom web software"),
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
    title: t("La nube para tu sistema", "The cloud for your system"),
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
    title: t("Inteligencia artificial para tu empresa", "AI for your company"),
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
      t("AltoPlanta: plataforma para inmobiliarias", "AltoPlanta: platform for real estate companies"),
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
  altoplanta: { src: "/shots/altoplanta-inicio.webp", width: 1440, height: 792, alt: "Portada de altoplanta.com con su buscador" },
  flamingo: { src: "/shots/flamingo-inicio.webp", width: 1440, height: 530, alt: "Portada de flamingo.pe con una vista aérea del proyecto" },
} satisfies Record<string, Shot>;

export interface Case {
  name: string;
  role: Text;
  shot?: Shot;
  live?: { href: string; label: string };
  href: string;
  logo: { src: string; width: number; height: number };
  problem: Text;
  built: Text;
  result: Text;
}

export const cases: Case[] = [
  {
    name: "AltoPlanta",
    role: t("Nuestro sistema estrella", "Our flagship system"),
    href: "/productos/altoplanta",
    logo: { src: "/logos/altoplanta-logo.webp", width: 512, height: 512 },
    shot: shots.altoplanta,
    problem: t(
      "Muchas empresas inmobiliarias publican, atienden y cobran con herramientas que no se hablan entre sí.",
      "Many real estate companies publish, follow up and collect with tools that do not talk to each other.",
    ),
    built: t(
      "Una plataforma web para muchas empresas a la vez, cada una con su marca, su equipo y sus datos separados.",
      "A web platform for many companies at once, each with its own brand, team and separate data.",
    ),
    result: t(
      "Está en línea, con agencias registradas que publican en ella.",
      "It is live, with registered agencies publishing on it.",
    ),
    live: { href: "https://altoplanta.com/", label: "altoplanta.com" },
  },
  {
    name: "Flamingo Residencial",
    role: t("Cliente", "Client"),
    href: "/productos/proyect-flamingo",
    logo: { src: "/logos/flamingo-trusted.png", width: 1311, height: 380 },
    shot: shots.flamingo,
    problem: t(
      "Necesitaba una web propia para presentar su proyecto y recibir consultas.",
      "They needed their own website to present the project and receive enquiries.",
    ),
    built: t(
      "Su página web completa: diseño, desarrollo, vista aérea y un recorrido interactivo.",
      "Their complete website: design, development, aerial view and an interactive tour.",
    ),
    result: t(
      "Está en línea: el visitante recorre el proyecto y escribe por WhatsApp.",
      "It is live: visitors tour the project and write on WhatsApp.",
    ),
    live: { href: "https://flamingo.pe/", label: "flamingo.pe" },
  },
  {
    name: "ERP Grupo Pineda",
    role: t("Cliente", "Client"),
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

/** Recorrido de una venta dentro de un sistema: se ve en la ventana de la portada. */
export const flow = [
  { name: t("Pedido", "Order"), text: t("El cliente pide y queda registrado.", "The customer orders and it is recorded.") },
  { name: t("Almacén", "Stock"), text: t("Se aparta lo que hay en stock.", "Available stock is set aside.") },
  { name: t("Despacho", "Dispatch"), text: t("La entrega sale con su guía.", "The delivery leaves with its paperwork.") },
  { name: t("Factura", "Invoice"), text: t("Se emite con los mismos datos.", "It is issued with the same data.") },
  { name: t("Cobro", "Payment"), text: t("Se anota el pago y la venta se cierra.", "The payment is logged and the sale closes.") },
];
