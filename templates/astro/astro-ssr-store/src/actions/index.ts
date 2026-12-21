import { ActionError, defineAction } from 'astro:actions';
import { ADMIN_TOKEN } from 'astro:env/server';
import { z } from 'astro/zod';
import { countItems, MAX_QUANTITY, readCart, withQuantity } from '../lib/cart';
import { hasProduct } from '../lib/catalog';

// Actions are functions the browser calls on the server. The forms of this store post to them,
// so everything works without client-side JavaScript.
export const server = {
  cart: {
    add: defineAction({
      accept: 'form',
      input: z.object({
        slug: z.string(),
        quantity: z.coerce.number().int().min(1).max(MAX_QUANTITY).default(1),
      }),
      handler: async ({ slug, quantity }, context) => {
        if (!hasProduct(slug)) {
          throw new ActionError({ code: 'NOT_FOUND', message: 'That product is not in the catalog.' });
        }
        const cart = await readCart(context.session);
        const next = withQuantity(cart, slug, (cart[slug] ?? 0) + quantity);
        // Writing to the session creates it, and sets its cookie, on the first product added
        context.session?.set('cart', next);
        return { slug, items: countItems(next) };
      },
    }),

    update: defineAction({
      accept: 'form',
      input: z.object({
        slug: z.string(),
        quantity: z.coerce.number().int().min(0).max(MAX_QUANTITY),
      }),
      handler: async ({ slug, quantity }, context) => {
        const next = withQuantity(await readCart(context.session), slug, quantity);
        context.session?.set('cart', next);
        return { slug, items: countItems(next) };
      },
    }),

    clear: defineAction({
      accept: 'form',
      handler: async (_input, context) => {
        context.session?.set('cart', {});
        return { items: 0 };
      },
    }),
  },

  admin: {
    signIn: defineAction({
      accept: 'form',
      input: z.object({ token: z.string() }),
      handler: async ({ token }, context) => {
        if (token !== ADMIN_TOKEN) {
          throw new ActionError({ code: 'UNAUTHORIZED', message: 'That is not the admin token.' });
        }
        // A new session ID for the signed-in session: the one the browser had before is not reused
        await context.session?.regenerate();
        context.session?.set('admin', true);
        return { signedIn: true };
      },
    }),

    signOut: defineAction({
      accept: 'form',
      handler: async (_input, context) => {
        context.session?.destroy();
        return { signedIn: false };
      },
    }),

    /**
     * On-demand revalidation: drops cached pages before they expire.
     * `target` is a product slug, or `all` for every page that shows a product.
     */
    revalidate: defineAction({
      accept: 'form',
      input: z.object({ target: z.string() }),
      handler: async ({ target }, context) => {
        if (!(await context.session?.get('admin'))) {
          throw new ActionError({ code: 'UNAUTHORIZED', message: 'Sign in to revalidate.' });
        }
        if (target !== 'all' && !hasProduct(target)) {
          throw new ActionError({ code: 'NOT_FOUND', message: 'That product is not in the catalog.' });
        }
        // A product changed: its own page and the lists that show it are stale
        const tags = target === 'all' ? ['products'] : [`product:${target}`, 'catalog'];
        await context.cache.invalidate({ tags });
        return { tags, at: new Date().toISOString() };
      },
    }),
  },
};
