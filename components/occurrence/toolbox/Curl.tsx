// components/occurrence/toolbox/Curl.tsx

"use client";

import { SiCurl } from "react-icons/si";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useCopy } from "@/lib/clipboard";
import type { RecordedRequest } from "@/lib/replay/recordedRequest";

type CurlRequest = Omit<RecordedRequest, "url"> & { url: string };

function quote(value: string) {
  return `'${value.replaceAll("'", "'\\''")}'`;
}

function ToolboxCurl({ request }: { request: CurlRequest | null }) {
  const { status, copy } = useCopy();
  const curlCommand = request
    ? [
        "curl --disable --globoff --proto '=http,https' -v",
        // With -X HEAD, curl waits for a response body that never arrives.
        request.method === "HEAD" ? "--head" : `-X ${quote(request.method)}`,
        `--url ${quote(request.url)}`,
        ...Object.entries(request.headers).map(
          ([name, value]) => `-H ${quote(`${name}: ${value}`)}`,
        ),
      ].join(" ")
    : "";

  return (
    <Card className="h-full min-w-0">
      <CardHeader>
        <CardTitle>cURL Command</CardTitle>
        <CardDescription>
          Copy the recorded request for your terminal.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <Textarea
          readOnly
          aria-label="Generated cURL command"
          value={curlCommand}
          placeholder="No valid HTTP request was recorded."
          className="h-48 w-full resize-y font-mono"
        />
      </CardContent>
      <CardFooter>
        <Button
          type="button"
          variant="outline"
          disabled={!curlCommand}
          onClick={() => void copy(curlCommand)}
        >
          <SiCurl data-icon="inline-start" />
          {status === "copied"
            ? "Copied!"
            : status === "failed"
              ? "Copy failed"
              : "Copy"}
        </Button>
      </CardFooter>
    </Card>
  );
}

export default ToolboxCurl;
