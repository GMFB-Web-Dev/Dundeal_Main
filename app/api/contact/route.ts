import { getContactConfig } from "@/lib/contact/config";
import { sendEnquiry } from "@/lib/contact/delivery";
import { verifyTurnstile } from "@/lib/contact/turnstile";
import { enquiryOptions } from "@/lib/content";
import {
  enquirySchema,
  fieldMessages,
  isEnquiryField,
} from "@/lib/contact/validation";
import { formLimits, type ContactResponse, type EnquiryField } from "@/lib/contact/fields";
import { createRateLimit } from "@/lib/http/rate-limit";
import { getSameOrigin, readBoundedJson, RequestBodyError, trustedVisitorIp } from "@/lib/http/request";

export const runtime = "nodejs";

const retryAfter = createRateLimit({ max: 8, windowMs: 10 * 60 * 1000, capacity: 10_000 });

function json(body: ContactResponse, status: number, headers?: HeadersInit) {
  const responseHeaders = new Headers(headers);
  responseHeaders.set("Cache-Control", "no-store");
  return Response.json(body, { status, headers: responseHeaders });
}

export async function POST(request: Request) {
  const requestOrigin = getSameOrigin(request);
  if (!requestOrigin) {
    return json({ ok: false, message: "Submit the form from this website." }, 403);
  }

  const ip = trustedVisitorIp(request.headers);
  const wait = retryAfter(ip ?? "unknown");
  if (wait) {
    return json({ ok: false, message: "Too many attempts. Please wait before trying again." }, 429, {
      "Retry-After": String(wait),
    });
  }

  let body: unknown;
  try {
    body = await readBoundedJson(request, formLimits.bodyBytes);
  } catch (error) {
    const status = error instanceof RequestBodyError ? error.status : 400;
    const message = status === 413 ? "The enquiry is too large." : "We could not read the enquiry.";
    return json({ ok: false, message }, status);
  }

  const result = enquirySchema.safeParse(body);
  if (!result.success) {
    const fieldErrors: Partial<Record<EnquiryField, string>> = {};
    let hasTokenError = false;
    for (const issue of result.error.issues) {
      const field = issue.path[0];
      if (isEnquiryField(field)) fieldErrors[field] = fieldMessages[field];
      if (field === "cf-turnstile-response") hasTokenError = true;
    }
    const message = hasTokenError && !Object.keys(fieldErrors).length
      ? "Complete the security check before submitting."
      : "Check your enquiry and try again.";
    return json({ ok: false, message, fieldErrors }, 422);
  }

  const enquiry = result.data;
  const service = enquiryOptions().find(({ key }) => key === enquiry.service);
  if (!service) {
    return json({ ok: false, message: fieldMessages.service, fieldErrors: { service: fieldMessages.service } }, 422);
  }

  const config = getContactConfig();
  if (!config) {
    return json({ ok: false, message: "Online enquiries are temporarily unavailable. Please phone or email us." }, 503);
  }

  const verified = await verifyTurnstile({
    token: enquiry["cf-turnstile-response"],
    secret: config.secret,
    hostnames: config.hostnames,
    requestHostname: requestOrigin.hostname,
    ip,
  });
  if (!verified) {
    return json({ ok: false, message: "The security check was unsuccessful. Please try again." }, 403);
  }

  const accepted = await sendEnquiry({ enquiry, service: service.title, apiKey: config.apiKey, recipient: config.recipient });
  if (!accepted) {
    return json({ ok: false, message: "We could not send your enquiry. Please try again or phone us." }, 502);
  }

  return json({ ok: true }, 200);
}
