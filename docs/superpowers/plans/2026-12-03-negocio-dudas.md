# Dudas de Negocio (2026-12-03)

Dudas del copy de `docs/superpowers/copy/2026-12-03-negocio.md` (pilar `/negocio/` y las hijas de creación, renovación y permisos, ES y EN). Cada duda dice qué asume hoy el copy, qué preguntar al cliente y dónde se corrige. Se revisan todas al final, no entre tandas. Las preguntas 34 y 35 de `DECISIONES-NEGOCIO.md` §7 ya cubren si hacen la creación de LLC y las obligaciones estatales: aquí solo se referencian.

Archivos: `src/data/negocio/index.ts` (pilar), `creacion-licencia.ts`, `renovacion-licencia.ts`, `permisos-ciudad-condado.ts`. Cada corrección se hace en ES y EN a la vez (`content = { es, en }`).

## G1. Precios de cada trámite
- **Contexto:** ninguna de las 4 páginas muestra precios (regla del sitio: no inventar).
- **Hoy asumimos:** ninguna de las 4 páginas muestra precios ni dice cuánto cuesta; las cuotas del estado, la ciudad y el condado "se pagan aparte de nuestro servicio".
- **Para el cliente:** ¿Cuánto cobran por ayudar a preparar el registro de un negocio, la renovación de la licencia y la solicitud de un permiso de ciudad o condado? ¿Cobran distinto si es una LLC o un Sole Proprietor? ¿Quieren que aparezca el precio en la página o solo cuando la persona llega a la oficina?
- **Se corrige en:** las 3 hijas, ES y EN (`features.items`, `process.steps` y `faq.items`); el pilar solo si se decide mostrar un "desde".

## G2. ¿Hacen el registro de una LLC o Sole Proprietor? (pregunta 34)
- **Contexto:** la pregunta 34 ya pregunta si ayudan a crear o registrar una LLC. De la respuesta depende que `/negocio/creacion-licencia` salga a producción.
- **Hoy asumimos:** sí lo hacen, en la forma "preparamos y presentamos tu registro con tus datos y tus decisiones". La página lleva `noindex` y se escribió completa. El H1 y el title usan la frase de búsqueda "Crear LLC o Sole Proprietor" (nombra el trámite, no promete un resultado); el cuerpo aclara que no somos abogados y que el cliente decide.
- **Para el cliente:** ver la pregunta 34. Además: ¿están de acuerdo con que el título diga "Crear LLC o Sole Proprietor" aunque en el texto digamos que preparamos y presentamos el registro del cliente?
- **Se corrige en:** `creacion-licencia.ts` (title, H1, hero, includes); `routes.ts` (quitar `noindex: true` si confirman). Si dicen que no, la página se elimina y se retira del pilar (`index.ts`: grupos `servicios`, `orden`, `caso`), del Navbar (sección aprobada: avisar al usuario) y de las tarjetas de otras páginas.

## G3. Agente registrado (registered agent)
- **Contexto:** una LLC en Nevada debe nombrar un agente registrado. Algunas oficinas ofrecen ese servicio, con cuota anual.
- **Hoy asumimos:** no lo ofrecen. Las 4 páginas dicen "No actuamos como agente registrado" en el bloque fijo y la FAQ de creación dice que el cliente elige a quien lo será.
- **Para el cliente:** ¿La oficina ofrece servicio de agente registrado (recibir la correspondencia legal de la LLC en su dirección)? Si sí: ¿con qué cuota y con qué contrato? Ojo: puede requerir revisar con un abogado o el registro NRS 240A.
- **Se corrige en:** el 4.º texto de `NO_CUBRE_NEGOCIO(_EN)` (en las 4 páginas, el helper de tests y el pilar), la FAQ "¿Necesito un agente registrado?" y la fila "Qué traer" de `creacion-licencia.ts`.

## G4. DBA o nombre comercial (Fictitious Firm Name)
- **Contexto:** si un Sole Proprietor usa un nombre distinto al suyo, ese nombre se registra aparte en la oficina del County Clerk del condado (Clark County: formulario de Sole Proprietorship, vigente 5 años; el nombre del dueño debe coincidir con el de la licencia estatal). Fuente: https://www.clarkcountynv.gov/assets/documents/government/elected_officials/county_clerk/ffn-sole-proprietorship.pdf
- **Hoy asumimos:** el copy solo lo explica ("ese nombre se registra aparte ante el County Clerk"), sin prometer que lo preparamos.
- **Para el cliente:** ¿Preparan también el registro del nombre comercial (DBA) en el condado? ¿En Clark County solamente, o también en otras ciudades?
- **Se corrige en:** `creacion-licencia.ts`, grupos `incluye` y `estructuras` (ES y EN); si lo hacen, sumar una fila propia y una FAQ.

## G5. Annual List y Commerce Tax (pregunta 35)
- **Contexto:** la pregunta 35 pregunta si ayudan con licencia estatal, lista anual y Commerce Tax. La página de renovación menciona la Annual List de las LLC y corporaciones.
- **Hoy asumimos:** la renovación de una LLC o corporación "va junto con la lista anual" y la preparamos con el cliente. El Commerce Tax no se menciona en estas páginas (solo en la asesoría ya existente).
- **Para el cliente:** ver la pregunta 35. Además: ¿Preparan la lista anual de una LLC, o solo la renovación de la licencia?
- **Se corrige en:** `renovacion-licencia.ts` (`includes.incluye`, FAQ "¿La renovación incluye la lista anual…?", ES y EN). Si no la preparan, quitar esas dos filas y dejar solo la mención de que existe.

## G6. Texto del menú "Constituimos tu negocio legalmente"
- **Contexto:** el ítem "Creación de licencia LLC / Sole Proprietor" del Navbar dice "Constituimos tu negocio legalmente" ("We form your business legally"). El Navbar es una sección aprobada y no se toca.
- **Choque:** "constituimos" promete que nosotros creamos la entidad, y eso suena a servicio legal (NRS 240A). Contradice las páginas, que dicen "preparamos y presentamos tu registro con tus datos". Una persona que hace clic en el menú lee una promesa y encuentra otra.
- **Hoy asumimos:** el menú se queda como está hasta que el usuario decida. Propuesta de reemplazo, ES: "Te ayudamos a preparar tu registro de negocio"; EN: "We help you prepare your business registration".
- **Para el cliente:** ¿Aceptan cambiar la descripción del menú por una que diga lo que sí hacemos?
- **Se corrige en:** `src/components/Navbar.astro` (ES y EN), previa autorización del usuario.

## G7. Qué jurisdicciones atienden
- **Contexto:** la página de permisos nombra City of Las Vegas, Clark County, Henderson y North Las Vegas. Hay una quinta, Boulder City, que el copy no menciona.
- **Hoy asumimos:** atienden las cuatro, sin distinción, y no mencionan Boulder City.
- **Para el cliente:** ¿En qué ciudades o condados han tramitado licencias? ¿Hay alguna donde no ayudan? ¿Hacen Boulder City, Mesquite u otras?
- **Se corrige en:** `permisos-ciudad-condado.ts`: `includes.incluye`, grupo `jurisdicciones`, FAQ y paso 2 del proceso; el pilar (`features.items` "Conocemos Las Vegas"). ES y EN.

## G8. Requisitos de North Las Vegas sin verificar
- **Contexto:** pude confirmar los pasos de City of Las Vegas, Clark County y Henderson, pero no encontré en las búsquedas la lista de requisitos de North Las Vegas (solo su teléfono de licencias, 702-633-1520, y que su sitio es cityofnorthlasvegas.com).
- **Hoy asumimos:** el copy solo dice que tiene "su propia oficina de licencias de negocio" y que preparamos la solicitud con los datos del negocio, sin requisitos.
- **Para el cliente:** ¿Han tramitado licencias en North Las Vegas? ¿Qué piden normalmente que no esté en el copy? (Alternativa: revisar la web oficial antes de publicar.)
- **Se corrige en:** `permisos-ciudad-condado.ts`, ítem "North Las Vegas" del grupo `jurisdicciones` (ES y EN).

## G9. ¿Presentan en línea a nombre del cliente o con el cliente presente?
- **Contexto:** SilverFlume, el portal del estado, pide una cuenta en línea. Hacer el trámite a nombre del cliente con su usuario y contraseña tiene implicaciones de privacidad y de NRS 240A.
- **Hoy asumimos:** el trámite se prepara en la oficina con el cliente presente: el cliente revisa y "se presenta con tu visto bueno". No se menciona que el cliente nos entregue claves.
- **Para el cliente:** ¿El registro, la renovación y el permiso se presentan en la oficina con el cliente delante, o se presentan después sin él? ¿Les piden al cliente su usuario y contraseña del portal? ¿O abren la cuenta con el correo del negocio?
- **Se corrige en:** `process.steps` de las 3 hijas (último paso), ES y EN; FAQ de creación.

## G10. "Evita la multa" en el texto del menú de renovación
- **Contexto:** el menú (aprobado) dice "Ven 1 mes antes y evita la multa por renovar tarde". Nuestras reglas dicen que nunca se promete evitar multas que ya corren.
- **Hoy asumimos:** el texto del menú es condicional (si vienes a tiempo, no hay multa por renovar tarde), así que lo dejamos. En las páginas se dice "ven 1 mes antes" como consejo de la oficina y que si el estado ya cobró una multa, no la podemos quitar ni reducir. No hay promesa.
- **Para el cliente:** nada que preguntar. Solo confirmar que están de acuerdo con la aclaración de que no podemos quitar una multa ya cobrada.
- **Se corrige en:** `renovacion-licencia.ts` (fila de exclusiones, FAQ "¿Qué pasa si mi licencia ya venció?") si el cliente dice lo contrario.

## G11. "Se puede renovar desde 90 días antes" no está verificado
- **Contexto:** DECISIONES §3.13 dice que la licencia estatal se puede renovar desde 90 días antes. En la búsqueda solo encontré un "90 días" que pertenece a la Annual List: una lista enviada con más de 90 días de antelación cuenta como enmienda del año anterior. No hallé el mismo plazo para la licencia.
- **Hoy asumimos:** el copy NO afirma ningún plazo para renovar por adelantado. Solo dice "ven 1 mes antes", como recomendación.
- **Para el cliente:** ¿Cuántos días antes de la fecha de vencimiento les dejan renovar en el portal del estado? (Es un dato que ellos ven en la práctica. El mejor respaldo sigue siendo una consulta a la Secretaría de Estado.)
- **Se corrige en:** `renovacion-licencia.ts` y DECISIONES §3.13 (corregir la frase de los 90 días si resulta incorrecta).

## G12. Monto de la multa por renovar tarde
- **Contexto:** la FAQ oficial de la Secretaría de Estado dice que la multa por no pagar a tiempo es de 100 dólares además de la cuota anual (https://www.nvsos.gov/licensing/state-business-license/state-business-license-faq). Lo vi en un extracto de la búsqueda, no abriendo la página.
- **Hoy asumimos:** el texto dice "multa" sin monto, para no publicar una cifra que el estado puede cambiar y que además no pudimos abrir completa. Hay que decidir si se agrega.
- **Para el cliente:** ¿Quieren que la página diga el monto? Se necesitaría confirmar la cifra y la cuota anual del año en nvsos.gov antes de publicarla, y revisarla cada año (ver DECISIONES §2.10).
- **Se corrige en:** `renovacion-licencia.ts`, grupo `fechas`, FAQ "¿Por qué recomiendan venir 1 mes antes?" y hero (ES y EN). Si se publica, agregar una fila en DECISIONES §2.10.

## G13. Documentos de la LLC sin fuente oficial abierta
- **Contexto:** que una LLC necesita Articles of Organization, Initial List, State Business License y agente registrado salió de guías de terceros en las búsquedas (Wolters Kluwer, FindLaw), no de nvsos.gov. Tampoco se publicaron cifras.
- **Hoy asumimos:** la descripción general es correcta, pero conviene confirmarla con el sitio oficial antes de quitar el `noindex`.
- **Para el cliente:** si hacen el trámite, ¿qué documentos piden hoy en la práctica (por ejemplo, si el estado pide ahora la lista de gerentes y miembros con otro formulario)?
- **Se corrige en:** `creacion-licencia.ts`, grupo `estructuras` y `incluye` (ES y EN). Fuente a revisar: nvsos.gov, sección de LLC.

## G14. Quién paga las cuotas del estado, la ciudad y el condado
- **Contexto:** cada agencia cobra su propia cuota.
- **Hoy asumimos:** las cuotas "se pagan aparte de nuestro servicio" y las paga el cliente (con su forma de pago). No cobramos ni adelantamos nada.
- **Para el cliente:** ¿Las cuotas del estado y de la ciudad las paga el cliente directo en el portal, o ustedes las pagan y luego se las cobran? Si las adelantan, puede necesitar un aviso adicional.
- **Se corrige en:** `documentos` y `process.steps` de las 3 hijas, ES y EN.

## G15. Excepciones a la licencia estatal y "sin período de gracia"
- **Contexto:** la FAQ del estado dice que un Sole Proprietor necesita la licencia "salvo que la ley lo exente". Un comunicado de 2018 decía que no hay período de gracia, más viejo que la FAQ.
- **Hoy asumimos:** la FAQ de creación dice "salvo que la ley lo exente" y remite a confirmar con la Secretaría de Estado o un abogado. En renovación no se afirma "sin período de gracia", solo que si pagas después del vencimiento hay multa.
- **Para el cliente:** ¿Han visto casos de personas exentas (por ejemplo, ciertas actividades de ingresos bajos o cierto tipo de trabajo)? ¿Los atienden?
- **Se corrige en:** FAQ "¿Un Sole Proprietor necesita licencia?" de `creacion-licencia.ts` y `fechas` de `renovacion-licencia.ts` (ES y EN).

## G16. Licencias especiales de ciudad o condado
- **Contexto:** hay licencias que piden más requisitos (comida móvil, alcohol, contratistas, ventas ambulantes, negocios desde la casa).
- **Hoy asumimos:** la página de permisos solo dice que "algunas actividades piden además permisos de otras agencias" y que el cliente lo confirma con la oficina. No se promete ninguna en particular.
- **Para el cliente:** ¿Para qué tipos de negocio han tramitado licencias con más frecuencia? ¿Hay alguno que no quieran atender (alcohol, contratistas, comida móvil)?
- **Se corrige en:** `permisos-ciudad-condado.ts` (`includes`, FAQ), y quizá una subpágina futura por tipo de licencia.

## G17. Registro como Document Preparation Service (NRS 240A)
- **Contexto:** ya cubierto por las preguntas del registro NRS 240A en DECISIONES §1.8 y §7. Aquí se hace más evidente: las 4 páginas son "preparar y presentar documentos para agencias" y el estado fija el aviso y el registro.
- **Hoy asumimos:** el aviso del pie de página del sitio más el primer texto del bloque fijo. El cliente debe tener el registro y la fianza vigentes antes de publicar.
- **Para el cliente:** ver §1.8 y las preguntas ya abiertas sobre el registro ante la Secretaría de Estado.
- **Se corrige en:** ninguna página; es condición de publicación de toda la categoría.

## Resumen de dependencias de publicación

- **Bloquea publicar la creación de licencia:** pregunta 34 (G2), G3, G6 (el texto "Constituimos…" del menú choca con la página).
- **Antes de quitar el `noindex`:** G13.
- **Antes de publicar renovación:** G5 y G11 (el "90 días" de DECISIONES §3.13 no pudo verificarse).
- **Antes de publicar permisos:** G7, G8.
- **Para todas:** G17 y la pregunta 35.

## Cómo se resuelven

Todo cambio se hace en ES y EN a la vez (`content = { es, en }` en cada archivo de `src/data/negocio/`). "Pregunta N" = `DECISIONES-NEGOCIO.md` §7, donde cada duda "Para el cliente" ya quedó escrita.

**Preguntas al cliente (se acumulan, no se preguntan ahora):**

| Duda | Pregunta | Qué archivo y campo cambia (ES y EN) |
|------|----------|--------------------------------------|
| G1 precios | 74 | las 3 hijas: `features.items`, `process.steps`, `faq.items`; el pilar solo si se muestra un "desde" |
| G2 hacen la creación de LLC | 34 (ampliada) | `routes.ts` (quitar `noindex: true`); si dicen que no, eliminar `creacion-licencia.ts` y sus 2 `.astro`, quitarla de `index.ts` (grupos `servicios`, `orden`, `caso`), de las tarjetas de otras páginas, del Navbar (avisar al usuario) y restaurar "No creamos ni registramos tu LLC" en `taxes/declaracion-negocio.ts` y `itin-ein/solicitar-ein.ts` |
| G3 agente registrado | 75 | 4.º texto de `NO_CUBRE_NEGOCIO(_EN)` (4 páginas, helper de tests y pilar), FAQ y fila "Qué traer" de `creacion-licencia.ts` |
| G4 DBA | 76 | `creacion-licencia.ts`: grupos `incluye` y `estructuras`, y una FAQ nueva |
| G5 lista anual | 35 (ampliada) | `renovacion-licencia.ts`: `includes.incluye` y FAQ de la lista anual |
| G6 menú "Constituimos…" | 77 | `src/components/Navbar.astro` (sección aprobada: solo con autorización del usuario) |
| G7 jurisdicciones | 78 | `permisos-ciudad-condado.ts`: `includes.incluye`, grupo `jurisdicciones`, FAQ, paso 2; pilar `features.items` |
| G8 North Las Vegas | 79 | `permisos-ciudad-condado.ts`: ítem "North Las Vegas" del grupo `jurisdicciones` |
| G9 presentar con o sin el cliente | 80 | `process.steps` (último paso) de las 3 hijas; FAQ de creación |
| G10 aclaración de multa ya cobrada | 82 | `renovacion-licencia.ts`: fila de exclusiones y FAQ "¿Qué pasa si mi licencia ya venció?" |
| G11 plazo para renovar por adelantado | 81 | `renovacion-licencia.ts`; DECISIONES §3.13 (corregir "90 días" si es incorrecto) |
| G12 monto de la multa | 82 | `renovacion-licencia.ts`: `fechas`, FAQ "¿Por qué recomiendan venir 1 mes antes?" y hero; fila en DECISIONES §2.10 |
| G13 documentos de la LLC | 83 | `creacion-licencia.ts`: grupos `estructuras` e `incluye` (verificar en nvsos.gov antes de quitar el `noindex`) |
| G14 quién paga las cuotas | 84 | `documentos` y `process.steps` de las 3 hijas |
| G15 exentos de la licencia | 85 | FAQ "¿Un Sole Proprietor necesita licencia?" de `creacion-licencia.ts` y `fechas` de `renovacion-licencia.ts` |
| G16 licencias especiales | 86 | `permisos-ciudad-condado.ts`: `includes`, FAQ; quizá subpáginas futuras |

**Las resuelve el equipo o ya están cubiertas:** G17 (registro NRS 240A) → preguntas 3 y 29 y §1.8; no cambia ninguna página.

**Orden de resolución sugerido:** primero las que bloquean publicar (34, 75, 77), luego 81 y 82 (renovación), 78 y 79 (permisos), y al final el resto.
