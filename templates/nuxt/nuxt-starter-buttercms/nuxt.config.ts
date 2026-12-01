import { defineNuxtConfig } from "nuxt/config";

// https://nuxt.com/docs/api/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  runtimeConfig: {
    public: {
      API_KEY: process.env.NUXT_ENV_BUTTER_API_TOKEN,
      PREVIEW: process.env.NUXT_ENV_BUTTER_PREVIEW ?? "true",
    },
  },
  css: [
    "~/assets/css/bootstrap.min.css",
    "~/assets/css/main.css",
    "~/assets/css/lineicons.css",
    "~/assets/css/tiny-slider.css",
  ],
  vite: {
    optimizeDeps: {
      exclude: ["app/plugins/ButterCMS.ts"],
    },
  },
});
