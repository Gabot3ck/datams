# Formularios Corte y Otros Servicios ES + EN: plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Crear `/corte/` (pilar + 5) y `/otros/` (pilar + 6) en español y en inglés, con `noindex` en órdenes de protección, traducciones para la corte y ayuda para sacar citas.

**Architecture:** Igual que DMV (`src/data/dmv/`, `src/pages/dmv/`, `src/pages/en/dmv/`): texto ES+EN en `src/data/<corte|otros>/<slug-es>.ts` (`content = { es, en }`), cáscaras `<ServicePage lang content layout>`, textos fijos en `src/data/<cat>/shared.ts` y copias literales en `src/test/service-page.ts`.

**Tech Stack:** Astro 6, Tailwind 4, `astro:assets`, Vitest + Container API.

**Spec:** `docs/superpowers/specs/2026-12-04-corte-otros-design.md`. Además: `DECISIONES-NEGOCIO.md` §1.2, §1.7, §1.8, §1.9, §1.10, §3.10, §3.11, §5.1, §6.2 y la pregunta 29 de §7.

## Global Constraints

- Valen las reglas del helper `expectLegalCopy` / `expectLegalCopyEn`: sin "—" ni "sin sorpresas"; sin "agendar/book an appointment" (en nuestra oficina); sin "certificad/certified" referido a nosotros o a nuestras traducciones; sin "notario"; sin "guarantee/garantizamos".
- Aviso NRS 240A: el bloque "Lo que no cubre" empieza con "No somos abogados ni damos asesoría legal." / "We are not attorneys and do not give legal advice."
- Corte: nunca "sin necesidad de abogado", "te representamos", "hablamos por ti ante el juez", "ganar tu caso" (EN "no attorney needed", "we represent you", "win your case").
- Órdenes de protección: la página dice que la solicitud es gratis y menciona la ayuda gratuita y el 911.
- Traducciones para la corte: sin "traducción certificada/oficial" (EN "certified translation", "official translation"); sin intérpretes para audiencias.
- Rompetiket: sin "pelear", "anular", "dismiss", "quitar la multa", "bajar la multa" (EN "fight", "dismiss", "reduce your fine").
- Desempleo y citas: "gratis/free" donde el trámite oficial lo es; sin prometer beneficio ni cita.
- Cifras en dólares solo con fuente oficial en el archivo de copy. Sin precios propios (`[PLACEHOLDER:` solo en comentarios).
- EN: "in English and Spanish". Enlaces solo a rutas que existen o que este plan crea (slugs EN de `routes.ts`, nunca `/en` + ruta ES).
- Heroes: imágenes existentes en `src/assets/images/`, sin repetir dentro de la página; alt fiel (abrirla con Read). Sin prompts.
- No se toca `Navbar.astro`. Sin push. Sin commits por tarea.

## Asignación por página

| Task | ES | EN | Layout | noindex |
|---|---|---|---|---|
| 3 | `/corte/` | `/en/court/` | pillar | no |
| 4 | `/corte/divorcios` | `/en/court/divorce` | child | no |
| 5 | `/corte/custodia-ninos` | `/en/court/child-custody` | child | no |
| 6 | `/corte/ordenes-proteccion` | `/en/court/restraining-orders` | child | sí |
| 7 | `/corte/small-claims` | `/en/court/small-claims` | child | no |
| 8 | `/corte/traducciones-corte` | `/en/court/court-translations` | child | sí |
| 9 | `/otros/` | `/en/other/` | pillar | no |
| 10 | `/otros/tickets-transito` | `/en/other/traffic-tickets` | child | no |
| 11 | `/otros/aplicacion-empleo` | `/en/other/job-applications` | child | no |
| 12 | `/otros/desempleo` | `/en/other/unemployment` | child | no |
| 13 | `/otros/duplicado-actas` | `/en/other/birth-certificate-copy` | child | no |
| 14 | `/otros/ayuda-citas` | `/en/other/appointment-help` | child | sí |
| 15 | `/otros/copias-impresiones-fax` | `/en/other/copies-printing-fax` | child | no |

## Review Focus

- **`noindex` en la página equivocada:** Task 2 prueba `isNoindex` true en las 6 rutas marcadas (ES+EN) y false en las otras 20; cada página prueba la meta (marcadas) o su ausencia (`not.toMatch(/noindex/)`).
- **Copy que promete representación o resultado:** cada página de Corte lleva `not.toMatch(/sin necesidad de (un )?abogado|te representamos|ganar tu caso/i)` (EN `/no attorney needed|we represent you|win your case/i`) sobre `mainOf(html)`.
- **Órdenes de protección sin la ayuda gratuita:** Task 6 prueba que main contiene "gratis" y "911" (EN "free" y "911").
- **Rompetiket que promete anular:** Task 10 `not.toMatch(/pelea|anula|dismiss|quitar (la|tu) multa|bajar (la|tu) multa/i)` (EN `/\bfight|dismiss|reduce (the|your) fine/i`).
- **Traducción "certificada":** Task 8 `not.toMatch(/traducci[oó]n(es)? (certificada|oficial)/i)` (EN `/certified translation|official translation/i`).

---

### Task 1: Copy, estrategia y dudas (dos subagentes Sonnet en paralelo)

**Files:**
- 1a: Create `docs/superpowers/copy/2026-12-04-corte.md` y `docs/superpowers/plans/2026-12-04-corte-dudas.md`.
- 1b: Create `docs/superpowers/copy/2026-12-04-otros.md` y `docs/superpowers/plans/2026-12-04-otros-dudas.md`.

**Interfaces:**
- Produces, por página: keyword, title, meta, H1 (= `breadcrumbLabel`), objeto `ServicePageContent` completo ES y EN, títulos de pasos, hrefs de tarjetas, hero (ruta + alt).
- Produces: `NO_CUBRE_CORTE(_EN)` y `NO_CUBRE_OTROS(_EN)` literales (primero el de NRS 240A).
- Produces: dudas K1… (Corte) y O1… (Otros) con "Para el cliente" y mapa ES/EN. Preguntas nuevas: Corte desde la 97, Otros desde la 120 (para no chocar en paralelo; la Task 16 renumera de corrido).

- [ ] **Step 1:** Despachar los dos subagentes con el spec, este plan (Global Constraints, Review Focus, su parte de la tabla), DECISIONES (secciones de arriba), `reference-md/CONTENT-STRATEGY.md`, `reference-data/`, el copy de DMV (`docs/superpowers/copy/2026-12-04-dmv.md`) como formato y `src/data/dmv/*.ts` como modelo. Verificar en fuentes oficiales (Clark County courts / Self-Help Centers, NRS 33 órdenes de protección, Justice Court small claims, DETR, Nevada Office of Vital Records, Las Vegas Justice/Municipal Court para tickets) citando la URL. Anotar como duda todo lo que el cliente debe confirmar, incluida la ley SB 169 para citas y los textos del menú que choquen.
- [ ] **Step 2:** El controlador revisa: grep de prohibidas y "—", hrefs válidos, imágenes sin repetir, bloque fijo idéntico por categoría.

### Task 2: Infraestructura

**Files:** `src/config/routes.ts` + `routes.test.ts`, `src/test/service-page.ts`, `src/data/corte/shared.ts`, `src/data/otros/shared.ts`, `scripts/check-links.mjs` (+ test si cambia).

**Interfaces:**
- Produces: `NO_CUBRE_CORTE`, `NO_CUBRE_CORTE_EN`, `NO_CUBRE_OTROS`, `NO_CUBRE_OTROS_EN` en `src/test/service-page.ts` y en los `shared.ts` (literales del copy).
- Produces: 13 entradas en `ROUTES` (bloques `// ── Formularios Corte` y `// ── Otros Servicios`), `enBuilt: false`; `noindex: true` en ordenes-proteccion, traducciones-corte y ayuda-citas con comentario de la razón. Cada página pasa la suya a `enBuilt: true`.

- [ ] **Step 1:** Test que falla en `routes.test.ts`: `isNoindex` true para las 6 rutas marcadas (ES+EN) y false para las 20 restantes; las marcadas fuera de `inSitemap`.
- [ ] **Step 2:** Implementar rutas, constantes y `shared.ts`.
- [ ] **Step 3:** `'/corte'`, `'/en/court'`, `'/otros'`, `'/en/other'` a `GATE_PREFIXES`; las 26 rutas a `KNOWN_PENDING`. Si `scripts/check-links.test.ts` usa `/otros/...` como ejemplo de "warn", cambiarlo por una ruta fuera de toda categoría (p. ej. `/blog/algo`).
- [ ] **Step 4:** `npm test` → PASS.

### Tasks 3–15: una página por tarea (ES + EN juntas)

**Files (por página):** `src/data/<cat>/<slug-es>.ts` (pilar `index.ts`); `src/pages/<cat>/<slug-es>.astro` y `src/pages/en/<court|other>/<slug-en>.astro`; `src/pages/<cat>/_<slug-es>.test.ts`; caso en `src/pages/en/court/_court-en.test.ts` o `src/pages/en/other/_other-en.test.ts` (los crea el pilar); `routes.ts` (`enBuilt: true`) y `check-links.mjs` (quitar de `KNOWN_PENDING`).

**Interfaces:** Consumes `renderPage`, `mainOf`, `expectProcessSteps`, `expectServicePageBasics`, `describeEnServicePages(cases, pillarHref, { noCubreTexts, pillarNoCubreTitle?, pendingEnHrefs? })` y los `NO_CUBRE_*` de la Task 2.

- [ ] **Step 1:** Prueba ES: `expectServicePageBasics(html, { h1, pillarHref, noCubreTexts })`; `expectProcessSteps`; meta noindex o `not.toMatch(/noindex/)` según la tabla; hrefs de tarjetas en `mainOf(html)`; aserciones de Review Focus de su página.
- [ ] **Step 2:** Caso EN equivalente.
- [ ] **Step 3:** `npx vitest run src/pages/<cat> src/pages/en/<court|other> src/config` → FAIL.
- [ ] **Step 4:** Archivo de datos con el copy tal cual y las dos cáscaras.
- [ ] **Step 5:** PASS; `npm test` → PASS.

**Aserciones propias:** pilares: `"@type":"ItemList"` y hrefs a todas sus hijas (ES y EN). Corte (4–8): regex de representación de Review Focus. Task 6: "gratis"+"911". Task 8: regex de traducción. Task 10: regex de Rompetiket. Task 12: contiene "gratis" (EN "free"). Task 14: contiene "gratis" (EN "free").

### Task 16: Documentación

**Files:** `DECISIONES-NEGOCIO.md`, `CLAUDE.md`, los dos archivos de dudas.

- [ ] **Step 1:** DECISIONES: §1.10, §3.10, §3.11 "Aplicado (2026-12-04)"; §7: preguntas nuevas de corrido desde la 97 (Corte primero, luego Otros), actualizando los números en los archivos de dudas; en la 29 anotar Corte y Otros; §8: fila de historial.
- [ ] **Step 2:** CLAUDE.md: líneas de Pendientes de Corte y Otros ✅ con sus `noindex`; `src/data/` suma `corte/` y `otros/`; quitar `/corte/*` y `/otros/*` de "Rutas por crear".

### Task 17: Verificación final

- [ ] `npm test`, `npx astro check` (0 errores), `npm run build` + `npm run check:links` (sin rotos; sitemap sin las 6 rutas `noindex` y con las otras 20).
- [ ] Playwright 320/768/1280 en las 26 rutas: sin scroll horizontal; miga "Inicio > Formularios Corte" / "Inicio > Otros Servicios".
- [ ] Revisión final con Opus, una ronda de arreglos, re-revisión acotada.
- [ ] Reportar al usuario; commits por tema solo si los pide.

## Fuera de alcance

- Textos del menú, heroes propios y prompts, Blog, resolver dudas.
