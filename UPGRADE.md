# Upgrade Guide

This document tracks upgrade notes that need more context than the changelog.
Keep the newest entry first and focus on operator-facing changes: required env
renames, database migrations, auth changes, removed behavior, and any manual
validation needed after deploy.

## Session checks, error tracking and sign-in in 1.5.0

This release has two database migrations. Apply them before the new version
starts, as for every upgrade.

### Security: rotate keys if untrusted visitors could reach the UI

Up to 1.4.15, project, notice and occurrence pages could return data to a
visitor who sent any made-up session cookie and knew the ID in the URL. The
response included error messages and the project API key. Project IDs are not
secret: browser applications send them in the Sentry tunnel URL. Every
protected page, layout and page title now validates the session before it reads
from the database.

If your instance was reachable by people you do not trust, assume they could
read the errors of projects whose ID they knew, and replace those projects'
API keys.

Repository URLs that contained credentials were also shown in the UI and sent
to MCP clients. They are now cleaned when they are displayed and when the
project settings are saved. Until then the stored value keeps the credentials.
Find the affected projects, save their settings once, and revoke the tokens:

```sql
SELECT id, name FROM projects
WHERE repo_url LIKE '%@%' OR repo_issue_tracker LIKE '%@%';
```

### Database migrations

The first migration builds three indexes and replaces the occurrence triggers.
Until it commits, incoming errors wait, and so do pages and MCP calls that read
occurrences. It took less than two seconds with 100,000 occurrences; plan a
quiet moment for much larger tables. Do not delete projects or errors or add
bookmarks meanwhile: PostgreSQL can cancel that action, or the migration, to
resolve a deadlock. If the migration fails, nothing is changed. Run
`prisma migrate resolve --rolled-back 20261224050000_count_events_and_sync_notices_per_statement`
and deploy the migrations again.

It also repairs notices whose resolved state did not match their occurrences,
and deletes notices older than one hour that have no occurrences and no
remarks. Failed requests used to leave those behind.

The second migration renames Microsoft Entra ID accounts created through
NextAuth, so that those users can sign in again.

### Counts and dates

- Resolving or reinstating an error no longer counts as a new occurrence and no
  longer changes "Last seen". Charts and dates that were already distorted
  cannot be restored.
- The status dot and the counts in the project list, sidebar and project header
  now include unresolved notices only. The project settings page and the MCP
  `notices_count` field still count all notices.
- Notice and occurrence lists show 100 rows per page.
- Searches treat `%`, `_` and `\` as ordinary characters, in the UI and in MCP.

### Sentry clients

Applications configured with the generated Sentry snippets do not report
uncaught errors or unhandled rejections. Copy the new snippet from the project
page, or add these integrations to the existing `init` call:

- Browser: `globalHandlersIntegration()` and `linkedErrorsIntegration()`
- Node.js: `onUncaughtExceptionIntegration()`,
  `onUnhandledRejectionIntegration({ mode: "strict" })` and
  `linkedErrorsIntegration()`

Changes to stored Sentry events:

- An error with a cause is stored under the captured error instead of its root
  cause, so it appears as a new notice after the upgrade. The causes are in the
  occurrence context.
- Backtraces start at the frame that threw. Existing occurrences keep the old
  order, also when the error happens again.
- Events with only a message are stored separately with the type `Message`
  instead of being merged into "Unknown Sentry error".
- Envelopes without an error return `200`, and malformed ones `400`.

### Airbrake clients

Ruby applications that use the generated snippet without both Sidekiq and the
`pg` gem must replace the `Airbrake.add_filter` block. The old block raises
`NameError` for every error, so nothing reaches Airbroke.

The iOS notifier sends to `https://api.<your Airbroke host>`. That name needs
DNS and a certificate that point to Airbroke. iOS crash reports are not
supported.

### Database connection settings

`connection_limit`, `pool_timeout` and `connect_timeout` in `DATABASE_URL` now
take effect. Until now every instance used up to 10 connections and queries
waited for one without a limit. Check these values before you upgrade:

- A `connection_limit` above 10 opens more connections than before.
- With `pool_timeout`, a query fails when it gets no connection within that many
  seconds. Without it, `connect_timeout` has the same effect. Incoming errors
  that wait longer are rejected. Add `pool_timeout=0` to keep waiting without a
  limit.

`connection_timeout` was never a valid name. `prisma://` URLs are rejected with a
clear message.

### Sign-in

- OpenID Connect providers are now asked for the scopes `openid`, `profile` and
  `email`. The client registration at the provider must allow all three.
- `AIRBROKE_GITLAB_URL` now applies to the whole GitLab sign-in, not only to the
  group check. The client ID and secret must belong to an application on that
  instance, and the value must include the scheme. Earlier versions always
  signed users in through gitlab.com, so existing GitLab users have a different
  user ID on your instance and are refused. To keep a user, change the stored
  account:

  ```sql
  UPDATE accounts
  SET account_id = '<user ID on your instance>',
      issuer = '<AIRBROKE_GITLAB_URL without a trailing slash>'
  WHERE provider_id = 'gitlab' AND user_id = '<Airbroke user ID>';
  ```

- Restrictions by organization, group, workspace, site or tenant now refuse the
  sign-in when the provider's answer is missing or incomplete. The Bitbucket,
  Salesforce and SAML domain restrictions work again; they used to reject
  everyone.
- With `AIRBROKE_BOXYHQ_SAML_TENANT` or `AIRBROKE_BOXYHQ_SAML_PRODUCT`, only
  that tenant and product can sign in. Set both when your BoxyHQ instance serves
  more than one tenant: the domain restriction alone trusts every tenant.
- The callback path for Microsoft Entra ID is `/api/auth/callback/microsoft`.
- A failed sign-in returns to `/signin` with an explanation.

### Deployment

- MCP browser clients: `/api/mcp` accepts the origins in
  `AIRBROKE_MCP_ALLOWED_ORIGINS`, or the origin of `BETTER_AUTH_URL` when that
  is unset. `AIRBROKE_CORS_ORIGINS` no longer affects it.
- The image listens on `0.0.0.0` by default, which is IPv4 only. On an IPv6-only
  network, set `HOSTNAME=::` before you upgrade. The server then accepts both.
- Existing Heroku apps must run
  `heroku config:set YARN2_SKIP_PRUNING=true PGSSLMODE=no-verify` before
  deploying, because migrations now run in the release phase. `no-verify`
  encrypts the connection without checking the certificate. If
  `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` was generated by the Heroku button,
  replace it with the output of `openssl rand -base64 32`.

## Request replay and Test Zone in 1.4.15

Replay now reads the request from the stored occurrence and accepts only public
HTTP and HTTPS destinations. It stops at redirects and shows only the status
code, including on errors. Replay and the generated cURL command keep the URL
and query string but forward only the recorded `Accept`, `Accept-Language` and
`Content-Type` headers. Review the URL and method before sending a request.

Check that each replica can reach the application origin in `BETTER_AUTH_URL`.
The Airbrake and Sentry Node.js tests use that origin and the project's stored
key. After upgrading, send a sample event from Test Zone and confirm it appears
in the intended project. No new environment variable or schema migration is
required.

## PostgreSQL 19 in Docker Compose

New Compose installations use PostgreSQL 19. Existing installations keep their
original volume name. PostgreSQL 19 detects a PostgreSQL 18 cluster on that
volume and stops before initializing a database.

To upgrade the default single-database development stack, stop Airbroke and
other writers. Start the old database with a temporary image override and
create a private backup outside the checkout:

```sh
docker compose -f docker-compose.yml stop web
docker compose -f docker-compose.yml -f - up -d --wait db <<'YAML'
services:
  db:
    image: postgres:18
YAML

backup_dir=$(mktemp -d "${HOME}/airbroke-db-backup.XXXXXX")
docker compose -f docker-compose.yml exec -T db pg_dump -U postgres -Fc airbroke_development > "$backup_dir/development.dump"
docker compose -f docker-compose.yml exec -T db pg_restore --list < "$backup_dir/development.dump"
docker compose -f docker-compose.yml exec -T db psql -U postgres -d airbroke_development -XAtc 'SELECT count(*) FROM occurrences' > "$backup_dir/source-count"
docker compose -f docker-compose.yml stop db
```

If the cluster has additional roles, tablespaces, or databases, include them
in your backup and restore procedure. The commands above cover the database
and role created by the stock Compose file.

Choose a new, unused volume name for the upgraded database. For the default
project name, add `AIRBROKE_DB_VOLUME=airbroke_db_data_pg19` to the local
`.env`. Keep the PostgreSQL 18 volume and backup. Start only the new database
and restore the archive:

```sh
docker compose -f docker-compose.yml up -d --wait db
docker compose -f docker-compose.yml exec -T db pg_restore -U postgres --exit-on-error --single-transaction -d airbroke_development < "$backup_dir/development.dump"
docker compose -f docker-compose.yml exec -T db psql -U postgres -d airbroke_development -c 'SHOW server_version'
docker compose -f docker-compose.yml exec -T db psql -U postgres -d airbroke_development -XAtc 'SELECT count(*) FROM occurrences' > "$backup_dir/restored-count"
diff "$backup_dir/source-count" "$backup_dir/restored-count"
```

Once the restore succeeds and the counts match, start Airbroke.
To roll back before resuming writes, stop the stack, remove the volume override
from `.env`, and run the PostgreSQL 18 version of the Compose file against the
original volume. Once PostgreSQL 19 accepts writes, rolling back to that volume
also requires reconciling those writes.

## November 10, 2026 dependency compatibility review

The final AI SDK patch moves `ai` to 7.0.166 and `@ai-sdk/react` to 4.0.170.
The React package still omits the Zod peer required by its dependencies, so
the existing Yarn package extension must also target 4.0.170. Leaving it on
4.0.169 causes an unmatched-extension warning and leaves those peers unsatisfied.

The core patch only updates AI Gateway's provider-option types; Airbroke uses
the OpenAI provider directly. No application API, database migration, or
environment change is required beyond the earlier refresh notes below.
The corrected graph installs immutably without peer or extension warnings,
and all six completion route, real-SDK streaming, and AI component tests pass.

## November 8, 2026 dependency refresh

The AI SDK moves to 7.0.165, `@ai-sdk/react` to 4.0.169, and
`@ai-sdk/openai` to 4.0.111. Compatible transitive dependencies are refreshed,
and the React SDK's Zod peer extension now matches the installed version.
The standalone migration dependencies and runtime/tooling pins were already
current. No new database migration or environment variable is required.

The 446-test suite and production Docker build pass. Live production smoke
checks cover streamed explanations, sanitized provider failures, partial-output
preservation, recovery, sessions, protected routes, and migration status. The
remaining shadcn `deepmerge` advisory and legacy OpenTelemetry deprecation
described below are unchanged; no high-severity advisory was reported.

## November 2026 dependency refresh

The development, CI, production Docker images, and Render deployment now use
Node.js 26.13.0. Better Auth moves to 1.7.18, Sentry to 11.11.0, the AI SDK to
7.0.163, Lucide to 1.70.0, the JSON viewer to 1.31.48, MCP handler to 2.3.1,
Vite to 8.3.6, and jsdom to 31.0.0. Biome moves to 2.6.5, including its
matching configuration schema and Markdown formatting updates. Both the app
and standalone migration runtime lockfiles refresh transitive dependencies.
No new database migration or environment variable is required.

Reviewed stable releases younger than 24 hours were explicitly included with
a command-local `YARN_NPM_MINIMAL_AGE_GATE=0` override. The default package
release quarantine is unchanged. Prisma stays on stable 7.10.1 rather than
the Prisma 8 release candidate. Registry-managed UI files retain the local
hydration-safe sidebar skeleton and mobile subscription hook; the upstream
diff would undo those fixes.

jsdom 31 changes CSS parsing and computed styles, document parsing readiness,
and the optional canvas backend. The full test suite passes with the new DOM
environment; no optional canvas dependency is needed by the current tests.

### Transitive security updates

- Sentry 11.11.0 declares patched `glob` 14.0.3 itself, so the previous glob
  override is removed. Resolve the affected tooling `minimatch` ranges to
  11.0.4 to address
  [GHSA-3g3m-2fjr-6pw4](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) and
  [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249).
  The remaining minimatch resolutions cross upstream major ranges; the
  consuming lint tooling is verified with the refresh.
- React Doctor's Sentry 10 dependency moves to 10.78.0. Its OpenTelemetry API
  stays on 1.9.1 to satisfy the Sentry 10 peer contract; the deprecated
  `@opentelemetry/sdk-trace-base` remains required by that upstream dependency.
- The latest shadcn CLI still depends on `deepmerge` 4.3.1, which has the
  unpatched low-severity
  [GHSA-gcqx-w48m-w2h4](https://github.com/advisories/GHSA-gcqx-w48m-w2h4).
  The advisory is not suppressed or replaced with an incompatible package.

After deployment, confirm `/api/hc` returns 200 and an enabled OAuth provider
can complete sign-in. Anonymous requests to protected pages must still return
to `/signin`, and MCP and intake requests must retain their credential checks.

## Better Auth 1.7.2

This dependency refresh upgrades Better Auth from 1.6.x to 1.7.2. It changes
generic OAuth from plugin-specific client endpoints to Better Auth's standard
social sign-in flow and changes the database identity used for accounts.

### Breaking changes

- Generic OAuth clients must initiate sign-in through the standard
  `signIn.social` flow using the configured provider ID. Do not continue to
  call a generic-OAuth-plugin-specific sign-in endpoint.
- Register the standard callback route with every generic OAuth provider:
  `https://<your-airbroke-url>/api/auth/callback/<provider-id>`. Replace any
  previously registered plugin-specific callback URL before enabling the new
  deployment.

### Database changes

This upgrade ships the Prisma migration
`prisma/migrations/20260904140000_better_auth_v17_account_identity/migration.sql`.

The migration adds the `accounts.issuer` identity namespace and creates the
unique `accounts_issuer_account_id_key` index required by Better Auth 1.7. It
backfills credential accounts to use their local `user_id` as `account_id`,
uses `local:credential` for credential issuers, and namespaces other provider
IDs as stable `local:oauth:` issuer values.

The migration deliberately fails rather than guess or merge data when it finds:

- an empty or missing `provider_id`
- a credential account without a non-empty `user_id`
- an empty or missing `account_id` after credential identities are derived
- multiple accounts that resolve to the same issuer and account ID

Resolve the reported account data before retrying a failed migration; do not
delete or merge accounts solely to make the migration succeed.

### Upgrade steps

1. Before the production cutover, take a restorable database backup and
   rehearse this migration and recovery procedure against a copy of production
   data. Plan a maintenance window: all Better Auth 1.6 application instances,
   workers, and other auth writers must be stopped before the migration starts
   and remain stopped until the 1.7.2 deployment is ready to serve traffic.
2. Update every generic OAuth provider registration to use
   `https://<your-airbroke-url>/api/auth/callback/<provider-id>`, and update
   any client that initiates generic OAuth to use standard `signIn.social`.
3. Deploy the code and dependencies for this refresh without resuming auth
   traffic, then run the database migration with the project command:
   `corepack yarn db:migrate`.
4. If the command reports malformed account identity data or an
   issuer/account-ID collision, keep the cutover paused, restore or correct the
   affected data using the rehearsed procedure, and rerun the migration. Do
   not restart any 1.6 auth writers after this migration has begun.
5. Start only the Better Auth 1.7.2 deployment after the migration succeeds.

### Post-upgrade checks

- complete a returning credential sign-in and confirm the expected account can
  access an authenticated route
- complete a returning OAuth sign-in for each enabled social or generic
  provider; confirm the provider redirects through
  `/api/auth/callback/<provider-id>` and returns to the application
- confirm the MCP endpoint at `/api/mcp` accepts a request using its configured
  access credential

## 1.2.0

Upgrade from: 1.1.103

Why this needs a minor bump instead of 1.1.104:

- Authentication moved from NextAuth to Better Auth
- Required auth environment variables changed
- The auth-related Prisma schema changed and needs a database migration

### Breaking changes

- `AUTH_SECRET` is replaced by `BETTER_AUTH_SECRET`
- `AUTH_URL` is replaced by `BETTER_AUTH_URL`
- `NEXTAUTH_SECRET` is replaced by `BETTER_AUTH_SECRET`
- `NEXTAUTH_URL` is replaced by `BETTER_AUTH_URL`
- `AUTH_DEBUG` is no longer used
- `AUTH_TRUST_HOST` is no longer used
- The auth database schema now uses the Better Auth-compatible layout

### Database changes

Airbroke ships the Prisma migration
`prisma/migrations/20260322190000_better_auth/migration.sql` for this upgrade.

The migration performs these schema changes:

- `accounts` moves from NextAuth-style `provider` / `provider_account_id` fields
  to Better Auth-style `provider_id` / `account_id`
- `sessions` moves from `session_token` to `token`
- `users.email_verified` moves from timestamp-based semantics to boolean
- `verification_tokens` is replaced by `verifications`

Operational hurdle to account for before rollout:

- Prisma migrations must run as the owning role of the existing auth tables
- if legacy tables such as `accounts`, `sessions`, `users`, or
  `verification_tokens` are owned by `postgres` or another superuser while the
  app connects as `airbroke`, the migration can fail with
  `ERROR: must be owner of table accounts`
- on existing installations, verify table ownership before rollout and fix it
  before retrying a failed migration

### Upgrade steps

1. Deploy the 1.2.0 code and install dependencies
2. Update environment variables:
   - set `BETTER_AUTH_SECRET`
   - set `BETTER_AUTH_URL`
   - remove legacy `AUTH_SECRET`, `AUTH_URL`, `NEXTAUTH_SECRET`,
     `NEXTAUTH_URL`, `AUTH_DEBUG`, and `AUTH_TRUST_HOST`
   - if you deploy through Helm or another manifest layer, update renamed env
     keys there too, not only in the secret payload
3. Run the database migration:
   - `corepack yarn db:migrate`
   - ensure the database user running migrations owns the auth tables in
     `public`
   - if Prisma already recorded a failed `20260322190000_better_auth`
     migration, resolve that failed row before retrying deploy
4. Verify sign-in and sign-out flows against the providers you have enabled
5. Expect existing sessions to require re-authentication after the auth-system
   switch

### Post-upgrade checks

- confirm `/api/auth/[...all]` is reachable in the deployed app
- confirm `/signin` shows the configured providers instead of an empty list
- confirm at least one real provider login succeeds
- confirm protected routes still redirect anonymous users correctly
- confirm new sessions are persisted in the updated `sessions` table layout

## Entry template

Use this shape for future entries:

```md
## x.y.z

Upgrade from: previous supported version range

Why this needs a version bump:

- short reason

### Breaking changes

- item

### Database changes

- item

### Upgrade steps

1. step

### Post-upgrade checks

- item
```
