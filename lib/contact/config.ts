import "server-only";

import { emailAddress } from "@/lib/content/schema";
import { turnstileHostnames } from "./turnstile";

export const enquirySender = "Dundeal Building <forms@weblaunch.co.nz>";

export function getContactConfig() {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();
  const secret = process.env.TURNSTILE_SECRET?.trim();
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = emailAddress.safeParse(process.env.CONTACT_EMAIL?.trim());
  const hostnames = turnstileHostnames(process.env.TURNSTILE_HOSTNAMES, process.env.VERCEL_ENV === "production");

  if (!siteKey || !secret || !apiKey || !recipient.success || !hostnames.size) return null;
  return { siteKey, secret, hostnames, recipient: recipient.data, apiKey };
}
