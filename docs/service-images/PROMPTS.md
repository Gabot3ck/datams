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
No faces. Papers and screens show only blurred, unreadable text: no logos, no
seals, no emblems, no form numbers. No watermarks. Vertical 4:5, high
resolution.
```

## Manos

Distintas de las 14 del megamenú (ver su tabla) y entre sí.

| Clave | Manos |
|---|---|
| `todos-los-estados` | Mujer de unos 40, piel clara con pecas, camisa de mezclilla arremangada |
| `extension` | Hombre de unos 40, piel morena oscura, puño de camisa de trabajo arremangado |
| `enmiendas` | Mujer de unos 50, piel trigueña, manga de uniforme médico (scrubs) |
| `seguimiento-reembolso` | Hombre de unos 30, piel oliva clara, manga de sudadera gris |
| `formularios-1099` | Mujer de unos 28, piel morena clara, coletero en la muñeca |

## Escenas — Taxes

Ninguna repite lugar con el megamenú de Taxes (escritorio en casa, taller,
cocina) ni con el slide 4 del hero (camioneta de reparaciones).

| Clave | Página | Lugar | Ángulo | Historia | Estado |
|---|---|---|---|---|---|
| `todos-los-estados` | /taxes/todos-los-estados | Departamento recién llegado | Altura de ojos | "Me mudé de estado este año" | Pendiente |
| `extension` | /taxes/extension | Mesa de comedor, atardecer | Cenital 3/4 | "Se me acabó el tiempo" | Pendiente |
| `enmiendas` | /taxes/enmiendas | Buzones de un edificio | Altura de ojos | "Llegó un formulario después de declarar" | Pendiente |
| `seguimiento-reembolso` | /taxes/seguimiento-reembolso | Sofá de la sala | Sobre el hombro | "¿Cuándo llega mi reembolso?" | Pendiente |
| `formularios-1099` | /taxes/formularios-1099 | Auto de reparto / rideshare | Desde el asiento trasero | "Trabajo por mi cuenta" | Pendiente |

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

## Alts propuestos (ES)

Para cuando se cambien los imports. Ajustar a lo que realmente salga en la
imagen elegida (WCAG 1.1.1).

| Clave | Alt |
|---|---|
| `todos-los-estados` | Manos rotulando cajas de mudanza en un departamento nuevo |
| `extension` | Agenda abierta y sobres sin abrir sobre una mesa al atardecer |
| `enmiendas` | Mano sacando un sobre de un buzón de edificio |
| `seguimiento-reembolso` | Celular con una barra de progreso en la sala de una casa |
| `formularios-1099` | Auto de reparto con un sobre y recibos en el asiento |

## Después de generar

1. `node scripts/build-service-images.mjs taxes <carpeta>`.
2. Cambiar el `heroImg` de cada página y su alt (dos líneas por página;
   esperar a que termine el agente que trabaja en las páginas de Taxes).
3. Revisar el hero a 360, 768 y 1280px y ajustar `imagePosition` si hace falta.
4. Opcional (duda 21): usar estas imágenes en las PhotoCards que hoy no calzan
   con su tema.
