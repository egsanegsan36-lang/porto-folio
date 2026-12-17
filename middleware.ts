import { NextResponse, type NextRequest } from 'next/server';

const LOCALE_PREFIX = /^\/(fa|en)(\/|$)/;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (LOCALE_PREFIX.test(pathname)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/fa${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|images|favicon.ico|robots.txt|sitemap.xml).*)'],
};
