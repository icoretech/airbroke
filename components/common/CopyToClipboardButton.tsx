"use client";

import { Check, Copy } from "lucide-react";
import ClientMutationError from "@/components/common/ClientMutationError";
import { Button } from "@/components/ui/button";
import { useCopy } from "@/lib/clipboard";

type Props = {
  value: string;
  label?: string; // optional; when omitted and size is icon*, show icon-only
  size?: "sm" | "lg" | "default" | "icon" | "icon-sm" | "icon-lg";
  variant?:
    | "default"
    | "secondary"
    | "outline"
    | "destructive"
    | "ghost"
    | "link";
};

export default function CopyToClipboardButton({
  value,
  label,
  size = "sm",
  variant = "secondary",
}: Props) {
  const { status, copy } = useCopy();
  const isCopied = status === "copied";
  const isIconOnly = (size as string).startsWith("icon");
  const showLabel = !!label && !isIconOnly;
  return (
    <>
      <Button
        type="button"
        size={size}
        variant={variant}
        aria-label={isCopied ? "Copied!" : (label ?? "Copy")}
        onClick={() => void copy(value)}
      >
        {isCopied ? <Check /> : <Copy />}
        {showLabel ? (
          <span className="ml-1">{isCopied ? "Copied!" : label}</span>
        ) : null}
      </Button>
      <ClientMutationError
        className="shrink-0"
        message={status === "failed" ? "Copy failed" : null}
      />
    </>
  );
}
