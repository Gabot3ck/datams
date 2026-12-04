# Negocio ES + EN (pilar + 3 hijas) — diseño corto

Fecha: 2026-12-03 · Rama: `dev`

## Intención

Completar la categoría Negocio del menú "Más Servicios" en español e inglés, con el mismo diseño y método que Taxes, Notary Public e Inmigración. El menú ya enlaza a estas URLs, pero las páginas todavía no existen. Las dudas legales y comerciales se guardan para el cliente, no se preguntan entre tandas.

## Páginas (las URLs las fija el menú, no la estrategia antigua)

| ES | EN | Notas |
|----|----|-------|
| `/negocio/` | `/en/business/` | Pilar. Lista las 3 hijas + la asesoría que ya existe (`asesoria-impuestos-negocio`) |
| `/negocio/creacion-licencia` | `/en/business/llc-formation` | **`noindex`** hasta que el cliente responda la pregunta 34 |
| `/negocio/renovacion-licencia` | `/en/business/business-license-renewal` | Reglas de DECISIONES §3.13 |
| `/negocio/permisos-ciudad-condado` | `/en/business/business-permits` | Absorbe "licencias ciudad y condado" (§3.11) |

## Approaches

- **Elegido: el patrón vigente.** El texto ES+EN va en `src/data/negocio/<slug-es>.ts` (`ServicePageContent`), con las páginas cáscara y `<ServicePage layout="pillar|child">`, y una entrada en `routes.ts` con `enBuilt: true`.
- **Descartado: un layout propio para Negocio.** Rompería la consistencia del sitio y el helper de tests.
- **Descartado: un texto mínimo para la creación de licencia** (como `asilo`). El usuario prefirió un texto completo con `noindex` (opción A).

## Decisiones

1. **Creación de licencia (opción A, aprobada):** el servicio es "te ayudamos a preparar y presentar tu registro (SilverFlume / Secretaría de Estado) con tus datos y tus decisiones". No elegimos la estructura por ti (LLC o Sole Proprietor): eso se decide con un abogado o un CPA. No actuamos como agente registrado salvo que el cliente lo confirme. La página lleva `noindex: true` en `routes.ts` hasta la respuesta a la pregunta 34.
2. **Frases "No creamos ni registramos tu LLC"** en `src/data/taxes/declaracion-negocio.ts` y `src/data/itin-ein/solicitar-ein.ts` (ES y EN): se reescriben para remitir a la página de creación de licencia, y se actualiza `_solicitar-ein.test.ts`.
3. **Miga de pan:** se quitan `pillarPending` y `parent: 'taxes'` de `negocio` y `business` en `Breadcrumb.astro`. Queda "Inicio > Negocio > …" para las 4 hijas, incluida la asesoría.
4. **Renovación:** se trata de la licencia **estatal**. Recomendación de la oficina: "ven 1 mes antes" (no es plazo legal). Vence el último día del mes de aniversario y no hay período de gracia. Los montos de multa solo se publican si se confirman en nvsos.gov; si no, se dice "multa" sin cifra. No se promete evitar multas que ya corren. Las licencias de la ciudad y el condado se dejan para la página de permisos.
5. **Permisos:** City of Las Vegas, Clark County, North Las Vegas y Henderson según dónde opera el negocio. Ayudamos a preparar la solicitud. No garantizamos la aprobación, no hacemos inspecciones ni zonificación, y no damos asesoría legal.
6. **Reglas fijas de todo el sitio:** el aviso NRS 240A (no somos abogados), sin "certificado" (AFSP), sin "—" en el copy visible, `bg-background-light`, atención por orden de llegada (sin "agendar cita"), sin precios inventados (se usa `[PLACEHOLDER:` donde haga falta). En EN se dice "English and Spanish".
7. **Imágenes:** cada página reutiliza un hero existente de `src/assets`. Los heroes propios los hace otro agente, así que este trabajo no escribe prompts.
8. **Dudas:** se guardan en `docs/superpowers/plans/2026-12-03-negocio-dudas.md`, con su mapa ES/EN, y en DECISIONES §7 a partir de la siguiente pregunta libre. Se suma una entrada en el historial de DECISIONES. El menú es una sección aprobada y no se toca: si su texto choca con las páginas ("Constituimos tu negocio legalmente"), se anota como duda.

## No-objetivos

- No se toca `Navbar.astro`. No se generan imágenes ni prompts. No se hacen commits ni push salvo pedido.

## Para el builder

- Método: mapa de estrategia y copy con un subagente Sonnet → plan por página → implementer Sonnet por página (uno a la vez) + reviewer en paralelo → revisión final Opus.
- Tests: `expectServicePageBasics` (ES) y `describeEnServicePages()` (`_business-en.test.ts` ya existe), además de un test del `noindex` de creación de licencia y de la miga de pan sin Taxes.
- Al cerrar: `npm test`, `astro check`, build, `check-links` y actualizar `CLAUDE.md` (Pendientes + estructura de `src/data/negocio/`).
