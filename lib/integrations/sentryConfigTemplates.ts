// lib/sentryConfigTemplates.ts

//
// JavaScript / TypeScript (Browser)
//
export const sentryBrowserTemplate = `
import {
  captureException,
  flush,
  globalHandlersIntegration,
  init,
  linkedErrorsIntegration,
} from "@sentry/browser";

init({
  // Sentry requires a DSN string, even when using a tunnel.
  // Airbroke uses the project API key as the DSN "public key".
  // The numeric project id in the DSN can be any number (e.g. 1).
  dsn: "https://{REPLACE_PROJECT_KEY}@{REPLACE_AIRBROKE_HOST}/1",

  // Route envelopes to Airbroke's Sentry-compatible intake.
  // Prefer query auth to avoid CORS preflights.
  tunnel:
    "{REPLACE_AIRBROKE_URL}/api/sentry/{REPLACE_PROJECT_ID}/envelope?sentry_key={REPLACE_PROJECT_KEY}",

  environment: "production",
  release: "myapp@1.0.0",

  // Keep it errors-only (disable tracing, sessions/outcomes, etc).
  tracesSampleRate: 0,
  sampleRate: 1,
  sendClientReports: false,
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpHeaders: false,
    httpBodies: [],
    urlQueryParams: false,
    genAI: { inputs: false, outputs: false },
    databaseQueryData: false,
    graphQL: { document: false, variables: false },
  },
  maxBreadcrumbs: 0,

  // Disable default integrations to avoid extra envelope items, and keep only
  // the ones that report uncaught errors, unhandled rejections and causes.
  defaultIntegrations: false,
  integrations: [globalHandlersIntegration(), linkedErrorsIntegration()],

  // Optional hardening: strip extra fields so Airbroke stores only the exception.
  beforeSend(event) {
    event.user = undefined;
    event.request = undefined;
    event.tags = undefined;
    event.extra = undefined;
    event.contexts = undefined;
    event.breadcrumbs = undefined;
    return event;
  },
});

captureException(new Error("Hello from Airbroke (Sentry Browser)"));
flush(2000);
`;

//
// JavaScript / TypeScript (Node.js)
//
export const sentryNodeTemplate = `
import {
  captureException,
  flush,
  init,
  linkedErrorsIntegration,
  onUncaughtExceptionIntegration,
  onUnhandledRejectionIntegration,
} from "@sentry/node";

init({
  // Sentry requires a DSN string, even when using a tunnel.
  // Airbroke uses the project API key as the DSN "public key".
  // The numeric project id in the DSN can be any number (e.g. 1).
  dsn: "https://{REPLACE_PROJECT_KEY}@{REPLACE_AIRBROKE_HOST}/1",

  // Route envelopes to Airbroke's Sentry-compatible intake.
  tunnel:
    "{REPLACE_AIRBROKE_URL}/api/sentry/{REPLACE_PROJECT_ID}/envelope?sentry_key={REPLACE_PROJECT_KEY}",

  environment: "production",
  release: "myapp@1.0.0",

  // Keep it errors-only (disable tracing, sessions/outcomes, etc).
  tracesSampleRate: 0,
  sampleRate: 1,
  sendClientReports: false,
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpHeaders: false,
    httpBodies: [],
    urlQueryParams: false,
    genAI: { inputs: false, outputs: false },
    databaseQueryData: false,
    graphQL: { document: false, variables: false },
  },
  maxBreadcrumbs: 0,

  // Disable default integrations to avoid extra envelope items, and keep only
  // the ones that report uncaught errors, unhandled rejections and causes.
  defaultIntegrations: false,
  integrations: [
    onUncaughtExceptionIntegration(),
    // "strict" keeps the Node.js default of exiting after an unhandled rejection.
    onUnhandledRejectionIntegration({ mode: "strict" }),
    linkedErrorsIntegration(),
  ],

  // Optional hardening: strip extra fields so Airbroke stores only the exception.
  beforeSend(event) {
    event.user = undefined;
    event.request = undefined;
    event.tags = undefined;
    event.extra = undefined;
    event.contexts = undefined;
    event.breadcrumbs = undefined;
    return event;
  },
});

captureException(new Error("Hello from Airbroke (Sentry Node)"));
flush(2000);
`;
