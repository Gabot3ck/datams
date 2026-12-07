# Retratos de Nosotros retocados con IA (Higgsfield)

Los 5 retratos de `/nosotros` llevan **el mismo fondo, la misma luz y el mismo desenfoque**: la oficina real desenfocada. Si se retoca solo uno, la grilla queda dispareja.

`scripts/build-team-photos.mjs` usa `../datams/team/nosotros/asesor_N_retocado.png` si existe; si no, la foto original. **N es la posición en la página, no el número de retrato** (asesor_2 = retrato 3, asesor_3 = retrato 2; el mapeo está en `PORTRAITS`). El script recorta cada una en 3:4 con `crop` para igualar el tamaño de las caras. Salida 720×960. Correr: `node scripts/build-team-photos.mjs ../datams/team`.

**Reglas (son personas reales del equipo):**
- La cara, el pelo, los accesorios (lentes, aros) y la expresión no cambian. Si el resultado cambia un rasgo (forma de ojos, nariz, boca, tono de piel, peso), se descarta.
- Se borra la placa con el nombre (la tela queda lisa).
- Fondo: la oficina real desenfocada, igual que en el retrato 2 retocado.
- Vertical, mínimo 1080×1440. Sin texto, sin marcas de agua, sin logos inventados.
- Comparar el resultado con el original lado a lado antes de usarlo.

**Imágenes de referencia (las mismas en todos):**
1. Imagen principal: el retrato original.
2. Referencia de estilo y fondo: `../datams/team/nosotros/asesor_3_retocado.png` (antes `retrato-2-retocado.png`; ya aprobado). Es la que asegura que los 5 se vean iguales.

| Retrato | Archivo original | Placa | Estado |
|---|---|---|---|
| 1 | `1.20.29 PM.jpeg` | "Data's Multiservices · David Takamura · Tax Preparer" (coincide con team.ts) | ✅ |
| 2 | `1.19.26 PM (2).jpeg` | | ✅ |
| 3 | `1.19.26 PM.jpeg` | de otra empresa: "Professional Multiservice · David Takamura" (DECISIONES P19) | ✅ |
| 4 | `1.20.30 PM (1).jpeg` | "Anabella Montero · Tax Preparer" | ✅ |
| 5 | `1.20.30 PM (4).jpeg` | "Karol Bello" (choca con team.ts: confirmar) | ✅ |

## Retrato 4

**Fuente:** `../datams/team/nosotros/WhatsApp Image 2026-06-22 at 1.20.30 PM (1).jpeg` (682×1024, WhatsApp). Mujer de pelo largo castaño, chaqueta negra con botones dorados, blusa blanca, aros dorados, fondo blanco liso.

**Prompt (editar imagen):**

> Edit this photo of a real person. Keep her face, long hair, earrings, expression, skin tone, body shape and black jacket with gold buttons exactly as they are: do not alter, slim, beautify or regenerate any facial feature. Remove the name badge from the jacket and fill it with the same black fabric. Replace the plain white background with the same office interior as the reference portrait (gold "DATA'S" logo wall, ceiling lights and dark desks and chairs), softly out of focus as in a portrait taken with a wide-aperture lens, so the person stays sharp and the office reads as context. Match the reference portrait's light, color and depth of field so both photos look like they were taken in the same session. Vertical 4:5 framing, from the head to mid-torso, with a little space above the head. Upscale to at least 1080×1440 with natural, photographic detail and individual hair strands, no plastic or waxy skin. No text, no watermark, no extra people.

Si el logo del fondo sale deformado o con letras inventadas, pedir más desenfoque (el logo no tiene que leerse). Si el pelo largo se funde con el fondo o pierde mechones, pedir "keep the hair edges clean and natural".

Guardar el resultado como `../datams/team/nosotros/retrato-4-retocado.png` y correr `node scripts/build-team-photos.mjs`.

## Retrato 5

**Fuente:** `../datams/team/nosotros/WhatsApp Image 2026-06-22 at 1.20.30 PM (4).jpeg` (682×1024, WhatsApp). Mujer joven de pelo largo oscuro ondulado, chaqueta negra, blusa blanca de cuello mao, collar fino, fondo blanco liso. La placa dice "Karol Bello · Tax Preparer", pero `team.ts` asigna Karol Bello al retrato 3: confirmar con el cliente antes de publicar.

**Prompt (editar imagen):**

> Edit this photo of a real person. Keep her face, long wavy hair, thin necklace, expression, skin tone, body shape, black jacket and white mandarin-collar blouse exactly as they are: do not alter, slim, beautify or regenerate any facial feature. Remove the name badge from the jacket and fill it with the same black fabric. Replace the plain white background with the same office interior as the reference portrait (gold "DATA'S" logo wall, ceiling lights and dark desks and chairs), softly out of focus as in a portrait taken with a wide-aperture lens, so the person stays sharp and the office reads as context. Match the reference portrait's light, color and depth of field so both photos look like they were taken in the same session. Vertical 4:5 framing, from the head to mid-torso, with a little space above the head. Upscale to at least 1080×1440 with natural, photographic detail and individual hair strands and curls, no plastic or waxy skin. No text, no watermark, no extra people.

Guardar el resultado como `../datams/team/nosotros/retrato-5-retocado.png`.

## Retrato 3

**Fuente:** `../datams/team/nosotros/WhatsApp Image 2026-06-22 at 1.19.26 PM.jpeg` (3140×5120: no hace falta ampliar, menos riesgo de que cambie la cara). Mujer de pelo largo castaño con reflejos, chaqueta negra con botones dorados en las mangas, blusa blanca de cuello mao, colgante dorado, prendedor dorado con los caracteres 高村, aros dorados, reloj y anillos, manos juntas a la altura de la cintura. Fondo blanco liso. La placa es de otra empresa y dice "David Takamura": se borra. `team.ts` la nombra Karol Bello (confirmado 2026-11-28), pero la placa del retrato 5 también dice Karol Bello: confirmar.

Encuadre: igual que los demás (cabeza a medio torso). El script recorta 3:4 desde arriba, así que las manos ya quedaban fuera en la versión actual.

**Prompt (editar imagen):**

> Edit this photo of a real person. Keep her face, long hair, earrings, gold pendant necklace, gold lapel pin, expression, skin tone, body shape, black jacket with gold buttons and white mandarin-collar blouse exactly as they are: do not alter, slim, beautify or regenerate any facial feature. Remove only the rectangular name badge from the jacket and fill it with the same black fabric; keep the small gold pin. Replace the plain white background with the same office interior as the reference portrait (gold "DATA'S" logo wall, ceiling lights and dark desks and chairs), softly out of focus as in a portrait taken with a wide-aperture lens, so the person stays sharp and the office reads as context. Match the reference portrait's light, color and depth of field so both photos look like they were taken in the same session. Vertical 4:5 framing, from the head to mid-torso, with a little space above the head. Natural, photographic detail and individual hair strands, no plastic or waxy skin. No text, no watermark, no extra people.

Si el prendedor 高村 sale deformado (caracteres inventados), quitarlo también ("remove the gold lapel pin too"): mejor sin él que con letras falsas.

Guardar el resultado como `../datams/team/nosotros/retrato-3-retocado.png`.

## Retrato 1

**Fuente:** `../datams/team/nosotros/WhatsApp Image 2026-06-22 at 1.20.29 PM.jpeg` (640×1024, WhatsApp). Hombre de pelo corto oscuro peinado hacia atrás, traje negro, camisa blanca, corbata oscura con pisacorbata dorado, prendedor dorado en la solapa, lapicera en el bolsillo, reloj y anillo, manos juntas. Fondo blanco liso. Placa: "Data's Multiservices · David Takamura · Tax Preparer" (coincide con `team.ts`).

**Riesgo mayor que en los otros:** la foto es de cuerpo casi entero y chica, así que la cara mide unos 150 px. Para llevarla a cabeza y medio torso la IA tiene que ampliar mucho y tiende a inventar rasgos. Comparar con especial cuidado; si la cara cambia, probar pidiendo un encuadre más abierto (hasta la cintura) y dejar que el script recorte.

**Prompt (editar imagen):**

> Edit this photo of a real person. Keep his face, hair, expression, skin tone, body shape, black suit, white shirt, dark tie with gold tie bar, gold lapel pin and pen exactly as they are: do not alter, beautify or regenerate any facial feature. Remove only the rectangular name badge from the jacket pocket and fill it with the same black fabric. Replace the plain white background with the same office interior as the reference portrait (gold "DATA'S" logo wall, ceiling lights and dark desks and chairs), softly out of focus as in a portrait taken with a wide-aperture lens, so the person stays sharp and the office reads as context. Match the reference portrait's light, color and depth of field so both photos look like they were taken in the same session. Vertical 4:5 framing, from the head to mid-torso, with a little space above the head. Upscale to at least 1080×1440 with natural, photographic detail, faithful to the original face, no plastic or waxy skin. No text, no watermark, no extra people.

Guardar el resultado como `../datams/team/nosotros/retrato-1-retocado.png`.
