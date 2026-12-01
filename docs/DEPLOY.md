# Despliegue e integraciones

Guía del despliegue en producción de **datasmultiservices.com**: hosting, dominio, correo y formulario de contacto. Configurado el 2026-12-01.

> **Sin secretos en este archivo.** Las claves viven solo en Cloudflare (Pages → Variables y secretos) y en Resend. Para rotarlas, ver [Rotar claves](#rotar-claves).

## Resumen

| Pieza | Servicio | Para qué |
|---|---|---|
| Hosting | Cloudflare Pages (conectado a GitHub `Gabot3ck/datams`) | Build y publicación automática en cada push |
| Dominio y DNS | Cloudflare (zona `datasmultiservices.com`) | DNS, SSL, redirección www → raíz |
| Recepción de correo | Cloudflare Email Routing | `help@datasmultiservices.com` reenvía al correo del cliente |
| Envío de correo | Resend (región `us-east-1`) | La función `/api/contact` manda los mensajes del formulario |
| Antispam | Cloudflare Turnstile (widget `datams-contacto`) | Verifica que quien envía el formulario sea una persona |

Flujo del formulario:

```
/contacto (widget Turnstile)
  → POST /api/contact  (functions/api/contact.ts → src/lib/contact-handler.ts)
      1. honeypot  2. validación  3. verificación Turnstile
      4. envío con Resend: from CONTACT_FROM, to CONTACT_TO, reply_to = email del visitante
  → help@datasmultiservices.com → (Email Routing) → correo del cliente
```

---

## 1. Cloudflare Pages

**Ruta:** Cómputo → Workers y Pages → Crear aplicación → pestaña **Pages** → Importar un repositorio de Git.

> Tiene que ser **Pages**, no Workers: la función del formulario vive en `functions/`, carpeta que solo Pages detecta automáticamente. No usar "Carga directa": un proyecto creado así no se puede conectar a Git después.

| Ajuste | Valor |
|---|---|
| Repositorio | `Gabot3ck/datams` |
| Rama de producción | `main` |
| Framework preset | Astro |
| Comando de compilación | `npm run build` |
| Directorio de salida | `dist` |
| `NODE_VERSION` | `26.13.1` (igual que en local; el proyecto pide >= 22.12) |

- Cada push a `main` publica en producción.
- Cada push a otra rama (p. ej. `dev`) genera una vista previa en `<rama>.<proyecto>.pages.dev`.

### Dominio personalizado

**Ruta:** proyecto de Pages → Dominios personalizados → Configurar un dominio personalizado.

1. `datasmultiservices.com` (principal; coincide con `SITE_URL` en `src/config/site.ts`).
2. `www.datasmultiservices.com`.

Cloudflare crea los registros DNS solo. Esperar a que ambos digan **Activo**.

### Redirección www → raíz

**Ruta:** dominio → Reglas → Información general → Crear regla → Regla de redirección (o plantilla "Redirigir de WWW a raíz").

| Campo | Valor |
|---|---|
| Tipo | Patrón con comodín |
| URL de solicitud | `https://www.datasmultiservices.com/*` |
| URL de destino | `https://datasmultiservices.com/${1}` (con llaves; `$1` sin llaves no funciona) |
| Código | 301 |
| Preservar cadena de consulta | Sí |

Prueba: `curl -I https://www.datasmultiservices.com/contacto` debe responder `301` con `location: https://datasmultiservices.com/contacto`.

---

## 2. Email Routing (recibir en `help@`)

**Ruta:** Cloudflare → Email Routing → Incorporar dominio (o dominio → Correo electrónico → Enrutamiento de correo electrónico).

1. **Direcciones de destino** → agregar el correo del cliente. El cliente debe hacer clic en el enlace de verificación que le llega.
2. Dominio → **Reglas de enrutamiento** → Crear dirección:
   - Dirección personalizada: `help`
   - Acción: Enviar a un correo electrónico
   - Destino: el correo verificado
3. Aceptar **Agregar registros y habilitar**. Cloudflare crea 3 MX (`route1/2/3.mx.cloudflare.net`) y el TXT SPF `v=spf1 include:_spf.mx.cloudflare.net ~all` en la raíz, y los deja **bloqueados** (es normal).
4. **Catch-all desactivado** (si no, cualquier dirección inventada recibe spam).

Notas:
- Probar desde una cuenta **distinta** a la de destino: Gmail oculta los correos enviados a sí mismo.
- Email Routing solo recibe y reenvía. Para responder *como* `help@`, configurar en el cliente de correo "Enviar como" con el SMTP de Resend (`smtp.resend.com`, puerto 587, usuario `resend`, contraseña = una API key aparte).
- Outlook puede mandar los reenviados a **No deseado**: marcar "No es correo no deseado" y agregar `datasmultiservices.com` a Remitentes seguros.

---

## 3. Resend (enviar desde el formulario)

**Ruta:** resend.com → Domains → Add Domain → `datasmultiservices.com`, región **North Virginia (us-east-1)**.

Registros DNS (se crearon solos con la conexión Resend ↔ Cloudflare):

| Tipo | Nombre | Proxy | Para qué |
|---|---|---|---|
| TXT | `resend._domainkey` | — | DKIM |
| CNAME | `rsend` | **Solo DNS (nube gris)** | SPF / return path |
| CNAME | `send` | **Solo DNS (nube gris)** | SPF / return path |
| TXT | `_dmarc` | — | DMARC (creado a mano) |

DMARC: `v=DMARC1; p=none; rua=mailto:help@datasmultiservices.com`. Tras unas semanas sin problemas en los reportes, se puede subir a `p=quarantine`.

> Cloudflare crea los CNAME con proxy (nube naranja) por defecto: si quedan naranjas, Resend no verifica.
> **No activar "Enable receiving"** en Resend: pediría cambiar los MX de la raíz y rompería `help@`.

Después de verificar:
- Dominio → Configuration: **Open tracking** y **Click tracking** en Off (mejor entregabilidad; la política de privacidad no declara seguimiento).
- API Keys → Create API Key: nombre `datams-web-produccion`, permiso **Sending access**, dominio `datasmultiservices.com`. Se muestra una sola vez.

Los registros de Resend van en `send`, `rsend` y `_domainkey`: no chocan con los MX de Email Routing en la raíz.

---

## 4. Turnstile

**Ruta:** Cloudflare (nivel cuenta) → Turnstile → Agregar widget.

| Campo | Valor |
|---|---|
| Nombre | `datams-contacto` |
| Nombres de host | `datasmultiservices.com`, `www.datasmultiservices.com`, `<proyecto>.pages.dev` |
| Modo | Gestionado |
| Autorización previa | No |

Entrega dos claves: **Clave del sitio** (pública) y **Clave secreta**.

---

## 5. Variables de entorno en Pages

**Ruta:** proyecto de Pages → Configuración → Variables y secretos. Las de **Producción** están cargadas; las de **Vista previa** están pendientes (sin ellas el formulario no envía en las previews).

| Variable | Tipo | Valor | Se usa en |
|---|---|---|---|
| `NODE_VERSION` | Texto | `26.13.1` | build |
| `PUBLIC_TURNSTILE_SITE_KEY` | Texto | Clave del sitio de Turnstile | **build** (`ContactForm.astro`, queda en el HTML) |
| `TURNSTILE_SECRET_KEY` | Secreto | Clave secreta de Turnstile | función `/api/contact` |
| `RESEND_API_KEY` | Secreto | `re_...` | función `/api/contact` |
| `CONTACT_TO` | Texto | `help@datasmultiservices.com` | función `/api/contact` |
| `CONTACT_FROM` | Texto | `Data's & Multiservices <web@datasmultiservices.com>` | función `/api/contact` |

- Nombres exactos, valores sin comillas y sin espacios sobrantes.
- `CONTACT_FROM` debe ser del dominio verificado en Resend; `web@` no necesita existir. No usar `help@` como remitente (envío a sí mismo → spam).
- **Después de cambiar cualquier variable hay que volver a desplegar** (Implementaciones → último deploy → ⋯ → Reintentar implementación). La clave del sitio se incrusta en el build.
- Para las vistas previas se pueden usar las claves de prueba de Turnstile: sitio `1x00000000000000000000AA`, secreta `1x0000000000000000000000000000000AA`.

---

## 6. Verificar

1. `https://datasmultiservices.com/contacto` muestra el widget de Turnstile.
2. Enviar un mensaje de prueba.
3. Resend → Emails: *Delivered*.
4. Llega a `help@` → correo del cliente (revisar No deseado). Responder debe ir al email del visitante.

Errores comunes:

| Síntoma | Causa probable |
|---|---|
| Widget en blanco / error 110200 | Hostname no agregado en Turnstile |
| El formulario dice que no está configurado | Falta alguna de las 4 variables de la función, o no se volvió a desplegar |
| Resend 403 / 422 | Dominio no verificado o `CONTACT_FROM` de otro dominio |
| Llega a No deseado | Ver encabezados: SPF, DKIM y DMARC deben dar `pass` |

Logs de la función: Implementaciones → (deploy) → Funciones → Registros en tiempo real.

---

## Probar en local

`npm run dev` no tiene `/api/contact`. Para probar el envío:

```bash
# .dev.vars (en .gitignore) con TURNSTILE_SECRET_KEY, RESEND_API_KEY, CONTACT_TO, CONTACT_FROM
npm run build
npx wrangler pages dev dist
```

## Rotar claves

- **Resend:** crear una API key nueva → actualizar `RESEND_API_KEY` en Pages → volver a desplegar → borrar la vieja en Resend.
- **Turnstile:** widget → Rotar clave secreta → actualizar `TURNSTILE_SECRET_KEY` → volver a desplegar.

## Mantenimiento

- **Cambio de temporada:** el horario del JSON-LD se calcula en el build, así que hay que volver a desplegar al cambiar de temporada de taxes (o automatizarlo con un *deploy hook* de Pages + cron).
- **Cambio de dominio:** actualizar `SITE_URL` en `src/config/site.ts` (de ahí salen canonical, sitemap, hreflang y `robots.txt`), los hostnames de Turnstile, el dominio de Resend, Email Routing y `CONTACT_*`.
