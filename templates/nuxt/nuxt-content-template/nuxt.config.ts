// https://nuxt.com/docs/api/configuration/nuxt-config
import { createRequire } from "module";

const require = createRequire(import.meta.url);

export default defineNuxtConfig({
  modules: [
    "@nuxt/content",
    "@nuxtjs/tailwindcss",
    "@nuxtjs/color-mode",
    "@nuxtjs/i18n",
    "@nuxt/image",
    "@nuxtjs/sitemap",
    "@nuxtjs/robots",
  ],

  app: {
    head: {
      title: "Nuxt Content Template",
      meta: [
        {
          name: "description",
          content:
            "A hand-crafted feature-rich document driven template powered by Nuxt and Nuxt Content.",
        },
      ],
      link: [
        {
          rel: "icon",
          type: "image/svg+xml",
          href: "/nuxt.svg",
        },
      ],
      htmlAttrs: {
        lang: "en",
      },
      bodyAttrs: {
        class: "dark:bg-slate-800 dark:text-gray-50 text-gray-800",
      },
    },
  },

  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || "https://example.com",
    name: "Nuxt Content Template",
  },

  tailwindcss: {
    configPath: "./tailwind.config.js",
    cssPath: "~/assets/css/styles.scss",
    viewer: false,
  },

  content: {
    build: {
      markdown: {
        highlight: {
          theme: {
            default: "github-light",
            dark: "github-dark",
          },
          langs: [
            "cpp",
            "csharp",
            "rust",
            "wenyan",
            "yaml",
            "latex",
            "json",
            "ts",
            "vue",
            "html",
            "bash",
          ],
        },
        remarkPlugins: {
          "remark-math": {},
        },
        rehypePlugins: {
          "rehype-mathjax": {},
        },
      },
    },
    experimental: {
      // Use Node's built-in SQLite at build time (no native addon to compile).
      sqliteConnector: "native",
    },
  },

  mdc: {
    components: {
      // Render MathJax output as-is instead of resolving it as a Vue component.
      customElements: ["mjx-container", "mjx-assistive-mml"],
    },
  },

  colorMode: { classSuffix: "" },

  i18n: {
    locales: [
      {
        code: "en",
        file: "en.json",
      },
      {
        code: "fr",
        file: "fr.json",
      },
    ],
    defaultLocale: "en",
    strategy: "no_prefix",
    compilation: {
      strictMessage: false,
    },
  },

  compatibilityDate: "2025-07-15",

  // Nuxt Content v3 needs a SQLite database to answer queries on the server,
  // which is not available on the Azion runtime. The site is therefore fully
  // prerendered: every page is generated at build time and client-side
  // navigation queries a WASM SQLite copy of the content in the browser.
  nitro: {
    preset: require.resolve("@aziontech/presets/nuxt/ssg"),
    prerender: {
      routes: ["/"],
      crawlLinks: true,
    },
  },
});
