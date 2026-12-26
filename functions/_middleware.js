/**
 * Cloudflare Pages Middleware
 *
 * Permanently redirects *.pages.dev GET/HEAD page requests to https://saajvan.com
 * to prevent duplicate content indexing while keeping local dev untouched.
 */
export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);

  if (
    url.hostname.endsWith('.pages.dev') &&
    (request.method === 'GET' || request.method === 'HEAD') &&
    !url.pathname.startsWith('/api/')
  ) {
    const target = new URL(url.pathname + url.search, 'https://saajvan.com');
    return Response.redirect(target.toString(), 301);
  }

  return next();
}
