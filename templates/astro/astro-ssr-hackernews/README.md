# Astro SSR Hacker News

The **Astro SSR Hacker News** template is a Hacker News client rendered on demand (SSR) in an Azion Function, with the [Azion adapter for Astro](https://github.com/aziontech/lib/blob/main/packages/presets/docs/astro-adapter.md), from `@aziontech/presets`.

It is the [Hacker News example](https://github.com/withastro/astro/tree/main/examples/hackernews) of the Astro repository, with two changes: the adapter is the Azion one, and the pages go through Astro's route cache.

This template uses Astro version `7.5`.

> **Note**: this is a community template. Third-party or external developers created it, and Azion only enables the deployment in the Azion Web Platform. Azion doesn't provide maintenance or support for the content itself but can assist you with any queries or issues you may encounter while deploying this template or using the platform.
>
> Join the Azion communities at [GitHub](https://github.com/aziontech) and [Discord](https://discord.com/channels/1112754829878624390/1113104727979348008) to learn, seek advice, and stay updated on trends.

---

## Requirements

Before using this template, you need to:

- Have a [GitHub account](https://github.com/signup).
  - Every push will be deployed automatically to the main branch in this repository to keep your project updated.

> **Note**: this template uses [Functions](https://www.azion.com/en/documentation/products/build/applications/functions/) and [Object Storage](https://www.azion.com/en/documentation/products/store/object-storage/), and it could generate usage-related costs. Check the [pricing page](https://www.azion.com/en/pricing/) for more information.

---

## Deploy your own

Deploy your own Astro project with Azion.

[![Deploy Button](https://www.azion.com/button.svg)](https://console.azion.com/create/astro/astro-ssr-hackernews 'Deploy with Azion')

For a more detailed step-by-step, check the [documentation](https://www.azion.com/en/documentation/products/use-a-template-via-azion-console/).

---

## How it works

Every page calls a public Hacker News API before it renders:

| Route           | File                             | Data                               |
| --------------- | -------------------------------- | ---------------------------------- |
| `/`, `/new`, `/show`, `/ask`, `/job` | `src/pages/[...stories].astro` | A page of stories, with `?page=` |
| `/stories/[id]` | `src/pages/stories/[id].astro`   | A story and its comments           |
| `/users/[id]`   | `src/pages/users/[id].astro`     | A user profile                     |

The API calls are in `src/lib/api.ts`.

### Route cache

Rendering a page costs one request to the API. `astro.config.mjs` sets a cache rule for each kind of page:

| Route           | Fresh for (`maxAge`) | Served stale while it is rendered again (`swr`) |
| --------------- | -------------------- | ----------------------------------------------- |
| Story lists     | 60 seconds           | 5 minutes                                       |
| A story         | 2 minutes            | 10 minutes                                      |
| A user profile  | 10 minutes           | 1 hour                                          |

The response header `X-Astro-Cache` tells what happened to a request:

- `MISS`: the page was rendered for this request and stored.
- `HIT`: the stored page was sent. The API was not called.
- `STALE`: the stored page was sent, and a new one is being rendered in the background.

The cache provider is `objectStorageCache()`, from the adapter. It keeps the pages in the memory of the function and in the Object Storage bucket of the project, so a page rendered once is reused by every instance of the function. The bucket needs `workloadsAccess: 'read_write'` in `azion.config`, which the Azion CLI sets when it creates the file for this project.

To cache in memory only, with no write to the bucket, use `memoryCache()` from `astro/config` instead.

## Run it locally

```bash
npm install
```

```bash
npm run dev
```

`astro dev` does not cache. To see the cache working, run the built project in the local Azion runtime with the [Azion CLI](https://www.azion.com/en/documentation/products/azion-cli/overview/):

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

## License

The original example is part of [Astro](https://github.com/withastro/astro), under the MIT License.
