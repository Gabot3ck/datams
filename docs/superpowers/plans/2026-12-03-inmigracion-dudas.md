# Dudas de la tanda "Inmigración" (2026-12-03)

Ninguna bloquea escribir: cada una trae el supuesto seguro con el que se redacta el copy. Estrategia en `docs/superpowers/copy/2026-12-03-inmigracion-mapa.md`. Formato: **dónde** · duda · supuesto seguro · qué cambia según la respuesta (y qué campos ES/EN toca). "Pregunta N" = DECISIONES-NEGOCIO.md §7 (la última existente es la 57; las nuevas se proponen desde la 58 y **no** se agregaron a DECISIONES).

## Cómo se resuelven

**Preguntas al cliente** (se acumulan, no se preguntan ahora; texto propuesto para DECISIONES §7):
- C1 → preguntas 3 y 29 ya existentes (registro como Document Preparation Service, recordatorio) y 15 (aviso literal) + **58** (quién del equipo es representante acreditado o a qué abogado derivan)
- C2 → pregunta **59** (qué formularios llenan en la práctica)
- C3 → preguntas 16 ya existente y **60** (asilo)
- C4 → pregunta **61** (quién presenta el formulario y cómo se firma como preparador)
- C5 → pregunta **62** (DACA)
- C6 → pregunta **63** (pasaporte americano)
- C7 → pregunta **64** (pasaporte de otros países)
- C8 → pregunta **65** (Social Security)
- C9 → pregunta **66** (cartas de buena moral)
- C10 → pregunta **67** (traducciones)
- C11 → pregunta **68** (Affidavit of Support: ingresos)
- C12 → pregunta **69** (bloque fijo "Lo que no hacemos")
- C13 → pregunta **70** (qué hace la oficina cuando alguien no sabe qué trámite necesita)

**Las resuelve el equipo (datos oficiales, técnica):**
- Verificar en fuentes oficiales: E2 a E13
- Menú aprobado que contradice reglas: E1 (decisión del usuario)
- Keywords: E14. Imágenes: E15. Técnica: E16. Retoques a páginas ya hechas: E17. Decisión de indexación: E18

## Para el cliente

C1. **Registro, aviso y acreditación** (preguntas 3, 29, 15 y nueva 58) · Recordatorio, no se repite por página: ¿están registrados como Document Preparation Service con fianza (NRS 240A)? En inmigración pesa más: la Secretaría de Estado trata a quien llena formularios migratorios a cambio de pago como Document Preparation Service. Nuevo (pregunta 58): ¿alguien del equipo es **representante acreditado por el Departamento de Justicia (DOJ/EOIR)**, o tienen un abogado de inmigración de confianza al que derivar? ¿Quieren que lo nombremos en el sitio o dejamos "un abogado de inmigración o un representante acreditado"? · Supuesto: nadie es acreditado y no se nombra a nadie; el copy dice "un abogado de inmigración o un representante acreditado por el Departamento de Justicia". · Si hay acreditado o abogado de confianza: se puede nombrar en FAQ de las 16 y se revisa el alcance (con acreditación, la regla 2 del bloque cambiaría) · Si no están registrados: hay que hablar con un abogado antes de publicar la categoría entera. Campos ES/EN: las 16 (`no-hacemos`, FAQ "¿Necesito abogado?").

C2. **Qué formularios llenan en la práctica** (pregunta 59) · ¿Qué formularios USCIS llenan hoy y cuáles no? Lista a confirmar: I-130 (e I-130A), N-400, I-821D con el permiso que lo acompaña, I-485, I-90, I-765 (nuevo y renovación), I-589, I-864 y I-864A, DS-11/DS-82, SS-5, N-565, I-131, AR-11, **I-751 (quitar condiciones)**, I-693 (examen médico: lo llena el médico). ¿Hay formularios que nunca llenan? · Supuesto: solo los formularios con página propia; la hoja "otros" lista únicamente ejemplos confirmados (N-565 y AR-11 provisionales, I-131 con fila de límite). El I-751 solo se menciona en una línea de `/renovacion-residencia`. · Si llenan I-751: se necesita página propia (no está en el menú: decisión del usuario sobre el menú). Si llenan I-131 (documento de viaje): **riesgo alto de asesoría** (viajar puede afectar el estatus): solo con la fila "no decidimos si te conviene viajar". Campos: `formularios-inmigracion` y `renovacion-residencia` (ES y EN).

C3. **Asilo** (preguntas 16 y 60) · ¿Qué hacen exactamente: llenan el I-589 con lo que el cliente dicta, y qué responden si piden ayuda con la declaración personal? ¿Su abogado confirma que pueden anunciar la solicitud de asilo como preparación de formularios? ¿A quién derivan? · Supuesto: llenado con la información del cliente, sin escribir ni sugerir la declaración, `noindex,follow` y recomendación fuerte de abogado o representante acreditado. · Si el abogado dice que no se puede anunciar: se quita del menú o se deja la página solo como mensaje de derivación; el video del Home también (pregunta 16). Si confirman el alcance: se evalúa quitar `noindex` (E18). Campos: `asilo` (ES y EN), y menú E1.

C4. **Quién presenta y cómo firman** (pregunta 61) · Cuando llenan un formulario, ¿el cliente lo presenta él mismo (correo o en línea) o la oficina lo envía? ¿Firman como preparador en la sección de preparador de USCIS? ¿Cobran por formulario o por trámite? · Supuesto: el cliente revisa, firma y presenta; la oficina firma solo la sección de preparador; sin precios. · Si la oficina envía el formulario: "presentar" también entra en la definición de Document Preparation Service (NRS 240A.030) y cambia el paso 3 de las 15 hijas y el bloque ("no hablamos con USCIS por ti"). Si cobran por trámite: cuidar la regla de "tarifa nominal" (E4). Campos: pasos y `incluye` de las 15 hijas.

C5. **DACA** (pregunta 62) · ¿Solo renuevan o también reciben a quienes piden DACA por primera vez? ¿Qué hacen con las renovaciones ya vencidas? · Supuesto: solo renovaciones con aprobación vigente; sin mencionar iniciales ni vencidas. · Si reciben iniciales: el estado del programa cambia y hay litigio (E5); no se publica sin abogado. Campos: `renovacion-daca` (ES y EN).

C6. **Pasaporte americano** (pregunta 63) · ¿Son una oficina autorizada por el Departamento de Estado para aceptar solicitudes (passport acceptance facility), o solo ayudan a llenar el DS-11 y el DS-82? ¿Toman fotos de pasaporte? ¿Cobran por las fotos? · Supuesto: **no son** acceptance facility y no toman fotos; llenan el formulario y dicen dónde presentarlo. · Si lo son: la página cambia entera (puede decir "presenta tu solicitud aquí", con sus requisitos y avisos propios). Si toman fotos: entra una fila a `incluye` (el menú no la menciona). Campos: `pasaporte-americano`, `pasaporte-otros-paises` (si hay fotos).

C7. **Pasaporte de otros países** (pregunta 64) · ¿De qué países suelen ser sus clientes (México, otros) y qué hacen en cada uno: llenar formularios, revisar requisitos, sacar cita en el consulado? ¿Ayudan con el pasaporte de hijos nacidos en EE.UU. (doble nacionalidad)? · Supuesto: formularios y requisitos "según tu país"; la cita se pide en el consulado (`/otros/ayuda-citas` queda como la página de citas); sin doble nacionalidad. · Si sacan citas: hay que coordinar con `/otros/ayuda-citas` para no canibalizar (E17). Si hacen doble nacionalidad: puede ser una sección corta o página (decisión del usuario). Campos: `pasaporte-otros-paises` (ES y EN).

C8. **Social Security** (pregunta 65) · ¿Qué hacen exactamente: llenan el SS-5, revisan documentos, acompañan a la oficina del Social Security? ¿Cuánto cobran (para decidir si va "cobramos" sin cifra)? ¿Ayudan con cambio de nombre y con la tarjeta de un hijo? · Supuesto: llenado del SS-5 y revisión de documentos, sin acompañar a la oficina del SSA, sin cifra, tarjeta propia (no de menores). · Si acompañan: se cuida que no suene a "damos las citas" (DECISIONES §4.1). El aviso de gratuidad es obligatorio en todo caso. Campos: `tarjeta-social-security` (ES y EN, incluido el recuadro del aviso).

C9. **Cartas de buena moral** (pregunta 66) · ¿Cómo lo hacen hoy: entregan un formato, escriben la carta por la persona, consiguen testigos? ¿Cobran por carta? ¿La firma ante notary public de la carta es parte del servicio? · Supuesto: formato y revisión de forma; quien firma escribe con sus palabras; firma ante notary public opcional. · Si hoy escriben el contenido: **hay que dejar de hacerlo** (es testimonio de un tercero: riesgo de fraude y de asesoría) y la página lo dice. Campos: `cartas-buena-moral` (ES y EN).

C10. **Traducciones** (pregunta 67) · ¿Quién traduce: alguien de la oficina o un traductor externo? ¿Esa persona firma la certificación de traductor? ¿Qué idiomas? ¿También traducen para el DMV, la corte y otros? · Supuesto: traducción completa al inglés con la certificación firmada por quien traduce; sin "oficial" ni "aceptada por USCIS". · Si los traductores son externos: la página lo dice con honestidad ("trabajamos con un traductor"). Si no firman certificación: hay que ver si la traducción sirve para USCIS (E11). Campos: `traducciones-certificadas` (ES y EN) y, cuando existan, las de DMV y corte.

C11. **Affidavit of Support: ingresos** (pregunta 68) · ¿Revisan con el cliente si sus ingresos alcanzan el límite oficial? ¿Calculan el tamaño del hogar? · Supuesto: **no**; se cita que USCIS publica los límites y se manda a sus guías oficiales (sin cifras). · Si lo hacen: es **evaluar elegibilidad como patrocinador** (asesoría): no se anuncia, solo se hace con abogado. Campos: `affidavit-of-support`.

C12. **Bloque fijo "Lo que no hacemos"** (pregunta 69) · ¿Aprueban los 4 textos del bloque (mapa §4) para las 16 páginas? · Supuesto: sí. · Si objetan alguno: se ajusta en todas a la vez (y los tests ES/EN). Campos: las 16 + `NO_CUBRE_INMIGRACION(_EN)` en `src/test/service-page.ts`.

C13. **Cuando alguien no sabe qué trámite necesita** (pregunta 70) · ¿Qué hacen hoy en la oficina cuando llega una persona que dice "quiero arreglar mis papeles" o "no sé qué formulario me toca"? ¿La derivan, le dan una orientación? ¿A quién? · Supuesto: se deriva a un abogado o a un representante acreditado y la FAQ del pilar lo dice. · Si hoy orientan: **se debe dejar de hacerlo** o consultar con un abogado, porque es asesoría. Campos: pilar (FAQ "¿Pueden arreglarme los papeles?", `caso`), bloque fijo (fila 2).

## Para el equipo

E1. **Menú aprobado que contradice las reglas** · Textos de `Navbar.astro` líneas ~150-170 (ES) y ~363-383 (EN) a corregir antes de publicar: (a) DACA "Renovamos tu permiso DACA a tiempo" (EN "We renew your DACA permit on time"): promete resultado y dice que nosotros renovamos; propuesta "Te ayudamos a llenar tu renovación de DACA". (b) Ciudadanía "Proceso de naturalización paso a paso" ("Naturalization process step by step"): suena a guiar el proceso; propuesta "Formulario N-400 de ciudadanía" (EN "N-400 citizenship form"). (c) Asilo "Asistencia en solicitudes de asilo político" ("Assistance with political asylum applications"): "político" es innecesario y "asistencia" se lee como asesoría; propuesta "Formulario I-589 de asilo". (d) Cartas de buena moral "Cartas de buena conducta para trámites migratorios" ("Character reference letters for immigration"): el menú dice "buena conducta" y la página "buena moral", y sugiere que las hacemos; propuesta "Formato y revisión de tu carta de buena moral". (e) Traducciones "Traducciones oficiales para inmigración" ("Official translations for immigration use"): "oficiales" es incorrecto (la certificación es del traductor); propuesta "Traducciones con certificación del traductor". (f) Peticiones "Peticiones para reunificación familiar": se puede dejar. Son textos ya aprobados: por la regla "reportar y preguntar" **no se tocaron**. · Supuesto: el copy de las páginas va con el texto correcto aunque el menú tarde. · Si no se cambian: hay una contradicción menú vs. página (como la E10 de Notary). Campos: `Navbar.astro` ES y EN (no es copy de página).

E2. **Vocabulario prohibido a quien se registra (NRS 240A.240) y términos de publicidad** · **Resuelta en lo principal (2026-12-03, Opus):** NRS 240A.240(1)(c) prohíbe en publicidad "notario", "notario publico", "licenciado", "attorney", "notary", "notary public", "legal aid", "legal services", "law office" y similares, **pero trae una excepción: el registrante que además es Notary Public nombrado por la Secretaría de Estado y vigente puede usar "notary public"** en su publicidad (fuentes: [Justia NRS 240A.240 (2025)](https://law.justia.com/codes/nevada/chapter-240a/statute-240a-240/), [SOS Doc Prep FAQ](https://www.nvsos.gov/compliance/doc-prep-faq)). Consecuencia: "Notary Public" se mantiene en todo el sitio siempre que el nombramiento esté vigente (sumar al cliente: confirmar nombramiento vigente de quien firma). "Notary" solo, en EN, cae en la lista sin excepción expresa: en EN preferir "notary public" (revisar en la implementación). Revisado: el sitio no usa "legal services", "legal aid", "law office" ni "servicios legales/ayuda legal". Texto original de la duda: Una versión antigua del texto, según un resumen, prohíbe a un Document Preparation Service anunciarse con términos como "notary public", "licensed", "attorney", "licenciado" o similares **cuando impliquen licencia de abogado**. Eso podría chocar con anunciar "Notary Public" en un negocio que también es Document Preparation Service. Además, la NNA advierte que algunos estados prohíben "immigration consultant" o "immigration specialist" en publicidad. Hay que leer el texto vigente de NRS 240A.240 y 240.085 en leg.state.nv.us. · Supuesto: se evita siempre "consultor/specialist/advisor de inmigración" y no se pone "notary public" junto a servicios migratorios (mapa §0 regla 10). · Si NRS 240A.240 prohíbe "notary public" en publicidad de un Document Preparation Service: es un cambio de **todo el sitio** y se avisa al usuario. Campos: pilar, y menciones de notary en `cartas-buena-moral`, `traducciones-certificadas`, `affidavit-of-support`.

E3. **NRS 240A.030 y la fianza** · Confirmar el texto de la definición ("assistance in a legal matter, including preparing or submitting forms to a court or agency"), la exclusión de abogados y "representantes acreditados de inmigración", y la **fianza**: DECISIONES §1.8 dice $25,000 para un preparador, y la NNA cita una fianza de $50,000 para inmigración. Hay que ver cuál vale hoy y si el monto depende del servicio. · Supuesto: se usa lo de DECISIONES §1.8 y no se publica la cifra. · Con el texto: se ajusta DECISIONES y el aviso. Campos: ninguno de página (solo DECISIONES §1.8).

E4. **8 CFR 292.1 y 1003.102, "tarifa nominal" y enlaces externos** · Confirmar en eCFR quién puede dar asesoría o representación y qué dice sobre cobrar por llenar formularios (la NNA habla de "tarifa nominal"). Si la ley limita el cobro a algo nominal, hay que ver qué significa para los precios del sitio. También decidir si el copy enlaza a la lista del DOJ de organizaciones reconocidas y representantes acreditados (justice.gov/eoir) y a uscis.gov/avoid-scams (política de enlaces externos del sitio). · Supuesto: el copy menciona "justice.gov/eoir" como texto, sin enlace; sin cifras de precio. · Con el texto: se ajusta el bloque fijo y las FAQ "¿Necesito abogado?". Campos: las 16 (FAQ y bloque).

E5. **DACA: estado y plazo** · USCIS recomendó (boletín) enviar la renovación entre 150 y 120 días antes del vencimiento; hay que verlo en la página vigente (uscis.gov/DACA). El estado de las solicitudes iniciales y el litigio (Texas, Quinto Circuito) cambian y los explicadores de 2026 discrepan. Revisar cada trimestre. · Supuesto: el copy no publica plazos ni fechas ni dice nada de solicitudes iniciales: "USCIS recomienda enviar con varios meses de anticipación; revisa la ventana vigente". · Con la página vigente: se puede agregar la cifra con "según USCIS". Campos: `renovacion-daca` (ES y EN, FAQ y `incluye`).

E6. **Permiso de trabajo: extensiones automáticas** · DECISIONES §4.3 ya recoge que desde el 30 de octubre de 2025 no hay extensión automática para las renovaciones. Hay un aviso de Federal Register del 14 de octubre de 2026 que parece la regla final. Confirmar su texto, las excepciones (p. ej. TPS) y el plazo de presentación (6 meses/180 días: USCIS). · Supuesto: "no cuentes con una extensión automática, pide cuanto antes", sin fechas ni cifras. · Con el texto: se ajusta la frase y la FAQ. Campos: `renovacion-permiso-trabajo` (ES y EN) y `renovacion-daca` si la extensión aplica.

E7. **Green card: I-90, I-751 y extensión de validez** · Confirmar en uscis.gov: el plazo de 6 meses para el I-90, que la tarjeta de 2 años (condicional) usa el I-751 en los 90 días antes del vencimiento, y la vigencia del aviso de USCIS que prorroga la validez de la tarjeta a 36 meses a quien presenta el I-90 (fecha desconocida). · Supuesto: se publica solo el plazo de 6 meses y la línea del I-751; no se habla de extensiones de validez. · Con la fuente: se puede agregar "mientras esperas, tu recibo puede servir como prueba" solo con cita oficial. Campos: `renovacion-residencia` y `residencia-permanente` (ES y EN).

E8. **I-864, I-864A y Social Security en formularios** · (a) Leer las instrucciones vigentes del I-864 (`i-864instr.pdf`) y del I-864A: ¿cómo se firman, ante notary public o bajo pena de perjurio (28 USC 1746)? DECISIONES §4.2 dice que el I-864 no va ante notary public; en la búsqueda un comentario antiguo apunta a lo contrario para el I-864A. (b) Confirmar que el I-765 y el I-485 permiten pedir la tarjeta de Social Security en el mismo trámite (DECISIONES §4.1). · Supuesto: el copy no dice nada sobre notary public en el I-864 ni el I-864A y manda a las instrucciones vigentes; sobre SSA dice "en el formulario puedes indicar que quieres tu tarjeta" solo si (b) se confirma; si no, se quita. · Con la fuente: se agrega la FAQ "¿Se firma ante notary public?" con respuesta concreta y, si el I-864A sí lo exige, enlace al servicio de Notary Public. Campos: `affidavit-of-support`, `permiso-trabajo`, `residencia-permanente`, `tarjeta-social-security`.

E9. **Aviso de gratuidad de Social Security** · Confirmar el texto y la forma que exige la Sección 1140 (hay conflicto de citas: 20 CFR 498.102 en DECISIONES, 498.104 en la búsqueda) y leer la página de SSA sobre terceros que reproducen sus formularios. ¿"Este trámite es gratis en el Social Security. Nosotros cobramos por ayudarte a prepararlo." alcanza? ¿Hace falta el aviso en un tamaño o lugar determinado? Además, el uso del nombre "Social Security" en H1 y title: usarlo para nombrar el servicio es necesario, pero sin logo ni colores. · Supuesto: el texto de DECISIONES §1.9 en recuadro destacado y en el hero. · Si exige otra fórmula: se cambia en la página y en el recuadro (ES y EN). Campos: `tarjeta-social-security` (ES y EN).

E10. **Pasaporte americano** · Verificar en travel.state.gov: DS-11 vs. DS-82 (quién usa cada uno), que el DS-11 no se firma hasta estar frente al agente, que un tercero puede ayudar a llenar el formulario y cómo se declara, requisitos de menores (ambos padres), y la regla de fotos. · Supuesto: el copy dice lo mismo que el sitio oficial con "según el Departamento de Estado" y sin cifras. · Con la verificación: se puede ampliar la FAQ de menores (siempre con enlace al sitio oficial). Campos: `pasaporte-americano` (ES y EN).

E11. **Traducciones para USCIS** · Leer 8 CFR 103.2(b)(3) y la guía de USCIS: contenido de la certificación del traductor, si el cliente puede traducir sus propios documentos, si se necesita notary public (no, según las fuentes secundarias) y si "certificada" es un término que USCIS usa. · Supuesto: "traducción completa con la certificación del traductor" y nada de "oficial" ni "aceptada por USCIS". · Con la fuente: se concreta la FAQ. Campos: `traducciones-certificadas`, `cartas-buena-moral` (traducir cartas) (ES y EN).

E12. **Cartas de buena moral: ¿son requeridas?** · Verificar en el Policy Manual de USCIS (Vol. 12, Parte F) y las instrucciones del N-400 si USCIS pide cartas de buena moral. Si no las pide, el copy no debe sugerir que son necesarias. · Supuesto: la página no dice que sean obligatorias; "si tu abogado o la persona que te las pidió las necesita". · Con la fuente: se agrega una FAQ de "¿USCIS las pide?". Campos: `cartas-buena-moral`, `ciudadania-americana` (ES y EN).

E13. **Asilo: plazo de un año y tarifa** · Leer la página vigente de USCIS (Asylum y las instrucciones del I-589): plazo de un año desde la última llegada y sus excepciones; si existe tarifa de presentación (puede haber cambiado por ley reciente). · Supuesto: se publica solo "USCIS indica que normalmente hay un plazo de un año; revisa en uscis.gov o habla con un abogado" y **nada de tarifas**; sin responder si el cliente "está a tiempo". Si no se verifica, no se publica el dato. · Con la verificación: se cita la fuente y la fecha. Campos: `asilo` (ES y EN).

E14. **Keywords** · Todas inferidas y sin volumen (mapa §2). Validar en Keyword Planner antes de crear grupos de Ads y revisar Search Console 30 a 60 días después de publicar: en particular "I-130 en español", "renovar green card", "permiso de trabajo" y "carta de buena moral". Riesgo: no se atacan las búsquedas más comunes del avatar ("arreglar papeles", "consultor de inmigración", "abogado de inmigración barato"). Medir cuánto tráfico se pierde. · Supuesto: el mapa del documento. · Con datos: se reordenan principales y secundarias. Campos: title, meta y H1 de las 16 (ES y EN).

E15. **Imágenes** · Hay 2 imágenes de megamenú para 15 hijas (8 y 7 páginas hermanas con el mismo hero) y el pilar. La del trámite lleva fotos pequeñas con rostros en un sobre. Generar heroes propios sin caras, sin logos de USCIS ni tarjetas oficiales imitadas (nunca una tarjeta del Social Security: Sección 1140), 16 ideas en mapa §6. Revisar encuadres en 320, 768 y 1280 px. · Supuesto: se usan las 2 imágenes. · Con imágenes nuevas: se actualiza la tabla de reparto del mapa y los alt (ES y EN). Campos: `hero.image` de las 16.

E16. **Técnica** · (a) `Breadcrumb.astro`: la clave EN es `inmigracion` pero el segmento real es `immigration`: sin miga de categoría en EN (mapa §9). (b) `routes.ts`: las 16 entradas con `enBuilt: true` (no hay ninguna). (c) Tests ES: `certificad` y `certifi` están prohibidos fuera de "copia certificada" y "certified copy": `traducciones-certificadas` necesita una excepción por página. (d) `noindex,follow` de `asilo`: el tipo `ServicePageContent` no tiene campo `robots`; `@astrojs/sitemap` debe excluir esa URL. (e) Aviso destacado de Social Security (recuadro). · Supuesto: se hace al implementar. · Si no se hace: miga de pan ausente en EN, tests rojos, `asilo` en el sitemap. Campos: código, no copy.

E17. **Retoques a páginas ya hechas y a páginas futuras** · (a) `src/data/notary-public/affidavit.ts` (ES y EN): activar el enlace a `/inmigracion/affidavit-of-support` (`/en/immigration/affidavit-of-support`) que hoy está como texto con `TODO` (duda B4 de Notary). (b) `src/data/itin-ein/*`: línea hacia `/inmigracion/permiso-trabajo` y `/inmigracion/tarjeta-social-security` donde se hable de quien tiene permiso de trabajo. (c) Cuando existan `/otros/ayuda-citas`, `/dmv/traducciones-actas-nacimiento` y `/corte/traducciones-corte`: asegurar que no compitan con `pasaporte-otros-paises` y `traducciones-certificadas`. (d) Home: la tarjeta de Inmigración y el video del folleto (pregunta 16) deben coincidir con lo que dicen estas páginas. · Supuesto: se hace en una tarea aparte. · Sin los retoques: canibalización y enlaces sin activar. Campos: los listados.

E18. **Indexación** · Decisión del usuario ya tomada: `asilo` en `noindex,follow` ES y EN. Propuesta adicional: publicar también `cartas-buena-moral` y `traducciones-certificadas` con `noindex` hasta resolver C9, C10, E11 y E12, porque son las dos más delicadas después de asilo; el resto (13 páginas) con `index`. · Supuesto: solo asilo `noindex`. · Si el usuario acepta la propuesta: va en las dos versiones de esas dos páginas. Campos: `asilo`, y opcionalmente `cartas-buena-moral`, `traducciones-certificadas`.

## Dudas del copy

Las dudas que surjan al redactar irán al final de cada archivo de copy, en la sección `## Dudas nuevas` (A, B…), como en Notary.

## Versión en inglés de Inmigración (2026-12-03)

Las 16 páginas se construyen en español e inglés en la misma tanda. El texto ES y EN de cada página vive junto en `src/data/inmigracion/<slug-es>.ts` (`content = { es, en }`). **Al responder cualquier duda, corregir `es` y `en` en el mismo cambio.**

| Duda | Archivos (`es` + `en`) |
|---|---|
| C1, C12, C13, E4 | las 16 (C12: también `NO_CUBRE_INMIGRACION(_EN)` en `src/test/service-page.ts`) |
| C2 | `formularios-inmigracion`, `renovacion-residencia`; `residencia-permanente` si cambia la lista de formularios |
| C3, E13 | `asilo` |
| C4 | las 15 hijas (pasos y `incluye`) |
| C5, E5 | `renovacion-daca` |
| C6, E10 | `pasaporte-americano` (y `pasaporte-otros-paises` si hay fotos) |
| C7 | `pasaporte-otros-paises` |
| C8, E9 | `tarjeta-social-security` |
| C9, E12 | `cartas-buena-moral`, `ciudadania-americana` |
| C10, E11 | `traducciones-certificadas`, `cartas-buena-moral` |
| C11, E8 | `affidavit-of-support`, `permiso-trabajo`, `residencia-permanente`, `tarjeta-social-security` |
| E6 | `renovacion-permiso-trabajo`, `renovacion-daca` |
| E7 | `renovacion-residencia`, `residencia-permanente` |
| E2 | pilar; `cartas-buena-moral`, `traducciones-certificadas`, `affidavit-of-support` |
| E1 (menú) | `Navbar.astro` ES y EN (no son archivos de página) |
| E18 (`noindex`) | si se aplica, va en las dos versiones de las páginas afectadas |

Decisiones de la traducción (propuestas):
- En inglés "notary" y "notarized" son correctos (el test EN los permite con `allowNotary`). **"Certified" y "certification" sí se necesitan en `certified-translations`**: pedir una excepción de test EN por página (E16).
- Los 4 textos fijos de "What we don't do" / "What's not covered" están en el mapa §4, mismo orden que el ES; irían a `NO_CUBRE_INMIGRACION_EN`.
- Las páginas EN no repiten "in Spanish": usan "bilingual" o nada, y "Service in English and Spanish" en el hero.
- Keywords EN en inglés natural ("green card", "work permit (EAD)"), no calcadas del español.
- **Prohibido en EN**: "immigration consultant/specialist/advisor", "guarantee", "we handle your case", "we will get you your green card".

Dudas nuevas:
- N1. **Slug EN de `asilo`** · El menú usa `asylum`. · Sin cambios.
- N2. **"Hoja otros" EN** · "Other immigration forms" en el menú; el H1 usa "Other Immigration Forms Help". · Alternativa: "USCIS Forms Help".
- N3. **Menú EN** · Las descripciones EN de `Navbar.astro` también contradicen las páginas (ver E1). Sección aprobada: no se tocó.

## Estado al cierre de la tanda (2026-12-03)

Construidas las 16 páginas ES y EN (`src/data/inmigracion/`, `src/pages/inmigracion/`, `src/pages/en/immigration/`). Preguntas al cliente C1 a C13 agregadas a DECISIONES §7 como **58 a 70**.

**Resueltas en la implementación:**
- E2: NRS 240A.240 trae la excepción para quien es Notary Public vigente (ver arriba).
- E16 (a) Breadcrumb EN con claves `immigration`, `court` y `other`. (b) 16 rutas en `routes.ts`. (c) "Traducción certificada" y "translator's certification" permitidas en todo el sitio, y `allowCertified` solo en `traducciones-certificadas`. Los tests ya no leen `href`, `src`, `srcset` ni URLs absolutas. (d) El `noindex` se marca en ROUTES (`noindex: true`): de ahí salen la `<meta robots>` (BaseLayout) y la exclusión del sitemap (`inSitemap`). Una sola fuente, que sirve también para la E11 de Notary si se decide. (e) Aviso de Social Security: campo `hero.notice`, recuadro `role="note"`.
- `canonicalURL`: los pilares EN de slug traducido (`/en/immigration/`, `/en/court/`, `/en/other/`, `/en/business/`) y Real Estate ahora llevan barra final.
- E17(a): `notary-public/affidavit` enlaza a `/inmigracion/affidavit-of-support` (ES y EN, grupo "Para qué te lo piden").

**Cambios de la revisión final** (frente a los borradores A, B y C):
- "Te explicamos cada campo" → "Te leemos cada pregunta del formulario… lista oficial" en todas las páginas (zona gris de asesoría).
- Asilo: sin el grupo del plazo de un año (E13 sin verificar) y sin "te explicamos los campos".
- Formularios: sin I-131, N-565 ni AR-11 hasta la pregunta 59. Nueva FAQ de viajes que solo deriva al abogado.
- "Revisamos contigo qué falta" → "lo comparamos con esa lista". Permiso de trabajo: "desde 6 meses antes". Pasaporte de otros países: solo el propio pasaporte (C7). Traducciones: la apostilla es solo para documentos de Nevada. Cartas: sin notary public en el hero.

**Siguen abiertas:**
- E1 (menú; bloquea publicar).
- E3 a E15, E17 (b) a (d) y E18.
- Duda nueva: el pilar ataca "formularios de inmigración en español" en su meta, igual que la hoja `formularios-inmigracion` (canibalización, la decide el usuario).
- Las dudas A1 a A10, B1 a B12 y D1 a D12 de los archivos de copy, salvo A1, B1 y D1, ya resueltas.
