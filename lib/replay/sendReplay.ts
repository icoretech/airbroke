import { lookup } from "node:dns";
import { request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";
import { isIP } from "node:net";
import { isPublicAddress } from "@/lib/replay/publicAddress";
import type { LookupFunction } from "node:net";
import type { RecordedRequest } from "@/lib/replay/recordedRequest";

// Validate inside the socket lookup so the connection can only use the
// checked answers. Keep the original URL for Host, TLS SNI and verification.
const lookupPublic: LookupFunction = (hostname, options, callback) => {
  lookup(hostname, { all: true }, (error, records) => {
    if (
      error ||
      !records.length ||
      records.some(({ address }) => !isPublicAddress(address))
    ) {
      callback(new Error("Replay destination unavailable"), "");
      return;
    }
    if (options.all) callback(null, records);
    else callback(null, records[0].address, records[0].family);
  });
};

function allowedHost(hostname: string) {
  const host = hostname.replace(/^\[|\]$/g, "").replace(/\.+$/, "");
  // Node skips lookup entirely for IP literals.
  if (isIP(host)) return isPublicAddress(host);
  return (
    host.includes(".") &&
    !/(^|\.)(localhost|internal|local|home\.arpa|metadata\.goog)$/.test(host)
  );
}

export async function sendReplay({
  url,
  method,
  headers,
}: RecordedRequest): Promise<number> {
  if (!allowedHost(url.hostname)) throw new Error("Invalid replay destination");

  // A fresh connection per replay. Node's HTTP clients do not follow redirects.
  const request = url.protocol === "https:" ? httpsRequest : httpRequest;
  return new Promise((resolve, reject) => {
    const req = request(
      url,
      {
        method,
        headers,
        agent: false,
        lookup: lookupPublic,
        signal: AbortSignal.timeout(10_000),
      },
      (response) => {
        response.destroy();
        if (response.statusCode === undefined)
          reject(new Error("Missing HTTP status"));
        else resolve(response.statusCode);
      },
    );
    req.on("error", reject);
    req.end();
  });
}
