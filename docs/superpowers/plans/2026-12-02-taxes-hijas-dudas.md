# Dudas de la tanda "Hijas de Taxes" (2026-12-02)

Se revisan con el usuario después de aplicar el código y se corrigen antes de pasar a las siguientes páginas.
Formato: **página** · texto o decisión · por qué hay duda · propuesta.

## Cómo se resuelven

**Preguntas al cliente** (DECISIONES-NEGOCIO.md §7):
- Duda 3 → pregunta 12 (formulario 7004)
- Duda 5 → pregunta 33 (1099-NEC, 1120-S y 1065)
- Duda 6 → pregunta 34 (crear LLC en Nevada)
- Duda 8 → pregunta 35 (obligaciones de negocio en Nevada)
- Duda 12 → pregunta 36 (estimación en la extensión)
- Duda 19 → pregunta 37 (Formulario 3911 y estatus del reembolso)
- Duda 21 → pregunta 38 (fotos propias)
- Duda 22 → pregunta 39 (horario de tarde y sábados)

**Las resuelve el equipo (redacción, datos del IRS, técnica):**
- Redacción: 1, 2, 9, 10, 13, 16, 20, 25, 29
- Datos del IRS que cambian cada año: 4, 7, 11, 14, 15, 17, 18, 23
- Técnica y accesibilidad: 27, 28 (24 y 26 ya resueltas en el código)

## Ya conocidas al escribir el plan

1. **/taxes/declaracion-personal** · bloque "Lo que no cubre" · su redacción difiere de la aprobada en DECISIONES-NEGOCIO §1.12 (la del pilar `/taxes/`) y junta cobranza y apelaciones en un punto · unificar con los 4 textos de §1.12.
2. **/taxes/declaracion-personal** · falta la sección `#anos-anteriores` (reembolsos no reclamados, plazo de 3 años) pedida en el spec del clúster · agregarla como grupo de `IncludesNav`; mientras tanto seguimiento-reembolso enlaza sin ancla.
3. **/taxes/extension** · solo Formulario 4868 (personas); ¿el cliente también hace la extensión de negocios (Formulario 7004)? (DECISIONES §2.9, pregunta abierta).

## Del copy (Task 2b, 2026-12-02)

4. **/taxes/formularios-1099** · "por encima de un monto mínimo que fija el IRS" (sin cifra) y multas "aumentan cuanto más se tarda" sin montos · el umbral del 1099-NEC/MISC y las multas cambian por año y por ley (el umbral de $600 se elevó para pagos de años recientes) · se evitaron cifras; el cliente o el controlador verifica y, si se quiere, se agregan con nota "actualizar cada año" en DECISIONES-NEGOCIO.
5. **/taxes/formularios-1099** y **/taxes/declaracion-negocio** · "Preparación y presentación de formularios 1099-NEC / 1120-S / 1065" y "te entregamos las copias a cada contratista" · no hay confirmación de que el cliente presente 1099 de terceros, 1120-S ni 1065 (¿lo hace, con qué software?) · se redactó como servicio incluido; confirmar con el cliente o quitar esos puntos.
6. **/taxes/declaracion-negocio** · "No creamos ni registramos tu LLC" (punto propio de no-cubre) y cualquier mención a la estructura · no está confirmado si el negocio ayuda a constituir LLC (suele ser servicio legal/registro del Secretary of State) · se excluyó por prudencia; confirmar.
7. **/taxes/declaracion-negocio** · fechas "15 de marzo" para S-Corp y sociedades y "abril" para Sole Proprietor/LLC de un dueño · el 15 de marzo corre al siguiente día hábil si cae en fin de semana; es dato anual del calendario · se dejó "15 de marzo" y "abril" sin año; verificar que el copy no necesite aclaración de día hábil.
8. **/taxes/declaracion-negocio** · no se mencionan obligaciones propias de Nevada para negocios (licencia, lista anual, Commerce Tax) · el brief no las pide y no hay datos aprobados · se omitió; proponer una página/FAQ aparte tras validar con el cliente.
9. **/taxes/todos-los-estados** · punto "reciprocidad: estados vecinos con acuerdos" sin nombrar estados · evita errores, pero es poco concreto; los acuerdos varían y Nevada no tiene ninguno relevante al no cobrar impuesto de ingreso · se dejó genérico; el usuario decide si quiere ejemplos (p. ej. estados con acuerdo).
10. **/taxes/todos-los-estados** · se afirma "si solo trabajaste en Nevada no hay declaración estatal" · cierto para impuesto de ingreso, pero es una afirmación fiscal para una persona concreta · se limitó a "ingreso", sin hablar de otros impuestos estatales; confirmar redacción.
11. **/taxes/extension** · "seis meses más... hasta mediados de octubre" · la extensión del 4868 es automática de 6 meses (15 de octubre típicamente; se corre si cae en fin de semana); algunos casos (militares, residentes en el extranjero, zonas de desastre) tienen reglas distintas · se dio la regla general; revisar si se quiere nota.
12. **/taxes/extension** · "Estimación del impuesto que debes" y "calculamos contigo un pago aproximado" · si el preparador se equivoca en la estimación el cliente puede recibir multas; ¿el cliente ofrece esa estimación y con qué responsabilidad? · se redactó como orientación; considerar añadir "es una estimación, no un cálculo final".
13. **/taxes/extension** · tarjeta a `/irs/acuerdos-pago` · página IRS aún no existe y debe estar en `KNOWN_PENDING` · el copy usa "te ayudamos a preparar tu solicitud de acuerdo de pago" (regla AFSP); confirmar que la página destino mantenga el mismo lenguaje.
14. **/taxes/enmiendas** · "plazo 3 años desde que presentaste o 2 años desde que pagaste, el que sea más largo" · es la regla general del IRS (IRC 6511); hay excepciones (incapacidad financiera, 10 años de cobranza, etc.) · se omitieron excepciones; el brief decía "3 años", se agregó la parte de 2 años por exactitud, revisar.
15. **/taxes/enmiendas** · "hasta unas 16 semanas, y a veces más" · el IRS ha publicado hasta 16 semanas (a veces 20 o más con retrasos); varía cada año · se dejó "unas 16 semanas"; actualizar si el IRS cambia el dato.
16. **/taxes/enmiendas** · "no hace falta enmendar si solo hubo error de cuentas ni si olvidaste adjuntar un formulario" · es lo que indica el IRS, pero un cliente podría dejar de consultarnos un caso que sí requiere corrección · se dejó con "normalmente" y "por lo general".
17. **/taxes/seguimiento-reembolso** · "menos de 21 días" y "6 semanas o más (papel)" · cifras del IRS que son generales y pueden cambiar; el IRS ya no da un tiempo fijo para papel (varía mucho) · se redactó como "tiempos generales, no una promesa"; verificar vigencia antes de publicar.
18. **/taxes/seguimiento-reembolso** · "el IRS no puede emitir tu reembolso antes de mediados de febrero" (PATH Act, EITC/ACTC) · la fecha exacta cambia cada año (suele ser alrededor del 15 de febrero, con entrega efectiva a fines de febrero) · se dejó "mediados de febrero" sin día.
19. **/taxes/seguimiento-reembolso** · "te ayudamos a preparar el Formulario 3911" y "consultamos el estatus con las herramientas del IRS" · hay que confirmar que el cliente hace el rastreo y 3911 (la solicitud la firma el contribuyente; no se representa al cliente ante el IRS en cobranza ni es una auditoría) · se redactó como "preparar", nunca "tramitar en tu nombre"; confirmar alcance real con el cliente.
20. **/taxes/seguimiento-reembolso** · el punto "reembolsos no reclamados" enlaza a `/taxes/declaracion-personal` sin ancla (falta `#anos-anteriores`, ver duda 2) · mientras no exista la sección, la tarjeta puede confundir · cuando se agregue el grupo, cambiar el href a `/taxes/declaracion-personal#anos-anteriores`.
21. **Todas** · fotos de PhotoCards · con solo 5 fotos de megamenú + fachada, algunas tarjetas quedan con una foto que no coincide con el tema (p. ej. "declaracion-personal" con la fachada, "enmiendas" con `taxes-negocio`, "verificacion-identidad" con la fachada) · se evitó repetir foto dentro de cada página · el usuario puede pedir fotos nuevas o aceptar el reuso.
22. **Todas** · "También en la tarde y los sábados" en el primer paso de varias páginas · viene del pilar `/taxes/`; el horario real es por temporada (ver `business-hours-seasonal`) y puede no cubrir todo el año · se usó la frase del pilar; si el horario cambia, revisar.
23. **/taxes/extension** y **/taxes/seguimiento-reembolso** · FAQ y grupos explican tiempos y multas del IRS (5% por mes de atraso, intereses) sin cifras salvo "5 %" no incluido en la página · se evitó el porcentaje; si el cliente lo quiere, se puede agregar desde DECISIONES §2.9.

## Encontradas en la revisión del código

24. **/taxes/todos-los-estados** (Resuelta en el código, 2026-12-02) · intro "Tres conceptos" pero la lista tiene 4 ítems · error de conteo del copy · cambiar a "Cuatro conceptos" (o quitar el número).
25. **/taxes/extension** · "evites multas e intereses innecesarios" · aun pagando a tiempo puede haber intereses sobre lo que quede por pagar; la frase promete de más · "evites la multa por declarar tarde" o "reduzcas multas e intereses".
26. **Todas** (Resuelta en el código, 2026-12-02) · el `<ol>` de las pruebas se busca en todo el HTML (no solo en `<main>`) · podría pasar por un `<ol>` del navbar o footer · acotar a `mainOf(html)` en las pruebas.
27. **check-links** · `/negocio/asesoria-impuestos-negocio` está en `KNOWN_PENDING` pero no tiene efecto: `/negocio` no está en `GATE_PREFIXES` de `scripts/check-links.mjs`, así que ese enlace se clasifica como `warn` y nunca pasa por la degradación · propuesta: sumar `/negocio` a `GATE_PREFIXES` cuando se construya esa sección.
28. **/taxes/declaracion-personal** y **home** (páginas aprobadas, no tocadas) · alts que no coinciden con la foto: en declaracion-personal, el hero y las tarjetas dicen "Carta del IRS sobre una mesa junto a una taza de café", "Documentos para la solicitud de ITIN sobre una mesa", "Documentos contables de un pequeño negocio sobre un escritorio" (la foto es un taller), el alt de la foto de asesora dice "con un cliente" y el de FAQ "respondiendo preguntas de un cliente" (es un retrato sobre fondo vino) · WCAG 1.1.1 · reescribir con lo que se ve, como en las 6 páginas nuevas.
29. **/taxes/formularios-1099** · párrafo del hero: "preparamos y presentamos los formularios que te corresponden" va justo después de mencionar el 1099-K · puede leerse como que presentamos el 1099-K (lo emiten las plataformas de pago) · precisar "preparamos y presentamos tus 1099-NEC".

## Versión en inglés (2026-12-02)

Desde el 2026-12-02 las 8 páginas de Taxes existen también en inglés (`/en/taxes/...`). El texto ES y el EN de cada página viven **juntos** en `src/data/taxes/<slug-es>.ts` (objetos `es` y `en`).
**Al resolver cualquier duda de este archivo, corregir los dos objetos en el mismo cambio.** La EN se tradujo del ES vigente, con las mismas dudas abiertas.

Campos EN que dependen de cada duda (archivo en `src/data/taxes/` · campos del objeto `en`):

| Duda | Archivo | Campos EN |
|---|---|---|
| 1 | declaracion-personal | `includes` grupo `no-cubre`: la EN **ya usa** los 4 textos de §1.12 + "Business and LLC taxes are a separate service." Al unificar el ES, queda igual que la EN |
| 3 | extension | `faq.items[3]`; `no-cubre` ítem 5 |
| 4 | formularios-1099 | grupo `tipos` ítem 4; `faq.items[2]` |
| 5 | formularios-1099 · declaracion-negocio · index | 1099: `description`, `hero.paragraphs[1]`, grupo `incluye`, `process.steps[3]`. Negocio: grupo `incluye` ítems 2 y 5, `related.cards[0]`. Pilar: grupo `servicios` ítem 6 |
| 6 | declaracion-negocio | `no-cubre` ítem 5; `hero.paragraphs[1]`; `features.items[1]` |
| 7 | declaracion-negocio | grupo `fechas` (título e ítems 0 y 1); `faq.items[1]` |
| 9 | todos-los-estados | grupo `conceptos` ítem 2; grupo `incluye` ítem 3; `faq.items[1]` |
| 10 | todos-los-estados | `hero.paragraphs[1]`; `faq.items[0]` |
| 11 | extension | `features.items[1]`; `faq.items[1]` |
| 12 | extension | `hero.paragraphs[1]`; `features.items[2]`; grupo `incluye` ítem 2; `process.steps[2]` |
| 13 | extension | `related.cards[1]`; `faq.items[2]`; grupo `pagar` ítem 4 |
| 14 | enmiendas | grupo `cuando` ítem 4; `faq.items[0]` |
| 15 | enmiendas | `features.items[4]`; `process.steps[3]`; `faq.items[1]` |
| 16 | enmiendas | grupo `cuando` ítems 2 y 3; `faq.items[2]` |
| 17 | seguimiento-reembolso | grupo `pendiente` ítems 1 y 2; `faq.items[0]` |
| 18 | seguimiento-reembolso | grupo `atrasado` ítem 2; `faq.items[1]` |
| 19 | seguimiento-reembolso | `hero.paragraphs[1]`; grupo `incluye` (ítem del 3911 y el de "Where's My Refund?"); grupo `no-cobrado` ítems 1 a 3; `process.steps[2]` y `[3]`; `faq.items[2]` |
| 2 y 20 | seguimiento-reembolso | grupo `incluye` ítem 6 (`href: '/en/taxes/personal-tax-return'`, sin ancla); `faq.items[3]` |
| 21 y 28 | las 8 | `related.cards[*].image.alt`; en declaracion-personal también `features.image.alt` y `faq.image.alt`. El alt "blue notebook" (es un pasaporte) está en declaracion-negocio y formularios-1099 |
| 22 | las 8 | `process.steps[0]` ("including evenings and Saturdays"); en el pilar además `description` y `hero.paragraphs[1]` |
| 23 | extension | `faq.items[0]`; grupo `pagar` ítems 1 a 3 |
| 25 | extension | `features.items[2]` ("avoid unnecessary penalties and interest") |
| 29 | formularios-1099 | `hero.paragraphs[1]`; `description` |

**Enlaces EN pendientes:** las tarjetas o ítems que van a IRS o ITIN-EIN apuntan todavía a la página ES y llevan un comentario `TODO EN: <url>` (11 en total, `grep -rn "TODO EN" src/data/taxes`). Cambiarlos cuando se construyan esas páginas en inglés.

### Dudas nuevas de la traducción

30. **/taxes/declaracion-personal (ES y EN)** · meta description "revisando cada deducción para tu reembolso máximo" / "for your maximum refund" · se parece a la promesa de "el mejor reembolso" que ya está en duda (WhyUs, ver `CLAUDE.md`) · propuesta: "para que no se te escape ninguna deducción" / "so you don't miss a deduction".
31. **/en/taxes/ (FAQ)** · "Do I need an appointment or can I walk straight into the office?" · es la traducción natural de "¿Necesito cita…?", y la respuesta dice que no hace falta cita · se dejó así; los tests solo prohíben ofrecer cita ("book/schedule an appointment").
32. **H1 EN** · el pilar pasó de "Taxes en Español en Las Vegas" a "Tax Preparation in Las Vegas" (no "Taxes in Spanish"); lo bilingüe va en la description y en "Service in English and Spanish" · confirmar el enfoque.
