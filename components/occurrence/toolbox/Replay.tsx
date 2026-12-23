"use client";

import { useState, useTransition } from "react";
import { BsArrowRepeat } from "react-icons/bs";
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
import { performReplay } from "@/lib/actions/occurrenceActions";
import type { ReplayResult } from "@/lib/actions/occurrenceActions";

function formatReplayResult(result: ReplayResult): string {
  if (!result.ok && result.status === undefined) return result.error;
  return `HTTP Status Code: ${result.status}\nBody hidden`;
}

function ToolboxFetch({
  occurrenceId,
  available,
}: {
  occurrenceId: string;
  available: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const [responseText, setResponseText] = useState<string>("");

  return (
    <Card className="h-full min-w-0">
      <CardHeader>
        <CardTitle>Replay Request</CardTitle>
        <CardDescription>
          Send the recorded request and inspect its status.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <Textarea
          readOnly
          aria-label="Replay response output"
          value={responseText}
          placeholder={
            available
              ? "The response status will appear here."
              : "No valid HTTP request was recorded."
          }
          className="h-48 w-full resize-y font-mono"
        />
      </CardContent>
      <CardFooter>
        <Button
          type="button"
          variant="outline"
          disabled={!available || pending}
          onClick={() =>
            startTransition(async () => {
              const response = await performReplay(occurrenceId);
              setResponseText(formatReplayResult(response));
            })
          }
        >
          <BsArrowRepeat data-icon="inline-start" />
          Perform Request
        </Button>
      </CardFooter>
    </Card>
  );
}

export default ToolboxFetch;
