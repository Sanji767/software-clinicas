# J14 — Propuesta de dominio (9 dic 2026)

## Situación

`softwareclinicas.es` se perdió: el 8 dic 2026 se confirmó registrado por otra
persona (también ocupados softwareparaclinicas.es, softwareclinica.es,
softwarefisioterapia.es y softwareclinicas.com). La compra programada no se
ejecutó y no hubo ningún cargo. Ese dominio y su correo
`hola@softwareclinicas.es` ya no son nuestros: el correo se retiró de la web
el 9 dic (contacto, metodología y webs-para-clinicas) hasta tener dominio
definitivo.

## Alternativas verificadas en DonDominio (9 dic 2026)

Comprobación en el buscador de DonDominio el 9 dic 2026: nada comprado, sin
cuenta creada y sin añadir al carrito. Precio .es en DonDominio: registro
6,95 € y renovación 6,95 €/año, **sin IVA** (su web indica que los precios no
incluyen IVA); con el 21 % el total calculado es 8,41 €/año, igual al renovar.
La disponibilidad solo se confirma en el momento de la compra: el dominio
anterior se perdió entre el 6 y el 8 dic, así que no conviene esperar.

| Dominio | Estado 9 dic | Valoración |
|---|---|---|
| **comparadorclinicas.es** | Libre | **Recomendado.** Dice exactamente qué es la web, con la palabra que busca una clínica («comparador») y el sector. Claro al dictarlo y en un correo de outreach. |
| comparaclinicas.es | Libre | Más corto y con aire de marca, pero en imperativo suena menos a comparador independiente. Segunda opción. |
| clinicacompara.es | Libre | Corto, pero el orden clínica+compara se lee peor y se confunde al dictarlo. |
| clinicasoftware.es | Libre | Mantiene «software», pero en orden inverso al natural en español. |
| guiasoftwareclinicas.es | Libre | Descriptivo, pero largo y «guía» promete menos que un comparador con calculadora. |
| comparadorsoftwareclinicas.es | Libre | El más completo en palabras clave y el más largo: incómodo para correo y para recordarlo. |
| elcomparadordeclinicas.es | Libre | Demasiado largo. Descartado salvo que fallen los demás. |
| softwareclinico.es | Ocupado | Solo aparece con opción de transferencia. Descartado. |

## Decisión pendiente de Mohamed

1. Elegir dominio (recomendación: comparadorclinicas.es).
2. Aprobar el pago: 8,41 € con IVA por 1 año en DonDominio, sin extras
   (ni hosting, ni correo de pago).
3. Confirmar si Stripe Link está conectado para poder pagar desde el chat,
   o comprarlo él directamente en DonDominio.

Al comprarlo se ejecuta la checklist de `docs/ACTIVACION-DOMINIO.md`:
conexión a Vercel, SITE_URL/metadataBase/robots con el dominio real, correo
hola@<dominio> restaurado en la web, Umami (J11) y Search Console (J12).
Cloudflare Registrar no vende .es; la migración a Cloudflare Pages (J10)
sigue siendo posterior, apuntando los nameservers, antes de monetizar.
