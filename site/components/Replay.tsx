import { Ticket } from "./Ticket";

// components/occurrence/toolbox/{Curl,Replay,AI}.tsx,
// lib/actions/occurrenceActions.ts (performReplay), app/api/completion/route.ts
export default function Replay() {
  return (
    <Ticket
      id="replay"
      stock="coral"
      label="Replay"
      route="POST /v1/checkouts"
      labelledBy="replay-title"
    >
      <div className="split split-wide">
        <div className="split-copy">
          <h2 className="h2" id="replay-title">
            Replay the request that broke.
          </h2>
          <p className="lede">
            Open the occurrence to review the recorded request. Copy it to your
            terminal or send it again from your Airbroke server.
          </p>
          <dl className="specs">
            <div>
              <dt>cURL</dt>
              <dd>
                Copy the method and URL with the recorded Accept,
                Accept-Language and Content-Type headers, when available.
              </dd>
            </div>
            <div>
              <dt>Replay</dt>
              <dd>
                Send the same fields to a public HTTP or HTTPS address and see
                the status code. Replay skips the request body and stops at
                redirects.
              </dd>
            </div>
            <div>
              <dt>Ask the AI</dt>
              <dd>
                With your OpenAI key set, explains the occurrence from its class
                and message, and from its backtrace when you ask for details.
              </dd>
            </div>
          </dl>
        </div>
        <figure className="split-side shot shot-replay">
          <div className="shot-frame">
            {/* biome-ignore lint/performance/noImgElement: a static export, sized by our own srcset */}
            <img
              src="/screens/replay-1292.webp"
              srcSet="/screens/replay-646.webp 646w, /screens/replay-1292.webp 1292w"
              sizes="(min-width: 1100px) 600px, 92vw"
              width={1292}
              height={774}
              loading="lazy"
              decoding="async"
              alt="The occurrence toolbox shows a cURL command for POST /v1/checkouts/7c1e/confirm alongside the Perform Request button."
            />
          </div>
          <figcaption className="fine">
            A checkout timed out. Check whether the payment went through before
            sending the request again.
          </figcaption>
        </figure>
      </div>
    </Ticket>
  );
}
