import { formLimits, turnstileAction } from "./fields";

const hostnamePattern = /^(?=.{1,253}$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/;

export function turnstileHostnames(list: string | undefined, production: boolean) {
  const hosts = (list ?? "").toLowerCase().split(",").map((host) => host.trim()).filter(Boolean);
  if (!hosts.every((host) =>
    hostnamePattern.test(host) &&
    (!production || !/^(?:127\.|0\.0\.0\.0$|(?:.+\.)?localhost$)/.test(host)))) {
    return new Set<string>();
  }
  return new Set(hosts);
}

function verifiedResponse(value: unknown, hostnames: ReadonlySet<string>, requestHostname: string) {
  if (typeof value !== "object" || value === null) return false;
  const result = value as { success?: unknown; action?: unknown; hostname?: unknown };
  return result.success === true &&
    result.action === turnstileAction &&
    typeof result.hostname === "string" &&
    result.hostname === requestHostname &&
    hostnames.has(result.hostname);
}

export async function verifyTurnstile({
  token,
  secret,
  hostnames,
  requestHostname,
  ip,
}: {
  token: string;
  secret: string;
  hostnames: ReadonlySet<string>;
  requestHostname: string;
  ip?: string;
}, fetcher: typeof fetch = fetch) {
  if (!token || token.length > formLimits.token || !secret || !hostnames.has(requestHostname)) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);

  try {
    const response = await fetcher("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    return response.ok && verifiedResponse(await response.json(), hostnames, requestHostname);
  } catch {
    return false;
  }
}
