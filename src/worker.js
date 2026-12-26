// Sirve la app (carpeta public) y un pasarela mínima /px para leer catálogos abiertos
// y descargar EPUB de dominio público sin problemas de CORS. Solo admite estos sitios.
const HOSTS = /(^|\.)(gutenberg\.org|gutendex\.com|archive\.org|openlibrary\.org)$/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/px') return env.ASSETS.fetch(request);

    if (request.method !== 'GET') return new Response('Método no permitido', { status: 405 });
    const site = request.headers.get('sec-fetch-site');
    if (site && site !== 'same-origin') return new Response('Solo para la app', { status: 403 });

    let target;
    try { target = new URL(url.searchParams.get('u')); } catch { return new Response('URL no válida', { status: 400 }); }
    if (target.protocol !== 'https:' || !HOSTS.test(target.hostname)) return new Response('Sitio no permitido', { status: 403 });

    const upstream = await fetch(target.toString(), {
      headers: { 'User-Agent': 'DosMinutos/1.0 (app personal de lectura)' },
      redirect: 'follow',
      cf: { cacheTtl: 3600, cacheEverything: true },
    });
    return new Response(upstream.body, {
      status: upstream.status,
      headers: {
        'content-type': upstream.headers.get('content-type') || 'application/octet-stream',
        'cache-control': 'private, max-age=600',
      },
    });
  },
};
