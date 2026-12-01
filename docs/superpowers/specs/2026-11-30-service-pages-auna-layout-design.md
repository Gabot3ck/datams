# Páginas de servicio con layout estilo Auna — Diseño

Fecha: 2026-11-30 · Estado: **aprobado** (2026-12-01, tras iterar la prueba
`/prueba-taxes`)

## Intención

Hoy `/taxes/` y `/taxes/declaracion-personal` son páginas de solo texto
(hero, barra gris, tarjetas, listas). El cliente quiere la estructura visual de
<https://auna.org/pe/auna-salud/classic>: hero con foto y tarjeta flotante,
bloques de imagen + contenido, tarjetas con foto, una sección "Todo lo que
incluye" con menú lateral, pasos y FAQ con foto. Debe servir de **plantilla para
el pilar y para todas las páginas hijas** del clúster (Taxes, IRS, ITIN-EIN y,
después, las demás categorías).

Se adapta el *layout*, no la marca: paleta vino del sitio, tokens fluidos
(`text-fluid-*`, `p-fluid-*`), `.eyebrow`, `.section-title` con `<em>`, `.card`,
`.card-title`, `.text-link`, `.btn`.

## Metas

- Secciones reutilizables en `src/components/service/` que cualquier página del
  clúster compone con sus propios datos (patrón actual: componentes "tontos",
  contenido por props, `lang` solo cambia textos fijos de UI).
- Migrar `/taxes/` (pilar) y `/taxes/declaracion-personal` (hija) para validar
  el patrón con una página de cada tipo.
- Mantener SEO: un H1, JSON-LD Service/FAQPage/ItemList/Breadcrumb,
  interlinking a hijas y categorías, `alt` en imágenes y lazy bajo el pliegue.

## No metas

- Páginas EN, otras hijas del Plan 2, ni migrar `/irs/` e `/itin-ein/` (se
  migran después con los mismos componentes).
- Generar fotos nuevas.
- Formularios: el negocio no agenda citas (DECISIONES-NEGOCIO §6.2).
- Barrer rayas (—) del resto del sitio (tarea aparte si se pide).

## Anti-metas

- Romper `/irs/` o `/itin-ein/`, que usan `ServiceHero`, `TrustBar`,
  `ServiceList`, `WhyUs`, `FaqSection`, `CtaBanner`, etc. Los cambios a
  componentes existentes son **retrocompatibles** (props nuevas opcionales).
- "Agendar cita", "certificado/certified", "notario", representación ante el IRS
  en cobranza/apelaciones, hex hardcodeados, tamaños de botón propios.
- Rayas largas (—) o "sin sorpresas" en textos visibles.
- Perder los 6 enlaces a hijas del pilar (interlinking + ItemList).

## Enfoques considerados

- **A. Secciones reutilizables sueltas (elegido por el usuario).** Componentes
  nuevos/ampliados en `service/`; cada página elige cuáles usa. Mismo patrón que
  el sitio ya tiene; flexible para pilar vs. hija y para casos especiales (IRS).
  Costo: algo de estructura repetida por página.
- B. Plantilla fija alimentada por un objeto de datos. Uniforme pero rígida:
  cada diferencia pilar/hija termina en condicionales.
- C. Contenido en YAML/Markdown + plantilla. Separación innecesaria hoy.

## Referencia visual

`src/pages/prueba-taxes.astro` (pilar) y `src/pages/prueba-declaracion-personal.astro`
(hija), locales, sin commitear y `noindex`, son las versiones aprobadas
(2026-12-01). Se portan a componentes y se borran al terminar. La hija tiene
el copy final (texto actual sin rayas + borrador revisado para los grupos nuevos).

## Reglas generales (decididas por el usuario en la prueba)

- **Imágenes intercambiables:** ningún componente trae una imagen fija; cada
  página pasa las suyas por props (hero, FeatureGrid, PhotoCards, FAQ). El
  usuario cambiará fotos por sección o por página más adelante: reemplazar el
  archivo en `src/assets/images/` (cambia en todas) o el import en la página
  (cambia solo ahí).

- **Fondo:** todas las secciones en `bg-background-light`, como el Home, con
  tarjetas en blanco. El breadcrumb también va sobre ese gris (hoy
  `ServiceLayout` lo deja en blanco: envolverlo en un bloque de ancho completo
  `bg-background-light`).
- **Sin** sección de oficina ni `CtaBanner` final: la página termina en las FAQ.
- **Copy:** sin rayas (—) ni "sin sorpresas". El resto del texto existente se
  conserva palabra por palabra.

## Secciones (componentes)

"Nuevo" = archivo nuevo en `src/components/service/`; "amplía" = prop opcional
en componente existente.

### 1. Hero con foto + `VisitCard` (amplía `ServiceHero`, nuevo `VisitCard`)

- `ServiceHero` suma `image?: { src: ImageMetadata; alt: string }` y
  `showCta?: boolean` (default `true`). Sin `image` se ve como hoy.
- Con `image`: ≥990px grid `1.4fr / 1fr` (texto / foto `aspect-[4/5]`
  `max-h-[34rem]`, `rounded-2xl shadow-xl`); <990px texto arriba y foto debajo
  (`h-60` → `sm:h-80`). Foto `loading="eager"` + `fetchpriority="high"`,
  `<Picture>` WebP. Encuadre por prop (`imagePosition`, ej. `object-[60%_30%]`).
- H1 bicolor: `heading` + `headingAccent` en vino. Pilar: "Taxes en Español
  *en Las Vegas*" (sin "Sin Sorpresas en el Precio"; el `breadcrumbLabel`
  cambia igual).
- Foto del pilar: `cta/contacta-datamultiservices.webp` (asesor en su escritorio
  con el logo). Si una página no tiene foto propia, importa la de su subcategoría
  del megamenú directamente (sin helper: YAGNI, decidido al planear).
- `VisitCard`: `.card shadow-lg max-w-5xl`, solapa el borde inferior del hero
  (margen negativo ≥990px). Título "Ven sin cita, *por orden de llegada*",
  las dos temporadas en líneas con ícono reloj (de `buildHoursTable(lang)`,
  sin lógica de fecha ni JS), dirección con ícono pin, `btn btn-primary`
  "Llámanos: {phoneDisplay}" (`tel:`) + `.text-link` "Cómo llegar"
  (`BUSINESS.directionsUrl`). Con `VisitCard`, el hero usa `showCta={false}`.

### 2. `FeatureGrid` (nuevo) — por qué elegirnos

- Imagen izquierda `sm:w-[38%]` (`aspect-[4/5]`; mobile `h-[200px]` con
  encuadre `object-[50%_25%]`) + eyebrow, H2, intro y grid de ítems
  `{ icon, title, body }` (1 col <640, 2 cols ≥640). Ícono en cuadro
  `size-11 rounded-xl bg-brand-extralight/60 text-brand`.
- Íconos: SVG outline (Heroicons, MIT) en un mapa por nombre dentro del
  componente: `price`, `language`, `support`, `office`, `afsp`, `idcard`
  (+ los que hagan falta). Sin dependencias.
- Pilar: los 6 ítems de la prueba (une `TrustBar` + `WhyUs` actuales);
  imagen `office/datamultiservices-asesora-oficina.webp`.

### 3. `PhotoCards` (nuevo) — tarjetas con foto

- Eyebrow + H2 centrados; tarjetas `{ title, body, href, image, alt }`: foto de
  fondo, degradado `from-midnight/90 via-midnight/40`, texto blanco, "Ver más"
  en `brand-extralight`; toda la tarjeta es enlace; hover con zoom leve.
  1 col <768 (`aspect-[16/10]`), 3 cols ≥768 (`aspect-[4/5]`). Lazy.
- Pilar: Taxes personales → `/taxes/declaracion-personal`, Taxes de negocio →
  `/taxes/declaracion-negocio`, Ayuda con el IRS → `/irs/` (imágenes del
  megamenú `taxes-personales`, `taxes-negocio`, `ayuda-irs`).
- Hija: hace de "servicios relacionados" con imágenes distintas a su hero
  (personal: Taxes de negocio, Solicitar ITIN, Ayuda con el IRS).

### 4. `IncludesNav` (nuevo) — "Todo lo que incluye"

- Grupos `{ id, nav, title, intro?, tone?: 'include' | 'exclude', items:
  { text, href?, description? }[] }`. `include` = check vino; `exclude` =
  círculo con ✕ en `text-accent-light`. Ítem con `href` = título enlazado +
  descripción.
- **≥990px:** grid `16rem / 1fr`; nav `sticky top-32` con borde izquierdo de
  3px (activo en vino); grupos apilados; activo por IntersectionObserver
  (franja `-30% / -60%`); los anclas funcionan sin JS.
- **<990px:** la nav es una fila de **enlaces de texto** con scroll horizontal
  (sin bordes ni fondo, barra de scroll oculta): activo `text-brand` +
  subrayado, resto `text-neutral-grey`; la fila se desliza para mostrar el
  activo. El contenido es un **carrusel horizontal** (`scroll-snap`, un grupo
  por slide, todo el texto en el DOM): tocar un enlace desliza al grupo,
  deslizar cambia el activo, y el alto del carrusel se ajusta al grupo visible
  (transición de `height`). Sin JS: los grupos siguen accesibles deslizando.
- Pilar: **Servicios de taxes** (los 6 con enlace y descripción) · **Qué
  documentos traer** · **Quién puede declarar con nosotros** · **Lo que no
  hacemos** (no somos abogados; ante el IRS solo auditorías de declaraciones
  que preparamos; no cobranza, planes de pago ni Offer in Compromise; no
  apelaciones). Textos tal como en la prueba.
- Hija (personal): **Qué incluye** (+ enlaces a Todos los estados y
  Seguimiento de reembolso) · **Documentos que traer** · **Requisitos** ·
  **Lo que no cubre**. Reemplaza `InfoBlock` + `DocsChecklist`.

### 5. Pasos (amplía `ProcessSteps`)

- `layout?: 'list' | 'row'` (default `'list'` = como hoy) y `eyebrow?`,
  `cta?: { label, href }`. `row`: eyebrow + H2 centrados, pasos en columnas
  (1 col mobile, una por paso ≥768) con círculo `size-14
  bg-brand-extralight/60 text-brand font-display`, línea punteada entre pasos
  (≥768), `card-title` y texto centrados; CTA `btn btn-primary` debajo.
- Pilar: "Sin complicaciones" / "¿Cómo *funciona*?", 3 pasos de la prueba,
  CTA "Llámanos". Hija: sus 4 pasos actuales.

### 6. FAQ con foto

- `FaqSection` del Home (`src/components/FaqSection.astro`) con
  `kicker="Resolvemos tus dudas"` y `emitSchema={false}` (`ServiceLayout` ya
  emite FAQPage). Imagen `faq/datamultiservices-preguntas-frecuentes-las-vegas.webp`.

### Reveal

Las secciones usan `data-reveal`; el script del IntersectionObserver del Home
pasa a un lugar compartido (p. ej. `ServiceLayout`) en vez de copiarse.

## Orden por tipo de página

| # | Pilar `/taxes/` | Hija `/taxes/declaracion-personal` |
|---|---|---|
| 1 | Hero + foto + VisitCard | Hero + foto + VisitCard |
| 2 | FeatureGrid | FeatureGrid (por qué nosotros para este servicio) |
| 3 | PhotoCards (3 subcategorías) | IncludesNav |
| 4 | IncludesNav | ProcessSteps row |
| 5 | ProcessSteps row | PhotoCards (relacionados) |
| 6 | FAQ con foto | FAQ con foto |

Dejan de usarse en estas 2 páginas: `TrustBar`, `ServiceList`, `WhyUs`,
`InfoBlock`, `DocsChecklist`, `RelatedServices`, `CtaBanner` (siguen en el repo
para IRS/ITIN).

## Restricciones

- Breakpoints del sitio (`lg` = 990px), mobile first, touch targets ≥44px,
  sin scroll horizontal de página a 320px.
- A11y AA: un H1; H2 por sección con `aria-labelledby`; íconos `aria-hidden`;
  nav de `IncludesNav` con `aria-current`, teclado y foco visible.
- Performance: solo la foto del hero es eager; sin librerías nuevas; JS nuevo
  solo en `IncludesNav` y el reveal compartido.
- Bilingüe: textos fijos de UI con objeto `t` ES/EN por `lang`.
- Tests Vitest + Container API para cada componente nuevo y cada prop nueva
  (incluido "sin prop = igual que antes"); actualizar `_index.test.ts` y
  `_declaracion-personal.test.ts` (H1 nuevo). `npm run check:links`,
  `astro check` y build en verde.

## Decidido por el usuario

- Layout de referencia: Auna Salud Classic; sirve para pilar e hijas; enfoque A.
- Fluid design; fondo claro del Home en todas las secciones.
- H1 sin "Sin Sorpresas en el Precio"; sin rayas ni "sin sorpresas" en el copy.
- Aprobadas: VisitCard, por qué elegirnos, tarjetas con foto, todo lo que
  incluye, cómo funciona, FAQ. Eliminadas: oficina y CTA final.
- `IncludesNav` en mobile: enlaces de texto (activo vino subrayado, resto gris)
  y carrusel horizontal.
- Grupo "Lo que no hacemos" aprobado (2026-11-30) para publicarse sin pasar por
  el cliente. Se registra como entrada en `DECISIONES-NEGOCIO.md`.

## Decisiones mías (corregibles)

- `VisitCard` en lugar de formulario, con las dos temporadas visibles.
- `TrustBar` + `WhyUs` → `FeatureGrid`; `ServiceList` → grupo "Servicios".
- Fotos sin repetirse en la misma página; respaldo con imagen del megamenú.
- H1 bicolor ("*en Las Vegas*" en vino) por consistencia con el sitio.

## Queda para el builder

- Proporciones finas y espaciados (partir de la prueba).
- Copy de la hija para los grupos nuevos y su FeatureGrid (borrador Sonnet,
  revisado contra AFSP/NRS y sin rayas).
