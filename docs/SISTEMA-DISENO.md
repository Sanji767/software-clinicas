# Sistema de diseño de ClinicaSoftware.es (J35, 21 dic 2026)

Formaliza el diseño ya verificado en vivo. No es un rediseño: los tokens
reproducen los valores existentes y las plantillas migradas se ven igual.
Objetivo: que ningún pulido futuro invente un color, un radio o un botón
nuevo suelto en una plantilla.

## Dónde vive cada cosa

| Pieza | Archivo |
|---|---|
| Tokens (color, tipografía, radios, sombras, contenedor) | `src/app/globals.css`, bloque `@theme` |
| Clases de botón, chip, tarjeta e insignia | `src/lib/ui-clases.ts` (puro, con tests) |
| Componentes `BotonEnlace`, `Tarjeta`, `Insignia` | `src/components/Ui.tsx` |
| Tests del sistema | `src/lib/ui-clases.test.ts` (`npm test`) |

Regla de oro: un valor visual nuevo entra primero como token en
`globals.css` (con su porqué en un comentario) y después se usa. Nada de
hex sueltos ni `shadow-[...]` en plantillas. Excepciones vivas, a propósito:
los colores por sector de `colorSector` (cada especialidad tiene el suyo) y
la imagen OG (`opengraph-image.tsx`, que no usa Tailwind).

## Tokens

### Color

- Marca: `primary` #163300 (fondo oscuro, botones), `primary-gradiente`
  #1e4d00 (solo el degradado del hero), `primary-mid` #2e7d32 (hover y foco),
  `primary-text` #1b5e20 (texto verde sobre blanco), `primary-light`
  #a5d6a7 (texto sobre el pie oscuro, selección), `primary-suave` #e8f5e9.
- Superficie y texto: `superficie` blanco, `fondo-suave` #f4f7f2 (paneles),
  `borde` #dce8dc, `texto` #14201a. Los grises de texto secundario son la
  escala `neutral` de Tailwind: 900 titulares, 700/600 cuerpo, 500 notas.
  Nunca `neutral-400` para texto (contraste insuficiente, J7).
- Acento: `acento` #f59e0b y `acento-suave` #fef3c7, solo avisos y
  destacados. Sobre ámbar, texto oscuro siempre (blanco = 2,15:1, J7).

### Tipografía

- Titulares: Space Grotesk (`font-display`, cargada con next/font en el
  layout), `letter-spacing -0.02em`, `text-wrap: balance` en h1–h3.
- Cuerpo: pila del sistema (`--font-sans`). Sin fuentes web para el cuerpo:
  rendimiento y cero parpadeo.
- Escala en uso: `text-xs` notas e insignias, `text-sm` cuerpo denso y
  botones, `text-base` cuerpo, `text-lg`/`xl` subtítulos, `text-2xl`/`3xl`
  títulos de sección y página, `text-5xl` solo hero. Precios y cifras
  destacadas en `font-display font-bold text-primary`.

### Radios, sombras y contenedor

- `rounded-tarjeta` (1,5 rem): tarjetas y bloques grandes.
- `rounded-bloque` (1 rem): paneles, FAQ, celdas de comparación.
- `rounded-control` (0,75 rem): campos y celdas pequeñas.
- Botones, chips e insignias: `rounded-full`, siempre.
- `shadow-tarjeta` y `shadow-tarjeta-hover`: sombra verde de marca muy
  diluida; `shadow-tarjeta-oscura(-hover)` para tarjetas sobre fondo oscuro.
  Nunca sombras grises duras.
- `max-w-contenido` (72 rem): ancho único de cabecera, `main` y pie.
  El texto corrido se acota con `max-w-3xl` dentro de ese contenedor.

### Espaciado

Escala de Tailwind (múltiplos de 0,25 rem), sin valores arbitrarios.
Ritmos habituales: `px-4` margen lateral de página, `p-5 sm:p-6` interior
de tarjeta, `gap-2` entre botones, `mt-8`/`mt-10` entre secciones,
`py-10` en `main` (con `pb-24` en móvil por la barra inferior fija).

## Componentes

### Botones (`clasesBoton` / `BotonEnlace`)

| Variante | Uso |
|---|---|
| `primario` | CTA principal de una ficha o bloque |
| `primarioCompacto` | CTA en tarjetas y listas |
| `primarioGrande` | CTA de página de servicios / hero |
| `secundario` | Enlaces de navegación entre comparativas |
| `secundarioGrande` | Acompaña a `primarioGrande` |

`BotonEnlace` decide solo: `/go/...` o `http...` abre en pestaña nueva con
`rel="noopener"`; el resto usa `Link` de Next. Las clases extra van en
`className` (márgenes, `sm:px-5`); no redefinen color ni radio.

### Chip seleccionable (`clasesChip`)

Opciones de calculadora, recomendador y filtros. Activo = fondo `primary`;
inactivo = borde neutro. Lleva `aria-pressed` en el botón que lo usa.
`clasesChip(activo, "px-5")` es la variante ancha de la calculadora.

### Tarjeta (`clasesTarjeta` / `Tarjeta`)

Blanca, `rounded-tarjeta`, `shadow-tarjeta`, anillo `neutral-100`. El
relleno y los márgenes se pasan como clases extra. Las tarjetas que son
enlace añaden `group ... transition hover:-translate-y-1
hover:shadow-tarjeta-hover`.

### Insignia (`Insignia`)

Etiqueta pequeña no interactiva (sector, característica verificada). Sin
objetivo táctil porque no se pulsa; si algún día enlaza, pasa a botón.

## Accesibilidad (no negociable, viene de J7)

- Todo control interactivo: mínimo 44 px de alto (`min-h-11`). Los tests
  de `ui-clases` lo comprueban para cada variante.
- Foco visible global: contorno `primary-mid` de 3 px; sobre el pie oscuro,
  `primary-light`. No se quita el foco en ningún componente.
- Contraste AA: texto secundario mínimo `neutral-500` sobre blanco.
- `prefers-reduced-motion` anula transiciones (global en `globals.css`).
- Enlaces dentro de un párrafo son la única excepción al objetivo de 44 px
  (excepción WCAG de enlaces en línea).

## Cómo añadir algo

1. ¿Existe token o variante? Úsalo.
2. ¿No existe? Añade el token a `@theme` o la variante a `ui-clases.ts`,
   con test si es un control, y documenta aquí el porqué.
3. Verifica: `npm test`, `npx tsc --noEmit`, build, y capturas móvil
   390/360 px con overflow 0 antes de darlo por hecho.

## Migración J35 (qué se unificó)

- 120 radios sueltos (`rounded-3xl/2xl/xl`) y 25 sombras arbitrarias pasan
  a tokens con el mismo valor: cero cambio visual.
- Contenedor `max-w-6xl` de cabecera/main/pie pasa a `max-w-contenido`.
- CTA de ficha, comparativas, alternativas, 404 y webs para clínicas usan
  `BotonEnlace`; insignias de ficha usan `Insignia`; tarjetas de ficha usan
  `clasesTarjeta`.
- Los chips de calculadora, recomendador y filtros comparten `clasesChip`
  (el filtro de la lista tenía borde verde pálido; ahora usa el mismo borde
  neutro que los demás chips: única diferencia visual, intencionada).
- Quedan fuera, para pulidos futuros: botones internos de componentes
  cliente con clases propias (formulario, insignia generadora, barra móvil)
  y tarjetas-enlace de la home; se migran cuando se toque cada plantilla,
  no en masa.
