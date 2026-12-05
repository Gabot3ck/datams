# Dudas de Formularios Corte (2026-12-04)

Dudas del copy de `docs/superpowers/copy/2026-12-04-corte.md` (pilar `/corte/` y las 5 hijas, ES y EN). Cada duda dice qué asume hoy el copy, qué preguntar al cliente y dónde se corrige. Se revisan todas al final, no entre tandas. Las preguntas 16, 29, 67 y 89 de `DECISIONES-NEGOCIO.md` §7 ya cubren varios puntos y aquí solo se referencian; las preguntas nuevas se proponen desde la n.º 97 (la 97 a la 107; Otros usa la 108 a la 118).

Archivos (todos con `content = { es, en }`; un cambio de copy se hace en ES y EN a la vez): `src/data/corte/index.ts` (pilar), `divorcios.ts`, `custodia-ninos.ts`, `ordenes-proteccion.ts`, `small-claims.ts`, `traducciones-corte.ts`, `shared.ts` (bloque fijo de exclusiones).

`ordenes-proteccion` y `traducciones-corte` llevan `noindex` (ES y EN) y quedan fuera del sitemap hasta resolver K4 y K6 (decisión del usuario, spec 2026-12-04). Las otras 4 páginas son indexables: ver K1.

## K1. Registro NRS 240A: documentos para tribunales (grave)
- **Contexto:** NRS 240A define como Document Preparation Service a quien, cobrando, ayuda a preparar documentos legales, incluidos los de tribunales (DECISIONES §1.8, preguntas 16 y 29). Divorcios, custodia, órdenes de protección y Small Claims son el núcleo de esa definición. Exige registro ante la Secretaría de Estado, fianza, contrato y aviso en toda la publicidad. Prohíbe dar asesoría sobre derechos, defensas, opciones o estrategias legales y comparecer en procedimientos.
- **Hoy asumimos:** no se sabe si están registrados. El copy lleva el aviso "No somos abogados ni damos asesoría legal." primero en "Lo que no cubre" y evita toda frase de asesoría (qué pedir, qué conviene, estrategia). Pero 4 de 6 páginas son indexables mientras no haya respuesta.
- **Para el cliente:** pregunta 29 (ya abierta, prioritaria) y pregunta 97 nueva (abajo). Un abogado debe revisar las páginas de Corte antes de publicar, no solo el registro.
- **Se corrige en:** `src/config/routes.ts` (poner `noindex: true` en todas las rutas de Corte si el cliente no puede mostrar el registro); si dicen que no están registrados, no publicar la categoría hasta hablar con un abogado. Menú, footer y Home enlazan a `/corte`.

## K2. Divorcios: alcance y lo que se afirma sobre quién puede divorciarse
- **Contexto:** DECISIONES §1.8 y §1.10 pidieron nunca decir que no hace falta abogado. La página dice "habla con un abogado" si hay desacuerdo, violencia, bienes complejos o dudas migratorias. El dato de residencia ("el divorcio se concede solo a residentes de Nevada") sale de la FAQ de la corte de Clark County (https://www.clarkcountynv.gov/government/elected_officials/county_clerk/court_services.php). El plazo de residencia (semanas) no se pudo confirmar y no está en el copy. No se citan nombres ni números de formularios (no verificados).
- **Hoy asumimos:** ayudamos a llenar los formularios de divorcio, con o sin hijos, también si los dos vienen juntos, y mandamos los casos complejos a un abogado.
- **Para el cliente:** pregunta 98. ¿Hacen divorcios con desacuerdo, con bienes complejos o solo de mutuo acuerdo? ¿Atienden a los dos cónyuges en la misma visita? ¿Qué formularios llenan más seguido?
- **Se corrige en:** `divorcios.ts` (`includes.caso` "Cuándo un abogado", FAQ "¿Puede venir mi pareja también?", `process.steps` 2); y quitar el "con o sin hijos" si no los hacen.

## K3. Custodia: "acuerdos parentales" y horarios de convivencia
- **Contexto:** el menú dice "Solicitud de custodia y acuerdos parentales". Redactar o proponer un plan de crianza o acuerdos entre padres es elegir qué pedir, que es asesoría legal (NRS 240A.150).
- **Hoy asumimos:** solo escribimos en el formulario lo que el cliente decide (horarios, convivencia). La FAQ "¿Me ayudan con los acuerdos de visitas?" dice "No los proponemos por ti". Ninguna frase dice "acuerdos parentales".
- **Para el cliente:** pregunta 99. ¿Redactan ustedes algún documento aparte del formulario, como un plan de crianza o un acuerdo entre los padres? Si sí, hay que mostrarlo a un abogado antes de publicar.
- **Se corrige en:** `custodia-ninos.ts` (`includes.incluye` 3.er ítem, FAQ de acuerdos de visitas); `Navbar.astro` (descripción, ES y EN) con autorización del usuario.

## K4. Órdenes de protección: gratuidad, líneas de ayuda y el riesgo de atender víctimas (grave)
- **Contexto:** la página dice primero que la solicitud es gratis, da el 911, SafeNest y la Línea Nacional, y ofrece ayuda con el llenado solo si la persona la quiere (decisión 4 del spec). La gratuidad de la solicitud la verifiqué en una **fuente secundaria** (WomensLaw, vigente a agosto 2025: https://www.womenslaw.org/laws/nv/restraining-orders/orders-protection-against-domestic-violence/steps-obtaining-order); no leí el estatuto de costos (NRS 33.410) ni una página oficial de la corte. Los teléfonos salen de extractos: SafeNest 702-646-4981 (https://lacsn.org/practice-areas/family-justice-project/domestic-violence/protection-orders), Línea Nacional 1-800-799-7233 (https://www.womenslaw.org/find-help/nv/advocates-and-shelters/local-programs). La oficina de órdenes de protección y el Family Law Self-Help Center aparecen en 601 N. Pecos (listado de Clark County). Ojo: la gratuidad de la solicitud aplica a la violencia doméstica; hay otras órdenes (por ejemplo contra el acoso) que podrían tener otro trato y no están verificadas.
- **Riesgos:** (a) una persona en peligro podría usar esta página en vez de buscar ayuda gratuita; por eso el orden de la página y el `noindex`. (b) cobrar por llenar un formulario que la corte ayuda a llenar gratis es sensible. (c) Hay mensajes de confianza que NO se prometen: confidencialidad, rapidez, que la orden se otorgue.
- **Hoy asumimos:** el cliente cobra por el llenado (como en las demás páginas) y la página no menciona precio. Sin "confidencialidad" (la vieja estrategia lo prometía) ni "con respeto" más allá del tono.
- **Para el cliente:** pregunta 100. ¿Cobran por ayudar con estos formularios? ¿Han atendido a víctimas de violencia doméstica? ¿Qué hacen cuando llega una persona en riesgo (la derivan a SafeNest o a la corte)? ¿Aceptan que esta página quede con `noindex` o prefieren quitarla?
- **Para el equipo (sin pregunta):** antes de quitar `noindex`, confirmar en una página oficial de la corte (Eighth Judicial District Court, Family Law Self-Help Center) que la solicitud es gratis, qué órdenes cubre, y reconfirmar los dos teléfonos y la dirección.
- **Se corrige en:** `ordenes-proteccion.ts` completo (hero `notice` y párrafos, `includes.seguridad` y `gratis`, FAQ); `Navbar.astro` (el ítem no tiene descripción: propuesta en la sección 6 del copy).

## K5. Small Claims: límite, tribunales y quién atiende
- **Contexto:** el límite de $10,000 (NRS 73.010) y que nadie más puede presentarse por ti, solo un abogado, salen de la Las Vegas Justice Court (https://www.lasvegasjusticecourt.us/divisions/civil_division/small_claims/small_claims_faq.php) y del Civil Law Self-Help Center (https://www.civillawselfhelpcenter.org/self-help/small-claims/overview-of-small-claims). El centro avisa que los procedimientos y formularios de la Las Vegas Justice Court difieren de los de North Las Vegas y Henderson. El límite subió de $7,500 en 2015: fuentes viejas lo dicen mal.
- **Hoy asumimos:** el cliente presenta en la corte que le corresponda; el copy no promete cuál. No se citan cuotas (una página de Clark County lista $196 para $7,500.01 a $10,000, de fecha dudosa) ni nombres de formularios.
- **Para el cliente:** pregunta 101. ¿En qué justice court presentan sus clientes (Las Vegas, North Las Vegas, Henderson, otra)? ¿Conocen los formularios de esa corte? ¿Ayudan también al demandado que recibe un reclamo?
- **Para el equipo (sin pregunta):** confirmar $10,000 en la página vigente de la corte antes de publicar (la cifra aparece en pilar, divorcios, custodia, órdenes y traducciones como descripción de la tarjeta).
- **Se corrige en:** `small-claims.ts` (hero, `includes.small`, FAQ de montos) y en las tarjetas de las otras 5 páginas (cifra $10,000), ES y EN.

## K6. Traducciones para la corte: quién traduce y qué acepta la corte (grave)
- **Contexto:** el menú promete "Traducciones certificadas para procesos judiciales". La palabra "certificada" referida a nosotros está prohibida, y la página usa "traducción completa con la certificación firmada por quien traduce". No encontré una regla de la Eighth Judicial District Court que diga si exige traducción de documentos en otro idioma, ni qué forma o traductor pide. Solo una nota de un comité de 2016 (un juez dijo que lo presentado debe estar en inglés: no es regla). Fuente: https://nvcourts.gov/__data/assets/pdf_file/0016/26260/jcsn_language_access_committee_meeting_july_14,_2016.pdf.
- **Hoy asumimos:** igual que Inmigración: traducimos nosotros o alguien por nosotros, y quien traduce firma la certificación. La página dice "pueden necesitar traducción", "la corte decide si la acepta" y "pregunta a la corte o a tu abogado". No dice que la corte la acepte.
- **Para el cliente:** pregunta 102 (amplía 67 y 89). ¿Quién traduce? ¿Han presentado traducciones en cortes de Clark County y las aceptaron? ¿Qué idiomas?
- **Para el equipo:** preguntar a la corte (o a un abogado) si pide un traductor específico o una declaración con un formato. Mientras tanto, `noindex`.
- **Se corrige en:** `traducciones-corte.ts` completo (hero, `features`, `includes.incluye` y `corte`, `process.steps` 3 y 4, FAQ "¿Quién traduce mis documentos?"); `Navbar.astro` (nombre EN y descripción, con autorización del usuario).

## K7. Intérpretes para audiencias
- **Contexto:** el spec dice que no ofrecemos intérpretes. La página lo dice con una negación ("No ofrecemos intérpretes para audiencias: si necesitas uno, pregunta a la corte") porque muchas personas lo buscan junto con la traducción. Las cortes de Nevada tienen su propio programa de intérpretes (https://nvcourts.gov/aoc/programs_and_services/court_interpreter/courtroom_resources: solo el título; no leí las reglas).
- **Riesgo con las pruebas:** si la prueba de la Task 8 prohíbe la palabra "intérprete" a secas en `main`, hay que quitar esas 3 menciones (hero, `includes.corte`, FAQ). El brief solo pide "sin intérpretes para audiencias" (no ofrecerlos).
- **Hoy asumimos:** no los ofrecemos. "Pregunta a la corte" es un consejo prudente, no una afirmación legal.
- **Para el cliente:** pregunta 103. ¿Alguien del equipo ha servido de intérprete en audiencias? (Si sí, que no se promocione: en cortes de Nevada es un rol aparte.)
- **Se corrige en:** `traducciones-corte.ts` (hero párrafo 2, `includes.corte`, FAQ).

## K8. Menú: textos que chocan con las páginas
- **Contexto:** ver la sección 6 del copy. Dos ítems chocan: "Traducciones certificadas…" y "Court certified translations" (K6) y "Solicitud de custodia y acuerdos parentales" (K3). Órdenes de protección no tiene descripción en el menú.
- **Hoy asumimos:** el menú se queda como está hasta que el usuario decida (sección aprobada).
- **Para el cliente:** pregunta 104. ¿Aceptan cambiar las descripciones por las propuestas?
- **Se corrige en:** `src/components/Navbar.astro` (ES y EN, ítems de Corte líneas ~222-232 y ~435-445), previa autorización del usuario.

## K9. Precios
- **Contexto:** ninguna página muestra precios. La única cifra en dólares es el límite de Small Claims ($10,000), que es del tribunal. En órdenes de protección y en los centros de la corte, la ayuda de los centros es gratuita: el contraste con un servicio de pago es el punto más delicado.
- **Hoy asumimos:** ninguna cifra propia; "no se cobra por presentar la solicitud" se refiere a la corte, no a nosotros.
- **Para el cliente:** pregunta 105. ¿Cuánto cobran por cada servicio (divorcio, custodia, orden de protección, Small Claims, traducción por página)? ¿Lo muestran en la página o solo en la oficina?
- **Se corrige en:** las 5 hijas, `features.items`, `process.steps` y FAQ; el pilar solo si se decide mostrar un "desde". ES y EN.

## K10. Derivación a abogados y a ayuda gratuita
- **Contexto:** las páginas dicen "habla con un abogado" en los casos complejos y mencionan los Self-Help Centers, SafeNest y la Línea Nacional. No nombran ningún abogado ni despacho. Si el cliente tiene un acuerdo con un abogado o cobra por referir clientes, hay reglas distintas y conviene un abogado.
- **Hoy asumimos:** no hay convenio ni comisión de referidos.
- **Para el cliente:** pregunta 106. ¿Derivan clientes a algún abogado o a Legal Aid Center of Southern Nevada? ¿Reciben algo por ello? (No se promociona ninguno sin revisar.)
- **Se corrige en:** `includes.caso` de divorcios y custodia, FAQ de órdenes de protección y los pasos de las 6 páginas.

## K11. Divorcio, custodia y estatus migratorio
- **Contexto:** la comunidad hispana pregunta mucho si un divorcio, una custodia o una orden de protección afecta su trámite migratorio. Es asesoría legal y no la damos. Las páginas de divorcios, custodia y órdenes lo dicen como pregunta frecuente y mandan a un abogado de inmigración o a organizaciones de víctimas.
- **Hoy asumimos:** "puede afectarlo, habla con un abogado de inmigración" (divorcios) y "no podemos asesorarte" (órdenes).
- **Para el cliente:** pregunta 107. ¿Qué responden hoy cuando alguien pregunta esto? ¿Tienen un abogado de inmigración de confianza al que referir?
- **Se corrige en:** FAQ de `divorcios.ts`, `ordenes-proteccion.ts` y `includes.caso` de divorcios y custodia.

## K12. Datos de las fuentes: re-verificar antes de publicar (sin pregunta)
- **Contexto:** no hay WebFetch: solo extractos de búsqueda. Hay que abrir cada página y confirmar: dirección y descripción del Family Law Self-Help Center (601 N. Pecos), clases en español, el límite de $10,000, el texto de NRS 73.010, los teléfonos de SafeNest y la Línea Nacional, la gratuidad de la solicitud de orden y el dato de residencia para divorcios. Las fuentes se contradicen en horarios del Civil Law Self-Help Center (por eso no se publican).
- **Para el equipo:** repasar la tabla "Datos verificados" del copy antes de quitar cualquier `noindex`.
- **Se corrige en:** el archivo de la página afectada.

## Choques entre el brief y las pruebas (resueltos en el copy, avisar al controlador)

- El brief pide "no te representamos ante la corte ni hablamos por ti". Las pruebas prohíben la cadena "te representamos" en `main` aunque vaya negada. El segundo texto del bloque dice "No representamos a nadie ante la corte: no vamos a la audiencia a hablar por ti." / "We do not represent anyone in court and we do not speak for you at hearings."
- El brief pide "no prometemos lo que decida el juez": el helper prohíbe "garantizamos/guarantee". El cuarto texto dice "No prometemos lo que decida el juez ni cuánto tarde la corte."
- Menciones de "intérpretes" en negación (K7): confirmar contra la prueba de la Task 8.
- El helper ES permite "traducción certificada", pero la prueba de la Task 8 la prohíbe en la página de traducciones. El copy solo usa "certificación" (sin "-ada").

## Para el cliente (preguntas propuestas, desde la n.º 97)

Texto para añadir a `DECISIONES-NEGOCIO.md` §7 (tabla "Pregunta | Qué cambia"):

| N.º | Pregunta | Qué cambia con la respuesta |
|---|---|---|
| 97 | **(Prioritaria)** Corte: ¿están registrados como Document Preparation Service para preparar documentos de tribunales (divorcio, custodia, órdenes de protección, Small Claims)? ¿Un abogado revisó las páginas de Corte antes de publicar? (K1; ver 16 y 29) | Hoy: 4 de 6 páginas indexables con el aviso "No somos abogados". Si no hay registro o revisión, las 6 pasan a `noindex` y no se publica la categoría hasta hablar con un abogado |
| 98 | Divorcios: ¿hacen divorcios con desacuerdo o con bienes complejos, o solo de mutuo acuerdo? ¿Atienden a los dos cónyuges en la misma visita? ¿Cuáles formularios llenan más seguido? (K2) | Hoy: ayudamos a llenar los formularios, con o sin hijos, y mandamos los casos complejos a un abogado |
| 99 | Custodia: ¿redactan algún documento aparte del formulario, como un plan de crianza o un acuerdo entre los padres? (K3) | Hoy: solo escribimos en el formulario lo que el cliente decide; el menú dice "acuerdos parentales" y la página no |
| 100 | **(Bloquea quitar `noindex`)** Órdenes de protección: ¿cobran por ayudar con estos formularios? ¿Han atendido a víctimas de violencia? ¿Qué hacen cuando llega una persona en riesgo? ¿Aceptan que la página quede con `noindex` o prefieren quitarla? (K4) | Hoy: la página dice primero que la solicitud es gratis, el 911 y la ayuda gratuita; la oferta nuestra es solo "si quieres". Con la respuesta se ajusta el tono y se decide si se publica |
| 101 | Small Claims: ¿en qué justice court presentan sus clientes (Las Vegas, North Las Vegas, Henderson)? ¿Ayudan también a quien recibe un reclamo? (K5) | Hoy: el copy no dice cuál; menciona que los procedimientos difieren entre cortes |
| 102 | **(Bloquea quitar `noindex`)** Traducciones para la corte: ¿quién traduce, alguien de la oficina o un traductor externo? ¿Sus traducciones han sido aceptadas en cortes de Clark County? ¿Qué idiomas? (K6; amplía 67 y 89) | Hoy: "traducción completa con la certificación firmada por quien traduce", sin "certificada" ni "aceptada por la corte" |
| 103 | ¿Alguien del equipo ha servido de intérprete en audiencias? (K7) | Hoy: la página dice que no ofrecemos intérpretes |
| 104 | ¿Aceptan cambiar las descripciones del menú de Corte por las que dicen lo que sí hacemos? Propuestas: traducciones "Traducción completa al inglés con la certificación del traductor" (EN "Court translations"), custodia "Llenado de formularios de custodia", órdenes "Solicitud gratis. Te ayudamos con el llenado" (K8) | Se edita `Navbar.astro` (con autorización del usuario) |
| 105 | ¿Cuánto cobran por cada servicio de Corte (divorcio, custodia, orden de protección, Small Claims, traducción por página)? ¿Lo muestran en la página o solo en la oficina? (K9) | Hoy: sin precios |
| 106 | ¿Derivan clientes a algún abogado o a Legal Aid Center of Southern Nevada? ¿Reciben algo por ello? (K10) | Hoy: sin convenio ni comisión de referidos; las páginas solo dicen "habla con un abogado" |
| 107 | Cuando un cliente pregunta si un divorcio, una custodia o una orden de protección afecta su trámite migratorio, ¿qué responden hoy? ¿Tienen un abogado de inmigración de confianza? (K11) | Hoy: "puede afectarlo, habla con un abogado de inmigración" |

Las preguntas 16, 29, 67 y 89 ya existen; esta tanda las referencia (K1, K1, K6, K6).

## Resumen de dependencias de publicación

- **Bloquean publicar Corte:** K1 (preguntas 29 y 97, registro y revisión legal de un abogado).
- **Bloquean quitar `noindex`:** K4 (pregunta 100, órdenes de protección) y K6 (pregunta 102, traducciones).
- **Antes de publicar cada hija:** divorcios (K2, K11); custodia (K3); órdenes (K4, K11); Small Claims (K5); traducciones (K6, K7).
- **Textos del menú:** K8 (sección 6 del copy).
- **Para todas:** K9 (precios), K10 (derivación) y K12 (re-verificar datos con la página completa).

## Cómo se resuelven

Todo cambio se hace en ES y EN a la vez (`content = { es, en }` en cada archivo de `src/data/corte/`). "Pregunta N" = `DECISIONES-NEGOCIO.md` §7.

| Duda | Pregunta | Qué archivo y campo cambia (ES y EN) |
|------|----------|--------------------------------------|
| K1 registro NRS 240A | 29, 97 | `routes.ts` (`noindex` de las 12 rutas de Corte si no hay registro); revisar las 6 páginas con un abogado |
| K2 divorcios | 98 | `divorcios.ts`: `includes.caso`, FAQ "¿Puede venir mi pareja también?", `process.steps` 2 |
| K3 custodia y acuerdos | 99 | `custodia-ninos.ts`: `includes.incluye` 3.er ítem, FAQ de acuerdos de visitas; Navbar (descripción) |
| K4 órdenes de protección | 100 | `ordenes-proteccion.ts` completo; Navbar (descripción); `routes.ts` (quitar `noindex` solo tras verificar) |
| K5 Small Claims | 101 | `small-claims.ts`: hero, `includes.small`, FAQ de montos; tarjetas con $10,000 en las otras 5 páginas |
| K6 traducciones | 102 (y 67, 89) | `traducciones-corte.ts` completo; Navbar (nombre EN y descripción); `routes.ts` |
| K7 intérpretes | 103 | `traducciones-corte.ts`: hero párrafo 2, `includes.corte`, FAQ |
| K8 menú | 104 | `src/components/Navbar.astro` (con autorización del usuario) |
| K9 precios | 105 | las 5 hijas: `features.items`, `process.steps`, FAQ; pilar solo si hay "desde" |
| K10 derivación | 106 | `includes.caso` de divorcios y custodia; FAQ de órdenes; pasos |
| K11 estatus migratorio | 107 | FAQ de divorcios y órdenes; `includes.caso` de divorcios y custodia |
| K12 datos de las fuentes | ninguna (verificación del equipo) | las páginas afectadas |

**Al resolver (ES y EN juntos):**

- Cuando se resuelvan K1, K4 y K6: quitar `noindex` de las rutas de órdenes de protección y traducciones en `src/config/routes.ts`; revisar que `routes.test.ts` y los tests de Corte sigan en verde y correr `npm run build` y `check-links`.
- Cada cambio de copy va en `content.es` y `content.en` del mismo archivo de `src/data/corte/`. El texto compartido (bloque fijo de exclusiones) está en `shared.ts`.
- Los textos del menú (K8) no se tocan sin autorización del usuario: el Navbar es sección aprobada.
- Registrar cada respuesta en `DECISIONES-NEGOCIO.md` (§1.8, §3 y §8).

**Orden de resolución sugerido:** primero las que bloquean (29, 97, 100, 102), luego 98, 99, 107 (divorcio y custodia), 101, 103, 104, 105 y al final el resto.
