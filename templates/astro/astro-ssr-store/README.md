# Astro SSR Store

The **Astro SSR Store** template is a storefront rendered on demand (SSR) in an Azion Function, with the [Azion adapter for Astro](https://github.com/aziontech/lib/blob/main/packages/presets/docs/astro-adapter.md), from `@aziontech/presets`.

It is a demo of the server features of Astro working together on Azion:

- **Route cache:** pages cached by rule, with stale-while-revalidate.
- **On-demand revalidation:** cached pages dropped by tag, from an admin page or from a webhook.
- **Sessions:** a cart kept on the server.
- **Actions:** forms that work without client-side JavaScript.
- **Server islands:** per-visitor content inside pages that are cached for everyone.
- **Streaming, middleware, a prerendered page and an image optimized at build time.**

The catalog is in the project itself, so the template needs no database and no external service.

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

[![Deploy Button](https://www.azion.com/button.svg)](https://console.azion.com/create/astro/astro-ssr-store 'Deploy with Azion')

For a more detailed step-by-step, check the [documentation](https://www.azion.com/en/documentation/products/use-a-template-via-azion-console/).

---

## What to try

The store sells nothing. Its prices change on their own every 30 seconds, which makes the cache easy to see.

1. Open a product and reload it. The **Rendered at** box keeps its time, and the response has the header `X-Astro-Cache: HIT`.
2. Add the product to the cart. The cart page is never cached and shows the price of that moment, which may differ from the cached product page.
3. Go back to a product. The cart count in the header is right, although the page came from the cache: the count is a server island.
4. Open `/admin`, sign in with the token `azion-demo` and revalidate the product. Its next view is rendered again.

## Routes

| Route                | File                               | Rendering                                                          |
| -------------------- | ---------------------------------- | ------------------------------------------------------------------ |
| `/`                  | `src/pages/index.astro`            | On demand, cached for 60 s by `routeRules`                         |
| `/products/[slug]`   | `src/pages/products/[slug].astro`  | On demand, cached for 60 s by `Astro.cache.set()` in the page      |
| `/cart`              | `src/pages/cart.astro`             | On demand, never cached                                            |
| `/admin`             | `src/pages/admin/index.astro`      | On demand, behind the sign-in in `src/middleware.ts`               |
| `/api/products.json` | `src/pages/api/products.json.ts`   | Endpoint, cached for 60 s by `routeRules`                          |
| `/api/revalidate`    | `src/pages/api/revalidate.ts`      | Endpoint for webhooks                                              |
| `/about`             | `src/pages/about.astro`            | Prerendered at build time, with an image optimized by Sharp        |

## Route cache and revalidation

A cache rule says how long a rendered page is reused:

- `maxAge`: seconds the page is served as it is.
- `swr`: seconds after that in which the page is still served, while a new one is rendered in the background.
- `tags`: names used to drop the page before it expires.

The rules of this store:

| Page               | `maxAge` | `swr`  | Tags                           | Where the rule is                  |
| ------------------ | -------- | ------ | ------------------------------ | ---------------------------------- |
| Catalog and JSON   | 60 s     | 5 min  | `products`, `catalog`          | `routeRules` in `astro.config.mjs` |
| A product          | 60 s     | 10 min | `products`, `product:<slug>`   | `Astro.cache.set()` in the page    |

The response header `X-Astro-Cache` is `MISS` when the page was rendered for the request, `HIT` when it came from the cache and `STALE` when an expired copy was served while a new one is rendered.

Revalidation drops cached pages by tag:

| What changed    | Tags to invalidate            | Pages rendered again                     |
| --------------- | ----------------------------- | ---------------------------------------- |
| One product     | `product:<slug>`, `catalog`   | That product, the catalog and the JSON   |
| Everything      | `products`                    | Every page that shows a product          |

There are two ways to do it:

- **Admin page:** `/admin` has a button per product. It calls the `admin.revalidate` action, in `src/actions/index.ts`.
- **Webhook:** another system sends a request to `/api/revalidate`.

```bash
curl -X POST https://your-domain.example/api/revalidate \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"tags": ["product:steel-bottle", "catalog"]}'
```

The cache provider is `objectStorageCache()`, from the adapter. It keeps the pages in the memory of the function and in the Object Storage bucket of the project. An invalidation takes effect at once in the function instance that ran it, and within about 10 seconds in the others.

A page that sets a cookie is not cached. That is why the cached pages of this store never touch the session, and the cart count is a server island.

## Sessions and the cart

The cart is in `Astro.session`, stored in the Object Storage bucket with `objectStorageSession()`. The browser holds two cookies, `astro-session` and `astro-session-rev`, and no cart data.

A response that changes the session waits for the write to Object Storage, which can take up to a second or two. Reading the session does not write.

## Admin token

`/admin` and `/api/revalidate` use the `ADMIN_TOKEN` environment variable, declared in `astro.config.mjs` with `astro:env`. Until you set it, the token is `azion-demo`.

Set your own value before you use this template for anything real. With the default token, anyone can drop the cache of your store.

## Bucket access

Sessions and the route cache write to the bucket, so the storage in `azion.config` needs `workloadsAccess: 'read_write'`. The Azion CLI sets it when it creates `azion.config` for this project. If your `azion.config` is older and has `read_only`, the build stops and tells you to change it.

## Run it locally

```bash
npm install
```

```bash
npm run dev
```

`astro dev` does not cache, and it keeps sessions in memory. To see the cache working, run the built project in the local Azion runtime with the [Azion CLI](https://www.azion.com/en/documentation/products/azion-cli/overview/):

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

Choose the **Astro** preset in `azion link`.
