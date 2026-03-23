import { NextRequest, NextResponse } from 'next/server';

const ACCESS_TOKEN_KEY = 'club55_access_token';
const ROLE_KEY = 'club55_role';

const protectedPaths = [
  '/dashboard',
  '/profile',
  '/calendar',
  '/agenda',
  '/notifications',
  '/providers/dashboard',
  '/admin',
];

const authPaths = ['/auth/login', '/auth/register'];

function isProtectedPath(pathname: string) {
  return protectedPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(ACCESS_TOKEN_KEY)?.value;
  const role = request.cookies.get(ROLE_KEY)?.value;

  if (authPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`)) && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  if (!isProtectedPath(pathname)) {
    return NextResponse.next();
  }

  if (!token) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  if (pathname.startsWith('/admin') && role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/access-denied', request.url));
  }

  if (pathname.startsWith('/providers') && role !== 'PROVIDER' && role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/access-denied', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
