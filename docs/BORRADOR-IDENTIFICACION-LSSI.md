# Borrador de identificación LSSI — PENDIENTE DE RELLENAR POR MOHAMED

> Estado 12 dic 2026: NO publicado. Ningún dato de este documento debe
> copiarse a la web hasta que Mohamed lo confirme campo a campo.
> No es asesoramiento jurídico: conviene revisión profesional antes de
> monetizar (afiliación, leads o facturar servicios de webs).

## Por qué hace falta

La LSSI (Ley 34/2002, art. 10) exige a quien presta servicios de la
sociedad de la información —y el servicio de webs para clínicas con precios
publicados ya es actividad comercial— identificar en la web, de forma
permanente, fácil y gratuita: nombre o denominación social, NIF, domicilio,
correo electrónico de contacto y, si aplica, datos registrales. El RGPD
pide además identificar al responsable del tratamiento en /privacidad.

Hoy /aviso-legal y /privacidad dicen honestamente que la identificación
completa está pendiente de publicación, y /contacto no publica ningún
correo (hola@clinicasoftware.es aún sin confirmar Email Routing).
Eso es un estado transitorio, no el estado final: cerrar esto es
requisito antes de activar afiliación, captación de leads o cobrar
servicios.

## Campos a decidir/rellenar (Mohamed)

- [ ] Titular: nombre y apellidos (persona física) o denominación social
- [ ] NIF / CIF
- [ ] Domicilio a efectos de notificaciones (ojo: domicilio particular
      publicado = visible para cualquiera; valorar domicilio profesional,
      apartado o servicio de domicilio comercial antes de publicar)
- [ ] Correo de contacto confirmado funcionando (prueba de recepción):
      candidato hola@clinicasoftware.es tras activar Email Routing
- [ ] Teléfono (opcional, solo si quiere publicarlo)
- [ ] Datos registrales si hay sociedad / alta de actividad (epígrafe,
      régimen: autónomo ES, ZZP NL u otro — decisión fiscal pendiente)
- [ ] Si el titular factura desde otro país UE: país de establecimiento
      y normas de consumo aplicables a los servicios de webs

## Texto listo para pegar en /aviso-legal (sección «Titular del sitio»)

> ClinicaSoftware.es es titularidad de [NOMBRE O DENOMINACIÓN SOCIAL],
> con NIF [NIF] y domicilio en [DOMICILIO]. Correo de contacto:
> [CORREO CONFIRMADO]. [Si aplica: Inscrita en el Registro Mercantil de
> [CIUDAD], tomo/folio/hoja.] Es un proyecto editorial independiente de
> comparación de software para clínicas y fisioterapia en España.

## Texto listo para pegar en /privacidad (sección «Responsable»)

> El responsable del tratamiento es [NOMBRE O DENOMINACIÓN SOCIAL],
> NIF [NIF], [DOMICILIO]. Puedes ejercer tus derechos RGPD escribiendo a
> [CORREO CONFIRMADO].

## Checklist de publicación (cuando Mohamed rellene lo anterior)

1. Sustituir el párrafo «Titular del sitio» de /aviso-legal y retirar la
   nota interna del código.
2. Sustituir la sección «Responsable» de /privacidad; retirar nota interna.
3. Publicar el correo en /contacto y retirar el aviso de canal en
   activación; definir NEXT_PUBLIC_CONTACTO_EMAIL en Cloudflare para
   activar el envío del formulario de presupuesto y probar el flujo
   completo (envío y recepción) antes de anunciar respuesta alguna.
4. Actualizar la fecha de «Última actualización» en las tres páginas.
5. Verificar en vivo: /aviso-legal, /privacidad, /contacto, formulario.
