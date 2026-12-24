// components/occurrence/ClipboardButton.tsx

"use client";

import { HiClipboard } from "react-icons/hi";
import { Button } from "@/components/ui/button";
import { useCopy } from "@/lib/clipboard";
import type { Prisma } from "@/prisma/generated/client";

export default function ClipboardButton({
  json,
  text = false,
}: {
  json: Prisma.JsonValue;
  text?: boolean;
}) {
  const { status, copy } = useCopy();
  const idleLabel = text ? "Copy Text" : "Copy JSON";

  const handleCopy = () => {
    const textToCopy = text ? (json as string) : JSON.stringify(json, null, 2);
    void copy(textToCopy);
  };

  return (
    <Button type="button" onClick={handleCopy} variant="outline">
      <HiClipboard data-icon="inline-start" aria-hidden="true" />
      {status === "copied"
        ? "Copied!"
        : status === "failed"
          ? "Copy failed"
          : idleLabel}
    </Button>
  );
}
