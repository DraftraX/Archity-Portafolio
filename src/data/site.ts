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

export const founder = { name: "Manuel Gómez", href: "https://draftrax.archity.pe" };

export const cta = t("Cuéntanos tu proyecto", "Tell us about your project");

export const nav = [
  { href: "/#servicios", label: t("Qué hacemos", "What we do") },
  { href: "/#conexion", label: t("Cómo se conecta", "How it connects") },
  { href: "/about", label: t("Nosotros", "About") },
  { href: "/contact", label: t("Contacto", "Contact") },
];

export const facts = [
  { title: t("Software web", "Web software"), text: t("Hecho para tu forma de trabajar.", "Built around how you work.") },
  { title: t("Inteligencia artificial", "Artificial intelligence"), text: t("Responde con la información de tu empresa.", "Answers with your company's information.") },
  { title: t("Nube", "Cloud"), text: t("Tu sistema en internet y funcionando.", "Your system online and running.") },
];

/** Ejemplos de servicios que se ven en la pila de tarjetas de la portada. */
export const examples = [
  {
    title: t("Asistente de ventas", "Sales assistant"),
    text: t("Responde consultas y pasa el contacto al equipo.", "Answers questions and hands the contact to your team."),
    tags: [t("WhatsApp", "WhatsApp"), t("Web", "Web")],
  },
  {
    title: t("Sistema de gestión", "Management system"),
    text: t("Ventas, contratos y cobranzas en un solo lugar.", "Sales, contracts and collections in one place."),
    tags: [t("Ventas", "Sales"), t("Cobranzas", "Collections")],
  },
  {
    title: t("Tienda en línea", "Online store"),
    text: t("Tus clientes eligen, pagan y tú recibes el pedido.", "Customers choose and pay, and you get the order."),
    tags: [t("Web", "Web"), t("Pagos", "Payments")],
  },
  {
    title: t("Sistema en la nube", "System in the cloud"),
    text: t("Publicado, con dominio, certificado y seguimiento.", "Published, with domain, certificate and monitoring."),
    tags: [t("Servidor", "Server"), t("Dominio", "Domain")],
  },
];

export const companies = [
  { name: "Flamingo Residencial", src: "/logos/mono/flamingo.webp", width: 487, height: 128 },
  { name: "Grupo Pineda", src: "/logos/mono/grupo-pineda.webp", width: 280, height: 128 },
  { name: "Peru Builds", src: "/logos/mono/peru-builds.webp", width: 446, height: 128 },
  { name: "Ikigai", src: "/logos/mono/ikigai.webp", width: 407, height: 128 },
];

export type SourceId = "whatsapp" | "correo" | "web" | "excel" | "pagos";

export const sources: { id: SourceId; label: Text }[] = [
  { id: "whatsapp", label: t("WhatsApp", "WhatsApp") },
  { id: "correo", label: t("Correo", "Email") },
  { id: "web", label: t("Web", "Web") },
  { id: "excel", label: t("Excel", "Excel") },
  { id: "pagos", label: t("Pagos", "Payments") },
];

export interface FlowStep {
  id: string;
  title: Text;
  text: Text;
  sources: SourceId[];
  result: { title: Text; rows: { label: Text; state: Text }[] };
}

export const flowSteps: FlowStep[] = [
  {
    id: "reunir",
    title: t("Reúne lo que llega", "Gathers what comes in"),
    text: t("Los mensajes, formularios y archivos que hoy están regados pasan a un solo lugar.", "Messages, forms and files that are scattered today go to one place."),
    sources: ["whatsapp", "correo", "web", "excel"],
    result: {
      title: t("Una sola bandeja", "A single inbox"),
      rows: [
        { label: t("Consulta por WhatsApp", "Question on WhatsApp"), state: t("Nueva", "New") },
        { label: t("Pedido por correo", "Order by email"), state: t("Nuevo", "New") },
        { label: t("Formulario de la web", "Website form"), state: t("Nuevo", "New") },
      ],
    },
  },
  {
    id: "responder",
    title: t("Responde las consultas", "Answers questions"),
    text: t("Un asistente contesta con la información de tu empresa y pasa el caso a una persona cuando hace falta.", "An assistant replies with your company's information and hands over to a person when needed."),
    sources: ["whatsapp", "web"],
    result: {
      title: t("Asistente de la empresa", "Company assistant"),
      rows: [
        { label: t("Pregunta por un servicio", "Asks about a service"), state: t("Respondida", "Answered") },
        { label: t("Pide hablar con alguien", "Asks for a person"), state: t("Al equipo", "To the team") },
        { label: t("Deja su contacto", "Leaves contact details"), state: t("Guardado", "Saved") },
      ],
    },
  },
  {
    id: "registrar",
    title: t("Registra la venta y el cobro", "Records sale and payment"),
    text: t("El pedido, el pago y el comprobante comparten los mismos datos. Nadie los vuelve a escribir.", "Order, payment and receipt share the same data. Nobody types it twice."),
    sources: ["web", "excel", "pagos"],
    result: {
      title: t("Venta de principio a fin", "Sale from start to finish"),
      rows: [
        { label: t("Pedido", "Order"), state: t("Registrado", "Recorded") },
        { label: t("Pago", "Payment"), state: t("Anotado", "Logged") },
        { label: t("Comprobante", "Receipt"), state: t("Emitido", "Issued") },
      ],
    },
  },
  {
    id: "ver",
    title: t("Te muestra cómo va", "Shows how it is going"),
    text: t("Ves lo pendiente y lo cerrado sin pedirle un reporte a nadie.", "See what is pending and what is done without asking anyone for a report."),
    sources: ["whatsapp", "correo", "web", "excel", "pagos"],
    result: {
      title: t("Vista del día", "Today at a glance"),
      rows: [
        { label: t("Consultas sin responder", "Unanswered questions"), state: t("A la vista", "In view") },
        { label: t("Cobros pendientes", "Pending payments"), state: t("A la vista", "In view") },
        { label: t("Ventas cerradas", "Closed sales"), state: t("A la vista", "In view") },
      ],
    },
  },
];

export const services = [
  {
    id: "software",
    title: t("Software web a medida", "Custom web software"),
    summary: t("Sistemas y páginas web hechos para la forma en que trabaja tu negocio.", "Systems and websites built around the way your business works."),
    delivers: [
      t("Sistemas de gestión: ventas, contratos, cobranzas, almacén", "Management systems: sales, contracts, collections, inventory"),
      t("Páginas web, portales y tiendas en línea", "Websites, portals and online stores"),
      t("Facturación electrónica y pagos en línea", "Electronic invoicing and online payments"),
    ],
  },
  {
    id: "ia",
    title: t("Inteligencia artificial para tu empresa", "AI for your company"),
    summary: t("Quitamos tareas repetitivas y respondemos consultas con la información de tu empresa.", "We remove repetitive tasks and answer questions using your company's information."),
    delivers: [
      t("Asistentes de chat para tu web", "Chat assistants for your website"),
      t("Conexión con WhatsApp para atender prospectos", "WhatsApp integration to handle leads"),
      t("Tareas que pasan solas de un sistema a otro", "Tasks that move from one system to another on their own"),
    ],
  },
  {
    id: "nube",
    title: t("La nube para tu sistema", "The cloud for your system"),
    summary: t("Ponemos tu sistema en internet y nos ocupamos de que siga funcionando.", "We put your system online and keep it running."),
    delivers: [
      t("Servidores, dominios y certificados de seguridad", "Servers, domains and security certificates"),
      t("Publicación de versiones nuevas", "Releasing new versions"),
      t("Seguimiento del funcionamiento y corrección de fallas", "Monitoring and fixing failures"),
    ],
  },
];

export const steps = [
  {
    title: t("Primero entendemos el problema", "First we understand the problem"),
    text: t("Antes de diseñar nada, definimos qué necesita resolver el negocio y quién va a usar el sistema.", "Before designing anything, we define what the business needs to solve and who will use the system."),
  },
  {
    title: t("Probamos con quienes lo usarán", "We test with the people who will use it"),
    text: t("Mostramos bocetos y versiones tempranas a tu equipo, y corregimos cuando todavía cuesta poco.", "We show sketches and early versions to your team, and fix things while it is still cheap."),
  },
  {
    title: t("Diseñamos para un mal día", "We design for a bad day"),
    text: t("Señal débil, cierre de mes, cliente apurado: el sistema tiene que seguir siendo claro.", "Weak signal, month-end, a customer in a hurry: the system still has to be clear."),
  },
];

export const faqs = [
  {
    q: t("¿Qué tipo de software hacen?", "What kind of software do you build?"),
    a: t("Software web: sistemas de gestión, páginas web, portales y tiendas en línea.", "Web software: management systems, websites, portals and online stores."),
  },
  {
    q: t("¿Cuánto cuesta y cuánto demora?", "How much does it cost and how long does it take?"),
    a: t("Depende de lo que necesites resolver. Cuéntanos tu caso y lo revisamos contigo antes de darte una respuesta.", "It depends on what you need to solve. Tell us your case and we go over it with you before answering."),
  },
  {
    q: t("Ya tengo un sistema. ¿Pueden llevarlo a la nube?", "I already have a system. Can you move it to the cloud?"),
    a: t("Cuéntanos con qué está hecho y dónde corre hoy. Con eso vemos qué conviene.", "Tell us what it is built with and where it runs today. With that we see what makes sense."),
  },
  {
    q: t("¿La inteligencia artificial reemplaza a mi equipo?", "Does AI replace my team?"),
    a: t("No es la idea. Quita tareas repetitivas y responde consultas con la información de tu empresa. Las decisiones siguen siendo de tu equipo.", "That is not the idea. It removes repetitive tasks and answers questions with your company's information. Your team still makes the decisions."),
  },
  {
    q: t("¿Dónde están?", "Where are you?"),
    a: t("Somos una empresa peruana con presencia en Tarapoto y Lima.", "We are a Peruvian company with a presence in Tarapoto and Lima."),
  },
];
