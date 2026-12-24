// lib/autolink.tsx

import { createElement } from "react";
import {
  parseGitURL,
  toIssueTrackerUrl,
  toRepositoryWebUrl,
} from "@/lib/gitProvider";

export type AutolinkContext = {
  repoUrl?: string | null;
  repoIssueTracker?: string | null;
};

type AutolinkNode = string | React.ReactElement;

const URL_RE = /https?:\/\/[^\s<>"]+/g;
const ISSUE_REF_RE = /(?:[A-Z][A-Z0-9]+-\d+|#(\d+))/g;

const OPENING_BRACKETS: Record<string, string> = {
  ")": "(",
  "]": "[",
  "}": "{",
};

/** Drops sentence punctuation and closing brackets that were never opened. */
function trimUrl(url: string): string {
  const unopened: Record<string, number> = {};
  for (const [closing, opening] of Object.entries(OPENING_BRACKETS)) {
    unopened[closing] = url.split(closing).length - url.split(opening).length;
  }

  let end = url.length;
  while (end > 0) {
    const last = url[end - 1];
    if (unopened[last] > 0) unopened[last]--;
    else if (!".,;:!?'".includes(last)) break;
    end--;
  }
  return url.slice(0, end);
}

/**
 * A code host has no KEY-123 pages, so linking there would turn terms such as
 * UTF-8 into dead links.
 */
function hasTicketPages(tracker: string, repoUrl: string | null): boolean {
  if (repoUrl && `${tracker}/`.startsWith(`${repoUrl}/`)) return false;
  return (parseGitURL(tracker)?.provider ?? "unknown") === "unknown";
}

function buildIssueHref(
  match: string,
  repoUrl: string | null,
  ticketUrl: string | null,
): string | null {
  if (!match.startsWith("#")) {
    return ticketUrl ? `${ticketUrl}/${match}` : null;
  }

  if (repoUrl?.includes("github.com") || repoUrl?.includes("gitlab.com")) {
    return `${repoUrl}/issues/${match.slice(1)}`;
  }
  return null;
}

export function autolink(text: string, ctx: AutolinkContext): AutolinkNode[] {
  const patterns: { re: RegExp; type: "url" | "issue" }[] = [
    { re: URL_RE, type: "url" },
  ];

  const repoUrl = toRepositoryWebUrl(ctx.repoUrl);
  const tracker =
    toIssueTrackerUrl(ctx.repoIssueTracker)?.replace(/\/$/, "") ?? null;
  const ticketUrl =
    tracker && hasTicketPages(tracker, repoUrl) ? tracker : null;
  if (repoUrl || ticketUrl) {
    patterns.push({ re: ISSUE_REF_RE, type: "issue" });
  }

  type Match = {
    index: number;
    length: number;
    text: string;
    type: "url" | "issue";
  };
  const matches: Match[] = [];

  for (const { re, type } of patterns) {
    re.lastIndex = 0;
    let m = re.exec(text);
    while (m !== null) {
      const matched = type === "url" ? trimUrl(m[0]) : m[0];
      if (type === "issue" || URL.canParse(matched)) {
        matches.push({
          index: m.index,
          length: matched.length,
          text: matched,
          type,
        });
      }
      m = re.exec(text);
    }
  }

  if (matches.length === 0) {
    return [text];
  }

  matches.sort((a, b) => a.index - b.index);
  const filtered: Match[] = [];
  let lastEnd = 0;
  for (const m of matches) {
    if (m.index >= lastEnd) {
      filtered.push(m);
      lastEnd = m.index + m.length;
    }
  }

  const result: AutolinkNode[] = [];
  let cursor = 0;
  let keyCounter = 0;

  for (const m of filtered) {
    if (m.index > cursor) {
      result.push(text.slice(cursor, m.index));
    }

    if (m.type === "url") {
      result.push(
        createElement(
          "a",
          {
            key: `al-${keyCounter++}`,
            href: m.text,
            target: "_blank",
            rel: "noopener noreferrer",
            className:
              "text-indigo-400 underline underline-offset-2 hover:text-indigo-300",
          },
          m.text,
        ),
      );
    } else {
      const href = buildIssueHref(m.text, repoUrl, ticketUrl);
      if (href) {
        result.push(
          createElement(
            "a",
            {
              key: `al-${keyCounter++}`,
              href,
              target: "_blank",
              rel: "noopener noreferrer",
              className:
                "text-indigo-400 underline underline-offset-2 hover:text-indigo-300",
            },
            m.text,
          ),
        );
      } else {
        result.push(m.text);
      }
    }

    cursor = m.index + m.length;
  }

  if (cursor < text.length) {
    result.push(text.slice(cursor));
  }

  return result;
}
