# Activación con el dominio definitivo (J11 + J12 + J14)

> Actualizado 9 dic 2026 (J14): softwareclinicas.es se perdió (registrado por
> otra persona el 8 dic) y ya NO es nuestro — no usarlo ni su correo
> hola@softwareclinicas.es en ninguna parte. La propuesta de alternativas
> verificadas está en docs/PROPUESTA-DOMINIO.md; la compra espera la elección
> y el ok de pago de Mohamed. En esta checklist, «el dominio» = el que se compre.

Checklist para el día que el dominio elegido esté comprado y conectado.
Objetivo: empezar el calentamiento SEO con medición desde el primer día.

## 1. Dominio y DNS
- [ ] Comprar el dominio elegido (1 año, sin extras: ni hosting, ni correo
      de pago, ni privacidad de pago si viene incluida).
- [ ] Conectarlo al proyecto (Vercel hoy; Cloudflare Pages cuando se migre,
      ver docs/MIGRACION-CLOUDFLARE.md) y verificar HTTPS.
- [ ] Redirigir www → dominio raíz (o al revés, uno solo canónico).
- [ ] Actualizar SITE_URL en src/lib/seo.ts, metadataBase en src/app/layout.tsx y
      NEXT_PUBLIC_SITE_URL (robots) si aún apuntan a la URL temporal,
      y comprobar canonicals, sitemap.xml y robots.txt con el dominio real.
- [ ] Restaurar el correo hola@<dominio> en /contacto, /metodologia y
      /webs-para-clinicas (retirado el 9 dic al perderse el dominio anterior).
- [ ] Correo hola@<dominio>: crear buzón o redirección (el
      registrador/Cloudflare Email Routing puede redirigir gratis a Gmail).

## 2. Umami (J11) — analítica sin cookies
- [ ] Crear cuenta gratuita en Umami Cloud y el sitio con el dominio elegido.
- [ ] Copiar el Website ID y definir NEXT_PUBLIC_UMAMI_WEBSITE_ID en las
      variables de entorno del hosting. El componente src/components/Analitica.tsx
      ya está en el layout y solo carga el script si la variable existe.
- [ ] Verificar en Umami que entra la primera visita.
- [ ] Eventos a medir después: clic a web oficial (/go), uso de la
      calculadora, resultado del recomendador, solicitud de demo y alta en
      alertas (se añaden con data-umami-event al construir cada función).

## 3. Google Search Console (J12)
- [ ] Añadir la propiedad del dominio elegido (verificación por
      registro DNS TXT).
- [ ] Enviar el sitemap: https://<dominio>/sitemap.xml
- [ ] Comprobar cobertura a la semana: indexadas, rastreadas sin indexar y
      errores. Las comparativas sin análisis propio van en noindex a
      propósito (política J38): no es un error.
- [ ] Bing Webmaster Tools: importar desde Search Console (2 minutos).

## 4. Después
- [ ] Revisar impresiones/posiciones cada semana; las primeras visitas con
      intención se esperan en 3-6 meses desde el dominio.
- [ ] No activar afiliación ni formularios de lead hasta salir de Vercel
      Hobby (migración Cloudflare, J10).
