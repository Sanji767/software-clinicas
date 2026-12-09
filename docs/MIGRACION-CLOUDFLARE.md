# Migración a Cloudflare Pages (J10) — preparación

**Por qué:** Vercel Hobby prohíbe el uso comercial y cita expresamente los
sitios de afiliación. Antes de activar enlaces de afiliado o formularios de
lead hay que salir de Hobby. Cloudflare Pages Free permite uso comercial,
ancho de banda ilimitado, 500 builds/mes y 20.000 archivos. Alternativa sin
migración: Vercel Pro (20 $/mes).

**Estado:** preparación hecha el 7 dic 2026. Producción sigue en Vercel; nada
de esto afecta al sitio actual.

## Ya preparado en el repo
- `public/_redirects`: las 28 redirecciones `/go/[slug]` → web oficial (302),
  generadas desde `src/data/webs.json` con `scripts/generar_redirects.py`.
  En estático no hay route handler, así que Cloudflare las sirve desde aquí.
- `public/_headers`: cabeceras de seguridad y caché para Cloudflare Pages.
- El sitio es SSG (Next.js 15): todas las páginas se generan en build salvo
  `/go/[slug]` (cubierto por _redirects) y la imagen OG dinámica, que en
  estático se genera también en build.

## Pasos cuando Mohamed dé el ok (necesita su cuenta)
1. Crear cuenta gratuita de Cloudflare (o usar la suya si la tiene).
2. Pages → conectar el repo GitHub `Sanji767/software-clinicas`.
   Build command: `npm run build` con salida estática (`output: "export"`
   en next.config, a activar solo en la rama/entorno de Cloudflare) o el
   adaptador `@cloudflare/next-on-pages` si se quiere mantener SSR.
   Recomendado: export estático, más simple y rápido para este sitio.
3. Desplegar en la URL `*.pages.dev` y verificar: portada, una ficha, una
   comparativa con análisis, /webs-para-clinicas, /go/serenna (302 a
   serenna.es), sitemap.xml y robots.txt.
4. Conectar el dominio definitivo (softwareclinicas.es se perdió el 8 dic 2026;
   ver docs/PROPUESTA-DOMINIO.md — compra pendiente del ok de Mohamed):
   si el registrador es Cloudflare, DNS nativo; si es otro, apuntar los
   nameservers o crear los registros que pida Pages.
5. Verificar en vivo con el dominio, revisar Search Console (cambio de
   propiedad si aplica) y solo entonces retirar el proyecto de Vercel.

## Riesgos y notas
- `output: "export"` desactiva el optimizador de imágenes de Next: usamos
  `<img>` con width/height, así que no hay impacto.
- Los formularios futuros (leads, alertas) necesitarán Pages Functions o un
  servicio externo (Resend); no bloquea la migración del sitio actual.
- No migrar producción sin verificar antes el despliegue `*.pages.dev`
  completo en móvil (overflow 0) y escritorio.
