# Hijas de Taxes con el layout estilo Auna — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Crear las 6 páginas hijas que le faltan al pilar `/taxes/` (declaración de negocio, todos los estados, extensión, enmiendas, seguimiento de reembolso y formularios 1099), con el mismo layout que `/taxes/declaracion-personal`.

**Architecture:** Un `.astro` por página dentro de `src/pages/taxes/`, con la misma composición que `declaracion-personal.astro`: `ServiceLayout` → `ServiceHero` → `VisitCard` → `FeatureGrid` → `IncludesNav` → `ProcessSteps layout="row"` → `PhotoCards` → `FaqSection` (del Home, `emitSchema={false}`). No hay componentes nuevos. El copy de las 6 páginas se redacta primero en un documento aparte (Sonnet, según `feedback-model-split`), se revisa contra las reglas legales y el usuario lo aprueba antes de escribir las páginas. Las aserciones que se repiten en todas las páginas pasan a un helper de pruebas compartido.

**Tech Stack:** Astro 6, Tailwind 4, `astro:assets`, Vitest + `experimental_AstroContainer` (con el renderer de React).

**Spec:**
- `docs/superpowers/specs/2026-11-30-service-pages-auna-layout-design.md` (layout)
- `docs/superpowers/specs/2026-08-29-service-pages-taxes-cluster-design.md` §9 (slug, H1 y ángulo de cada hija) y §"Plan 2" (cambios a `seguimiento-reembolso`)
- `DECISIONES-NEGOCIO.md` §1.3, §1.7, §1.12, §2.3, §2.4, §2.9, §5.2

**Página modelo:** `src/pages/taxes/declaracion-personal.astro` y su prueba `src/pages/taxes/_declaracion-personal.test.ts`.

## Global Constraints

- Mismo orden de secciones que `declaracion-personal.astro`. Solo el hero es `eager`. Fondo `bg-background-light` en todo; sin `CtaBanner` ni sección de oficina; la página termina en las FAQ.
- Un solo `<h1>`: `breadcrumbLabel` = H1 exacto = `heading + ' ' + headingAccent` del `ServiceHero`.
- `title` ≤ 60 caracteres con el formato `"<Tema> | Las Vegas"`; `description` entre 120 y 160 caracteres, única por página.
- Copy visible: sin "—" ni "–", sin "sin sorpresas", sin "agendar cita"/"cita previa" (se atiende por orden de llegada), sin "certificado/certified", sin "notario", sin "garantizamos". Precios: no inventar cifras (usar "precio fijo según tu situación").
- Regla AFSP (§1.3/§1.7): ante el IRS solo "te acompañamos" en auditorías de declaraciones que preparamos. En deudas, acuerdos de pago y Offer in Compromise: "te ayudamos a preparar tu solicitud", nunca "te representamos" ni "negociamos".
- Grupo `no-cubre` (`tone: 'exclude'`) en `IncludesNav` en las 6 páginas, con estos 4 textos literales (§1.12) más los propios de cada página si hacen falta:
  1. `No somos abogados ni damos asesoría legal.`
  2. `Ante el IRS te acompañamos solo en auditorías de declaraciones que preparamos nosotros.`
  3. `No te representamos en cobranza: deudas, planes de pago ni Offer in Compromise.`
  4. `No te representamos en apelaciones ante el IRS.`
- Datos del IRS que cambian cada año (montos, fechas concretas): no ponerlos salvo que el copy aprobado los traiga; si van, se anotan en `DECISIONES-NEGOCIO.md` como "actualizar cada año".
- Fotos: solo de `src/assets/images/` (megamenú, `office/`, `faq/`). Ninguna se repite dentro de la misma página (hero ≠ FeatureGrid ≠ las 3 de PhotoCards ≠ FAQ). Repetir entre páginas sí se puede.
- Prueba de render: cada página importa el helper de la Task 1; no se duplica el boilerplate de `AstroContainer`.

## Asignación por página

| Task | Ruta | H1 (spec §9 / §2.9) | Hero | PhotoCards (3 relacionadas) |
|---|---|---|---|---|
| 3 | `/taxes/declaracion-negocio` | Declaración de Impuestos de Negocio y LLC en Las Vegas | `megamenu/…-taxes-negocio` | formularios-1099 · `/itin-ein/solicitar-ein` · `/negocio/asesoria-impuestos-negocio` |
| 4 | `/taxes/todos-los-estados` | Declaraciones de Impuestos en Todos los Estados | `megamenu/…-taxes-personales` | declaracion-personal · enmiendas · seguimiento-reembolso |
| 5 | `/taxes/extension` | Extensión de Taxes en Las Vegas | `megamenu/…-taxes-personales` | declaracion-personal · `/irs/acuerdos-pago` · enmiendas |
| 6 | `/taxes/enmiendas` | Enmiendas de Impuestos (Formulario 1040-X) en Las Vegas | `megamenu/…-taxes-personales` | declaracion-personal · seguimiento-reembolso · `/irs/resolucion-cartas` |
| 7 | `/taxes/seguimiento-reembolso` | Seguimiento de tu Reembolso de Taxes que No Ha Llegado | `megamenu/…-ayuda-irs` | declaracion-personal · enmiendas · `/irs/verificacion-identidad` |
| 8 | `/taxes/formularios-1099` | Formularios 1099-NEC para Contratistas en Las Vegas | `megamenu/…-taxes-negocio` | declaracion-negocio · declaracion-personal · `/itin-ein/solicitar-ein` |

FeatureGrid usa `office/datamultiservices-asesora-oficina.webp` o `office/datamultiservices-asesor-oficina.webp` (alternar entre páginas); FAQ usa `faq/datamultiservices-preguntas-frecuentes-las-vegas.webp`. Las fotos de PhotoCards salen del megamenú (`taxes-personales`, `taxes-negocio`, `ayuda-irs`, `itin-ein`, `negocio`) evitando la del hero de esa página; si no alcanzan, `office/datamultiservices-fachada-las-vegas.webp`. Los enlaces a páginas IRS/ITIN/negocio que aún no existen están en `KNOWN_PENDING` o se agregan ahí (ver Task 2).

## Review Focus

- **Copy que promete representación en cobranza** (sobre todo extensión y seguimiento de reembolso, que enlazan a acuerdos de pago): el texto debe decir "te ayudamos a preparar tu solicitud". → aserción `not.toMatch(/te representamos (en|ante).*(deuda|pago|cobranza)|negociamos/i)` en el helper.
- **Extensión vendida como "evita la multa"** a secas: tiene que decir que da más tiempo para declarar, no para pagar (§2.9). → aserción en la Task 5.
- **Breadcrumb y H1 desalineados** (el `breadcrumbLabel` distinto del H1 visible): el helper compara el texto del `<h1>` con el último ítem del JSON-LD `BreadcrumbList`.
- **Desborde a 320px** por palabras largas ("1099-NEC", "Installment Agreement") o fotos: revisión visual en la Task 10 a 320, 768 y 1280px.
- **Página nueva sin entrada en `ROUTES`** (`/taxes/extension`): hreflang y sitemap la tratan como desconocida. → prueba en la Task 2.

---

### Task 1: Helper de pruebas para páginas de servicio

**Files:**
- Create: `src/test/service-page.ts`
- Modify: `src/pages/taxes/_declaracion-personal.test.ts` (usar el helper; mismas aserciones)
- Test: el propio `_declaracion-personal.test.ts`

**Interfaces:**
- Produces:
  - `renderPage(page: AstroComponentFactory, path: string): Promise<string>` — crea el container con el renderer de React y renderiza con `new Request('http://example.com' + path)`.
  - `mainOf(html: string): string` — el HTML entre `<main` y `</main>`.
  - `expectServicePageBasics(html: string, opts: { h1: string; pillarHref: string }): void` — corre con `expect` de Vitest: un solo `<h1>` y contiene `opts.h1`; `"@type":"Service"` presente; exactamente un `"@type":"FAQPage"`; `href="${opts.pillarHref}"` presente; el último `name` del JSON-LD `BreadcrumbList` es `opts.h1`; `mainOf(html)` sin `—`, `–`, `/sin sorpresas/i`, `/agendar|cita previa/i`, `/certificad/i`, `/notari[oa]/i`, `/garantizamos/i`, `/negociamos/i`, `/te representamos (en|ante)[^.]*(deuda|pago|cobranza)/i`; contiene `Lo que no cubre` y `No somos abogados`.
  - `NO_CUBRE_BASE: readonly string[]` — los 4 textos literales de Global Constraints, para que las pruebas de las páginas nuevas los exijan (en `declaracion-personal` no se exigen: su bloque aprobado tiene otra redacción).

- [ ] **Step 1:** Reescribir `_declaracion-personal.test.ts` para que use `renderPage` + `expectServicePageBasics({ h1: 'Declaración de Impuestos Personales en Las Vegas', pillarHref: '/taxes/' })`, conservando sus aserciones específicas (W-2, `<ol`, enlaces a hermanas).
- [ ] **Step 2:** `npx vitest run src/pages/taxes/_declaracion-personal.test.ts` → FAIL (no existe `src/test/service-page.ts`).
- [ ] **Step 3:** Implementar el helper.
- [ ] **Step 4:** Mismo comando → PASS. Si una aserción del helper falla por el copy aprobado de `declaracion-personal`, **no cambiar la página**: reportarlo al usuario.
- [ ] **Step 5:** Commit `test(service): helper compartido para pruebas de páginas de servicio`.

### Task 2: Registrar `/taxes/extension` y preparar el chequeo de enlaces

**Files:**
- Modify: `src/config/routes.ts` (entrada nueva después de `todos-los-estados`)
- Modify: `src/config/routes.test.ts`
- Modify: `scripts/check-links.mjs` (`KNOWN_PENDING`)
- Modify: `src/pages/taxes/index.astro` (ítem nuevo en el grupo de servicios de `IncludesNav`, entre "todos los estados" y "enmiendas"; entra solo al `itemList` JSON-LD)

**Interfaces:**
- Produces: `ROUTES` con `{ es: '/taxes/extension', en: '/en/taxes/tax-extension', enBuilt: false }` (slug EN de §2.9 y de `Navbar.astro`).

- [ ] **Step 1:** Prueba en `routes.test.ts`: `getAlternates('/taxes/extension')` → `es === \`${SITE_URL}/taxes/extension\``, `en === null`; y `ROUTES.some(r => r.es === '/taxes/extension' && r.en === '/en/taxes/tax-extension')`.
- [ ] **Step 2:** `npx vitest run src/config/routes.test.ts` → FAIL en la segunda aserción.
- [ ] **Step 3:** Agregar la entrada a `ROUTES`. Agregar a `KNOWN_PENDING` `'/taxes/extension'` y `'/negocio/asesoria-impuestos-negocio'` si no están (enlaces de esta tanda a páginas que aún no existen). En `taxes/index.astro`, ítem `{ text: 'Extensión de taxes', href: '/taxes/extension', description: 'Más tiempo para presentar tu declaración, no para pagar.' }`.
- [ ] **Step 4:** `npx vitest run src/config src/pages/taxes scripts` → PASS (`_index.test.ts` sigue en verde; si cuenta ítems del `itemList`, actualizar a 7).
- [ ] **Step 5:** Commit `feat(taxes): registrar /taxes/extension en rutas y pilar`.

### Task 2b: Copy de las 6 páginas (subagente Sonnet + aprobación del usuario)

**Files:**
- Create: `docs/superpowers/copy/2026-12-02-taxes-hijas.md`

No hay código en esta tarea; es un punto de control.

- [ ] **Step 1:** Lanzar un Agent con `model: "sonnet"` que redacte, por página, exactamente los campos de `declaracion-personal.astro`: `title`, `description`, `service {name, serviceType}`, `eyebrow`, `heading`/`headingAccent` (= H1 de la tabla), `heroParagraphs` (2), `featuresIntro`, `features` (6, con `icon` de `IconName` de `src/components/service/icons.ts`), `groups` (`incluye`, `documentos`, `requisitos`, `no-cubre`; más los que el ángulo pida), `steps` (4), `cards` (3, según la tabla de asignación) y `faqs` (4). Darle: este plan (Global Constraints + tabla), el spec del clúster §9 y §"Plan 2", `DECISIONES-NEGOCIO.md` §1.3, §1.7, §1.12, §2.3, §2.4, §2.9, y `declaracion-personal.astro` como modelo de tono. Contenido obligatorio por página:
  - **declaracion-negocio:** Sole Prop vs LLC vs S-Corp, Schedule C, gastos deducibles, fechas límite (marzo para S-Corp/sociedades vs abril), self-employment tax.
  - **todos-los-estados:** part-year vs nonresident, reciprocidad, trabajo remoto/mudanza, crédito por impuestos pagados a otro estado; Nevada no tiene impuesto estatal sobre el ingreso.
  - **extension:** Formulario 4868; "La extensión te da más tiempo para declarar, no para pagar" (literal); quien debe paga antes de la fecha límite de abril; si no puede pagar, enlace a `/irs/acuerdos-pago` con "te ayudamos a preparar tu solicitud"; solo personas (no Formulario 7004).
  - **enmiendas:** cuándo enmendar y cuándo no, plazo de 3 años para reclamar un reembolso, el IRS tarda unas 16 semanas, errores comunes.
  - **seguimiento-reembolso:** una sección por caso: pendiente, atrasado, no cobrado (cheque perdido, Formulario 3911); "Where's My Refund", 21 días e-file / 6 semanas papel, causas de retención (revisión, PATH Act, offset); la verificación de identidad se menciona y enlaza a `/irs/verificacion-identidad` sin desarrollarse; sección corta "reembolsos no reclamados de años sin declarar" (plazo de 3 años) que enlaza a `/taxes/declaracion-personal`.
  - **formularios-1099:** 1099-NEC vs 1099-MISC vs 1099-K, quién debe emitirlos, pagos estimados trimestrales, deducciones de contratista, multas por no emitirlos.
- [ ] **Step 2:** Revisar la salida contra Global Constraints (rayas, palabras prohibidas, AFSP, largos de title/description, H1 exactos, iconos existentes) y contra `src/` real. Corregir o devolver al subagente.
- [ ] **Step 3:** Anotar toda duda de copy, legal o de datos en `docs/superpowers/plans/2026-12-02-taxes-hijas-dudas.md` (una entrada por duda: página, texto, por qué, propuesta). **No se bloquea:** el usuario revisa las dudas después de aplicar el código y se corrige antes de pasar a las siguientes páginas.
- [ ] **Step 4:** Commit `docs(copy): textos de las hijas de Taxes`.

### Tasks 3–8: Una página por tarea

Las seis tareas son iguales; cambian la ruta, el H1, las fotos y las aserciones propias (tabla de asignación + lista de abajo).

**Files (por página `<slug>`):**
- Create: `src/pages/taxes/<slug>.astro`
- Create: `src/pages/taxes/_<slug>.test.ts`
- Modify: `scripts/check-links.mjs` (quitar `/taxes/<slug>` de `KNOWN_PENDING`)

**Interfaces:**
- Consumes: `renderPage`, `expectServicePageBasics` (Task 1); copy aprobado (Task 2b); componentes de `src/components/service/` con las mismas props que usa `declaracion-personal.astro`.

- [ ] **Step 1:** Escribir `_<slug>.test.ts`: `expectServicePageBasics(html, { h1, pillarHref: '/taxes/' })` + cada texto de `NO_CUBRE_BASE` presente + `toMatch(/<ol/)` + las aserciones propias de abajo.
- [ ] **Step 2:** `npx vitest run src/pages/taxes/_<slug>.test.ts` → FAIL (no existe la página).
- [ ] **Step 3:** Crear la página copiando la estructura de `declaracion-personal.astro` y pegando el copy aprobado tal cual.
- [ ] **Step 4:** Mismo comando → PASS; luego `npm test` completo → PASS.
- [ ] **Step 5:** Commit `feat(taxes): <slug> con el layout estilo Auna`.

**Aserciones propias:**
- **Task 3 · declaracion-negocio:** contiene `Schedule C` y `S-Corp`; `href="/taxes/formularios-1099"`.
- **Task 4 · todos-los-estados:** contiene `part-year` (sin distinguir mayúsculas) y `Nevada`; `href="/taxes/declaracion-personal"`.
- **Task 5 · extension:** contiene `4868` y la frase literal `La extensión te da más tiempo para declarar, no para pagar`; `href="/irs/acuerdos-pago"`; `not.toMatch(/7004/)`.
- **Task 6 · enmiendas:** contiene `1040-X` y `3 años`; `href="/taxes/seguimiento-reembolso"`.
- **Task 7 · seguimiento-reembolso:** contiene `3911` y `Where's My Refund` (o `Where&#39;s My Refund`); `href="/irs/verificacion-identidad"` y `href="/taxes/declaracion-personal"`.
- **Task 8 · formularios-1099:** contiene `1099-NEC`, `1099-MISC` y `1099-K`; `href="/taxes/declaracion-negocio"`.

### Task 9: Documentación y bitácora

**Files:**
- Modify: `CLAUDE.md` (Pendientes: marcar las 6 hijas de Taxes; quitar el pendiente de `/taxes/extension` como enlace roto)
- Modify: `DECISIONES-NEGOCIO.md` (§2.9: página `/taxes/extension` ✅; §2.4: estado de las secciones de seguimiento; datos anuales si el copy los trae; entrada en §8 Historial)

- [ ] **Step 1:** Editar ambos archivos.
- [ ] **Step 2:** Commit `docs: hijas de Taxes publicadas`.

### Task 10: Verificación final

- [ ] **Step 1:** `npm test` → todas en verde.
- [ ] **Step 2:** `npm run check:links` → sin enlaces rotos fuera de `KNOWN_PENDING`; `/taxes/extension` ya no aparece.
- [ ] **Step 3:** `npx astro check` → 0 errores.
- [ ] **Step 4:** `npm run dev` y revisar las 6 páginas con Playwright a 320, 768 y 1280px: sin scroll horizontal (`document.documentElement.scrollWidth <= innerWidth`), `IncludesNav` cambia de grupo, fotos cargan. Capturas en el scratchpad para el usuario.
- [ ] **Step 5:** Reportar al usuario. Sin push.

---

## Fuera de alcance (pendiente aparte)

- `declaracion-personal` usa en "Lo que no cubre" una redacción distinta de la aprobada en §1.12 (la del pilar). Se reporta al usuario; no se toca en esta tanda.
- Sección `#anos-anteriores` en `/taxes/declaracion-personal` (spec del clúster, §"Plan 2"). Es una página ya aprobada: se propone al usuario por separado. Mientras tanto, seguimiento-reembolso enlaza a `/taxes/declaracion-personal` sin ancla.
- Pilares `/irs/` e `/itin-ein/` y sus hijas; páginas EN.
