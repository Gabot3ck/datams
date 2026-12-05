# Dudas de Otros Servicios (2026-12-04)

Dudas del copy de `docs/superpowers/copy/2026-12-04-otros.md` (pilar `/otros/` y las 6 hijas, ES y EN). Cada duda dice qué asume hoy el copy, qué preguntar al cliente y dónde se corrige. Se revisan todas al final, no entre tandas. Las preguntas nuevas son la n.º 108 a la 118 de `DECISIONES-NEGOCIO.md` §7 (Corte usa la 97 a la 107; antes se proponían desde la 120 y la Task 16 las renumeró de corrido). La pregunta 29 de `DECISIONES-NEGOCIO.md` §7 (registro NRS 240A) ya existe y aquí solo se referencia.

Archivos (todos con `content = { es, en }`, un cambio de copy se hace en ES y EN a la vez): `src/data/otros/index.ts` (pilar), `tickets-transito.ts`, `aplicacion-empleo.ts`, `desempleo.ts`, `duplicado-actas.ts`, `ayuda-citas.ts`, `copias-impresiones-fax.ts`, `shared.ts` (bloque fijo e imágenes).

Solo las 2 rutas de ayuda para sacar citas llevan `noindex`; las otras 12 son indexables (decisión del diseño, spec 2026-12-04).

## O1. Ley SB 169 y "Ayuda para sacar citas" (grave)
- **Contexto:** SB 169 (2025, capítulo 178 de los estatutos de Nevada, firmada el 31 de mayo de 2025) prohíbe que una plataforma liste, promueva o venda una reservación o cita de un establecimiento, y declara práctica engañosa violarlo; la prensa menciona multas de hasta $1,000 por día y el consentimiento escrito del negocio. Fuentes: https://thenevadaglobe.com/702times/nevada-cracks-down-on-reservation-resellers-new-bill-targets-unauthorized-appointment-sales, https://app.legiplex.com/nv/legislature/2025/2025-r/bills/sb169/draft-2305628, https://archive.leg.state.nv.us/Session/83rd2025/Minutes/Senate/CL/Final/331.pdf. El DMV de Nevada la cita para sus citas (ver D1 en `2026-12-04-dmv-dudas.md`).
- **Hallazgo nuevo respecto de D1 de DMV:** el título del proyecto y las actas del comité lo describen como una ley de **reservaciones de restaurantes**, y habla de "plataformas" (sitios web), no de personas que acompañan a un cliente en una oficina. No pude abrir el texto vigente (solo extractos): el alcance real sobre un servicio presencial de ayuda con citas queda sin confirmar.
- **Choque:** el ítem aprobado del menú "Ayuda para sacar citas" / "Appointment help" (§3.11) puede leerse como reservar citas para el cliente.
- **Hoy asumimos:** la página dice que la cita es gratis, que la saca la persona a su nombre, que "te acompañamos mientras la sacas", y que no damos citas ni la sacamos sin que el cliente esté. Ninguna frase dice que reservamos o vendemos la cita. La página lleva `noindex` (ES y EN).
- **Para el cliente:** ver pregunta 108. ¿Hoy sacan las citas ustedes a nombre del cliente o solo lo acompañan mientras las saca? ¿Para qué oficinas (consulado, banco, gobierno)? ¿Cobran algo ligado a la cita? Además, que un abogado confirme contra el texto publicado de SB 169 si el servicio entra en la ley.
- **Se corrige en:** `ayuda-citas.ts` (hero, `features.items`, `includes.incluye`, `process.steps` paso 3, FAQ "¿Pueden sacar mi cita sin que yo esté?"); si el abogado dice que no se puede, la página pasa a ser solo informativa ("cómo sacar tu cita tú mismo y qué llevar") y el menú se revisa (sección aprobada: avisar al usuario).

## O2. El Consulado de México dice que la cita se saca sin intermediarios (grave, nueva)
- **Contexto:** la página de MiConsulado dice que la cita se obtiene "sin intermediarios ni gestores" y sin costo por la cita. Fuente: https://consulmex.sre.gob.mx/fresno/index.php/es/consulado/agenda (página del consulado de Fresno; la plataforma MiConsulado es la misma para los consulados de México en EE.UU.). No encontré la página equivalente del consulado de Las Vegas.
- **Choque:** la descripción del menú y la estrategia (§3.11, `CONTENT-STRATEGY.md`) apuntan a "citas de consulado" como búsqueda principal. Cobrar por ayudar a sacar una cita gratuita que el propio consulado dice que no necesita gestor es riesgo de reputación y de queja de consumidor (el DMV y el consulado ya publican alertas de fraude).
- **Hoy asumimos:** la página es honesta: dice que la cita es gratis, que se puede sacar sin intermediarios y "si prefieres compañía, aquí te ayudamos"; cobra por el acompañamiento y los documentos, no por la cita. Esto puede restar conversión; es la opción más segura.
- **Para el cliente:** ver pregunta 108 (misma) y 109. ¿Qué consulados atienden más (México, Guatemala, El Salvador, otros)? ¿Qué es lo que realmente cobran: acompañar, revisar documentos, imprimir? Si dicen "solo México", la página ya sirve; si atienden otros consulados, hay que verificar cada plataforma de citas.
- **Se corrige en:** `ayuda-citas.ts` (`hero.notice`, `includes.consulado`, FAQ). Los datos de otros consulados no están verificados y no van al copy visible.
- Al quitar el noindex de ayuda-citas, volver a mencionar el consulado en meta, hero y FAQ del pilar `/otros/` (quitado 2026-12-04 por la revisión final).

## O3. Registro como Document Preparation Service (pregunta 29, grave)
- **Contexto:** NRS 240A cubre a quien, cobrando, ayuda a preparar documentos para tribunales o agencias y actas (DECISIONES §1.8). Aquí caen la solicitud de desempleo (agencia del estado), la solicitud de actas (registro civil) y las aplicaciones. El registro y la fianza de $25,000 siguen sin confirmar.
- **Hoy asumimos:** no se sabe. El aviso "No somos abogados ni damos asesoría legal." es la primera fila del bloque fijo de las 7 páginas, pero el aviso en toda la publicidad lo fija la Secretaría de Estado.
- **Para el cliente:** ver pregunta 29 (ya abierta, prioritaria).
- **Se corrige en:** si dicen que no están registrados, hay que hablar con un abogado antes de publicar desempleo, actas y empleo.

## O4. Rompetiket: ¿quién paga?, ¿qué cortes?, ¿qué más revisan?
- **Contexto:** el menú dice "Revisamos tus multas de tránsito y te ayudamos a pagarlas" (§3.10). No sabemos cómo se paga: si el cliente paga a la corte con su tarjeta con ayuda de ustedes, si ustedes pagan en su nombre y cobran el monto más una comisión, o si el cliente paga en la oficina.
- **Hoy asumimos:** "el pago es a la corte" y "nosotros cobramos por la ayuda, no por el ticket". La página explica 3 cortes verificadas (Las Vegas Justice Court, Las Vegas Municipal Court y North Las Vegas Justice Court). No hay Henderson ni Clark County Justice Courts fuera de Las Vegas.
- **Para el cliente:** ver pregunta 110. ¿Cómo se paga? ¿Revisan con la licencia o la placa? ¿En qué sistemas (de cada corte)? ¿Ayudan con tickets de otras ciudades (Henderson, North Las Vegas) y de otros estados? ¿Cobran una comisión por ticket?
- **Datos de las cortes a re-verificar antes de publicar** (solo vi extractos): plazo de 90 días para infracciones civiles (desde 2023), que pagar en línea implica aceptar el ticket (declaración de culpable o nolo contendere), que en North Las Vegas pagar en línea renuncia a disputarlo, 14 días hábiles para que un ticket nuevo aparezca. Fuentes en la tabla del copy.
- **Se corrige en:** `tickets-transito.ts` (`includes.cortes`, `includes.incluye`, `process.steps` 3 y 4, FAQ "¿Cuánto cuesta?" y "¿Cómo sé si tengo tickets pendientes?").

## O5. Duplicado de actas: alcance del nombre y de lo que hacemos
- **Contexto:** el menú ES dice "Duplicado de actas americanas" y el EN "Birth certificate duplicate". "Actas" incluye nacimiento, matrimonio y defunción; el EN solo nacimiento. Además la copia certificada no es un "duplicado" que hagamos nosotros: la emite el gobierno.
- **Hoy asumimos:** solo actas de nacimiento de Estados Unidos (Nevada y otros estados). EN "Birth certificate copy" (slug `birth-certificate-copy`, ya en el menú). Nos limitamos a ayudar a llenar y enviar la solicitud; el cliente paga las tarifas del gobierno al gobierno.
- **Para el cliente:** ver pregunta 111. ¿Ayudan también con actas de matrimonio y defunción? ¿Cómo piden las actas: en línea (con la cuenta del cliente), por correo o en persona en el Southern Nevada Health District? ¿Piden el pago de las tarifas del gobierno y las cobran aparte? ¿De qué estados han pedido más?
- **Aviso del distrito:** el Southern Nevada Health District advierte que "empresas de terceros cobran tarifas altas". Si ustedes cobran más que la tarifa del gobierno, la página debe decirlo con claridad (hoy dice "cobramos por la ayuda"). Un abogado debe revisar cómo se presenta.
- **Tarifas del gobierno:** no se usan; las fuentes se contradicen ($38 y $25 en la página actual del distrito; $33 y $20 en un formulario viejo; $25 en el estado). Verificar antes de dar cualquier monto.
- **Se corrige en:** `duplicado-actas.ts`; Navbar (nombre ES/EN) solo con autorización del usuario.

## O6. Desempleo: elegibilidad, datos y claves
- **Contexto:** el copy dice que presentar la solicitud en el DETR es gratis (nunca tienes que pagar para presentarla), con la fuente de un comunicado de 2020 y las guías vigentes. El DETR pide número de registro de extranjero a los no ciudadanos (según una guía; no está en el copy). El portal nuevo es nui.nv.gov y el viejo ui.nv.gov: el copy dice solo "el sitio del DETR".
- **Hoy asumimos:** llenamos la solicitud con los datos del cliente, en la oficina, con el cliente presente; no decidimos si califica; no pedimos su contraseña del portal ni hacemos la certificación semanal por él.
- **Para el cliente:** ver pregunta 112. ¿Crean ustedes la cuenta del cliente en el portal del DETR y la presentan, o el cliente la presenta con su ayuda? ¿Les piden el usuario y la contraseña? ¿Ayudan con la certificación semanal y con apelaciones? ¿Atienden a personas sin autorización de trabajo (el DETR decide elegibilidad)? ¿Qué le dicen a quien pregunta si califica?
- **Re-verificar:** teléfono del Telephone Claim Center sur de Nevada (702) 486-0350, atención en español, plazo de 24 horas sin confirmación y que sin certificar no pagan (sale de guías de DETR 2025-2026). Fuentes en la tabla del copy.
- **Se corrige en:** `desempleo.ts` (`hero.notice`, `includes.incluye` y `detr`, `process.steps` 3 y 4, FAQ); el aviso "es gratis en el DETR" es de la misma familia que el §1.9 del Social Security, pero para el DETR no hay regla federal equivalente: se pone por transparencia.

## O7. Aplicaciones de empleo: ¿currículum?
- **Contexto:** la estrategia propone "armar tu currículum" y el menú dice solo "Ayudamos a completar solicitudes de trabajo".
- **Hoy asumimos:** solo llenamos aplicaciones, con los datos del cliente; el currículum se usa si el cliente lo trae. La FAQ dice "si necesitas armarlo, pregúntanos".
- **Para el cliente:** ver pregunta 113. ¿Arman currículums? ¿Con costo aparte? ¿Ayudan a crear cuentas en portales (Indeed, sitios de cadenas) y a preparar entrevistas?
- **Se corrige en:** `aplicacion-empleo.ts` (`includes.incluye`, FAQ "¿Hacen mi currículum?", meta description).

## O8. Copias, impresiones y fax: servicios y precios exactos
- **Contexto:** el menú dice "Directo en nuestra oficina". No hay otra información del negocio.
- **Hoy asumimos:** copias, impresiones y envío de fax; sin precios; "Dinos qué necesitas imprimir, copiar o enviar".
- **Para el cliente:** ver pregunta 114. ¿Qué hacen exactamente: blanco y negro y color, escáner, imprimir desde el teléfono, desde correo o USB? ¿Fax: solo enviar o también recibir? ¿Fax internacional? ¿Cuál es el precio por hoja y por fax (la regla del sitio es no publicarlo, pero la página puede mostrar un "desde" si ustedes quieren)? ¿Guardan copia de lo que envían (privacidad)?
- **Se corrige en:** `copias-impresiones-fax.ts` (`includes.servicios`, `process.steps`, FAQ).

## O9. Precios (general)
- **Contexto:** ninguna página muestra precios (regla del sitio). Cada FAQ dice "te decimos el precio en la oficina antes de empezar".
- **Hoy asumimos:** ninguna cifra, ni propia ni del gobierno.
- **Para el cliente:** ver pregunta 115. ¿Cuánto cobran por cada servicio (ticket, aplicación de empleo, desempleo, acta, cita, copias)? ¿Lo muestran en la página o solo en la oficina?
- **Se corrige en:** las 6 hijas, `features.items`, `process.steps` y FAQ; el pilar, FAQ "¿Cuánto cuestan sus servicios?".

## O10. Keywords sin volumen
- **Contexto:** `reference-data/ads*.csv` no tiene filas de Otros (tickets, desempleo, actas, consulado, fax, empleo). Todas las keywords son inferidas. "Rompetiket" es marca del cliente, no una búsqueda comprobada (`CONTENT-STRATEGY.md`, §3.10).
- **Hoy asumimos:** las keywords del copy (sección 1) sin volumen.
- **Para el equipo:** pasar las keywords por Keyword Planner antes de quitar el `noindex` o de comprar anuncios. No requiere pregunta al cliente.
- **Se corrige en:** title, meta y H1 de cada página.

## O11. Datos oficiales: solo vi extractos, re-verificar antes de publicar
- **Contexto:** no hay WebFetch. Todos los datos de la tabla "Datos verificados" salen de extractos de resultados de búsqueda. Hay contradicciones y documentos viejos: el comunicado de DETR sobre "nunca tienes que pagar" es de 2020; el FAQ de Vital Records tiene más de un año; las tarifas del distrito de salud se contradicen entre sí.
- **Hoy asumimos:** lo que dice la tabla del copy. Es la mejor lectura, pero hay que abrir cada URL.
- **Para el equipo:** repasar cada fila contra la página completa antes de quitar un `noindex` o publicar. No requiere pregunta al cliente.
- **Nota técnica (para el implementador):** el helper ES prohíbe `certificad` y el EN `certifi` fuera de unas frases. El copy usa "copia certificada" y en EN "certified copy", "birth certificate" y "marriage certificate"; y en desempleo "certificar/certificas" (ES) y "certify" (EN), que NO coinciden con esos patrones. Si el implementador ve que el helper se queja de "certify", cambiar a "confirmar tu semana" / "confirm each week".

## O12. Textos del menú que chocan con las páginas (el Navbar es sección aprobada y no se toca)
- **Contexto:** ver la tabla de la sección 6 del copy. Dos ítems tienen choques menores: "Duplicado de actas americanas" ES vs. "Birth certificate duplicate" EN (O5), y "Ayuda para sacar citas" (O1 y O2). Rompetiket, desempleo, empleo y copias coinciden con las páginas.
- **Hoy asumimos:** el menú se queda como está hasta que el usuario decida.
- **Para el cliente:** pregunta 116: ¿aceptan cambiar el nombre del ítem de actas y la descripción de citas por las propuestas del copy?
- **Se corrige en:** `src/components/Navbar.astro` (ES líneas ~233-245, EN ~446-456), previa autorización del usuario.

## O13. Cita del Social Security: nombrado solo con enlace
- **Contexto:** DECISIONES §3.11 dice no nombrar el Social Security en la página de citas (obligaría al aviso de gratuidad, §1.9) y permite enlazar a "Tarjeta de Social Security".
- **Hoy asumimos:** la página de citas tiene un solo ítem que dice "ese trámite es gratis en el Social Security" y enlaza a `/inmigracion/tarjeta-social-security` (donde está el aviso completo). Cumple §1.9 en esa mención y no promete ayuda con la cita del Social Security.
- **Para el cliente:** ver pregunta 117. ¿Ayudan a sacar citas del Social Security (hoy se cobra solo por la tarjeta)? Si sí, la página necesita el recuadro de gratuidad del §1.9 completo.
- **Se corrige en:** `ayuda-citas.ts` (`includes.otras`).

## O14. Imágenes
- **Contexto:** los heroes y tarjetas salen de imágenes existentes de otras categorías: `acuerdos-pago` (IRS) para tickets, `seguimiento-reembolso` (Taxes) para desempleo, `renovacion-licencia` (Negocio) para citas, `apostillas-actas` (Notary Public) para actas y `transcripciones` (IRS) para copias. Ninguna muestra marca ni cara frontal; `apostillas-actas` muestra la mano de un bebé; `seguimiento-reembolso` incluye un carrito de juguete; la pantalla del `laptop` dice "Online Job Application".
- **Hoy asumimos:** sirven. Sin prompts nuevos (otro agente).
- **Para el cliente / equipo:** si se quieren imágenes propias por página, pedir prompts nuevos. Preguntar si "bebé" en el hero de actas es aceptable para el cliente.
- **Se corrige en:** `shared.ts` (`IMGS`, `ALT`).

## O15. Ya cubierto: atención en inglés
- **Contexto:** el sitio EN dice "in English and Spanish".
- **Hoy asumimos:** hay atención en inglés (regla del proyecto).
- **Para el cliente:** nada nuevo.

## Para el cliente (preguntas 108 a 118)

Texto ya añadido a `DECISIONES-NEGOCIO.md` §7 (tabla "Pregunta | Qué cambia").

| N.º | Pregunta | Qué cambia con la respuesta |
|---|---|---|
| 108 | **(Prioritaria)** Ayuda para sacar citas: ¿ustedes sacan la cita a nombre del cliente, o solo lo acompañan mientras la saca? ¿Para qué oficinas (consulado de México, otros consulados, bancos, gobierno)? ¿Cobran algo relacionado con la cita? Un abogado debe confirmar contra el texto vigente de SB 169 (2025) y el aviso del consulado de México ("sin intermediarios ni gestores") (O1, O2) | Hoy: la página dice que la cita es gratis, que la saca el cliente y que cobramos por acompañar y revisar documentos; lleva `noindex`. Si la sacan ustedes, el riesgo cambia y hay que revisar página y menú con un abogado |
| 109 | ¿Qué consulados atienden más (México, Guatemala, El Salvador, otros)? ¿Qué hacen exactamente en la cita: acompañar, imprimir, revisar documentos? (O2) | Hoy: solo se verificó el Consulado de México. Con otros consulados hay que verificar cada plataforma antes de mencionarlos |
| 110 | Rompetiket: ¿cómo se paga el ticket (el cliente a la corte con la tarjeta, o ustedes en su nombre)? ¿Cobran comisión por ticket? ¿Revisan con la licencia o la placa, y en qué sistemas? ¿Atienden tickets de Henderson, North Las Vegas y otros estados? (O4) | Hoy: "el pago es a la corte, cobramos por la ayuda"; 3 cortes de Las Vegas verificadas. Se ajusta `includes`, `process.steps` y FAQ |
| 111 | Actas: ¿ayudan también con actas de matrimonio y defunción? ¿Cómo las piden (en línea con la cuenta del cliente, por correo, en persona)? ¿Cobran aparte de las tarifas del gobierno? ¿De qué estados? (O5) | Hoy: solo nacimiento de EE.UU., EN "Birth certificate copy". Si dicen sí a matrimonio y defunción: ampliar página y EN y el menú |
| 112 | Desempleo: ¿crean la cuenta del DETR del cliente y presentan la solicitud, o el cliente presenta con su ayuda? ¿Les piden usuario y contraseña? ¿Ayudan con la certificación semanal y las apelaciones? ¿Atienden a personas sin autorización de trabajo? (O6) | Hoy: llenamos con el cliente presente, sin claves, sin certificación semanal. Cambia `includes` y `process.steps` |
| 113 | Aplicaciones de empleo: ¿arman currículums? ¿Con costo aparte? ¿Ayudan a crear cuentas en portales y a preparar entrevistas? (O7) | Hoy: solo llenar aplicaciones; currículum solo si el cliente lo trae |
| 114 | Copias, impresiones y fax: ¿qué hacen exactamente (color, escáner, imprimir desde teléfono, correo o USB; fax enviar y recibir; internacional)? ¿Quieren mostrar un precio "desde"? (O8) | Hoy: copias, impresiones y envío de fax, sin precios |
| 115 | ¿Cuánto cobran por cada servicio de Otros (ticket, empleo, desempleo, acta, cita, copias)? ¿Lo muestran en la página o solo en la oficina? (O9) | Hoy: sin precios |
| 116 | ¿Aceptan cambiar el menú de Otros: nombre del ítem de actas ("Duplicado de actas de nacimiento americanas" / "Birth certificate copy") y descripción de citas ("Te acompañamos a sacar tu cita")? (O12) | Se edita `Navbar.astro` (con autorización del usuario) |
| 117 | ¿Ayudan a sacar citas del Social Security (más allá de la tarjeta)? (O13) | Hoy: la página de citas solo enlaza a la página de la tarjeta, que lleva el aviso de gratuidad |
| 118 | ¿Tienen registro NRS 240A para desempleo, actas y aplicaciones? Ver pregunta 29 (O3) | Si no, hablar con un abogado antes de publicar esas 3 páginas |

## Resumen de dependencias de publicación

- **Bloquean quitar el `noindex` de citas:** O1 (pregunta 108, SB 169) y O2 (consulado, preguntas 108 y 109).
- **Bloquean publicar desempleo, actas y empleo:** O3 (pregunta 29, 118).
- **Antes de publicar cada hija:** tickets (O4, O11); empleo (O7); desempleo (O6, O11); actas (O5, O11); citas (O1, O2, O13); copias (O8).
- **Textos del menú:** O12 (tabla del copy §6).
- **Para todas:** O9 (precios), O10 (keywords) y O11 (re-verificar datos).

## Cómo se resuelven

Todo cambio se hace en ES y EN a la vez (`content = { es, en }` en cada archivo de `src/data/otros/`). "Pregunta N" = `DECISIONES-NEGOCIO.md` §7.

| Duda | Pregunta | Qué archivo y campo cambia (ES y EN) |
|---|---|---|
| O1 SB 169 y citas | 108 | `ayuda-citas.ts`: hero, `features.items`, `includes.incluye`, `process.steps` 3, FAQ; Navbar solo con autorización |
| O2 consulado sin intermediarios | 108, 109 | `ayuda-citas.ts`: `hero.notice`, `includes.consulado`, FAQ |
| O3 registro NRS 240A | 29, 118 | `routes.ts` (noindex) si hay que retener; si "no", el abogado decide |
| O4 Rompetiket pago y cortes | 110 | `tickets-transito.ts`: `includes.cortes` e `incluye`, `process.steps` 3 y 4, FAQ |
| O5 actas | 111, 116 | `duplicado-actas.ts`; Navbar (nombre) |
| O6 desempleo | 112 | `desempleo.ts`: `hero.notice`, `includes`, `process.steps`, FAQ |
| O7 empleo y currículum | 113 | `aplicacion-empleo.ts`: `includes.incluye`, FAQ, meta |
| O8 copias | 114 | `copias-impresiones-fax.ts`: `includes.servicios`, FAQ |
| O9 precios | 115 | las 6 hijas y el pilar: `features.items`, `process.steps`, FAQ |
| O10 keywords | ninguna | title, meta y H1 de cada página |
| O11 datos oficiales | ninguna | las páginas afectadas (tabla del copy) |
| O12 menú | 116 | `src/components/Navbar.astro` (con autorización) |
| O13 Social Security | 117 | `ayuda-citas.ts`: `includes.otras` |
| O14 imágenes | ninguna | `shared.ts` |
| O15 inglés | ninguna | ninguna |

**Al resolver (ES y EN juntos):**

- Cuando lleguen las respuestas 108, 109 y la 29 (O1, O2, O3): quitar `noindex: true` de `/otros/ayuda-citas` y `/en/other/appointment-help` en `src/config/routes.ts`. Revisar que `routes.test.ts` y las pruebas de `ayuda-citas` sigan en verde y correr `npm run build` y `check-links`.
- Cada cambio de copy va en `content.es` y `content.en` del mismo archivo de `src/data/otros/`. El bloque fijo está en `shared.ts`.
- Los textos del menú (O12) no se tocan sin autorización del usuario: el Navbar es sección aprobada.
- Registrar cada respuesta en `DECISIONES-NEGOCIO.md` (§3.10, §3.11 y §8).

**Orden de resolución sugerido:** primero las que bloquean (29, 108, 109), luego 110, 112 y 111 (tickets, desempleo, actas), luego 113, 114, 115 y al final el resto.
