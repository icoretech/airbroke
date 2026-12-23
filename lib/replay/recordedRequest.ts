import { isObjectWithKeys } from "@/lib/occurrenceUtils";

const methods = new Set([
  "GET",
  "HEAD",
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
  "OPTIONS",
]);
const allowedHeaders = new Set(["accept", "accept-language", "content-type"]);

// Preserve Fetch's blocked ports when using the lower-level HTTP client.
// https://fetch.spec.whatwg.org/#bad-port
const blockedPorts = new Set([
  0, 1, 7, 9, 11, 13, 15, 17, 19, 20, 21, 22, 23, 25, 37, 42, 43, 53, 69, 77,
  79, 87, 95, 101, 102, 103, 104, 109, 110, 111, 113, 115, 117, 119, 123, 135,
  137, 139, 143, 161, 179, 389, 427, 465, 512, 513, 514, 515, 526, 530, 531,
  532, 540, 548, 554, 556, 563, 587, 601, 636, 989, 990, 993, 995, 1719, 1720,
  1723, 2049, 3659, 4045, 4190, 5060, 5061, 6000, 6566, 6665, 6666, 6667, 6668,
  6669, 6679, 6697, 10080,
]);

// Collector payloads are untrusted even after they have been persisted.
export function recordedRequest(context: unknown) {
  if (!isObjectWithKeys(context) || typeof context.url !== "string")
    return null;
  const url = URL.parse(context.url);
  if (
    !url ||
    !["http:", "https:"].includes(url.protocol) ||
    (url.port && blockedPorts.has(Number(url.port))) ||
    url.username ||
    url.password
  )
    return null;

  const method = context.httpMethod ?? "GET";
  if (typeof method !== "string" || !methods.has(method.toUpperCase()))
    return null;

  const headers: Record<string, string> = {};
  if (isObjectWithKeys(context.headers)) {
    for (const [name, value] of Object.entries(context.headers)) {
      if (
        allowedHeaders.has(name.toLowerCase()) &&
        typeof value === "string" &&
        /^[ -~]{1,1024}$/.test(value)
      ) {
        headers[name.toLowerCase()] = value;
      }
    }
  }

  return { url, method: method.toUpperCase(), headers };
}

export type RecordedRequest = NonNullable<ReturnType<typeof recordedRequest>>;
