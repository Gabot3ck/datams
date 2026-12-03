# Inmigración: mapa de estrategia de las 16 páginas, ES y EN (2026-12-03)

Insumo para quienes escriban el copy completo (mismo flujo que `2026-12-03-notary-mapa.md`). Aquí no hay copy final: hay H1, title, meta, keywords, límites legales, enlaces e imágenes, en español y en inglés. Las dudas están en `docs/superpowers/plans/2026-12-03-inmigracion-dudas.md` ("duda C1" = cliente, "duda E1" = equipo). Los textos van a `src/data/inmigracion/<slug-es>.ts` con `content = { es, en }` (carpeta nueva, mismo patrón que `notary-public/`).

Precedencia: `DECISIONES-NEGOCIO.md` y `CLAUDE.md` mandan sobre este archivo. El menú de `Navbar.astro` manda en URLs y slugs. Metadata espejo en `reference-md/CONTENT-STRATEGY.md` "Inmigración" (archivo local, desactualizado: ver §8).

**Esta es la categoría de más riesgo del sitio.** Es el terreno del fraude de "notarios" (DECISIONES §1.1, perfil del avatar). Cada página dice lo que hacemos (llenar formularios con los datos del cliente) y lo que no (decidir, aconsejar, representar). Lo que no pudimos verificar en fuente oficial está marcado **"sin verificar"**.

## 0. Reglas que valen para las 16 páginas

1. **Qué somos en inmigración: preparador de formularios, no asesor.** Federal: solo abogados y representantes acreditados pueden dar asesoría o representación migratoria (8 CFR 292.1 y 1003.102, ver §8: confirmado en fuentes secundarias, **sin verificar en eCFR**, duda E4). Lo único que hacemos: **llenar el formulario con la información y las decisiones del cliente**. El cliente decide cada respuesta, revisa todo y firma; nosotros firmamos solo la sección de preparador ("Preparer's Statement"), que existe en los formularios de USCIS (nombre de la sección y casillas exactas: duda E4).
2. **Palabras prohibidas en todo el sitio** (ES y EN): "consultor/asesor/asesoría de inmigración", "immigration consultant/specialist/advisor", "te arreglamos los papeles", "arreglar papeles" como promesa, "te decimos si calificas", "elegimos el formulario correcto", "evaluamos tu caso", "tu mejor opción es", "garantizamos", "agilizamos", "aprobación segura", "hablamos con USCIS por ti", "te representamos", "te defendemos", "te acompañamos a tu entrevista" (ver regla 6), "en menos de X semanas". Más lo de siempre: "notario/notaría/notarial/licenciado" en ES (NRS 240.085), "gratis" (solo el aviso de Social Security), "agendar cita", "—", "sin sorpresas", "certificado/certified" para el AFSP (aquí solo existe en "Traducciones certificadas", ver §3).
3. **"Arreglar papeles":** es la forma en que el avatar busca ("arreglar papeles", "arreglar mi situación"). **No se ataca como keyword ni se usa en H1/title/meta**, porque promete un resultado y es asesoría. Se capta la intención con "trámites de inmigración", "formularios de inmigración", "green card", "permiso de trabajo", y en el pilar hay una FAQ que la corrige sin espantar: "¿Pueden arreglarme los papeles?" → "No arreglamos situaciones migratorias ni decidimos qué trámite te corresponde: eso lo hace un abogado de inmigración o un representante acreditado por el Departamento de Justicia. Nosotros llenamos formularios con la información que tú nos das."
4. **Cuándo hace falta un abogado o un representante acreditado.** Cada página lleva una FAQ o un recuadro con esa frase (no con nombres propios hasta la duda C1). Fórmula: "Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir)." Sin enlace externo en el copy hasta decidir la política de enlaces (duda E4).
5. **Sin precios, sin tarifas de USCIS, sin plazos de procesamiento.** Las tarifas de USCIS cambian (hubo cambios recientes y proyectos de ley pendientes, no verificados). Frases permitidas: "las tarifas del gobierno están en uscis.gov", "USCIS decide los tiempos". Sin "desde $X". Sin fechas de leyes o fallos dentro del copy (regla 7).
6. **Entrevistas y citas ante USCIS, consulados o cortes:** no vamos, no hablamos, no preparamos al cliente para responder. Permitido: "te decimos qué documentos suelen pedir en la cita" solo si la fuente es el aviso oficial y como lista de documentos, no como preparación. Sin "te acompañamos".
7. **Datos volátiles (DACA, permiso de trabajo, plazos, extensiones automáticas):** el copy no depende de una fecha ni de un fallo. Se redacta "USCIS recomienda…" o "revisa en uscis.gov la regla vigente" y se anota en dudas E5 a E7. Los plazos ya aprobados en el menú (6 meses para I-90 y EAD, DECISIONES §4.3) se mantienen como "el plazo oficial".
8. **Aviso NRS 240A.150** en todas las páginas: sale del footer y además va visible dentro de la página como primera línea del bloque fijo (§4). Para esta categoría conviene decidir si se usa la fórmula literal "I AM NOT AN ATTORNEY IN THE STATE OF NEVADA. I AM NOT LICENSED TO GIVE LEGAL ADVICE OR LEGAL REPRESENTATION." (la NNA la cita en el resumen de SB 349 con la condición "mismo idioma del anuncio y tamaño visible"). Pregunta 15 ya existente; recordatorio en duda C1.
9. **El registro como Document Preparation Service** (NRS 240A, preguntas 3 y 29) sigue sin respuesta. **En inmigración pesa más:** la Secretaría de Estado de Nevada y la NNA clasifican a los "immigration forms specialists" como Document Preparation Services (240A.030 incluye preparar o presentar formularios ante una agencia a cambio de pago, con excepción de abogados y representantes acreditados: **sin verificar el texto exacto**, duda E3). No bloquea escribir; no se repite página por página.
10. **"Notary public" casi no aparece en esta categoría.** Se menciona solo donde corresponde (cartas de buena moral, enlaces de affidavit, traducciones y apostillas). Prohibido en el hero o en el nombre de un servicio migratorio ("notary de inmigración"): refuerza justo la confusión del fraude. Ver duda E2 (NRS 240A.240).
11. **Una búsqueda = una página** (DECISIONES §5.1): cada página tiene "No atacar". Si el copy necesita nombrar otro trámite, va en una línea con enlace, no en una sección.
12. **Atención:** por orden de llegada, sin "agendar cita" (§6.2). CTA: llamar o "Cómo llegar".
13. **EN:** audiencia estadounidense nativa (CONTENT-STRATEGY §1): sin "in Spanish" como diferenciador; sí se dice "Service in English and Spanish" y "Las Vegas". Términos naturales: "green card", "work permit (EAD)". "Notary" y "notarized" sí se permiten. En EN se mantiene la misma regla de no-asesoría, y no se usa "immigration consultant/specialist".

## 1. Mapa por página

Convención: `heading + ' ' + headingAccent` es el H1 exacto; el accent va en vino. Largos contados con script (title ≤60, meta ≤160). Las keywords son **inferidas, sin volumen validado** (§2). Cada página tiene los grupos de `service-page.ts`: `hero`, `features`, `includes` (grupos), `process` (3 pasos), `related` (3 tarjetas) y `faq`. Los grupos de `includes` que se nombran aquí son los ids (`incluye`, `documentos`, `quien`, `no-hacemos`, etc.).

**Estructura base de las 15 hijas** (se detalla solo lo que cambia):
- `incluye` "Qué incluye este servicio": 4 a 6 filas, siempre "Te ayudamos a llenar el formulario X con tus datos", "Revisamos que no falte ningún campo ni documento de la lista oficial", "Tú decides cada respuesta y firmas tu formulario".
- `documentos` "Qué necesitas traer": documentos que el formulario pide (lista general, "según tu caso, el formulario de USCIS indica la lista oficial").
- `quien` "Quién puede usar este servicio": solo quien ya sabe qué trámite necesita.
- `no-hacemos` "Lo que no hacemos": 4 filas fijas (§4) + 1 fila propia.
- Pasos: 1. "Llega con tus documentos" · 2. "Llenamos el formulario con tus datos" · 3. "Revisas, firmas y presentas tú" (supuesto, duda C4: el cliente presenta). El paso 2 varía por página.
- FAQ de 5 a 6 preguntas, siempre con: "¿Necesito un abogado?" (regla 4) y "¿Pueden decirme si califico?" (no: ver regla 2).

### 1.1 `/inmigracion/` ↔ `/en/immigration/` (pilar)

- **ES heading:** "Trámites de Inmigración en Español" · **accent:** "en Las Vegas"
- **H1 exacto ES:** Trámites de Inmigración en Español en Las Vegas
- **title (46):** Trámites de Inmigración en Español | Las Vegas
- **meta (158):** Te ayudamos a llenar formularios de inmigración en español en Las Vegas: familia, residencia, ciudadanía, DACA y más. Por orden de llegada. No somos abogados.
- **Keyword principal:** trámites de inmigración en español Las Vegas
- **Secundarias:** formularios de inmigración Las Vegas; ayuda con formularios de inmigración; llenar formularios de USCIS en español; papeles de inmigración Las Vegas (se usa "papeles" como secundaria de voz, no como promesa)
- **Intención:** el visitante no sabe cuál de los 15 trámites necesita, o busca "dónde me ayudan con los formularios de inmigración en español". Mezcla de navegación y transaccional local. Aquí llega el que busca "arreglar papeles": la página lo lleva a la FAQ de la regla 3.
- **No atacar:** ningún formulario concreto (I-130, N-400, I-765: lo tienen las hijas); "abogado de inmigración", "consultor de inmigración", "arreglar papeles", "visas", "deportación", "defensa", "TPS", "visa de turista" (no hay página y es asesoría).
- **Estructura (como `/notary-public/`):**
  - Grupo `servicios` en **2 bloques** que alimentan el `itemList`: "Trámites Migratorios" (8) y "Documentos y Apoyo Migratorio" (7), con los `href` y descripciones del menú (Navbar.astro líneas ~150-170 ES; ver duda E1 para descripciones que se ajustan).
  - Grupo `caso` "¿Cuál es tu caso?": 6 a 8 filas por situación **ya decidida por el cliente**, no por diagnóstico. Ejemplos: "Mi permiso de trabajo está por vencer" → renovación de permiso; "Mi green card está por vencer" → renovación de residencia; "Me pidieron un I-864" → Affidavit of Support; "Necesito traducir mi acta de nacimiento para USCIS" → traducciones; "Voy a sacar mi pasaporte americano" → pasaporte americano; "No sé qué trámite necesito" → no a una página: texto que manda a un abogado o representante acreditado (regla 4).
  - Grupo `documentos` "Qué traer a tu primera visita": identificación vigente con foto, documentos migratorios que ya tienes (green card, permiso de trabajo, I-797, pasaporte), el formulario o la carta que USCIS te envió, datos de las personas que mencionan los formularios (familiares, direcciones, historial de viajes y empleo).
  - Grupo `quien` y grupo `no-hacemos` con la intro "Preferimos que lo sepas desde el inicio." y el bloque fijo (§4).
  - FAQ de 6 preguntas: ¿Pueden arreglarme los papeles? (regla 3) · ¿Son abogados? ¿Cuándo necesito uno? · ¿Cómo sé qué formulario me toca? · ¿Qué es un "notario" en inmigración y por qué cuidarme del fraude? (sin la palabra prohibida: "las personas que se anuncian como 'consultores' o 'notarios' y prometen resolver tu caso", con la fórmula de la regla 2 del mapa de Notary) · ¿Hablan con USCIS por mí? · ¿Necesito cita?
  - 3 pasos: Llega con tus documentos · Llenamos el formulario con tus datos · Revisas, firmas y presentas tú.
- **Tarjetas relacionadas:** §5.
- **EN heading:** "Immigration Form Preparation" · **accent:** "in Las Vegas"
- **EN H1:** Immigration Form Preparation in Las Vegas
- **EN title (53):** Immigration Form Preparation in Las Vegas | Bilingual
- **EN meta (154):** Immigration form preparation in Las Vegas: family petitions, green card, citizenship, DACA and more. Walk in, no appointment needed. We are not attorneys.
- **EN keyword principal:** immigration forms help Las Vegas · **secundarias:** green card application help Las Vegas; help filling out USCIS forms; immigration paperwork Las Vegas; bilingual immigration forms Las Vegas

### 1.2 `/inmigracion/peticiones-familiares` ↔ `/en/immigration/family-petitions`

- **ES heading:** "Petición Familiar (I-130)" · **accent:** "en Las Vegas"
- **H1 exacto:** Petición Familiar (I-130) en Las Vegas
- **title (46):** Petición Familiar I-130 en Español | Las Vegas
- **meta (145):** Te ayudamos a llenar el formulario I-130 de petición familiar con tus datos, en español, en Las Vegas. No somos abogados ni damos asesoría legal.
- **Principal:** petición familiar I-130 Las Vegas
- **Secundarias:** formulario I-130 en español; petición para mi esposo o esposa; petición para mis hijos; pedir a un familiar para residencia; llenar el I-130
- **Intención:** ciudadano o residente que ya sabe que va a presentar una petición por un familiar y quiere ayuda con el formulario. Transaccional.
- **No atacar:** quién puede peticionar a quién o cuánto tarda cada categoría (asesoría y datos que cambian); la solicitud de la residencia del familiar (I-485, `/residencia-permanente`); el patrocinio económico (I-864, `/affidavit-of-support`); visas de prometido o consulares (no hay página); matrimonio por papeles (es el fraude: ni mencionarlo).
- **Estructura:** `incluye` con I-130 y los formularios que acompañan según el propio formulario (p. ej. I-130A para el cónyuge, "según las instrucciones del I-130": sin decidir cuáles te tocan). `documentos`: prueba de tu estatus (cuál depende del peticionario, "las instrucciones del I-130 dicen cuál"), acta de nacimiento o de matrimonio del familiar, traducciones si están en otro idioma (enlace). Fila propia de `no-hacemos`: "No decidimos si puedes pedir a tu familiar ni cuál categoría te corresponde."
- **FAQ:** ¿Qué es el I-130 y quién lo presenta (descripción general de USCIS)? · ¿Qué documentos suelen pedir? · ¿Qué pasa con el I-864 (enlace)? · ¿Pueden decirme cuánto tarda? (no: ver tiempos en uscis.gov) · ¿Necesito abogado? · ¿Qué hago si ya tengo una negativa antes? (abogado)
- **EN heading:** "Family Petition (I-130)" · **accent:** "Form Help in Las Vegas" · **EN H1:** Family Petition (I-130) Form Help in Las Vegas
- **EN title (43):** Family Petition I-130 Form Help | Las Vegas
- **EN meta (129):** We help you fill out Form I-130 for a family petition with the details you give us, in Las Vegas. Not attorneys: no legal advice.
- **EN keyword:** I-130 form help Las Vegas · **secundarias:** help filling out Form I-130; petition for my spouse forms; spousal petition paperwork; family-based petition forms Las Vegas

### 1.3 `/inmigracion/ciudadania-americana` ↔ `/en/immigration/us-citizenship`

- **ES heading:** "Solicitud de Ciudadanía Americana (N-400)" · **accent:** "en Las Vegas"
- **H1 exacto:** Solicitud de Ciudadanía Americana (N-400) en Las Vegas
- **title (38):** Ciudadanía Americana N-400 | Las Vegas
- **meta (148):** Te ayudamos a llenar el formulario N-400 de ciudadanía americana con tus datos, en español, en Las Vegas. No somos abogados ni damos asesoría legal.
- **Principal:** solicitud de ciudadanía americana Las Vegas
- **Secundarias:** formulario N-400 en español; llenar el N-400; aplicar para la ciudadanía; naturalización en español
- **Intención:** residente que ya decidió naturalizarse y quiere ayuda con el formulario. Transaccional.
- **No atacar:** si cumple los requisitos de residencia o buena moral (asesoría; el copy dice "USCIS publica los requisitos; léelos o consúltalos con un abogado"); preparación del examen cívico o de la entrevista (no la damos, regla 6); pasaporte después de naturalizarse (`/pasaporte-americano`); cartas de buena moral (`/cartas-buena-moral`); certificado de naturalización perdido (N-565, `/formularios-inmigracion`).
- **Estructura:** el menú dice "Proceso de naturalización paso a paso" (duda E1: "paso a paso" suena a guiar el proceso; la página lo reemplaza por "llenamos el formulario"). `incluye`: N-400 revisado campo por campo con tus datos (historial de viajes, domicilios y empleos que tú nos das), la lista de documentos que pide USCIS. Fila propia `no-hacemos`: "No preparamos tu examen ni tu entrevista, ni decidimos si cumples los requisitos."
- **FAQ:** ¿Qué trae el N-400? (descripción general) · ¿Pueden decirme si ya puedo aplicar? (no, regla 2) · ¿Qué hacen si tengo un arresto o una multa antes? (abogado, regla 4) · ¿Preparan el examen? (no) · ¿Qué pasa después de enviarlo? (USCIS manda citas por correo; "no hablamos con USCIS por ti") · ¿Y mi pasaporte?
- **EN heading:** "U.S. Citizenship (N-400)" · **accent:** "Form Help in Las Vegas" · **EN H1:** U.S. Citizenship (N-400) Form Help in Las Vegas
- **EN title (44):** U.S. Citizenship N-400 Form Help | Las Vegas
- **EN meta (143):** We help you fill out Form N-400 for U.S. citizenship with the details you give us, in Las Vegas. We are not attorneys and give no legal advice.
- **EN keyword:** N-400 form help Las Vegas · **secundarias:** help filling out the N-400; naturalization application help; U.S. citizenship application Las Vegas; citizenship paperwork help

### 1.4 `/inmigracion/renovacion-daca` ↔ `/en/immigration/daca-renewal`

- **ES heading:** "Renovación de DACA" · **accent:** "en Las Vegas"
- **H1 exacto:** Renovación de DACA en Las Vegas
- **title (41):** Renovación de DACA en Español | Las Vegas
- **meta (150):** Te ayudamos a llenar tu renovación de DACA con tus datos, en español, en Las Vegas. USCIS decide cada caso. No somos abogados ni damos asesoría legal.
- **Principal:** renovación de DACA Las Vegas
- **Secundarias:** renovar DACA; formulario I-821D; renovar permiso de DACA; renovar mi DACA en español
- **Intención:** beneficiario de DACA con una aprobación vigente que quiere renovarla. Transaccional con urgencia.
- **No atacar:** **solicitudes iniciales de DACA** (el estado del programa está en litigio y cambia: no se ofrece ni se menciona; duda C5 y E5); permiso de trabajo de otras categorías (`/permiso-trabajo`, `/renovacion-permiso-trabajo`); "advance parole" y viajes (asesoría de alto riesgo); si "califico" para renovar.
- **Estructura:** `incluye`: formularios de la renovación que USCIS indica (I-821D y la solicitud de permiso de trabajo que la acompaña: lista exacta según instrucciones vigentes, duda E5). Línea de desambiguación obligatoria: "¿Quieres renovar un permiso de trabajo que no es de DACA? Ve a Renovación de permiso de trabajo." Fila propia `no-hacemos`: "No aceptamos ni evaluamos solicitudes nuevas de DACA."
- **Redacción de plazos (regla 7):** USCIS recomienda enviar la renovación con anticipación ("el boletín de USCIS recomienda 150 a 120 días antes del vencimiento": **verificado en un boletín de USCIS, sin verificar en la página vigente**). Decisión: el copy no publica la cifra; dice "USCIS recomienda enviar la renovación con varios meses de anticipación; revisa la ventana vigente en uscis.gov" y la duda E5 decide si se agrega la cifra con fuente. Sin "a tiempo" como promesa.
- **FAQ:** ¿Cuándo debo enviar mi renovación? (arriba) · ¿Qué pasa si mi DACA ya venció? (no decidir: "USCIS tiene reglas distintas; habla con un abogado o representante acreditado si ya venció") · ¿Mi permiso de trabajo también se renueva? (sí, en la misma solicitud según USCIS: hecho general) · ¿Pueden aplicar por primera vez? (no, ver estado en uscis.gov) · ¿Necesito abogado? (regla 4)
- **EN heading:** "DACA Renewal" · **accent:** "Form Help in Las Vegas" · **EN H1:** DACA Renewal Form Help in Las Vegas
- **EN title (34):** DACA Renewal Form Help | Las Vegas
- **EN meta (135):** We help you fill out your DACA renewal forms with the details you give us, in Las Vegas. USCIS decides each case. We are not attorneys.
- **EN keyword:** DACA renewal help Las Vegas · **secundarias:** renew DACA Las Vegas; DACA renewal forms I-821D; help filling out DACA renewal; DACA work permit renewal

### 1.5 `/inmigracion/residencia-permanente` ↔ `/en/immigration/permanent-residency`

- **ES heading:** "Solicitud de Residencia Permanente (Green Card)" · **accent:** "en Las Vegas"
- **H1 exacto:** Solicitud de Residencia Permanente (Green Card) en Las Vegas
- **title (46):** Solicitud de Green Card en Español | Las Vegas
- **meta (150):** Te ayudamos a llenar los formularios de tu solicitud de residencia permanente (green card) con tus datos, en español, en Las Vegas. No somos abogados.
- **Principal:** solicitud de residencia permanente Las Vegas
- **Secundarias:** aplicar para la green card; formulario I-485 en español; ajuste de estatus formulario; llenar el I-485; solicitud de green card
- **Intención:** persona que ya tiene una base para pedir la residencia (petición aprobada, familiar, etc.) y quiere ayuda con los formularios. Transaccional.
- **No atacar:** **renovar o reemplazar la green card** (`/renovacion-residencia`, I-90); la petición del familiar (`/peticiones-familiares`); el patrocinio (`/affidavit-of-support`); "tengo derecho a la green card", "visa por trabajo", "lotería de visas", "consular vs ajuste" (elegir la vía es asesoría).
- **Estructura:** `incluye`: formularios del ajuste de estatus según las instrucciones de USCIS (I-485 y los que lo acompañan: lista exacta con duda C2), traducciones de tus documentos (enlace). El menú dice "Green Card — solicitud inicial": en el copy "solicitud inicial" = primera vez que pides la residencia, no la reposición. Línea de desambiguación: "¿Ya tienes tu green card y la quieres renovar? Ve a Renovación de residencia permanente." Línea cruzada con Social Security (DECISIONES §4.1): "Cuando llenes tu solicitud puedes indicar que quieres tu tarjeta de Social Security en el mismo trámite" (hecho del formulario, verificar en instrucciones vigentes, duda E8). Fila propia `no-hacemos`: "No elegimos tu vía migratoria ni decimos si tienes derecho a la residencia."
- **FAQ:** ¿Es lo mismo que renovar mi green card? (no: enlace) · ¿Qué documentos suelen pedir? · ¿Puedo pedir mi tarjeta de Social Security en el mismo trámite? · ¿Qué es el affidavit of support (I-864)? (enlace) · ¿Pueden decirme si califico? · ¿Necesito abogado? (con "si tienes antecedentes, órdenes o una negativa previa")
- **EN heading:** "Green Card Application" · **accent:** "Form Help in Las Vegas" · **EN H1:** Green Card Application Form Help in Las Vegas
- **EN title (44):** Green Card Application Form Help | Las Vegas
- **EN meta (142):** We help you fill out your green card (permanent residency) application forms with the details you give us, in Las Vegas. We are not attorneys.
- **EN keyword:** green card application help Las Vegas · **secundarias:** I-485 form help; adjustment of status paperwork; permanent residency forms Las Vegas; help filling out I-485

### 1.6 `/inmigracion/renovacion-residencia` ↔ `/en/immigration/residency-renewal`

- **ES heading:** "Renovación de Residencia Permanente (I-90)" · **accent:** "en Las Vegas"
- **H1 exacto:** Renovación de Residencia Permanente (I-90) en Las Vegas
- **title (46):** Renovar Green Card I-90 en Español | Las Vegas
- **meta (136):** Te ayudamos a llenar el formulario I-90 para renovar o reemplazar tu green card de 10 años, en español, en Las Vegas. No somos abogados.
- **Principal:** renovar green card Las Vegas
- **Secundarias:** formulario I-90 en español; renovar residencia permanente; reemplazar green card perdida; green card vencida
- **Intención:** residente con tarjeta de 10 años por vencer, vencida, perdida o dañada. Transaccional, a menudo urgente.
- **No atacar:** solicitud inicial de residencia (`/residencia-permanente`); **quitar condiciones de la residencia condicional (I-751)**: la tarjeta de 2 años no se renueva con el I-90 (DECISIONES §4.3), hay una línea y no una sección (duda C2: si el cliente llena el I-751, necesita página aparte, no está en el menú); ciudadanía (`/ciudadania-americana`); si "puedo salir del país con mi green card vencida" (asesoría).
- **Estructura:** `incluye`: I-90, motivos de uso según USCIS (renovar tarjeta por vencer o vencida, reemplazar perdida o dañada: descripción de las categorías del formulario, sin elegir por el cliente). Plazo: "el plazo oficial de USCIS es hasta 6 meses antes de que venza" (DECISIONES §4.3, ya en el menú; fuente: página de USCIS "Replace Your Green Card"; corroborado en fuentes secundarias, **sin verificar en la página vigente**). Aclaración obligatoria: la regla de 6 meses es para la tarjeta de 10 años; la residencia condicional de 2 años no se renueva con el I-90 sino con el I-751 en los 90 días antes del vencimiento (**fuentes secundarias**; duda E7). Sin hablar de extensiones de validez ("36 meses") ni de cuánto vale una tarjeta vencida: cambia (duda E7). Fila propia `no-hacemos`: "No decidimos si debes renovar, reemplazar o hacer otro trámite."
- **FAQ:** ¿Cuándo puedo renovar? (el plazo oficial) · ¿Mi tarjeta es de 2 o de 10 años y por qué importa? · ¿Qué pasa si se me perdió? (el mismo I-90, motivo distinto) · ¿Puedo viajar mientras tanto? (no se responde: abogado o USCIS) · ¿Necesito abogado? · ¿Esto me hace ciudadano? (no: enlace a ciudadanía)
- **EN heading:** "Green Card Renewal (I-90)" · **accent:** "Form Help in Las Vegas" · **EN H1:** Green Card Renewal (I-90) Form Help in Las Vegas
- **EN title (45):** Green Card Renewal I-90 Form Help | Las Vegas
- **EN meta (133):** We help you fill out Form I-90 to renew or replace a 10-year green card, in Las Vegas. USCIS decides each case. We are not attorneys.
- **EN keyword:** renew green card Las Vegas · **secundarias:** I-90 form help; replace lost green card; expired green card renewal; permanent resident card renewal forms

### 1.7 `/inmigracion/permiso-trabajo` ↔ `/en/immigration/work-permit`

- **ES heading:** "Solicitud de Permiso de Trabajo (I-765)" · **accent:** "en Las Vegas"
- **H1 exacto:** Solicitud de Permiso de Trabajo (I-765) en Las Vegas
- **title (47):** Permiso de Trabajo I-765 en Español | Las Vegas
- **meta (144):** Te ayudamos a llenar el formulario I-765 de tu solicitud de permiso de trabajo (EAD) con tus datos, en español, en Las Vegas. No somos abogados.
- **Principal:** solicitud de permiso de trabajo Las Vegas
- **Secundarias:** formulario I-765 en español; permiso de trabajo EAD; sacar permiso de trabajo; llenar el I-765
- **Intención:** persona que ya sabe que tiene base para pedir un permiso de trabajo (por ejemplo, mientras tramita otro trámite migratorio) y quiere ayuda con el formulario. Transaccional.
- **No atacar:** renovación (`/renovacion-permiso-trabajo`); DACA (`/renovacion-daca`); si "tengo derecho a trabajar" o qué categoría (c)(x) me toca (**es asesoría**: el formulario pide un código de categoría y lo indica el cliente con lo que dicen sus documentos, no nosotros: ver §3); número de Seguro Social para trabajar (`/tarjeta-social-security`); ITIN (no autoriza a trabajar: línea con enlace a `/itin-ein/`, ver §5).
- **Estructura:** `incluye`: I-765, documento que prueba tu base ("el que ya tienes: tu recibo de USCIS, tu aprobación"), fotos? (**no**: no ofrecemos fotos, regla en §3). Línea cruzada con Social Security (DECISIONES §4.1): "En el I-765 puedes marcar que quieres tu tarjeta de Social Security" (verificar en instrucciones vigentes, duda E8). Fila propia `no-hacemos`: "No decidimos qué categoría de permiso te corresponde."
- **FAQ:** ¿Qué es el I-765 y para qué se usa? · ¿Qué categoría pongo? (la que indican tus documentos y las instrucciones de USCIS; con duda, un abogado) · ¿Cuánto tarda? (no se responde: uscis.gov) · ¿Puedo trabajar mientras espero? (no se responde: abogado) · ¿Cómo saco mi Social Security después? (enlace) · ¿Necesito abogado?
- **EN heading:** "Work Permit (I-765)" · **accent:** "Form Help in Las Vegas" · **EN H1:** Work Permit (I-765) Form Help in Las Vegas
- **EN title (45):** Work Permit I-765 (EAD) Form Help | Las Vegas
- **EN meta (149):** We help you fill out Form I-765 for your work permit (EAD) with the details you give us, in Las Vegas. We are not attorneys and give no legal advice.
- **EN keyword:** work permit I-765 help Las Vegas · **secundarias:** EAD application help; employment authorization document forms; help filling out Form I-765; apply for a work permit

### 1.8 `/inmigracion/renovacion-permiso-trabajo` ↔ `/en/immigration/work-permit-renewal`

- **ES heading:** "Renovación de Permiso de Trabajo (I-765)" · **accent:** "en Las Vegas"
- **H1 exacto:** Renovación de Permiso de Trabajo (I-765) en Las Vegas
- **title (49):** Renovar Permiso de Trabajo en Español | Las Vegas
- **meta (159):** Te ayudamos a llenar el I-765 para renovar tu permiso de trabajo (EAD), en español, en Las Vegas. Pídelo con tiempo. No somos abogados ni damos asesoría legal.
- **Principal:** renovar permiso de trabajo Las Vegas
- **Secundarias:** renovación de permiso de trabajo EAD; formulario I-765 renovación; renovar mi permiso de trabajo; EAD vencido
- **Intención:** persona con permiso vigente o por vencer que quiere renovarlo. Transaccional urgente (puede perder su trabajo).
- **No atacar:** solicitud inicial (`/permiso-trabajo`); renovación de DACA (`/renovacion-daca`: su propia página, con el permiso incluido); extensiones automáticas por categoría (asesoría y volátil); qué hacer si el permiso ya venció (abogado).
- **Estructura:** `incluye`: I-765 para renovar con la categoría que ya aparece en tu permiso actual (lo copiamos de tu tarjeta). Plazo oficial: "hasta 6 meses antes de que venza" (DECISIONES §4.3, menú). **Aviso que sí se publica**: "USCIS dejó de extender automáticamente muchos permisos de trabajo cuando se pide la renovación: no cuentes con eso, pídela cuanto antes" (hecho **verificado en Federal Register: regla provisional del 30 de octubre de 2025 y regla final con fecha 14 de octubre de 2026, según los títulos encontrados; el texto de la final no se leyó**). El copy no cita fechas ni números de días, dice "en la mayoría de los casos" y manda a uscis.gov (reglas 5 y 7; duda E6). Línea de desambiguación: "¿Es tu primer permiso? Ve a Solicitud de permiso de trabajo." Fila propia `no-hacemos`: "No decidimos si te corresponde una extensión automática ni qué pasa con tu empleo."
- **FAQ:** ¿Cuándo debo pedirla? (plazo oficial) · ¿Sigo trabajando mientras USCIS responde? (no se responde: hablar con tu empleador y un abogado o representante acreditado) · ¿Qué datos copian de mi permiso actual? · ¿Qué pasa si ya se venció? (abogado) · ¿Necesito foto? (la que pide USCIS; no las tomamos) · ¿Necesito abogado?
- **EN heading:** "Work Permit Renewal (I-765)" · **accent:** "Form Help in Las Vegas" · **EN H1:** Work Permit Renewal (I-765) Form Help in Las Vegas
- **EN title (47):** Work Permit Renewal (EAD) Form Help | Las Vegas
- **EN meta (138):** We help you fill out Form I-765 to renew your work permit (EAD), in Las Vegas. Apply early. We are not attorneys and give no legal advice.
- **EN keyword:** renew work permit Las Vegas · **secundarias:** EAD renewal help; I-765 renewal form; expired work permit renewal; renew employment authorization document

### 1.9 `/inmigracion/asilo` ↔ `/en/immigration/asylum` (**noindex,follow**)

Decisión del usuario: texto mínimo y prudente, **`robots: noindex,follow` en ES y EN** hasta que el cliente confirme qué hace (duda C3, preguntas 16 y 60). Fuera del sitemap (duda E16). El menú sigue enlazándola: el visitante llega, Google no la indexa.

- **ES heading:** "Solicitud de Asilo (I-589)" · **accent:** "en Las Vegas"
- **H1 exacto:** Solicitud de Asilo (I-589) en Las Vegas
- **title (36):** Solicitud de Asilo I-589 | Las Vegas
- **meta (144):** Llenamos el I-589 con la información que tú nos das. Te recomendamos un abogado de inmigración o un representante acreditado. No somos abogados.
- **Principal (solo para el hero, no se persigue):** solicitud de asilo I-589
- **Intención:** persona que ya decidió pedir asilo y busca quién llene el formulario. **Es el trámite de mayor riesgo del sitio**: elegir y argumentar la solicitud es asesoría legal y un error puede causar consecuencias graves (negativa, referencia a corte de inmigración).
- **No atacar:** nada. Sin "asilo político", "cómo pedir asilo", "calificar para asilo", "mi historia", "declaración personal", "tarjeta de trabajo por asilo" (asesoría), ni "defensa contra deportación".
- **Estructura mínima (solo estos grupos):**
  - `hero`: "Llenamos el formulario I-589 con la información que tú nos das. Tú escribes tu historia con tus palabras; no la redactamos ni la mejoramos. **Te recomendamos fuertemente que hables con un abogado de inmigración o con un representante acreditado por el Departamento de Justicia (DOJ/EOIR) antes de presentar tu solicitud.**"
  - `incluye` (3 filas): llenamos los datos de identificación y de tu familia que tú nos dictas · revisamos que no falten campos · no escribimos ni sugerimos qué decir sobre tu caso.
  - `documentos`: pasaporte o documento de identidad, documentos de viaje y estancia en EE.UU. que ya tengas, datos de familiares.
  - Plazo de 1 año: **"USCIS indica que normalmente se debe presentar el I-589 dentro del primer año de tu última llegada a EE.UU., con excepciones; revisa los detalles en uscis.gov o habla con un abogado"** (hecho de USCIS **verificado en el listado de USCIS "Affirmative Asylum Process" y "Questions and Answers"; no se leyó la página completa**). Se publica como dato público de USCIS y sin que nosotros digamos si te aplica o si estás a tiempo (duda E13).
  - `no-hacemos`: las 4 filas fijas + "No decidimos si debes pedir asilo ni escribimos tu declaración."
  - FAQ de 3: ¿Necesito abogado? (sí, recomendado: dónde buscarlo, lista del DOJ) · ¿Pueden escribir mi historia? (no) · ¿Pueden decirme si califico? (no).
  - 3 pasos: Llegas con tus datos · Llenamos el formulario con lo que tú nos das · Lo revisas con tu abogado o representante antes de firmar y presentar (el paso 3 recomienda, no obliga).
- **Tarjetas:** traducciones, formularios, contacto (sin otro trámite migratorio: evita insinuar caminos).
- **EN heading:** "Asylum Application (I-589)" · **accent:** "Form Help in Las Vegas" · **EN H1:** Asylum Application (I-589) Form Help in Las Vegas
- **EN title (46):** Asylum Application I-589 Form Help | Las Vegas
- **EN meta (149):** We fill out Form I-589 with what you tell us. We strongly recommend an immigration attorney or a DOJ-accredited representative. We are not attorneys.
- **EN keyword (solo hero):** asylum application form I-589

### 1.10 `/inmigracion/pasaporte-americano` ↔ `/en/immigration/us-passport`

- **ES heading:** "Pasaporte Americano" · **accent:** "en Las Vegas"
- **H1 exacto:** Pasaporte Americano en Las Vegas
- **title (42):** Pasaporte Americano en Español | Las Vegas
- **meta (149):** Te ayudamos a llenar tu solicitud de pasaporte americano (DS-11 o DS-82) y te decimos dónde presentarla, en español, en Las Vegas. No somos abogados.
- **Principal:** pasaporte americano Las Vegas
- **Secundarias:** sacar pasaporte americano; formulario DS-11 en español; renovar pasaporte americano formulario DS-82; pasaporte americano para mi hijo
- **Intención:** ciudadano estadounidense que necesita su primer pasaporte, renovarlo o reponerlo. Transaccional informativa.
- **No atacar:** pasaporte de otro país (`/pasaporte-otros-paises`); permiso de salida de menores (`/notary-public/permiso-salida-menores`); fotos de pasaporte (no las ofrecemos, duda C6); citas en consulados (`/otros/ayuda-citas`); ciudadanía (`/ciudadania-americana`).
- **Estructura:** `incluye`: DS-11 para primera vez o cuando no se puede renovar por correo, DS-82 cuando sí (**según travel.state.gov: DS-11 se presenta en persona ante un "passport acceptance facility" y no se firma hasta estar frente al agente; DS-82 se envía por correo o en línea si se cumple la elegibilidad**). El negocio **no es una passport acceptance facility** (supuesto de trabajo, **sin verificar**, duda C6: si lo fuera cambia todo el copy); por eso el copy dice "llenamos con tus datos y te decimos dónde presentarla" y **no firmamos ni presentamos nada**. Línea: "El pasaporte americano lo emite el Departamento de Estado; no somos parte del gobierno." Fila propia `no-hacemos`: "No tomamos fotos de pasaporte ni recibimos tu solicitud: se presenta en una oficina autorizada por el Departamento de Estado."
- **FAQ:** ¿DS-11 o DS-82? (explicación general de travel.state.gov: quién usa cada uno; "el Departamento de Estado lo indica en su sitio") · ¿Dónde presento mi solicitud? (passport acceptance facility; sin nombrar sedes) · ¿Qué documentos suelen pedir? (prueba de ciudadanía e identificación) · ¿Cuánto tarda? (travel.state.gov, sin cifra) · ¿Y el pasaporte de mi hijo? (los menores suelen requerir a ambos padres: **sin verificar**, se manda a travel.state.gov; sin custodias) · ¿Necesito abogado? (para dudas de ciudadanía sí)
- **EN heading:** "U.S. Passport" · **accent:** "Application Help in Las Vegas" · **EN H1:** U.S. Passport Application Help in Las Vegas
- **EN title (42):** U.S. Passport Application Help | Las Vegas
- **EN meta (148):** We help you fill out your U.S. passport application (DS-11 or DS-82) and tell you where to submit it, in Las Vegas. We are not the State Department.
- **EN keyword:** U.S. passport application help Las Vegas · **secundarias:** DS-11 form help; DS-82 renewal form help; get a U.S. passport Las Vegas; first U.S. passport application

### 1.11 `/inmigracion/pasaporte-otros-paises` ↔ `/en/immigration/foreign-passport`

- **ES heading:** "Pasaporte de tu País de Origen" · **accent:** "en Las Vegas"
- **H1 exacto:** Pasaporte de tu País de Origen en Las Vegas
- **title (42):** Pasaporte de tu País de Origen | Las Vegas
- **meta (153):** Te ayudamos con los formularios y requisitos del pasaporte de tu país de origen, que emite tu consulado, en español, en Las Vegas. No somos el consulado.
- **Principal:** pasaporte de mi país en Las Vegas
- **Secundarias:** renovar pasaporte en Las Vegas; pasaporte extranjero formularios; pasaporte para mi hijo nacido en EE.UU. (doble nacionalidad: **solo si el cliente atiende**, duda C7); requisitos de pasaporte del consulado
- **Intención:** extranjero o hijo de extranjeros que necesita el pasaporte de su país. En la práctica: renovar o sacarlo para un hijo.
- **No atacar:** pasaporte americano (`/pasaporte-americano`); **sacar la cita del consulado** (existe `/otros/ayuda-citas`, "Ayuda para sacar citas"; riesgo real de canibalización con "cita consulado Las Vegas": esta página solo la nombra en una línea con enlace cuando exista); registro civil y actas mexicanas (`/notary-public/apostillas-actas` aclara que no se hacen aquí); matrícula consular; visas y doble nacionalidad como asesoría.
- **Estructura:** `incluye`: te ayudamos a revisar los requisitos que publica tu consulado y a llenar los formularios que pide (nombre y datos de cada consulado: "según tu país"). El **pasaporte lo emite el consulado, no nosotros ni USCIS**. Sin promesas de aceptación ("cada consulado decide qué pide y cuándo atiende"). Fila propia `no-hacemos`: "No somos el consulado, no emitimos pasaportes y no sacamos citas en tu nombre aquí: la cita se pide en el consulado." (si C7 dice que sí ayudan con citas, cambia y entra a `/otros/ayuda-citas`).
- **FAQ:** ¿Dónde se saca el pasaporte de mi país? (en el consulado de tu país; no sabemos de todos) · ¿Qué documentos suelen pedir? (acta de nacimiento, identificación, prueba de nacionalidad: depende del país) · ¿Es lo mismo que un pasaporte americano? (no: enlace) · ¿Puedo sacar el de mi hijo nacido aquí? (solo si su país lo permite y el consulado lo pide: lo decide el consulado) · ¿Qué hago con la cita? (se pide en el consulado) · ¿Necesito abogado?
- **EN heading:** "Foreign Passport" · **accent:** "Form Help in Las Vegas" · **EN H1:** Foreign Passport Form Help in Las Vegas
- **EN title (38):** Foreign Passport Form Help | Las Vegas
- **EN meta (145):** We help with the forms and requirements for a passport from your home country, which your consulate issues, in Las Vegas. We are not a consulate.
- **EN keyword:** foreign passport help Las Vegas · **secundarias:** renew passport from my home country Las Vegas; consulate passport forms; passport for my child born in the U.S. from another country

### 1.12 `/inmigracion/tarjeta-social-security` ↔ `/en/immigration/social-security-card`

**Página con aviso obligatorio** de la Sección 1140 de la Social Security Act (DECISIONES §1.9). Es la única página del sitio donde se permite decir "gratis".

- **ES heading:** "Tarjeta de Social Security" · **accent:** "en Las Vegas"
- **H1 exacto:** Tarjeta de Social Security en Las Vegas
- **title (49):** Tarjeta de Social Security en Español | Las Vegas
- **meta (151):** Este trámite es gratis en el Social Security. Cobramos por ayudarte a llenar el formulario SS-5, en español, en Las Vegas. No somos el Social Security.
- **Principal:** tarjeta de Social Security Las Vegas
- **Secundarias:** sacar número de Social Security; duplicado de tarjeta de Social Security; reemplazo de tarjeta de Social Security; formulario SS-5 en español; cambio de nombre en Social Security
- **Intención:** persona con permiso de trabajo o green card recién aprobados (primera vez), o que perdió la tarjeta, o cambió de nombre. Transaccional.
- **No atacar:** **"cita en el Social Security"** (DECISIONES §4.1: gratis y no pedimos ni damos citas); ITIN (`/itin-ein/solicitar-itin`: un ITIN no es un SSN, línea con enlace); permiso de trabajo (`/permiso-trabajo`); sacar el SSN por "otros medios" (fraude: nunca).
- **Aviso obligatorio (recuadro destacado, primer elemento visible, ES y EN):** "Este trámite es gratis en el Social Security. Nosotros cobramos por ayudarte a prepararlo." (texto aprobado en DECISIONES §1.9; **el texto exacto que exige la ley y la forma en 20 CFR 498.104 no se pudo verificar**: duda E9). Repetir el aviso en el hero y en la FAQ "¿Cuánto cuesta?". Sin logo, colores ni frases que sugieran afiliación con el Social Security. **Un descargo del tipo "no estamos afiliados al gobierno" no sustituye el aviso de gratuidad** (20 CFR 498.102, como indica DECISIONES §1.9). Verificado en el sitio de la OIG de SSA (alerta del 10 de marzo de 2026): "las tarjetas nuevas y de reemplazo son gratis".
- **Estructura:** `incluye`: llenamos el SS-5 con tus datos (primera vez, duplicado o cambio de nombre: el cliente indica cuál), te decimos qué documentos pide el Social Security (lista de ssa.gov), te explicamos dónde se presenta (oficina del SSA). Línea cruzada con permiso de trabajo y residencia (DECISIONES §4.1): si recién aprobaron tu I-765 o tu green card, esta es la página. Sin imitar tarjeta del SSA ni formularios con su sello. Fila propia `no-hacemos`: "No somos el Social Security, no damos citas y no emitimos tarjetas." Frase opcional: "el Social Security limita cuántas tarjetas de reemplazo puede emitir al año y en la vida" (hecho verificado en fuentes de SSA; no se publica la cifra por ser volátil; duda E9).
- **FAQ:** ¿Es gratis en el Social Security? (el aviso, primera respuesta) · ¿Entonces por qué cobran? (preparamos el formulario y revisamos tus documentos; tú puedes hacerlo solo gratis) · ¿Qué documentos piden? · ¿Puedo pedirla en el mismo trámite del permiso o la green card? (hecho del formulario, ver E8) · ¿Sirve un ITIN en lugar del SSN? (no, son números distintos: enlace) · ¿Necesito abogado? (para dudas de elegibilidad de SSN, sí)
- **EN heading:** "Social Security Card" · **accent:** "Form Help in Las Vegas" · **EN H1:** Social Security Card Form Help in Las Vegas
- **EN title (42):** Social Security Card Form Help | Las Vegas
- **EN meta (143):** This service is free at Social Security. We charge to help you fill out Form SS-5, in Las Vegas. We are not the Social Security Administration.
- **EN aviso:** "This service is free at Social Security. We charge for helping you prepare it."
- **EN keyword:** Social Security card application help Las Vegas · **secundarias:** SS-5 form help; replacement Social Security card help; first-time Social Security card Las Vegas; name change Social Security card

### 1.13 `/inmigracion/affidavit-of-support` ↔ `/en/immigration/affidavit-of-support`

- **ES heading:** "Affidavit of Support (I-864)" · **accent:** "en Las Vegas"
- **H1 exacto:** Affidavit of Support (I-864) en Las Vegas
- **title (49):** Affidavit of Support I-864 en Español | Las Vegas
- **meta (157):** Te ayudamos a llenar el I-864 y el I-864A con tus datos para la petición de tu familiar, en español, en Las Vegas. No somos abogados ni damos asesoría legal.
- **Principal:** affidavit of support I-864 Las Vegas
- **Secundarias:** formulario I-864 en español; llenar el I-864A; patrocinar a mi familiar formulario; affidavit of support para residencia; I-864 en español
- **Intención:** patrocinador (o familiar que suma ingresos) al que USCIS o el consulado le pide el I-864. Transaccional.
- **No atacar:** **Affidavit genérico (declaración jurada)** de Notary Public (`/notary-public/affidavit`): "I-864" va en H1, title y primera línea; calificar como patrocinador y los límites de ingreso (consultar "income guidelines" de USCIS; **no los calculamos**); co-patrocinador (no conseguimos); la petición (`/peticiones-familiares`) y la residencia (`/residencia-permanente`).
- **Estructura:** `incluye`: I-864 y I-864A (contrato del familiar que suma ingresos, DECISIONES §4.2) con tus datos; documentos de ingresos y declaración de impuestos que pide el formulario. DECISIONES §4.2 dice "desde 2006 no se firma ante notary public, sino bajo pena de perjurio (28 USC 1746)": **sin verificar en las instrucciones vigentes**. En la búsqueda: la respuesta de USCIS a un comentario de 2020 sugiere la opción de declaración bajo pena de perjurio para el I-864, mientras una copia del I-864A de 2019 (AILA) dice que debe ser ante notary public. **Contradicción: el copy no afirma nada sobre notary public en ninguno de los dos y manda a las instrucciones vigentes de USCIS, hasta resolver la duda E8.** Línea de desambiguación obligatoria al inicio: "No es el affidavit común de Notary Public: el I-864 es un formulario de USCIS." Se pueden citar los límites de ingresos oficiales de USCIS **solo como "los publica USCIS" con enlace a uscis.gov, sin cifras** (cambian cada año). Fila propia `no-hacemos`: "No decidimos si calificas como patrocinador, no te conseguimos un co-patrocinador y no calculamos si tus ingresos alcanzan."
- **FAQ:** ¿Qué es el I-864? (patrocinio económico: descripción de USCIS) · ¿Y el I-864A? · ¿Se firma ante notary public? (**ver E8**: respuesta provisional "las instrucciones de USCIS dicen cómo se firma; te las mostramos") · ¿Qué documentos pide? · ¿Puedo ser patrocinador si mis ingresos no alcanzan? (asesoría: abogado) · ¿Es lo mismo que un affidavit de Notary Public? (no: enlace)
- **EN heading:** "Affidavit of Support (I-864)" · **accent:** "Form Help in Las Vegas" · **EN H1:** Affidavit of Support (I-864) Form Help in Las Vegas
- **EN title (48):** Affidavit of Support I-864 Form Help | Las Vegas
- **EN meta (126):** We help you fill out Form I-864 and I-864A with your details for your relative's petition, in Las Vegas. We are not attorneys.
- **EN keyword:** affidavit of support I-864 help Las Vegas · **secundarias:** I-864A form help; help filling out Form I-864; financial sponsor form help; I-864 sponsor paperwork

### 1.14 `/inmigracion/cartas-buena-moral` ↔ `/en/immigration/good-moral-letter`

El menú dice "Cartas de buena conducta para trámites migratorios" (duda E1: "buena conducta" ≠ "buena moral" y sugiere que las producimos). El H1 usa "buena moral" (término buscado por el avatar y el de USCIS: "good moral character").

- **ES heading:** "Cartas de Buena Moral" · **accent:** "en Las Vegas"
- **H1 exacto:** Cartas de Buena Moral en Las Vegas
- **title (44):** Cartas de Buena Moral en Español | Las Vegas
- **meta (159):** Te damos un formato para la carta de buena moral y la revisamos contigo. Quien la firma escribe lo que sabe de ti. En español, en Las Vegas. No somos abogados.
- **Principal:** carta de buena moral Las Vegas
- **Secundarias:** carta de buena conducta para inmigración; formato de carta de buena moral; carta de recomendación para ciudadanía; carta de buena moral en español
- **Intención:** quien le pidió a un amigo, empleador o líder religioso que escriba una carta para su trámite y no sabe cómo ordenarla. Transaccional informativa.
- **No atacar:** si la carta es necesaria para su trámite (asesoría: **no decimos que sea obligatoria**, duda E12); la ciudadanía (`/ciudadania-americana`); cartas de recomendación laborales o de arrendamiento (fuera de alcance); affidavit genérico (`/notary-public/affidavit`).
- **Modo seguro (sustituye lo viejo "Preparamos tu carta con los testigos que tu caso necesita"):** la carta es **un testimonio de un tercero** (quien firma). **Nosotros no escribimos el contenido ni lo sugerimos**: eso sería fabricar testimonio. Hacemos tres cosas: (1) damos un **formato** (encabezado, fecha, datos de quien escribe y su relación con el solicitante, espacio para lo que esa persona quiera contar, firma y datos de contacto); (2) **revisamos la forma** (que tenga fecha, firma, nombre completo y contacto, que esté legible; nada del contenido); (3) si la persona que firma quiere o la institución le pide su firma ante notary public, la hace con el Notary Public de la oficina (enlace a `/notary-public/`; en ES "firma ante notary public"); y la **traducción** si la carta se escribió en español (enlace a traducciones). **La persona que firma viene en persona** si hay firma ante notary public. Sin "escribimos tu carta", "te conseguimos testigos", "cartas que cumplen con USCIS" ni "le damos el texto a quien firma".
- **Estructura:** `incluye` las 3 cosas anteriores; `documentos`: identificación vigente de quien firma la carta (si es ante notary public), datos de quien pide la carta. Fila propia `no-hacemos`: "No escribimos la carta ni elegimos quién la firma: la escribe quien te conoce."
- **FAQ:** ¿Quién escribe la carta? (quien te conoce; la escribe con sus palabras) · ¿Cuántas cartas necesito? (no se responde: USCIS o tu abogado) · ¿Debe estar firmada ante notary public? (depende de quien la pide; pregúntale a quien la pide) · ¿Se puede escribir en español? (sí, pero USCIS pide traducción: enlace; verificar, E11) · ¿Pueden escribirla por mí? (no) · ¿Necesito abogado?
- **EN heading:** "Good Moral Character Letters" · **accent:** "in Las Vegas" · **EN H1:** Good Moral Character Letters in Las Vegas
- **EN title (40):** Good Moral Character Letters | Las Vegas
- **EN meta (150):** We give you a format for a good moral character letter and review it with you. The writer says what they know of you. Las Vegas. We are not attorneys.
- **EN keyword:** good moral character letter Las Vegas · **secundarias:** good moral character letter format; character reference letter for citizenship; letter of good moral character template; reference letter for immigration

### 1.15 `/inmigracion/traducciones-certificadas` ↔ `/en/immigration/certified-translations`

El menú dice "Traducciones oficiales para inmigración" (duda E1: "oficiales" sugiere sello del gobierno y es incorrecto).

- **ES heading:** "Traducciones Certificadas para Inmigración" · **accent:** "en Las Vegas"
- **H1 exacto:** Traducciones Certificadas para Inmigración en Las Vegas
- **title (51):** Traducción Certificada para Inmigración | Las Vegas
- **meta (152):** Traducción completa al inglés de tus documentos, con la certificación del traductor que USCIS pide, en español, en Las Vegas. USCIS decide si la acepta.
- **Principal:** traducción certificada para inmigración Las Vegas
- **Secundarias:** traducir acta de nacimiento para USCIS; traducción de documentos para inmigración; traducción de acta de matrimonio al inglés; traductor para USCIS cerca de mí
- **Intención:** quien debe presentar documentos en español ante USCIS y necesita traducción al inglés. Transaccional.
- **No atacar:** traducciones para DMV (`/dmv/traducciones-actas-nacimiento`, página futura) y para corte (`/corte/traducciones-corte`, futura); **apostillar** (`/notary-public/apostillas-*`: se menciona "si tu documento se apostilla primero, enlace"); documentos de otros países sin relación migratoria; "traducción jurada" y "perito traductor" (término de otros países, aquí no existe igual).
- **Qué se puede decir de "certificada"** (8 CFR 103.2(b)(3): **sin verificar en el texto de eCFR; basado en la guía de ATA y fuentes secundarias**): USCIS pide una traducción completa al inglés de todo documento en otro idioma, **acompañada de la certificación del traductor** de que la traducción está completa y es exacta y de que está capacitado para traducir de ese idioma al inglés. "Certificada" aquí significa **la certificación que firma el traductor**: no es una certificación del estado de Nevada, de un tribunal ni de USCIS (varias fuentes aclaran que USCIS no exige traductores "juramentados" ni oficiales). Es la **única página** donde "certificada/certificado" se permite en ES (y "certified/certification" en EN): ver nota técnica de tests (§9). Redacción segura: "Traducción completa con la certificación del traductor." Prohibido: "aceptada por USCIS" (el menú anterior lo decía), "traducción oficial", "válida en cualquier oficina", "entrega rápida", "certificada por el estado". Sin traducir con herramientas automáticas si el cliente pregunta: "nuestro traductor firma la certificación" depende de la duda C10 (quién traduce y firma).
- **Estructura:** `incluye`: traducción completa de actas, antecedentes, certificados y otros documentos al inglés; certificación firmada del traductor; revisión de que quede completo (sellos, notas al margen). `documentos`: copia legible del documento original (no se entrega el original), idioma de origen. Fila propia `no-hacemos`: "No garantizamos que USCIS acepte la traducción ni que el documento sirva para tu trámite."
- **FAQ:** ¿Qué es una traducción certificada para USCIS? (arriba) · ¿Debo traducir todo? (USCIS pide traducir lo que no esté en inglés; "revisa lo que te pidió USCIS") · ¿Puedo traducirlo yo? (USCIS no lo prohíbe en general, pero debe certificarlo alguien capacitado: no decimos si te conviene; **sin verificar**, E11) · ¿Se necesita apostilla antes? (depende del documento: enlace a Notary) · ¿También sirve para el DMV o la corte? (cada oficina decide; la página futura) · ¿Necesito abogado? (para dudas de qué presentar)
- **EN heading:** "Certified Translations for Immigration" · **accent:** "in Las Vegas" · **EN H1:** Certified Translations for Immigration in Las Vegas
- **EN title (50):** Certified Translations for Immigration | Las Vegas
- **EN meta (151):** Complete English translations of your documents with the translator's certification USCIS asks for, in Las Vegas. USCIS decides whether to accept them.
- **EN keyword:** certified translation for USCIS Las Vegas · **secundarias:** birth certificate translation for USCIS; certified translation of documents for immigration; Spanish to English translation for USCIS; marriage certificate translation USCIS

### 1.16 `/inmigracion/formularios-inmigracion` ↔ `/en/immigration/immigration-forms`

Hoja "otros": solo formularios que **no tienen página propia**. No es una página que explica trámites: es un catálogo corto con la regla de no-asesoría arriba.

- **ES heading:** "Formularios de Inmigración en Español" · **accent:** "en Las Vegas"
- **H1 exacto:** Formularios de Inmigración en Español en Las Vegas
- **title (49):** Formularios de Inmigración en Español | Las Vegas
- **meta (160):** Te ayudamos a llenar formularios de inmigración que no tienen página propia, con tus datos, en español, en Las Vegas. No somos abogados ni damos asesoría legal.
- **Principal:** formularios de inmigración en español Las Vegas
- **Secundarias:** llenar formularios de USCIS; ayuda con formulario de USCIS; reemplazar certificado de naturalización N-565; formulario AR-11 cambio de dirección; otros formularios migratorios
- **Intención:** persona con un formulario específico (carta de USCIS, recibo, otra categoría) que no encaja en las demás páginas. Transaccional, la más heterogénea.
- **No atacar:** todo formulario con página propia (I-130, N-400, I-821D, I-485, I-90, I-765, I-589, I-864, DS-11, SS-5: se listan solo como enlaces); "qué formulario necesito" (asesoría: **no se responde**; "te lo dice tu abogado, USCIS o el documento que recibiste"); visas, TPS, perdones (I-601), deportación, cortes de inmigración (todo abogado).
- **Estructura:** `incluye`: una lista de **ejemplos de formularios que sí llenamos** según la duda C2: p. ej. cambio de dirección (AR-11), reemplazo de certificado de naturalización (N-565), documento de viaje (I-131, **con la fila "no decidimos si te conviene viajar"**), otras solicitudes que ya tengas definidas. **Ninguno se publica hasta que el cliente confirme** (duda C2); mientras tanto la página lleva solo la lista de tarjetas que enlazan a las demás páginas y el recuadro "Si no estás seguro, habla con un abogado o representante acreditado". Fila propia `no-hacemos`: "No te decimos qué formulario te toca: lo define tu trámite, tu abogado o la carta que recibiste de USCIS."
- **FAQ:** ¿Qué formularios llenan? (lista; "si no está, llámanos") · ¿Pueden decirme qué formulario necesito? (no: regla 2) · ¿Puedo traer el formulario de otro sitio? (sí, lo revisamos) · ¿Y las cartas de USCIS (RFE)? (**no respondemos RFE**: es asesoría y plazo legal: abogado) · ¿Necesito abogado?
- **EN heading:** "Other Immigration Forms" · **accent:** "Help in Las Vegas" · **EN H1:** Other Immigration Forms Help in Las Vegas
- **EN title (40):** Other Immigration Forms Help | Las Vegas
- **EN meta (152):** We help you fill out immigration forms not covered elsewhere, with the details you give us, in Las Vegas. We are not attorneys and give no legal advice.
- **EN keyword:** immigration forms help Las Vegas (comparte intención con el pilar: aquí la principal es "USCIS forms help Las Vegas") · **secundarias:** help filling out USCIS forms; N-565 form help; AR-11 change of address form; other USCIS forms

## 2. Keywords: cómo busca el avatar (inferidas, sin volumen validado)

**Estado:** no hay datos de Keyword Planner para Inmigración (los exports cubren solo taxes). Todo está **inferido de cómo habla el avatar** (CONTENT-STRATEGY §1: coloquial, Spanglish, voz) y del nombre de los formularios en USCIS. **No hay volúmenes.** Validar antes de gastar en Ads y revisar Search Console 30 a 60 días después de publicar (duda E14).

| Patrón | Ejemplos | Qué hacer |
|---|---|---|
| Número de formulario | "I-130 en español", "N-400 formulario", "formulario I-765", "I-90 renovar green card" | En H1 y title de cada hija (convierte: el avatar copia el número de la carta o del recibo) |
| Nombre local del trámite | "petición familiar", "ciudadanía", "renovar DACA", "permiso de trabajo", "green card", "mica" (jerga) | Se usan tal cual; "mica" solo en secundarias si Search Console la confirma |
| "Arreglar papeles" y "papeles" | "arreglar mis papeles Las Vegas", "ayuda con papeles de inmigración" | **No se ataca "arreglar"**: promete resultado. Se capta con "trámites de inmigración" y la FAQ del pilar (regla 3) |
| Consultor / asesor / abogado barato | "consultor de inmigración", "abogado de inmigración barato" | **No se atacan** (regla 2). Es justo la expectativa que hay que corregir; FAQ del pilar |
| Palabras del fraude ("notario") | búsquedas con la palabra prohibida | No se atacan (NRS 240.085); FAQ del pilar sin nombrarla |
| Voz y cercanía | "dónde me ayudan con la green card cerca de mí" | Pilar e hijas con "Las Vegas", dirección y "Cómo llegar" |
| Spanglish | "affidavit of support", "green card", "work permit", "SS-5" | Se usa tal cual, con la explicación en español |
| Búsquedas de un trámite sin saber el nombre | "papel para mi esposa", "renovar mi tarjeta" | Cubierto en FAQ y "¿Cuál es tu caso?" del pilar |

**Qué se observó al revisar fuentes (WebSearch, 2026-12-03):**
- USCIS nombra los trámites por número de formulario; el avatar los repite al buscar. Confirma el patrón "número + trámite".
- En los resultados sobre DACA, los explicadores de 2026 (Forum Together, abogados) discrepan sobre si el Quinto Circuito ya permite resolver solicitudes iniciales: coherente con la decisión de no mencionar solicitudes iniciales.
- La NNA advierte que algunos estados prohíben anunciarse como "immigration consultant" o "immigration specialist" en publicidad (no se verificó para Nevada: duda E2). Por eso el sitio evita esas frases en ES y EN aunque sean muy buscadas.

## 3. Reglas legales por página

Se suman a la sección 0. "Sí" y "No" son redacción segura para el copy.

### Pilar
- Sí: "Llenamos formularios de inmigración con la información que tú nos das." "Tú decides cada respuesta." "Si no sabes qué trámite te corresponde, habla con un abogado de inmigración o un representante acreditado." Explicación de qué es el fraude de "consultores" sin nombrar la palabra prohibida.
- No: "resolvemos tu caso", "tus papeles en regla", "te decimos qué visa te conviene", "consultoría", cifras o plazos, "arreglamos tu situación".

### Petición familiar (I-130)
- Sí: descripción general de USCIS del I-130; "te ayudamos a llenar el formulario con tus datos"; "las instrucciones del formulario dicen qué prueba pide USCIS".
- No: quién puede pedir a quién, categorías de visa, "tu familiar entra en X meses", "matrimonio fácil", cualquier cosa sobre fraude.

### Ciudadanía (N-400)
- Sí: "el N-400 es el formulario que usa USCIS para la naturalización"; "USCIS publica los requisitos; léelos o consúltalos con un abogado".
- No: "te decimos si calificas", preparar para el examen o la entrevista, "ciudadanía segura", cualquier cosa sobre buena moral o antecedentes como evaluación.

### Renovación de DACA
- Sí: "te ayudamos a llenar tu renovación con tus datos"; "USCIS decide cada caso"; "revisa la ventana de envío vigente en uscis.gov".
- No: "renovamos tu DACA a tiempo" (menú actual: duda E1), "tu DACA está garantizado", "solicitudes iniciales", afirmaciones sobre el estado del programa ni sobre litigios, plazos exactos sin fuente, viajes.
- **Verificado:** USCIS recomendó en un boletín enviar la renovación entre 150 y 120 días antes del vencimiento; presentarla antes de 150 días no acelera la decisión. **Sin verificar en la página vigente de uscis.gov.** El estado de las solicitudes iniciales y del litigio de Texas: fuentes contradictorias en la búsqueda; el sitio no depende de esto.

### Solicitud de residencia permanente
- Sí: "el I-485 es el formulario que se usa para pedir la residencia desde EE.UU. (ajuste de estatus)"; "te ayudamos a llenarlo con tus datos".
- No: "te decimos si puedes ajustar tu estatus", "consular o ajuste: cuál te conviene", "tu green card en X meses", "arreglamos tu residencia".

### Renovación de residencia (I-90)
- Sí: "el I-90 sirve para renovar o reemplazar la tarjeta de 10 años"; "el plazo oficial de USCIS es hasta 6 meses antes de que venza"; "la tarjeta de 2 años (residencia condicional) tiene otro trámite (I-751, 90 días antes)".
- No: "tu tarjeta vencida sigue valiendo X meses" (el valor de la extensión cambia, E7), "puedes viajar con el recibo", "no hace falta hacer nada".

### Solicitud de permiso de trabajo (I-765)
- Sí: "el I-765 sirve para pedir un permiso de trabajo (EAD)"; "la categoría la indica tu documento y las instrucciones del formulario; si tienes dudas, un abogado". "En el formulario puedes pedir tu Social Security" (E8).
- No: elegir categoría por el cliente, "tienes derecho a trabajar", "ya puedes trabajar mientras esperas", tomar la foto del pasaporte (no ofrecemos fotos).

### Renovación de permiso de trabajo (I-765)
- Sí: "plazo oficial: hasta 6 meses antes de que venza"; "USCIS dejó de extender automáticamente muchos permisos que se renuevan: pídelo cuanto antes" (sin fecha ni cifra de días).
- No: "tu permiso se extiende solo", "puedes seguir trabajando 540 días" (regla anterior, ya no vale para renovaciones nuevas: **fuente: Federal Register; sin verificar el texto final**), "no hace falta renovar".

### Asilo (I-589)
- Sí: "llenamos el formulario con la información que tú nos das"; "te recomendamos fuertemente un abogado de inmigración o un representante acreditado por el Departamento de Justicia"; "USCIS indica que normalmente hay un plazo de un año desde tu última llegada, con excepciones" (**solo si E13 lo verifica**).
- No: escribir o mejorar la declaración, "calificas para asilo", "te ayudamos a ganar", "asilo político" como servicio, "tarjeta de trabajo por asilo", tarifas.

### Pasaporte americano
- Sí: "llenamos tu formulario DS-11 o DS-82 con tus datos"; "el DS-11 se presenta en persona en una oficina autorizada y no se firma hasta estar frente al agente"; "el Departamento de Estado emite el pasaporte".
- No: "somos una oficina autorizada" (no es verdad hasta C6), "recibimos tu solicitud", "tomamos tus fotos de pasaporte", plazos o tarifas, cualquier cosa sobre custodia o doble nacionalidad.

### Pasaporte de otros países
- Sí: "el pasaporte lo emite tu consulado"; "te ayudamos a reunir los requisitos que publica tu consulado y a llenar los formularios"; "cada consulado decide".
- No: "sacamos tu pasaporte mexicano", "entregamos más rápido", prometer cita, tarifas, nombrar consulados específicos sin verificar sus requisitos.

### Tarjeta de Social Security
- **Obligatorio:** el aviso de gratuidad (§1.12 y DECISIONES §1.9) en recuadro visible, en el hero y en la FAQ.
- Sí: "te ayudamos a llenar el SS-5 y a reunir los documentos"; "el trámite en el Social Security es gratis".
- No: logo, colores o texto que sugieran afiliación con el Social Security, "cita con el Social Security", "te la conseguimos", "tu número en X días", cualquier cosa sobre cómo obtener un SSN sin elegibilidad.

### Affidavit of Support (I-864)
- Sí: "el I-864 es un formulario de USCIS en el que el patrocinador se compromete a mantener económicamente a su familiar"; "te ayudamos a llenar el I-864 y el I-864A con tus datos"; "los límites de ingresos los publica USCIS" (sin cifras).
- No: "te decimos si calificas como patrocinador", "te conseguimos un co-patrocinador", "te aseguramos que lo aprueben", afirmar "no necesita notary public" (E8), mezclarlo con el affidavit genérico.

### Cartas de buena moral
- Sí: "te damos un formato y revisamos que la carta esté completa (fecha, firma, datos)"; "quien te conoce escribe con sus palabras"; "si quieres, firma ante notary public de quien firma".
- No: "escribimos tu carta", "cartas que USCIS aprueba", "te conseguimos testigos", sugerir qué decir, "cuántas cartas necesitas", "obligatoria".

### Traducciones certificadas
- Sí: "traducción completa al inglés con la certificación del traductor"; "USCIS pide traducción completa y la certificación del traductor"; "USCIS decide si la acepta".
- No: "aceptada por USCIS", "traducción oficial", "válida en todas las oficinas", "certificada por el estado", "entrega rápida", traducir con una herramienta automática y presentarla como certificada.

### Otros formularios
- Sí: lista de ejemplos confirmada por el cliente; "te ayudamos a llenar el formulario que ya tienes".
- No: decir qué formulario necesita, hablar de visas, perdones, deportación, cortes, RFE o apelaciones.

## 4. Bloque fijo "Lo que no hacemos" (Inmigración)

Equivalente a DECISIONES §1.12 y al §4 del mapa de Notary. **Mismo texto, mismo orden, en las 16 páginas**, ES y EN. Título "Lo que no hacemos" (pilar) o "Lo que no cubre" (hijas: sigue lo que hace la prueba `noCubreTitle`: "What we don't do" en el pilar EN y "What's not covered" en hijas EN), intro "Preferimos que lo sepas desde el inicio." Cada página puede sumar **una fila propia al final** (indicada en cada página de §1); estas cuatro no cambian:

**ES (`NO_CUBRE_INMIGRACION`)**
1. No somos abogados ni damos asesoría legal.
2. No decidimos qué trámite o formulario te corresponde ni si calificas.
3. No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.
4. No prometemos resultados, tiempos ni que te aprueben el trámite.

**EN (`NO_CUBRE_INMIGRACION_EN`)**
1. We are not attorneys and do not give legal advice.
2. We do not decide which process or form is right for you, or whether you qualify.
3. We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.
4. We do not promise results, timelines or that your application will be approved.

Notas:
- La 1 es la fórmula literal de DECISIONES §1.12 y cubre el aviso NRS 240A.150 dentro de la página (la forma literal de la Secretaría de Estado sigue en duda: pregunta 15).
- La 2 resume lo que más busca el avatar y no podemos dar ("¿qué me conviene?"). Si el cliente afirma que sí orientan, **no se cambia sin abogado**: es la línea entre preparar formularios y asesorar.
- La 3 evita el "te acompañamos a USCIS" y cubre entrevistas, consulados y cortes de inmigración (8 CFR 292.1: representar es de abogados y acreditados).
- La 4 está pensada para pasar la prueba de "garantizamos": usa "prometemos", no "garantizamos" (el test prohíbe la palabra, aun en negativa).
- Las 4 se escriben como constantes en `src/test/service-page.ts` (`NO_CUBRE_INMIGRACION`, `NO_CUBRE_INMIGRACION_EN`) igual que `NO_CUBRE_NOTARY`.
- Filas propias sugeridas (una por página): ver cada página en §1.

## 5. Interlinking (3 tarjetas por página)

Todas las páginas de Inmigración se construyen en la misma tanda, así que se pueden enlazar entre sí; `check-links` verifica que cada `href` exista. Las páginas de DMV, Negocio, Real Estate, Corte y Otros **no existen**: si se nombran van en texto sin enlace. Para EN: usar el mapa de slugs (último renglón del bloque).

Mapa de slugs ES ↔ EN: peticiones-familiares ↔ family-petitions · ciudadania-americana ↔ us-citizenship · renovacion-daca ↔ daca-renewal · residencia-permanente ↔ permanent-residency · renovacion-residencia ↔ residency-renewal · permiso-trabajo ↔ work-permit · renovacion-permiso-trabajo ↔ work-permit-renewal · asilo ↔ asylum · pasaporte-americano ↔ us-passport · pasaporte-otros-paises ↔ foreign-passport · tarjeta-social-security ↔ social-security-card · affidavit-of-support ↔ affidavit-of-support · cartas-buena-moral ↔ good-moral-letter · traducciones-certificadas ↔ certified-translations · formularios-inmigracion ↔ immigration-forms. Notary: `/notary-public/…` ↔ `/en/notary-public/…` con los slugs de `routes.ts` (affidavit ↔ affidavit, apostillas-actas ↔ apostille-birth-certificate, apostillas-documentos ↔ apostille-documents, permiso-salida-menores ↔ minor-travel-permit). ITIN: `/itin-ein/solicitar-itin` ↔ `/en/itin-ein/itin-application`. IRS: `/irs/transcripciones` ↔ `/en/irs/irs-transcripts`.

| Página (`/inmigracion/…`) | Tarjeta 1 | Tarjeta 2 | Tarjeta 3 |
|---|---|---|---|
| `/` (pilar) | `peticiones-familiares` | `residencia-permanente` | `ciudadania-americana` |
| `peticiones-familiares` | `affidavit-of-support` | `residencia-permanente` | `traducciones-certificadas` |
| `ciudadania-americana` | `pasaporte-americano` | `cartas-buena-moral` | `traducciones-certificadas` |
| `renovacion-daca` | `renovacion-permiso-trabajo` | `tarjeta-social-security` | `traducciones-certificadas` |
| `residencia-permanente` | `affidavit-of-support` | `peticiones-familiares` | `tarjeta-social-security` |
| `renovacion-residencia` | `residencia-permanente` (desambiguación) | `ciudadania-americana` | `formularios-inmigracion` |
| `permiso-trabajo` | `tarjeta-social-security` | `renovacion-permiso-trabajo` (desambiguación) | `/itin-ein/solicitar-itin` (desambiguación: el ITIN no autoriza a trabajar) |
| `renovacion-permiso-trabajo` | `permiso-trabajo` (desambiguación) | `renovacion-daca` | `tarjeta-social-security` |
| `asilo` (noindex) | `traducciones-certificadas` | `formularios-inmigracion` | `/contacto` |
| `pasaporte-americano` | `ciudadania-americana` | `pasaporte-otros-paises` (desambiguación) | `/notary-public/permiso-salida-menores` |
| `pasaporte-otros-paises` | `pasaporte-americano` (desambiguación) | `/notary-public/apostillas-actas` | `traducciones-certificadas` |
| `tarjeta-social-security` | `permiso-trabajo` | `residencia-permanente` | `/itin-ein/solicitar-itin` (desambiguación) |
| `affidavit-of-support` | `peticiones-familiares` | `residencia-permanente` | `/notary-public/affidavit` (desambiguación) |
| `cartas-buena-moral` | `ciudadania-americana` | `traducciones-certificadas` | `/notary-public/` |
| `traducciones-certificadas` | `/notary-public/apostillas-actas` | `peticiones-familiares` | `ciudadania-americana` |
| `formularios-inmigracion` | `residencia-permanente` | `ciudadania-americana` | `/contacto` |

Reglas de enlace:
- **Social Security ↔ permiso de trabajo y residencia** (DECISIONES §4.1): `tarjeta-social-security` enlaza a los dos y ambos enlazan de vuelta en el cuerpo (no solo por tarjeta), con la frase "puedes pedirla en el mismo trámite".
- **Affidavit of Support ↔ Notary `/affidavit`:** línea en las dos. La de Notary ya tiene un `TODO` con el `href` listo (duda E17): ahora que existe la de inmigración, hay que activar el enlace en `src/data/notary-public/affidavit.ts` (ES y EN).
- **Traducciones ↔ apostillas de Notary:** tarjeta y una línea "Si tu documento se apostilla en Nevada antes de traducirlo, mira Apostilla de acta de nacimiento".
- **Desambiguaciones** (cada una con su línea en el cuerpo): residencia ↔ renovación de residencia, permiso ↔ renovación de permiso, DACA ↔ renovación de permiso, pasaporte americano ↔ pasaporte de otros países, affidavit of support ↔ Affidavit de Notary.
- **Pilar:** enlaza a las 15 hijas por el grupo `servicios`. No enlaza `/contacto` ni `/nosotros` en tarjetas.
- **ITIN:** solo desde permiso de trabajo y Social Security, donde aclara que un ITIN no es un SSN ni autoriza a trabajar (hecho público del IRS; **sin verificar texto exacto**, ya aparece en las páginas de ITIN-EIN).
- **Taxes e IRS:** el I-864 pide declaraciones de impuestos y transcripciones: una línea en `affidavit-of-support` con enlace a `/irs/transcripciones` (EN: `/en/irs/irs-transcripts`), **sin tarjeta** (para no desbordar las tres).
- Anchors descriptivos ("Renovación de permiso de trabajo"), no "haz clic aquí".

## 6. Imágenes disponibles y uso propuesto

Revisadas con Read el 2026-12-03. `ServiceHero` muestra la imagen en 4:5 en desktop y 240 a 320 px de alto en mobile.

| Archivo | Qué se ve | Alt propuesto (verdadero) | Uso |
|---|---|---|---|
| `megamenu/datamultiservices-inmigracion-tramites` | Mesa de madera con carpeta acordeón de pestañas de colores, pilas de formularios con texto borroso, una mano escribiendo con bolígrafo en una hoja, fotos impresas pequeñas (con rostros diminutos) en un sobre manila y dos libretas vino | "Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino" | Hero de las hijas de "Trámites Migratorios" (8) y del pilar. **Aviso:** las fotos pequeñas del sobre muestran rostros; no usarla en recortes que los agranden |
| `megamenu/datamultiservices-inmigracion-documentos` | Mesa pequeña con dos pasaportes azul oscuro genéricos (sin escudo legible), un diccionario, dos hojas de texto, un bolígrafo y una maleta vino abierta con ropa; manos sobre un papel | "Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta" | Hero de las hijas de "Documentos y Apoyo Migratorio" (7). Encaja con pasaportes, traducciones y cartas |
| `office/datamultiservices-asesora-oficina` | Asesora sonriendo en su escritorio | "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" | `features.image` del pilar y de las hijas (ya usado en Notary y IRS) |
| `office/datamultiservices-fachada-las-vegas` | Fachada de la oficina | "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" | Visita (`VisitCard`/tarjeta) en el pilar |
| `faq/datamultiservices-preguntas-frecuentes-las-vegas` | Asesora con tableta sobre fondo vino | "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" | `faq.image` de todas |
| `banners/*-notary-public-las-vegas-3*` | Personas generadas con IA en una oficina notarial | — | **No usar** en Inmigración: asocia el fraude de "notario" con migración |

Reparto mínimo ahora:

| Página | Hero | `related.cards[].image` |
|---|---|---|
| Pilar | `megamenu/inmigracion-tramites` | cada tarjeta según su bloque (`tramites` o `documentos`) |
| Hijas "Trámites Migratorios" (peticiones, ciudadanía, DACA, residencia, ren-residencia, permiso, ren-permiso, asilo) | `megamenu/inmigracion-tramites` | las tarjetas relacionadas usan la imagen de su carpeta (cada una apunta a otra hija: su hero) |
| Hijas "Documentos y Apoyo" (pasaporte americano, otros países, SS, I-864, buena moral, traducciones, formularios) | `megamenu/inmigracion-documentos` | igual |

**Problema (duda E15):** la misma imagen de hero repetida en 8 y 7 páginas hermanas, igual que se criticó en las hijas de Taxes y en Notary. Heroes propios a generar después, sin caras, sin logos de USCIS ni del gobierno, sin tarjetas oficiales imitadas, una línea de idea cada uno:

1. **Pilar:** el hero actual con una vista más abierta (carpeta de pestañas, formularios, libreta vino), sin fotos con rostros.
2. **Petición familiar:** mesa de cocina con un formulario y dos tazas de café, un portarretratos de espaldas.
3. **Ciudadanía:** libro de estudio abierto con tarjetas de repaso y un lápiz; una mano. Sin bandera ni sellos oficiales.
4. **DACA:** calendario de pared con una fecha marcada y un sobre sobre el escritorio.
5. **Residencia:** llaves de casa con llavero y un sobre manila cerrado sobre una mesa; **sin tarjeta verde reconocible**.
6. **Renovación de residencia:** calendario con un círculo vino sobre una fecha y un sobre manila abierto.
7. **Permiso de trabajo:** guantes de trabajo y un casco sobre una carpeta (el trabajador sin cara).
8. **Renovación de permiso:** reloj de pared o de mesa, guantes de trabajo y un calendario.
9. **Asilo:** carpeta cerrada sobre una mesa junto a una ventana con luz suave; una mano. Sobrio.
10. **Pasaporte americano:** pasaporte azul oscuro genérico cerrado **sin escudo legible** junto a un bolígrafo y un formulario.
11. **Pasaporte otros países:** dos pasaportes genéricos de colores distintos, sin escudos, sobre un mapa plegado.
12. **Social Security:** formulario con un bolígrafo y un sobre; **nunca una tarjeta que imite la del Social Security** (Sección 1140) ni su logo.
13. **Affidavit of Support:** calculadora, talones de pago borrosos y una carpeta.
14. **Cartas de buena moral:** una mano escribiendo una carta a mano con pluma fuente, sobre y hoja en blanco.
15. **Traducciones:** diccionario bilingüe y dos hojas lado a lado (una en español y una en inglés, con texto borroso), una laptop cerrada.
16. **Formularios:** archivador de pestañas de colores y resaltador.

## 7. Datos de metadata resumidos

Todos los title cumplen ≤60 y toda meta ≤160 (la de `formularios-inmigracion` ES tiene 160 exactos). Si el copy final retoca algo, volver a contar.

| URL ES | H1 exacto ES | title | meta | URL EN | H1 EN | title | meta |
|---|---|---|---|---|---|---|---|
| `/inmigracion/` | Trámites de Inmigración en Español en Las Vegas | 46 | 158 | `/en/immigration/` | Immigration Form Preparation in Las Vegas | 53 | 154 |
| `/inmigracion/peticiones-familiares` | Petición Familiar (I-130) en Las Vegas | 46 | 145 | `/en/immigration/family-petitions` | Family Petition (I-130) Form Help in Las Vegas | 43 | 129 |
| `/inmigracion/ciudadania-americana` | Solicitud de Ciudadanía Americana (N-400) en Las Vegas | 38 | 148 | `/en/immigration/us-citizenship` | U.S. Citizenship (N-400) Form Help in Las Vegas | 44 | 143 |
| `/inmigracion/renovacion-daca` | Renovación de DACA en Las Vegas | 41 | 150 | `/en/immigration/daca-renewal` | DACA Renewal Form Help in Las Vegas | 34 | 135 |
| `/inmigracion/residencia-permanente` | Solicitud de Residencia Permanente (Green Card) en Las Vegas | 46 | 150 | `/en/immigration/permanent-residency` | Green Card Application Form Help in Las Vegas | 44 | 142 |
| `/inmigracion/renovacion-residencia` | Renovación de Residencia Permanente (I-90) en Las Vegas | 46 | 136 | `/en/immigration/residency-renewal` | Green Card Renewal (I-90) Form Help in Las Vegas | 45 | 133 |
| `/inmigracion/permiso-trabajo` | Solicitud de Permiso de Trabajo (I-765) en Las Vegas | 47 | 144 | `/en/immigration/work-permit` | Work Permit (I-765) Form Help in Las Vegas | 45 | 149 |
| `/inmigracion/renovacion-permiso-trabajo` | Renovación de Permiso de Trabajo (I-765) en Las Vegas | 49 | 159 | `/en/immigration/work-permit-renewal` | Work Permit Renewal (I-765) Form Help in Las Vegas | 47 | 138 |
| `/inmigracion/asilo` (noindex) | Solicitud de Asilo (I-589) en Las Vegas | 36 | 144 | `/en/immigration/asylum` (noindex) | Asylum Application (I-589) Form Help in Las Vegas | 46 | 149 |
| `/inmigracion/pasaporte-americano` | Pasaporte Americano en Las Vegas | 42 | 149 | `/en/immigration/us-passport` | U.S. Passport Application Help in Las Vegas | 42 | 148 |
| `/inmigracion/pasaporte-otros-paises` | Pasaporte de tu País de Origen en Las Vegas | 42 | 153 | `/en/immigration/foreign-passport` | Foreign Passport Form Help in Las Vegas | 38 | 145 |
| `/inmigracion/tarjeta-social-security` | Tarjeta de Social Security en Las Vegas | 49 | 151 | `/en/immigration/social-security-card` | Social Security Card Form Help in Las Vegas | 42 | 143 |
| `/inmigracion/affidavit-of-support` | Affidavit of Support (I-864) en Las Vegas | 49 | 157 | `/en/immigration/affidavit-of-support` | Affidavit of Support (I-864) Form Help in Las Vegas | 48 | 126 |
| `/inmigracion/cartas-buena-moral` | Cartas de Buena Moral en Las Vegas | 44 | 159 | `/en/immigration/good-moral-letter` | Good Moral Character Letters in Las Vegas | 40 | 150 |
| `/inmigracion/traducciones-certificadas` | Traducciones Certificadas para Inmigración en Las Vegas | 51 | 152 | `/en/immigration/certified-translations` | Certified Translations for Immigration in Las Vegas | 50 | 151 |
| `/inmigracion/formularios-inmigracion` | Formularios de Inmigración en Español en Las Vegas | 49 | 160 | `/en/immigration/immigration-forms` | Other Immigration Forms Help in Las Vegas | 40 | 152 |

(La meta ES de `asilo` es la nueva de 144 caracteres; la meta EN de `permiso-trabajo` es la de 149; la EN de `asilo` es la de 149.)

## 8. Fuentes consultadas y estado de verificación

Búsquedas hechas el 2026-12-03 con WebSearch. **No pude abrir las páginas oficiales completas** (la herramienta devuelve solo resúmenes y listas de resultados, sin leer el texto de leg.state.nv.us, ecfr.gov ni uscis.gov): todo lo que dice "sin verificar" quedó sin confirmar en el texto oficial y se mapea a una duda E.

**Verificado en el resumen oficial o en varias fuentes coincidentes:**
- **NRS 240A.150 (aviso en publicidad):** fórmula "I AM NOT AN ATTORNEY IN THE STATE OF NEVADA. I AM NOT LICENSED TO GIVE LEGAL ADVICE OR LEGAL REPRESENTATION.", mismo idioma del anuncio y tamaño visible, agregada por SB 349 (2023). Fuente: resumen de la NNA ([nationalnotary.org](https://nationalnotary.org/knowledge-center/news/law-updates/nv-senate-bill-349)) y listado de NRS 240A en leg.state.nv.us (revisión 15 de abril de 2026).
- **Nevada trata a los preparadores de formularios migratorios como Document Preparation Services**, con registro y fianza ([nationalnotary.org/immigration/bonds/nevada](https://www.nationalnotary.org/immigration/bonds/nevada), Secretaría de Estado). La NNA cita una fianza de $50,000; DECISIONES §1.8 cita $25,000: **discrepancia**, duda E3.
- **NRS 240A.030:** define el servicio como asistencia a cambio de pago en un asunto legal, incluida la preparación o presentación de formularios ante una agencia, con exclusión de abogados y representantes acreditados de inmigración: **texto exacto sin verificar**.
- **La Fiscalía General de Nevada** advirtió en 2018 sobre estafas de "notarios" ([ag.nv.gov](https://ag.nv.gov/News/PR/2018/Attorney_General_Laxalt_Warns_Against_Notario_Scams)); no se leyó el contenido.
- **Pasaporte americano (travel.state.gov):** DS-11 en persona ante un agente de aceptación; DS-82 por correo o en línea si se es elegible; las instalaciones de aceptación reciben DS-11, no DS-82 ([travel.state.gov](https://travel.state.gov/en/passports/apply/adults.html)). Que el negocio no es instalación de aceptación: **supuesto, sin verificar**.
- **Social Security:** la OIG de SSA confirma el 10 de marzo de 2026 que las tarjetas nuevas y de reemplazo son gratis ([oig.ssa.gov](https://oig.ssa.gov/scam-alerts/2026-03-10-ssa-provides-new-and-replacement-social-security-cards-for-free/)); la Sección 1140 prohíbe sugerir afiliación y un descargo de afiliación no cura una infracción ([oig.ssa.gov](https://oig.ssa.gov/fraud-reporting/consumer-protection-section-1140/)). Límites de reemplazo (3 por año, 10 en la vida; el cambio de nombre no cuenta): fuentes de SSA/POMS. **El texto exacto del aviso de gratuidad y su forma: sin verificar** (20 CFR 498.104, DECISIONES cita 498.102).
- **Permiso de trabajo (EAD):** el 30 de octubre de 2025 DHS publicó una regla provisional que quita la extensión automática para las renovaciones presentadas desde esa fecha ([Federal Register](https://www.federalregister.gov/documents/2025/10/30/2025-19702/removal-of-the-automatic-extension-of-employment-authorization-documents)). Otro resultado de Federal Register con fecha 14 de octubre de 2026 parece la regla final ([Federal Register](https://www.federalregister.gov/documents/2026/10/14/2026-20955/removal-of-automatic-extensions-for-certain-employment-authorization-documents)): **solo se vieron los títulos**. El plazo de 6 meses/180 días: DECISIONES lo cita de USCIS; en la búsqueda solo apareció en un despacho de abogados, **sin verificar** en USCIS.
- **Green card (I-90):** la tarjeta de 10 años se renueva a 6 meses o menos del vencimiento (USCIS, versiones archivadas); la tarjeta de 2 años (condicional) usa el I-751 desde 90 días antes y no el I-90 (varias fuentes secundarias). USCIS tiene un aviso sobre una extensión de validez a 36 meses para quienes presentan el I-90: **fecha y vigencia sin verificar**, no se publica.
- **DACA:** un boletín de USCIS recomienda enviar la renovación entre 150 y 120 días antes del vencimiento; USCIS dice que enviarla antes no acelera la decisión ([govdelivery de USCIS](https://content.govdelivery.com/accounts/USDHSCIS/bulletins/3951e87), vista parcial). El estado de las solicitudes iniciales y del Quinto Circuito: fuentes contradictorias (Forum Together, CRS, estudios jurídicos de 2026): **el sitio no depende de esto**.
- **Asilo:** USCIS dice que el I-589 se presenta normalmente dentro del primer año de la última llegada, con excepciones ([USCIS: Affirmative Asylum Process](https://uscis.gov/humanitarian/refugees-and-asylum/asylum/the-affirmative-asylum-process), vista de resultados). **Sin verificar** el texto completo ni si hoy hay una tarifa de presentación (no se menciona ninguna: la página antigua decía que no había; puede haber cambiado).
- **Traducciones:** requisito de traducción completa y certificación del traductor ([ATA](https://www.atanet.org/client-assistance/blog-uscis-certified-translation), fuentes secundarias). 8 CFR 103.2(b)(3): **sin verificar en eCFR**.
- **Preparador de formularios:** USCIS pide a quien ayuda a llenar un formulario sus datos, firma y fecha, y el solicitante firma una declaración sobre el preparador (verificado en descripciones de las instrucciones del N-400; **en cada formulario cambia el texto**).
- **Quien puede dar asesoría migratoria:** abogados y representantes acreditados; "notario" no es abogado en EE.UU. (guías de estados y de USCIS "Avoid Scams"; **8 CFR 292.1 y 1003.102: sin verificar en eCFR**). La NNA indica que "la ayuda federal se limita a completar espacios en blanco de formularios impresos por una tarifa nominal": **fuente secundaria, sin verificar**; si es cierto, afecta cómo se presenta el precio (duda E4).

**No encontrado / sin verificar** (pendiente de revisión en la fuente oficial): texto actual de NRS 240A.240 (en una versión antigua, según un resumen, incluye prohibición de ciertos términos en publicidad, entre ellos "notary public", cuando impliquen licencia de abogado), si Nevada restringe "immigration consultant" o "immigration specialist" en publicidad, firma ante notary public del I-864 y del I-864A, texto de 20 CFR 498.104.

**Referencias de estructura:** `DECISIONES-NEGOCIO.md` §1.1, §1.2, §1.8, §1.9, §1.12, §4, §5, §6, §7; `reference-md/CONTENT-STRATEGY.md` (perfil del avatar, árbol, metas de Inmigración); `src/data/service-page.ts`, `src/data/notary-public/index.ts` y `power-of-attorney.ts`; `Navbar.astro` líneas 143-170 (ES) y 356-383 (EN); `src/test/service-page.ts` y `service-page-en.ts`; `src/components/Breadcrumb.astro`.

## 9. Notas técnicas para quien implemente

1. **Breadcrumb:** el mapa de categorías de `Breadcrumb.astro` usa la clave `inmigracion` en ES y EN, pero el segmento real de la URL EN es `immigration`. Quitando `/en`, el primer segmento es `immigration` y no coincide con ninguna clave: no hay miga de categoría. Al implementar, agregar la entrada `immigration: { label: 'Immigration', url: '/en/immigration/' }` en el mapa EN (o cambiar la clave). Mismo patrón que `business` y `real-estate` en EN.
2. **`routes.ts`:** no hay entradas de Inmigración. Agregar las 16 con `enBuilt: true` (pilar con barra final, hijas sin). Sin eso no salen `hreflang` ni el switch de idioma.
3. **Tests de vocabulario:** `expectServicePageBasics` rechaza `certificad` fuera de "copia certificada" (ES) y `certifi` fuera de "birth/marriage certificate" y "certified copy" (EN). Las páginas con "Traducciones certificadas" necesitan una excepción por página, como `allowNotary` en EN (opción nueva, p. ej. `allowCertified`), tanto para el H1, title y meta como para el texto. También rechaza "garantizamos/guarantee": por eso el bloque usa "prometemos".
4. **Bloque fijo:** agregar `NO_CUBRE_INMIGRACION` y `NO_CUBRE_INMIGRACION_EN` en `src/test/service-page.ts` y pasarlos con `noCubreTexts` a `describeEnServicePages()` (un `_inmigracion-en.test.ts`).
5. **`noindex` de `asilo`:** `ServiceLayout` ya acepta `robots: 'noindex,follow'` (ver `ServiceLayout.test.ts`), pero `ServicePageContent` no tiene el campo. Opciones: campo opcional `robots` en el tipo o una prop de `ServicePage`. Además hay que confirmar que `@astrojs/sitemap` filtra las URLs con `noindex` (hoy se filtra por `enBuilt` en `routes.ts`): si no, `asilo` aparecería en el sitemap (duda E16).
6. **Aviso de Social Security:** el aviso necesita un recuadro visible y con letra que resalte (DECISIONES §1.9). Hoy los grupos de `includes` no tienen estilo de recuadro; implementar como un grupo con `tone: 'include'` y la frase como `intro`, o extender `IncludesNav`/`ServiceHero` con un campo de aviso (decisión de implementación).
7. **Pilar:** `layout="pillar"` con los dos bloques en `servicios`; `itemList` desde esos bloques. Sin `VisitCard` repetido en las hijas si no aporta.
8. **Menú:** el menú es sección aprobada y no se tocó. Las descripciones que chocan con las reglas están en la duda E1.
9. **Orden sugerido de escritura:** pilar → formularios que más se buscan (I-130, N-400, I-90, I-765) → documentos (SS, I-864, pasaportes) → traducciones, buena moral y asilo (últimas por riesgo).
