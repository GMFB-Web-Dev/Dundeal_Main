"use client";

import Script from "next/script";
import { type Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";

import { turnstileAction } from "@/lib/contact/fields";

const SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type WidgetOptions = {
  sitekey: string;
  action: typeof turnstileAction;
  theme: "dark";
  size: "compact";
  retry: "never";
  "response-field": false;
  "refresh-expired": "auto";
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => boolean;
  "timeout-callback": () => void;
};

type WidgetApi = {
  render(container: HTMLElement, options: WidgetOptions): string;
  reset(id: string): void;
  remove(id: string): void;
};

declare global {
  interface Window {
    turnstile?: WidgetApi;
  }
}

export type TurnstileHandle = { reset: () => void };

export function TurnstileWidget({ siteKey, onToken, ref }: {
  siteKey: string;
  onToken: (token: string) => void;
  ref: Ref<TurnstileHandle>;
}) {
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | undefined>(undefined);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<"loading" | "complete" | "retry" | "unavailable">("loading");

  const reset = useCallback(() => {
    onToken("");
    if (!widget.current || !window.turnstile) return;
    setStatus("loading");
    try {
      window.turnstile.reset(widget.current);
    } catch {
      setStatus("retry");
    }
  }, [onToken]);

  useImperativeHandle(ref, () => ({ reset }), [reset]);

  useEffect(() => {
    const api = window.turnstile;
    const element = container.current;
    if (!ready || !api || !element) return;

    let active = true;
    const retry = () => {
      if (!active) return;
      onToken("");
      setStatus("retry");
    };

    let id: string;
    try {
      id = api.render(element, {
        sitekey: siteKey,
        action: turnstileAction,
        theme: "dark",
        size: "compact",
        retry: "never",
        "response-field": false,
        "refresh-expired": "auto",
        callback(token) {
          if (!active) return;
          onToken(token);
          setStatus("complete");
        },
        "expired-callback"() {
          if (!active) return;
          onToken("");
          setStatus("loading");
        },
        "error-callback"() {
          retry();
          return true;
        },
        "timeout-callback": retry,
      });
      widget.current = id;
    } catch {
      queueMicrotask(() => { if (active) setStatus("unavailable"); });
      return () => { active = false; };
    }

    return () => {
      active = false;
      api.remove(id);
      widget.current = undefined;
    };
  }, [onToken, ready, siteKey]);

  return (
    <div className="verification-widget">
      <Script id="contact-turnstile" src={SCRIPT_URL} strategy="afterInteractive"
        onReady={() => setReady(true)}
        onError={() => { onToken(""); setStatus("unavailable"); }} />
      <div ref={container} />
      {status === "unavailable" && <p role="status">The security check could not load. Reload the page to try again.</p>}
      {status === "loading" && <p role="status">Waiting for the security check…</p>}
      {status === "retry" && (
        <p role="status">
          The security check needs to restart.{" "}
          <button type="button" className="text-link" onClick={reset}>Try again</button>
        </p>
      )}
    </div>
  );
}
