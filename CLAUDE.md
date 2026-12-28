# DATA'S & MULTISERVICES — Tax Web

Web de taxes, notary public y servicios corporativos para comunidad hispana en EE.UU con oficina física en Las Vegas.

> **Cumplimiento legal (Nevada):** el negocio NO es despacho de abogados, por lo que en español está prohibido usar "notario", "notaría", "notarial" o "licenciado" en publicidad (incluye este sitio). Usar siempre **"Notary Public"** / "notary public". Ver NRS 240.085.

> **Cumplimiento legal (IRS):** confirmado PTIN + AFSP. **Nadie es Enrolled Agent** (confirmado por el cliente 2026-12-24, pregunta 122): todo el sitio usa la regla AFSP (`DECISIONES-NEGOCIO.md` §1.7). PTIN y AFSP 2027 renovados según el cliente; vencen cada 31 de diciembre. Desde 2026-12-14 (pregunta 42) **no ofrecen representación ante el IRS en nada**, tampoco en auditorías: te explicamos y te ayudamos a preparar, y el cliente presenta. Quien necesite representación: "un abogado de impuestos, un CPA o un Enrolled Agent" (en el aviso legal, "un profesional autorizado"). Prohibido "certificado/certified" para el AFSP. Usar "te acompañamos / te ayudamos a preparar tu solicitud".

> **Datos de keywords:** `reference-data/` (gitignored) tiene los exports originales de Keyword Planner (UTF-16, tabulado; volúmenes en rangos 0/50/500/5000) y la copia original de `CONTENT-STRATEGY.md`. La versión vigente de la estrategia es `reference-md/CONTENT-STRATEGY.md`.

> **Decisiones de negocio:** `DECISIONES-NEGOCIO.md` (raíz) es la bitácora para el cliente — qué decidimos, por qué y con qué fundamento. Agregar una entrada cada vez que una decisión de negocio/legal/SEO cambie el sitio.

## Stack

- **Framework**: Astro 6
- **UI interactiva**: React 19 — solo `MegaMenu.tsx` usa `client:load`
- **Estilos**: Tailwind CSS 4 vía `@tailwindcss/vite` + bloque `@theme` en `global.css`
- **Animaciones**: GSAP 3 (hero slider)
- **Tipado**: TypeScript 6 + `@astrojs/check`
- **Fuente**: Roboto woff2 self-hosted en `/public/fonts/roboto/`
- **Node**: >=22.12.0

## i18n — bilingüe sin subdominio

Español default en `/`, inglés bajo `/en/`. Mismo dominio. Sin Astro i18n middleware.

```ts
// Detección en cualquier componente
const lang = Astro.url.pathname.startsWith("/en") ? "en" : "es";
```

- `x-default` → español (audiencia principal)
- hreflang generado en `src/config/routes.ts` (`getAlternates`), `SITE_URL` centralizado en `src/config/site.ts`
- `BaseLayout.astro` inyecta hreflang, `og:locale`, `html lang` automáticamente

### Patrón de traducciones (inline, no archivos JSON)

```astro
---
interface Props { lang: 'es' | 'en'; }
const { lang } = Astro.props;
const t = { es: { heading: "Español" }, en: { heading: "English" } }[lang];
---
<h1>{t.heading}</h1>
```

### Registro de rutas (src/config/routes.ts)
ROUTES mapea cada ruta ES a su gemela EN + flag `enBuilt`. getAlternates(pathname) alimenta:
- hreflang en BaseLayout (solo emite `<link hreflang="en">` si enBuilt)
- filtro del sitemap
- switch de idioma del Navbar (cae a `/en` home si no hay gemela construida). Los slugs EN pueden ser traducidos (`/nosotros` ↔ `/en/about`): nunca armar la URL EN como `/en` + ruta ES

Al crear una página EN: crear el archivo + poner `enBuilt: true` en su entrada.

### Rutas por crear

| ES | EN |
|----|----|
| `/contacto` | `/en/contact` |
| `/blog` | `/en/blog` |
| `/taxes/*` | `/en/taxes/*` |
| `/notary-public/*` | `/en/notary-public/*` |
| `/inmigracion/*` | `/en/immigration/*` |
| `/itin-ein/*` | `/en/itin-ein/*` |
| `/irs/*` | `/en/irs/*` |

## Estructura de archivos

```
src/
├── assets/images/team/       # Nosotros: datamultiservices-asesor-{1,2,3,5,6}.webp (720×960) + datamultiservices-equipo-las-vegas.webp (1024×728). Se generan con scripts/build-team-photos.mjs desde ../datams/team
├── assets/images/banners/    # Slides hero: slide 1 = datamultiservices-taxes-nevada-1{m,t,d}.webp; slide 2 = datamultiservices-ayuda-irs-nevada-2{m,t,d}.webp; slide 3 = datamultiservices-notary-public-las-vegas-3{m,t,d}.webp; slide 4 = datamultiservices-ayuda-itin-ein-las-vegas-4{m,t,d}.webp
├── components/
│   ├── Hero.astro            # Slider 4 slides (taxes · IRS · Notary Public · ITIN-EIN), GSAP, responsive images via astro:assets
│   ├── HomePage.astro        # Orquestador del home: importa las 8 secciones + faq/faqImage + script data-reveal
│   ├── CommunitySection.astro  # Home: comunidad + grid 2×2 de stats
│   ├── ServicesSection.astro   # Home: 6 tarjetas de servicio (Taxes, IRS, ITIN-EIN, Notary Public, Inmigración, DMV)
│   ├── WhyUsSection.astro      # Home: imagen + checklist "por qué elegirnos"
│   ├── TestimonialsSection.astro # Home: reseñas de Google (≥md: 2 cols escalonadas + fade inferior; mobile: carrusel scroll-snap + dots, texto a 5 líneas)
│   ├── TestimonialCard.astro   # Card individual de reseña (usada por TestimonialsSection)
│   ├── OfficeSection.astro     # Home: video 16:9 + 3 fotos (<990: video arriba + fila de 3; ≥990: video 3/4 + columna de 3, sin alto fijo) + CTA maps
│   ├── FaqSection.astro        # Acordeón de FAQ del home — NO es service/FaqSection (HomePage importa este)
│   ├── CtaSection.astro        # Home: CTA final (bg-brand) — NO es service/CtaBanner
│   ├── contact/              # Contacto: ContactPage (orquestador), ContactForm (formulario + script de validación y envío a /api/contact con Turnstile), ContactInfo (mapa de Google embed + dirección, teléfono, WhatsApp, horario por temporada)
│   ├── about/                # Nosotros: AboutPage (orquestador + script data-reveal), AboutHero (foto grupal ≤1024px), TeamGrid + TeamCard (2 cols desde mobile → 3 desde 990px), ValuesSection
│   ├── Navbar.astro          # Header sticky: idioma + megamenú + mobile
│   ├── MegaMenu.tsx          # React — portal a document.body, tabs por clic
│   ├── MegaMenuPanel.tsx     # Panel del megamenú: grid 2 cols de items + imagen + footer link
│   ├── Breadcrumb.astro      # Breadcrumb reutilizable con JSON-LD BreadcrumbList
│   ├── Footer.astro          # Footer oscuro: perfil de Las Vegas + 4 columnas + aviso legal (GSAP)
│   ├── FooterSkyline.astro   # SVG del perfil de Las Vegas (decorativo)
│   ├── BaseLayout.astro      # Layout raíz con SEO completo — incluye Navbar + Footer
│   └── service/              # ServiceHero, TrustBar, ServiceList, RelatedServices, ProcessSteps,
│                              # DocsChecklist, InfoBlock, WhyUs, FaqSection, CtaBanner,
│                              # VisitCard, FeatureGrid, PhotoCards, IncludesNav, icons.ts (íconos y paths compartidos)
├── config/
│   ├── site.ts               # SITE_URL (única var de prod), SITE_NAME, OG_IMAGE, GSC, BUSINESS, helpers JSON-LD, canonicalURL
│   ├── team.ts               # Equipo de Nosotros: TEAM con nombre y cargo reales (David Takamura · Owner, Karol Bello · Manager & Realtor, Giaccomo Takamura · Tax Preparer, Sulymar Ramírez y Sara Luna · Tax Preparer · Notary Public; 2026-12-28, Anarella Montero ya no aparece) y foto grupal. Sin JSON-LD Person hasta confirmar la grilla (pregunta 124)
│   ├── contact.ts            # Formulario: 9 asuntos (sin "consulta legal"; "Servicios DMV"), teléfono +1/+52 con formato y validación, validateContact() — lo comparten el navegador y la función de Cloudflare
│   ├── legal.ts              # Textos ES/EN de /politica-de-privacidad (NRS 603A) y /aviso-legal (NRS 240A.150, 482.160, AFSP). Los renderiza components/LegalPage.astro
│   └── routes.ts             # registro ES↔EN + getAlternates() para hreflang/sitemap/switch de idioma
├── lib/
│   └── contact-handler.ts    # Lógica de POST /api/contact: honeypot → validación → Turnstile → correo con Resend (testeada con fetch falso)
├── layouts/
│   ├── BaseLayout.astro
│   └── ServiceLayout.astro   # BaseLayout + Breadcrumb + JSON-LD Service/FAQPage/ItemList + slot
├── pages/
│   ├── index.astro           # Home ES
│   └── en/index.astro        # Home EN
├── data/                     # contenido ES+EN de páginas de servicio: service-page.ts (tipos) + taxes/, irs/, itin-ein/, notary-public/, dmv/, corte/, otros/ y negocio/<slug-es>.ts
├── test/service-page.ts      # helper de pruebas de páginas de servicio: renderPage, expectServicePageBasics (lang es|en), expectProcessSteps, NO_CUBRE_BASE(_EN)
├── styles/global.css         # @theme tokens, fuentes, .container-custom, .title, .subtitle
public/
├── assets/icons/             # flag_mexico.webp, flag_usa.webp
├── fonts/roboto/             # roboto-regular.woff2, roboto-bold.woff2
└── scripts/
    └── hero-slider.js        # Lógica real del slider (prev/next/dots/autoplay/keyboard/swipe)
scripts/
├── build-team-photos.mjs     # Fotos de Nosotros (sharp): usa las retocadas con IA `asesor_N_retocado.png` (N = posición en la página; prompts en docs/team-photos/PROMPTS.md) con recorte 3:4 que iguala las caras; sin ellas, la original (+ parche sobre la placa ajena del retrato 3)
├── build-megamenu-images.mjs # Imágenes del megamenú (sharp): <clave>.png → src/assets/images/megamenu/datamultiservices-<clave>.webp 960×1200
└── check-links.mjs           # verificador de enlaces internos post-build (+ check-links.test.ts)
vitest.config.ts              # tests con Vitest + Container API de Astro
```

## Componentes — notas críticas

### Hero.astro
- Props: `lang`, `autoplay`, `interval`, `classSection`, `id`
- Dos `<script>` blocks: `is:inline src="/scripts/hero-slider.js"` (lógica del slider) + GSAP (animaciones panel)
- **IMPORTANTE**: `hero-slider.js` cargado con `<script is:inline src="/scripts/hero-slider.js">` — sin esto los botones no funcionan
- `public/scripts/hero-slider.js` maneja: prev/next/dots/autoplay/keyboard/WeakMap state + sincronía con el scroll en <990px
- **<990px (mobile y tablet): se desliza con el dedo** como el carrusel de reseñas. `[data-hero-track]` es una fila `scroll-snap` (sin loop: el último slide es el final; el autoplay vuelve al 1). Cada `[data-hero-slide]` lleva su imagen **y su panel de texto** (`max-lg:opacity-100!` pisa el fundido). Sin flechas (`max-lg:hidden`), solo puntos de 44px. El autoplay se pausa al tocar y sigue 8 s después. **≥990px:** fundido + flechas como antes. Test: `Hero.test.ts`
- GSAP anima title → subtitle → cta en secuencia via `MutationObserver` en `opacity-100` (solo ≥990px; en <990px el texto se desliza con su slide)
- Imágenes: los 4 slides tienen m/t/d propias (`datamultiservices-taxes-nevada-1{m,t,d}.webp`, `datamultiservices-ayuda-irs-nevada-2{m,t,d}.webp`, `datamultiservices-notary-public-las-vegas-3{m,t,d}.webp`, `datamultiservices-ayuda-itin-ein-las-vegas-4{m,t,d}.webp`). Specs de tamaño y encuadre en `README.md` → "Hero slider — imágenes"; prompts y proceso en `docs/hero-images/PROMPTS.md`. El dueño del slide 4 es generado con IA: no usarlo en Nosotros ni junto a reseñas
- Encuadre por imagen: `mobilePosition` / `tabletPosition` / `desktopPosition` en `slideImages` (clase `object-[x%_y%]`, default `object-center`). El foco va en esa misma coordenada → queda fijo en pantalla aunque cambie el recorte
- Altura: `min-h` 500/400/500 → `xl:70vh` → desde 1440px `aspect-[2.75/1]` (no volver a vh en pantallas grandes: quedaba muy alto)
- Panel de texto sin caja en todos los tamaños: mobile arriba y centrado sobre degradado vertical; tablet de 80px al 50%; ≥990px hasta la línea áurea (`right-[61.8%]`) y ≥1280px alineado con la columna del logo (mínimo 80px por las flechas). `gridMap` replica el ancho de `.container-custom`: si cambia el contenedor, actualizar `gridMap`
- Degradado de legibilidad dentro de cada slide (vertical en mobile, lateral según `placement` desde 640px)
- Tipografía fluida con `clamp()` desde 990px (título, subtítulo, CTA). Flechas: círculo fluido 32→52px, área táctil mínima 44px
- Un solo `<h1>`: el título del slide 1; los slides 2, 3 y 4 renderizan su título como `<p>` con el mismo estilo (`const Title` en el map de paneles)

### HomePage.astro — secciones en orden

```
1. <Hero lang={lang} />              ← slider de imágenes
2. <CommunitySection lang={lang} />  ← 2 cols: copy + grid 2×2 stats
3. <ServicesSection lang={lang} />   ← 6 tarjetas (Taxes, IRS, ITIN-EIN, Notary Public, Inmigración, DMV)
4. <WhyUsSection lang={lang} />      ← imagen + checklist de 4 puntos (horizontal desde 640px; en mobile foto 200×250 recortada)
5. <TestimonialsSection lang={lang} /> ← reseñas de Google (carrusel con dots en mobile)
6. <OfficeSection lang={lang} />     ← video + 3 fotos + CTA "cómo llegar"
7. <FaqSection lang={lang} faqs={faq} image={faqImage} /> ← acordeón + foto con el patrón de WhyUs (200px en mobile, 34% al lado desde 640px; `image.src` es ImageMetadata de src/assets)
8. <CtaSection lang={lang} />        ← fondo bg-brand, conversión final; foto arriba en mobile, al lado del texto desde 640px (40% tablet, 50% desktop)
```

`HomePage.astro` quedó como orquestador: solo importa las 8 secciones, define
el array `faq` (contenido del acordeón, que alimenta el componente genérico
`FaqSection`) y `faqImage`, y conserva el `<script>` del IntersectionObserver
de `[data-reveal]`. Cada sección es un componente en `src/components/` con
`interface Props { lang }` y su propio objeto `t` inline ES/EN.

La sección **Community & Stats** (ahora en `CommunitySection.astro`, después del hero):
- Izquierda: label con punto rojo, H2 bicolor (`t.heading.pre + accent + post`), descripción, CTA, trust indicators con checkmarks
- Derecha: `<dl>` grid 2×2 de tarjetas blancas individuales — cada celda `rounded-2xl` con `border border-background-muted` estático + `shadow-sm` → `hover:shadow-md` (sin `class:list`, sin bordes condicionales)
- Hover en cada celda: número cambia a `brand-light`
- Bilingüe: traducciones en el objeto `t` inline dentro de `CommunitySection.astro`

### Navbar.astro — menú de servicios reales

6 items con mega menú + 3 links simples. A 990px van justos: los ítems llevan `whitespace-nowrap`, `px-2 xl:px-2.5` y la lista `gap-0 xl:gap-1`. Si se agrega otro ítem, revisar a 990px que no se salga del contenedor:

| Label | Tabs del mega menú |
|-------|--------------------|
| Taxes | Taxes Personales · Taxes de Negocio · Ayuda con el IRS |
| ITIN / EIN | ITIN & EIN (3 items) |
| Notary Public | Poderes y Autorizaciones · Documentos Legales · Apostillas |
| Inmigración | Trámites Migratorios · Documentos y Apoyo |
| Real Estate | Sin panel: lista simple con "Karol Bello Realtor" → Instagram del negocio (otra pestaña). Sin páginas propias desde 2026-12-08 (DECISIONES §3.15) |
| Más Servicios | Business · DMV · Formularios Corte · Otros |
| Nosotros / Blog / Contacto | — links simples |

URLs siguen patrón SEO semántico: `/taxes/declaracion-personal`, `/notary-public/power-of-attorney`, etc. Todos los links del menú apuntan a páginas construidas, salvo Blog.

**Interface `NavItem`** — campos relevantes:
```ts
interface NavItem {
  label: string;
  href: string;           // '#' solo en "Más Servicios" (sin pilar único)
  megaMenu?: MegaSubcategory[];
  miniLinks?: MegaMiniLink[]; // solo en "Más Servicios": [Negocio, DMV, Corte, Otros]
}
```

**Menú mobile (<990px, patrón auna.org/pe)**: `#mobile-menu` es un panel `fixed` bajo el header (`top` = `--mobile-menu-top`, lo fija el script al abrir) con scroll propio; mientras está abierto `<html>` lleva `overflow-hidden`. 3 niveles con `<details name>` (acordeón exclusivo sin JS): categoría (`text-fluid-sm` 14→16, chevron, vino al abrir) → subcategorías sobre `bg-background-light` con +/− (`text-fluid-card` 13→15) → servicios con título (`text-fluid-card`) + `description` (`text-fluid-caption` 12→14, token creado para esto). Filas `min-h-11` con padding `fluid-*`. Se cierra con la X, Esc (foco a la hamburguesa), al tocar un enlace y al pasar a ≥990px.

**Interlinking en mobile**: dentro de cada `<details>` de categoría, después del listado de sub-tabs:
- Si `item.href !== '#'` → link "→ Ver todos los servicios de X" con `border-t`
- Si `item.miniLinks` → los 4 mini-links separados por `·` con `border-t`

### MegaMenu.tsx (React)
- Portal a `document.body` — evita `overflow:hidden` del header
- `panelTop` calculado desde `header.getBoundingClientRect().bottom`
- **Apertura por clic** (no hover) — no cambiar este comportamiento
- Cierre con delay 150ms (`CLOSE_MS`) — permite mover cursor al panel
- Animaciones: `animate-mega-open` / `animate-mega-close` en `global.css`
- Props nuevas: `lang`, `pillarUrl` (`item.href` si no es `#`), `categoryLabel` (`item.label`), `miniLinks`
- Exports: `MegaSubItem`, `MegaSubcategory`, `MegaMiniLink`

### MegaMenuPanel.tsx
- Tabs: `onMouseEnter` cambia tab activo
- Columna izquierda: `flex flex-col min-h-[400px]` — grid de items arriba + footer con `mt-auto`
- Imagen a la derecha: hover sobre item → muestra `item.image`, fallback → `subcategory.image`, si nada → div gris. `item.image` = hero de la página del servicio: `withMegaImages()` lo busca en `src/data/<cat>/<slug-es>.ts` por el `href` (EN → gemela ES con `ROUTES`); si la página aún no existe, queda la de la subcategoría (hoy existen todas las categorías); `shared.ts` de cada carpeta queda fuera del glob. Al cambiar un hero, el menú se actualiza solo. En `Navbar.astro` cada subcategoría lleva `imageKey` (13 claves, iguales en ES/EN); `withMegaImages()` la convierte en URL optimizada (640px WebP) buscando `src/assets/images/megamenu/datamultiservices-<clave>.webp` con `import.meta.glob` — si el archivo no existe, no rompe el build
- **Footer del panel** (siempre pegado al fondo, independiente del número de items):
  - Categorías con pilar (`pillarUrl`): text-link `"Ver todos los servicios de X →"` / `"See all services in X →"`
  - "Más Servicios": 4 mini-links separados por `·` (Negocio · DMV · Formularios Corte · Otros)
  - Subcategoría con pilar propio (`allLink` en `MegaSubcategory`, hoy solo "Ayuda con el IRS" → `/irs/`): segundo link "Ver toda la ayuda con el IRS →" visible solo con esa pestaña activa. En mobile va al final de la lista del sub-acordeón
  - Estilo: `text-sm font-semibold text-brand-light hover:underline` — discreto, NO botón relleno

### Breadcrumb.astro
- Props: `lang: 'es' | 'en'`, `currentLabel: string` (el H1 exacto de la página)
- Infiere categoría desde `Astro.url.pathname` (quita prefijo `/en`, toma primer segmento)
- Caso especial: `/irs/*` se anida bajo Taxes → `Inicio > Taxes > Ayuda con el IRS > {currentLabel}`
- Emite JSON-LD `BreadcrumbList` usando `SITE_URL` de `src/config/site.ts`
- Uso: justo debajo del header en cada página de servicio, pasando el H1 como `currentLabel`

### Footer.astro + FooterSkyline.astro
- Fondo `bg-midnight` con el perfil de Las Vegas como borde superior (`FooterSkyline.astro`, SVG decorativo `aria-hidden`)
- Perfil en orden real del Strip: Luxor (haz amarillo claro) · Excalibur · NY-NY (Estatua + Empire + Chrysler) · Paris (Eiffel + globo) · High Roller · Wynn/Encore · Stratosphere · letrero "Welcome to Fabulous Las Vegas" (letras negras, sin estrella). Eiffel y Estatua = SVG de descarga libre en `src/assets/svg/` (importados `?raw`); el resto es dibujo propio
- Animación GSAP + ScrollTrigger en el `<script>` de `Footer.astro`: parallax de 3 capas (`data-layer`), ventanas, haz, ampolletas del letrero, noria girando y entrada de columnas (`data-fx-col`). Respeta `prefers-reduced-motion`
- 4 columnas: Nosotros (+ links "Política de Privacidad" y "Aviso Legal": blancos, subrayados, `brand-light` al pasar el mouse) · Contacto (dirección + teléfono, **sin WhatsApp**) · **Servicios** (8 links de categoría) · Horario (`buildHoursTable()` de `site.ts`, sale de `BUSINESS.seasons`) + "Cómo llegar"
- Abajo, centrado: divisor con Instagram/Facebook · logo · aviso "No somos abogados" (NRS 240A.150) · copyright · autor. Instagram, Facebook y autor (LinkedIn, subrayado) con URLs reales
- Los 8 links de categoría son el interlinking SEO principal — siempre visibles sin JS
- Lang inferida desde `Astro.url.pathname`. Registrado en `BaseLayout.astro`

### Páginas de servicio (src/components/service/ + ServiceLayout.astro)
- **Taxes, IRS, ITIN-EIN y Notary Public (bilingües, desde 2026-12-02/03):** el texto ES y EN de cada página vive junto en `src/data/<taxes|irs|itin-ein|notary-public>/<slug-es>.ts` (`content = { es, en }`, tipo `ServicePageContent` de `src/data/service-page.ts`). El diseño es uno solo, `components/service/ServicePage.astro` (`layout="pillar" | "child"`). Las páginas son cáscaras: `src/pages/taxes/<slug>.astro` → `<ServicePage lang="es" content={content.es} />` y `src/pages/en/taxes/<slug-en>.astro` → `content.en`. Todo cambio de copy se hace en los dos idiomas a la vez. En EN se dice "Service in English and Spanish" (hay atención en inglés); un enlace a una página sin gemela EN se deja en ES con el comentario `/* TODO EN: <url> */`. Tests EN: `describeEnServicePages()` de `src/test/service-page-en.ts` (un `_<categoría>-en.test.ts` por carpeta de `src/pages/en/`; Notary pasa `NO_CUBRE_NOTARY_EN` y `allowNotary`: en inglés "notary/notarized" sí se usa)
- ServiceLayout props: `title`, `description`, `lang`, `breadcrumbLabel` (= H1 exacto), `service {name, serviceType}`, `faqs?`, `itemList?`.
- El array `faqs` se pasa a la vez a `<ServiceLayout>` (para JSON-LD FAQPage) y a `<FaqSection>` (para render).
- Los componentes son "tontos": todo el contenido entra por props/slot; `lang` solo cambia strings fijos de UI.
- Estilos: vienen de los componentes del layout estilo Auna (`ServiceHero`, `FeatureGrid`, `PhotoCards`, `ProcessSteps`, `IncludesNav`, `VisitCard`). No hardcodear hex — usar tokens.
- URLs: pilares con barra final (`/taxes/`), hijas sin (`/taxes/enmiendas`). `canonicalURL()` lo normaliza. `build.format: 'preserve'` en `astro.config.mjs` hace que Cloudflare sirva cada forma sin redirigir (`index.astro` → carpeta, el resto → `.html`): no cambiarlo. Todo enlace interno a un pilar o a `/en/` lleva la barra final
- Layout estilo Auna (`/taxes/` y `/taxes/declaracion-personal`). Pilar: `ServiceHero` (con `image`, `showCta={false}`) → `VisitCard` → `FeatureGrid` → `PhotoCards` → `IncludesNav` → `ProcessSteps layout="row"` con `cta` → `FaqSection` del Home. Hija: igual, pero `IncludesNav` va antes de `ProcessSteps` y `PhotoCards` después, con servicios relacionados.
- Todas las secciones usan `bg-background-light` (tarjetas blancas con `.card`); sin `CtaBanner` ni sección de oficina. Sin "—" en el copy visible.
- Ningún componente importa imágenes: entran por props `{ src: ImageMetadata; alt }`. Solo el hero es `eager`.
- Tarjetas de servicios relacionados (`related.cards`): `ServicePage.astro` les pone el hero (imagen + alt del idioma) de la página a la que llevan, con `heroFor()` de `src/lib/page-heroes.ts` (el mismo buscador que usa el megamenú). La `image` escrita en el copy solo se usa si el destino no es una página de servicio (p. ej. `/contacto`). Al cambiar un hero no hay que tocar tarjetas.
- Foto del FAQ: la elige `faqImageFor()` de `src/lib/faq-images.ts` por categoría (`FAQ_BY_CATEGORY`), no el copy (`faq` ya no lleva `image`). Hoy: asesora actual (Taxes, IRS, ITIN-EIN, Negocio y el Home), `asesor` (foto por elegir: el retrato 2 retocado fue a Nosotros; Notary, Inmigración, DMV, Corte, Otros; mientras falte el archivo cae en la actual). Prompts y script: `docs/faq-images/PROMPTS.md`, `scripts/build-faq-images.mjs`
- Transición entre páginas: View Transitions nativas (`@view-transition` en `global.css`, sin `ClientRouter`: los scripts siguen corriendo una vez por carga). `public/scripts/view-transitions.js` (en `<head>` de `BaseLayout`) nombra `service-hero` solo a la tarjeta clicada (`a[data-vt-card]` de `PhotoCards`) y al hero de destino (`img[data-vt-hero]` de `ServiceHero`); al volver atrás, al revés. No poner `view-transition-name` fijos en tarjetas: las que existen en ambas páginas cruzarían la pantalla. Firefox y "reducir movimiento" = navegación normal.
- `ServiceLayout` incluye el script de `data-reveal` (la página no necesita el suyo). El `FaqSection` del Home se usa con `emitSchema={false}`: el FAQPage lo emite `ServiceLayout` desde `faqs`.

## Sistema de diseño

```css
--color-brand-extralight: #FBCFD4
--color-brand-light:      #DB757F  /* rosa — hovers, acentos de heading, borde animado */
--color-brand:            #8b1d28  /* vino — CTAs principales, texto de marca */
--color-brand-dark:       #63050E  /* vino oscuro — hover de CTA */
--color-accent:           #5b5a5c  /* gris carbón — fondo trust bar */
--color-accent-light:     #9A999B
--color-accent-extralight:#c5c5c5
--color-accent-dark:      #e3ab02  /* dorado — checks de trust bar */
--color-neutral-dark:     #1a261a  /* textos principales */
--color-neutral-grey:     #5b5a5c  /* textos secundarios */
--color-midnight:         #1A1A1D  /* fondo de CtaBanner */
--color-cream:            #FAF7F2  /* fondo de WhyUs */
--color-background-light: #f9f9f9
--color-background-muted: #e0e0e0

/* Breakpoints custom */
lg: 990px  /* ← NO es 1024px estándar de Tailwind */
```

**Tipografía:** `font-display` (clase `.font-display`) = Playfair Display serif, cargada por Google Fonts en `BaseLayout.astro`. Cuerpo = Roboto self-hosted (`body` en `global.css`).

Utilidades globales:
- `.container-custom` — max-w-7xl + padding; >1520px → 80dvw
- `.title` — heading responsivo 1.6rem → 4rem
- `.subtitle` — texto secundario con max-width centrado
- `.eyebrow` — antetítulo sobre H1/H2 (y labels de `/contacto`): `text-fluid-xs` 13→15px, bold, mayúsculas, `tracking-widest`, `text-brand`, **sin línea decorativa**. Usar siempre esta clase en diseños nuevos; en fondos oscuros/de color solo se pisa el color (`text-white/60`, `text-brand-light/80`)
- `.section-title` — todo H2 de sección: Merriweather Sans bold, `text-fluid-2xl lg:text-fluid-3xl` (20 → 30px), `text-neutral-dark`; la parte destacada va en `<em>` y sale en vino (`text-brand`). En fondos oscuros/de color: `section-title text-white`
- `.card` — fondo blanco, `rounded-2xl`, borde `border-background-muted`, sin sombra en reposo y `hover:shadow-md`. El padding lo pone el componente (tokens fluidos)
- `.card-title` — h3 de card o ítem: bold, `text-fluid-base sm:text-fluid-md` (16 → ~19px), `text-neutral-dark`
- `.text-link` — enlace de texto con flecha ("Conocer más", "Cómo llegar"): `text-fluid-card`, vino, subrayado al pasar, área táctil 44px
- Párrafo de sección: `text-fluid-body text-neutral-grey`; texto de card: `text-fluid-card text-neutral-grey`. No usar `text-dark` (no existe: sale negro)
- `.btn` + `.btn-primary` (vino) / `.btn-light` (blanco, sobre fondo de color) / `.btn-outline` (borde translúcido, fondos oscuros; sin uso aún) — todos los botones salvo el "Llámanos" del navbar superior. Esquinas 8px, semibold, tamaño único `text-fluid-btn` (12 → 15px, 360→1280), padding e ícono en `em`, alto 44→49px. No poner tamaño/padding/`size-*` del ícono en el componente: solo márgenes y ancho

## Variables pendientes para producción

Todo centralizado en `src/config/site.ts`:

| Constante          | Acción para producción                        |
|--------------------|-----------------------------------------------|
| `SITE_URL`         | ✅ `https://datasmultiservices.com` (sin www; www redirige 301 desde Cloudflare). Propaga a canonical, og, sitemap, robots, hreflang |
| `OG_IMAGE`         | Crear `/public/assets/og-image.webp` 1200×675    |
| `GSC_VERIFICATION` | Código de Google Search Console                |
| `BUSINESS.email`   | ✅ `help@datasmultiservices.com` (lo usan `/contacto`, `/politica-de-privacidad` y `/aviso-legal`) |
| Formulario `/contacto` | Cloudflare Pages → Environment variables: `PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` (ver `.env.example`). ✅ Cargadas en Producción (2026-12-01); falta Vista previa. Ver `docs/DEPLOY.md` |
| Placeholders de contenido | Buscar `[PLACEHOLDER:` en `src/` — precios, PTIN/EFIN, política de citas |

`robots.txt` lo genera `src/pages/robots.txt.ts` desde `SITE_URL` (no hay archivo en `public/`). Los tests usan `SITE_URL`, no un dominio escrito a mano.

## Pendientes

> **⚠️ URGENTE antes de publicar (formulario de contacto y textos legales, 2026-11-29):**
> - [x] Email real del negocio → `BUSINESS.email` = `help@datasmultiservices.com` (`CONTACT_TO` cargado en Pages, Producción)
> - [x] Fecha de vigencia → `EFFECTIVE_DATE` en `src/config/legal.ts` = 1 de diciembre de 2026
> - [x] Plazo de conservación de los mensajes → `RETENTION` en `src/config/legal.ts` = 3 meses (2026-12-02)
> - [x] Claves de Cloudflare Turnstile y Resend: 5 variables en Pages (Producción), formulario probado en producción 2026-12-01. Falta el entorno Vista previa. Ver `docs/DEPLOY.md`
> - [x] Revisión legal (pregunta 32, 2026-12-15): el cliente pidió guiarse por las páginas legales de theprofessionalmultiservices.com (plantillas genéricas); se sumaron 4 puntos en ES y EN. **Sin revisión de abogado: riesgo asumido por el cliente.** Ver `DECISIONES-NEGOCIO.md` §1.11

- [x] Sistema de páginas de servicio + clúster Taxes/IRS/ITIN ES (pilar `/taxes/` + `/taxes/declaracion-personal` hechos; resto en Plan 2)
- [x] `@astrojs/sitemap` y `robots.txt` (endpoint `src/pages/robots.txt.ts`)
- [x] Rediseño de `/taxes/` y `/taxes/declaracion-personal` con el layout estilo Auna
- [x] Las 6 hijas de Taxes hechas (2026-12-02): declaracion-negocio, varios-estados (antes `todos-los-estados`; EN `multi-state`, antes `all-states`; 301 desde 2026-12-24: no volver a decir "todos los estados", pregunta 139), extension, enmiendas, seguimiento-reembolso, formularios-1099
- [x] Resto del clúster ES: páginas de IRS e ITIN-EIN, 11 páginas con pilares e hijas (2026-12-02; Plan 2: `docs/superpowers/plans/`)
- [ ] Revisar dudas de copy de las hijas de Taxes: `docs/superpowers/plans/2026-12-02-taxes-hijas-dudas.md`
- [ ] Revisar dudas de copy de IRS/ITIN: `docs/superpowers/plans/2026-12-02-irs-itin-dudas.md`
- [x] Notary Public ES: pilar `/notary-public/` y 15 hijas (2026-12-03, sin publicar; `noindex` propuesto en 4 páginas hasta resolver dudas, E11)
- [x] Asesoría de impuestos para negocios ES/EN (2026-12-03): `/negocio/asesoria-impuestos-negocio` ↔ `/en/business/business-tax-advice`, texto en `src/data/negocio/`. Miga de pan propia: Inicio > Negocio (ya existe el pilar `/negocio/`; sin `pillarPending`). Dudas 1–15 en `docs/superpowers/copy/2026-12-03-asesoria-impuestos-negocio.md`. Respuestas 56 y 57 aplicadas 2026-12-15: orientación y seguimiento **sin costo** con David Takamura (si deja la oficina, cambiar la página); preparan 941, W-2, Modified Business Tax y sales tax; otros estados sí, menos California, Oregon, Nueva York y Maryland, y Commerce Tax "No lo preparamos" (2026-12-24, preguntas 139 y 140). Menú: "Orientación sin costo para los impuestos de tu negocio"
- [ ] Revisar dudas de Notary Public: `docs/superpowers/plans/2026-12-03-notary-dudas.md` (preguntas al cliente 47 a 55 en DECISIONES §7; E10: textos del menú que contradicen las reglas)
- [ ] Tests unitarios de helpers con Vitest (`site.ts` / `routes.ts`) para coverage — hoy solo smoke tests
- [x] Páginas EN de Taxes: las 8 (2026-12-02), con texto ES/EN junto en `src/data/taxes/`
- [x] Páginas EN de IRS: las 7 (2026-12-02), en `src/data/irs/`; los enlaces de Taxes EN a IRS ya apuntan a `/en/irs/`
- [x] Páginas EN de ITIN-EIN: las 4 (2026-12-02), en `src/data/itin-ein/`. Ya no quedan `TODO EN:`: todo el menú Taxes existe en inglés
- [ ] Dudas de ITIN-EIN: 45 y 46 aplicadas en ES y EN (2026-12-14), 121 y 127 (2026-12-24: dos vías para los originales, seguimiento y excepciones del W-7); falta la duda 38. Corregir ES y EN juntos: mapa en `docs/superpowers/plans/2026-12-02-irs-itin-dudas.md` → "Versión en inglés de ITIN-EIN"
- [ ] Al responder las dudas de IRS (DECISIONES §7 n.º 40–44 y dudas 36–37), corregir ES y EN juntos: mapa en `docs/superpowers/plans/2026-12-02-irs-itin-dudas.md` → "Versión en inglés de IRS"
- [x] Extensión de negocio (2026-12-24, preguntas 12, 33 y 125): `/taxes/extension` ofrece el Formulario 7004 y `declaracion-negocio` suma corporaciones (1120), ES y EN
- [ ] Al responder las dudas de Taxes (DECISIONES §7 n.º 34–39 y dudas 30–32), corregir ES y EN juntos: mapa en `docs/superpowers/plans/2026-12-02-taxes-hijas-dudas.md` → "Versión en inglés"
- [x] Formulario real en `/contacto` (diseño de Scanavini; Cloudflare Pages Function `functions/api/contact.ts` + Turnstile + Resend). En `npm run dev` no existe `/api/contact`: probar el envío con `npx wrangler pages dev` y un `.dev.vars`
- [x] Claves de Turnstile y Resend + email real del negocio para activar el envío (2026-12-01; guía en `docs/DEPLOY.md`)
- [ ] Variables del formulario en el entorno Vista previa de Pages (para que `/contacto` envíe en las previews de `dev`)
- [x] `/en/contact`, `/en/privacy-policy` y `/en/legal-notice` (2026-12-03; textos de `src/config/legal.ts`; el Footer y el formulario EN ya enlazan a las versiones EN)
- [x] Notary Public EN: las 16 páginas (2026-12-03) en `src/data/notary-public/`
- [ ] Al responder las dudas de Notary Public (C1–C13, E10, E11, N1–N2), corregir ES y EN juntos: mapa en `docs/superpowers/plans/2026-12-03-notary-dudas.md` → "Versión en inglés de Notary Public". Respuestas aplicadas 2026-12-15 (8, 9, 21, 49, 51–54, 119): solo firmas en la traila, 5.º punto fijo "No hacemos ninguna firma sin la presencia…" (`NO_CUBRE_NOTARY`), tarifa del Estado por firma, traducción en apostillas. Preguntas 128–135 aplicadas 2026-12-24 (DECISIONES §3.20): contratos "te ayudamos a llenar un formato con lo que ustedes acordaron" (nunca "redactamos"), quit claim con los datos del cliente, IDs solo Real ID/pasaporte/matrícula consular, a domicilio sí y en línea no, living trust como sección en títulos de traila. En inglés siempre "notary public" completo, nunca "notary" a secas (NRS 240A.240)
- [x] Inmigración ES + EN (2026-12-03): pilar y 15 hijas en `src/data/inmigracion/` (`/inmigracion/*` ↔ `/en/immigration/*`). Regla: preparadores de formularios, no asesores; bloque fijo `NO_CUBRE_INMIGRACION(_EN)`. `asilo` lleva `noindex: true` en `routes.ts`, que es la única fuente de la `<meta robots>` y de la exclusión del sitemap. El aviso de Social Security va en `hero.notice` (recuadro): "Este trámite es gratis en el Social Security. Si prefieres, te ayudamos a llenar el formulario SS-5" (la Sección 1140 obliga a decir que es gratis: no quitarlo; no hace falta decir "cobramos", §1.9). Menú corregido 2026-12-15 (decisión del usuario): DACA "Ven 5 meses antes para renovar a tiempo" y traducciones sin "oficiales" (E1); registro NRS 240A confirmado (pregunta 29). Preguntas 58–70; dudas en `docs/superpowers/plans/2026-12-03-inmigracion-dudas.md`. Respuestas aplicadas 2026-12-15: la oficina envía a USCIS (paso "Firmas y lo enviamos a USCIS" en las 8 páginas de USCIS), precio por trámite, "Ven 5 meses antes" en el menú de renovaciones, cartas de buena moral sin formato (el cliente la trae escrita), SS solo el SS-5, traducciones hechas en la oficina. Sin aplicar: asesoría del I-864 (68). Preguntas 136–138 aplicadas 2026-12-24 (DECISIONES §4.4): asilo solo llenar el I-589 y sigue `noindex` mientras no lo revise un abogado; traducciones solo entre español e inglés; pasaporte mexicano de hijos nacidos en EE. UU. sí (primero el registro en el consulado)
- [x] Real Estate (2026-12-08, pregunta 25): **sin páginas**. Se borraron las 3 de 2026-12-03 (ES y EN); `/bienes-raices/*` y `/en/real-estate/*` redirigen con 301 a la home (`public/_redirects`). El menú usa `dropdown` en `NavItem` (lista simple, sin megamenú): "Karol Bello Realtor" → `SOCIAL.instagram` (de `site.ts`). Fuera del footer, breadcrumb, rutas y FAQ. "Realtor" sin confirmar NAR y sin brokerage (NAC 645.610): riesgo asumido por el cliente, no volver a cambiarlo sin pedido
- [x] Registro como Document Preparation Service (NRS 240A, preguntas 29 y 97) confirmado por el cliente el 2026-12-08: ya no bloquea publicar DMV, Corte, Otros, Negocio ni Inmigración. Los `noindex` siguen por sus otras preguntas. Falta el número de registro (propuesta: mostrarlo en el footer)
- [x] Negocio ES + EN (2026-12-03): pilar y 3 hijas en `src/data/negocio/` (`/negocio/*` ↔ `/en/business/*`: `creacion-licencia` ↔ `llc-formation`, `renovacion-licencia` ↔ `business-license-renewal`, `permisos-ciudad-condado` ↔ `business-permits`, más la asesoría de impuestos ya hecha). `creacion-licencia` se indexa desde 2026-12-15 (pregunta 34: hacen LLC y Sole Proprietor). El breadcrumb de la asesoría ya cuelga de Negocio, no de Taxes. Bloque fijo `NO_CUBRE_NEGOCIO(_EN)`; sin precios ni montos de multa. Respuestas 34, 35 y 74–86 aplicadas 2026-12-15 (DECISIONES §3.16): menú "Te ayudamos a preparar tu registro de negocio", DBA ante el County Clerk, "lo presentamos contigo presente" y "¿Cuánto cuesta?" (sin cifras) en las 3 hijas, renovar desde 90 días antes, Boulder City, Mesquite y Summerlin (zona, no ciudad). 148 y 149 cerradas 2026-12-24 (decisión del usuario): no publicar el límite de 1 millón ni nombrar los 4 estados en taxes personales; la oficina explica cada caso. Dudas G1–G17 en `docs/superpowers/plans/2026-12-03-negocio-dudas.md`
- [x] Servicios DMV ES + EN (2026-12-04): pilar y 5 hijas en `src/data/dmv/` (`/dmv/*` ↔ `/en/dmv/*`: `citas-dmv` ↔ `dmv-appointments`, `formularios-dmv` ↔ `dmv-forms`, `registracion-vehiculo` ↔ `vehicle-registration`, `duplicado-titulo` ↔ `title-duplicate`, `permiso-conducir` ↔ `drivers-permit`). **Indexables desde 2026-12-15** (preguntas 29, 87 y 89; datos re-verificados en dmv.nv.gov). **Traducciones para el DMV se borró** (pregunta 89): `/dmv/traducciones-dmv` y `/en/dmv/dmv-translations` redirigen con 301 al pilar (`public/_redirects`); no volver a ofrecer traducciones para el DMV (solo acepta traductores de su lista). Aviso NRS 482.160 en `hero.notice` y bloque `NO_CUBRE_DMV(_EN)` en `shared.ts` (3.er texto: "No vendemos citas del DMV… la sacamos contigo, sin costo"). Somos preparadores: sin precios, sin "certificada" ni "registramos tu vehículo"; el trámite lo presenta el cliente. Menú: "Te ayudamos a preparar tu registración". Preguntas 23, 141 y 142 aplicadas 2026-12-24 (DECISIONES §3.21): licencia desde 60 días antes (no "3 meses"), formularios de la renovación anual sí, **no acompañan al DMV** y no hacen títulos de botes. DECISIONES §3.17; dudas D1–D14 en `docs/superpowers/plans/2026-12-04-dmv-dudas.md`
- [x] Formularios Corte ES + EN (2026-12-04): pilar y 5 hijas en `src/data/corte/` (`/corte/*` ↔ `/en/court/*`: `divorcios` ↔ `divorce`, `custodia-ninos` ↔ `child-custody`, `ordenes-proteccion` ↔ `restraining-orders`, `small-claims`, `traducciones-corte` ↔ `court-translations`). Somos preparadores de formularios, no abogados ni intérpretes: bloque fijo `NO_CUBRE_CORTE(_EN)` en `shared.ts`, sin precios, sin "traducción certificada/oficial" ni "sin necesidad de un abogado". Solo `ordenes-proteccion` (y su gemela EN) lleva `noindex: true` individual en `routes.ts` (fuera del sitemap). Preguntas 97–107; dudas K1–K12 en `docs/superpowers/plans/2026-12-04-corte-dudas.md`. Respuestas 98–107 aplicadas 2026-12-15 (DECISIONES §3.18): divorcios solo de mutuo acuerdo, Small Claims con la Las Vegas Justice Court, traducciones solo de documentos de evidencia; menú sin "acuerdos parentales" ni "certificadas" (decisión del usuario). Preguntas 143–145 aplicadas 2026-12-24 (DECISIONES §3.22): `traducciones-corte` se indexa (traduce alguien de la oficina), `ordenes-proteccion` sigue `noindex` por decisión, y Small Claims también ayuda al demandado
- [x] Otros Servicios ES + EN (2026-12-04): pilar y 5 hijas en `src/data/otros/` (`/otros/*` ↔ `/en/other/*`: `tickets-transito` ↔ `traffic-tickets`, `aplicacion-empleo` ↔ `job-applications`, `desempleo` ↔ `unemployment`, `duplicado-actas` ↔ `birth-certificate-copy`, `copias-impresiones-fax` ↔ `copies-printing-fax`). Bloque fijo `NO_CUBRE_OTROS(_EN)` en `shared.ts`; sin precios. **Ayuda para sacar citas se borró** (2026-12-15, preguntas 108, 109 y 116): `/otros/ayuda-citas` y `/en/other/appointment-help` redirigen con 301 al pilar (`public/_redirects`); no volver a ofrecer sacar citas. Respuestas 108–118 aplicadas 2026-12-15 (DECISIONES §3.19): actas solo de Nevada (menú "Duplicado de actas de nacimiento americanas" + "Solo actas de Nevada"), Rompetiket con tickets de otras cortes y estados, desempleo con la cuenta del DETR a nombre del cliente (sin guardar claves; la certificación semanal la responde el cliente; apelación sin representar), empleo con currículum y entrevista, copias con color, escáner, USB y fax internacional. Preguntas 146 y 147 aplicadas 2026-12-28 (DECISIONES §3.23): actas de nacimiento, **matrimonio y defunción**, solo de Nevada (matrimonio la emite el condado, no el estado; sin herencias ni sucesiones), menú "Duplicado de actas americanas"; Social Security llena el SS-5
- [x] Imagen OG real (`public/assets/og-image.webp`, 1200×675: logo con nombre sobre blanco)
- [x] Imágenes hero responsive reales del slide 1 (mobile/tablet/desktop)
- [x] Imágenes hero responsive reales del slide 2 (mobile con la escena bajo el 38% de la altura para no chocar con el texto)
- [x] Imágenes hero responsive reales del slide 3 (Notary Public; la persona que atiende es generada con IA: no usarla en Nosotros ni junto a reseñas)
- [x] Imágenes hero responsive reales del slide 4 (ITIN/EIN: dueño de un negocio de reparaciones junto a su camioneta; persona generada con IA)
- [ ] `CommunitySection`: "5,000+" desborda a 320px (scroll horizontal)
- [x] Imágenes reales en subcategorías del mega menú: las 13 (Real Estate ya no tiene panel; `imageKey` en Navbar + `src/lib/megamenu-images.ts`; si falta una → fondo gris). Generadas con IA, sin caras; las 3 de Notary Public usan la oficina real como referencia. Prompts y claves en `docs/megamenu-images/PROMPTS.md`
- [x] Menú mobile estilo auna.org/pe (2026-11-30): panel fijo con scroll propio, 3 niveles. Diseño y plan en `docs/superpowers/`
- [x] URLs reales en tarjetas de Services del Home (`/taxes`, `/notary-public`, `/negocio`)
- [x] CTAs sin "Agendar cita" (solo orden de llegada): llamada `tel:` en Navbar, `ServiceHero` y `CtaSection`; "Cómo llegar" (`BUSINESS.directionsUrl`) en `CommunitySection`, menú mobile y `CtaBanner`. Ver `DECISIONES-NEGOCIO.md` §6.2
- [x] Community dice "Notary Public con comisión de Nevada" (2026-12-15, pregunta 119). WhyUs ya dice "Reembolso justo" (2026-12-14)
- [ ] Confirmar con el cliente si la consulta es gratis (pregunta 5 de `DECISIONES-NEGOCIO.md`); si lo es, puede volver a los CTA
- [x] `Navbar.test.ts` tolera CRLF (regex `\r?\n`); suite completa en verde
- [ ] Limitar el ancho de párrafos: `max-w-*` está redefinido en `@theme` (xs=425px, md=768px…), así que esas clases casi no limitan
- [ ] Nosotros: nombres y cargos reales ya cargados (2026-12-14); falta que el cliente confirme la grilla (pregunta 124), el retrato de la 6ª persona y la foto grupal original (pregunta 28); después, sumar JSON-LD `Person`
- [x] Footer: link del autor a LinkedIn (2026-12-03)
- [x] Title y meta del Home con "Taxes en Las Vegas" (628da2a)

## Comandos

```bash
npm run dev      # desarrollo
npm run build    # producción
npm run preview  # preview build
```
