import type { APIRoute } from 'astro';
import { ADMIN_TOKEN } from 'astro:env/server';

/**
 * On-demand revalidation for other systems: a CMS webhook, a pricing service, a deploy script.
 *
 * POST /api/revalidate
 * Authorization: Bearer <ADMIN_TOKEN>
 * { "tags": ["product:steel-bottle", "catalog"] }   or   { "path": "/products/steel-bottle" }
 */
export const POST: APIRoute = async ({ request, cache }) => {
  if (request.headers.get('authorization') !== `Bearer ${ADMIN_TOKEN}`) {
    return Response.json({ error: 'Send the admin token as a Bearer token.' }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as { tags?: unknown; path?: unknown } | null;
  const tags = Array.isArray(body?.tags) ? body.tags.filter((tag): tag is string => typeof tag === 'string') : [];
  const path = typeof body?.path === 'string' ? body.path : undefined;

  if (tags.length === 0 && !path) {
    return Response.json({ error: 'Send "tags" (an array of strings), "path" (a string), or both.' }, { status: 400 });
  }

  await cache.invalidate({ tags, path });
  return Response.json({ revalidated: true, tags, path: path ?? null, at: new Date().toISOString() });
};
