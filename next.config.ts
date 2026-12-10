import type { NextConfig } from "next";

// En Cloudflare Pages (CF_PAGES=1 en su entorno de build) el sitio se
// exporta como estático; las redirecciones /go las sirve public/_redirects.
// En Vercel se mantiene el build normal y /go va por vercel.json.
const nextConfig: NextConfig = process.env.CF_PAGES
  ? { output: "export", poweredByHeader: false }
  : { poweredByHeader: false };

export default nextConfig;
