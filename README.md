# archity.pe

Sitio de Archity, empresa de software en Perú (Tarapoto y Lima). Presenta sus cuatro líneas (Dev, Cloud, AI y Labs), los casos AltoPlanta, Flamingo Residencial y ERP Grupo Pineda, y los productos propios Vinkula y Sencillo.

Hecho con Astro 5 y Tailwind CSS 4, publicado en Cloudflare Pages.

## Comandos

```bash
npm ci
npm run dev
npm run build
npm test
```

## Dónde está cada cosa

| Ruta | Contenido |
|---|---|
| `src/data/site.ts` | Textos, servicios, casos, productos, clientes y contacto (español e inglés) |
| `src/data/brand.ts` | Símbolo y logotipos de Archity y sus submarcas, en trazados SVG |
| `src/components/` | Secciones y piezas de la interfaz |
| `src/pages/` | Rutas públicas |
| `public/shots/` | Capturas reales de los productos |
| `public/_headers`, `public/_redirects` | Cabeceras de seguridad y redirecciones de Cloudflare Pages |
| `functions/api/chat.js` | Asistente del sitio (función de Cloudflare Pages) |

## Marca

Blanco, negro, azul `#0266FF` y un gris neutro para texto secundario. Letra Schibsted Grotesk, servida desde el propio sitio.

## Asistente

Necesita el secreto `GEMINI_API_KEY` en producción. Sin él, ofrece escribir por WhatsApp. Ver [docs/asistente-ia.md](docs/asistente-ia.md).

## Contacto

[contacto@archity.pe](mailto:contacto@archity.pe) · [WhatsApp +51 940 771 896](https://wa.me/51940771896)
