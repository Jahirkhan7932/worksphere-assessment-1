import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { roleRoutes, UserRole } from './lib/roles';

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // 1. Allow public paths
  if (pathname.startsWith('/login') || pathname === '/') {
    return NextResponse.next();
  }

  // 2. Read role from cookie (placeholder for now, replaced in Assessment 04)
  const role = request.cookies.get('user_role')?.value as UserRole | undefined;

  // 3. No role -> redirect to login
  if (!role) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // 4. Check if the role is allowed to access this path
  const allowedPrefixes = roleRoutes[role] || [];
  const hasAccess = allowedPrefixes.some((prefix) => pathname.startsWith(prefix));

  // 5. If not allowed -> redirect to their default page
  if (!hasAccess) {
    const defaultPath = allowedPrefixes[0] || '/login';
    return NextResponse.redirect(new URL(defaultPath, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};