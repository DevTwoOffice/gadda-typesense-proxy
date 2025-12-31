export async function onRequest(context) {
  const { request, env, params } = context;

  const targetBase = env.TYPESENSE_HOST;
  const apiKey = env.TYPESENSE_API_KEY;

  if (!targetBase || !apiKey) {
    return new Response("Missing env vars", { status: 500 });
  }

  const url = new URL(request.url);
  const path = params.path || "";
  const targetUrl = `${targetBase}/${path}${url.search}`;

  const headers = new Headers(request.headers);
  headers.set("X-TYPESENSE-API-KEY", apiKey);
  headers.delete("host");

  const response = await fetch(targetUrl, {
    method: request.method,
    headers,
    body: request.method === "GET" || request.method === "HEAD"
      ? null
      : request.body
  });

  return response;
}
