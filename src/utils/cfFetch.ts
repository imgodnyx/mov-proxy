export async function cfFetch(
  url: string,
  init: RequestInit = {},
): Promise<Response> {
  const bypassBase = process.env.CF_BYPASS_URL;
  if (!bypassBase) return fetch(url, init);

  const parsed = new URL(url);
  const mirroredUrl = `${bypassBase}${parsed.pathname}${parsed.search}`;
  const headers = new Headers(init.headers as HeadersInit | undefined);
  headers.set('x-hostname', parsed.hostname);

  return fetch(mirroredUrl, { ...init, headers });
}
