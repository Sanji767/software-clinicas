#!/usr/bin/env python3
"""Genera public/_redirects para Cloudflare Pages desde src/data/webs.json.

En Vercel, /go/[slug] es un route handler que responde 302. En un despliegue
estático (Cloudflare Pages) esa ruta no existe como servidor, así que las
redirecciones se declaran en _redirects. Ejecutar tras cambiar webs.json:

    python3 scripts/generar_redirects.py
"""
import json
from pathlib import Path

RAIZ = Path(__file__).parent.parent
webs = json.loads((RAIZ / "src/data/webs.json").read_text(encoding="utf-8"))

lineas = [
    "# Generado por scripts/generar_redirects.py desde src/data/webs.json — no editar a mano.",
    "# Capa /go: salida a la web oficial de cada fabricante (302).",
]
# Redirecciones permanentes de páginas fusionadas/renombradas (301).
# Mantener coherentes con vercel.json y next.config.ts.
MANUALES = [
    "/guias/software-fisioterapia-gratis /software-fisioterapia-gratis 301",
    "/sobre-nosotros /quienes-somos 301",
]
for slug in sorted(webs):
    lineas.append(f"/go/{slug} {webs[slug]} 302")

lineas += ["", "# Páginas fusionadas/renombradas (301)."] + MANUALES
salida = RAIZ / "public/_redirects"
salida.write_text("\n".join(lineas) + "\n", encoding="utf-8")
print(f"{salida}: {len(webs)} redirecciones")
