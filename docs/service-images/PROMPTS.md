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

## Después de generar

1. Guardar los PNG en `datams\servicios\<grupo>\` (`irs`, `itin-ein`) con el
   nombre de su clave. Revisar los bordes de arriba y abajo.
2. `node scripts/build-service-images.mjs <grupo> ../datams/servicios/<grupo>`.
3. Cambiar el `heroImg` de cada página y su alt (dos líneas por página).
4. Revisar el hero a 360, 768 y 1280px y ajustar `imagePosition` si hace falta.
5. Opcional (duda 21): usar estas imágenes en las PhotoCards que hoy no calzan
   con su tema.
