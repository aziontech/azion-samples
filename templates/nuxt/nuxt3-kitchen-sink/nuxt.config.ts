// https://nuxt.com/docs/api/configuration/nuxt-config
import { createRequire } from "module";

const require = createRequire(import.meta.url);

// Markdown pages rendered by Nuxt Content. They are prerendered at build time
// because Nuxt Content v3 needs a SQLite database to answer queries on the
// server, which is not available on the Azion runtime. Everything else
// (server routes, middleware, /private) keeps being rendered on the edge.
const contentRoutes = [
  "/",
  "/server-routes",
  "/teleports",
  "/middleware",
  "/edge-functions",
  "/nuxt-loading-indicator",
  "/nuxt-link-component",
  "/nuxt-content",
  "/data-fetching",
];

export default defineNuxtConfig({
  modules: ["@nuxt/content", "@nuxtjs/tailwindcss"],

  tailwindcss: {
    configPath: "./tailwind.config.cjs",
  },

  content: {
    build: {
      markdown: {
        highlight: {
          theme: "monokai",
          langs: ["javascript", "typescript", "vue", "html"],
        },
      },
    },
    experimental: {
      // Use Node's built-in SQLite at build time (no native addon to compile).
      sqliteConnector: "native",
    },
  },

  routeRules: {
    // Never bake API responses into the build: they must run on every request.
    "/api/**": { prerender: false },
  },

  compatibilityDate: "2025-07-15",

  nitro: {
    preset: require.resolve("@aziontech/presets/nuxt/ssr"),
    prerender: {
      routes: contentRoutes,
    },
  },
});
