# Consultorio Odontológico Dr. Jaime Ortiz — sitio web

Landing page en Next.js + TypeScript + Tailwind CSS. Sin backend ni base de datos: el formulario de citas arma un mensaje y lo envía por WhatsApp.

## Desarrollo local

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Qué editar para personalizar el sitio

Todo el contenido que cambia vive fuera de los componentes, en estos archivos:

- `src/config/siteConfig.ts` — nombre, WhatsApp, teléfono, dirección, horarios, redes sociales, y el perfil del doctor (especialidad, formación, certificaciones). Mientras estos últimos campos queden vacíos, la sección "Nosotros" muestra un aviso de "información pendiente" en vez de inventar datos.
- `src/data/services.ts` — lista de servicios (tarjetas de la sección Servicios y opciones del formulario).
- `src/data/testimonials.ts` — testimonios. Los que están ahora son **placeholders de ejemplo**: reemplazarlos por comentarios reales de pacientes antes de publicitar el sitio (buscar `esPlaceholder: true`).
- `src/data/faq.ts` — preguntas frecuentes.

No hace falta tocar ningún componente para actualizar estos datos.

## Desplegar gratis en Vercel

1. Crear un repositorio en GitHub y subir este proyecto (o pedirme que lo haga).
2. Entrar a [vercel.com](https://vercel.com), crear una cuenta gratuita con GitHub.
3. "Add New Project" → elegir el repositorio → Vercel detecta Next.js automáticamente → "Deploy".
4. Cada vez que se suba un cambio a la rama principal, Vercel vuelve a desplegar solo. La URL gratuita queda como `tu-proyecto.vercel.app` (se puede conectar un dominio propio después).
5. Actualizar `siteConfig.url` en `src/config/siteConfig.ts` con la URL final para que el SEO (metadata, sitemap) apunte correctamente.

## Estructura

```
src/
  app/            → páginas, layout, metadata, sitemap.xml, robots.txt
  components/     → un componente por sección de la landing
  data/           → services.ts, testimonials.ts, faq.ts
  config/         → siteConfig.ts (única fuente de verdad para datos de contacto)
  lib/            → construcción de links de WhatsApp + store de "servicio seleccionado"
```
