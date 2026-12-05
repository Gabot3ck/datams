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

### Hijas de Negocio (2026-12-04)

Las 3 hijas hechas el 2026-12-03 tomaron prestado el hero de otra página
(`solicitar-ein`, `extension`, `contrato-renta`): al navegar parecían la misma.
El pilar `/negocio/` se queda con `negocio` del megamenú.

Reglas propias (además de las generales):

- **Preparadores, no abogados ni gestores del gobierno.** Nada de mazos,
  balanzas, diplomas ni ventanillas de gobierno. Sin sellos, escudos, logos de
  la Secretaría de Estado, SilverFlume, la ciudad o el condado.
- **Ninguna licencia ni certificado visible** (enmarcado o en papel): se
  confundiría con un documento oficial. Formularios solo con líneas borrosas.
- **Sin promesas:** nada de "APPROVED", sellos de aprobado ni letreros de
  "Grand Opening". El tono es "me organizo a tiempo".
- Lugares nuevos en la serie: ninguno repite food truck, taller, tienda,
  reparto, salón, casa vacía con pintura ni los de Inmigración.

| Clave | Página | Lugar | Ángulo | Historia |
|---|---|---|---|---|
| `creacion-licencia` | /negocio/creacion-licencia | Garaje de casa convertido en bodega de un negocio de limpieza que empieza | Cenital 3/4 | "Abro mi negocio: elijo el nombre y lo registro" |
| `renovacion-licencia` | /negocio/renovacion-licencia | Trastienda de una florería pequeña, temprano | Altura de ojos | "Mi licencia vence el próximo mes: la renuevo con tiempo" |
| `permisos-ciudad-condado` | /negocio/permisos-ciudad-condado | Puerta de vidrio de un local vacío en un strip mall | Sobre el hombro | "Abro en esta dirección: ¿me toca la ciudad o el condado?" |

**Manos** (distintas de las del megamenú y de las 38 heroes anteriores):

| Clave | Manos |
|---|---|
| `creacion-licencia` | Hombre de unos 35, piel morena clara, polo liso azul marino sin logo, reloj digital negro |
| `renovacion-licencia` | Mujer de unos 55, piel clara, anillo de plata ancho, delantal de lona verde oliva |
| `permisos-ciudad-condado` | Hombre de unos 45, piel morena oscura, reloj de acero, manga de guayabera blanca |

**creacion-licencia**
```
Three-quarter top-down view inside a tidy home garage turned into the
storeroom of a small cleaning business that is just starting, soft morning
light from the open garage door: on a wooden workbench, a man's hands (in his
mid 30s, light-brown skin, a plain navy polo sleeve with no logo, a black
digital watch) rest on a laptop keyboard; the screen shows a blurred online
form with empty fields. Next to the laptop, a small notepad with three short
handwritten lines, one of them circled (blurred, unreadable), a pen and a
phone. Behind, softly out of focus, metal shelves with new cleaning supply
caddies, spray bottles and folded microfiber cloths. Hopeful "I'm starting my
own business" mood. No brand names, no logos on bottles or clothes, no
certificates, no readable text, no faces.
```
Revisar: que las botellas no tengan marcas; que la pantalla no muestre un
logo ni un escudo; que el bloc no tenga un nombre legible.

**renovacion-licencia**
```
Eye-level view in the small back room of a neighborhood flower shop early in
the morning, soft daylight from a side window: a woman's hands (in her mid
50s, fair skin, a wide silver ring, an olive canvas apron) hold a phone with a
blurred calendar reminder on the screen while the other hand turns the page of
a wall calendar hanging above a work table, one date circled in red pen (no
readable numbers). On the table, an open folder with a few papers with
blurred lines, a pen, flower shears and loose eucalyptus stems. Buckets of
fresh flowers softly out of focus in the background. Calm, organized "I'm
doing it on time" mood. No shop name, no logos, no certificates on the wall,
no readable text, no faces.
```
Revisar: que en la pared no aparezca una licencia enmarcada; que el
calendario no tenga números legibles (en `asesoria-impuestos-negocio` se
aceptaron, preguntar si salen).

**permisos-ciudad-condado**
```
Over-the-shoulder view in front of the glass door of an empty storefront in a
low Las Vegas strip mall in the late afternoon, warm sun, palm trees and the
parking lot softly out of focus reflected in the glass: a man's hands (in his
mid 40s, deep brown skin, a steel watch, the short sleeve of a white
guayabera shirt) hold a phone showing a blurred map with a single location
pin and soft colored zones, and a set of new keys on a plain ring. A thin
folder is tucked under his arm. Through the glass, a bright empty room with
bare walls. He is cropped at the shoulder. Curious, determined "this is the
place" mood. No signs, no "for lease" text, no street names, no store names,
no government logos, no readable text, no faces.
```
Revisar: que el vidrio no tenga letreros ni números de local; que el mapa no
muestre nombres de calles.

**Alts propuestos** (ajustar a lo que salga; van en `src/data/negocio/<clave>.ts`, ES y EN):

| Clave | Alt ES | Alt EN |
|---|---|---|
| `creacion-licencia` | Hombre llenando un formulario en línea en su laptop, en el garaje donde guarda los productos de su nuevo negocio de limpieza | Man filling out an online form on his laptop in the garage where he keeps the supplies for his new cleaning business |
| `renovacion-licencia` | Dueña de una florería mirando un recordatorio en el celular junto a un calendario con una fecha marcada | Flower shop owner checking a phone reminder next to a calendar with one date circled |
| `permisos-ciudad-condado` | Hombre con un mapa en el celular y las llaves de un local vacío frente a su puerta de vidrio | Man holding a map on his phone and the keys to an empty storefront in front of its glass door |

En los alts no usar "licencia aprobada" ni nombrar oficinas del gobierno.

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

## Escenas — Inmigración

Decidido 2026-12-03: **14 heroes propios.** Las dueñas de cada subcategoría se
quedan con la imagen del megamenú: `/inmigracion/peticiones-familiares`
(`inmigracion-tramites`, armar el expediente) y
`/inmigracion/traducciones-certificadas` (`inmigracion-documentos`, original +
traducción + diccionario). El pilar lleva imagen propia (no hay slide del Home
para Inmigración). Asilo también, sobria, aunque siga en `noindex`. Resuelve la
duda E15 (`docs/superpowers/plans/2026-12-03-inmigracion-dudas.md`); las ideas
de mapa §6 se rehicieron como historias con manos (lección de ITIN-EIN v1: un
bodegón de objetos no cuenta el trámite).

Reglas propias de Inmigración (además de las generales). **Es la categoría de
más riesgo del sitio** (fraude de "notarios"):

- **Preparadores de formularios, no asesores.** Nada que sugiera abogado,
  consultor ni oficina de trámites: sin mazos, balanzas, diplomas, escritorios
  de "licenciado". Sin sellos de notario (no mezclar Notary Public con
  inmigración). Ninguna escena en una oficina: la oficina real ya sale en las
  fotos de FeatureGrid y FAQ.
- **Nada que imite un documento oficial:** sin green card, sin permiso de
  trabajo (EAD), sin tarjeta de Social Security (Sección 1140), sin
  certificados de naturalización. Pasaportes solo con tapa lisa, sin escudo ni
  texto. Sin números de formulario legibles (I-130, N-400, I-765…).
- **Sin símbolos patrios ni del gobierno:** sin banderas, águilas, Estatua de
  la Libertad, Capitolio, escudos, logos de USCIS, DHS, SSA o el Departamento de
  Estado. Las banderas son el recurso típico del fraude de "notarios".
- **Sin miedo ni política:** sin frontera, muros, alambre, policías, patrullas,
  esposas ni detención. Sin maletas de huida en asilo. El tono es "me organizo y
  sigo adelante", con dignidad.
- Lugares nuevos: ninguno repite las 24 heroes de Taxes, IRS, ITIN, Notary y
  Negocio ni el megamenú (sala con mesa de centro, banca junto a la maleta).

| Clave | Página | Lugar | Ángulo | Historia |
|---|---|---|---|---|
| `tramites-en-espanol` | /inmigracion/ (pilar) | Paradero de bus en Las Vegas | Sobre el hombro | "Voy con mis papeles a llenar mi formulario" |
| `ciudadania-americana` | /inmigracion/ciudadania-americana | Mesa de picnic en un parque | Cenital 3/4 | "Estudio para hacerme ciudadano" |
| `renovacion-daca` | /inmigracion/renovacion-daca | Mesa al aire libre de un community college | Altura de ojos | "Me llegó el recordatorio: renuevo a tiempo" |
| `residencia-permanente` | /inmigracion/residencia-permanente | Balcón de un departamento, mañana | Cenital 3/4 | "Juntamos la evidencia de nuestra vida juntos" |
| `renovacion-residencia` | /inmigracion/renovacion-residencia | Lavandería de barrio | Altura de ojos | "Mi tarjeta vence pronto" |
| `permiso-trabajo` | /inmigracion/permiso-trabajo | Vivero de plantas del desierto | Altura de cintura | "Me ofrecen trabajo: pido mi permiso" |
| `renovacion-permiso-trabajo` | /inmigracion/renovacion-permiso-trabajo | Andén de carga de una bodega, pausa | Altura de ojos | "No quiero quedarme sin permiso" |
| `asilo` | /inmigracion/asilo | Mesa junto a una ventana con cortina | Primer plano | "Lo que cuento lo escribo yo" |
| `pasaporte-americano` | /inmigracion/pasaporte-americano | Pasillo de casilleros de una escuela | Altura de ojos | "Viaje escolar: mi primer pasaporte" |
| `pasaporte-otros-paises` | /inmigracion/pasaporte-otros-paises | Mesa de costura en casa | Cenital 3/4 | "Renuevo mi pasaporte para ver a mi mamá" |
| `tarjeta-social-security` | /inmigracion/tarjeta-social-security | Cajón de los cachureos | Cenital | "No encuentro mi tarjeta" |
| `affidavit-of-support` | /inmigracion/affidavit-of-support | Mesa de trabajo de una panadería, de madrugada | Cenital 3/4 | "Patrocino a mi mamá: muestro mis ingresos" |
| `cartas-buena-moral` | /inmigracion/cartas-buena-moral | Gradas de una cancha de fútbol infantil | Sobre el hombro | "El entrenador escribe una carta sobre mí" |
| `formularios-inmigracion` | /inmigracion/formularios-inmigracion | Mesita plegable frente al sillón, de noche | Cenital 3/4 | "Ya sé qué formulario necesito" |

**Manos** (distintas de las 14 del megamenú y de las 24 heroes anteriores):

| Clave | Manos |
|---|---|
| `tramites-en-espanol` | Mujer de unos 40, piel morena, manga de blusa floreada, bolso de tela |
| `ciudadania-americana` | Hombre de unos 55, piel trigueña, reloj de correa de cuero, camisa de botones |
| `renovacion-daca` | Mujer de unos 25, piel morena clara, pulsera de hilo trenzado, sudadera lisa |
| `residencia-permanente` | Pareja de unos 30: ella piel clara, argolla · él piel morena oscura, argolla, reloj deportivo |
| `renovacion-residencia` | Mujer de unos 60, piel morena, anillo con una piedra pequeña, manga de blusa |
| `permiso-trabajo` | Hombre de unos 20, piel morena, guantes de jardín asomando del bolsillo |
| `renovacion-permiso-trabajo` | Mujer de unos 30, piel oliva, camiseta térmica gris, guantes de trabajo |
| `asilo` | Mujer de unos 30, piel morena, manga de suéter beige |
| `pasaporte-americano` | Adolescente de unos 16, piel trigueña, uñas pintadas de colores |
| `pasaporte-otros-paises` | Mujer de unos 50, piel morena, dedal, cinta métrica al cuello (sin cara) |
| `tarjeta-social-security` | Hombre de unos 30, piel clara, tatuaje de líneas finas en el antebrazo, camiseta negra |
| `affidavit-of-support` | Hombre de unos 40, piel trigueña, manos con harina, delantal |
| `cartas-buena-moral` | Hombre de unos 60, piel clara bronceada, cortaviento, silbato con cordón |
| `formularios-inmigracion` | Mujer de unos 45, piel oliva clara, manicure francés, manga de ropa de casa |

**tramites-en-espanol** (pilar)
```
Over-the-shoulder view at a shaded bus stop on a sunny Las Vegas street,
palm trees and low stucco buildings softly out of focus: a woman's hands (in
her 40s, medium-brown skin, a floral blouse sleeve) hold a thick accordion
folder with colored tabs on her lap, a few forms peeking out with blurred,
unreadable lines. A canvas tote bag rests beside her on the bench with a
water bottle. She is cropped at the shoulder. Calm, determined, on-my-way
mood. No bus company logos, no route numbers, no street signs, no flags, no
readable text, no faces.
```
Revisar: el paradero sin logo de RTC ni números de ruta.

**ciudadania-americana**
```
Three-quarter top-down view of a wooden picnic table in a Las Vegas city park
in the morning, dappled shade from a tree, grass and a playground softly out
of focus: a man's hands (in his mid 50s, light-brown skin, a leather-strap
watch, button-up shirt cuff) hold a small stack of study flashcards held with
a rubber band, flipping one; the cards show only blurred, unreadable lines.
Beside them, an open spiral notebook with handwritten notes (blurred), a
pencil, a plain document folder and a thermos cup. Proud, focused, hopeful
mood. No flags, no eagles, no Statue of Liberty, no Capitol, no government
seals, no readable text, no faces.
```
Revisar: que las tarjetas no tengan dibujos de banderas ni del Capitolio.

**renovacion-daca**
```
Eye-level view at an outdoor concrete table on a community college campus in
the late afternoon, shade from a canopy, students as soft blurred shapes far
behind: a young woman's hands (in her mid 20s, light-brown skin, a braided
thread bracelet, plain hoodie sleeve with no logo) hold a smartphone showing
only a simple bell reminder icon on a plain screen, no text; with the other
hand she slides a plain document folder out of her backpack. A laptop with a
blurred screen and a reusable coffee cup on the table. Calm, responsible,
on-time mood. No school name or logo, no calendar numbers, no flags, no
readable text, no faces.
```

**residencia-permanente**
```
Three-quarter top-down view of a small bistro table on an apartment balcony
in soft morning light, potted plants and desert hills softly out of focus:
a couple's hands work together on a neat stack of evidence of their life
together, all blurred and unreadable: a joint lease, a few utility bills and
a closed photo album with a plain linen cover. Her hand (in her 30s, fair
skin, wedding band) holds the stack straight while his hand (in his 30s,
dark brown skin, wedding band, sports watch) fastens it with a large binder
clip. Two cups of coffee. Warm, hopeful mood. No green card or any ID card,
no flags, no government logos, no readable text, no faces.
```

**renovacion-residencia**
```
Eye-level view in a clean neighborhood laundromat in the afternoon, a row of
washing machines softly out of focus: an older woman sits on the waiting
bench, cropped at the shoulder; her hands (in her 60s, medium-brown skin, a
ring with a small stone, blouse sleeve) hold a smartphone showing only a
simple bell reminder icon on a plain screen, no text, and rest on a plain
document folder lying on top of a basket of folded laundry. A plain white
envelope sticks out of the folder. Calm, "I'll take care of it now" mood. No
ID cards or green card visible, no logos on machines, no readable text, no
faces.
```

**permiso-trabajo**
```
Waist-height view in a plant nursery full of potted cacti, agaves and desert
plants in bright morning light, a shade-cloth roof overhead: a young man's
hands (in his 20s, medium-brown skin, gardening gloves sticking out of his
back pocket) hold a plain document folder open, showing a one-page letter
with blurred, unreadable lines and a small envelope clipped to it. A wheelbarrow
and a watering hose softly out of focus. Hopeful, ready-to-start mood. No
nursery name, no logos, no price tags with numbers, no ID cards, no readable
text, no faces.
```

**renovacion-permiso-trabajo**
```
Eye-level view at the edge of a warehouse loading dock during a morning
break, pallets and a hand truck softly out of focus, desert light coming in
through the open dock door: a woman's hands (in her 30s, olive skin, a gray
thermal long-sleeve shirt, work gloves tucked under one arm) hold a
smartphone showing only a simple calendar icon with one day highlighted, no
numbers or text, next to a plain document folder resting on a stack of
boxes. A thermos and a hard hat sit on the boxes. Focused, practical mood.
No company names on boxes or vest, no logos, no ID cards, no readable text,
no faces.
```

**asilo** (sobria)
```
Close-up of a small wooden table by a window with a sheer curtain, soft and
quiet morning light: a woman's hand (in her 30s, medium-brown skin, beige
sweater sleeve) writes with a pen in a plain notebook, her own words in
blurred, unreadable handwriting. Beside the notebook, a closed plain document
folder and a glass of water. Simple, calm room softly out of focus. Serene,
dignified, private mood. No suitcases, no borders, no fences, no police, no
flags, no government seals, no readable text, no faces.
```
Revisar: nada dramático (lágrimas, rejas, sombras duras). Si el ambiente sale
triste: `Change only: make the window light warmer and brighter, calm morning mood.`

**pasaporte-americano**
```
Eye-level view in a bright high school hallway with a row of metal lockers,
students as soft blurred shapes far behind: a teenage girl's hands (about
16, light-brown skin, nails painted in different bright colors) hold a
one-page printed application form on a clipboard, with an empty photo box in
the corner and blurred, unreadable lines, next to a colorful school trip
flyer with a blurred airplane drawing. Her backpack hangs open from the
locker door. Excited, first-trip mood. No passports, no flags, no school
name or logo, no government seals, no readable text, no faces.
```
Revisar: el formulario sin escudo del Departamento de Estado ni "DS-11".

**pasaporte-otros-paises**
```
Three-quarter top-down view of a home sewing table in a bright corner of a
living room: a sewing machine with half-sewn colorful fabric, pins and
spools of thread. A woman's hands (in her 50s, medium-brown skin, a metal
thimble on one finger, a measuring tape around her neck, cropped at the
neck) hold an old, worn passport with a plain dark green cover (no emblem,
no text, no country name) next to a plain printed form with blurred lines.
A postcard of a small colorful hometown street, blurred, leans against the
machine. Warm, nostalgic, "going to see my mother" mood. No flags, no
emblems, no seals, no readable text, no faces.
```
Revisar: la tapa del pasaporte sin escudo ni nombre de país.

**tarjeta-social-security**
```
Top-down view of an open kitchen junk drawer full of everyday clutter:
batteries, rubber bands, keys, takeout menus with blurred text, a tape
measure, old receipts. A man's hands (in his 30s, fair skin, a simple
fine-line tattoo on the forearm, black t-shirt sleeve) search through it.
On the counter edge beside the drawer, a plain one-page printed form with
blurred lines and a pen. Slightly frustrated but practical mood. Absolutely
no cards of any kind visible: no Social Security card, no ID, no credit
cards. No government logos, no seals, no readable text, no faces.
```
Revisar con cuidado: **ninguna tarjeta** en el cajón (Sección 1140). Si
aparece: `Change only: remove the card from the drawer.`

**affidavit-of-support**
```
Three-quarter top-down view of the wooden work table at the back of a small
bakery before dawn, warm overhead light, trays of bread rising softly out of
focus: a man's hands (in his 40s, light-brown skin, a little flour on his
fingers, apron) line up a few pay stubs and a copy of a tax return, all
blurred and unreadable, next to a basic calculator. A handwritten letter in
an opened envelope with a pressed flower rests at the edge, as if from his
mother far away. Responsible, loving mood. No dollar amounts readable, no
bakery name, no logos, no flags, no government seals, no faces.
```

**cartas-buena-moral**
```
Over-the-shoulder view from the bleachers of a youth soccer field at sunset,
kids playing as soft blurred shapes far away on the grass: an older man (in
his 60s, fair tanned skin, windbreaker sleeve, a whistle on a lanyard), seen
from behind and cropped at the shoulder, writes a one-page letter by hand on
a clipboard resting on his knee, the handwriting blurred and unreadable. A
soccer ball and a team roster clipboard beside him on the bench. Warm,
community, "I know this family" mood. No team names, no logos, no jerseys
with numbers, no readable text, no faces.
```

**formularios-inmigracion**
```
Three-quarter top-down view of a folding TV tray table in front of a
comfortable armchair in the evening, lit by a warm floor lamp: a woman's
hands (in her mid 40s, light olive skin, French manicure, soft loungewear
sleeve) mark one line on a printed instructions page with a yellow
highlighter. Next to it, a file folder with colored tabs, a few forms with
blurred lines and a cup of tea. A knitted blanket on the armchair arm. Calm,
"I know what I need" mood. No form numbers, no government logos, no seals,
no readable text, no faces.
```

**Alts propuestos** (ajustar a lo que salga en la imagen elegida; van en
`src/data/inmigracion/<clave>.ts`, ES y EN):

| Clave | Alt ES | Alt EN |
|---|---|---|
| `tramites-en-espanol` | Mujer con una carpeta de documentos en un paradero de bus de Las Vegas | Woman holding a folder of documents at a Las Vegas bus stop |
| `ciudadania-americana` | Manos repasando tarjetas de estudio en una mesa de picnic del parque | Hands going through study flashcards at a park picnic table |
| `renovacion-daca` | Joven con un recordatorio en el celular y una carpeta, en su universidad | Young woman with a phone reminder and a folder on her college campus |
| `residencia-permanente` | Pareja juntando documentos de su vida en común en el balcón | Couple putting together documents of their life together on a balcony |
| `renovacion-residencia` | Mujer con un recordatorio en el celular y una carpeta en una lavandería | Woman with a phone reminder and a folder at a laundromat |
| `permiso-trabajo` | Hombre con una carpeta y una carta en un vivero de plantas | Man holding a folder and a letter at a plant nursery |
| `renovacion-permiso-trabajo` | Trabajadora revisando un recordatorio en el celular en el andén de una bodega | Worker checking a phone reminder on a warehouse loading dock |
| `asilo` | Mano escribiendo en un cuaderno junto a una ventana | Hand writing in a notebook by a window |
| `pasaporte-americano` | Adolescente con un formulario y un folleto de viaje escolar junto a su casillero | Teenager holding a form and a school trip flyer by her locker |
| `pasaporte-otros-paises` | Costurera con su pasaporte antiguo junto a la máquina de coser | Seamstress holding her old passport by her sewing machine |
| `tarjeta-social-security` | Manos buscando en un cajón de la cocina junto a un formulario | Hands searching a kitchen drawer next to a form |
| `affidavit-of-support` | Panadero ordenando sus talones de pago junto a una calculadora | Baker arranging his pay stubs next to a calculator |
| `cartas-buena-moral` | Entrenador escribiendo una carta a mano en las gradas de una cancha | Coach handwriting a letter in the bleachers of a soccer field |
| `formularios-inmigracion` | Mano marcando con resaltador una hoja de instrucciones junto a una carpeta | Hand highlighting an instructions page next to a tabbed folder |

En los alts no usar "asesor", "consultor" ni "notario"; tampoco nombrar
tarjetas oficiales.

## Escenas — Real Estate

Decidido 2026-12-04. El pilar `/bienes-raices/` se queda con `bienes-raices`
del megamenú (familia frente a la casa). Hoy `comprar-casa` repite esa misma
foto y `comprar-terreno` usa la de ITIN-EIN: las dos llevan imagen propia. Las
3 páginas siguen en `noindex` hasta tener el brokerage (pregunta 25), pero las
imágenes no dependen de eso.

Reglas propias (además de las generales):

- **Sin marcas del rubro:** nada de letreros "SOLD", "FOR SALE", "OPEN HOUSE",
  logos de brokerage, "Realtor" ni el logo de Equal Housing dibujado por la IA
  (el aviso legal va en el texto, no en la foto).
- **Sin promesas:** sin llaves con moño ni escenas de "¡ya es tuya!": la
  página no promete que acepten la oferta. El tono es "lo estamos viendo con
  calma".
- **La agente no sale** (ni manos ni cara): la historia es del comprador.
- Ningún contrato ni documento de cierre en primer plano.
- Lugares nuevos: no repetir la cocina vacía de `contrato-renta`, la puerta de
  `quit-claim-deed` ni la casa móvil.

| Clave | Página | Lugar | Ángulo | Historia | Manos |
|---|---|---|---|---|---|
| `comprar-casa` | /bienes-raices/comprar-casa | Sala vacía de una casa en visita, ventana al patio de grava | Altura de pecho | "Visitamos la casa que podría ser nuestra" | Mujer de unos 40, piel morena, pulsera de cuentas de madera · hombre de unos 40, piel trigueña clara, camisa de lino arremangada |
| `comprar-terreno` | /bienes-raices/comprar-terreno | Lote de desierto en las afueras, montañas al fondo | Sobre el hombro | "Caminamos el lote antes de ofertar" | Mujer de unos 35, piel oliva oscura, anillo de turquesa, camisa de manga larga con protección solar |

**comprar-casa**
```
Chest-height view inside the empty living room of a single-story stucco house
during a home visit, warm afternoon light through a large window that looks
onto a backyard with gravel, an agave and a low block wall: in the
foreground, a woman's hands (in her early 40s, medium-brown skin, a wooden
bead bracelet) hold a clipboard with a printed checklist with a few items
ticked (blurred, unreadable lines), while a man's hands (in his early 40s,
light olive skin, a rolled-up linen shirt sleeve) pull a yellow tape measure
across the window frame. Bare light walls, wood-look floor, no furniture.
Hopeful, careful "could this be our home?" mood. No for-sale signs, no logos,
no realtor signs, no keys with bows, no readable text, no faces.
```
Revisar: que por la ventana no se vea un letrero de venta; que la cinta no
tenga marca legible.

**comprar-terreno**
```
Over-the-shoulder view standing on an empty desert lot on the outskirts of Las
Vegas in the golden hour, creosote bushes, gravel and distant mountains under
a clear sky, a few houses tiny on the horizon: a woman's hands (in her mid
30s, dark olive skin, a turquoise ring, the sleeve of a long-sleeve sun
shirt) hold a printed parcel map with simple outlines and one lot shaded
(lines only, no text), next to a wooden survey stake with orange flagging
tape stuck in the ground in front of her. She is cropped at the shoulder.
Thoughtful, patient "let's see it with our own eyes" mood. No for-sale signs,
no logos, no street signs, no readable text, no faces.
```
Revisar: que el plano no tenga números ni nombres legibles; que no aparezca
un letrero de "Land for sale".

**Alts propuestos** (ajustar a lo que salga; van en `src/data/bienes-raices/<clave>.ts`, ES y EN):

| Clave | Alt ES | Alt EN |
|---|---|---|
| `comprar-casa` | Pareja revisando una lista y midiendo una ventana en la sala vacía de una casa que visitan | Couple checking a list and measuring a window in the empty living room of a house they are visiting |
| `comprar-terreno` | Mujer con el plano de un lote frente a una estaca de medición en un terreno del desierto, con montañas al fondo | Woman holding a lot map in front of a survey stake on a desert lot, with mountains in the background |

## Escenas — DMV

Decidido 2026-12-04: **7 heroes propios, pilar incluido** (como Inmigración).
Hoy el pilar y `registracion-vehiculo` usan `dmv` del megamenú (sedán con
llaves y sobre), y las otras 5 toman prestada la imagen de otra categoría
(EIN, corralón, formularios de Inmigración, agenda, traducciones). La imagen
`dmv` del megamenú se queda solo en el megamenú. Las 7 páginas siguen en
`noindex` (pregunta 29), pero las imágenes no dependen de eso. Al poner los
heroes, el megamenú los muestra solo al pasar el cursor.

Reglas propias de DMV (además de las generales):

- **Somos preparadores independientes, no el DMV** (NRS 482.160). Sin logos
  ni letreros del DMV, sin escudo ni bandera de Nevada, sin edificios del DMV,
  ventanillas, kioscos ni filas. Ninguna escena en una oficina.
- **Nada que imite un documento oficial:** sin licencias de conducir ni
  tarjetas de identificación, sin títulos con sello o marca de agua, sin
  tarjetas de registración. Placas **fuera de cuadro** o lisas, sin letras ni
  números. Formularios con líneas borrosas, sin número (nada de VP 222, VP 012
  ni DMV 002 legibles).
- **Citas (ley SB 169, duda D1):** nada que sugiera que vendemos o
  adelantamos citas: sin tickets ni números de turno, sin relojes de urgencia.
  La cita la saca la persona en **su propio** celular, sin logo del DMV en la
  pantalla.
- **Traducciones (duda D4):** sin sellos de "certified" ni sellos de notary
  public en la traducción. Banderas de otros países tampoco.
- **No damos clases de manejo:** sin instructor, conos ni autos de escuela de
  manejo. Sin policías, patrullas ni multas.
- Lugares nuevos: no repetir el estacionamiento con el sedán del megamenú, el
  corralón, la casa móvil, la compuerta de la camioneta ni los lugares de
  Inmigración y Negocio.

| Clave | Página | Lugar | Ángulo | Historia |
|---|---|---|---|---|
| `servicios-dmv` | /dmv/ (pilar) | Entrada de una casa, puerta del conductor abierta, mañana | Altura de cintura | "Voy al DMV con todo listo" |
| `citas-dmv` | /dmv/citas-dmv | Comedor del personal de un hotel, en el descanso | Sobre el hombro | "Saco mi cita gratis, a mi nombre, en mi celular" |
| `formularios-dmv` | /dmv/formularios-dmv | Mesa del patio trasero, junto a un limonero | Cenital 3/4 | "Lleno el formulario con mis datos, en español" |
| `registracion-vehiculo` | /dmv/registracion-vehiculo | Cajuela abierta con cajas de mudanza frente a un edificio nuevo | Altura de cintura | "Me mudé a Nevada: registro mi carro" |
| `duplicado-titulo` | /dmv/duplicado-titulo | Patio lateral con un remolque utilitario | Altura de ojos | "Perdí el título de mi remolque" |
| `permiso-conducir` | /dmv/permiso-conducir | Escritorio de una adolescente en su cuarto, de tarde | Cenital 3/4 | "Estudio para mi permiso de aprendiz" |
| `traducciones-dmv` | /dmv/traducciones-dmv | Mesa de una cafetería tranquila, temprano | Primer plano | "Mi documento en español necesita traducción" |

**Manos** (distintas de las del megamenú y de las 43 heroes anteriores):

| Clave | Manos |
|---|---|
| `servicios-dmv` | Hombre de unos 50, piel morena, camisa vaquera de manga larga, anillo de matrimonio grueso |
| `citas-dmv` | Mujer de unos 35, piel morena, manga de uniforme gris de housekeeping sin logo, liga de pelo en la muñeca |
| `formularios-dmv` | Hombre de unos 65, piel trigueña oscura, reloj dorado, manga de camisa a rayas finas |
| `registracion-vehiculo` | Mujer de unos 30, piel oliva clara, reloj inteligente con correa rosa, sudadera gris arremangada |
| `duplicado-titulo` | Hombre de unos 45, piel clara bronceada con vello en el antebrazo, camiseta henley verde |
| `permiso-conducir` | Adolescente de unos 15, piel morena clara, pulseras de goma de colores, sudadera lila · madre de unos 45, piel morena, anillo de plata |
| `traducciones-dmv` | Mujer de unos 60, piel trigueña, pulsera de plata, uñas cortas con barniz coral |

### Prompts listos para pegar en Higgsfield

Cada bloque ya trae la referencia y el estilo hero: se pega entero.
Higgsfield → Image → **Nano Banana Pro**, proporción **4:5**, calidad máxima,
4 variantes, y subir `taxes-personales.png` como imagen de referencia.

**servicios-dmv** (pilar)
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Waist-height view from outside the open driver's door of a clean,
mid-size car parked in the driveway of a single-story stucco house in Las
Vegas, soft morning sun, a gravel yard with a small desert shrub softly out
of focus: a man's hands (in his early 50s, medium-brown skin, a long-sleeve
denim shirt, a thick wedding band) place a neat accordion folder with
colored tabs on the passenger seat, a car key on a plain ring hanging from
one finger. A pair of sunglasses and a water bottle sit in the cup holder.
Calm, prepared "I'm going with everything ready" mood. No license plates, no
DMV logos or signs, no Nevada seal, no ID cards, no readable text, no faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: que no se vea una placa ni una tarjeta en la carpeta; que la llave
no tenga logo de marca.

**citas-dmv**
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Over-the-shoulder view in a simple staff break room of a large hotel during
a lunch break, warm light from a high window, lockers and a vending machine
softly out of focus: a woman's hands (in her mid 30s, medium-brown skin, the
sleeve of a plain gray housekeeping uniform with no logo, a hair tie on her
wrist) hold her own phone showing a blurred calendar with one day selected
and a simple confirmation check mark (no logos, no readable text). On the
table, an open lunch container, a bottle of water and a small folder with a
few papers with blurred lines. She is cropped at the shoulder. Relieved,
"done in two minutes, in my own name" mood. No DMV logos, no hotel or casino
logos, no tickets, no queue numbers, no clocks, no readable text, no faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: que la pantalla no muestre un logo ni la palabra "DMV"; que el
uniforme no tenga logo de hotel o casino.

**formularios-dmv**
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Three-quarter top-down view of a weathered wooden table on a shaded backyard
patio in the morning, a potted lemon tree and a block wall softly out of
focus: a man's hands (in his mid 60s, dark tan skin, a gold watch, the cuff
of a thin-striped button-up shirt) fill in a printed form with a pen,
checking a box; the form shows only boxes and blurred, unreadable lines.
Beside it, a few original documents inside a clear plastic sleeve (blurred,
no seals), a pair of reading glasses, a small bilingual dictionary with a
plain cover and a cup of coffee. Patient, careful "I'm filling it out with my
own information" mood. No form numbers, no DMV logos, no Nevada seal, no ID
cards, no readable text, no faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: que el formulario no tenga un número ni un escudo arriba; que en la
funda no se vea una licencia.

**registracion-vehiculo**
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Waist-height view at the open trunk of a compact SUV parked in front of a
new apartment building in Las Vegas in the late afternoon, palm trees and
the building softly out of focus: inside the trunk, taped moving boxes and a
rolled rug. In the foreground, a woman's hands (in her early 30s, light olive
skin, a smartwatch with a pink strap, a rolled-up gray sweatshirt sleeve)
hold an open folder with a few papers with blurred lines on top of one box,
a pen in one hand and car keys in the other. The rear license plate area is
out of frame. Hopeful "I just moved to Nevada, now I register my car" mood.
No license plates, no car brand logos, no DMV logos, no Nevada seal, no
moving company logos, no readable text, no faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: que no aparezca la placa ni el logo del auto; que las cajas no
tengan marca de una empresa de mudanzas.

**duplicado-titulo**
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Eye-level view in the side yard of a house in Las Vegas in the afternoon,
next to a small open utility trailer with a mesh gate, a wooden fence and a
gravel path softly out of focus: a man's hands (in his mid 40s, fair tanned
skin with hair on the forearms, a green henley shirt) go through an open
expanding file folder resting on the trailer's fender, lifting a few papers
with blurred lines as if looking for one that is missing. A pair of work
gloves and a phone lie on the fender. The trailer has no license plate in
view. Slightly worried but practical "I lost my trailer's title, let's sort
it out" mood. No license plates, no titles with seals or watermarks, no DMV
logos, no Nevada seal, no readable text, no faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: que ningún papel parezca un título con borde decorativo o sello;
que el remolque no muestre placa.

**permiso-conducir**
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Three-quarter top-down view of a teenager's desk in her bedroom in the late
afternoon, warm light from a window, a corkboard and a small plant softly
out of focus: a teenage girl's hands (about 15, light-brown skin, colorful
rubber bracelets, a lilac hoodie sleeve) hold a highlighter over an open
driver's study booklet with a plain cover and simple road-sign drawings
(no readable text), next to handwritten flashcards held with a clip. From
the edge of the frame, her mother's hand (in her mid 40s, medium-brown skin,
a silver ring) places a thin folder with a few papers with blurred lines on
the desk. Excited, supportive "I'm studying for my learner's permit" mood.
No ID cards, no driver's licenses, no DMV logos, no Nevada seal, no driving
school logos, no readable text, no faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: que el folleto no tenga escudo ni la palabra "DMV" en la tapa; que
no aparezca ninguna tarjeta tipo licencia.

**traducciones-dmv**
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Close-up of a small wooden table in a quiet neighborhood coffee shop early in
the morning, soft window light, the counter softly out of focus behind: a
woman's hands (in her early 60s, light-brown skin, a silver bracelet, short
coral nails) compare two pages laid side by side, one finger on a line of
each: on the left, an original document printed in Spanish, and on the
right, a typed English page with a blank signature line at the bottom (both
with only blurred, unreadable text, no seals, no stamps, no emblems). A pair
of reading glasses, a pen and a cup of coffee are beside them. Careful,
reassured "every line has to match" mood. No flags, no stamps, no
"certified" text, no DMV logos, no Nevada seal, no ID cards, no readable
text, no faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: que ninguna hoja tenga sello, escudo o firma con nombre; que el
documento original no parezca una licencia ni un acta con sello.

**Alts propuestos** (ajustar a lo que salga; van en `src/data/dmv/<slug>.ts`, ES y EN; el pilar es `index.ts`):

| Clave | Alt ES | Alt EN |
|---|---|---|
| `servicios-dmv` | Hombre dejando una carpeta con separadores en el asiento de su carro, listo para salir | Man placing a tabbed folder on his car's passenger seat, ready to go |
| `citas-dmv` | Trabajadora sacando una cita en su celular durante su descanso | Worker booking an appointment on her phone during her break |
| `formularios-dmv` | Hombre mayor llenando un formulario en la mesa del patio, junto a sus documentos y lentes de lectura | Older man filling out a form at a patio table, next to his documents and reading glasses |
| `registracion-vehiculo` | Mujer con una carpeta de papeles sobre las cajas de mudanza en la cajuela de su carro | Woman holding a folder of papers on the moving boxes in her car's trunk |
| `duplicado-titulo` | Hombre buscando un papel en una carpeta apoyada en su remolque | Man looking for a paper in a folder resting on his trailer |
| `permiso-conducir` | Adolescente estudiando un folleto de manejo mientras su mamá le deja una carpeta en el escritorio | Teenager studying a driving booklet while her mother leaves a folder on her desk |
| `traducciones-dmv` | Mujer comparando un documento en español con su traducción al inglés en una cafetería | Woman comparing a Spanish document with its English translation at a coffee shop |

En los alts no usar "certificada", "oficial" ni "DMV autorizado"; tampoco
nombrar licencias ni títulos como si se vieran.

## Escenas — Formularios Corte

Decidido 2026-12-04: **6 heroes propios, pilar incluido** (como DMV). Hoy las
páginas toman prestadas imágenes de Notary Public y el pilar usa `corte` del
megamenú, que se queda solo en el megamenú. `ordenes-proteccion` y
`traducciones-corte` siguen en `noindex`, pero llevan imagen igual. Prompts
escritos mientras otra sesión construye las páginas: las claves son los slugs
del spec (`docs/superpowers/specs/2026-12-04-corte-otros-design.md`).

Reglas propias de Corte (además de las generales). **Junto con Inmigración, es
la categoría de más riesgo** (NRS 240A, "notarios"):

- **Preparadores de formularios, no abogados.** Sin mazos, balanzas, togas,
  jueces, edificios de la corte, diplomas ni escritorios de abogado. Ninguna
  escena en una oficina.
- **Nada oficial:** sin sellos ni escudos de la corte o de Clark County, sin
  banderas. Formularios con líneas borrosas, sin número.
- **Familia con dignidad:** en divorcio y custodia, nada melodramático
  (anillos sobre la mesa, fotos rotas, peleas). Sin caras de niños.
- **Órdenes de protección:** ninguna señal de violencia, lesiones, miedo,
  sombras de otra persona ni policías. Escena luminosa, segura y con apoyo.
- **Traducciones:** sin sellos de "certified", sin firmas con nombre.
- Lugares nuevos: no repetir los de las 50 heroes anteriores ni el comedor
  nocturno del megamenú `corte`.

| Clave | Página | Lugar | Ángulo | Historia |
|---|---|---|---|---|
| `formularios-corte` | /corte/ (pilar) | Sala de una casa, mesa de centro baja, temprano en la mañana | Cenital 3/4 | "Lleno mis formularios en español, a mi ritmo" |
| `divorcios` | /corte/divorcios | Mesa plegable en un departamento nuevo, pocas cosas aún | Altura de ojos | "Empiezo de nuevo y me organizo" |
| `custodia-ninos` | /corte/custodia-ninos | Mesa de la cocina, de tarde, con dibujos de niños en el refrigerador | Cenital 3/4 | "Pongo por escrito el horario de mis hijos" |
| `ordenes-proteccion` | /corte/ordenes-proteccion | Banca de un jardín tranquilo, a pleno día | Primer plano | "Estoy a salvo y doy el siguiente paso, con apoyo" |
| `small-claims` | /corte/small-claims | Mesa de trabajo de un pintor de casas, en su garaje | Cenital 3/4 | "No me pagaron el trabajo: junto mis pruebas" |
| `traducciones-corte` | /corte/traducciones-corte | Isla de una cocina, de noche, con luz cálida colgante | Cenital | "Mis pruebas en español necesitan traducción completa" |

**Manos:**

| Clave | Manos |
|---|---|
| `formularios-corte` | Mujer de unos 50, piel morena oscura, manga de cárdigan mostaza, anillo de plata con piedra verde |
| `divorcios` | Hombre de unos 40, piel trigueña, sin anillo (marca clara en el dedo), suéter gris de cuello redondo |
| `custodia-ninos` | Mujer de unos 35, piel clara, pulsera de cuentas hecha por un niño, manga de camisa de franela |
| `ordenes-proteccion` | Mujer de unos 30, piel morena, manga de chaqueta de mezclilla clara · mano de una amiga de unos 50, piel clara, reloj sencillo |
| `small-claims` | Hombre de unos 50, piel morena clara, manchas de pintura blanca en los nudillos, camiseta azul marino |
| `traducciones-corte` | Mujer de unos 45, piel trigueña clara, manicure nude, manga de blusa de seda verde |

### Prompts listos para pegar en Higgsfield (Corte)

Cada bloque ya trae la referencia y el estilo hero: se pega entero.
Higgsfield → Image → **Nano Banana Pro**, proporción **4:5**, calidad máxima,
4 variantes, y subir `taxes-personales.png` como imagen de referencia.

**formularios-corte** (pilar)
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Three-quarter top-down view of a low wooden coffee table in a tidy living
room early in the morning, soft light from a window with sheer curtains, a
sofa and a plant softly out of focus: a woman's hands (in her early 50s, deep
brown skin, a mustard cardigan sleeve, a silver ring with a small green
stone) sort a thick stack of printed forms into three neat piles with
colored paper clips, a pen resting on top. Beside them, a spiral notebook
with a short handwritten checklist (blurred), a mug of coffee and a pair of
reading glasses. Calm, organized "I'm doing this step by step, in my
language" mood. No gavels, no scales of justice, no courthouse, no flags, no
court seals, no readable text, no faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: que no aparezca un mazo, una balanza ni un sello de la corte en los papeles.

**divorcios**
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Eye-level view at a simple folding table in a small, newly rented apartment
with few belongings yet, afternoon light from a window, a couple of
unopened moving boxes and a lamp on the floor softly out of focus: a man's
hands (in his early 40s, light-brown skin, a faint pale line on the ring
finger where a ring used to be, a gray crewneck sweater) fill in a long
printed form with a pen, a few pages already completed and stacked to one
side. A glass of water and a phone face down nearby. Serene, dignified "I'm
starting over and getting organized" mood, not sad. No wedding rings on the
table, no torn photos, no gavels, no court seals, no readable text, no faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: nada melodramático (anillos sobre la mesa, fotos rotas); que el formulario no muestre un escudo.

**custodia-ninos**
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Three-quarter top-down view of a kitchen table in the late afternoon, warm
light, a refrigerator with children's crayon drawings softly out of focus
in the background: a woman's hands (in her mid 30s, fair skin, a
child-made beaded bracelet, a flannel shirt sleeve) write on a printed
weekly calendar grid with colored pens, two colors filling different days
(no readable words or numbers). Next to it, a folder with a few forms with
blurred lines, a child's small backpack on the chair and a box of crayons.
Caring, practical "I'm putting my kids' schedule in writing" mood. No
children's faces, no family photos with faces, no gavels, no court seals,
no readable text, no faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: que no salgan niños ni fotos con caras; que los dibujos no tengan letras.

**ordenes-proteccion**
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Close-up on a wooden bench in a calm, sunny garden in full daylight, green
plants and flowers softly out of focus: a woman's hands (in her early 30s,
medium-brown skin, a light denim jacket sleeve) rest on a closed plain
folder on her lap, holding a warm cup of tea, while a friend's hand (in her
50s, fair skin, a simple watch) rests gently on her forearm in support.
Bright, safe, hopeful "I'm safe and taking the next step, with support"
mood. No bruises, no injuries, no tears, no shadows of another person, no
broken objects, no police, no gavels, no court seals, no readable text, no
faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: que no haya ninguna señal de violencia, miedo ni lesiones; tono luminoso y sobrio.

**small-claims**
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Three-quarter top-down view of a workbench in a home garage in the
afternoon, paint cans and brushes softly out of focus: a man's hands (in his
early 50s, light-brown skin, small dried white paint marks on the knuckles,
a navy T-shirt sleeve) line up evidence in order: a printed invoice, a few
printed photos of a freshly painted room, printed text messages and a
calendar page, each with only blurred, unreadable text. A yellow highlighter
and a phone lie beside them. Determined, organized "they didn't pay me, so I
gather my proof" mood. No money, no gavels, no courthouse, no court seals,
no readable text, no faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: que la factura no tenga montos legibles; que no haya billetes.

**traducciones-corte**
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Top-down view of a kitchen island at night under a warm pendant light: a
woman's hands (in her mid 40s, light olive-brown skin, nude manicure, a green
silk blouse sleeve) clip together a set of pages: original documents in
Spanish (a receipt, a short contract, printed phone messages) and, under each
one, a typed English page of the same length with a blank signature line at
the bottom, all with only blurred, unreadable text. A paper clip box, a pen
and a cup of herbal tea are nearby. Careful, thorough "every page, complete"
mood. No stamps, no seals, no "certified" text, no flags, no gavels, no
readable text, no faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: sin sellos ni firmas con nombre; que no se parezca a la de `traducciones-dmv` (cafetería, dos hojas).

**Alts propuestos** (ajustar a lo que salga; van en `src/data/corte/<slug>.ts`, ES y EN; el pilar es `index.ts`):

| Clave | Alt ES | Alt EN |
|---|---|---|
| `formularios-corte` | Mujer ordenando formularios en tres montones sobre la mesa de centro de su sala | Woman sorting forms into three piles on her living room coffee table |
| `divorcios` | Hombre llenando un formulario largo en una mesa plegable de su departamento nuevo | Man filling out a long form at a folding table in his new apartment |
| `custodia-ninos` | Mano de una madre marcando con colores un calendario semanal en la mesa de la cocina | A mother's hand marking a weekly calendar with colored pens at the kitchen table |
| `ordenes-proteccion` | Mano de una amiga apoyada en el brazo de una mujer que sostiene una taza de té y una carpeta en un jardín | A friend's hand resting on the arm of a woman holding a cup of tea and a folder in a garden |
| `small-claims` | Pintor ordenando una factura, fotos de su trabajo y mensajes impresos sobre su mesa de trabajo | House painter lining up an invoice, photos of his work and printed messages on his workbench |
| `traducciones-corte` | Mujer uniendo con clips documentos en español y sus traducciones al inglés en la isla de la cocina | Woman clipping Spanish documents to their English translations on a kitchen island |

## Escenas — Otros Servicios

Decidido 2026-12-04: **7 heroes propios, pilar incluido.** La imagen `otros`
del megamenú (laptop en cafetería) se queda solo en el megamenú; hoy DMV la
usaba prestada y ya no.

Reglas propias de Otros (además de las generales):

- **No somos agencia del gobierno** (DETR, Vital Records, cortes,
  consulados): sin logos, escudos, banderas ni edificios de gobierno. Sin
  oficinas ni ventanillas.
- **Tickets:** sin policías, patrullas, placas ni escudos en el ticket. Nada
  de "pelear" el ticket: la historia es revisar y pagar.
- **Desempleo:** tono sereno, sin angustia ni billetes.
- **Actas:** ningún acta con sello o borde decorativo; la copia la emite el
  gobierno.
- **Citas (SB 169):** la cita la saca la persona, a su nombre; nosotros
  acompañamos. Sin banderas ni águilas, pasaporte de tapa lisa.
- **Copias y fax:** sin marca visible en la copiadora.

| Clave | Página | Lugar | Ángulo | Historia |
|---|---|---|---|---|
| `otros-servicios` | /otros/ (pilar) | Organizador de pared en el pasillo de una casa | Altura de ojos | "Tengo varios pendientes sueltos y los resuelvo" |
| `tickets-transito` | /otros/tickets-transito | Asiento del conductor de un carro estacionado, celular en el soporte | Sobre el hombro | "Reviso mi ticket y lo pago a tiempo" |
| `aplicacion-empleo` | /otros/aplicacion-empleo | Mesa del comedor, camisa de trabajo planchada colgada atrás | Altura de ojos | "Aplico a mi nuevo trabajo" |
| `desempleo` | /otros/desempleo | Sillón de la sala, de mañana, con una manta | Altura de pecho | "Perdí mi trabajo: pido mi beneficio con calma" |
| `duplicado-actas` | /otros/duplicado-actas | Mesón de la cocina, temprano, con una lonchera escolar | Cenital 3/4 | "Necesito el acta de mi hija para la escuela" |
| `ayuda-citas` | /otros/ayuda-citas | Mesa del comedor con mantel tejido, abuelo y nieta | Sobre el hombro | "Mi nieta me acompaña a sacar la cita, a mi nombre" |
| `copias-impresiones-fax` | /otros/copias-impresiones-fax | Vidrio de una fotocopiadora grande, tapa abierta | Cenital 3/4 | "Copio y envío mis documentos al momento" |

**Manos:**

| Clave | Manos |
|---|---|
| `otros-servicios` | Hombre de unos 30, piel morena oscura, pulsera de cuero trenzado, manga de camisa de cuadros arremangada |
| `tickets-transito` | Hombre de unos 25, piel trigueña, reloj deportivo negro, manga de sudadera verde olivo |
| `aplicacion-empleo` | Mujer de unos 22, piel morena clara, uñas cortas lila, anillo fino dorado |
| `desempleo` | Hombre de unos 55, piel clara bronceada, argolla de matrimonio, manga de camiseta de trabajo gris |
| `duplicado-actas` | Padre de unos 35, piel morena, reloj de acero, manga de camisa de mezclilla oscura |
| `ayuda-citas` | Abuelo de unos 75, piel trigueña con manchas de la edad, manga de suéter café · nieta de unos 18, piel trigueña clara, uñas sin pintar |
| `copias-impresiones-fax` | Mujer de unos 40, piel oliva, manga de blazer azul, reloj dorado delgado |

### Prompts listos para pegar en Higgsfield (Otros)

Cada bloque ya trae la referencia y el estilo hero: se pega entero.
Higgsfield → Image → **Nano Banana Pro**, proporción **4:5**, calidad máxima,
4 variantes, y subir `taxes-personales.png` como imagen de referencia.

**otros-servicios** (pilar)
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Eye-level view of a small wall organizer in the hallway of a home in the
morning, soft light, a coat hook with a jacket and a key bowl softly out of
focus: a man's hands (in his early 30s, deep brown skin, a braided leather
bracelet, a rolled-up plaid shirt sleeve) pin a sticky note with a short
handwritten list (blurred) next to clipped envelopes and a couple of papers
with blurred lines in the organizer's pockets. Practical, upbeat "I have a
few loose errands and I'm sorting them out" mood. No government logos, no
seals, no readable text, no faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: que los sobres no tengan logos ni direcciones legibles.

**tickets-transito**
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Over-the-shoulder view from the driver's seat of a parked car in the
afternoon, sunlight through the windshield, a quiet street softly out of
focus: a man's hands (in his mid 20s, light-brown skin, a black sports watch,
an olive green hoodie sleeve) hold a folded paper ticket with only blurred,
unreadable print while the other hand taps a phone in a dashboard mount that
shows a blurred payment screen with a simple check mark. He is cropped at the
shoulder. Relieved, responsible "I check my ticket and pay it on time" mood.
No police, no patrol cars, no badges, no court seals, no license plates, no
car brand logos, no readable text, no faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: que el ticket no tenga escudo ni logo de policía; que no se vea una patrulla por el vidrio.

**aplicacion-empleo**
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Eye-level view at a dining table in the evening, warm lamp light, a freshly
ironed white work shirt on a hanger hooked on a door frame softly out of
focus behind: a young woman's hands (about 22, light-brown skin, short lilac
nails, a thin gold ring) type on a laptop showing a blurred online job
application with empty fields and a progress bar. Beside it, a printed
one-page résumé with blurred lines, a pen and a glass of iced tea. Hopeful,
motivated "I'm applying for my new job" mood. No company logos, no brand
names on the shirt or laptop, no readable text, no faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: que la camisa y la laptop no tengan logos; que el currículum no tenga un nombre legible.

**desempleo**
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Chest-height view of a man sitting on a living room armchair in the
morning, soft daylight, a knitted throw on the armrest and a window softly
out of focus: his hands (in his mid 50s, fair tanned skin, a wedding band,
the sleeve of a gray work T-shirt) hold a pen over a notebook on his knee
with a short list of dates and employers (blurred), next to a phone on
speaker resting on the armrest with a blurred call screen, and a few pay
stubs held with a clip (blurred). Steady, composed "I lost my job, and I'm
applying for my benefits calmly" mood, not desperate. No government logos,
no money, no readable text, no faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: tono sereno, sin angustia; los talones de pago sin montos legibles.

**duplicado-actas**
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Three-quarter top-down view of a kitchen counter early in the morning, warm
light, a child's lunchbox and an apple beside a school enrollment folder:
a father's hands (in his mid 30s, medium-brown skin, a steel watch, a dark
denim shirt sleeve) fill in a one-page request form with a pen and a stamped
envelope ready beside it (blurred address, no logos). A small plain photo
ID card face down and a phone are nearby. Practical, caring "I need my
daughter's birth certificate for school" mood. No birth certificates, no
seals, no government logos, no children's faces, no readable text, no
faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: que no aparezca un acta con sello o borde decorativo; la tarjeta solo boca abajo.

**ayuda-citas**
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Over-the-shoulder view at a dining table with a crocheted tablecloth in
the afternoon, warm window light: an older man's hands (in his mid 70s,
light-brown skin with age spots, a brown sweater sleeve) rest on a laptop
trackpad while a young woman's hand (about 18, light olive skin) points
patiently at a blurred calendar on the screen. Next to the laptop, an open
plain folder with a few documents (blurred), a passport with a plain dark
cover and no emblem, and reading glasses. Patient, warm "my granddaughter
helps me book my own appointment" mood. No flags, no eagles, no consulate or
government logos, no emblem on the passport, no readable text, no faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: que el pasaporte no tenga escudo ni águila; que la pantalla no muestre un logo del consulado.

**copias-impresiones-fax**
```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.

Three-quarter top-down view of the scanner glass of a large office copier
with the lid open, the green scanning light glowing softly: a woman's hands
(in her early 40s, olive skin, a navy blazer sleeve, a thin gold watch)
place a document face down on the glass and line it up with the edge
guides. On the side tray, a small stack of freshly printed copies and a
phone showing a blurred PDF. Quick, efficient "I copy and send my documents
right away" mood. No brand names or logos on the copier, no readable text,
no faces.

Style: photorealistic editorial photo, warm natural light with natural
contrast and soft shadows, warm color grading, real-life and unstaged
feeling. Warm color palette. Composition: keep the main action inside the
central horizontal band, between 30% and 70% of the image height, and within
the central 70% of the width. The top and bottom quarters must be calm,
simple background that can be cropped. The photo must fill the whole 4:5
frame: no borders, no blurred or extended bands, no second image. No faces.
Papers and screens show only blurred, unreadable text: no logos, no seals,
no emblems, no form numbers. No watermarks. Vertical 4:5, high resolution.
```
Revisar: que la copiadora no tenga marca visible (Canon, Xerox, HP).

**Alts propuestos** (ajustar a lo que salga; van en `src/data/otros/<slug>.ts`, ES y EN; el pilar es `index.ts`):

| Clave | Alt ES | Alt EN |
|---|---|---|
| `otros-servicios` | Hombre pegando una nota con su lista de pendientes en un organizador de pared con sobres | Man pinning a to-do note on a wall organizer full of envelopes |
| `tickets-transito` | Conductor revisando un ticket de tránsito y pagándolo en su celular dentro del carro | Driver checking a traffic ticket and paying it on his phone inside his car |
| `aplicacion-empleo` | Joven llenando una aplicación de empleo en su laptop, con su currículum impreso al lado | Young woman filling out a job application on her laptop, next to her printed résumé |
| `desempleo` | Hombre tomando notas en un cuaderno durante una llamada, sentado en el sillón de su sala | Man taking notes in a notebook during a phone call, sitting in his living room armchair |
| `duplicado-actas` | Padre llenando una solicitud junto a la lonchera y la carpeta escolar de su hija | Father filling out a request form next to his daughter's lunchbox and school folder |
| `ayuda-citas` | Nieta ayudando a su abuelo a sacar una cita en la laptop, junto a una carpeta y su pasaporte | Granddaughter helping her grandfather request his own appointment on a laptop, next to a folder and his passport |
| `copias-impresiones-fax` | Manos colocando un documento sobre el vidrio de una fotocopiadora con la luz de escaneo encendida | Hands placing a document on a copier's glass with the scanning light on |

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

1. Guardar los PNG en `datams\servicios\<grupo>\` (`irs`, `itin-ein`, `notary-public`, `negocio`, `inmigracion`, `bienes-raices`, `dmv`, `corte`, `otros`) con el
   nombre de su clave. Revisar los bordes de arriba y abajo.
2. `node scripts/build-service-images.mjs <grupo> ../datams/servicios/<grupo>`.
3. Cambiar el `heroImg` de cada página y su alt (dos líneas por página).
4. Revisar el hero a 360, 768 y 1280px y ajustar `imagePosition` si hace falta.
5. Opcional (duda 21): usar estas imágenes en las PhotoCards que hoy no calzan
   con su tema.
