import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "1bc42c2ebfd260bf2151e2f6e93b2e16",
  worker: defineWorker({
    name: "concept-engineering",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-08",
    domains: [
      "conceptengineeringsolutions.com",
      "www.conceptengineeringsolutions.com",
    ],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      // Secrets: set in the Cloudflare dashboard (or .dev.vars locally)
      RESEND_API_KEY: bindings.secret(),
      TURNSTILE_SECRET_KEY: bindings.secret(),
      // Plain settings for the contact form
      CONTACT_FROM_EMAIL: bindings.text(
        "Concept Engineering <website@conceptengineeringsolutions.com>",
      ),
      CONTACT_TO_EMAIL: bindings.text("info@conceptengineeringsolutions.com"),
    },
  }),
});
