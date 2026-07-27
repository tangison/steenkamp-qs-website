import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/* ── Security Headers Middleware ─────────────────────────────
   Real HTTP headers (not ineffective meta tags).
   CSP, X-Frame-Options, HSTS, Referrer-Policy, Permissions-Policy.
   Demo site: noindex/nofollow already in metadata.
*/

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Content Security Policy — restrictive for demo, tighten further for production
  response.headers.set(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-eval'",  // Next.js requires unsafe-eval in dev
      "style-src 'self' 'unsafe-inline'",  // Tailwind requires unsafe-inline
      "img-src 'self' data: https:",
      "font-src 'self' https://fonts.gstatic.com",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ')
  );

  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  response.headers.set('X-DNS-Prefetch-Control', 'on');

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon\\.ico|brand/).*)'],
};
