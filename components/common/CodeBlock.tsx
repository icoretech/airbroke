// components/CodeBlock.tsx

"use client";

import { FaCheck } from "react-icons/fa";
import { HiClipboard } from "react-icons/hi";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/cjs/styles/prism";
import ClientMutationError from "@/components/common/ClientMutationError";
import { Button } from "@/components/ui/button";
import { useCopy } from "@/lib/clipboard";

type CodeBlockProps = {
  language: string;
  code: string;
  filename?: string;
  highlightLines?: number[];
};

const EMPTY_HIGHLIGHT_LINES: number[] = [];

export const CodeBlock = ({
  language,
  code,
  filename,
  highlightLines = EMPTY_HIGHLIGHT_LINES,
}: CodeBlockProps) => {
  const { status, copy } = useCopy();

  return (
    <div className="relative w-full min-w-0 rounded-lg border border-white/10 bg-black/20 p-3">
      <div className="mb-2 flex items-center justify-between gap-2 text-xs text-zinc-400">
        <span className="min-w-0 truncate">{filename ?? "\u00A0"}</span>
        <div className="flex shrink-0 items-center gap-2">
          <ClientMutationError
            message={status === "failed" ? "Copy failed" : null}
          />
          <Button
            type="button"
            onClick={() => void copy(code)}
            variant="ghost"
            size="icon-sm"
            className="text-zinc-400 hover:text-zinc-100"
            aria-label={status === "copied" ? "Copied!" : "Copy code"}
          >
            {status === "copied" ? (
              <FaCheck size={18} />
            ) : (
              <HiClipboard size={18} />
            )}
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <SyntaxHighlighter
          language={language}
          style={atomDark}
          wrapLines
          lineProps={(lineNumber) => {
            const isHighlighted = highlightLines.includes(lineNumber);
            return {
              style: {
                backgroundColor: isHighlighted
                  ? "rgba(255,255,255,0.1)"
                  : "transparent",
              },
            };
          }}
          customStyle={{
            margin: 0,
            background: "transparent",
            padding: 0,
            fontSize: "0.8125rem",
            fontFamily:
              'var(--font-roboto-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
            whiteSpace: "pre-wrap",
            overflowWrap: "anywhere",
          }}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
};
