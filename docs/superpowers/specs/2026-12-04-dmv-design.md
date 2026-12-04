# Servicios DMV ES + EN (pilar + 6 hijas): diseño corto

Fecha: 2026-12-04 · Rama: `dev` · Aprobado por el usuario en el chat ("vamos")

## Intención

Completar la categoría "Servicios DMV" del menú "Más Servicios" en español e inglés, con el mismo diseño y método que Taxes, Notary Public, Inmigración y Negocio. El menú, el footer, el breadcrumb y la tarjeta del Home ya enlazan a `/dmv`, pero las páginas no existen y no hay entradas en `routes.ts`. Las dudas legales y comerciales se guardan para el cliente; no se preguntan entre tandas.

## Páginas (las URLs las fija el menú)

| ES | EN | Ítem del menú |
|----|----|----|
| `/dmv/` | `/en/dmv/` | Pilar. Lista las 6 hijas |
| `/dmv/citas-dmv` | `/en/dmv/dmv-appointments` | Servicios para tu cita del DMV (§3.9) |
| `/dmv/formularios-dmv` | `/en/dmv/dmv-forms` | Formularios DMV (sin descripción en el menú) |
| `/dmv/registracion-vehiculo` | `/en/dmv/vehicle-registration` | Registración de vehículo |
| `/dmv/duplicado-titulo` | `/en/dmv/title-duplicate` | Duplicado de título: vehículos y remolques (§3.7) |
| `/dmv/permiso-conducir` | `/en/dmv/drivers-permit` | Permisos de conducir (§3.14) |
| `/dmv/traducciones-dmv` | `/en/dmv/dmv-translations` | Traducciones para DMV |

## Approaches

- **Elegido: el patrón vigente.** Texto ES+EN en `src/data/dmv/<slug-es>.ts` (`ServicePageContent`), páginas cáscara con `<ServicePage layout="pillar|child">`, entradas en `routes.ts` con `enBuilt: true`.
- **Descartado: un layout propio para DMV.** Rompe la consistencia y el helper de tests.
- **Descartado: publicar indexable como Inmigración y Negocio.** Sin el registro NRS 240A (pregunta 29), NRS 482.160 no permite usar "DMV" en publicidad, y aquí la palabra está en todas las URLs, títulos y H1. El riesgo es mayor que en las otras categorías.

## Decisiones

1. **`noindex` en las 7 páginas (ES y EN)** hasta que el cliente confirme el registro como Document Preparation Service (pregunta 29). Se hace con una constante de grupo en `routes.ts` (como `RE_NOINDEX` de Real Estate), para quitarla en un solo lugar. Las páginas quedan fuera del sitemap. Recomendación del controlador, aceptada por el usuario.
2. **Aviso NRS 482.160 en cada página**, en el recuadro `hero.notice`, con la fórmula del footer: "Este servicio de preparación de documentos es un negocio independiente, no afiliado al Departamento de Vehículos Motorizados de Nevada (DMV)." / "This document preparation service is a third-party business not affiliated with the Nevada Department of Motor Vehicles (DMV)."
3. **"DMV" siempre acompañado** de "servicios" o una expresión que deje claro que somos un negocio independiente cuando funciona como nombre del servicio (title, H1, eyebrow). Nunca logo ni marcas del DMV.
4. **Bloque fijo `NO_CUBRE_DMV(_EN)`**, el primero el aviso NRS 240A ("No somos abogados ni damos asesoría legal."), luego: no somos el DMV ni estamos afiliados; no damos citas ni tenemos acceso especial o prioridad (la cita es gratis y la saca cualquiera en dmv.nv.gov); no garantizamos que el DMV apruebe el trámite. El texto exacto sale del copy.
5. **Citas:** "te ayudamos a sacar tu cita y a preparar tus documentos". La cita del DMV es gratis; cobramos por la ayuda. Sin fechas ni citas garantizadas (§3.9).
6. **Duplicado de título:** solo vehículos y remolques (de carga, viaje, botes). H1 y title dicen "vehículo" o "remolque", nunca "título" solo. Las mobile homes no las titula el DMV (Nevada Housing Division) y no se mencionan como servicio aquí (§3.3, §3.7, pregunta 21).
7. **Permisos de conducir:** el DMV habilita la renovación 60 días antes; los "3 meses" son una recomendación de la oficina para sacar la cita (§3.14). Alcance (primera vez, renovación, permiso de aprendiz, Driver Authorization Card) sin confirmar: la página lo presenta como ayuda con formularios, documentos y la cita, y anota la duda (preguntas 23 y 24). No damos clases de manejo ni tomamos exámenes.
8. **Registración de vehículo:** cuidado con "Registramos tu vehículo ante el DMV" (menú): la página dice "te ayudamos a preparar y presentar la registración" sin sugerir acceso especial; si el negocio no es un servicio de registración autorizado, la frase del menú es duda. Sin montos de tarifas salvo con fuente de dmv.nv.gov en el copy; smog/seguro como requisitos del DMV, no como servicio nuestro salvo confirmación.
9. **Traducciones:** sin "certificada", "oficial" ni "aceptada por el DMV" referido a nosotros; "traducción completa con la certificación firmada por quien traduce", igual que Inmigración (duda E1, pregunta 67). El texto del menú "Traducciones certificadas" se anota como duda.
10. **Reglas fijas de todo el sitio:** sin "notario/notaría", sin "certificado" (AFSP), sin "—", `bg-background-light`, atención por orden de llegada (sin "agendar cita" en nuestra oficina), sin precios inventados. En EN, "English and Spanish".
11. **Imágenes:** heroes existentes de `src/assets`, sin repetir dentro de la página. Este trabajo no escribe prompts (los hace otro agente).
12. **Dudas:** en `docs/superpowers/plans/2026-12-04-dmv-dudas.md` (D1…, con mapa ES/EN) y en DECISIONES §7 desde la n.º 87. Textos del menú que choquen con las páginas se anotan; el menú no se toca.

## No-objetivos

- No se toca `Navbar.astro`. No se generan imágenes ni prompts. Sin commits ni push salvo pedido.

## Para el builder

- Método: copy con subagente Sonnet → plan por página → implementer Sonnet por página (uno a la vez) + reviewer en paralelo → revisión final Opus.
- Tests: `expectServicePageBasics` (ES) y `describeEnServicePages()` (`_dmv-en.test.ts` nuevo), más el `noindex` en las 7 páginas y su ausencia en el sitemap.
- Al cerrar: `npm test`, `astro check`, build, `check:links`, y actualizar `CLAUDE.md` y DECISIONES.
