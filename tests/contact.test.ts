import assert from "node:assert/strict";
import test from "node:test";
import { enquiryEmail } from "../emails/enquiry";
import { formLimits } from "../lib/contact/fields";
import { turnstileHostnames, verifyTurnstile } from "../lib/contact/turnstile";
import { enquirySchema, type Enquiry } from "../lib/contact/validation";
import { createRateLimit } from "../lib/http/rate-limit";
import { getSameOrigin, readBoundedJson, RequestBodyError } from "../lib/http/request";

const form: Enquiry = {
  firstName: "Hāna",
  lastName: "Taylor",
  email: "hana@example.com",
  phone: "",
  service: "new-builds",
  message: "I would like to discuss a build.",
  website: "",
  consent: true,
  "cf-turnstile-response": "synthetic-token",
};

test("enquiry validation bounds fields and requires explicit consent and verification", () => {
  assert.equal(enquirySchema.safeParse(form).success, true);
  assert.equal(enquirySchema.safeParse({ ...form, email: "wrong" }).success, false);
  assert.equal(enquirySchema.safeParse({ ...form, phone: "021" }).success, false);
  assert.equal(enquirySchema.safeParse({ ...form, firstName: "Hāna\nTaylor" }).success, false);
  assert.equal(enquirySchema.safeParse({ ...form, consent: false }).success, false);
  assert.equal(enquirySchema.safeParse({ ...form, website: "filled" }).success, false);
  assert.equal(enquirySchema.safeParse({ ...form, to: "someone@example.com" }).success, false);
  assert.equal(enquirySchema.safeParse({ ...form, message: "a".repeat(formLimits.message + 1) }).success, false);
  assert.equal(enquirySchema.safeParse({ ...form, "cf-turnstile-response": "" }).success, false);
  assert.equal(enquirySchema.safeParse({ ...form, "cf-turnstile-response": "a".repeat(formLimits.token + 1) }).success, false);
});

test("requires the exact page origin and rejects cross-origin browser context", () => {
  const make = (headers: HeadersInit = {}) => new Request("https://www.example.com/api/contact", { headers });
  assert.equal(Boolean(getSameOrigin(make({ origin: "https://www.example.com", "sec-fetch-site": "same-origin" }))), true);
  assert.equal(Boolean(getSameOrigin(make())), false);
  assert.equal(Boolean(getSameOrigin(make({ origin: "https://example.com" }))), false);
  assert.equal(Boolean(getSameOrigin(make({ origin: "https://www.example.com", "sec-fetch-site": "cross-site" }))), false);
  const proxied = new Request("https://localhost:3068/api/contact", {
    headers: { host: "www.example.com", origin: "https://www.example.com" },
  });
  assert.equal(getSameOrigin(proxied)?.hostname, "www.example.com");
  assert.equal(getSameOrigin(make({ host: "www.example.com@other.example", origin: "https://other.example" })), null);
});

test("rejects an oversized body without relying on a Content-Length header", async () => {
  const request = new Request("https://www.example.com/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: "a".repeat(50) }),
  });
  await assert.rejects(readBoundedJson(request, 32), (error) =>
    error instanceof RequestBodyError && error.status === 413);
});

test("rate limits per client and clears expired entries", () => {
  const limit = createRateLimit({ max: 2, windowMs: 10_000, capacity: 2 });
  assert.equal(limit("visitor-a", 0), 0);
  assert.equal(limit("visitor-a", 100), 0);
  assert.equal(limit("visitor-a", 200), 10);
  assert.equal(limit("visitor-b", 300), 0);
  assert.equal(limit("visitor-c", 400), 10);
  assert.equal(limit("visitor-a", 10_000), 0);
  assert.equal(limit("visitor-c", 11_000), 0);
});

test("production Turnstile hosts are exact and exclude loopback", () => {
  assert.deepEqual([...turnstileHostnames("  WWW.Example.com ", true)], ["www.example.com"]);
  for (const host of ["localhost", "sample.localhost", "127.0.0.1", "0.0.0.0", "[::1]", "https://example.com", "example.com:443", "*.example.com"]) {
    assert.equal(turnstileHostnames(host, true).size, 0, host);
  }
  assert.equal(turnstileHostnames("localhost", false).has("localhost"), true);
});

test("Siteverify requires boolean success, contact action and the intended allowlisted hostname", async () => {
  const input = {
    token: form["cf-turnstile-response"],
    secret: "synthetic-config",
    requestHostname: "www.example.com",
    hostnames: new Set(["www.example.com", "preview.example.com"]),
    ip: "192.0.2.1",
  };
  const verified = { success: true, action: "contact", hostname: "www.example.com" };
  const verifier = (data: unknown): typeof fetch => async (_url, init) => {
    assert.equal(init?.method, "POST");
    assert.equal(new URLSearchParams(String(init?.body)).get("remoteip"), input.ip);
    return Response.json(data);
  };

  assert.equal(await verifyTurnstile(input, verifier(verified)), true);
  for (const result of [
    { ...verified, success: "true" },
    { ...verified, action: "another-action" },
    { ...verified, hostname: "other.example.com" },
    { ...verified, hostname: "preview.example.com" },
    { success: false, "error-codes": ["timeout-or-duplicate"] },
    null,
  ]) assert.equal(await verifyTurnstile(input, verifier(result)), false);
  assert.equal(await verifyTurnstile(input, async () => { throw new Error("offline"); }), false);
});

test("HTML email escapes enquiry text and uses an absolute PNG logo", () => {
  const message = '<em>Keep this literal</em>\nThank you & regards';
  const origin = new URL("https://www.example.com");
  const { html, text } = enquiryEmail({ ...form, message }, "New Builds", origin);
  assert.match(html, /https:\/\/www\.example\.com\/brand\/dundeal-logo\.png/);
  assert.match(html, /&lt;em&gt;Keep this literal&lt;\/em&gt;<br>Thank you &amp; regards/);
  assert.doesNotMatch(html, /<em>/);
  assert.ok(text.includes(message));
});
