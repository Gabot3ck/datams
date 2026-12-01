// Cloudflare Pages Function: POST /api/contact
// La lógica vive en src/lib/contact-handler.ts (testeada con Vitest).
// Variables (Cloudflare Pages → Settings → Environment variables):
//   TURNSTILE_SECRET_KEY, RESEND_API_KEY, CONTACT_TO, CONTACT_FROM
// En local: `npx wrangler pages dev` con un archivo .dev.vars (ver .env.example).
import { handleContact, type ContactEnv } from '../../src/lib/contact-handler';

export const onRequestPost = ({ request, env }: { request: Request; env: ContactEnv }) =>
  handleContact(request, env);
