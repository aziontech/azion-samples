# Astro SSR Starter

The **Astro SSR Starter** template is a minimal Astro project that renders pages on demand (SSR) in an Azion Function, with the [Azion adapter for Astro](https://github.com/aziontech/lib/blob/main/packages/presets/docs/astro-adapter.md), from `@aziontech/presets`.

It has one page of each kind, so you can see how they are deployed:

| Route        | File                      | How it is served                                           |
| ------------ | ------------------------- | ---------------------------------------------------------- |
| `/`          | `src/pages/index.astro`   | Rendered by the function for every request                 |
| `/about`     | `src/pages/about.astro`   | Prerendered at build time and read from Object Storage     |
| `/api/hello` | `src/pages/api/hello.ts`  | Endpoint that answers `GET` and `POST` with JSON           |
| `/_astro/*`  | Build output              | Delivered from Object Storage through the edge cache       |

This template uses Astro version `7.5`.

---

## Requirements

Before using this template, you need to:

- Have a [GitHub account](https://github.com/signup).
  - Every push will be deployed automatically to the main branch in this repository to keep your project updated.

> **Note**: this template uses [Functions](https://www.azion.com/en/documentation/products/build/applications/functions/) and [Object Storage](https://www.azion.com/en/documentation/products/store/object-storage/), and it could generate usage-related costs. Check the [pricing page](https://www.azion.com/en/pricing/) for more information.

---

## Deploy your own

Deploy your own Astro project with Azion.

[![Deploy Button](https://www.azion.com/button.svg)](https://console.azion.com/create/astro/astro-ssr-starter 'Deploy with Azion')

For a more detailed step-by-step, check the [documentation](https://www.azion.com/en/documentation/products/use-a-template-via-azion-console/).

---

## Run it locally

Install the dependencies and start the Astro dev server:

```bash
npm install
```

```bash
npm run dev
```

`astro dev` runs in Node.js. To run the built project in the local Azion runtime, use the [Azion CLI](https://www.azion.com/en/documentation/products/azion-cli/overview/):

```bash
azion dev
```

## Deploy with the Azion CLI

```bash
azion link
```

```bash
azion deploy
```

Choose the **Astro** preset in `azion link`. The preset finds the adapter in `astro.config.mjs` and deploys the project in SSR mode.

## The Azion runtime in your code

`Astro.locals.azion` is available in pages, endpoints and middleware:

| Property   | Content                                                              |
| ---------- | -------------------------------------------------------------------- |
| `env`      | Environment of the function                                          |
| `ctx`      | Execution context, with `waitUntil(promise)`                         |
| `metadata` | Request data set by Azion: GeoIP, TLS and the address of the client  |

In `astro dev` and `azion dev`, `metadata` is empty.
