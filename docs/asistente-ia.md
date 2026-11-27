# Asistente de Archity: Gemini y WhatsApp

## Activar el chat del sitio

1. Entra a [Google AI Studio](https://aistudio.google.com/apikey) con tu cuenta de Google. Acepta las condiciones y crea o selecciona un proyecto; después crea una clave de Gemini. Si el proyecto ya existe en Google Cloud y no aparece, impórtalo desde la sección Projects de AI Studio.
2. Comprueba en [precios y límites de Gemini](https://ai.google.dev/gemini-api/docs/pricing) que tu proyecto tenga disponible el nivel gratuito para `gemini-3.1-flash-lite`. Los límites dependen del proyecto y pueden cambiar. No actives facturación si quieres mantenerte únicamente en el nivel gratuito.
3. En Cloudflare, abre **Workers & Pages**, selecciona el proyecto de Archity y entra a **Settings → Variables and Secrets → Add**. En el entorno de producción, crea `GEMINI_API_KEY`, pega allí la clave, selecciona **Encrypt** y guarda.
4. Vuelve a desplegar la versión de producción para que la función reciba el secreto y prueba el botón «¿Hablamos?» en el sitio. No pegues la clave en el código, GitHub ni una conversación.

La función de `/api/chat` consulta Gemini desde el servidor y no entrega la clave al navegador. Si el secreto no está configurado, el chat ofrece contactar al equipo por WhatsApp. El historial permanece en la página durante la sesión; el mensaje se envía a Google para obtener la respuesta. Google indica que el contenido del nivel gratuito puede utilizarse para mejorar sus productos: evita compartir información confidencial hasta elegir el tratamiento de datos adecuado.

El límite por IP incluido en la función es una protección básica por instancia, no una cuota global estricta. Antes de ampliar el uso público, configura una regla de limitación para `/api/chat` en Cloudflare y revisa las cuotas del proyecto en Google AI Studio.

## Conectar WhatsApp y reservar visitas

El botón del sitio solo abre una conversación normal de WhatsApp. La conexión automática y las reservas **todavía no están activadas**.

1. Crea o usa tu cuenta de Meta Business y una app con **WhatsApp Business Platform / Cloud API**. Comienza con el número de prueba que ofrece Meta y completa la configuración y verificaciones que solicite la plataforma. [Documentación oficial de Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview/).
2. Para conservar el número actual, revisa primero si tu cuenta y número cumplen las condiciones de uso conjunto de la app WhatsApp Business y la API. No desconectes ni migres el número sin comprobar esa elegibilidad.
3. Un servidor recibe los mensajes mediante un **webhook verificado**, valida las solicitudes de Meta, evita procesar dos veces el mismo mensaje y consulta Gemini con información aprobada de Archity. Luego responde por Cloud API y permite transferir la conversación a una persona. Guarda los tokens y secretos únicamente en el servidor.
4. Conecta un calendario de la empresa mediante OAuth con permisos limitados. Para una visita, el agente debe pedir proyecto, nombre, fecha y hora; consultar disponibilidad con [freeBusy](https://developers.google.com/workspace/calendar/api/v3/reference/freebusy/query); confirmar los datos con el cliente; y solo decir «reservado» después de [crear el evento](https://developers.google.com/workspace/calendar/api/guides/create-events) correctamente. Usa la zona `America/Lima` y un mecanismo que evite reservas duplicadas.
5. La carpeta local de Vinkula incluye una especificación de puente para WhatsApp Web. Hay que revisar la implementación y el estado de producción de Vinkula antes de reutilizarla; no equivale por sí sola a tener la Cloud API y el calendario conectados.

Meta puede cobrar según el tipo de mensaje y las condiciones aplicables. Revisa sus [precios vigentes](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/) y las reglas para mensajes y plantillas antes de activar campañas o recordatorios.
