# Comparador de software para clínicas y fisioterapia en España — Plan MVP
Creado: 2026-12-06 · Sector elegido por Mohamed: clínicas y fisioterapia
Estado: base de datos inicial lista (24 herramientas, precios provisionales Oct-Nov 2026 de fuentes secundarias). Verificar SIEMPRE en la web oficial de cada fabricante antes de publicar.

## Posicionamiento (diferenciación)
- Comparador INDEPENDIENTE y neutral. Los fabricantes publican comparativas poniéndose #1 (Serenna, Dentasys, byclinics, PROCLINICA...). Nosotros no vendemos software.
- Coste REAL por tamaño de equipo: calculadora 1 / 3 / 5 profesionales (el precio de entrada engaña: unos cobran por profesional, otros por clínica, otros por plan).
- VeriFactu y TicketBAI verificados con fecha y fuente en cada ficha.
- Páginas programáticas X vs Y (los rivales hacen top-10, no todas las comparaciones por pares).

## Mercado (datos verificados en búsqueda 6 Dec 2026)
- 19.931 centros autorizados con fisioterapia en España (REGCESS, consultado 24 Nov 2026).
- 66.178 fisioterapeutas colegiados (INE 31 Dic 2022; cifras más recientes citan ~75.000 en 2025, 9 de 10 en sector privado/autónomo).
- Clínicas dentales privadas: 22.771, 94% independientes (adyacente, fase 2).
- Tickets: fisio 15-49 €/mes (autónomo) y 33-79 €/mes (clínica 3 fisios); multi-especialidad 27-79 €/mes; dental 75-80 €/mes.

## Competencia directa (6 Dec 2026)
- ComparaSoft (comparasoft.es): 267 productos, catálogo revisado 5 Dic 2026. Ya tiene fisio, peluquerías, estética, talleres. Publica comparativa fisio actualizada 3 Dic 2026.
- Revoluciona tu pyme: +500 análisis desde 2020, modelo afiliación + inclusión pagada señalada.
- Fabricantes con SEO propio: Serenna, byclinics, PROCLINICA, Dentasys, PhysisDigital, Pabau, Slotora.
Conclusión: nicho válido pero en saturación temprana. Ganar por neutralidad + calculadora + X vs Y, no por otro top-10.

## Estructura programática (Next.js, mismo stack que FinanzasEU)
Datos en `src/data/herramientas.ts` (generado desde herramientas-clinicas-fisio.csv tras verificación).
- `/` — home con buscador/comparador
- `/software-fisioterapia` — comparativa principal fisio
- `/software-clinicas` — comparativa multi-especialidad
- `/software-psicologia`, `/software-nutricion`, `/software-podologia` — clusters por especialidad (PsicoGest y Qclinicas ya dan base)
- `/herramienta/[slug]` — ficha por herramienta (precio, planes, VeriFactu, WhatsApp, cita online, historia, bonos, multicentro, IA, para quién, limitaciones)
- `/comparar/[a]-vs-[b]` — comparaciones por pares (programático)
- `/calculadora-precio` — coste real 1/3/5 profesionales con extras (WhatsApp, SMS, IA, agendas extra)
- `/verifactu-clinicas` — guía VeriFactu/TicketBAI por especialidad (BOE 1 Ene 2027 sociedades / 1 Jul 2027 autónomos; Hacienda anunció aplazamiento a Oct 2028 — explicar ambas fechas sin alarmismo)
- `/alternativas/[slug]` — alternativas a Clinic Cloud, Nubimed, Doctoralia, Serenna, TUFISIO...

Primeras 30 páginas (orden):
1. Mejor software de fisioterapia en España (comparativa madre)
2. Cuánto cuesta un software de fisioterapia (calculadora + tabla 1/3/5)
3-12. Fichas: Serenna, TUFISIO, Profisio, Tactivo, iFisia, Fibbel, Clinic Cloud, Nubimed, Qclinicas, Docfav
13-18. X vs Y: Serenna vs TUFISIO, Serenna vs Clinic Cloud, Nubimed vs Clinic Cloud, TUFISIO vs iFisia, Profisio vs Tactivo, Qclinicas vs Nubimed
19. Mejor software para clínicas pequeñas (multi-especialidad)
20. Software para psicólogos (PsicoGest vs Nubimed vs Clinic Cloud)
21. Software con VeriFactu para clínicas (lista verificada)
22. Alternativas a Doctoralia (sin depender de marketplace)
23. Alternativas a Clinic Cloud
24. Software de fisioterapia gratis (Serenna Starter, Qclinicas Free — con límites reales)
25-30. Fichas: DriCloud, Archivex, Clinni, DriCloud vs Nubimed, byclinics, PROCLINICA (verificar precios antes)

## Monetización (honesta)
- No hay programas públicos de afiliado confirmados para la mayoría (Booksy/Clinic Cloud/Gesden etc. sin programa público encontrado 6 Dec 2026).
- Modelo España: partner directo por email a cada fabricante (comisión recurrente negociada o CPA por demo/alta) + inclusión patrocinada señalada (como Revoluciona tu pyme).
- Orden de outreach (SaaS españoles pequeños primero, más hambre de partners): Serenna, Profisio, Tactivo, Qclinicas, Clinni, Docfav, Fibbel, iFisia, TUFISIO, Nubimed. Grandes después: Clinic Cloud/Doctoralia, DriCloud, Gesden/Henry Schein.
- Nunca vender posiciones en rankings. Patrocinado = señalado. Sin enlaces de afiliado hasta tener acuerdo (como en FinanzasEU).

## GitHub (instrucción de Mohamed 6 Dec 2026: "Trabaja desde mi github")
- Cuenta: Sanji767. Repo creado 6 Dec 2026: `Sanji767/software-clinicas` (público).
- Token fine-grained "Muse finanzaseu" editado 6 Dec 2026 por navegador (sin regenerar, valor intacto): ahora incluye `Sanji767/blog-proyect` y `Sanji767/software-clinicas`, Contents Read and Write. Escritura verificada 6 Dec 2026 con los primeros commits; acceso a blog-proyect reverificado (200, push true).
- Ojo caducidad: el navegador vio "Expires on Fri, Dec 18 2026" en la lista de tokens, distinto a lo registrado en Nov (2027-11-18). Verificar en GitHub y ampliar si se confirma el 18 Dic 2026, porque afectaría a FinanzasEU y a este repo.
- En la lista de tokens solo se vio UN token con ese nombre el 6 Dec 2026 (el duplicado sin usar de Nov ya no aparece).
- Stack propuesto: Next.js + TypeScript + Tailwind en Vercel, igual que FinanzasEU. Dominio a decidir por Mohamed (no comprar sin su ok).
- Regla del helper: pasar TODOS los archivos editados en UN solo commit y verificar con get-file/git show (el helper hace reset --hard tras cada commit).

## Riesgos y límites
- Precios de la CSV son de fuentes secundarias (comparativas de fabricantes/rivales Oct-Nov 2026). Publicar solo tras verificar en web oficial con fecha.
- Datos de salud: RGPD/LOPDGDD en el contenido (no prometer cumplimiento que no conste en la web oficial).
- Timeline honesto: indexación y primeras posiciones long-tail 6-12 semanas si la calidad iguala a ComparaSoft; ingresos recurrentes solo tras acuerdos partner + tráfico (3-6 meses mínimo).

## Siguiente paso
Mohamed crea el repo nuevo (2 min) o autoriza crearle por navegador con su login guardado, y decide nombre de repo/dominio. Mientras tanto, la base de datos y este plan quedan listos para el primer commit.
