// Import with `import * as Sentry from "@sentry/node"` if you are using ESM
import * as Sentry from "@sentry/node"

Sentry.init({
  dsn: "https://317a97a9d5f93b236ca3aff05ca25c48@o4510045733322752.ingest.us.sentry.io/4510045748002816",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true,
   integrations: [Sentry.mongooseIntegration()],
});