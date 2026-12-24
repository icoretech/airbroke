// lib/gitProvider.ts

import type { Project } from "@/prisma/generated/client";

/**
 * Information about a repository provider and path.
 */
export type GitInfo = {
  provider: string; // e.g. "github", "gitlab", "bitbucket", or "unknown"
  organization: string; // e.g. "icoretech", or "group/subgroup" on GitLab
  repository: string; // e.g. "airbroke"
};

/**
 * Attempts to parse a Git URL (HTTPS/GIT/SSH) to extract provider, org, and repo.
 * Returns `null` if it doesn't match a recognized format.
 *
 * Examples of supported URLs:
 *   https://github.com/icoretech/airbroke
 *   http://gitlab.com/org/repo.git
 *   git://bitbucket.org/icoretech/airbroke
 *   ssh://git@github.com:1234/org/repo
 *   git@github.com:org/repo.git
 *   https://gitlab.com/group/subgroup/repo
 */
export function parseGitURL(url: string): GitInfo | null {
  const remote = parseRemote(url);
  if (!remote) return null;

  const segments = repositorySegments(remote);
  const repository = segments.pop();
  if (!repository || segments.length === 0) return null;

  return {
    provider: guessProvider(remote.hostname.toLowerCase()),
    organization: segments.join("/"),
    repository,
  };
}

/**
 * Turns any Git URL into the web page of its repository, without credentials,
 * `.git`, query or path inside the repository. Stored rows can predate this
 * cleanup, so apply it before rendering a link as well as before writing.
 * Returns `null` when no http(s) page can be derived.
 */
export function toRepositoryWebUrl(
  url: string | null | undefined,
): string | null {
  const remote = parseRemote(url);
  if (!remote) return null;

  const origin = isWebUrl(remote)
    ? remote.origin
    : `https://${remote.hostname.toLowerCase()}`;
  const page = [origin, ...repositorySegments(remote)].join("/");
  // gitweb names the repository in the query, e.g. "/gitweb.cgi?p=repo.git".
  return isWebUrl(remote) &&
    remote.searchParams.has("p") &&
    guessProvider(remote.hostname.toLowerCase()) === "unknown"
    ? `${page}${remote.search}`
    : page;
}

/**
 * Returns a renderable issue tracker URL without credentials, or `null`.
 * Clone URLs stored as a tracker resolve to their repository page.
 */
export function toIssueTrackerUrl(
  url: string | null | undefined,
): string | null {
  const remote = parseRemote(url);
  if (!remote) return null;
  if (!isWebUrl(remote) || remote.pathname.endsWith(".git")) {
    return toRepositoryWebUrl(url);
  }

  remote.username = "";
  remote.password = "";
  return remote.href;
}

function isWebUrl(url: URL): boolean {
  return url.protocol === "https:" || url.protocol === "http:";
}

function parseRemote(value: string | null | undefined): URL | null {
  const input = value?.trim() ?? "";
  // Short SSH form, e.g. "git@github.com:org/repo.git"
  const shortSsh = input.match(/^git@([^:/\s]+):(.+)$/i);
  const href = shortSsh ? `ssh://${shortSsh[1]}/${shortSsh[2]}` : input;
  // Remarks run this in the browser, where Next.js supports versions without
  // URL.parse and only adds canParse.
  const url = URL.canParse(href) ? new URL(href) : null;
  return url?.hostname && /^(?:https?|git|ssh):$/.test(url.protocol)
    ? url
    : null;
}

// First path segment of a page inside a repository. GitLab reserves most of
// these names, so a subgroup or project is rarely mistaken for one.
const REPOSITORY_PAGES = new Set([
  "-",
  "blame",
  "blob",
  "browse",
  "commit",
  "commits",
  "issues",
  "merge_requests",
  "raw",
  "tree",
  "wikis",
]);

// Gitea has no subgroups, so its other pages cannot be part of the path.
const GITEA_PAGES = new Set(["src", "pulls", "releases", "wiki"]);

/** Path segments that identify the repository, ending with its name. */
function repositorySegments(remote: URL): string[] {
  const segments = remote.pathname.split("/").filter(Boolean);
  const host = remote.hostname.toLowerCase();

  // GitHub and Bitbucket Cloud are always org/repo. GitLab nests subgroups, and
  // Gitea or an unrecognized host may serve from a subpath.
  let end = 2;
  const provider = guessProvider(host);
  if (provider !== "github" && host !== "bitbucket.org") {
    const page = segments.findIndex(
      (segment, index) =>
        index >= 2 &&
        (REPOSITORY_PAGES.has(segment) ||
          (provider === "gitea" && GITEA_PAGES.has(segment))),
    );
    end = page === -1 ? segments.length : page;
  }

  const repository = segments.slice(0, end);
  const last = repository.length - 1;
  if (last >= 0) repository[last] = repository[last].replace(/\.git$/i, "");
  return repository;
}

export function composeFileUrl(
  project: Project,
  filePath: string,
  lineNumber?: number,
): string {
  // Only the provider key is case-insensitive.
  const repoProvider = project.repo_provider?.toLowerCase();
  const repoUrl = toRepositoryWebUrl(project.repo_url);
  const repoBranch = project.repo_branch;

  // Bail out if we don’t have the minimum info needed.
  if (!repoUrl || !repoBranch || !filePath || !repoProvider) {
    return "";
  }

  // Each provider has a unique path for referencing files.
  const providerPaths: Record<string, string> = {
    github: "/blob",
    bitbucket: "/src",
    gitlab: "/-/blob",
    gitkraken: "/tree",
    gitea: "/src/branch",
    gogs: "/blob",
    gitter: "/blob",
  };

  // Some providers have unique ways to reference a particular line.
  const lineNumberFormats: Record<string, (line: number) => string> = {
    bitbucket: (line) => `#lines-${line}`,
    default: (line) => `#L${line}`,
  };

  // If we don’t recognize the provider, return empty.
  const basePath = providerPaths[repoProvider];
  if (!basePath) {
    return "";
  }

  // Construct the base URL with provider-specific path.
  let url = `${repoUrl}${basePath}/${encodePath(repoBranch)}/${encodePath(filePath)}`;

  // Append line-number reference if provided.
  if (lineNumber) {
    const formatter =
      lineNumberFormats[repoProvider] ?? lineNumberFormats.default;
    url += formatter(lineNumber);
  }

  return url;
}

function encodePath(path: string): string {
  return path.split("/").map(encodeURIComponent).join("/");
}

/**
 * Attempts to guess the provider name from a domain.
 * E.g. "github.com" => "github", "gitlab.com" => "gitlab"
 * Falls back to "unknown" if it can't identify a known provider.
 */
function guessProvider(domain: string): string {
  if (domain.includes("github")) return "github";
  if (domain.includes("gitlab")) return "gitlab";
  if (domain.includes("bitbucket")) return "bitbucket";
  if (domain.includes("gitea")) return "gitea";
  // Add more partial matches if needed...
  return "unknown";
}
