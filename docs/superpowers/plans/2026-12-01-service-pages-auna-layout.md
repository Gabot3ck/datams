# Layout estilo Auna para páginas de servicio — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Pasar el layout aprobado en `/prueba-taxes` y `/prueba-declaracion-personal` a componentes reutilizables en `src/components/service/` y reescribir `/taxes/` y `/taxes/declaracion-personal` con ellos.

**Architecture:** Componentes Astro "tontos" (contenido por props, `lang` solo cambia textos fijos de UI) que cada página compone. Los dos `.astro` de prueba son la **referencia visual y de copy exacta**: el markup y las clases de cada sección se copian de ahí. Sin dependencias nuevas; el único JS nuevo es el de `IncludesNav` y el reveal compartido.

**Tech Stack:** Astro 6, Tailwind 4 (`@theme` en `global.css`), `astro:assets` `<Picture>`, Vitest + `experimental_AstroContainer`.

**Spec:** `docs/superpowers/specs/2026-11-30-service-pages-auna-layout-design.md`

**Referencias visuales (locales, sin commitear):** `src/pages/prueba-taxes.astro`, `src/pages/prueba-declaracion-personal.astro`. Se borran en la Task 9.

## Global Constraints

- Breakpoint `lg` = 990px (no 1024). Mobile first; touch targets ≥44px (`min-h-11`); sin scroll horizontal de página a 320px.
- Fondo de todas las secciones: `bg-background-light`; tarjetas en blanco (`.card`). Sin `CtaBanner` ni sección de oficina en estas páginas.
- Tokens fluidos (`text-fluid-*`, `p-fluid-*`, `gap-fluid-*`, `py-section`), `.eyebrow`, `.section-title` (acento en `<em>`), `.card`, `.card-title`, `.text-link`, `.btn btn-primary`. Sin hex hardcodeados; sin tamaño/padding propio en botones.
- Copy visible: sin "—"/"–", sin "sin sorpresas", sin "agendar cita", sin "certificado/certified", sin "notario". Representación ante el IRS solo en auditorías de declaraciones que preparamos.
- Imágenes: ningún componente importa una imagen; todas entran por props (`{ src: ImageMetadata; alt: string }`). Solo el hero es `loading="eager"` + `fetchpriority="high"`; el resto `lazy`.
- Retrocompatibilidad: sin las props nuevas, `ServiceHero` y `ProcessSteps` renderizan como hoy (los tests existentes siguen pasando sin cambios, salvo el fondo del hero).
- Un solo `<h1>` por página; cada sección con `aria-labelledby` a su `<h2>`; íconos `aria-hidden="true"`.
- Commits: uno por task, mensaje en español, terminando en `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Sin push.

## Review Focus

1. **`IncludesNav` sin JS:** cada enlace de la nav apunta a un `id` que existe → test en Task 6 (`hrefs de la nav = ids de los grupos`).
2. **`IncludesNav` con un solo grupo o dos instancias en la misma página:** el script no debe romper (`panels[1]` indefinido) ni mezclar instancias → script por raíz `[data-includes]` y guarda `panels.length < 2`; test en Task 6 (`ids con prefijo por instancia`).
3. **Rayas o "Sin Sorpresas" colándose en el `<main>`** al migrar copy → test en Tasks 8 y 9 sobre el HTML entre `<main` y `</main>`.
4. **`ServiceHero` sin `image`** (páginas futuras que aún no tengan foto) se ve como hoy: sin `<picture>`, con CTA → test en Task 2.
5. **Horario de `VisitCard`** cambia si cambia `BUSINESS.seasons` (no texto fijo) → test en Task 3 contra `buildHoursTable('es')`.

---

### Task 1: `ServiceLayout` — breadcrumb sobre fondo claro y reveal compartido

**Files:**
- Modify: `src/layouts/ServiceLayout.astro`
- Test: `src/layouts/ServiceLayout.test.ts`

**Interfaces:**
- Produces: toda página con `ServiceLayout` tiene `<main class="bg-background-light">` y un `<script>` que añade `is-visible` a cada `[data-reveal]` al entrar en pantalla (mismo código que el `<script>` de `src/components/HomePage.astro`, umbral `0.12`). Las tasks 2–7 usan `data-reveal` libremente.

- [ ] **Step 1: Tests que fallan** en `ServiceLayout.test.ts` (usar el `render` existente del archivo):

```ts
it('main con fondo claro (el breadcrumb queda sobre el mismo gris)', async () => {
  const html = await render({});
  expect(html).toMatch(/<main[^>]*class="[^"]*bg-background-light/);
});
it('incluye el script de reveal', async () => {
  const html = await render({});
  expect(html).toContain('data-reveal');   // el selector del observer
  expect(html).toContain('is-visible');
});
```

- [ ] **Step 2:** `npx vitest run src/layouts/ServiceLayout.test.ts` → FAIL en los 2 nuevos.
- [ ] **Step 3:** En `ServiceLayout.astro`: `<main class="bg-background-light">` y copiar el `<script>` del reveal de `HomePage.astro` al final del layout. Nota: `/irs/` e `/itin-ein/` también usan este layout; su breadcrumb pasa a gris (aceptado: se migran después).
- [ ] **Step 4:** `npx vitest run src/layouts` → PASS.
- [ ] **Step 5: Commit** `feat(service): fondo claro y reveal compartido en ServiceLayout`

---

### Task 2: `ServiceHero` con foto

**Files:**
- Modify: `src/components/service/ServiceHero.astro`
- Test: `src/components/service/ServiceHero.test.ts`

**Interfaces:**
- Produces: props nuevas opcionales en `ServiceHero`:
  `image?: { src: ImageMetadata; alt: string }`, `imagePosition?: string` (clase Tailwind, default `'object-center'`), `showCta?: boolean` (default `true`). Props actuales sin cambios.

- [ ] **Step 1: Tests que fallan** (fixture de imagen: `import img from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp'`):

```ts
it('sin image: sin <picture> y con CTA (como hoy)', async () => {
  const html = await render({ eyebrow: 'X', heading: 'Y' });
  expect(html).not.toContain('<picture');
  expect(html).toContain('href="tel:+17026400088"');
});
it('con image: <picture> eager con fetchpriority y alt', async () => {
  const html = await render({ eyebrow: 'X', heading: 'Y', image: { src: img, alt: 'Foto hero' } });
  expect(html).toContain('<picture');
  expect(html).toContain('alt="Foto hero"');
  expect(html).toContain('loading="eager"');
  expect(html).toContain('fetchpriority="high"');
});
it('imagePosition se aplica a la foto', async () => {
  const html = await render({ eyebrow: 'X', heading: 'Y', image: { src: img, alt: 'a' }, imagePosition: 'object-[60%_30%]' });
  expect(html).toContain('object-[60%_30%]');
});
it('showCta={false} oculta el botón de llamada', async () => {
  const html = await render({ eyebrow: 'X', heading: 'Y', showCta: false });
  expect(html).not.toContain('href="tel:');
});
```

- [ ] **Step 2:** `npx vitest run src/components/service/ServiceHero.test.ts` → FAIL en los nuevos.
- [ ] **Step 3:** Implementar. Fondo siempre `bg-background-light`. Con `image`, copiar el layout de la sección "1 · HERO CON FOTO" de `prueba-taxes.astro` (grid `lg:grid-cols-[1.4fr_1fr]`, `pb` grande para que la `VisitCard` solape, `<Picture formats={['webp']} widths={[480, 720, 1080]} sizes="(min-width: 990px) 38vw, 100vw">`, clases `w-full h-60 sm:h-80 lg:h-auto lg:aspect-[4/5] lg:max-h-[34rem] object-cover rounded-2xl shadow-xl` + `imagePosition`). Sin `image`, el markup actual (con `bg-background-light`).
- [ ] **Step 4:** `npx vitest run src/components/service/ServiceHero.test.ts` → PASS (incluidos los 4 tests existentes).
- [ ] **Step 5: Commit** `feat(service): ServiceHero con foto opcional`

---

### Task 3: `VisitCard` + íconos compartidos

**Files:**
- Create: `src/components/service/icons.ts`, `src/components/service/VisitCard.astro`
- Test: `src/components/service/VisitCard.test.ts`

**Interfaces:**
- Produces: `icons.ts` exporta `ICONS: Record<IconName, string>` (paths `d` de Heroicons outline 24px, MIT) y `type IconName = 'price' | 'language' | 'support' | 'office' | 'afsp' | 'idcard' | 'clock' | 'pin'`, más `CHECK_PATH`, `X_PATH`, `ARROW_PATH`, `PHONE_PATH` (20px solid). Copiar los valores del frontmatter de `prueba-taxes.astro`.
- Produces: `<VisitCard lang?: 'es' | 'en' />` (default `'es'`). Va inmediatamente después de `<ServiceHero showCta={false}>`.

- [ ] **Step 1: Tests que fallan:**

```ts
it('título, horario de cada temporada y dirección', async () => {
  const html = await render({});
  expect(html).toContain('Ven sin cita');
  for (const s of buildHoursTable('es').seasons) expect(html).toContain(s.label);
  expect(html).toContain(BUSINESS.address.street);
});
it('CTA de llamada y Cómo llegar', async () => {
  const html = await render({});
  expect(html).toContain(`href="tel:${BUSINESS.phone}"`);
  expect(html).toContain('Cómo llegar');
  expect(html).toContain(BUSINESS.directionsUrl.replace(/&/g, '&amp;'));
});
it('en inglés', async () => {
  const html = await render({ lang: 'en' });
  expect(html).toContain('Walk in');
  expect(html).toContain('Get directions');
});
it('es un aside etiquetado por su h2', async () => {
  expect(await render({})).toMatch(/<aside[^>]*aria-labelledby="visit-heading"/);
});
```

- [ ] **Step 2:** `npx vitest run src/components/service/VisitCard.test.ts` → FAIL (módulo no existe).
- [ ] **Step 3:** Implementar copiando el bloque "VisitCard" de `prueba-taxes.astro`. Textos `t`: ES `Ven sin cita,` / `por orden de llegada` / `Llámanos: {phoneDisplay}` / `Cómo llegar`; EN `Walk in,` / `no appointment needed` / `Call {phoneDisplay}` / `Get directions`. Horario con `buildHoursTable(lang)`.
- [ ] **Step 4:** → PASS.
- [ ] **Step 5: Commit** `feat(service): VisitCard (ven sin cita) e íconos compartidos`

---

### Task 4: `FeatureGrid`

**Files:**
- Create: `src/components/service/FeatureGrid.astro`
- Test: `src/components/service/FeatureGrid.test.ts`

**Interfaces:**
- Consumes: `ICONS`, `IconName` (Task 3).
- Produces: `<FeatureGrid eyebrow?: string heading: string headingAccent?: string intro?: string image: { src: ImageMetadata; alt: string } items: { icon: IconName; title: string; body: string }[] />`.

- [ ] **Step 1: Tests que fallan:** h2 con `id="features-heading"` y el acento en `<em>`; un `<h3>` por ítem con su título y body; un `<svg aria-hidden="true">` por ítem; imagen `loading="lazy"` con su `alt`; `intro` se omite si no viene.
- [ ] **Step 2:** → FAIL.
- [ ] **Step 3:** Implementar copiando la sección "2 · FEATURE GRID" de `prueba-taxes.astro` (imagen `sm:w-[38%]`, mobile `h-[200px] object-[50%_25%]`, grid `sm:grid-cols-2`).
- [ ] **Step 4:** → PASS.
- [ ] **Step 5: Commit** `feat(service): FeatureGrid (por qué elegirnos con íconos)`

---

### Task 5: `PhotoCards`

**Files:**
- Create: `src/components/service/PhotoCards.astro`
- Test: `src/components/service/PhotoCards.test.ts`

**Interfaces:**
- Produces: `<PhotoCards eyebrow?: string heading: string headingAccent?: string items: { title: string; body: string; href: string; image: { src: ImageMetadata; alt: string } }[] lang?: 'es' | 'en' />`.

- [ ] **Step 1: Tests que fallan:** un `<a href>` por ítem con su `href`; cada uno contiene un `<h3>` con el título y su body; imágenes `loading="lazy"` con `alt`; el texto del enlace es `Ver más` (ES) / `Learn more` (EN); h2 con `id="cards-heading"`.
- [ ] **Step 2:** → FAIL.
- [ ] **Step 3:** Implementar copiando "3 · PHOTO CARDS" de `prueba-taxes.astro` (degradado `from-midnight/90 via-midnight/40`, `aspect-[16/10] md:aspect-[4/5]`, `md:grid-cols-3`).
- [ ] **Step 4:** → PASS.
- [ ] **Step 5: Commit** `feat(service): PhotoCards (tarjetas con foto)`

---

### Task 6: `IncludesNav` (menú lateral en escritorio, carrusel en mobile)

**Files:**
- Create: `src/components/service/IncludesNav.astro`
- Test: `src/components/service/IncludesNav.test.ts`

**Interfaces:**
- Consumes: `CHECK_PATH`, `X_PATH` (Task 3).
- Produces: `<IncludesNav id?: string (default 'incluye') eyebrow?: string heading: string headingAccent?: string groups: IncludesGroup[] />` y `export type IncludesGroup = { id: string; nav: string; title: string; intro?: string; tone?: 'include' | 'exclude'; items: { text: string; href?: string; description?: string }[] }`. Los ids de los grupos se renderizan como `${id}-${group.id}`.

- [ ] **Step 1: Tests que fallan:**

```ts
it('hrefs de la nav = ids de los grupos (funciona sin JS)', async () => {
  const html = await render({ heading: 'H', groups });
  for (const g of groups) {
    expect(html).toContain(`href="#incluye-${g.id}"`);
    expect(html).toContain(`id="incluye-${g.id}"`);
  }
});
it('el primer enlace arranca activo', async () => {
  expect(await render({ heading: 'H', groups })).toMatch(/<a[^>]*aria-current="true"[^>]*>[^<]*Servicios/);
});
it('tone exclude usa la X gris; include el check vino', async () => {
  const html = await render({ heading: 'H', groups });
  expect(html).toContain('text-accent-light');
  expect(html).toContain(X_PATH);
  expect(html).toContain(CHECK_PATH);
});
it('ítem con href: enlace + descripción', async () => {
  const html = await render({ heading: 'H', groups });
  expect(html).toContain('href="/taxes/enmiendas"');
  expect(html).toContain('la corregimos');
});
it('ids con prefijo por instancia', async () => {
  expect(await render({ id: 'otro', heading: 'H', groups })).toContain('id="otro-servicios"');
});
```
(`groups`: dos grupos, `servicios` con un ítem `{ text: 'Enmiendas', href: '/taxes/enmiendas', description: '... la corregimos.' }` y `no-hacemos` con `tone: 'exclude'`.)

- [ ] **Step 2:** → FAIL.
- [ ] **Step 3:** Implementar copiando "4 · INCLUDES NAV" de `prueba-taxes.astro` (markup de nav y track) y la parte "IncludesNav" de su `<script>`, con estos cambios: raíz `<section data-includes>`; el script hace `document.querySelectorAll('[data-includes]').forEach(root => …)` y busca nav/track/paneles dentro de `root`; si `panels.length < 2`, solo marca el activo y no calcula índice; el paso del carrusel se mide como `panels[1].offsetLeft - panels[0].offsetLeft`.
- [ ] **Step 4:** → PASS.
- [ ] **Step 5: Verificación manual** en `npm run dev` con la página de prueba de la Task 8 (o la de `prueba-taxes`): a 375px el enlace activo es vino subrayado, los demás grises, sin barra de scroll visible; tocar un enlace desliza al grupo y el alto se ajusta; a 1366px la nav es sticky con barra izquierda vino.
- [ ] **Step 6: Commit** `feat(service): IncludesNav (todo lo que incluye, carrusel en mobile)`

---

### Task 7: `ProcessSteps` en fila

**Files:**
- Modify: `src/components/service/ProcessSteps.astro`
- Test: `src/components/service/ProcessSteps.test.ts`

**Interfaces:**
- Produces: props nuevas opcionales `layout?: 'list' | 'row'` (default `'list'`), `eyebrow?: string`, `headingAccent?: string`, `cta?: { label: string; href: string }`.

- [ ] **Step 1: Tests que fallan:** `layout: 'row'` con 4 pasos → `<ol>` con clase `lg:grid-cols-4`; con 3 pasos → `md:grid-cols-3`; muestra el número de cada paso; `cta` renderiza `<a class="btn btn-primary" href=…>` con el label; sin `layout` el HTML no contiene `grid-cols` (sigue siendo la lista actual).
- [ ] **Step 2:** → FAIL.
- [ ] **Step 3:** Implementar `row` copiando "6 · PASOS EN FILA" de `prueba-taxes.astro` (3 pasos: `md:grid-cols-3 max-w-5xl`, línea punteada desde `md`) y de `prueba-declaracion-personal.astro` (4 pasos: `md:grid-cols-2 lg:grid-cols-4 max-w-6xl`, línea punteada desde `lg`). Fondo `bg-background-light` en ambos layouts.
- [ ] **Step 4:** `npx vitest run src/components/service/ProcessSteps.test.ts` → PASS (incluidos los 3 existentes).
- [ ] **Step 5: Commit** `feat(service): ProcessSteps en fila con CTA`

---

### Task 8: Migrar `/taxes/` y registrar "Lo que no hacemos"

**Files:**
- Modify: `src/pages/taxes/index.astro`, `src/pages/taxes/_index.test.ts`, `DECISIONES-NEGOCIO.md`

**Interfaces:**
- Consumes: Tasks 1–7 y `src/components/FaqSection.astro` (del Home: `lang`, `faqs`, `image`, `kicker`, `emitSchema`).

- [ ] **Step 1: Actualizar el test** `_index.test.ts`:
  - el test del H1 pasa a esperar `Taxes en Español` y `en Las Vegas`, y `not.toContain('Sin Sorpresas')`;
  - nuevo: `<main>` sin rayas → `const main = html.slice(html.indexOf('<main'), html.indexOf('</main>')); expect(main).not.toMatch(/[—–]/);`
  - nuevo: contiene `Lo que no hacemos`, `Ven sin cita` y `¿Cómo` ; no contiene `¿Listo para declarar`;
  - se mantienen: 6 hijas enlazadas, sin links obsoletos, JSON-LD Service + FAQPage + ItemList, y exactamente **un** `"@type":"FAQPage"`.
- [ ] **Step 2:** `npx vitest run src/pages/taxes/_index.test.ts` → FAIL.
- [ ] **Step 3: Reescribir la página** con el contenido de `prueba-taxes.astro` (datos del frontmatter tal cual: `features`, `cards`, `groups`, `steps`, `faqs`, alt de imágenes) y este orden: `ServiceHero` (eyebrow "Preparación de impuestos", heading "Taxes en Español", headingAccent "en Las Vegas", image `cta/contacta-datamultiservices.webp`, `imagePosition="object-[60%_30%]"`, `showCta={false}`, los 2 párrafos sin raya) → `VisitCard` → `FeatureGrid` (imagen `office/datamultiservices-asesora-oficina.webp`) → `PhotoCards` → `IncludesNav` (heading "Todo lo que incluye", accent "tu declaración", eyebrow "Antes de venir") → `ProcessSteps layout="row"` (eyebrow "Sin complicaciones", heading "¿Cómo", headingAccent "funciona?", cta `Llámanos: (702) 640-0088` → `tel:`) → `FaqSection` (kicker "Resolvemos tus dudas", `emitSchema={false}`, imagen `faq/datamultiservices-preguntas-frecuentes-las-vegas.webp`). `breadcrumbLabel="Taxes en Español en Las Vegas"`. `title`, `description`, `itemList` y `service` sin cambios.
- [ ] **Step 4:** → PASS.
- [ ] **Step 5: DECISIONES-NEGOCIO.md:** en §1.3 (o §1.7) agregar "Bloque público 'Lo que no hacemos' en las páginas de taxes" con los 4 puntos tal como quedan publicados, aprobado por el usuario el 2026-11-30; y una fila en §8 Historial (2026-12-01): rediseño de `/taxes/` estilo Auna, H1 sin "Sin Sorpresas en el Precio", bloque "Lo que no hacemos".
- [ ] **Step 6: Commit** `feat(taxes): pilar con el layout estilo Auna`

---

### Task 9: Migrar `/taxes/declaracion-personal`, limpiar y verificar todo

**Files:**
- Modify: `src/pages/taxes/declaracion-personal.astro`, `src/pages/taxes/_declaracion-personal.test.ts`, `CLAUDE.md`
- Delete: `src/pages/prueba-taxes.astro`, `src/pages/prueba-declaracion-personal.astro` (sin commitear: borrado local)

- [ ] **Step 1: Actualizar el test** `_declaracion-personal.test.ts`: se mantienen los 5 tests actuales (el de pasos sigue buscando `<ol`); nuevos: `<main>` sin rayas (mismo patrón de la Task 8); contiene `Lo que no cubre` y `Quién puede usar este servicio`; enlaza `/taxes/declaracion-negocio`, `/irs/` y `/itin-ein/solicitar-itin`; exactamente un `"@type":"FAQPage"`.
- [ ] **Step 2:** → FAIL.
- [ ] **Step 3: Reescribir la página** con el contenido y orden de `prueba-declaracion-personal.astro`: `ServiceHero` (eyebrow "Taxes personales", heading "Declaración de Impuestos Personales", accent "en Las Vegas", image `megamenu/datamultiservices-taxes-personales.webp`, `showCta={false}`, `heroParagraphs`) → `VisitCard` → `FeatureGrid` (heading "Por qué elegirnos para tu", accent "declaración personal", `featuresIntro`, `features`, imagen asesora) → `IncludesNav` (accent "este servicio", `groups`) → `ProcessSteps layout="row"` (4 `steps`) → `PhotoCards` (eyebrow "Servicios relacionados", "También te puede" + accent "interesar", `cards`) → `FaqSection`. `breadcrumbLabel`, `title`, `description` y `service` sin cambios.
- [ ] **Step 4:** → PASS.
- [ ] **Step 5: Borrar las pruebas:** `rm src/pages/prueba-taxes.astro src/pages/prueba-declaracion-personal.astro` (si `rm` está denegado, pedírselo al usuario).
- [ ] **Step 6: CLAUDE.md:** en "Estructura de archivos" → `service/` sumar `VisitCard, FeatureGrid, PhotoCards, IncludesNav, icons.ts`; en "Páginas de servicio" anotar el orden de secciones pilar/hija, la regla de fondo claro, imágenes por props y que `ServiceLayout` trae el reveal; marcar en "Pendientes" el rediseño de `/taxes/` y `/taxes/declaracion-personal`.
- [ ] **Step 7: Verificación completa:**
  - `npm test` → todos PASS.
  - `npx astro check` → 0 errors.
  - `npm run check:links` → sin enlaces rotos nuevos (los pendientes conocidos están en `KNOWN_PENDING`).
  - Capturas con Playwright de `/taxes/` y `/taxes/declaracion-personal` a 360, 768, 990 y 1366 px: `document.documentElement.scrollWidth <= innerWidth` en todas; comparar con las capturas aprobadas de las pruebas.
- [ ] **Step 8: Commit** `feat(taxes): declaración personal con el layout estilo Auna` (incluye `CLAUDE.md`).
