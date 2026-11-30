# Prompts de imágenes del megamenú

Una imagen por subcategoría (14). Se muestran a la derecha del panel del
megamenú (desktop, ≥990px) en una caja vertical de 288–320px de ancho y
≥400px de alto con `object-cover`: si el panel crece (más servicios), se
recortan los costados. **La acción principal va en el 70% central del ancho.**

## Especificaciones

| | |
|---|---|
| Herramienta | Higgsfield → Image → **Nano Banana Pro** |
| Proporción | **4:5** vertical (si no aparece, 3:4) |
| Calidad | La máxima (las de Higgsfield salen 3712×4608) |
| Variantes | 4 por prompt, elegir una |
| Formato entregado | **PNG original, sin comprimir ni pasar por Canva** (una sola compresión, la del script) |
| Salida en el repo | `src/assets/images/megamenu/datamultiservices-<clave>.webp`, 960×1200 (~90 KB) |
| Proceso | `node scripts/build-megamenu-images.mjs <carpetaFuente>` |

En la carpeta fuente, cada archivo se nombra con su **clave**
(p. ej. `taxes-personales.png`). Al correr el script la imagen aparece sola en
el menú; las que falten siguen mostrando el fondo gris. Los PNG (~29 MB) no se
commitean.

## Lecciones de las 3 primeras (2026-11-29)

1. **Repetir mesa = misma imagen.** Con "copia la mesa y el ángulo de la
   referencia", personales, negocio e IRS salieron con la misma mesa, lámpara y
   taza: al cambiar de pestaña parecía que no cambiaba nada.
2. **Un lugar que cuente quién es el cliente** funciona mejor que objetos sobre
   una mesa. El taller de `taxes-negocio` dice "trabajador independiente" sin
   texto.
3. **Variar el ángulo:** altura de ojos con fondo, cenital, primer plano, macro.
4. **Objetos del oficio o de la vida del cliente** además de los papeles.
5. ~~Acento vino visible~~ → **vino opcional y natural** (revisado con la serie
   completa, ver 7). Nunca dos objetos vino (la v1 de negocio tenía dos tazas).
6. Lo que da unidad a la serie es **la luz cálida y el color**, no el lugar.
7. **Forzar el vino se nota.** Con "un objeto vino obligatorio" el modelo lo
   pone donde más se ve: puerta vino, portapapeles vino en el auto, delantales
   vino en dos personas. Se ve armado. El color de marca ya está en la
   interfaz; en la foto solo si encaja (el moño de la niña en `bienes-raices`).
8. **Escenas dentro de la oficina deben parecerse a la oficina real**
   (escritorios oscuros, sillas de cuero negras, monitores, impresora). Notary
   Public se rehace con una foto real de la oficina como referencia del lugar
   (pendiente: foto del escritorio o mostrador). `otros` salió de la oficina:
   ahora muestra al cliente en una cafetería.
9. **Una historia con emoción** gana a "objetos sobre una mesa": el reencuentro
   en el aeropuerto y la familia frente a su casa son las más fuertes.
10. **Pinterest sirve para ideas, no como referencia.** Sin marca de agua ≠
    libre: casi todo es stock (Getty, iStock, Adobe) subido sin licencia.
    Describir la idea con palabras; no subir esas fotos a Higgsfield. Si hace
    falta una foto de referencia: Unsplash o Pexels. Guardarlas como
    `<clave>-refe.jpg` (el script y git las ignoran).

## Reglas de contenido (legales y de marca)

- **Sin caras.** Manos, objetos, lugares o personas de espaldas / cortadas a la
  altura de los hombros. Evita personas generadas por IA que parezcan clientes
  o empleados reales (ver CLAUDE.md, slides 3 y 4 del hero).
- **Manos variadas** (edad, género, tono de piel): ver tabla abajo.
- **Nada que sugiera despacho de abogados:** sin mazos de juez, balanzas de la
  justicia ni libros de leyes (NRS 240.085 / 240A.150).
- **Nada que sugiera respaldo del gobierno:** sin logos ni sellos del IRS,
  USCIS, DMV o el Departamento de Estado, sin águilas, sin escudos, sin
  pasaportes ni tarjetas que imiten documentos reales, sin placas legibles.
  Formularios con aspecto genérico de "tax form" están bien si no se lee
  "IRS", "Department of the Treasury" ni un número de formulario.
- Sin texto legible, sin logos, sin marcas de agua.

## Manos

| Clave | Manos |
|---|---|
| `taxes-personales` | Hombre adulto, piel clara-trigueña, anillo de matrimonio |
| `taxes-negocio` | Hombre de unos 30, piel morena, manos de trabajo, manga de franela |
| `ayuda-irs` | Mujer de unos 60, piel trigueña, pulsera sencilla |
| `itin-ein` | Mujer joven (20s), piel morena clara, uñas cortas naturales |
| `notary-poderes` | Firma: hombre mayor, piel morena oscura · sostiene la hoja: mujer, manga de blazer |
| `inmigracion-tramites` | Pareja: mujer de unos 30, piel morena + hombre piel trigueña, camiseta (v4) |
| `inmigracion-documentos` | Mujer de unos 30, piel morena, sin anillo, cárdigan (corrección: la v1 repitió las manos de `taxes-personales`) |
| `bienes-raices` | Familia hispana de 4, de espaldas |
| `negocio` | Dueña: mujer de unos 40, piel trigueña, delantal de lino · clienta: mano que paga con tarjeta |
| `dmv` | Hombre de unos 50, piel bronceada, camisa de trabajo de manga corta |
| `corte` | Mujer de unos 30, piel morena oscura, suéter |
| `otros` | Hombre joven (20s), piel morena oscura, manga de sudadera |

Las demás escenas no llevan manos. Si el modelo aclara la piel o copia las
manos de la referencia, corregir con:
`Edit the base image. Keep everything exactly as it is. Change only: the hands must belong to [descripción], natural skin texture.`

## Cómo armar cada prompt

**1. Imagen de referencia:** subir `taxes-personales.png` y empezar con:

```
Use the reference image ONLY for lighting and color grading (warm tones,
natural contrast). Do NOT copy its desk, lamp, mug, setting, camera angle,
objects or composition. This must look like a different place.
```

**2. La escena** (abajo, una por clave).

**3. Bloque de estilo** (al final, siempre igual):

```
Style: photorealistic editorial photo, warm natural light with natural contrast
and soft shadows, warm color grading, real-life and unstaged feeling. Warm
color palette; if a wine-red (#8B1D28) object fits naturally in the scene,
include ONE small one (a mug, a notebook, a scarf), never the main subject.
No other red objects. Keep the main action in the central 70% of the width.
No faces. Papers show only blurred, unreadable text: no logos, no seals, no
emblems. No watermarks. Vertical 4:5, high resolution.
```

(Versión anterior, descartada por forzar el vino: "One single wine-red accent
object… Hands only". Las aprobadas antes del cambio se generaron con ella.)

**Recorte:** si el sujeto sale chico a 320px, no regenerar: agregar la clave a
`CROPS` en `scripts/build-megamenu-images.mjs` (hoy: `bienes-raices`).

**Correcciones:** editar la imagen elegida (no regenerar) con un cambio o dos
por vez: `Edit the base image. Keep everything exactly as it is. Change only: …`

## Escenas

| Clave | Subcategoría | Lugar | Ángulo | Acento vino | Estado |
|---|---|---|---|---|---|
| `taxes-personales` | Taxes Personales / Personal Taxes | Escritorio en casa | Cenital 3/4 | Carpeta | ✅ aprobada |
| `taxes-negocio` | Taxes de Negocio / Business Taxes | Taller | Altura de ojos | Clip | ✅ aprobada |
| `ayuda-irs` | Ayuda con el IRS / IRS Help | Cocina | Altura de ojos | Taza | ✅ aprobada (v2) |
| `itin-ein` | ITIN & EIN | Departamento | Altura de ojos | Mochila | ✅ aprobada |
| `notary-poderes` | Poderes y Autorizaciones | Oficina real | Primer plano | — | ✅ aprobada (v2, oficina real) |
| `notary-documentos` | Documentos Legales | Oficina real | Cenital | — | ✅ aprobada (v2, oficina real) |
| `notary-apostillas` | Apostillas | Oficina real | Macro | — | ✅ aprobada (v2, oficina real) |
| `inmigracion-tramites` | Trámites Migratorios | Mesa de centro de la sala (armando el expediente) | Cenital | Opcional | ✅ aprobada por el cliente (v4 con certificados corregidos; se aceptan fotos boca arriba y dos libretas vino) |
| `inmigracion-documentos` | Documentos y Apoyo Migratorio | Junto a la maleta | Cenital 3/4 | Maleta | ✅ aprobada por el cliente (v1 tal cual; se aceptan manos parecidas a `taxes-personales` y "DICTIONARY" legible) |
| `bienes-raices` | Bienes Raíces | Frente de la casa (Las Vegas) | Contrapicado, de espaldas | Moño de la niña | ✅ aprobada (v2, con recorte) |
| `negocio` | Business Services | Tienda de barrio | Sobre el hombro | Moño en la repisa | ✅ aprobada (v3, con recorte) |
| `dmv` | Servicios DMV | Estacionamiento de Las Vegas | Altura de ojos | — | ✅ aprobada (v2) |
| `corte` | Formularios para la Corte | Escritorio en casa, de noche | Altura de ojos | — | ✅ aprobada por el cliente (v2 tal cual; se acepta "1040" legible). Prompt v3 queda como alternativa |
| `otros` | Otros Servicios | Mesa de cafetería, mañana | Cenital | Opcional | ✅ aprobada (v2) |

### Taxes

**taxes-personales** — ✅ aprobada (se generó sin referencia; es la referencia de la serie)
```
Top-down three-quarter view of a family's tax paperwork neatly arranged on a
desk: a few income forms with blurred gray lines, a simple calculator, a pen,
and a wine-red folder. A pair of adult hands sorts the papers; a child's
crayon drawing peeks from under the folder, hinting at a family.
```
Corrección aplicada: `Change only: remove the two blurry gray smudges on the stack of papers in the center…`

**taxes-negocio** — ✅ aprobada (v2; la v1 repetía la mesa de la 1 y tenía dos tazas vino)
```
Eye-level view of the counter of a small auto repair or handyman shop: a
tablet showing a blurred bar chart leans against a toolbox, receipts in small
stacks held with a wine-red binder clip, a work apron hanging in the soft
background with tools on a pegboard. One hand holds a receipt: a Hispanic man
in his 30s, medium-brown skin, slightly work-worn hands, rolled-up flannel
sleeve.
```

**ayuda-irs** — ✅ aprobada (v2; la v1 repetía la mesa y la lámpara de la 1)
```
Eye-level view of a home kitchen counter by a window, late afternoon: a small
pile of household mail and an opened plain white envelope (no logos, no seals,
no eagle). A woman's hands (in her 60s, light-brown skin, a simple thin
bracelet) hold the unfolded letter, lines blurred and unreadable. Reading
glasses on the counter, a wine-red ceramic mug beside them. Soft background:
kitchen out of focus with a fruit bowl and plants, no people.
```

### ITIN / EIN

**itin-ein**
```
Eye-level view of a small apartment dining table by a window: a young woman's
hand (in her 20s, light-tan skin, short natural nails) fills in a blank
application form with a pen, boxes and lines unreadable. Beside the form: a
closed passport with a plain dark cover and no emblem, a phone face down and
a set of keys. A wine-red backpack rests on the chair next to her. Soft
background: a few plants and a bright window, out of focus.
```

### Notary Public

> ✅ v2 aprobadas (2026-11-30), hechas con **fotos reales de la oficina** como referencia del lugar
> (ver lección 8). El usuario autorizó (2026-11-30) subir a Higgsfield los
> cuadros del video con el equipo real (`src/assets/images/office/`); las
> imágenes generadas siguen **sin caras**.
>
> Referencias: imagen 1 = foto del equipo en la oficina
> (`../datams/WhatsApp Image 2026-05-18 at 8.33.42 PM.jpeg`, 2048px: pared gris
> pizarra con textura, escritorios y sillas negras, cuadro de "La gran ola",
> uniforme negro con camisa blanca); imagen 2 = `taxes-personales.png` (solo luz
> y color). Los cuadros del video (`src/assets/images/office/`) son de menor
> calidad: solo como respaldo. Inicio de los tres prompts:
>
> ```
> Image 1 is a real photo of our office: use it as the reference for the PLACE
> (same dark slate-gray textured walls, matte black desks, black office chairs,
> black and white staff uniforms). Do NOT include the people from image 1 and
> show no faces. Image 2: use ONLY for lighting and color grading (warm tones,
> natural contrast); do not copy its desk, objects or composition.
> ```
> Después la escena v2 y el bloque de estilo de siempre.

**notary-poderes** — ✅ aprobada (v2, oficina real)
```
Close-up at desk level on a matte black desk like the ones in image 1: a hand
signs a document with an elegant pen (an older man, deep brown skin, white
shirt cuff), while a second person's hand gently holds the page flat (a woman,
black suit-jacket sleeve over a white shirt cuff, like the uniforms in image
1). The
document rests on an open wine-red leather folder. A handheld notary embosser
with a blank face (no text) sits at the edge of the frame, softly out of
focus. Background softly blurred: a black office chair and the dark
slate-gray textured wall from image 1.
```

**notary-documentos** — ✅ aprobada (v2, oficina real)
```
Top-down view of the corner of a matte black desk like the ones in image 1: a
tidy stack of documents held with a binder clip, a fountain pen lying across
the top, and a rubber stamp with a blank face next to a closed ink pad. An
open wine-red document box holds neatly filed folders beside the stack. The
edge of a black keyboard at the frame border. No people. They must not look
like tax forms.
```

**notary-apostillas** — ✅ aprobada (v2, oficina real)
```
Macro close-up of the corner of an official-looking certificate lying on a
matte black desk: a blank embossed gold foil seal sticker with a short
wine-red ribbon attached, the paper texture visible, text blurred and
unreadable. Behind it, very softly out of focus: a decorative desk globe and
the dark slate-gray textured wall from image 1, and the corner of a closed
passport with a plain cover and no emblem. No people.
```

### Notary Public — v1 (descartadas: oficina blanca genérica)

**notary-poderes** — v1 provisoria (oficina blanca genérica, no coincide con la real)
```
Close-up at desk level in a bright, simple office: a hand signs a document
with an elegant pen (an older man, deep brown skin, shirt cuff), while a
second person's hand gently holds the page flat (a woman, dark blazer
sleeve). The document rests on an open wine-red leather folder. A handheld
notary embosser with a blank face (no text) sits at the edge of the frame,
softly out of focus.
```

**notary-documentos**
```
Top-down view of an office shelf or side table: a tidy stack of documents
held with a binder clip, a fountain pen lying across the top, and a rubber
stamp with a blank face next to a closed ink pad. An open wine-red document
box holds more neatly filed folders beside the stack. No people.
```

**notary-apostillas**
```
Macro close-up of the corner of an official-looking certificate: a blank
embossed gold foil seal sticker with a short wine-red ribbon attached, the
paper texture visible, text blurred and unreadable. Behind it, very softly
out of focus: a vintage world map and the corner of a closed passport with a
plain cover and no emblem. No people.
```

### Inmigración

**inmigracion-tramites** — ✅ aprobada tal cual (v4): el foco es **hacer el trámite**, no la familia. Lo propio de un trámite migratorio (expediente grande con separadores, lista de documentos, evidencia, sobre para enviar) y dos personas armándolo juntas, para distinguirla de `itin-ein`, `corte` y `ayuda-irs`
```
Top-down view of a living room coffee table covered with an immigration
application being assembled: a thick stapled packet of forms, an accordion
file folder with colored tabs, a checklist with some items ticked, copies of
certificates, a few printed family snapshots lying face down, and a large
plain mailing envelope. Two people's hands work together: a woman's hands
(in her 30s, medium-brown skin) slide a document into a tabbed section while
a man's hands (light-brown skin, plain t-shirt sleeve) check items on the
list with a pen. Organized, focused, hopeful mood. All text blurred and
unreadable: no form numbers, no government logos, no seals, no flags, no
faces.
```
Revisar: que no se lea "I-130"/"I-485" ni haya logo de USCIS; fotos boca abajo; 4 manos bien formadas.

v3 descartada antes de generar (videollamada): ponía el foco en la familia, no en el trámite.

Descartadas:
- v1, carpeta sobre un sillón: no transmitía inmigración, agregó manos, caras en portarretratos.
- v2, aeropuerto con pasaporte y pase de abordar: se lee "viaje / agencia de viajes", no trámite migratorio (el bolso del niño se corrigió, pero el concepto no funcionaba).
- Bandera de EE.UU. con sombras (Pinterest): banderas y colores patrios son el recurso típico del fraude de "notarios" (USCIS/FTC); tono político; sin licencia.
- Reencuentro en el aeropuerto (Pinterest, IA): caras claras, artefactos de IA, 1:1, sin licencia.
- Mesa familiar (generada): cálida y rescatable con recorte (19% arriba quita las caras), pero no convenció. Archivo: `inmigracion-tramites-3png.png`.

```
Over-the-shoulder view on a living room sofa in the evening, lit by a warm
table lamp: a man's hands (in his 30s, light-brown skin, plain gray t-shirt
sleeve) hold a smartphone horizontally during a video call. On the screen,
heavily blurred and soft, two elderly grandparents wave from another home far
away: only their shapes, warm colors and a raised hand are visible, no
recognizable faces. A child's small hand rests on the man's forearm, as if
watching the call with him. No brand logos on the phone, no readable text,
no flags, no faces in the room.
```
Si la pantalla sale nítida: `Edit the base image. Keep everything exactly as it is. Change only: blur the phone screen heavily so the people on it are soft shapes with no recognizable faces.`

**inmigracion-documentos**
```
Three-quarter top-down view of a bedroom bench next to a partly packed
wine-red suitcase: two closed passports with plain dark covers (no emblems,
no text), two sheets of paper laid side by side as an original and its
translation, lines blurred and unreadable, and a pocket bilingual dictionary.
Folded clothes in the suitcase. No people.
```

### Real Estate

**bienes-raices** — ✅ aprobada (v2; la v1 tenía la puerta vino forzada y una mano que salía del borde de la puerta). Idea tomada de una foto de Pinterest, descrita con palabras y adaptada a Las Vegas (grava en vez de pasto, familia hispana, sin cartel)
```
Low-angle view from behind of a Hispanic family of four standing in the
front yard of their new single-story Las Vegas home: beige stucco walls, a
tile roof, desert landscaping with gravel, agave and small palm trees. The
father has his arm around the mother; she carries their young daughter on
her hip, and their son stands beside them. Everyone faces the house, seen
only from behind: no faces visible. Wide sky with soft late-afternoon
clouds. No signs, no house numbers, no "for sale" or "sold" signs.
```
Acento vino: `if a wine-red object fits naturally, include ONE small one (e.g. the girl's hair bow)`. Recorte en `CROPS` del script (familia más grande).

### Más Servicios

**negocio** — ✅ aprobada (v3; la v2, panadería, tenía delantales vino en las dos personas y se veía de estudio). Recorte en `CROPS`: quita la nariz del cliente y el mentón de la dueña del borde superior. Idea de una foto de stock (atención a un cliente en una tienda luminosa), descrita con palabras y sin caras
```
Over-the-shoulder view at the counter of a small, bright neighborhood shop
with wooden shelves of local products and plants: a customer's hand taps a
card on the payment terminal while the shop owner's hands (a woman in her
40s, light-brown skin, simple linen apron) hand over a paper bag. Both people
are cropped at the shoulders: no faces. Natural window light, real and
unstaged feeling.
```

**dmv** — ✅ aprobada (v2; la v1 tenía el portapapeles vino dominante y artificial y agregó manos aunque se pedía "no people")
```
Eye-level view in a sunny Las Vegas parking lot with desert mountains softly
out of focus: a man's hand (in his 50s, deep tan skin, short-sleeve work
shirt) rests on the roof of his parked sedan, holding the car keys and a
plain white envelope. No license plates visible, no DMV signs, no logos,
no faces.
```

> **Patrón "haciendo el trámite"** (de `inmigracion-tramites` v4): vista cenital,
> manos trabajando y los objetos propios de ese trámite. Para que no se
> parezcan, cada una cambia lugar, hora y número de personas: Inmigración =
> sala, día, pareja · Corte = comedor, noche, una mujer · Otros = cafetería,
> mañana, un hombre joven.

**corte** — ✅ aprobada tal cual (v3). La v1 (banca de pasillo público) se leía como tribunal; la v2 (escritorio de noche con laptop) salió con formularios 1040 legibles y se leía como Taxes. El detalle propio: **papel judicial (pleading paper)** con números de línea en el margen
```
Top-down view of a dining table in the evening, lit by a warm hanging lamp:
court forms being prepared — pages of lined pleading paper with a narrow
column of small line numbers in the left margin, three sets of copies each
held with a black binder clip, a yellow highlighter, a plain white envelope,
and a desk calendar page with one date circled. A child's crayon drawing
rests at the corner of the table. A woman's hands (in her 30s, deep brown
skin, soft knit sweater sleeves) clip together the last set of copies.
Calm, organized mood. All text blurred and unreadable: no titles, no form
numbers, no court names, no seals. No gavel, no scales of justice, no law
books, no flags, no faces.
```
Si salen formularios de taxes: agregar `They must not look like tax forms.`

**otros** — ✅ aprobada tal cual (v2; se ve la oreja y la mandíbula cortadas al borde derecho, aprobado por el usuario 2026-11-30). La v1, cafetería a la altura de los ojos, no se generó: se pasó al patrón cenital. Trámites del día a día: empleo, desempleo, multas, citas, actas
```
Top-down view of a small table in a bright neighborhood coffee shop in the
morning: everyday errands being handled — an open laptop showing a blurred
online job application, a printed resume, an opened letter, a small
appointment reminder card, and a phone showing a blurred calendar. A young
man's hands (in his 20s, deep brown skin, hoodie sleeves) type on the laptop
while a pen rests on the resume. An iced coffee in a plain cup. All text
blurred and unreadable: no logos on the laptop, phone or cup, no form
numbers, no seals, no faces.
```
