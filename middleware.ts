import { NextResponse, type NextRequest } from 'next/server';

/**
 * Serve the English tree at `/` without changing the URL. `/id` is a real
 * route; `/en` is an internal rendering path that permanently redirects to `/`
 * via `next.config.mjs`. The matcher only covers `/`, so this cannot loop on
 * `/en`.
 */
export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === '/') {
    const url = request.nextUrl.clone();
    url.pathname = '/en';
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/'],
};
