# Node.js APIs

One minimal edge function per Node.js API supported by the Azion runtime (`node:buffer`, `node:crypto`,
`node:fs`, ...). Each folder has an `index.js` that answers on `/` using the API.

Build and run one with the [Azion Bundler](https://github.com/aziontech/bundler):

```bash
cd samples/nodejs-apis/path
npx @aziontech/bundler build --preset javascript --entry index.js
npx @aziontech/bundler dev
```

The Bundler runs its Node.js APIs tests against these folders.
