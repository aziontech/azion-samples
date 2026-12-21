import type { APIRoute } from 'astro';

// An endpoint: it answers GET /api/hello?name=... with JSON.
export const GET: APIRoute = ({ url, locals }) => {
  const name = url.searchParams.get('name') ?? 'world';

  return Response.json({
    message: `Hello, ${name}!`,
    country: locals.azion.metadata.geoip_country_code ?? null,
    time: new Date().toISOString(),
  });
};

// And POST /api/hello with a JSON body.
export const POST: APIRoute = async ({ request }) => {
  const body = await request.json().catch(() => null);
  if (!body || typeof body.name !== 'string') {
    return Response.json({ error: 'Send a JSON body with a "name" string.' }, { status: 400 });
  }
  return Response.json({ message: `Hello, ${body.name}!` }, { status: 201 });
};
