import assert from "node:assert/strict";
import test from "node:test";
import { POST } from "../app/api/contact/route";

test("contact handler validates requests, sends one branded enquiry and rejects token reuse", async (context) => {
  const config = {
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: "local-fixture",
    TURNSTILE_SECRET: "local-fixture",
    TURNSTILE_HOSTNAMES: "www.example.com",
    CONTACT_EMAIL: "team@example.com",
    RESEND_API_KEY: "local-fixture",
  };
  const previous = new Map(Object.keys(config).map((key) => [key, process.env[key]]));
  Object.assign(process.env, config);
  context.after(() => {
    for (const [key, value] of previous) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });

  const sent: unknown[] = [];
  const redeemed = new Set<string>();
  context.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    if (url === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
      const token = new URLSearchParams(String(init.body)).get("response");
      if (token !== "single-use-fixture" || redeemed.has(token)) {
        return Response.json({ success: false, "error-codes": ["timeout-or-duplicate"] });
      }
      redeemed.add(token);
      return Response.json({ success: true, action: "contact", hostname: "www.example.com" });
    }
    assert.equal(url, "https://api.resend.com/emails");
    assert.match(new Headers(init.headers).get("Idempotency-Key") ?? "", /^dundeal\/[a-f0-9]{64}$/);
    sent.push(JSON.parse(String(init.body)));
    return Response.json({ id: "test-accepted" });
  });

  const fields = {
    firstName: "Hāna",
    lastName: "Taylor",
    email: "hana@example.com",
    phone: "",
    service: "renovations",
    message: "I would like to discuss a build.",
    consent: true,
    website: "",
    "cf-turnstile-response": "single-use-fixture",
  };
  const request = (overrides = {}, origin = "https://www.example.com") => POST(new Request("https://www.example.com/api/contact", {
    method: "POST",
    headers: { origin, "Content-Type": "application/json" },
    body: JSON.stringify({ ...fields, ...overrides }),
  }));

  assert.equal((await request({}, "https://other.example.com")).status, 403);
  assert.equal((await request({ "cf-turnstile-response": "" })).status, 422);
  assert.equal((await request({ service: "invalid-service" })).status, 422);
  assert.equal((await request({ email: "invalid-email" })).status, 422);
  assert.equal((await request({ website: "filled" })).status, 422);
  assert.equal((await request({ "cf-turnstile-response": "invalid-token" })).status, 403);
  assert.equal(sent.length, 0);
  assert.equal((await request()).status, 200);
  assert.equal((await request()).status, 403);
  assert.equal(sent.length, 1);

  assert.ok(typeof sent[0] === "object" && sent[0] !== null);
  assert.deepEqual(sent[0], {
    from: "Dundeal Building <forms@weblaunch.co.nz>",
    to: ["team@example.com"],
    reply_to: fields.email,
    subject: "Dundeal Building website enquiry",
    html: Reflect.get(sent[0], "html"),
    text: Reflect.get(sent[0], "text"),
  });
  assert.match(String(Reflect.get(sent[0], "html")), /dundeal-logo\.png/);
  assert.match(String(Reflect.get(sent[0], "text")), /Renovations/);
});
