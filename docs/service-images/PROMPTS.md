# Prompts de imágenes hero de las páginas de servicio

Una imagen propia para el hero de cada página hija que hoy repite la foto del
megamenú. Las páginas "dueñas" de una subcategoría se quedan con la imagen del
megamenú (`/taxes/declaracion-personal` → `taxes-personales`,
`/taxes/declaracion-negocio` → `taxes-negocio`). FeatureGrid y FAQ siguen con
las fotos reales de la oficina: no se reemplazan con IA.

Hereda todas las reglas y lecciones de `docs/megamenu-images/PROMPTS.md`
(sin caras, manos variadas, sin sellos de gobierno, Pinterest solo para
ideas). Aquí solo va lo que cambia. **Sin objeto vino:** en los heroes no se
pide ningún acento de color de marca (decidido 2026-12-02).

## Diferencia clave con el megamenú: el encuadre

`ServiceHero` muestra la imagen de dos formas:

| Pantalla | Caja | Qué se ve |
|---|---|---|
| Mobile (<640px) | ancho completo × **240px** | franja apaisada (~1.5:1) |
| Tablet (640–989px) | ancho completo × **320px** | franja apaisada (~2.5:1) |
| Desktop (≥990px) | **4:5** vertical, hasta 34rem de alto | imagen completa |

Por eso la acción principal va en la **franja central horizontal, entre el 30%
y el 70% del alto**, y dentro del 70% central del ancho. Arriba y abajo, solo
fondo que se pueda recortar. Si la escena queda un poco alta o baja, no
regenerar: se ajusta con la prop `imagePosition` de `ServiceHero`
(p. ej. `object-[50%_40%]`).

## Especificaciones

| | |
|---|---|
| Herramienta | Higgsfield → Image → **Nano Banana Pro** |
| Proporción | **4:5** vertical |
| Calidad | La máxima |
| Variantes | 4 por prompt, elegir una |
| Canva | Solo retoques (borrar un texto o artefacto). Exportar **PNG, tamaño completo**, sin comprimir |
| Formato entregado | PNG original: una sola compresión, la del script |
| Salida en el repo | `src/assets/images/<grupo>/datamultiservices-<grupo>-<clave>-las-vegas.webp`, 1080×1350 |
| Proceso | `node scripts/build-service-images.mjs taxes <carpetaFuente>` |

En la carpeta fuente cada archivo se llama como su **clave** (p. ej.
`extension.png`). Las referencias se guardan como `<clave>-refe.*` (el script
las ignora). Los PNG no se commitean.

**Franjas de relleno (2026-12-02):** `enmiendas` y `formularios-1099` llegaron
como foto apaisada rellenada a 4:5 con franjas arriba y abajo (una
desenfocada, otra lisa y otra con una imagen ajena). Antes de entregar, mirar
los bordes superior e inferior. Se resolvieron con `CROPS` sin regenerar.

**Recorte:** si el sujeto sale chico, agregar `'<grupo>/<clave>'` a `CROPS` en
`scripts/build-service-images.mjs`.

**Correcciones:** editar la imagen elegida (no regenerar), un cambio o dos por
vez: `Edit the base image. Keep everything exactly as it is. Change only: …`

## Cómo armar cada prompt

**1. Imagen de referencia:** subir `taxes-personales.png` y empezar con:

```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.
```

**2. La escena** (abajo, una por clave).

**3. Bloque de estilo hero** (al final, siempre igual; respecto al megamenú,
no lleva el acento vino y agrega la composición en franja central):

```
Style: photorealistic editorial photo, warm natural light with natural contrast
and soft shadows, warm color grading, real-life and unstaged feeling. Warm
color palette. Composition: keep the main action inside the central horizontal band, between
30% and 70% of the image height, and within the central 70% of the width. The
top and bottom quarters must be calm, simple background that can be cropped.
The photo must fill the whole 4:5 frame: no borders, no blurred or extended
bands, no second image. No faces. Papers and screens show only blurred,
unreadable text: no logos, no seals, no emblems, no form numbers. No
watermarks. Vertical 4:5, high resolution.
```
(La frase "The photo must fill the whole 4:5 frame…" se agregó después de las
franjas de relleno de `enmiendas` y `formularios-1099`.)

## Manos

Distintas de las 14 del megamenú (ver su tabla) y entre sí.

| Clave | Manos |
|---|---|
| `todos-los-estados` | Mujer de unos 40, piel clara con pecas, camisa de mezclilla arremangada |
| `extension` | Hombre de unos 40, piel morena oscura, puño de camisa de trabajo arremangado |
| `enmiendas` | Mujer de unos 50, piel trigueña, manga de uniforme médico (scrubs) |
| `seguimiento-reembolso` | Hombre de unos 30, piel oliva clara, manga de sudadera gris |
| `formularios-1099` | Mujer de unos 28, piel morena clara, coletero en la muñeca |
| `auditorias` | Hombre de unos 60, piel clara, vello canoso en el antebrazo, puño de camisa a cuadros |
| `verificacion-identidad` | Mujer de unos 70, piel trigueña, anillo dorado delgado, manga de cárdigan |
| `acuerdos-pago` | Hombre de unos 40, piel clara, argolla de matrimonio, manga de polo |
| `solucion-deudas` | Mujer de unos 40, piel oliva, chaqueta de mezclilla |
| `transcripciones` | Hombre joven (20s), piel morena clara, reloj de pulsera sencillo |
| `renovar-itin` | Mujer de unos 50, piel morena, anillo plateado, manga de suéter tejido |
| `solicitar-ein` | Mujer de unos 30, piel trigueña, camisa de trabajo con manchas de pintura (v2; la v1 era delantal de salón) |
| `carta-poder` | Mujer de unos 40, piel clara, uñas cortas nude, reloj plateado |
| `permiso-salida-menores` | Abuela de unos 60, piel trigueña, pulsera sencilla + niña de unos 6 |
| `autorizacion-vehiculo-corralon` | Hombre de unos 30, piel morena oscura, borde de chaleco reflectante |
| `titulos-casas-moviles` | Hombre de unos 60, piel muy bronceada, camisa de trabajo desteñida |
| `contrato-renta` | Dueña: mujer de unos 50, piel clara, pulsera dorada · inquilino: hombre de unos 20, piel trigueña, sudadera |
| `contrato-pago` | Vendedor: hombre de unos 50, piel clara, camiseta gris · comprador: hombre de unos 40, piel morena clara, camisa de trabajo |
| `testamentos` | Pareja de unos 80, piel morena clara, argollas |
| `quit-claim-deed` | Madre de unos 60, piel clara con pecas, anillo dorado · hijo de unos 30, piel trigueña, franela |
| `correccion-nombre` | Mujer de unos 20, piel trigueña, pulsera dorada delgada |
| `apostillas-actas` | Padre de unos 30, piel morena oscura + recién nacido |
| `apostilla-carta-poder` | Hombre de unos 40, piel oliva, puños de suéter azul marino |
| `apostilla-permiso-viaje-menores` | Madre de unos 30, piel morena clara, coletero en la muñeca |

## Escenas — Taxes

Ninguna repite lugar con el megamenú de Taxes (escritorio en casa, taller,
cocina) ni con el slide 4 del hero (camioneta de reparaciones).

| Clave | Página | Lugar | Ángulo | Historia | Estado |
|---|---|---|---|---|---|
| `todos-los-estados` | /taxes/todos-los-estados | Departamento recién llegado | Altura de ojos | "Me mudé de estado este año" | ✅ aprobada (manos de hombre, aceptadas) |
| `extension` | /taxes/extension | Mesa de comedor, atardecer | Cenital 3/4 | "Se me acabó el tiempo" | ✅ aprobada |
| `enmiendas` | /taxes/enmiendas | Buzones de un edificio | Altura de ojos | "Llegó un formulario después de declarar" | ✅ aprobada (con recorte) |
| `seguimiento-reembolso` | /taxes/seguimiento-reembolso | Sofá de la sala | Sobre el hombro | "¿Cuándo llega mi reembolso?" | ✅ aprobada (v2: notificación en pantalla de bloqueo) |
| `formularios-1099` | /taxes/formularios-1099 | Auto de reparto / rideshare | Desde el asiento trasero | "Trabajo por mi cuenta" | ✅ aprobada (con recorte) |

**todos-los-estados**
```
Eye-level view of a sunny, half-unpacked apartment living room: stacked
cardboard moving boxes, a rolled rug and a floor lamp still wrapped in
plastic. A woman's hands (in her 40s, fair skin with freckles, rolled-up
denim shirt sleeves) write on a blank label on the front of a box with a
thick marker; the label text is blurred and unreadable. On top of the box, a
small folder of papers and a set of new keys with a plain tag. Through the
window, soft out-of-focus desert light suggesting Las Vegas. No maps with
state names, no license plates, no readable text, no faces.
```
Si aparece un mapa con nombres de estados: `Change only: remove the map.`

**extension**
```
Three-quarter top-down view of a dining table at dusk, lit by a warm pendant
lamp: an open weekly planner with a plain grid and blurred, unreadable
handwriting, a few pages marked with sticky tabs, a stack of unopened
envelopes, and a cup of coffee gone cold. A man's hand (in his 40s, deep
brown skin, rolled-up work shirt cuff) rests a pen on the planner, as if
counting the days left. In the soft background, a round wall clock, out of
focus. No readable dates or month names, no calendars with numbers in focus,
no logos, no faces.
```

**enmiendas**
```
Eye-level view of a row of metal mailboxes in an apartment building lobby,
late afternoon light: one small mailbox door is open and a woman's hand (in
her 50s, light-brown skin, the sleeve of navy medical scrubs) pulls out a
plain white envelope with a window, as if a form arrived late. A couple of
other letters stay inside. Background softly blurred: a tiled hallway and a
potted plant. No apartment numbers or names readable, no logos, no seals, no
eagle, no faces.
```
Si los buzones salen con números legibles: `Change only: make the numbers on the mailboxes blurred and unreadable.`

**seguimiento-reembolso**
```
Over-the-shoulder view on a living room sofa in the morning: a man's hands
(in his 30s, light olive skin, gray hoodie sleeves) hold a smartphone
vertically. The screen shows a simple, generic progress tracker: three round
steps joined by a line, the first two filled, the third empty, with no text,
no logo and no app branding. On the cushion beside him, a child's toy car and
a folded paper with blurred lines. Warm window light, cozy and hopeful mood.
No government website or app, no readable text, no faces.
```
Revisar: que la pantalla no imite la web o la app del IRS ("Where's My
Refund?"). Si sale con texto: `Change only: remove all text from the phone screen, keep only the three circles and the line.`

**formularios-1099**
```
View from the back seat of a clean car parked at the curb in daylight: a
phone in a dashboard mount shows a blurred delivery map with a route line, an
insulated delivery bag rests on the passenger seat, and next to it a plain
white envelope with a window and a small stack of receipts held with a clip.
A woman's hand (in her late 20s, light-brown skin, a hair tie on her wrist)
reaches toward the envelope from the driver's seat; she is cropped at the
shoulder. Soft Las Vegas street out of focus through the windshield. No
company logos on the bag, phone or car, no readable text, no license plates,
no faces.
```
Revisar: la bolsa sin logos (nada que parezca DoorDash, Uber Eats, Amazon).

## Escenas — IRS

Reglas propias de IRS (además de las generales):

- **AFSP:** el equipo solo representa en auditorías de declaraciones que
  preparó, nunca en cobranza. En `acuerdos-pago` y `solucion-deudas` la imagen
  muestra al **cliente organizándose**, no a alguien negociando por él. Nada de
  apretones de manos ni escenas de "abogado/representante".
- **Sin miedo:** nada de sellos rojos, "FINAL NOTICE", "PAST DUE" ni montos.
  El tono es "lo estoy resolviendo", no "estoy en problemas".
- Sin edificios ni oficinas del IRS, sin agentes, sin águilas ni sellos.
- No repetir la cocina de `ayuda-irs` (megamenú) ni la oficina del slide 2.

El pilar `/irs/` se queda con el slide 2 del hero y `/irs/resolucion-cartas`
con `ayuda-irs` del megamenú (es su dueña).

| Clave | Página | Lugar | Ángulo | Historia | Estado |
|---|---|---|---|---|---|
| `auditorias` | /irs/auditorias | Rincón de escritorio en casa, de día | Cenital | "Junto mis recibos para la revisión" | ✅ aprobada |
| `verificacion-identidad` | /irs/verificacion-identidad | Mesita de la entrada de la casa | Altura de ojos | "Tengo que demostrar que soy yo" | ✅ aprobada |
| `acuerdos-pago` | /irs/acuerdos-pago | Mesa del patio trasero, Las Vegas | Cenital 3/4 | "Armo un presupuesto para pagar por mes" | ✅ aprobada |
| `solucion-deudas` | /irs/solucion-deudas | Escalones del porche al atardecer | Sobre el hombro | "Respiro y veo mis opciones" | ✅ aprobada |
| `transcripciones` | /irs/transcripciones | Impresora en casa | Primer plano | "Necesito mi historial de ingresos" | ✅ aprobada (`imagePosition` 50% 62%) |

**auditorias**
```
Top-down view of a tidy home desk nook in daylight: an accordion file folder
open with colored tabs, small stacks of receipts sorted into plain envelopes,
a yellow highlighter, sticky notes and a printed copy of a tax return with
blurred, unreadable lines. A man's hands (in his 60s, fair skin, gray hair on
the forearms, plaid shirt cuff) slide a receipt into one of the envelopes.
Calm, organized mood. No IRS logos, no seals, no red stamps, no form numbers,
no readable text, no faces.
```

**verificacion-identidad**
```
Eye-level view of a small entryway console table by the front door, soft
morning light: an older woman's hands (in her 70s, light-brown skin, a thin
gold ring, cardigan sleeve) hold an opened plain white letter with blurred,
unreadable lines; with the other hand she rests a smartphone on the table,
its screen showing only a simple padlock icon on a plain background, no text.
Next to the phone, a plain card lying face down and a folder of last year's
papers. Keys in a small bowl. No government logos, no seals, no eagle, no ID
card face visible, no app branding, no readable text, no faces.
```
Revisar: que la tarjeta esté boca abajo (nada que imite una licencia o un ID
real) y que el celular no se parezca a ID.me ni a la app del IRS.

**acuerdos-pago**
```
Three-quarter top-down view of a small table on a shaded backyard patio in
Las Vegas, late afternoon, with desert plants and gravel softly out of focus:
an open notebook with a simple monthly budget written in columns (blurred,
unreadable), a basic calculator, a few household bills in a neat pile and a
glass of iced tea. A man's hand (in his 40s, fair skin, wedding band, polo
shirt sleeve) writes in the notebook with a pen. Calm, in-control mood. No
dollar amounts readable, no red stamps, no "past due" or "final notice", no
logos, no seals, no faces.
```

**solucion-deudas**
```
Over-the-shoulder view of a woman sitting on the back porch steps of a
single-story Las Vegas home at golden hour, seen from behind and cropped at
the shoulders (no face): her hands (in her 40s, olive skin, denim jacket
sleeves) hold an opened plain white letter, lines blurred and unreadable, and
a pen; a small notebook with a short list rests on her knee. A dog lies
calmly beside her on the step. Warm sunset light over a gravel yard with an
agave. Hopeful, thoughtful mood, not worried. No red stamps, no amounts, no
logos, no seals, no faces.
```

**transcripciones**
```
Close-up of a home printer on a small shelf: a young man's hand (in his 20s,
light-tan skin, simple wristwatch) picks up several freshly printed pages
from the output tray. The pages show tables of rows and columns, every line
and number blurred and unreadable. Beside the printer, a laptop partly in
frame with a blurred screen and a mug of coffee. Soft window light. No
logos on the printer or laptop, no seals, no form titles, no readable text,
no faces.
```

## Escenas — ITIN / EIN

El pilar `/itin-ein/` se queda con el slide 4 del hero y
`/itin-ein/solicitar-itin` con `itin-ein` del megamenú (es su dueña).

| Clave | Página | Lugar | Ángulo | Historia | Estado |
|---|---|---|---|---|---|
| `renovar-itin` | /itin-ein/renovar-itin | Mesa del comedor, mañana de colegio (no de noche: esa es `extension`) | Cenital 3/4 | "Para declarar con mi familia necesito mi ITIN vigente" | ✅ aprobada (v2) |
| `solicitar-ein` | /itin-ein/solicitar-ein | Casa vacía que se está pintando | Altura de ojos | "Mi primer contrato: me piden un EIN" | ✅ aprobada (v2; "CONTRACT" legible, aceptado: genérico) |

**Por qué se descartaron las v1 (2026-12-02):** `renovar-itin` llegó con
franjas desenfocadas arriba y abajo, y la escena (ordenar un clóset) no cuenta
nada de ITIN: se lee "organizar la casa". `solicitar-ein` parecía foto de
catálogo de muebles: la persona quedaba cortada en el borde izquierdo (en
mobile y tablet se pierde), sin trámite a la vista, y un salón vacío se lee
"decoración", no "abro mi negocio". Lección: **la acción y los papeles tienen
que estar al centro**, y la historia debe decir por qué la persona necesita
el trámite.

**renovar-itin** — v2. Historia: el ITIN se vence si no se usa; para declarar
con la familia (y reclamar a los hijos) tiene que estar vigente. Contraste
viejo / nuevo: una carta antigua amarillenta junto a los papeles de este año.
```
Three-quarter top-down view of a family dining table on a school-day morning,
bright window light: a woman's hands (in her 50s, medium-brown skin, a simple
silver ring, knit sweater sleeves) unfold an old, yellowed, creased letter
with faded, blurred, unreadable lines. Next to it, this year's tax papers in a
neat pile with a pen on top, and a plain envelope ready to mail. Signs of a
family at the edge of the table: a child's school backpack on the next chair
and a half-finished bowl of cereal. Calm, determined mood. No passports, no ID cards, no
government logos, no seals, no form numbers, no readable text, no faces.
```

**solicitar-ein** — v2. Historia: el primer cliente grande le pide un EIN
para contratarla (W-9). Oficio distinto de los ya usados (taller, tienda,
reparto, camioneta de reparaciones).
```
Eye-level view inside an empty living room that is being painted, with drop
cloths on the floor and a fresh coat of warm white on the wall: a woman's
hands (in her 30s, light-brown skin, a work shirt with a few paint specks)
sign a one-page contract on a clipboard that rests on top of a closed paint
bucket, in the center of the frame. Beside the bucket: a roller tray with a
roller, a phone face up with a blurred screen and a plain folder. A ladder
softly out of focus in the background. Proud, first-big-job mood. No company
names on the buckets or shirt, no logos, no readable text, no faces.
```
Revisar: que los tarros no tengan marca (Behr, Sherwin-Williams…).

## Escenas — Negocio

`/negocio/asesoria-impuestos-negocio` (eyebrow "Taxes de negocio") hoy usa
`negocio` del megamenú, que queda para el futuro pilar `/negocio/`.
Historia: el dueño de un negocio que crece y quiere **entender** sus impuestos
(estructura Sole Proprietor / LLC / S-Corp, fechas clave, pagos trimestrales).
Es orientación, no representación (AFSP). Lugar nuevo en la serie: un food
truck después del cierre (no taller, tienda, reparto, salón ni pintura).
Manos: mujer de unos 40, piel morena oscura, manga de chaqueta de cocina
arremangada.

| Clave | Página | Lugar | Ángulo | Historia | Estado |
|---|---|---|---|---|---|
| `asesoria-impuestos-negocio` | /negocio/asesoria-impuestos-negocio | Mostrador de un food truck, después del cierre | Altura de ojos | "Mi negocio crece: quiero entender mis impuestos" | ✅ aprobada (`imagePosition` 50% 68%; números del calendario y pantalla tipo Excel aceptados) |

**asesoria-impuestos-negocio**
```
Eye-level view inside a small food truck after closing time, warm evening
light and soft string lights outside the open service window: on the
stainless steel counter, a woman's hands (in her 40s, deep brown skin, the
rolled-up sleeve of a white chef's jacket) hold a pen over an open notebook
with a simple hand-drawn diagram of three boxes joined by arrows (no readable
words). Next to it, a laptop with a blurred spreadsheet, a small desk
calendar with four dates circled, a stack of receipts held with a clip and a
cup of coffee. Clean cooking equipment softly out of focus in the background.
Proud, thoughtful mood of a growing business. No brand names, no menu board
text, no logos, no readable text, no faces.
```
Revisar: que no se lea un menú ni un nombre en el food truck; que el
calendario no tenga números legibles.

## Escenas — Notary Public

Se quedan con la imagen del megamenú las páginas "dueñas" de cada
subcategoría: `/notary-public/power-of-attorney` (`notary-poderes`),
`/notary-public/affidavit` (`notary-documentos`) y
`/notary-public/apostillas-documentos` (`notary-apostillas`). El pilar se
queda con el slide 3 del hero. Las otras 12 llevan imagen propia.

Reglas propias de Notary Public (además de las generales):

- **NRS 240.085 / 240A.150:** nada que sugiera despacho de abogados: sin
  mazos, balanzas, libros de leyes, diplomas ni escritorios de "licenciado".
- **Historias del cliente, no la firma en la oficina.** Doce firmas en el
  mismo escritorio serían la misma foto; la firma ante Notary Public ya la
  muestran el megamenú y el slide 3. Cada escena cuenta **para qué** necesita
  el documento.
- Sellos de apostilla y de notario **en blanco**, sin texto ni escudos. Sin
  banderas (la bandera de México o EE.UU. es el recurso típico del fraude de
  "notarios"). Pasaportes solo con tapa lisa, sin emblema.
- Ninguna repite lugar con las 12 heroes de Taxes, IRS e ITIN ni con el
  megamenú. Las llaves aparecen solo en dos escenas (corralón y quit claim).

| Clave | Página | Lugar | Ángulo | Historia |
|---|---|---|---|---|
| `carta-poder` | /notary-public/carta-poder | Sofá, videollamada con la familia | Sobre el hombro | "Le doy poder a mi hermano allá para un trámite" |
| `permiso-salida-menores` | /notary-public/permiso-salida-menores | Terminal del aeropuerto | Altura de cintura | "Mi hija viaja con su abuela" |
| `autorizacion-vehiculo-corralon` | /notary-public/autorizacion-vehiculo-corralon | Reja de un corralón | Altura de ojos | "Otra persona va a sacar mi auto" |
| `titulos-casas-moviles` | /notary-public/titulos-casas-moviles | Escalones de una traila en un parque de casas móviles | Contrapicado leve | "Pongo la traila a mi nombre" |
| `contrato-renta` | /notary-public/contrato-renta | Mesón de cocina de un departamento vacío | Altura de ojos | "Dueña e inquilino firman el contrato" |
| `contrato-pago` | /notary-public/contrato-pago | Compuerta de una camioneta en la entrada de una casa | Cenital 3/4 | "Vendo mi camioneta en cuotas" |
| `testamentos` | /notary-public/testamentos | Sala con lámpara, tarde | Primer plano | "Dejamos todo en orden" |
| `quit-claim-deed` | /notary-public/quit-claim-deed | Umbral de la puerta de entrada | Primer plano | "Le paso la casa a mi hijo" |
| `correccion-nombre` | /notary-public/correccion-nombre | Mesa de biblioteca pública | Cenital | "Mi nombre está mal escrito en el acta" |
| `apostillas-actas` | /notary-public/apostillas-actas | Cuna con manta suave | Cenital, macro | "El acta de mi bebé para la doble nacionalidad" |
| `apostilla-carta-poder` | /notary-public/apostilla-carta-poder | Mostrador de una tienda de envíos | Altura de ojos | "El poder viaja a otro país" |
| `apostilla-permiso-viaje-menores` | /notary-public/apostilla-permiso-viaje-menores | Cama, preparando el viaje | Cenital | "La carpeta de viaje de mi hijo" |

**Estado (2026-12-02):** las 12 en las páginas (en `src/data/notary-public/`,
alts ES y EN).
- Con franjas de relleno, resueltas con `CROPS`: `carta-poder`,
  `titulos-casas-moviles`, `contrato-pago`, `apostilla-carta-poder` y
  `apostilla-permiso-viaje-menores`.
- Caras aprobadas por el usuario para la web: el señor en la videollamada de
  `carta-poder` y los portarretratos de `testamentos` (no desenfocar).
- Ojo con los nombres: llegaron cambiados (`apostillas-actas.png` traía la
  biblioteca y `correccion-nombre.png` la llave). Se convirtieron desde copias
  con el nombre correcto. Mirar cada imagen antes de convertir.
- En los alts no usar "certificado" / "certificate": los tests de Notary lo
  prohíben (regla legal).

**carta-poder**
```
Over-the-shoulder view on a living room sofa in the evening: a laptop on the
coffee table shows a video call with an older man in another home, heavily
blurred into soft shapes and warm colors, no recognizable face. In the
foreground, a woman's hands (in her 40s, fair skin, short nude nails, a
silver watch) hold a signed one-page document toward the camera of the
laptop, as if showing it. A pen and a plain folder on the sofa cushion. No
flags, no logos on the laptop, no readable text, no faces.
```
Si la pantalla sale nítida: `Change only: blur the laptop screen heavily so the person is a soft shape with no recognizable face.`

**permiso-salida-menores**
```
Waist-height view in a bright airport terminal, people only as soft blurred
shapes far behind: a grandmother's hand (in her 60s, medium-brown skin, a
simple bracelet) holds a small girl's hand (about 6 years old, colorful
sleeve) while her other hand pulls a small carry-on suitcase. The girl
carries a little backpack with a plush toy hanging from it. Both cropped at
the waist: no faces. Soft daylight through big windows. No airline logos, no
signs, no flight boards, no passports visible, no readable text, no faces.
```

**autorizacion-vehiculo-corralon**
```
Eye-level view in front of the chain-link fence of a tow yard on a sunny Las
Vegas day, parked cars and a tow truck softly out of focus behind the fence:
a man's hands (in his 30s, dark brown skin, the edge of a reflective work
vest) hold a car key and a folded one-page document with a signature, lines
blurred and unreadable. Desert light, slightly dusty air. No license plates,
no company names or signs, no logos, no readable text, no faces.
```
Revisar: sin placas legibles ni letreros del corralón.

**titulos-casas-moviles**
```
Slightly low-angle view of the wooden front steps of a single-wide mobile
home in a Las Vegas mobile home park, beige siding, a small potted cactus on
the step: a man's hands (in his 60s, deep tan skin, a faded work shirt cuff)
hold a plain document folder against his chest with one hand and rest the
other on the step railing, as if he just arrived home with the papers. Gravel
yard and a neighbor's mobile home softly out of focus. Late afternoon light.
No house numbers, no signs, no logos, no readable text, no faces.
```

**contrato-renta**
```
Eye-level view of the kitchen counter of a clean, empty apartment with bright
daylight: two people sign the same rental agreement from opposite sides of
the counter. On the left, the landlord's hand (a woman in her 50s, fair skin,
a gold bracelet) holds the page flat; on the right, the new tenant's hand (a
man in his 20s, medium-brown skin, hoodie sleeve) signs with a pen. A small
plant and a moving box at the edge of the frame. No keys, no "for rent"
signs, no logos, no readable text, no faces.
```

**contrato-pago**
```
Three-quarter top-down view of the open tailgate of a used pickup truck parked
in a home driveway on a sunny morning: on the tailgate, a one-page payment
agreement with a simple table of monthly payments (blurred, unreadable), a
pen and a small receipt booklet. Two men's hands: the seller (in his 50s,
fair skin, gray t-shirt sleeve) points at the payment table while the buyer
(in his 40s, light-brown skin, work shirt cuff) signs. No cash, no license
plates, no logos, no readable text, no faces.
```

**testamentos**
```
Close-up in a cozy living room in the late afternoon, lit by a warm table
lamp: an elderly couple's hands (both in their 80s, light-brown skin, wedding
rings, her hand resting on top of his) lie together on a document placed on a
small side table, a pen beside it. In the soft background, a shelf with
family photo frames, all blurred so no one is recognizable, and a vase with
flowers. Calm, loving, peaceful mood. No law books, no gavel, no scales, no
readable text, no faces.
```

**quit-claim-deed**
```
Close-up at the open front door of a single-story Las Vegas home, warm
morning light from outside: an older woman's hand (in her 60s, fair skin,
light freckles, a thin gold ring) places a house key in the open palm of her
adult son's hand (in his 30s, medium-brown skin, flannel sleeve). Between
them, she also holds a plain folder with a few documents. The doorframe and
a doormat with no text frame the scene; desert landscaping softly out of
focus outside. No house numbers, no "sold" signs, no readable text, no faces.
```

**correccion-nombre**
```
Top-down view of a wooden study table in a quiet public library, bookshelves
softly blurred at the edges of the frame: an old certificate with a
decorative border lies on the table, all text blurred and unreadable except
the layout. A young woman's hand (in her 20s, medium-brown skin, a thin gold
bracelet) circles one line on it with a pencil. Beside it, a notebook with a
handwritten note (blurred) and a pair of glasses. No seals, no emblems, no
government logos, no readable names, no faces.
```

**apostillas-actas**
```
Top-down macro view of a crib with a soft cream blanket: a newborn baby's
tiny hand holds the finger of its father's hand (in his 30s, deep brown
skin). Beside them, partly on the blanket, the corner of a certificate with
a decorative border and a blank embossed gold seal sticker, text blurred and
unreadable. Warm, tender morning light. No flags, no emblems, no government
seals, no readable text, no faces.
```
Revisar: el sello dorado en blanco (sin escudo ni texto).

**apostilla-carta-poder**
```
Eye-level view at the counter of a small neighborhood shipping store, shelves
of plain boxes softly out of focus behind: a man's hands (in his 40s, olive
skin, navy sweater cuffs) slide a document with a blank gold foil seal and a
short ribbon into a large plain courier envelope. A roll of packing tape and
a small scale on the counter. No carrier logos (no FedEx, UPS, DHL or USPS),
no flags, no readable text, no faces.
```
Revisar: el sobre y el mostrador sin logos de empresas de envío.

**apostilla-permiso-viaje-menores**
```
Top-down view of a bed with a light quilt where a child's trip is being
prepared: a small open suitcase with folded kids' clothes, a child's crayon
drawing of an airplane, a plain document folder open to show a page with a
blank gold seal sticker, and two closed passports with plain dark covers (no
emblems, no text). A mother's hands (in her 30s, light-tan skin, a hair tie
on the wrist) place the folder into the suitcase pocket. Soft daylight. No
flags, no airline logos, no readable text, no faces.
```

## Alts propuestos (ES)

Ajustar a lo que realmente salga en la imagen elegida (WCAG 1.1.1). Los de
Taxes ya están en las páginas.

| Clave | Alt |
|---|---|
| `auditorias` | Manos ordenando recibos en sobres junto a una carpeta con separadores |
| `verificacion-identidad` | Mujer mayor leyendo una carta junto a su celular en la mesa de la entrada |
| `acuerdos-pago` | Mano anotando un presupuesto mensual en un cuaderno, en el patio de una casa |
| `solucion-deudas` | Mujer sentada en el porche al atardecer revisando una carta, junto a su perro |
| `transcripciones` | Mano sacando hojas recién impresas de una impresora en casa |
| `renovar-itin` | Manos desdoblando una carta antigua junto a los papeles de impuestos de este año y una mochila escolar |
| `solicitar-ein` | Manos de una pintora firmando un contrato sobre un tarro de pintura en una casa vacía |
| `carta-poder` | Mujer mostrando un documento firmado en una videollamada con su familia |
| `permiso-salida-menores` | Abuela y niña de la mano con una maleta pequeña en el aeropuerto |
| `autorizacion-vehiculo-corralon` | Manos con la llave de un auto y una autorización firmada frente a la reja de un corralón |
| `titulos-casas-moviles` | Hombre con una carpeta de documentos en los escalones de su casa móvil |
| `contrato-renta` | Dueña e inquilino firmando un contrato de renta en la cocina de un departamento vacío |
| `contrato-pago` | Dos hombres firmando un acuerdo de pago sobre la compuerta de una camioneta |
| `testamentos` | Manos de una pareja mayor juntas sobre un documento en la sala de su casa |
| `quit-claim-deed` | Madre entregando la llave de la casa y una carpeta a su hijo en la puerta |
| `correccion-nombre` | Mano marcando con lápiz un renglón de un acta en una biblioteca |
| `apostillas-actas` | Mano de un bebé recién nacido tomando el dedo de su papá junto a un certificado con sello dorado |
| `apostilla-carta-poder` | Manos guardando un documento con sello dorado en un sobre de envío |
| `apostilla-permiso-viaje-menores` | Madre guardando una carpeta con sello dorado en la maleta de su hijo |

## Después de generar

1. Guardar los PNG en `datams\servicios\<grupo>\` (`irs`, `itin-ein`, `notary-public`, `negocio`) con el
   nombre de su clave. Revisar los bordes de arriba y abajo.
2. `node scripts/build-service-images.mjs <grupo> ../datams/servicios/<grupo>`.
3. Cambiar el `heroImg` de cada página y su alt (dos líneas por página).
4. Revisar el hero a 360, 768 y 1280px y ajustar `imagePosition` si hace falta.
5. Opcional (duda 21): usar estas imágenes en las PhotoCards que hoy no calzan
   con su tema.
