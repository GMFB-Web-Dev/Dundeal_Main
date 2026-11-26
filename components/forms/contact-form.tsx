"use client";

import { type FormEvent, type ReactNode, useId, useRef, useState } from "react";
import { type ContactResponse, type EnquiryField, formLimits } from "@/lib/contact/fields";
import { ButtonArrow } from "@/components/ui/button-link";
import { TurnstileWidget, type TurnstileHandle } from "./turnstile-widget";

type Fields = Partial<Record<EnquiryField, string>>;

export function ContactForm({ siteKey, options }: {
  siteKey: string | null;
  options: { key: string; title: string }[];
}) {
  const id = useId();
  const widget = useRef<TurnstileHandle>(null);
  const sending = useRef(false);
  const [token, setToken] = useState("");
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<ContactResponse | null>(null);
  const fieldErrors: Fields = result && !result.ok ? result.fieldErrors ?? {} : {};

  function field(name: EnquiryField, label: string, render: (props: { id: string; name: string; "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode) {
    const fieldId = id + "-" + name;
    const error = fieldErrors[name];

    return (
      <div className="contact-field">
        <label htmlFor={fieldId}>{label}</label>
        {render({
          id: fieldId,
          name,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? fieldId + "-error" : undefined,
        })}
        {error && <p id={fieldId + "-error"} className="field-error">{error}</p>}
      </div>
    );
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!siteKey || !token || sending.current) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    sending.current = true;
    setPending(true);
    setResult(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, consent: data.consent === "on" }),
        credentials: "same-origin",
        signal: AbortSignal.timeout(20_000),
      });
      const payload = await response.json() as ContactResponse;
      if (response.ok && payload.ok === true) {
        form.reset();
        setResult({ ok: true });
      } else if (payload.ok === false && typeof payload.message === "string") {
        setResult(payload);
      } else {
        throw new Error("Unexpected enquiry response");
      }
    } catch {
      setResult({ ok: false, message: "We could not confirm your enquiry. Please try again or contact us directly." });
    } finally {
      setToken("");
      widget.current?.reset();
      sending.current = false;
      setPending(false);
    }
  }

  const consentErrorId = fieldErrors.consent ? id + "-consent-error" : undefined;

  return (
    <form className="contact-form" method="post" action="/api/contact" onSubmit={submit} aria-label="Building enquiry">
      <fieldset disabled={pending} className="contact-fields" aria-busy={pending}>
        <legend className="sr-only">Your enquiry</legend>
        <div className="contact-fields-pair">
          {field("firstName", "First Name", (props) => (
            <input {...props} required maxLength={formLimits.name} autoComplete="given-name" placeholder="First Name" />
          ))}
          {field("lastName", "Last Name", (props) => (
            <input {...props} required maxLength={formLimits.name} autoComplete="family-name" placeholder="Last Name" />
          ))}
        </div>
        <div className="contact-fields-pair">
          {field("email", "Email", (props) => (
            <input {...props} required type="email" maxLength={254} autoComplete="email" placeholder="Email" />
          ))}
          {field("phone", "Phone", (props) => (
            <input {...props} type="tel" maxLength={formLimits.phone} autoComplete="tel" placeholder="+64 213 345 6789" />
          ))}
        </div>
        {field("service", "Select a Service", (props) => (
          <select {...props} required defaultValue="">
            <option value="" disabled>Select One…</option>
            {options.map(({ key, title }) => <option value={key} key={key}>{title}</option>)}
          </select>
        ))}
        {field("message", "Message", (props) => (
          <textarea {...props} rows={6} required maxLength={formLimits.message} placeholder="Type your message here..." />
        ))}
        <div className="consent-field">
          <input required id={id + "-consent"} type="checkbox" name="consent"
            aria-invalid={fieldErrors.consent ? true : undefined} aria-describedby={consentErrorId} />
          <label htmlFor={id + "-consent"}>I agree to be contacted about my enquiry</label>
          {consentErrorId && <p className="field-error" id={consentErrorId}>{fieldErrors.consent}</p>}
        </div>
        <div className="form-honeypot" aria-hidden="true">
          <label htmlFor={id + "-website"}>Leave this field blank</label>
          <input id={id + "-website"} name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <input type="hidden" name="cf-turnstile-response" value={token} />
      </fieldset>

      <div className="form-submit-area">
        {siteKey ? (
          <TurnstileWidget siteKey={siteKey} onToken={setToken} ref={widget} />
        ) : (
          <p id={id + "-unavailable"}>Online enquiries are currently unavailable. Please phone or email us.</p>
        )}
        <button type="submit" className="brand-button" disabled={pending || !siteKey || !token}
          aria-describedby={!siteKey ? id + "-unavailable" : undefined}>
          {pending ? "Sending…" : "Submit"} <ButtonArrow />
        </button>
      </div>
      <div className="form-status" aria-live="polite" aria-atomic="true">
        {pending && <p>Sending your enquiry…</p>}
        {result?.ok && <p>Thanks for getting in touch. Your enquiry has been sent.</p>}
        {result && !result.ok && <p className="field-error">{result.message}</p>}
      </div>
    </form>
  );
}
