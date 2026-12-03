# Dudas de la tanda "IRS e ITIN-EIN" (2026-12-02)

Se revisan con el usuario después de aplicar el código y se corrigen antes de pasar a las siguientes páginas.
Formato: **página** · texto o decisión · por qué hay duda · propuesta.
Copy en `docs/superpowers/copy/2026-12-02-irs-itin.md`.

## Cómo se resuelven

**Preguntas al cliente** (DECISIONES-NEGOCIO.md §7):
- Duda 1 → pregunta 1 ya existente (cómo manejan hoy los documentos originales del ITIN)
- Duda 2 → pregunta 5 ya existente (¿la primera consulta es gratis?)
- Duda 3 → pregunta 40 (alcance en deudas, acuerdos de pago y OIC)
- Duda 4 → pregunta 41 (a quién derivan en cobranza y apelaciones)
- Duda 5 → pregunta 42 (auditorías y Formulario 2848)
- Duda 6 → pregunta 43 (transcripciones: e-Services o Formulario 8821)
- Duda 7 → pregunta 44 (verificación de identidad: ID.me, 14039 e IP PIN)
- Duda 8 → pregunta 45 (EIN: cobro y casos sin SSN ni ITIN)
- Duda 9 → pregunta 46 (ITIN de dependientes y casos sin declaración)

**Las resuelve el equipo (redacción, datos del IRS, técnica):**
- Redacción: 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20
- Datos del IRS que cambian cada año (ya sumados a DECISIONES §2.10): 21, 22, 23, 24, 25, 26, 27, 28, 29
- Técnica y accesibilidad: 30, 31, 32, 34 (verificar el encuadre de los heroes en 320, 768 y 1280 px)
- De la revisión de código: 33 (meta de 119 caracteres, la decide el usuario) y 35 (ya aplicada)

## Preguntas al cliente

1. **/itin-ein/solicitar-itin** y **/itin-ein/renovar-itin** · sección "Cómo se entregan los documentos al IRS" (correo al IRS que los devuelve, u oficina del IRS) · sin saber si el negocio es CAA, solo se puede decir lo que dicen las instrucciones del W-7 (DECISIONES §1.6); no se sabe cómo manejan hoy los originales con sus clientes · se redactó neutro, sin "pasaporte original" ni "mismo día" ni "CAA"; confirmar con la pregunta 1 existente y ajustar si hay un acuerdo con el IRS.
2. **/irs/solucion-deudas** · H1 literal "...y Sin Compromiso" y FAQ "¿La primera revisión tiene algún compromiso?" · "sin compromiso" significa no estar obligado a contratar, no que sea gratis; el cliente no ha confirmado si la consulta es gratis (pregunta 5) · la FAQ dice "no te comprometes a contratar nada" y "te decimos el precio antes de empezar", sin la palabra "gratis"; cuando haya respuesta, ajustar.
3. **/irs/solucion-deudas** y **/irs/acuerdos-pago** · "te ayudamos a preparar tu solicitud" (se nombran los formularios 9465 y 433-F; los de Offer in Compromise no se nombran) · no se sabe qué llena el negocio ni si el cliente presenta él mismo la solicitud (el copy lo da como regla: "la presentas tú") · confirmar alcance real; si el cliente prefiere no tocar OIC, quitar esa mención de la página de deudas.
4. **/irs/*** (cartas, deudas, acuerdos) · FAQ: "hay que acudir a un abogado de impuestos o a un Enrolled Agent" · nombrar a un tercero implica una derivación; no se sabe si el negocio ya tiene una persona de confianza (también pregunta 9 existente, sobre trust) · el copy lo dice en genérico, sin nombre; preguntar a quién derivan y si lo quieren decir así.
5. **/irs/auditorias** · "Si preparamos tu declaración, te representamos ante el IRS en la auditoría de esa declaración, con el Formulario 2848 firmado por ti" · el AFSP permite esa representación limitada solo si el preparador firmó la declaración y, en la práctica, hay que conocer quién del equipo firma y qué pasa si esa persona ya no trabaja ahí · se puso la regla general de DECISIONES §1.3; confirmar el proceso y si ofrecen la representación por un precio aparte.
6. **/irs/transcripciones** · "te ayudamos a pedirla en línea, por correo o por teléfono" y "revisamos contigo que los datos coincidan" · no se sabe si el negocio tiene acceso a las herramientas de preparadores (e-Services) ni usa el Formulario 8821; si no, el cliente pide su transcripción desde su propia cuenta del IRS (ID.me) en la oficina · se redactó como ayuda con el cliente presente, sin decir que el negocio la pide por él; confirmar.
7. **/irs/verificacion-identidad** · "te acompañamos en la oficina mientras sigues los pasos del IRS" y ayuda con el Formulario 14039 y el IP PIN · supone que hay un equipo en la oficina para que el cliente haga ID.me (foto de su identificación y selfie) y que el negocio sabe llenar el 14039 · se redactó con "te guiamos paso a paso" y la verificación la hace la persona (DECISIONES §2.2); confirmar que lo pueden hacer así.
8. **/itin-ein/solicitar-ein** · "precio fijo según tu situación" y "el IRS no cobra por dar un EIN" · no se sabe si el negocio cobra por la solicitud ni cuánto, ni si ayuda en el caso por fax o correo (sin SSN ni ITIN) · se dijo lo que es verdad del IRS y que el servicio tiene precio; confirmar si cobran y qué casos aceptan.
9. **/itin-ein/solicitar-itin** · "Solicitud de ITIN para tu cónyuge o tus dependientes" · el W-7 de dependientes pide pruebas de residencia en EE. UU. (registros escolares o médicos) y el negocio puede no atender esos casos · se mencionó con "en algunos casos"; confirmar alcance y si atienden ITIN sin declaración (excepciones al W-7).

## De redacción y regla AFSP

10. **/irs/resolucion-cartas** · H1 "Te Ayudamos en Español" y title "Resolución de Cartas del IRS en Español | Las Vegas" · el spec decía "Te la Resolvemos" y el title de CONTENT-STRATEGY usa "Resolución"; con AFSP "resolución" puede leerse como promesa de resolver cartas de cobranza · el H1 va con "Te Ayudamos" (ruling del plan); el title y el menú siguen con "Resolución de cartas"; considerar "Cartas del IRS en Español" en el title si preocupa.
11. **/irs/auditorias** · title y meta literales de DECISIONES §5.2 · la meta literal tiene 119 caracteres (el mínimo del plan es 120) · se dejó literal porque DECISIONES la fija; el usuario decide si se alarga un carácter (por ejemplo, "te representamos ante el IRS en esa auditoría").
12. **/irs/auditorias** · el bloque de exclusiones dice "Ante el IRS te acompañamos solo en auditorías de declaraciones que preparamos nosotros", y el hero promete a quien no preparamos "te ayudamos a entender la carta y ordenar tus documentos" · son compatibles, pero el H1 dice "Te Acompañamos" para todos · se evitó decir "te acompañamos" para las declaraciones de otra persona; el H1 es literal, así que revisar si se quiere una nota bajo el hero.
13. **/irs/solucion-deudas** · advertencia contra las promesas de "pennies on the dollar" · la prueba de la página prohíbe esa frase en inglés (salvo advertencia entre comillas) · se escribió "por centavos" y "borrar o reducir tu deuda" entre comillas, sin la frase en inglés; confirmar que la advertencia se entiende sin nombrarla.
14. **/irs/solucion-deudas** · "Currently Not Collectible" explica que el IRS "suspende el cobro por un tiempo cuando pagar te dejaría sin cubrir tus gastos básicos" · es una opción de cobranza y el negocio no representa en cobranza; la explicación es orientativa · el copy explica y deriva ("revisamos tu deuda y te explicamos tus opciones"); revisar que no suene a que lo gestionamos nosotros.
15. **/irs/resolucion-cartas** · LT11 "derecho a una audiencia" (plazo de 30 días) · pedir la audiencia es un trámite de apelaciones/cobranza que el negocio no representa; el copy lo explica y deriva · se evitó nombrar el Formulario 12153; considerar nombrarlo con la nota de que lo presenta el cliente.
16. **/irs/resolucion-cartas** · "CP501, CP503 y CP504" mencionados sin detalle (CP504 como aviso de que el IRS puede embargar ciertos pagos o bienes) · el brief pide CP2000, CP14, LT11, CP49; los demás se mencionaron por exactitud y por la regla global (cartas de cobranza) · si se prefiere el brief a rajatabla, quitar esa fila.
17. **/irs/verificacion-identidad** · tres cartas con descripción breve (5071C en línea o por teléfono, 4883C llamar, 5747C oficina) · el IRS cambia el canal de cada carta con los años y la carta de cada persona trae sus propias instrucciones · se redactó "según lo que diga tu carta"; considerar quitar el detalle por carta si preocupa.
18. **/irs/verificacion-identidad** · "ID.me... pide una foto de tu identificación y una foto de tu cara (selfie o video)" · el proceso de ID.me cambia · se dejó genérico; verificar vigencia antes de publicar.
19. **/irs/verificacion-identidad** · "el IRS casi siempre inicia el contacto por carta, no por texto, correo ni redes sociales" · es la advertencia general del IRS contra estafas · se dejó como orientación; no se dio el teléfono del IRS (cambia).
20. **Todas** · fotos de PhotoCards y hero · con 11 fotos disponibles y 6 sin repetir por página, algunas tarjetas no coinciden con el tema (por ejemplo, "Taxes personales" con la fachada, "Auditorías" con el retrato del asesor, "Solución de deudas" con formularios y calculadora); se mantuvo la regla de no repetir dentro de la página · ver duda 21 de la tanda de Taxes y pregunta 38 al cliente (fotos propias).

## Datos del IRS que cambian cada año (agregar a DECISIONES §2.10)

21. **/irs/acuerdos-pago** · sin umbrales en dólares (el spec §9 menciona 10 mil, 50 mil y 100 mil; también hay cargos de configuración distintos según cómo se pida) · cambian por ley y por IRS; el plan global prefiere no ponerlos · se explicó "según cuánto debas y cómo lo pidas, el IRS pide más o menos información y cobra un cargo distinto" sin cifras; si el cliente quiere cifras, agregar con la nota "actualizar cada año".
22. **/irs/acuerdos-pago** · "corto plazo hasta 180 días" y CP523 (aviso de intención de cancelar el acuerdo) · el plazo de 180 días lo fija el IRS y ha cambiado antes · se dejó la regla vigente; revisar antes de publicar.
23. **/irs/solucion-deudas** · requisitos del OIC ("estar al día con tus declaraciones, haber hecho tus pagos del año") sin cifras: no se pusieron la tarifa de solicitud ni el pago inicial (20 % en la oferta de un solo pago) · son datos que cambian · se explicó en general; "No todas las solicitudes se aceptan" sin porcentaje.
24. **/irs/resolucion-cartas** · plazos "por lo general de unas semanas" (CP2000) y "por lo general de 30 días" (LT11) · son los plazos habituales que trae cada carta, pero la que manda es la fecha impresa en la carta · se dijo "la fecha límite está impresa en la carta: búscala hoy".
25. **/irs/verificacion-identidad** · "tarda varias semanas después de que completas la verificación" · el IRS ha publicado tiempos (alrededor de 9 semanas) que cambian cada año · sin cifra, con "no podemos prometerte un plazo".
26. **/itin-ein/solicitar-itin** · "entre 7 y 11 semanas, y más en temporada alta" · es la guía del spec y del IRS, y cambia · anotado como dato anual; actualizar.
27. **/itin-ein/renovar-itin** · "el IRS también ha vencido ITIN según los dígitos del medio" · el calendario de dígitos medios ya cubrió varios grupos y no se sabe cuáles siguen vigentes en 2026 · se dejó genérico y se ofreció "revisamos tu número"; verificar y, si ya no aplica, quitar.
28. **/itin-ein/renovar-itin** · "si solo renuevas, el trámite puede hacerse sin la declaración" · el IRS ha cambiado si exige adjuntar la declaración al renovar · se redactó con "no siempre" y que lo revisamos; verificar antes de publicar.
29. **/irs/transcripciones** · "los datos del año más reciente pueden tardar en estar completos", y no se dio el tiempo de entrega por correo ni la tarifa de la copia (Formulario 4506) · son datos que cambian · se dejó sin cifras.

## Técnica y accesibilidad

30. **/irs/**, **/irs/verificacion-identidad**, **/irs/auditorias**, **/itin-ein/**, **/itin-ein/renovar-itin** · fotos `banners/...-d` (panorámicas 2560x1152) usadas como hero · en la maqueta de Taxes el hero es un recorte más cuadrado; se sugirió `imagePosition` (`object-[40%_50%]` para la asesora con la pareja y `object-[38%_50%]` para el hombre con la camioneta), pero hay que verlo en 320, 768 y 1280 px · ajustar al implementar y confirmar que el foco no se corta en mobile. Son personas generadas con IA: no usarlas en Nosotros ni junto a reseñas.
31. **/irs/** e **/itin-ein/** · el grupo `servicios` de cada pilar alimenta el `itemList` JSON-LD y todos sus ítems llevan `href`; el grupo `caso` de `/irs/` también tiene `href` en cada ítem, y repite enlaces a las hijas · el `itemList` toma solo `groups[0]`, así que no duplica; confirmar que las pruebas no cuentan los `href` del segundo grupo como servicios.
32. **/irs/verificacion-identidad** · hero con `imagePosition` `object-[40%_50%]` (del copy) sobre la panorámica 2d · no se verificó visualmente en 320, 768 y 1280 px (ver duda 30) · confirmar que la pareja y la asesora no se cortan en mobile. El alt describe lo que se ve (la asesora señala con una pluma una carta que sostiene el hombre, con su pareja al lado); "mostrando una carta" es aproximado.

33. **/irs/auditorias** · meta description de 119 caracteres (el plan pide 120 a 160) · es el texto literal de DECISIONES §5.2 y el brief lo exige tal cual · se dejó literal; si se quiere cumplir el mínimo, agregar una palabra. Además "te representamos ante el IRS" en la meta y en el cuerpo es la frase aprobada, siempre condicionada a "si preparamos tu declaración"; alt del hero ("mostrando una carta") es aproximado (la asesora señala con una pluma una carta que sostiene el hombre) y la posición `object-[40%_50%]` no se verificó en 320, 768 y 1280 px (ver duda 30).

34. **/itin-ein/renovar-itin** · hero con `imagePosition` `object-[38%_50%]` (del copy) sobre la panorámica 4d · no se verificó visualmente en 320, 768 y 1280 px (ver duda 30) · confirmar que el hombre no se corta en mobile. Los alts coinciden con lo que se ve; solo es aproximado el de la tarjeta "Solicitar tu ITIN Number" (la "libreta azul" parece un pasaporte). No se cambió.

35. **/itin-ein/solicitar-ein** · el ítem "Orientación para elegir el tipo de entidad en el formulario: Sole Proprietor, LLC, sociedad o corporación" podía leerse como asesoría legal sobre qué entidad formar · el negocio no es despacho de abogados · se cambió a "Te ayudamos a indicar en el formulario el tipo de entidad que ya tiene tu negocio: ...". También se cambió "Te decimos si en tu caso conviene tener uno" por "Te explicamos si tu caso lo requiere" (aplicado en página y copy doc). Alts coinciden con lo que se ve; el de la tarjeta 1099 ("escritorio de madera") describe una foto de formularios sobre escritorio, correcto.

## Versión en inglés de IRS (2026-12-02)

Desde el 2026-12-02 las 7 páginas de IRS existen también en inglés (`/en/irs/...`). El texto ES y EN de cada página vive **junto** en `src/data/irs/<slug-es>.ts` (objetos `es` y `en`). **Al resolver una duda de IRS, corregir los dos objetos en el mismo cambio.** ITIN-EIN sigue solo en español (dudas 1, 8, 9, 26 a 28, 34 y 35 no tienen EN todavía).

Campos EN que dependen de cada duda (archivo en `src/data/irs/` · campos del objeto `en`):

| Duda | Archivo | Campos EN |
|---|---|---|
| 2 | solucion-deudas | `hero.headingAccent` y `breadcrumbLabel` ("No Obligation"); `faq.items[4]` (sin "free") |
| 3 | solucion-deudas · acuerdos-pago | Deudas: `features.items[4]`, grupo `incluye` ítems 1 y 4, grupo `opciones`, `process.steps[3]`, `faq.items[0]` y `[3]`, `hero.paragraphs`. Acuerdos: `hero.paragraphs[1]`, `features.items[1]` y `[4]`, grupo `incluye` ítem 2 (único lugar con 9465 y 433-F), `process.steps[2]` y `[3]`, `faq.items[4]` |
| 4 | solucion-deudas · acuerdos-pago · resolucion-cartas | "tax attorney or an Enrolled Agent": `faq.items[3]` (deudas), `faq.items[4]` (acuerdos), `faq.items[2]` (cartas); en cartas también `features.items[4]` y grupo `incluye` ítem 5 |
| 5 | auditorias · index | Auditorías: `description`, `hero.paragraphs[1]`, `features.items[1]` y `[2]`, grupo `incluye` ítem 1, `process.steps[3]`, `related.cards[1]`, `faq.items[1]`. Pilar: grupo `servicios` ítem 2, `related.cards[1]`, `faq.items[1]` |
| 6 | transcripciones | `hero.paragraphs[1]`; grupo `incluye` ítem 1; grupo "cómo pedirla" (todos); `process.steps[2]`; `faq.items[3]` |
| 7 | verificacion-identidad | `hero.paragraphs[1]`; `features.items[1]` y `[5]`; grupo `incluye` ítems 1 y 4; grupos de cartas/ID.me y de robo de identidad (14039, IP PIN); `process.steps[2]`; `faq.items[1]` a `[3]` |
| 10 | resolucion-cartas | `title`, `hero.heading`/`headingAccent`, `breadcrumbLabel` (EN: "Got an IRS Letter? We Help You Understand It", sin "en español") |
| 11 y 33 | auditorias | `description` (EN 126 caracteres, sin problema de largo) |
| 13 | solucion-deudas | `hero.paragraphs[1]`; grupo `opciones` ítem 3 ("for pennies", "erase", "reduce" entre comillas) |
| 14 | solucion-deudas | grupo `opciones` ítem 2; `faq.items[1]` |
| 15, 16 y 24 | resolucion-cartas | grupo de cartas ítems 0, 2 y 4; `faq.items[2]` |
| 17 a 19 | verificacion-identidad | grupo de cartas ítems 0 a 3; grupo de robo de identidad ítem 2; `faq.items[2]` |
| 20 | las 7 | alts de `related.cards[*]` y del hero, traducidos uno a uno |
| 21 a 23 | acuerdos-pago · solucion-deudas | Acuerdos: grupo `tipos` ítems 0 y 3, grupo `atrasas` ítem 0, `faq.items[0]`. Deudas: grupo `opciones` ítem 1, `faq.items[0]` |
| 24 | index · auditorias | `faq.items[3]` (pilar); `faq.items[2]` (auditorías) |
| 25 | verificacion-identidad | `faq.items[4]` |
| 29 | transcripciones | grupo "cómo pedirla" ítems 3 y 4; `faq.items[0]` y `[4]` |
| 30 y 32 | index · verificacion-identidad · auditorias | `hero.imagePosition` es compartido: ES y EN usan el mismo encuadre (lo prueba `_irs-en.test.ts`) |

### Dudas nuevas de la traducción

36. **/en/irs/tax-debt-resolution** · H1 "IRS Tax Debt Help in English or Spanish, No Obligation" (ES: "Solución de Deudas con el IRS, en Español y Sin Compromiso") · en inglés se evitó "resolution"/"resolve" por la regla AFSP (la URL sí dice `tax-debt-resolution`, ya fijada en el menú) · "No Obligation" depende de la duda 2.
37. **/en/taxes/amended-returns** · la tarjeta "Resolve an IRS letter" (traducción fiel de "Resolver una carta del IRS") lleva a una página que en inglés se llama "IRS letter help" · propuesta: "Help with an IRS letter" en EN y, si se quiere, "Ayuda con una carta del IRS" en ES.

## Versión en inglés de ITIN-EIN (2026-12-02)

Las 4 páginas de ITIN-EIN también existen en inglés (`/en/itin-ein/...`), con el texto ES y EN junto en `src/data/itin-ein/<slug-es>.ts`. **Al resolver una duda de ITIN-EIN, corregir `es` y `en` en el mismo cambio.**

| Duda | Archivo | Campos EN |
|---|---|---|
| 1 | solicitar-itin · renovar-itin | ITIN: grupo `incluye` ítem 4, grupo `documentos-irs` (todo), `process.steps[3]`, `faq.items[1]`. Renovar: grupo `incluye` ítem 5, `features.items[3]`, `process.steps[3]` |
| 8 | solicitar-ein · index | EIN: `features.items[0]`, `[2]` y `[4]`, grupo `incluye` ítems 2 y 3, grupo `como`, `faq.items[0]` y `[1]`. Pilar: `features.items[0]`, `faq.items[4]` |
| 9 | solicitar-itin · renovar-itin · index | ITIN: grupo `incluye` ítem 3, grupo `documentos` ítem 2, grupo `requisitos` ítem 2, `faq.items[2]`. Renovar: grupo `incluye` ítem 3, `faq.items[4]`. Pilar: grupo `documentos` ítem 1, grupo `quien` ítem 4 |
| 26 | solicitar-itin | grupo `tiempos` ítem 1; `faq.items[3]` |
| 27 | renovar-itin | grupo `incluye` ítem 0; grupo `requisitos` ítem 1; grupo `vencimiento` ítem 1; `faq.items[0]` |
| 28 | renovar-itin | grupo `incluye` ítem 4; `process.steps[3]`; `faq.items[2]` |
| 30 y 34 | index · renovar-itin · solicitar-itin | `hero.imagePosition` es compartido con el ES; alts del hero y de `related.cards[0]` traducidos uno a uno |
| 35 | solicitar-ein | grupo `incluye` ítem 1; grupo `para-que` ítem 4; `features.items[1]` |

Con esto no quedan enlaces `TODO EN:` en `src/data/`: las páginas EN de Taxes, IRS e ITIN-EIN se enlazan entre sí en inglés.

### Dudas nuevas de la traducción

38. **/en/itin-ein/itin-application** · "copia oficial sellada por la agencia que lo emitió" quedó "official copy stamped by the agency that issued it" · el IRS llama a eso "certified copy" en las instrucciones del W-7, pero el ES evita "certificada" y la EN lo sigue · si el cliente lo pide, usar el término del IRS en los dos idiomas ("copia certificada por la agencia que la emitió" / "certified copy from the issuing agency"), que es un documento, no una credencial.
