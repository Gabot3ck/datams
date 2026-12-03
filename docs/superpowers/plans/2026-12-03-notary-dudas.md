# Dudas de la tanda "Notary Public" (2026-12-03)

Ninguna bloquea: cada una trae el supuesto seguro con el que se escribe el copy. Estrategia en `docs/superpowers/copy/2026-12-03-notary-mapa.md`. Formato: **dónde** · duda · supuesto seguro · qué cambia según la respuesta. "Pregunta N" = DECISIONES-NEGOCIO.md §7.

## Cómo se resuelven

**Preguntas al cliente** (DECISIONES-NEGOCIO.md §7):
- C1 → preguntas 3 y 29 ya existentes (registro como Document Preparation Service) y 15 (aviso literal)
- C2 → pregunta 8 ya existente (T1 o solo firmas)
- C3 → preguntas 10, 16 y 9 ya existentes (testamentos y abogado de confianza)
- C4 → pregunta 21 ya existente (trailer: mobile home o remolque)
- C5 → pregunta 47 (contrato de renta y de acuerdo de pago)
- C6 → pregunta 48 (quit claim deed)
- C7 → pregunta 49 (apostillas: cómo, cuánto, actas mexicanas, traducciones)
- C8 → pregunta 50 (corrección de nombre en acta)
- C9 → pregunta 51 (permiso de salida; incluye la duda A6 sobre la presencia del menor)
- C10 → pregunta 52 (corralón)
- C11 → pregunta 53 (tarifa, comisiones de Notary Public, servicio a domicilio y firma remota)
- C12 → pregunta 54 (bloque fijo "Lo que no hacemos")
- C13 → pregunta 14 ya existente (prioridad de Notary Public)
- A1 → pregunta 55 (identificaciones que acepta la oficina)

**Las resuelve el equipo (datos oficiales, técnica):**
- Verificar en fuentes oficiales: E1 a E7 y E15 a E17 (E15 a E17 salieron de las revisiones de la tanda)
- Keywords: E8. Imágenes y encuadres en 320, 768 y 1280 px: E9
- Decisiones del usuario: E10 (menú aprobado), E11 (noindex), E12 (retoques a IRS), E13 (EN), E14 (estrategia local)
- Del copy: A2 a A5, A7, A9, A10, B1 a B7 y B9 (B2 se resuelve al pasar el texto a `.astro`; B4 al existir `/inmigracion/affidavit-of-support`)
- **Resueltas: A8 y B8** (parentesco del Notary Public). La regla de que un Notary Public no puede actuar si es parte del documento o pariente de quien firma está verificada en NRS 240.065; el texto simple de las páginas es correcto, sin sugerir asesoría. Ya no depende de E1

## Para el cliente

C1. **Las 16 páginas** · ¿Están registrados como Document Preparation Service con fianza (pregunta 3 y 29), y qué aviso literal usan (pregunta 15)? · Supuesto: el aviso "No somos abogados ni damos asesoría legal." va visible en cada página, y "te ayudamos a llenar el formato con tus datos" solo aparece en carta poder, power of attorney, permiso de salida, carta del corralón, affidavit y formularios del gobierno. · Si no están registrados: se quita "te ayudamos a llenar" y el copy pasa a "trae tu documento y firma ante notary public" en las 16 páginas; la regla 2 del bloque fijo cambia.

C2. **Mobile home** (pregunta 8) · ¿Preparan el formulario T1 y otros, o solo hacen las firmas ante notary public? ¿Tramitan el duplicado de título ante la Nevada Housing Division? · Supuesto: solo firmas, y "te ayudamos a reunir lo que piden". · Si preparan el formulario: se puede decir "te ayudamos a llenar el T1" (con C1). Si hacen el trámite completo: confirmar con abogado.

C3. **Testamentos** (preguntas 10 y 16) · ¿Redactan testamentos o solo hacen la firma de uno ya redactado? ¿Tienen un abogado de confianza al que derivar (pregunta 9)? ¿El folleto que ofrece "Testamentos" lo avala su abogado? · Supuesto: solo firma ante notary public de un testamento ya redactado; derivación genérica a "un abogado de Nevada". · Si dicen que redactan: no se cambia el copy sin abogado y sin registro (C1); el menú sigue necesitando ajuste (E10).

C4. **"Trámites de título de trailer"** (pregunta 21) · ¿Es mobile home o remolque? · Supuesto: mobile home (traila); la página tiene una línea que deriva los remolques al DMV. · Si es remolque: cambia la URL, el H1 y el title, y se mueve a DMV (choca con "Duplicado de título").

C5. **Contrato de renta y de acuerdo de pago** · ¿Los redactan ustedes o el cliente trae el contrato? ¿Entregan un formato propio? · Supuesto: el cliente trae su contrato (o ambas partes llegan con lo acordado) y firma ante notary public; la ayuda para llenar un formato es condicional a C1. · Si entregan su propio formato: puede decir "te ayudamos a llenar un formato con lo que acordaron", sin "con validez legal".

C6. **Quit claim deed** · ¿Quién prepara hoy la escritura? ¿Ustedes la llenan, la hace una compañía de títulos o un abogado, o el cliente llega con ella? ¿Ayudan con la declaración de valor y con el registro en el Clark County Recorder? · Supuesto: solo firma ante notary public de una escritura ya preparada, sin registro. · Si la llenan: es práctica legal; hablar con abogado antes de ofrecerlo.

C7. **Apostillas** · ¿Cómo tramitan la apostilla: llevan los documentos a la Secretaría de Estado de Nevada (hay oficina en Las Vegas), los mandan por correo o acompañan al cliente? ¿Cuánto cobran por el trámite y cuánto es la tarifa del estado? ¿Tramitan actas **mexicanas** de alguna forma (por ejemplo, por un contacto en México)? ¿Ofrecen traducciones? · Supuesto: "te ayudamos a tramitar la apostilla" sin decir cómo ni cuánto, solo documentos de Nevada, sin traducción. · Si hacen actas mexicanas o traducciones: el menú y las páginas 13 y 16 necesitan una línea propia.

C8. **Corrección de nombre en acta** · ¿Se refieren a actas emitidas en Nevada o también a actas mexicanas? ¿Qué hacen en la práctica: llenar el Affidavit for Correction, reunir los documentos, acompañar? · Supuesto: acta de Nevada; el acta mexicana se explica en una sección corta como "se corrige en México, no lo tramitamos". · Si atienden actas mexicanas: se cambia la página y se agrega proceso (y se sale del alcance de Notary Public).

C9. **Permiso de salida para menores** · ¿Entregan un formato propio? ¿Piden presencia de ambos padres o solo del que firma? ¿Qué formato les piden más (consulado de México, aerolíneas)? · Supuesto: formato estándar llenado con los datos de quien autoriza; quien firma viene con su ID. · Si el cliente conoce un requisito que se repite (por ejemplo, apostilla casi siempre), se puede mencionar como "muchas familias nos cuentan que…" y no como regla.

C10. **Corralón** · ¿A qué corralones suelen ir sus clientes y qué les piden? ¿Hacen la carta con otros datos (placas, VIN)? · Supuesto: carta genérica; "llama al corralón para saber qué pide". · Con datos locales: se agrega una lista de lo que piden los corralones de Las Vegas.

C11. **Tarifa y alcance del Notary Public** · ¿Cobran la tarifa máxima por firma que permite Nevada, tienen precios por trámite y cuántas personas de la oficina tienen comisión de Notary Public? ¿Viajan al domicilio (mobile)? ¿Hacen firma remota en línea? · Supuesto: ninguna tarifa en el copy; atención en la oficina por orden de llegada. · Con precios: se agrega "desde $X" por página solo si el cliente lo aprueba; "mobile" daría una sección nueva.

C12. **Bloque fijo "Lo que no hacemos"** · ¿Aprueban los 4 textos del bloque (sección 4 del mapa) para las 16 páginas? · Supuesto: sí. · Si objetan alguno, se ajusta en todas a la vez.

C13. **Notary Public en el slide del Home y prioridad** (pregunta 14) · ¿Es su segundo servicio más importante? · Supuesto: sí; mantener el slide 3. · Si no: cambia la prioridad de keywords y de Ads.

## Para el equipo

E1. **Aviso legal por página** · Confirmar el texto vigente de NRS 240.085 (qué debe decir un Notary Public que anuncia en español: aviso de que no es abogado y, según versiones antiguas, tarifas en el anuncio) y de NRS 240A.150. Hoy lo tomamos de DECISIONES §1.2 y §1.8. · Supuesto: el bloque fijo cubre el aviso y el footer cubre el resto. · Si exige tarifas o un aviso en inglés también: se suman al bloque o al footer.

E2. **Testamentos en Nevada** · Confirmar con el texto oficial de NRS 133 (requisitos de testigos y affidavit auto-probatorio ante notary public) antes de escribir "firma con testigos y ante notary public". · Supuesto: se escribe general ("según lo que pida el estado"). · Con el texto confirmado: se agrega una FAQ concreta.

E3. **Apostilla de Nevada** · Verificar en el sitio de producción de la Secretaría de Estado: que las actas de nacimiento necesiten copia certificada de la Office of Vital Records, quién puede pedirla, tarifa por apostilla, formulario, si se aceptan en persona en Las Vegas y qué pasa con documentos de otro estado o federales. La página que vimos era un subdominio de pruebas ("uat"). · Supuesto: "copia certificada emitida por la entidad que la expidió", sin tarifas ni plazos. · Con el dato: se agrega la tarifa del estado como "la tarifa del estado" sin cifra.

E4. **Permisos de salida de menores** · Revisar requisitos vigentes de México (INM, SRE) y qué dicen las aerolíneas principales de Las Vegas: cuándo piden autorización firmada ante notary public, apostilla y traducción, y si el formato SAM del INM sustituye la autorización. Las fuentes consulares encontradas son de 2014 a 2016 y de consulados en otros países. · Supuesto: se citan como "suelen pedir" y se manda a verificar con aerolínea y consulado. · Con fuente oficial actual: se puede enunciar con más precisión, siempre sin "obligatoria".

E5. **Actas mexicanas** · Confirmar que la apostilla de un acta mexicana la hace el Registro Civil o el gobierno del estado en México (no el consulado), y qué papel tiene el consulado con copias certificadas y correcciones. Una fuente dice que "los consulados no apostillan"; otras páginas son de consulados en otros países. · Supuesto: se escribe "se apostilla en México, no en Nevada". · Con fuente del consulado en Las Vegas o de la SRE de Nevada: se agrega enlace oficial.

E6. **Mobile home** · Confirmar el nombre actual de la oficina (Nevada Housing Division, Manufactured Housing Division, Dept. of Business & Industry) y el formulario T1 vigente. Sabemos por DECISIONES §3.3 que es la Housing Division y que el T1 tiene sección para trusts. · Supuesto: "Nevada Housing Division". · Con la confirmación: ajustar el nombre y la regla de "no nombrar al DMV".

E7. **Corrección de acta en Nevada** · Confirmar con el paquete oficial vigente de correcciones de la Office of Vital Records si el "Affidavit for Correction of a Record" debe firmarse ante notary public, cuántos documentos de apoyo piden, y quién puede pedir la corrección (la persona, un padre o tutor). La tarifa que encontramos es de la fuente, no del copy. · Supuesto: "firma del affidavit ante notary public" con duda abierta; sin tarifa en el copy. · Si el affidavit no necesita notary public: la página cambia de "firmamos" a "te ayudamos a reunir los documentos".

E8. **Keywords** · Todas son inferidas y sin volumen (mapa §2). Validar en Keyword Planner antes de crear grupos de Ads y revisar Search Console 30 a 60 días después de publicar: en particular "carta poder", "permiso de salida para menores", "quit claim deed" y "power of attorney en español". Riesgo: no se puede atacar la palabra más común para el cargo (NRS 240.085); medir cuánto tráfico se pierde. · Supuesto: el mapa del documento. · Con datos: se reordenan principales y secundarias.

E9. **Imágenes** · Hay 3 imágenes de megamenú para 15 hijas (5, 6 y 4 páginas hermanas con el mismo hero). Generar heroes propios sin caras para al menos carta poder, permiso de salida, corralón, mobile home y quit claim deed. El hero del pilar es de personas generadas con IA: ver restricciones del mapa §6. Revisar encuadres en 320, 768 y 1280 px. · Supuesto: se usan las 3 imágenes y el banner. · Con imágenes nuevas: se actualiza la tabla de reparto del mapa y los alt.

E10. **Menú aprobado que contradice las reglas** · Textos de `Navbar.astro` líneas 103-140 (ES y EN) a corregir antes de publicar: (a) Testamentos "Redacción y firma de testamentos ante notary public" por "Firma de tu testamento ya redactado ante notary public"; (b) Contrato de acuerdo de pago "Acuerdos de pago con validez legal" por "Acuerdos de pago entre personas, firmados ante notary public" (la frase actual promete validez); (c) Power of Attorney "Autoriza legalmente…" se puede dejar, pero conviene "Autoriza a otra persona a actuar en tu nombre"; (d) Apostillas de actas "Legalización internacional de actas de nacimiento": la apostilla no es legalización consular, cambiar a "Apostilla de actas de nacimiento de Nevada". Son textos ya aprobados: por la regla "reportar y preguntar" no se tocan sin el visto bueno del usuario. · Supuesto: el copy de las páginas va con el texto correcto aunque el menú tarde. · Si no se cambian: hay una contradicción menú vs. página que Google y el cliente verán.

E11. **Publicar páginas con dudas abiertas** · Decisión propuesta: publicar testamentos, quit claim deed, mobile home y corrección de acta **con el texto seguro** y `noindex` hasta que se resuelvan C3, C6, C4 y C8; el resto (13 páginas) puede salir con `index`. · Supuesto: lo anterior. · Si el usuario prefiere publicar todo indexado: igual el texto ya es seguro, pero se pierde la posibilidad de cambiar la URL de mobile home sin redirección.

E12. **Retoques a páginas ya hechas** · `/irs/acuerdos-pago` debería tener una línea "¿Buscas un acuerdo de pago entre personas?" con enlace a `/notary-public/contrato-pago` (anti-canibalización). Cuando existan `/inmigracion/affidavit-of-support` y `/dmv/duplicado-titulo`, agregar los enlaces pendientes de affidavit y de mobile home. · Supuesto: se hace en una tarea aparte. · Sin el retoque, riesgo de canibalización con "acuerdo de pago".

E13. **EN** · **Resuelta 2026-12-03:** las 16 páginas ya existen en inglés (ver "Versión en inglés de Notary Public" al final). Nota original: En inglés "notarized" y "notary public" son correctos y sí se pueden usar; el público EN son estadounidenses nativos (sin "in Spanish" como diferenciador). Slugs EN propuestos para más adelante: `/en/notary-public/…` con los mismos finales. · Supuesto: `enBuilt: false`. · Sin cambio.

E14. **Estrategia local obsoleta** · `reference-md/CONTENT-STRATEGY.md` conserva palabras de la familia prohibida en el perfil del avatar (§1: "notarios falsos", "licencia de notario", y una búsqueda de ejemplo) y en la lista de pendientes. Son citas de cómo busca el público y no copy; las dejé como están y las anoto aquí. Los bloques §3 y §4 de Notary sí se limpiaron. · Supuesto: no se editan las citas del avatar. · Si el usuario prefiere limpiarlas: cambiar por "Notary Public falsos" y "comisión de Notary Public".

E15. **Apostilla de actas de nacimiento y matrimonio** · La Secretaría de Estado de Nevada pide la copia certificada de nacimiento a la Office of Vital Records del estado. ¿Acepta copias del Southern Nevada Health District? Las actas de matrimonio las emite el Clerk del condado: ¿cómo se piden para apostillar? Páginas afectadas: `/notary-public/apostillas-actas` y `/notary-public/correccion-nombre`. · Supuesto: Se nombra la Office of Vital Records (decisión del equipo con base en la página de apostillas de la Secretaría de Estado de Nevada); las actas de matrimonio sin nombrar oficina. Confirmar SNHD y Clerk del condado. · Con la confirmación: se ajusta la oficina nombrada y se agrega cómo pedir el acta de matrimonio.

E16. **Nombre de la oficina de títulos de mobile home** · Confirmar el nombre vigente: "Nevada Housing Division" o "Manufactured Housing Division". Páginas afectadas: las de mobile home y las demás que lo mencionan. · Supuesto: se usa "Nevada Housing Division" (DECISIONES §3.3). · Con la confirmación: se ajusta el nombre en todas las páginas a la vez (relacionada con E6 y A3).

E17. **Mecanismo de corrección de nombre en Nevada** · Confirmar si existe un affidavit de corrección, quién lo firma y qué pruebas pide la Office of Vital Records (documentos de apoyo, quién puede solicitarlo). Página afectada: `/notary-public/correccion-nombre`. · Supuesto: "firma del affidavit ante notary public" con duda abierta, y ejemplos genéricos de documentos de apoyo. · Con la confirmación: se reemplazan los ejemplos por la lista oficial (relacionada con E7 y B5).

## Dudas del copy

Las dudas que surgieron al redactar están al final de cada archivo de copy, en la sección `## Dudas nuevas`:
- A1–A10: `docs/superpowers/copy/2026-12-03-notary-a.md` (pilar, Poderes y Apostillas).
- B1–B9: `docs/superpowers/copy/2026-12-03-notary-b.md` (Documentos Legales).

## Versión en inglés de Notary Public (2026-12-03)

Las 16 páginas existen en inglés en `/en/notary-public/…`. El texto ES y EN de cada página vive junto en `src/data/notary-public/<slug-es>.ts` (`content = { es, en }`). **Al responder cualquier duda, corregir `es` y `en` en el mismo cambio.**

| Duda | Archivos (`es` + `en`) |
|---|---|
| C1, C11, C12 | las 16 (C12: también `NO_CUBRE_NOTARY_EN` en `src/test/service-page.ts`) |
| C2, C4 | `titulos-casas-moviles` |
| C3 | `testamentos` |
| C5 | `contrato-renta`, `contrato-pago` |
| C6 | `quit-claim-deed` |
| C7 | `apostillas-actas`, `apostilla-carta-poder`, `apostilla-permiso-viaje-menores`, `apostillas-documentos`, `index` |
| C8 | `correccion-nombre`, `apostillas-actas` |
| C9 | `permiso-salida-menores`, `apostilla-permiso-viaje-menores` |
| C10 | `autorizacion-vehiculo-corralon` |
| C13 | `index` |
| E11 (`noindex`) | si se aplica, va en las dos versiones de las 4 páginas |

Decisiones de la traducción:
- En inglés "notary", "notarize" y "notarized" son el término correcto (E13): el test EN de Notary los permite (`allowNotary`). "Certify/certified" sigue prohibido salvo "certified copy" y "birth/marriage certificate" (nombres de documentos). Donde el ES dice que el Notary Public "certifica" la firma, el EN dice "notarizes"; la apostilla "confirms" el documento.
- Los 4 textos fijos de "What's not covered" / "What we don't do" están en `NO_CUBRE_NOTARY_EN`, en el mismo orden que el ES.
- Se conservan los matices del ES sobre llenar formatos ("we help you fill out a form with the details you decide", "we prepare it here" en carta poder y permiso de menores). Si C1/C5/C9 restringen eso, cambia en las dos versiones.

Dudas nuevas:
- N1. **"Carta poder" en inglés** · "Letter of attorney" no es un término habitual en EE. UU.; se usa "Carta Poder (Letter of Attorney)" en title y H1 y el slug `/en/notary-public/letter-of-attorney` (ya estaba en `routes.ts` y en el menú). · Alternativa: "Simple Power of Attorney (Carta Poder)".
- N2. **Menú EN (amplía E10)** · Las descripciones EN de `Navbar.astro` también contradicen las páginas, p. ej. Wills "Drafting and notarization of last will and testament". Sección aprobada: no se tocó.
