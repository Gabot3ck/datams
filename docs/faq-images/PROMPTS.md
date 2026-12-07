# Fotos del FAQ: retoque con IA

El FAQ de las páginas de servicio usa una foto por categoría (`src/lib/faq-images.ts`), para que no se vea la misma persona en todo el sitio. El Home usa siempre la foto actual.

| Clave | Foto | Categorías |
|---|---|---|
| `asesora` | Actual: asesora con tableta, fondo vino (`faq/datamultiservices-preguntas-frecuentes-las-vegas.webp`) | Taxes, IRS, ITIN-EIN, Negocio (y el Home) |
| `asesor` | **Por elegir** (el retrato 2 retocado terminó en Nosotros, 2026-12-07) | Notary Public, Inmigración, DMV, Corte, Otros |
| `documentos` | Documentos sin personas (imagen del megamenú `notary-documentos`) | Real Estate: ahí atiende la agente con licencia, no un asesor (DECISIONES §3.15) |

Mientras falte el archivo de `asesor`, esas categorías muestran la foto actual: el build no se rompe.

## Retrato 2 → `asesor` (descartado: esta foto se usa en Nosotros; ver docs/team-photos/PROMPTS.md)

**Fuente:** `../datams/team/nosotros/WhatsApp Image 2026-06-22 at 1.19.26 PM (2).jpeg` (726×1024, WhatsApp). Es el retrato 2 de Nosotros: hombre con lentes, traje oscuro y corbata.

**Referencia de fondo:** `../datams/team/WhatsApp Image 2026-11-09 at 9.35.26 PM.jpeg` (interior de la oficina con el logo dorado de DATA'S y los escritorios).

**Reglas (son personas reales del equipo):**
- La cara, el pelo, los lentes y la expresión no cambian. Si el resultado cambia un rasgo (forma de ojos, nariz, boca, tono de piel), se descarta.
- Se borra la placa con el nombre del pecho (el traje queda liso).
- Fondo distinto al de la foto actual (no vino liso): la oficina real, desenfocada.
- Vertical 4:5, mínimo 1080×1440. Sin texto, sin marcas de agua, sin logos inventados.
- Comparar el resultado con el original lado a lado antes de usarlo.

**Prompt (editar imagen, con la fuente como imagen principal y la oficina como referencia):**

> Edit this photo of a real person. Keep his face, hair, glasses, expression, skin tone and suit exactly as they are: do not alter, beautify or regenerate any facial feature. Remove the name badge from the suit lapel and fill it with the same dark fabric. Replace the plain light-gray background with the interior of the reference office (gold "DATA'S" logo wall and desks), shown softly out of focus as in a portrait taken with a wide-aperture lens, so the person stays sharp and the office reads as context. Soft, natural window light coming from the side, consistent with the light on his face. Vertical 4:5 framing, from the head to mid-torso, with a little space above the head. Upscale to at least 1080×1440 with natural, photographic detail, no plastic or waxy skin. No text, no watermark, no extra people.

Si el logo dorado del fondo sale deformado o con letras inventadas, pedir que quede más desenfocado (el logo no tiene que leerse).

**Después:**

```bash
node scripts/build-faq-images.mjs "<ruta del resultado>" asesor
```

Luego revisar el `alt` de `asesor` en `src/lib/faq-images.ts` para que describa la foto final (hoy: "Asesor de Data's & Multiservices en la oficina de Las Vegas").
