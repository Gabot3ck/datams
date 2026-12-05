# Formularios Corte y Otros Servicios ES + EN: diseño corto

Fecha: 2026-12-04 · Rama: `dev` · Aprobado por el usuario en el chat ("vamos dale, deja no-index lo que crees conveniente")

## Intención

Completar las dos últimas categorías del menú "Más Servicios" en español e inglés, con el mismo diseño y método que DMV. El menú, el footer y el breadcrumb ya enlazan a `/corte` y `/otros`; las páginas no existen. Las dudas legales y comerciales se guardan para el cliente.

## Páginas (URLs y nombres del menú, ES y EN)

| ES | EN | Ítem del menú | noindex |
|----|----|----|----|
| `/corte/` | `/en/court/` | Pilar Formularios Corte | no |
| `/corte/divorcios` | `/en/court/divorce` | Divorcios | no |
| `/corte/custodia-ninos` | `/en/court/child-custody` | Custodia de niños | no |
| `/corte/ordenes-proteccion` | `/en/court/restraining-orders` | Órdenes de protección | **sí** |
| `/corte/small-claims` | `/en/court/small-claims` | Small Claims | no |
| `/corte/traducciones-corte` | `/en/court/court-translations` | Traducciones para la corte | **sí** |
| `/otros/` | `/en/other/` | Pilar Otros Servicios | no |
| `/otros/tickets-transito` | `/en/other/traffic-tickets` | Rompetiket (§3.10) | no |
| `/otros/aplicacion-empleo` | `/en/other/job-applications` | Aplicaciones de empleo | no |
| `/otros/desempleo` | `/en/other/unemployment` | Aplicación de desempleo | no |
| `/otros/duplicado-actas` | `/en/other/birth-certificate-copy` | Duplicado de actas americanas | no |
| `/otros/ayuda-citas` | `/en/other/appointment-help` | Ayuda para sacar citas (§3.11) | **sí** |
| `/otros/copias-impresiones-fax` | `/en/other/copies-printing-fax` | Copias, impresiones y fax | no |

## Approaches

- **Elegido: el patrón vigente** (`src/data/<corte|otros>/<slug-es>.ts` + `ServicePage` + `routes.ts`), con `noindex: true` individual en las 3 páginas de más riesgo (decisión del controlador, delegada por el usuario).
- **Descartado: `noindex` de categoría completa** (como DMV). Corte y Otros no tienen una regla de marca como NRS 482.160; su riesgo NRS 240A es el mismo que el de Inmigración y Negocio, que están indexables.
- **Descartado: todo indexable.** Órdenes de protección (víctimas, ayuda gratuita existente), traducciones para la corte ("certificadas", intérpretes de la corte) y ayuda para sacar citas (ley SB 169 de 2025) tienen riesgos que conviene no promocionar hasta las respuestas.

## Decisiones

1. **Reglas fijas de todo el sitio:** aviso NRS 240A ("No somos abogados ni damos asesoría legal." primero en "Lo que no cubre"), sin "notario", sin "certificado" (AFSP ni traducciones), sin "—", atención por orden de llegada, sin precios inventados, EN "English and Spanish". Sin "garantizamos/guarantee".
2. **Bloques fijos:** `NO_CUBRE_CORTE(_EN)` (no somos abogados; no te representamos ante la corte ni hablamos por ti; no elegimos qué pedir ni tu estrategia, eso lo decides tú o con un abogado; no prometemos lo que decida el juez) y `NO_CUBRE_OTROS(_EN)` (no somos abogados; no somos ninguna agencia del gobierno ni estamos afiliados; no prometemos el resultado del trámite). El texto exacto sale del copy.
3. **Corte:** "te ayudamos a llenar los formularios de la corte con tus datos y tus decisiones". Mencionar los recursos gratuitos de la corte (Family Law Self-Help Center / Civil Law Self-Help Center de Clark County) sin desacreditarlos. Divorcios: nunca "sin necesidad de abogado" (§1.10); casos con desacuerdo o bienes complejos → abogado.
4. **Órdenes de protección (`noindex`):** la página dice primero que la solicitud es gratis y que hay ayuda gratuita en la corte y en organizaciones de víctimas, con el teléfono de emergencia 911. Nuestra ayuda es con el llenado si la persona la quiere. Sin prometer que se otorgue la orden.
5. **Traducciones para la corte (`noindex`):** sin "certificada/oficial"; "traducción completa con la certificación firmada por quien traduce" (como Inmigración). No ofrecemos intérpretes para audiencias.
6. **Rompetiket:** revisamos si tienes tickets y te ayudamos a pagarlos. Sin "pelear", "anular", "dismissal" ni "bajar la multa" (§3.10).
7. **Desempleo:** la solicitud en DETR es gratis; ayudamos a llenarla con tus datos. No decidimos si calificas ni prometemos el beneficio.
8. **Duplicado de actas americanas:** ayudamos a pedir la copia certificada al registro civil del estado (Nevada: Office of Vital Records); la copia la emite el gobierno, no nosotros. Duda: el menú ES dice "actas" (nacimiento, matrimonio, defunción) y el EN "Birth certificate".
9. **Ayuda para sacar citas (`noindex`):** la cita la saca la persona a su nombre; te acompañamos. Muchas citas son gratis. Riesgo SB 169 (duda, como D1 de DMV).
10. **Copias, impresiones y fax:** página comercial simple, sin promesas legales; precios solo con `[PLACEHOLDER:` en comentarios.
11. **Imágenes:** heroes existentes de `src/assets`, sin repetir dentro de la página. Sin prompts nuevos (otro agente).
12. **Dudas:** `docs/superpowers/plans/2026-12-04-corte-dudas.md` (K1…) y `…-otros-dudas.md` (O1…), con mapa ES/EN; preguntas al cliente en DECISIONES §7 desde la n.º 97. Textos del menú que choquen se anotan; el menú no se toca.

## No-objetivos

- No se toca `Navbar.astro`. Sin imágenes ni prompts. Sin push. Commit solo a pedido.

## Para el builder

- Método igual que DMV: 2 copys con Sonnet en paralelo → infraestructura → una página por tarea (implementer Sonnet + reviewer en paralelo con la siguiente) → revisión final Opus → una ronda de arreglos.
- Tests: `expectServicePageBasics`, `describeEnServicePages()` (`_court-en.test.ts`, `_other-en.test.ts`), `noindex` en las 3 páginas marcadas y su ausencia en las demás.
