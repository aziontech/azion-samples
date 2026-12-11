import { defineMiddleware } from 'astro:middleware';

/**
 * Runs for every request the function renders. A page answered from the route cache does not get here:
 * the cache answers before the middleware runs, with the headers of the render it stored.
 * So on a cache hit, `Server-Timing` is the time of that earlier render.
 */
export const onRequest = defineMiddleware(async (context, next) => {
  const started = performance.now();
  const { pathname } = context.url;

  // The admin area needs the session flag set by the sign-in action.
  // Only these paths read the session, so the cached pages of the store stay free of cookies.
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    if (!(await context.session?.get('admin'))) {
      return context.redirect('/admin/login');
    }
  }

  const response = await next();
  response.headers.set('Server-Timing', `render;dur=${Math.round(performance.now() - started)}`);
  return response;
});
