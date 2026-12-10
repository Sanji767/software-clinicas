import { NextResponse } from "next/server";

// Cabeceras de seguridad en todas las respuestas HTML.
// public/_headers solo cubre activos estáticos y /go en Cloudflare;
// el HTML lo sirve el worker (OpenNext), así que las cabeceras van aquí.
// CSP: todo el sitio es self-hosted; se permite cloud.umami.is para
// cuando se active la analítica Umami (J11). 'unsafe-inline' en
// script/style es necesario para el runtime de Next sin nonces.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://cloud.umami.is",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://cloud.umami.is",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

export function middleware() {
  const res = NextResponse.next();
  res.headers.set("Content-Security-Policy", CSP);
  res.headers.set(
    "Strict-Transport-Security",
    "max-age=31536000; includeSubDomains",
  );
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  res.headers.set("X-Frame-Options", "SAMEORIGIN");
  res.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), payment=()",
  );
  return res;
}

export const config = {
  // Todo excepto activos estáticos con hash y archivos públicos.
  matcher: ["/((?!_next/static|logos|fotos|favicon.ico|robots.txt|sitemap.xml).*)"],
};
