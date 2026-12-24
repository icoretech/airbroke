// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { autolink } from "@/lib/autolink";

type Nodes = ReturnType<typeof autolink>;

function hrefs(nodes: Nodes) {
  return nodes.flatMap((node) =>
    typeof node === "string" ? [] : [(node.props as { href: string }).href],
  );
}

function plainText(nodes: Nodes) {
  return nodes
    .map((node) =>
      typeof node === "string"
        ? node
        : (node.props as { children: string }).children,
    )
    .join("");
}

describe("autolink", () => {
  describe("URLs", () => {
    it("converts a plain URL to a link", () => {
      const result = autolink("check https://example.com/path for details", {});
      expect(result).toHaveLength(3);
      expect(result[0]).toBe("check ");
      expect(result[1]).toMatchObject({
        type: "a",
        props: {
          href: "https://example.com/path",
          target: "_blank",
          rel: "noopener noreferrer",
        },
      });
      expect(result[2]).toBe(" for details");
    });

    it("handles multiple URLs", () => {
      const result = autolink("see https://a.com and https://b.com", {});
      const links = result.filter(
        (r) => typeof r === "object" && r !== null && "type" in r,
      );
      expect(links).toHaveLength(2);
    });

    it("returns plain text when no patterns match", () => {
      const result = autolink("just plain text", {});
      expect(result).toHaveLength(1);
      expect(result[0]).toBe("just plain text");
    });
  });

  describe("URL boundaries", () => {
    it.each([
      ["(see https://ex.com/a).", "https://ex.com/a"],
      ["https://ex.com/b, then", "https://ex.com/b"],
      ["<https://ex.com/c>", "https://ex.com/c"],
      ["[https://ex.com/d]!", "https://ex.com/d"],
      ["https://ex.com/e?x=1.", "https://ex.com/e?x=1"],
      [
        "(https://en.wikipedia.org/wiki/A_(b))",
        "https://en.wikipedia.org/wiki/A_(b)",
      ],
    ])("links only the URL in %j", (text, href) => {
      const result = autolink(text, {});
      expect(hrefs(result)).toEqual([href]);
      expect(plainText(result)).toBe(text);
    });

    it("leaves a scheme without a host as text", () => {
      expect(autolink("https://...", {})).toEqual(["https://..."]);
    });
  });

  describe("issue tracker references", () => {
    it.each([
      "https://github.com/o/r",
      "https://github.com/o/r/issues",
      "git@github.com:o/r.git",
      "https://gitlab.com/group/sub/r/-/issues",
    ])("does not link KEY-123 terms to the code host %s", (tracker) => {
      const result = autolink("not UTF-8, digest SHA-256, see #42", {
        repoUrl: "https://github.com/o/r.git",
        repoIssueTracker: tracker,
      });
      expect(hrefs(result)).toEqual(["https://github.com/o/r/issues/42"]);
    });

    it("does not link KEY-123 terms to a self-hosted repository", () => {
      const result = autolink("not UTF-8", {
        repoUrl: "https://git.company.com/o/r",
        repoIssueTracker: "https://git.company.com/o/r/issues",
      });
      expect(hrefs(result)).toEqual([]);
    });

    it("does not link to an unsafe tracker or leak its credentials", () => {
      expect(
        hrefs(autolink("JIRA-1", { repoIssueTracker: "javascript:alert(1)" })),
      ).toEqual([]);
      expect(
        hrefs(
          autolink("JIRA-1", {
            repoIssueTracker: "https://user:token@jira.example.com/browse/",
          }),
        ),
      ).toEqual(["https://jira.example.com/browse/JIRA-1"]);
    });

    it("links PROJ-123 when repo_issue_tracker is set", () => {
      const result = autolink("see JIRA-456 for context", {
        repoIssueTracker: "https://jira.example.com/browse",
      });
      const link = result.find(
        (r) => typeof r === "object" && r !== null && "type" in r,
      );
      expect(link).toMatchObject({
        props: { href: "https://jira.example.com/browse/JIRA-456" },
      });
    });

    it("links #123 to GitHub issues when repo_url is GitHub", () => {
      const result = autolink("fix for #42", {
        repoUrl: "https://github.com/icoretech/airbroke",
      });
      const link = result.find(
        (r) => typeof r === "object" && r !== null && "type" in r,
      );
      expect(link).toMatchObject({
        props: { href: "https://github.com/icoretech/airbroke/issues/42" },
      });
    });

    it("links #123 to GitLab issues when repo_url is GitLab", () => {
      const result = autolink("fix for #42", {
        repoUrl: "https://gitlab.com/org/repo",
      });
      const link = result.find(
        (r) => typeof r === "object" && r !== null && "type" in r,
      );
      expect(link).toMatchObject({
        props: { href: "https://gitlab.com/org/repo/issues/42" },
      });
    });

    it("renders #123 as plain text when no repo context", () => {
      const result = autolink("fix for #42", {});
      expect(result).toHaveLength(1);
      expect(result[0]).toBe("fix for #42");
    });

    it("renders PROJ-123 as plain text when no issue tracker", () => {
      const result = autolink("see JIRA-456", {});
      expect(result).toHaveLength(1);
      expect(result[0]).toBe("see JIRA-456");
    });
  });

  describe("mixed content", () => {
    it("handles URLs and issue refs together", () => {
      const result = autolink("see JIRA-99 and https://example.com", {
        repoIssueTracker: "https://jira.example.com/browse",
      });
      const links = result.filter(
        (r) => typeof r === "object" && r !== null && "type" in r,
      );
      expect(links).toHaveLength(2);
    });
  });
});

describe("autolink in browsers without URL.parse", () => {
  it("still renders remarks", () => {
    vi.stubGlobal(
      "URL",
      class extends URL {
        static parse = undefined as unknown as typeof URL.parse;
      },
    );
    try {
      expect(autolink("x", { repoUrl: null, repoIssueTracker: null })).toEqual([
        "x",
      ]);
      expect(
        hrefs(
          autolink("see #1", {
            repoUrl: "https://github.com/o/r",
            repoIssueTracker: null,
          }),
        ),
      ).toEqual(["https://github.com/o/r/issues/1"]);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
