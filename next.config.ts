import type { NextConfig } from "next";

// En Cloudflare Pages (CF_PAGES=1 en su entorno de build) el sitio se
// exporta como estático; las redirecciones /go las sirve public/_redirects.
// En Vercel se mantiene el build normal y /go va por vercel.json.
// Las redirecciones permanentes de páginas fusionadas van en las tres
// capas coherentes: public/_redirects (Cloudflare), vercel.json (Vercel)
// y aquí (build con servidor). En export estático Next no admite
// redirects(), por eso solo se declaran fuera de CF_PAGES.
const nextConfig: NextConfig = process.env.CF_PAGES
  ? { output: "export", poweredByHeader: false }
  : {
      poweredByHeader: false,
      async redirects() {
        return [
          {
            source: "/guias/software-fisioterapia-gratis",
            destination: "/software-fisioterapia-gratis",
            permanent: true,
          },
          {
            source: "/sobre-nosotros",
            destination: "/quienes-somos",
            permanent: true,
          },
        ];
      },
    };

export default nextConfig;
