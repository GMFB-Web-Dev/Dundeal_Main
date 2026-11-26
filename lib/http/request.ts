import { isIP } from "node:net";

export class RequestBodyError extends Error {
  constructor(readonly status: 400 | 413 | 415) {
    super("The request body could not be read.");
  }
}

const hostPattern = /^(?:[a-z0-9.-]+|\[[0-9a-f:.]+\])(?::[0-9]{1,5})?$/i;

export function getSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  if (!origin || (fetchSite && fetchSite !== "same-origin")) return null;

  // Next can construct request.url from the internal listener hostname. The HTTP
  // Host header preserves the browser-facing authority through the trusted edge.
  const requestUrl = new URL(request.url);
  const host = request.headers.get("host") ?? requestUrl.host;
  if (!hostPattern.test(host)) return null;

  try {
    const publicUrl = new URL(requestUrl.protocol + "//" + host);
    return publicUrl.origin === origin ? publicUrl : null;
  } catch {
    return null;
  }
}

export function trustedVisitorIp(headers: Headers) {
  if (process.env.VERCEL !== "1") return undefined;
  const ip = headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  return ip && isIP(ip) ? ip : undefined;
}

export async function readBoundedJson(request: Request, limit: number): Promise<unknown> {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    throw new RequestBodyError(415);
  }

  const declaredLength = request.headers.get("content-length");
  if (declaredLength !== null) {
    if (!/^\d+$/.test(declaredLength)) throw new RequestBodyError(400);
    if (Number(declaredLength) > limit) throw new RequestBodyError(413);
  }

  const reader = request.body?.getReader();
  if (!reader) throw new RequestBodyError(400);

  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let body = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) {
        void reader.cancel().catch(() => {});
        throw new RequestBodyError(413);
      }
      body += decoder.decode(value, { stream: true });
    }
    return JSON.parse(body + decoder.decode());
  } catch (error) {
    if (error instanceof RequestBodyError) throw error;
    throw new RequestBodyError(400);
  } finally {
    reader.releaseLock();
  }
}
