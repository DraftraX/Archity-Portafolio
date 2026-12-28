# archity.pe

Sitio de Archity, empresa de software web en Perú (Tarapoto y Lima). Presenta sus servicios (software web, inteligencia artificial y nube), las empresas con las que trabaja, sus herramientas y cómo contactarla. No publica fichas de sistemas.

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
| `src/data/site.ts` | Textos, servicios, empresas, preguntas y contacto (español e inglés) |
| `src/data/brand.ts` | Símbolo y logotipos de Archity, en trazados SVG |
| `src/data/icons.ts` | Iconos de las herramientas (trazados de Simple Icons) |
| `public/logos/mono/` | Logos de empresas en blanco, para el fondo azul; los originales están en `public/logos/` |
| `src/components/` | Secciones y piezas de la interfaz |
| `src/pages/` | Rutas públicas |
| `public/_headers`, `public/_redirects` | Cabeceras de seguridad y redirecciones de Cloudflare Pages |
| `functions/api/chat.js` | Asistente del sitio (función de Cloudflare Pages) |

## Marca

Gris cálido (`#F7F5F2`, marco `#D5D1CA`), azul marino (`#282F44`) y un acento naranja (`#DF5630`; `#C2431E` cuando lleva texto blanco). Letra Schibsted Grotesk, servida desde el propio sitio.

## Asistente

Necesita el secreto `GEMINI_API_KEY` en producción. Sin él, ofrece escribir por WhatsApp. Ver [docs/asistente-ia.md](docs/asistente-ia.md).

## Contacto

[contacto@archity.pe](mailto:contacto@archity.pe) · [WhatsApp +51 940 771 896](https://wa.me/51940771896)
