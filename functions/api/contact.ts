// Cloudflare Pages Function: serves POST /api/contact on the live site.
// Set RESEND_API_KEY, CONTACT_FROM_EMAIL and CONTACT_TO_EMAIL in the Pages project settings.
import { handleContactRequest } from "../../server/contact-handler";

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
  TURNSTILE_SECRET_KEY?: string;
}

export const onRequest = async (context: { request: Request; env: Env }): Promise<Response> => {
  const clientIp = context.request.headers.get("CF-Connecting-IP") ?? undefined;
  return handleContactRequest(context.request, { env: context.env, clientIp });
};
