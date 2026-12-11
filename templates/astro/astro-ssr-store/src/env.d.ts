type AzionLocals = import('@aziontech/presets/astro').AzionLocals;

declare namespace App {
  interface Locals extends AzionLocals {}

  interface SessionData {
    /** Quantity of each product in the cart, by product slug. */
    cart: Record<string, number>;
    /** Set by the admin sign-in. */
    admin: boolean;
  }
}
