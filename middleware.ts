import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Send non-canonical hosts (apex domain or plain http) to the canonical
 * https://www.multiwork.in URL with a 301 permanent redirect.
 */
export function middleware(request: NextRequest) {
  const host = (request.headers.get('host') || '').toLowerCase();
  const proto = (request.headers.get('x-forwarded-proto') || 'https').toLowerCase();
  const isLocal = host.startsWith('localhost') || host.startsWith('127.0.0.1');

  if (!isLocal && (host === 'multiwork.in' || proto === 'http')) {
    const url = request.nextUrl.clone();
    url.protocol = 'https';
    url.host = 'www.multiwork.in';
    url.port = '';
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
