import "server-only";

import { createHash } from "node:crypto";
import { enquiryEmail } from "@/emails/enquiry";
import { siteOrigin } from "@/lib/seo/origin";
import { enquirySender } from "./config";
import type { Enquiry } from "./validation";

export async function sendEnquiry({
  enquiry,
  service,
  apiKey,
  recipient,
}: {
  enquiry: Enquiry;
  service: string;
  apiKey: string;
  recipient: string;
}) {
  const idempotencyKey = "dundeal/" + createHash("sha256").update(enquiry["cf-turnstile-response"]).digest("hex");
  const { html, text } = enquiryEmail(enquiry, service, siteOrigin);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey,
      },
      body: JSON.stringify({
        from: enquirySender,
        to: [recipient],
        reply_to: enquiry.email,
        subject: "Dundeal Building website enquiry",
        html,
        text,
      }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(9000),
    });
    if (!response.ok) return false;
    const accepted: unknown = await response.json();
    return typeof accepted === "object" && accepted !== null && "id" in accepted &&
      typeof accepted.id === "string" && accepted.id.length > 0;
  } catch {
    return false;
  }
}
