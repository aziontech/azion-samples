// The local Azion runtime (`azion dev`, built on @edge-runtime/vm) replaces
// `globalThis.Object` with a Proxy, so `({}).constructor === Object` is false.
// unhead v3 relies on that check to unwrap Vue refs in head entries, so SSR
// crashes with "Converting circular structure to JSON". Restore the real
// constructor; this is a no-op in runtimes that do not wrap `Object`.
const RealObject = ({}).constructor as ObjectConstructor

if (globalThis.Object !== RealObject) {
  globalThis.Object = RealObject
}

export default defineNitroPlugin(() => {})
