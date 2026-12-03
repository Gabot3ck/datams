# Notary Public: mapa de estrategia de las 16 páginas (2026-12-03)

Insumo para quienes escriban el copy completo (mismo flujo que `2026-12-02-irs-itin.md`). Aquí no hay copy final: hay H1, title, meta, keywords, límites legales, enlaces e imágenes. Las dudas están en `docs/superpowers/plans/2026-12-03-notary-dudas.md` (se citan como "duda C1" para cliente y "duda E1" para equipo).

Precedencia: `DECISIONES-NEGOCIO.md` y `CLAUDE.md` mandan sobre este archivo. Metadata espejo en `reference-md/CONTENT-STRATEGY.md` §4 "Notary Public" (archivo local).

## 0. Reglas que valen para las 16 páginas

1. **Vocabulario** (DECISIONES §1.1, NRS 240.085): solo "Notary Public" / "notary public". Prohibida toda la familia de palabras en español que traduce ese cargo, y "licenciado". Para firmas, una fórmula: **"firma ante notary public"**; nunca "notarizar". Tampoco usar "poder notarial" ni "notariado" aunque la gente los busque.
2. **Cómo explicar qué es un Notary Public sin usar esas palabras.** El avatar confunde el cargo con el de su país. Fórmula aprobada para FAQ: "En tu país de origen, quien autentica documentos suele ser un abogado. Aquí no: un Notary Public de Nevada confirma tu identidad y certifica tu firma. No redacta documentos legales ni da asesoría." No nombrar la palabra prohibida ni para negarla.
3. **Qué hace y qué no el Notary Public de Nevada:** verifica identidad (ID vigente con foto), comprueba que firmas por voluntad propia, toma juramentos y certifica la firma. No decide qué debe decir el documento, no certifica que su contenido sea verdadero ni válido, no aconseja si conviene firmarlo (NRS 240.075 prohíbe influir para firmar o no; NRS 240A.150 prohíbe asesoría).
4. **Firmantes:** presentes en persona, con ID vigente con foto, entendiendo lo que firman. No firmamos por otro ni con documento ya firmado. No notary public firma si es firmante, está nombrado en el documento o es pariente del firmante (NRS 240.065): no hace falta decirlo en todas las páginas, solo en FAQ de carta poder, affidavit, contratos y QCD si el espacio da.
5. **Aviso NRS 240A.150** en todas las páginas: sale del footer, y además va visible dentro de la página como primera línea del bloque fijo "Lo que no hacemos" (§3). La fórmula oficial literal sigue en duda C1 (DECISIONES pregunta 15).
6. **Modo "te ayudamos a llenar":** solo para formatos estándar donde la persona decide el contenido (carta poder, power of attorney, permiso de salida, carta del corralón, affidavit, formularios oficiales del gobierno). En contratos, testamento y quit claim deed el copy dice **firma ante notary public de un documento que ya tienes**, no "preparamos" ni "redactamos". Todo "te ayudamos a llenar" depende de que el negocio esté registrado como Document Preparation Service (DECISIONES §1.8, pregunta 29): ya es bloqueo general para publicar.
7. **Sin promesas de aceptación:** nunca "válido en todo el mundo", "aceptado por cualquier consulado", "garantizamos". Siempre "la institución o el consulado decide qué pide".
8. **Sin precios, plazos ni fechas del gobierno** en el copy (como en la tanda IRS). Plazos como "por lo general", tarifas de gobierno como "la tarifa del estado". La tarifa del Notary Public (máximo fijado por NRS 240.100) no se publica sin duda C11 resuelta.
9. **Sin "—"** en el texto visible. Sin "gratis" ni "consulta sin costo" (DECISIONES pregunta 5).
10. **Una búsqueda = una página** (DECISIONES §5.1): cada página tiene su columna "No atacar". Si el copy necesita nombrar otro trámite, lo hace en una línea con enlace, no en secciones.
11. **Atención:** por orden de llegada, sin "agendar cita" (§6.2). CTA: llamar o "Cómo llegar".

## 1. Mapa por página

Convención: `heading + ' ' + headingAccent` es el H1 exacto; el accent va en vino. Largos contados con script. Las keywords son **inferidas, sin volumen validado** (§2).

### 1.1 `/notary-public/` (pilar)

- **heading:** "Notary Public en Español" · **headingAccent:** "en Las Vegas"
- **H1 exacto:** Notary Public en Español en Las Vegas
- **title (36):** Notary Public en Español | Las Vegas
- **meta (155):** Notary Public en español en Las Vegas: carta poder, permisos para menores, affidavits, contratos y apostillas. Ven por orden de llegada. No somos abogados.
- **Keyword principal:** notary public en español Las Vegas
- **Secundarias:** notary public cerca de mí; notary public en español cerca de mí; servicios de notary public Las Vegas; firmar documentos en español Las Vegas
- **Intención:** el visitante no sabe cuál de los 15 trámites necesita, o busca "dónde firmar un documento ante notary public en español". Mezcla de navegación y transaccional local.
- **No atacar:** ningún trámite concreto (carta poder, apostilla, testamento): eso lo tienen las hijas. Tampoco "abogado", "notario" ni búsquedas de asesoría ("qué documento necesito").
- **Estructura (como `/irs/` e `/itin-ein/`):**
  - Grupo `servicios` en **3 bloques** que alimentan el `itemList`: "Poderes y Autorizaciones" (5), "Documentos Legales" (6), "Apostillas" (4), con los `href` y descripciones aprobadas del menú (Navbar.astro 103-140; las de Testamentos y Contrato de acuerdo de pago se ajustan, ver duda E10).
  - Grupo `caso` "¿Cuál es tu caso?" (6 a 8 filas: "Voy a viajar con mi hijo sin su papá o mamá", "Alguien va a hacer un trámite por mí en México", "Necesito que un documento valga en otro país", "Me pidieron un affidavit", "Vamos a firmar un contrato de renta", "Se llevaron mi carro al corralón", etc.).
  - Grupo `documentos` "Qué traer": ID vigente con foto de cada firmante, el documento a firmar **sin firmar**, todos los firmantes presentes, datos del otro firmante o del trámite.
  - Grupo `quien`.
  - Grupo `no-hacemos` "Lo que no hacemos" con la intro "Preferimos que lo sepas desde el inicio." y el bloque fijo (§3).
  - FAQ de 5 a 6 preguntas: qué hace un Notary Public aquí (fórmula del punto 2), si firmo hoy o necesito cita, qué ID aceptan, si pueden redactar mi documento, qué es una apostilla y quién la emite, si puedo firmar si no hablo inglés.
  - 3 pasos: Llega con tu ID y tu documento · Revisamos que esté completo y sin firmar · Firmas ante notary public.

### 1.2 `/notary-public/power-of-attorney`

- **heading:** "Power of Attorney en Español" · **accent:** "en Las Vegas"
- **H1 exacto:** Power of Attorney en Español en Las Vegas
- **title (40):** Power of Attorney en Español | Las Vegas
- **meta (149):** Firma tu power of attorney ante notary public en Las Vegas, con atención en español. Te explicamos cómo es el trámite y qué traer. No somos abogados.
- **Principal:** power of attorney en Las Vegas
- **Secundarias:** power of attorney en español; hacer un power of attorney Nevada; poder para que alguien firme por mí en Estados Unidos; power of attorney para banco
- **Intención:** quien necesita que otra persona actúe por él **en EE.UU.** (banco, propiedad, trámites). Transaccional informativa.
- **No atacar:** carta poder y trámites en México (`/carta-poder`); apostillarlo (`/apostilla-carta-poder`); permiso de menores; testamento; "qué tipo de poder me conviene" (es asesoría).
- **Línea de desambiguación:** una frase que explica que para trámites puntuales o en otro país existe la carta poder, con enlace.

### 1.3 `/notary-public/carta-poder`

- **heading:** "Carta Poder en Español" · **accent:** "en Las Vegas"
- **H1 exacto:** Carta Poder en Español en Las Vegas
- **title (34):** Carta Poder en Español | Las Vegas
- **meta (149):** Carta poder para trámites en Las Vegas, en México y otros países: firma ante notary public en español y, si hace falta, apostilla. No somos abogados.
- **Principal:** carta poder Las Vegas
- **Secundarias:** carta poder para México; carta poder para cobrar o recoger documentos; carta poder en español; hacer una carta poder cerca de mí
- **Intención:** trámite puntual, muchas veces para usarse en México o en otro país (vender, cobrar, recoger un documento, representar en una oficina). Transaccional.
- **No atacar:** power of attorney formal para EE.UU. (`/power-of-attorney`); apostilla (`/apostilla-carta-poder`); permiso de salida de menores; autorización del corralón (tienen página).
- **Subtítulo:** "dentro y fuera de EE.UU." va aquí, no en el H1.

### 1.4 `/notary-public/permiso-salida-menores`

- **heading:** "Permiso de Salida para Menores" · **accent:** "en Las Vegas"
- **H1 exacto:** Permiso de Salida para Menores en Las Vegas
- **title (42):** Permiso de Salida para Menores | Las Vegas
- **meta (142):** Permiso para que tu hijo viaje sin ti: firma ante notary public en Las Vegas, en español. Te decimos qué suelen pedir aerolíneas y consulados.
- **Principal:** permiso de salida para menores Las Vegas
- **Secundarias:** permiso para sacar a un menor del país; carta permiso para viajar con mi hijo; permiso de viaje para menores a México; autorización para que mi hijo viaje con otra persona
- **Intención:** padre o madre que prepara un viaje del menor con un solo padre, con un familiar o solo. Muy sensible a "qué piden en el aeropuerto".
- **No atacar:** la apostilla del permiso (`/apostilla-permiso-viaje-menores`); pasaporte del menor y visas (consulado); custodia o divorcio (corte, abogado).

### 1.5 `/notary-public/autorizacion-vehiculo-corralon`

- **heading:** "Autorización para Retirar tu Vehículo del Corralón" · **accent:** "en Las Vegas"
- **H1 exacto:** Autorización para Retirar tu Vehículo del Corralón en Las Vegas
- **title (41):** Retirar Vehículo del Corralón | Las Vegas
- **meta (140):** Carta de autorización para que otra persona retire tu carro del corralón, con tu firma ante notary public en Las Vegas. Atención en español.
- **Principal:** carta para sacar carro del corralón
- **Secundarias:** autorización retiro de vehículo corralón Las Vegas; carta para que otra persona saque mi carro; sacar mi carro del tow yard
- **Intención:** urgente, alguien que no puede ir personalmente por el vehículo (detenido, fuera de la ciudad, trabajo). Transaccional urgente.
- **No atacar:** pagos de multas o tickets (grupo "Otros", Rompetiket, no existe aún); duplicado de título o título de vehículo (`/dmv/duplicado-titulo`); registro y placas (DMV).

### 1.6 `/notary-public/titulos-casas-moviles` ("Trámites de título de trailer")

Supuesto de trabajo (DECISIONES §3.12, duda C4 / pregunta 21): **mobile home o traila**, no remolque de carga. El título lo maneja la Nevada Housing Division (formulario T1), no el DMV.

- **heading:** "Trámites de Título de Traila (Mobile Home)" · **accent:** "en Las Vegas"
- **H1 exacto:** Trámites de Título de Traila (Mobile Home) en Las Vegas
- **title (42):** Título de Traila o Mobile Home | Las Vegas
- **meta (152):** Trámites de título de traila o mobile home en Las Vegas: firmas ante notary public para el traspaso o duplicado. Atención en español. No somos abogados.
- **Principal:** título de mobile home Las Vegas
- **Secundarias:** traspaso de título de traila; duplicado de título de mobile home; título de casa móvil Nevada; trámite de título de traila
- **Intención:** comprador o vendedor de una traila, o dueño que perdió el título. Transaccional.
- **No atacar:** duplicado de título de **vehículo o remolque** (DMV, `/dmv/duplicado-titulo`); trust de mobile home (fuera del menú, ver §3.5); compra de casa o terreno (Real Estate); quit claim deed de una casa (`/quit-claim-deed`).
- **Línea de desambiguación obligatoria** (por la duda del menú): "¿Tu trailer es un remolque de carga, de viaje o de botes? Ese título se maneja en el DMV." Sin enlace hasta que exista `/dmv/duplicado-titulo`.
- **Regla:** nunca nombrar al DMV como quien maneja este título, y cuando se mencione DMV como derivación, escribir "Servicios DMV" o "el DMV" solo dentro de esa frase de derivación (§1.8: la excepción de uso de "DMV" depende del registro).
- **URL:** conserva `/titulos-casas-moviles` aunque el H1 diga "traila" (DECISIONES §3.4). Si la duda C4 resulta en remolque, cambia la URL antes de publicar.

### 1.7 `/notary-public/affidavit`

- **heading:** "Affidavit o Declaración Jurada" · **accent:** "en Las Vegas"
- **H1 exacto:** Affidavit o Declaración Jurada en Las Vegas
- **title (32):** Affidavit en Español | Las Vegas
- **meta (149):** Firma tu affidavit o declaración jurada ante notary public en Las Vegas, en español. Te decimos qué traer. No somos abogados ni damos asesoría legal.
- **Principal:** affidavit en español Las Vegas
- **Secundarias:** declaración jurada Las Vegas; affidavit notary public; hacer un affidavit cerca de mí; affidavit para un trámite
- **Intención:** alguien a quien una escuela, banco, DMV, corte, consulado o empleador le pidió "un affidavit". Transaccional, con duda de "qué escribo".
- **No atacar:** **Affidavit of Support (I-864)**, que va en Inmigración (§4.2); corrección de acta (`/correccion-nombre`); contratos; carta poder.
- **Línea obligatoria (§4.2):** "¿Buscas el Affidavit of Support (I-864)?" con enlace a `/inmigracion/affidavit-of-support`. **Esa página aún no existe:** poner el texto sin enlace hasta que exista (el verificador de enlaces fallaría), y anotar en el copy un `TODO` con el `href` listo.

### 1.8 `/notary-public/contrato-renta`

- **heading:** "Contrato de Renta con Firma ante Notary Public" · **accent:** "en Las Vegas"
- **H1 exacto:** Contrato de Renta con Firma ante Notary Public en Las Vegas
- **title (40):** Contrato de Renta en Español | Las Vegas
- **meta (146):** Firma tu contrato de renta ante notary public en Las Vegas, en español, para propietarios e inquilinos. No somos abogados ni damos asesoría legal.
- **Principal:** contrato de renta Las Vegas
- **Secundarias:** contrato de arrendamiento en español; contrato de renta firmado ante notary public; contrato de renta para inquilino; contrato de renta de cuarto
- **Intención:** propietario o inquilino que quiere dejar por escrito la renta. Transaccional.
- **No atacar:** desalojo, depósito, disputas con el casero (corte o abogado); compra de casa (Real Estate); acuerdos de pago (`/contrato-pago`).

### 1.9 `/notary-public/contrato-pago`

- **heading:** "Contrato de Acuerdo de Pago" · **accent:** "en Las Vegas"
- **H1 exacto:** Contrato de Acuerdo de Pago en Las Vegas
- **title (39):** Contrato de Acuerdo de Pago | Las Vegas
- **meta (151):** Firma ante notary public tu contrato de acuerdo de pago o préstamo entre personas, en español, en Las Vegas. No somos abogados ni damos asesoría legal.
- **Principal:** contrato de acuerdo de pago
- **Secundarias:** contrato de préstamo entre personas; pagaré firmado ante notary public; acuerdo de pago por escrito entre dos personas; contrato de pago a plazos entre particulares
- **Intención:** dos particulares que acuerdan pagar una deuda o un préstamo y quieren dejarlo firmado.
- **No atacar:** **acuerdos de pago con el IRS** (`/irs/acuerdos-pago`), riesgo real de canibalización: la palabra "acuerdo de pago" sola en Google suele ser del IRS. Esta página dice "entre personas" en H2 y primera línea. Enlazar a `/irs/acuerdos-pago` en una línea de desambiguación. Tampoco cobranza de deudas, negociación con acreedores ni reparación de crédito.

### 1.10 `/notary-public/testamentos`

Texto seguro mientras la pregunta 10 siga abierta: **firma ante notary public de un testamento ya redactado**. El menú dice "Redacción y firma" (duda E10).

- **heading:** "Firma de Testamento ante Notary Public" · **accent:** "en Las Vegas"
- **H1 exacto:** Firma de Testamento ante Notary Public en Las Vegas
- **title (39):** Testamento en Las Vegas | Notary Public
- **meta (141):** Firma tu testamento ya redactado ante notary public en Las Vegas, con atención en español. No redactamos testamentos ni damos asesoría legal.
- **Principal:** testamento Las Vegas
- **Secundarias:** hacer un testamento en Nevada; testamento en español; firmar un testamento ante notary public; cuánto cuesta un testamento Las Vegas (se atiende sin prometer precio)
- **Intención:** quien quiere "hacer su testamento" y no sabe que redactarlo es otra cosa. La página debe corregir la expectativa sin espantar.
- **No atacar:** living trust y planificación patrimonial (abogado); sucesiones y probate (abogado); quit claim deed (`/quit-claim-deed`); poderes (`/power-of-attorney`).
- **Estructura honesta:** primera sección "Qué hacemos y qué no": firma ante notary public + dónde conseguir el testamento redactado (genérico: "un abogado de Nevada"). Sin nombrar persona hasta duda C3.

### 1.11 `/notary-public/quit-claim-deed`

- **heading:** "Quit Claim Deed en Español" · **accent:** "en Las Vegas"
- **H1 exacto:** Quit Claim Deed en Español en Las Vegas
- **title (38):** Quit Claim Deed en Español | Las Vegas
- **meta (153):** Firma tu quit claim deed ante notary public en Las Vegas, con atención en español. No somos abogados: no redactamos la escritura ni damos asesoría legal.
- **Principal:** quit claim deed Las Vegas
- **Secundarias:** quitclaim deed en español; pasar una casa a nombre de un familiar; traspaso de propiedad entre familiares Nevada; escritura de traspaso Las Vegas
- **Intención:** familiares que quieren cambiar el nombre en una propiedad (agregar o quitar a alguien, pasar a un hijo).
- **No atacar:** compra de casa o terreno (Real Estate); título de mobile home (`/titulos-casas-moviles`); testamento (`/testamentos`); sucesión.
- **Contenido único:** qué pasa después de firmar (se registra en el Clark County Recorder, no lo hacemos nosotros a menos que duda C6 diga lo contrario) y que cambiar un título puede tener consecuencias que solo un abogado puede explicar (hipoteca, impuestos, herencia). Es aviso, no asesoría.

### 1.12 `/notary-public/correccion-nombre`

Supuesto de trabajo (duda C8): **acta de nacimiento emitida en Nevada**. Un acta mexicana se corrige en el Registro Civil de México.

- **heading:** "Corrección de Nombre en Acta de Nacimiento" · **accent:** "en Las Vegas"
- **H1 exacto:** Corrección de Nombre en Acta de Nacimiento en Las Vegas
- **title (40):** Corrección de Nombre en Acta | Las Vegas
- **meta (147):** Te ayudamos a reunir lo necesario para corregir un error en un acta de nacimiento de Nevada, en español. Las actas de México se corrigen en México.
- **Principal:** corrección de nombre en acta de nacimiento
- **Secundarias:** corregir acta de nacimiento Nevada; error en mi acta de nacimiento; corregir apellido en acta de nacimiento; affidavit para corregir acta de nacimiento
- **Intención:** error de ortografía o dato mal escrito en el acta (típico: nombre o apellido distinto al de otros documentos), a veces urgente por pasaporte, escuela o migración.
- **No atacar:** apostillar el acta (`/apostillas-actas`); **cambio de nombre legal** (se hace con orden de una corte, abogado; no es "corrección"); acta mexicana (se menciona en una sección corta, no es objetivo); copias certificadas.
- **Contenido único:** diferencia corrección (error) vs cambio de nombre (decisión); en Nevada el trámite lo decide la Office of Vital Records (Carson City) y usa un "Affidavit for Correction of a Record"; hace falta prueba documentada. Datos exactos y tarifa: duda E7.

### 1.13 `/notary-public/apostillas-actas`

- **heading:** "Apostilla de Acta de Nacimiento" · **accent:** "en Las Vegas"
- **H1 exacto:** Apostilla de Acta de Nacimiento en Las Vegas
- **title (43):** Apostilla de Acta de Nacimiento | Las Vegas
- **meta (144):** Te ayudamos a tramitar la apostilla de un acta de nacimiento de Nevada para países del Convenio de La Haya, en español. Las actas de México, no.
- **Principal:** apostillar acta de nacimiento Las Vegas
- **Secundarias:** apostilla acta de nacimiento Nevada; apostillar acta de nacimiento para México; apostilla para registrar a mi hijo en México (doble nacionalidad); apostille birth certificate Nevada
- **Intención:** padres de un niño nacido en Nevada que lo van a registrar en México u otro país, o adultos que necesitan el acta en otro país.
- **No atacar:** hacer o corregir el acta (`/correccion-nombre`); apostilla de matrimonio y otros (`/apostillas-documentos`); apostilla de carta poder o permisos (sus páginas); apostilla de acta **mexicana** (no se hace aquí).
- **Contenido único:** "¿Tu acta es de México? No se apostilla en Nevada: se apostilla en México." (ver §3, página 13). Acta de otro estado de EE.UU. se apostilla en ese estado.

### 1.14 `/notary-public/apostilla-carta-poder`

- **heading:** "Apostilla de Carta Poder" · **accent:** "en Las Vegas"
- **H1 exacto:** Apostilla de Carta Poder en Las Vegas
- **title (36):** Apostilla de Carta Poder | Las Vegas
- **meta (132):** ¿Tu carta poder debe valer en México u otro país del Convenio de La Haya? Te ayudamos a tramitar la apostilla en Nevada, en español.
- **Principal:** apostillar carta poder Las Vegas
- **Secundarias:** apostilla de power of attorney; carta poder apostillada para México; apostilla carta poder Nevada
- **Intención:** ya tiene (o va a tener) la carta poder firmada y le piden apostillarla para usarla fuera de EE.UU.
- **No atacar:** hacer la carta poder (`/carta-poder`); apostilla de otros documentos; apostilla de permiso de menores.
- **Nota:** el sentido del trámite: la apostilla certifica la firma del Notary Public, no el contenido (ver §3, página 14).

### 1.15 `/notary-public/apostilla-permiso-viaje-menores`

- **heading:** "Apostilla de Permiso de Viaje para Menores" · **accent:** "en Las Vegas"
- **H1 exacto:** Apostilla de Permiso de Viaje para Menores en Las Vegas
- **title (52):** Apostilla de Permiso de Viaje de Menores | Las Vegas
- **meta (147):** Te ayudamos a tramitar la apostilla del permiso de viaje de tu hijo, para países del Convenio de La Haya, en español. Verifica si tu viaje la pide.
- **Principal:** apostillar permiso de viaje de menores
- **Secundarias:** apostilla permiso de salida menores México; permiso de viaje apostillado; apostilla autorización de viaje de un menor
- **Intención:** familia a la que un consulado, una aerolínea o una autoridad le pidió el permiso apostillado.
- **No atacar:** hacer el permiso (`/permiso-salida-menores`); pasaporte del menor; apostilla de carta poder.
- **Regla:** no decir que la apostilla es siempre obligatoria (DECISIONES §3.8).

### 1.16 `/notary-public/apostillas-documentos`

- **heading:** "Apostilla de Documentos Oficiales" · **accent:** "en Las Vegas"
- **H1 exacto:** Apostilla de Documentos Oficiales en Las Vegas
- **title (43):** Apostillar Documentos de Nevada | Las Vegas
- **meta (144):** Te ayudamos a tramitar la apostilla de actas de matrimonio, sentencias y otros documentos oficiales de Nevada. Atención en español en Las Vegas.
- **Principal:** apostillar documentos Las Vegas
- **Secundarias:** apostilla acta de matrimonio Nevada; apostilla de documentos de Nevada; apostillar sentencia de divorcio; apostilla de documentos para otro país
- **Intención:** catch-all para documentos de Nevada que no tienen página propia.
- **No atacar:** poderes, permisos de viaje y actas de nacimiento (DECISIONES §3.8: tienen página, y esta no los nombra); documentos **federales** (los apostilla el Departamento de Estado, no se atacan); antecedentes penales del FBI (federal).
- **Nota:** el menú dice "Apostilla de otros documentos" y es texto aprobado; el H1 queda "Documentos Oficiales" por SEO (más buscable que "otros"). Si el cliente lo quiere literal, cambia solo el H1.

## 2. Keywords: cómo busca el avatar (inferidas, sin volumen validado)

**Estado:** no hay datos de Keyword Planner para Notary Public (DECISIONES §3.6): los exports no traen traila, mobile home, trust ni testamento. Todo lo de abajo está **inferido de cómo habla el avatar** (CONTENT-STRATEGY §1: coloquial, Spanglish, por voz) y de cómo se nombran los trámites en fuentes oficiales y páginas que compiten. **No hay volúmenes.** Validar en Keyword Planner antes de comprar Ads por trámite (como pide §5.2 para los grupos "tentativos"), y revisar Search Console tras publicar.

**Patrones de búsqueda del avatar:**

| Patrón | Ejemplos | Qué hacer |
|---|---|---|
| Spanglish por nombre del documento | "power of attorney en español", "affidavit Las Vegas", "quit claim deed" | Se usa tal cual en H1, title y copy: es su forma de buscar |
| Nombre local del trámite | "carta poder", "permiso de salida", "corralón", "traila", "acta" | Mantener estas palabras exactas (no "formato de autorización" ni "remolque") |
| "Para qué", no "qué" | "permiso para sacar a un menor del país", "carta para sacar mi carro del corralón", "papel para que mi hijo viaje con mi hermana" | Responder en H2 y FAQ con esa frase casi literal |
| Voz y cercanía | "notary public cerca de mí", "dónde hago una carta poder", "notary public en español cerca de mí" | Pilar y hijas con "Las Vegas", dirección y "Cómo llegar" |
| Palabras que no podemos usar | búsquedas con la palabra prohibida (NRS 240.085) y "poder notarial" | No se atacan. Se capta la intención con "Notary Public", "carta poder", "power of attorney" y la FAQ de la regla 2 |
| Apostilla en dos formas | "apostillar acta de nacimiento", "apostilla de documentos", "apostille" | La palabra "apostillar" va en title y H2; "apostilla" en H1 |

**Qué se observó al revisar fuentes (WebSearch, 2026-12-03):**
- La Secretaría de Estado de Nevada nombra el trámite "Apostille/Certification" y "Apostille/Certification Order Form"; las páginas de terceros usan "apostille" y "apostilla" mezclados. El avatar dirá "apostillar".
- Consulados de México hablan de "salida de menores", "permiso de salida", "formato SAM" y "OP7" (este último es pasaporte de menores, no el permiso de salida). Útil como vocabulario de FAQ, no para el H1.
- Los competidores en español suelen titular "Carta poder", "Permiso de viaje para menores", "Apostilla de acta de nacimiento": confirma las keywords principales de la tabla.
- Para "corrección de acta", el trámite de Nevada se llama "Affidavit for Correction of a Record" (Office of Vital Records). El avatar dice "corregir acta" o "error en mi acta".

## 3. Reglas legales por página

Estas reglas se suman a la sección 0. "Sí" y "No" son redacción segura para el copy.

### Pilar `/notary-public/`
- Sí: "Un Notary Public de Nevada confirma tu identidad y certifica tu firma." "Te ayudamos a llenar el formato con tus datos" donde aplica.
- No: "hacemos todos tus documentos legales", "documentos con validez legal garantizada", "te asesoramos sobre qué documento necesitas", "somos tu notario". Ninguna cifra de precio.

### Power of Attorney
- Sí: explica en general qué es (una persona autoriza a otra a actuar por ella), que hay distintos tipos y que **ella decide** qué poderes da; "te ayudamos a llenar el formato con los datos que tú decides"; recuerda que quien firma debe entender lo que firma.
- No: recomendar qué tipo de poder, qué poderes dar, a quién nombrar, o si conviene; "poder notarial"; prometer que un banco o institución lo aceptará.

### Carta Poder
- Sí: "para trámites dentro y fuera de EE.UU." como hecho descriptivo; "tú decides qué autorizas y a quién"; "si la vas a usar en otro país, pregunta allá qué piden; si piden apostilla, te ayudamos a tramitarla" con enlace.
- No: "válida en cualquier parte del mundo", "poder notarial", "lista para México". Instituciones y consulados mexicanos pueden pedir su propio formato o más requisitos.

### Permiso de salida para menores
- Sí: qué suelen pedir México (SRE/INM), aerolíneas y consulados, **como "suelen" y "pregunta antes de viajar"**. Hechos encontrados en fuentes consulares: un menor que viaja con **uno de sus padres** en general no necesita permiso especial; con terceros se suele pedir una autorización de quienes ejercen la patria potestad, firmada ante un notary público y a veces apostillada y traducida, o un formato de salida de menores sellado por el INM (SAM) que puede sustituirla. Estos requisitos cambian y varían por país y aerolínea: el copy no los enuncia como regla, los menciona como ejemplos y manda a verificar con aerolínea y consulado.
- No: "la apostilla es obligatoria", "este permiso lo aceptan todas las aerolíneas", "con esto puedes sacar al niño del país", cualquier cosa sobre custodia o quién tiene derecho a autorizar (es asesoría legal). No pedir ni mostrar fotos de menores.
- Nota de proceso: ambos padres o quien ejerce la patria potestad son los que autorizan; el copy dice "quien autoriza viene con su ID" y no define quién puede hacerlo.

### Autorización de retiro de vehículo del corralón
- Sí: "una carta firmada por el dueño que autoriza a otra persona a retirar el vehículo"; "trae tu ID, los datos del vehículo y los de la persona autorizada"; "cada corralón decide qué pide: llámalos antes".
- No: prometer que el corralón o la policía la acepten; pagar o negociar cargos; hablar de multas, seguro o de cómo recuperar el carro si no es del dueño; asesorar sobre el arresto o el motivo del remolque.

### Trámites de título de trailer (mobile home)
- Sí (con el supuesto mobile home): "el título de una mobile home en Nevada lo maneja la Nevada Housing Division, no el DMV"; "las firmas del formulario de traspaso las hace cada persona ante notary public"; "si perdiste el título, el duplicado también es un trámite de esa oficina"; "te ayudamos a reunir lo que piden" (duda C2).
- No: nombrar al DMV como quien emite este título; prometer plazos o tarifas; "redactamos tu trust"; prometer que el traspaso sea aprobado; decir "diligenciamiento". Si la persona habla de un remolque de carga o viaje, derivarla a DMV en una sola línea.
- Living trust: fuera de esta página (§3.5).

### Affidavit
- Sí: "una declaración escrita en la que juras que lo que dices es cierto; la firmas frente a un Notary Public que te toma el juramento"; "tú dices qué escribir: nosotros no decidimos el contenido"; "si ya tienes el texto que te pidió la institución, tráelo".
- No: "te redactamos el affidavit con la redacción legal correcta" (la estrategia vieja decía esto); "garantizamos que lo acepte (USCIS, corte, escuela)"; decir qué debe declarar ni cómo conviene presentar un hecho; mezclar con el I-864.

### Contrato de renta
- Sí: "firma ante notary public de tu contrato de renta ya redactado" y "si no tienes uno, te ayudamos a llenar un formato con lo que ya acordaron propietario e inquilino" (esta mitad depende de duda C5 y del registro de preparación de documentos).
- No: "contrato legal y completo", "te protege ante una corte", "con validez legal" (promesa que hoy está en la descripción del menú de pago); explicar derechos de inquilino o propietario; cláusulas "recomendadas"; hablar de desalojo.
- Quién lo redacta: **las partes** (o su abogado o inmobiliaria). El Notary Public no.

### Contrato de acuerdo de pago
- Sí: "para dos personas que acuerdan cómo y cuándo se va a pagar una cantidad"; "firma ante notary public de un contrato que ya tienen"; "si no tienen uno, te ayudamos a llenar un formato con los montos y fechas que ustedes acordaron" (duda C5).
- No: "con validez legal" (hoy en la descripción del menú, ver duda E10), "para cobrar una deuda", intereses o cuánto cobrar, consecuencias de no pagar, embargos. No mezclar con IRS.

### Testamentos
- Mientras la pregunta 10 siga abierta: "firma ante notary public de un testamento que ya está redactado".
- Sí: "un testamento dice quién recibe tus bienes; redactarlo es trabajo de un abogado en Nevada"; "tu firma se hace con testigos y ante notary public según lo que pida el estado" (verificar, duda E2).
- No: "redactamos tu testamento" (aunque el menú dice "Redacción y firma"), "te decimos a quién dejar qué", "evita la sucesión", "testamento válido garantizado"; ni "cuánto cuesta un testamento" como promesa. Tampoco trusts, ni "living trust" (fuera del menú, §3.12).
- Si el cliente responde que redactan: no cambia a "redactamos" sin antes confirmar con abogado (§1.8 y §3.5: redactar un instrumento sucesorio es el mismo riesgo que redactar un trust) y sin registro de preparación de documentos.

### Quit Claim Deed
- Sí: "una escritura para pasar tu parte de una propiedad a otra persona sin garantías"; "el Notary Public certifica tu firma; la escritura se registra después en el Clark County Recorder"; "trae la escritura ya preparada" (abogado o título compañía) y el ID; "antes de firmar, hay consecuencias que solo un abogado puede explicarte (hipoteca, impuestos, herencia)".
- No: "redactamos tu quit claim deed" (la estrategia vieja decía "Preparamos tu quit claim deed"), "te decimos si te conviene", "es el trámite más barato para pasar tu casa", prometer registro. Redactar una escritura de traspaso es práctica legal.

### Corrección de nombre en acta (acta de Nevada)
- Sí: "en Nevada la Office of Vital Records decide la corrección"; "si es un error (ortografía, dato mal escrito) se pide con un affidavit y documentos que lo prueben"; "si necesitas cambiar tu nombre por decisión tuya, eso lo decide una corte; consulta con un abogado"; "te ayudamos a reunir los documentos y a firmar el affidavit ante notary public" (duda E7 para confirmar que el affidavit va con notary public).
- Sí, sección corta: "¿Tu acta es de México? Se corrige en el Registro Civil del estado de México donde te registraron. No lo tramitamos desde Las Vegas". El consulado puede ayudar con copias certificadas, no con la corrección (según fuentes consulares; verificar, duda E5).
- No: prometer que aprueben la corrección, decir "cambiamos tu nombre", plazos, tarifas inventadas, asesorar qué corrección procede.

### Apostilla de acta de nacimiento
- Sí: "En Nevada la apostilla la emite la **Secretaría de Estado**, no el Notary Public; te ayudamos a tramitarla". "La Secretaría de Estado de Nevada solo apostilla documentos de Nevada." "El acta debe ser una **copia certificada** emitida por la Office of Vital Records" (la Secretaría de Estado lo pide para actas de nacimiento; DECISIONES §3.8 pide confirmar, duda E3). "Para países fuera del Convenio de La Haya el estado emite una certificación y suele hacer falta además legalización del consulado."
- **Sí, y es clave:** "Un acta de nacimiento **mexicana no se apostilla en Nevada**: se apostilla en México, en la autoridad del estado que la emitió; los consulados no apostillan." "Un acta de **otro estado de EE.UU.** se apostilla en ese estado."
- Implicancia para el menú: la página se escribe para **actas de Nevada**. El ítem queda en el menú como está, pero el copy aclara el límite en el primer párrafo y en la FAQ, para no atraer a quien tiene un acta mexicana y se frustra. Si el cliente hoy "apostilla actas mexicanas", es un trámite distinto (duda C7).
- No: "apostillamos" (la emite el estado), "legalización internacional" como sinónimo (la apostilla no es legalización consular), validez mundial, plazos, tarifas inventadas, "documentos federales" (los apostilla el Departamento de Estado).

### Apostilla de carta poder
- Sí: "primero se firma la carta poder ante notary public de Nevada; después la Secretaría de Estado apostilla esa firma" (la apostilla certifica la firma y el sello del Notary Public, no valida el contenido); "para países fuera del Convenio, certificación y legalización consular"; "el destino puede pedir además traducción".
- No: "tu poder valdrá en México", "apostillamos" (la emite el estado), "válido en cualquier parte del mundo" (DECISIONES §3.8), "poder notarial". No explicar cómo hacer la carta (eso es `/carta-poder`): enlace y una línea.

### Apostilla de permiso de viaje para menores
- Sí: "la apostilla se pide según el país, el consulado o la aerolínea; verifícalo antes de pagar el trámite"; mismo mecanismo que carta poder (firma ante notary public primero).
- No: "la apostilla es obligatoria", "sin apostilla no pueden viajar", "el permiso aprobado por todas las aerolíneas". Sin fotos de menores.

### Apostilla de otros documentos
- Sí: "documentos de Nevada: actas de matrimonio, sentencias y otros documentos oficiales del estado"; "las actas y sentencias se apostillan sobre **copias certificadas** de la oficina o el tribunal que las emitió"; "documentos federales los apostilla el Departamento de Estado de EE.UU.".
- No: nombrar poderes, permisos de viaje o actas de nacimiento (tienen su página; DECISIONES §3.8); "apostillamos"; decir que cualquier documento puede apostillarse.

## 4. Bloque fijo "Lo que no hacemos" (Notary Public)

Equivalente a DECISIONES §1.12 para Notary. **Mismo texto, mismo orden, en las 16 páginas.** Título "Lo que no hacemos", intro "Preferimos que lo sepas desde el inicio." (la misma de Taxes e IRS). Cada página puede sumar **una fila propia al final** (ver notas por página), pero estas cuatro no cambian:

1. No somos abogados ni damos asesoría legal.
2. No decidimos qué debe decir tu documento ni si te conviene firmarlo.
3. No emitimos apostillas ni actas: las emiten oficinas del gobierno.
4. No prometemos que una institución, consulado o país acepte tu documento.

Notas:
- La 1 es la fórmula literal de DECISIONES §1.12 y cubre el aviso NRS 240A.150 dentro de la página.
- La 2 reemplaza "no redactamos": está pensada para que el negocio pueda "ayudar a llenar un formato" (modo de la sección 0, regla 6) sin contradecirse. Si la duda C1 o la pregunta 29 resultan negativas, se cambia por "No redactamos ni llenamos tus documentos: traes el documento y firmas ante notary public" en las 16 a la vez.
- La 3 aparece también en páginas sin apostilla: ayuda a que nadie crea que "hacemos" el acta o el título.
- Filas propias sugeridas: Testamentos "No redactamos testamentos ni trusts."; Quit Claim Deed "No redactamos ni registramos la escritura."; Mobile home "No emitimos el título: lo emite el estado."; Menores "No decidimos quién puede autorizar el viaje de un menor."; Corrección de nombre "No hacemos cambios legales de nombre: eso lo decide una corte."

## 5. Interlinking (3 tarjetas por página)

Solo páginas que ya existen: otras hijas de Notary, `/contacto`, `/nosotros`, `/taxes/*`, `/irs/*`, `/itin-ein/*`. Las URL de Inmigración, DMV, Negocio, Real Estate no existen: si el copy las nombra va en texto sin enlace (ver `check-links`).

| Página | Tarjeta 1 | Tarjeta 2 | Tarjeta 3 |
|---|---|---|---|
| `/notary-public/` | `/notary-public/carta-poder` | `/notary-public/permiso-salida-menores` | `/notary-public/apostillas-actas` |
| `/power-of-attorney` | `/notary-public/carta-poder` | `/notary-public/apostilla-carta-poder` | `/notary-public/testamentos` |
| `/carta-poder` | `/notary-public/apostilla-carta-poder` | `/notary-public/power-of-attorney` | `/notary-public/affidavit` |
| `/permiso-salida-menores` | `/notary-public/apostilla-permiso-viaje-menores` | `/notary-public/carta-poder` | `/notary-public/apostillas-actas` |
| `/autorizacion-vehiculo-corralon` | `/notary-public/carta-poder` | `/notary-public/titulos-casas-moviles` | `/contacto` |
| `/titulos-casas-moviles` | `/notary-public/quit-claim-deed` | `/notary-public/affidavit` | `/notary-public/carta-poder` |
| `/affidavit` | `/notary-public/carta-poder` | `/notary-public/correccion-nombre` | `/notary-public/contrato-pago` |
| `/contrato-renta` | `/notary-public/contrato-pago` | `/notary-public/affidavit` | `/contacto` |
| `/contrato-pago` | `/irs/acuerdos-pago` (desambiguación) | `/notary-public/contrato-renta` | `/notary-public/affidavit` |
| `/testamentos` | `/notary-public/power-of-attorney` | `/notary-public/quit-claim-deed` | `/notary-public/affidavit` |
| `/quit-claim-deed` | `/notary-public/testamentos` | `/notary-public/titulos-casas-moviles` | `/notary-public/power-of-attorney` |
| `/correccion-nombre` | `/notary-public/apostillas-actas` | `/notary-public/affidavit` | `/notary-public/apostillas-documentos` |
| `/apostillas-actas` | `/notary-public/correccion-nombre` | `/notary-public/apostillas-documentos` | `/notary-public/apostilla-permiso-viaje-menores` |
| `/apostilla-carta-poder` | `/notary-public/carta-poder` | `/notary-public/power-of-attorney` | `/notary-public/apostillas-documentos` |
| `/apostilla-permiso-viaje-menores` | `/notary-public/permiso-salida-menores` | `/notary-public/apostillas-actas` | `/notary-public/apostilla-carta-poder` |
| `/apostillas-documentos` | `/notary-public/apostillas-actas` | `/notary-public/apostilla-carta-poder` | `/notary-public/correccion-nombre` |

Reglas de enlace:
- **Pares hacer ↔ apostillar** (DECISIONES §3.8): carta poder ↔ apostilla de carta poder; permiso de salida ↔ apostilla de permiso. Cada una enlaza a la otra en el cuerpo, además de la tarjeta.
- **Affidavit → I-864:** línea obligatoria con enlace **cuando exista** `/inmigracion/affidavit-of-support`.
- **Contrato de acuerdo de pago → IRS:** línea con enlace a `/irs/acuerdos-pago`; y `/irs/acuerdos-pago` debería recibir una línea de vuelta ("¿Buscas un acuerdo de pago entre personas?") al retocar esa página (duda E12).
- **Pilar:** enlaza a las 15 hijas por el grupo `servicios`. No enlaza `/contacto` ni `/nosotros` (solo las hijas corralón y contrato de renta llevan `/contacto` en sus tarjetas).
- **Corralón y mobile home:** no hay enlace al DMV todavía; cuando exista `/dmv/duplicado-titulo`, agregar la línea de derivación con enlace (duda E12).
- Anchors descriptivos ("Apostilla de carta poder"), no "haz clic aquí".

## 6. Imágenes disponibles y uso propuesto

Revisadas con Read el 2026-12-03. `ServiceHero` muestra la imagen en 4:5 en desktop (`lg:aspect-[4/5]`) y 240 a 320 px de alto en mobile: las tres imágenes de megamenú (960x1200) encajan sin recorte. Las `banners/…-d` son panorámicas y llevan `imagePosition`.

| Archivo | Qué se ve | Alt propuesto (verdadero) | Uso |
|---|---|---|---|
| `megamenu/notary-poderes` | Manos de un cliente firmando una hoja sobre una carpeta vino, otra persona sostiene el papel, y a un lado un sello sobre el escritorio negro | "Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio" | Hero de las 5 hijas de Poderes y Autorizaciones (ver nota) |
| `megamenu/notary-documentos` | Pila de papeles con clip, pluma fuente, almohadilla de tinta, sello de madera y un archivador vino sobre un escritorio negro | "Pila de documentos con una pluma fuente, un sello y una almohadilla de tinta junto a un archivador vino" | Hero de las 6 hijas de Documentos Legales |
| `megamenu/notary-apostillas` | Documento oficial con sello dorado y cintas vino, un globo terráqueo y un libreto oscuro desenfocado al fondo | "Documento oficial con sello dorado y cintas vino sobre un escritorio, con un globo terráqueo al fondo" | Hero de las 4 hijas de Apostillas |
| `banners/notary-public-las-vegas-3d` (+ `3t`, `3m`) | Panorámica: asesora de saco negro señala un documento que firma un cliente con camisa a cuadros, en una oficina con diplomas enmarcados; sello sobre el escritorio. **Personas generadas con IA** | "Asesora con saco negro señalando el documento que firma un cliente con camisa a cuadros, en una oficina con diplomas enmarcados" | Hero del pilar. `imagePosition: object-[70%_50%]` (las dos personas están a la derecha). No usar junto a reseñas, ni en Nosotros, ni describir a las personas como empleados |
| `office/fachada-las-vegas` | Fachada de la oficina con el letrero "Data's Multiservices Income Tax", "Taxes & Notary" en el vidrio y una camioneta roja estacionada (placa difuminada) | "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" | Tarjeta "Visítanos" o `VisitCard` en el pilar y en hijas de trámite urgente (corralón, menores) |
| `office/asesora-oficina` | Asesora sonriendo en su escritorio (alt ya usado en IRS) | "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" | Sección "Por qué elegirnos" del pilar |
| `office/asesor-oficina` | Retrato vertical de un asesor con traje; muy ampliado de un video, baja nitidez | "Asesor de Data's & Multiservices con traje oscuro en su oficina" | No usar en Notary (calidad baja) |
| `cta/contacta-datamultiservices` | Asesor con traje gris sentado en su escritorio, logo de Data's en la pared | "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" | Opcional en el cierre del pilar |
| `faq/preguntas-frecuentes-las-vegas` | Asesora con una tableta sobre fondo vino (alt ya usado en IRS) | "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" | `FaqSection` de todas las páginas |

Reparto por página:

| Página | Hero | `PhotoCards` / fotos extra |
|---|---|---|
| Pilar | `banners/notary-public-las-vegas-3d` | Las 3 imágenes de megamenú como fotos de los 3 bloques (Poderes, Documentos, Apostillas); `asesora-oficina` en "Por qué elegirnos"; `fachada` en visita |
| 5 hijas de Poderes | `megamenu/notary-poderes` | `fachada` (visita) |
| 6 hijas de Documentos | `megamenu/notary-documentos` | `fachada` (visita) |
| 4 hijas de Apostillas | `megamenu/notary-apostillas` | `megamenu/notary-poderes` como tarjeta del trámite "hacer" que se apostilla (en carta poder y permiso) |

**Problema que hay que decidir (duda E9):** repetir la misma imagen de hero en 5 y 6 páginas hermanas repite lo mismo que se criticó en las hijas de Taxes antes de generar heroes propios (duda 38 de DECISIONES). Lo mínimo aceptable es la tabla de arriba. Mejor, generar 6 heroes propios sin caras (como los del megamenú; regla de las 14 imágenes) para las páginas más buscadas: carta poder (sobre y sello con bandera ambiguos, sin banderas), permiso de salida (pasaporte cerrado y maleta pequeña, sin niños), corralón (llaves de carro sobre una carta), mobile home (traila de día, sin personas, sin placas), quit claim deed (llaves y planos), corrección de acta (acta con una corrección a lápiz). Las apostillas se quedan con `notary-apostillas` (un sello dorado es el símbolo del trámite). Nunca fotos de menores ni de niños.

## 7. Datos de metadata resumidos

| URL | H1 exacto | title (largo) | meta (largo) |
|---|---|---|---|
| `/notary-public/` | Notary Public en Español en Las Vegas | 36 | 155 |
| `/notary-public/power-of-attorney` | Power of Attorney en Español en Las Vegas | 40 | 149 |
| `/notary-public/carta-poder` | Carta Poder en Español en Las Vegas | 34 | 149 |
| `/notary-public/permiso-salida-menores` | Permiso de Salida para Menores en Las Vegas | 42 | 142 |
| `/notary-public/autorizacion-vehiculo-corralon` | Autorización para Retirar tu Vehículo del Corralón en Las Vegas | 41 | 140 |
| `/notary-public/titulos-casas-moviles` | Trámites de Título de Traila (Mobile Home) en Las Vegas | 42 | 152 |
| `/notary-public/affidavit` | Affidavit o Declaración Jurada en Las Vegas | 32 | 149 |
| `/notary-public/contrato-renta` | Contrato de Renta con Firma ante Notary Public en Las Vegas | 40 | 146 |
| `/notary-public/contrato-pago` | Contrato de Acuerdo de Pago en Las Vegas | 39 | 151 |
| `/notary-public/testamentos` | Firma de Testamento ante Notary Public en Las Vegas | 39 | 141 |
| `/notary-public/quit-claim-deed` | Quit Claim Deed en Español en Las Vegas | 38 | 153 |
| `/notary-public/correccion-nombre` | Corrección de Nombre en Acta de Nacimiento en Las Vegas | 40 | 147 |
| `/notary-public/apostillas-actas` | Apostilla de Acta de Nacimiento en Las Vegas | 43 | 144 |
| `/notary-public/apostilla-carta-poder` | Apostilla de Carta Poder en Las Vegas | 36 | 132 |
| `/notary-public/apostilla-permiso-viaje-menores` | Apostilla de Permiso de Viaje para Menores en Las Vegas | 52 | 147 |
| `/notary-public/apostillas-documentos` | Apostilla de Documentos Oficiales en Las Vegas | 43 | 144 |

Todos los title cumplen ≤60 y toda meta está entre 120 y 160 (la de carta poder de apostilla, 132). Si el copy final retoca una meta, volver a contar.

## 8. Fuentes consultadas

- Secretaría de Estado de Nevada, apostilla: nvsosuat.nv.gov/businesses/apostille y /completing-request-form (hay que confirmar en el dominio de producción).
- NRS 240.065, 240.075 y 240.085 (Justia), NRS 240A (Document Preparation Services).
- Office of Vital Records de Nevada: paquetes de correcciones y FAQ del Southern Nevada Health District.
- Consulados y embajadas de México (SRE): salida de menores, OP7, apostilla y registro civil.
- Resúmenes de terceros se usaron solo como pista; ninguno se cita como regla.
