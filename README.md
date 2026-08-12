# Consultorio Odontológico Dr. Jaime Ortiz — sitio web

Landing page en Next.js + TypeScript + Tailwind CSS, más 4 páginas de servicio para campañas de Google Ads. Sin backend ni base de datos: todos los formularios y botones arman un mensaje y lo envían por WhatsApp.

## Desarrollo local

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Rutas del sitio

- `/` — página institucional (hero, servicios, sobre el doctor, testimonios, formulario de cita, ubicación, FAQ).
- `/profilaxis`, `/resinas`, `/aclaramiento`, `/protesis` — landing pages de conversión para Google Ads, una por servicio prioritario. Cada una tiene su propio precio, mensaje de WhatsApp, testimonios relacionados y metadata SEO.

## Qué editar para personalizar el sitio

Todo el contenido que cambia vive fuera de los componentes, en estos archivos:

- `src/config/siteConfig.ts` — nombre, WhatsApp, teléfono, dirección, horarios, redes sociales, y el perfil del doctor (formación, diplomados).
- `src/data/services.ts` — lista completa de servicios (grid de la sección Servicios y opciones del formulario de cita). El orden es la prioridad comercial: no reordenar sin querer afectar las campañas.
- `src/data/campaignServices.ts` — **precios, promociones, beneficios, "qué incluye", FAQ y mensaje de WhatsApp de cada una de las 4 landing pages**. Es la única fuente de verdad para precios — editar solo acá (por ejemplo, la promoción de aclaramiento `"2 personas por $150"`).
- `src/data/testimonials.ts` — testimonios de pacientes (vienen atribuidos por tratamiento, no por nombre).
- `src/data/faq.ts` — preguntas frecuentes generales de la página de inicio.

No hace falta tocar ningún componente para actualizar estos datos.

## Google Analytics 4 y Google Ads

El sitio ya dispara eventos de conversión (`click_whatsapp`, `click_whatsapp_profilaxis`, `click_whatsapp_resina`, `click_whatsapp_aclaramiento`, `click_whatsapp_protesis`, `click_agendar`, `view_profilaxis`, `view_resinas`, `view_aclaramiento`, `view_protesis` — ver `src/lib/analytics.ts`), pero **no carga ningún script de Google hasta que configures los IDs**:

1. Copiar `.env.example` a `.env.local` (desarrollo) y completar:
   - `NEXT_PUBLIC_GA_ID` → Measurement ID de GA4 (`G-XXXXXXXXXX`).
   - `NEXT_PUBLIC_GOOGLE_ADS_ID` → ID de conversión de Google Ads (`AW-XXXXXXXXXX`).
2. En producción: Vercel → tu proyecto → **Settings → Environment Variables** → agregar las mismas dos variables → volver a desplegar (Vercel → Deployments → Redeploy, o simplemente hacer un nuevo `git push`).

Con eso alcanza: `src/components/GoogleAnalytics.tsx` carga `gtag.js` y configura ambos IDs automáticamente si están presentes.

### Google Tag Manager (opcional, no instalado todavía)

No se instaló GTM para no agregar dependencias que hoy no usás. Cuando lo necesites, alcanza con pegar el script de GTM directamente en `src/app/layout.tsx`, dentro del `<body>`, antes de `<GoogleAnalytics />` — sin instalar ningún paquete nuevo.

## Desplegar gratis en Vercel

1. Crear un repositorio en GitHub y subir este proyecto (o pedirme que lo haga).
2. Entrar a [vercel.com](https://vercel.com), crear una cuenta gratuita con GitHub.
3. "Add New Project" → elegir el repositorio → Vercel detecta Next.js automáticamente → "Deploy".
4. Cada vez que se suba un cambio a la rama principal, Vercel vuelve a desplegar solo. La URL gratuita queda como `tu-proyecto.vercel.app` (se puede conectar un dominio propio después).
5. Si cambia la URL del sitio, actualizar `siteConfig.url` en `src/config/siteConfig.ts` para que el SEO (metadata, sitemap, canonical) apunte correctamente.

## Estructura

```
src/
  app/
    page.tsx              → home
    profilaxis/page.tsx    → landing de campaña
    resinas/page.tsx        → landing de campaña
    aclaramiento/page.tsx    → landing de campaña
    protesis/page.tsx        → landing de campaña
    layout.tsx             → fuentes, metadata global, JSON-LD, Google Analytics
    sitemap.ts / robots.ts
  components/     → un componente por sección; ServiceLandingPage.tsx arma las 4 landing pages
  data/           → services.ts, campaignServices.ts (precios), testimonials.ts, faq.ts
  config/         → siteConfig.ts (única fuente de verdad para datos de contacto)
  lib/            → whatsapp.ts (links), analytics.ts (eventos), seo.ts (metadata por servicio)
```
