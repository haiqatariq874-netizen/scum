import type { APIContext } from 'astro';
import { defineMiddleware } from 'astro:middleware';
import { resolveCheckoutPathRedirect } from './config/checkout-redirects.mjs';
import { getLocaleFromPathname } from './i18n/utils';
import { CANONICAL_DOMAIN, isCanonicalProductionHost, isPreviewOrPlatformHost } from './config/canonical';
import { renderPreviewRobotsTxt } from '../scripts/robots-txt.mjs';

/** Host for middleware rules — avoid request.headers during static prerender (headers are undefined there). */
function resolveRequestHost(context: APIContext): string {
  const fromUrl = context.url.hostname;
  if (fromUrl && fromUrl !== 'localhost' && fromUrl !== '127.0.0.1') return fromUrl;
  if (import.meta.env.PROD && !import.meta.env.DEV) return CANONICAL_DOMAIN;
  return context.request.headers.get('host')?.split(':')[0] ?? fromUrl;
}

export const onRequest = defineMiddleware(async (context, next) => {
  const destination = resolveCheckoutPathRedirect(context.url.pathname);
  if (destination) return context.redirect(destination, 302);
  const requestHost = resolveRequestHost(context);
  const crawlerPath = context.url.pathname.replace(/\/+$/, '') || '/';
  if (isPreviewOrPlatformHost(requestHost) || (import.meta.env.DEV && !isCanonicalProductionHost(requestHost))) {
    if (crawlerPath === '/robots.txt') {
      return new Response(renderPreviewRobotsTxt(), {
        status: 200,
        headers: {
          'content-type': 'text/plain; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow',
        },
      });
    }
    if (crawlerPath === '/llms.txt' || /^\/sitemap[^/]*\.xml$/i.test(crawlerPath)) {
      return new Response('Not found', {
        status: 404,
        headers: {
          'content-type': 'text/plain; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow',
        },
      });
    }
  }
  const locale = getLocaleFromPathname(context.url.pathname);
  context.locals.locale = locale;
  const response = await next();
  const headers = new Headers(response.headers);
  const host = resolveRequestHost(context);
  if (!isCanonicalProductionHost(host)) {
    headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
});
