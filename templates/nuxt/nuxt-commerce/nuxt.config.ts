import { createRequire } from 'module'

const require = createRequire(import.meta.url)

export default defineNuxtConfig({
  modules: [
    '@nuxt/scripts',
    '@nuxt/ui',
    '@nuxt/eslint',
    [
      '@nuxt/image',
      {
        domains: ['cdn.shopify.com'],
      },
    ],
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    'nuxt-og-image',
    'nuxt-lazy-hydrate',
  ],

  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        { rel: 'icon', href: '/logo.svg', type: 'image/svg+xml' },
        { rel: 'preconnect', href: 'https://graphql.myshopify.com' },
      ],
    },
  },

  css: ['~/assets/css/main.css'],

  site: {
    url: 'https://www.nuxt-commerce.dev',
  },

  colorMode: {
    preference: 'dark',
  },

  runtimeConfig: {
    public: {
      siteUrl: 'https://www.nuxt-commerce.dev',
    },
  },

  routeRules: {
    '/**': {
      isr: process.env.NODE_ENV === 'development' ? false : 60,
    },
  },

  experimental: {
    viewTransition: true,
  },

  compatibilityDate: '2025-07-15',
  nitro: {
    preset: require.resolve('@aziontech/presets/nuxt/ssr'),
  },

  hooks: {
    // The Azion preset loads `.wasm` imports itself (copies them to storage and
    // fetches them via `file:///`). nuxt-og-image turns on Nitro's unwasm plugin,
    // which then re-processes the Azion stub as if it were a WASM binary and
    // breaks it. Let the Azion preset be the only WASM handler in builds.
    'nitro:init'(nitro) {
      nitro.hooks.hook('rollup:before', (nitro, rollupConfig) => {
        if (!nitro.options.dev && Array.isArray(rollupConfig.plugins)) {
          rollupConfig.plugins = rollupConfig.plugins.filter(plugin => !(plugin && typeof plugin === 'object' && 'name' in plugin && plugin.name === 'unwasm'))
        }
      })
    },
  },

  eslint: {
    config: {
      stylistic: {
        quotes: 'single',
      },
    },
  },

  icon: {
    // We have to add icons to the client bundle because otherwise the icons do not appear sometimes on client side navigation.
    clientBundle: {
      scan: true,
      includeCustomCollections: true,
      sizeLimitKb: 256,
    },
  },
  ogImage: {
    compatibility: {
      // The Azion preset is not known by nuxt-og-image, so declare an edge-compatible runtime explicitly.
      runtime: {
        browser: false,
        resvg: 'wasm',
        satori: 'node',
        takumi: false,
        sharp: false,
        emoji: 'fetch',
        fetch: 'web',
      },
    },
  },

  sitemap: {
    sources: ['/api/__sitemap__/urls'],
  },
})
