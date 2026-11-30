// Cloudflare Pages Function: descargas y miembros del Discord en vivo (los toma del panel).
export const onRequestGet = async (): Promise<Response> => {
  const upstream = await fetch("https://vres-studio.vercel.app/api/watch?public=1", {
    cf: { cacheTtl: 60, cacheEverything: true },
  } as RequestInit);
  return new Response(upstream.body, {
    status: upstream.status,
    headers: { "content-type": "application/json", "cache-control": "public, max-age=60" },
  });
};
