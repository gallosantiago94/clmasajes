const backend = 'https://espacio-de-masajes-vista.jovialbush256.chatgpt.site';

export default async function masajesApi(request) {
  const incoming = new URL(request.url);
  const origin = request.headers.get('origin');
  const read = request.method === 'GET' || request.method === 'HEAD';
  if (!read && (
    (origin && origin !== incoming.origin) ||
    request.headers.get('sec-fetch-site') === 'cross-site'
  )) {
    return Response.json({ message: 'Este pedido tiene que salir de la web.' }, { status: 403 });
  }

  const target = new URL(backend);
  target.pathname = incoming.pathname;
  target.search = incoming.search;
  const headers = new Headers();
  for (const name of ['accept', 'content-type', 'prefer']) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  const adminCookie = request.headers.get('cookie')?.split(';')
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith('__Host-masajes-admin='));
  if (adminCookie) headers.set('cookie', adminCookie);
  if (!read) headers.set('origin', target.origin);

  try {
    const response = await fetch(target, {
      method: request.method,
      headers,
      body: read ? undefined : request.body,
      redirect: 'manual',
    });
    const responseHeaders = new Headers(response.headers);
    responseHeaders.delete('content-encoding');
    responseHeaders.delete('content-length');
    return new Response(response.body, {
      status: response.status,
      headers: responseHeaders,
    });
  } catch {
    return Response.json({ message: 'El servicio no está disponible en este momento.' }, { status: 502 });
  }
}
