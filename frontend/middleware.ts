import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get('accessToken')?.value;

  // Public routes that don't require authentication
  const publicRoutes = ['/auth/login', '/auth/register'];
  const isPublicRoute = publicRoutes.some((route) => pathname.startsWith(route));

  // If accessing auth pages while logged in, redirect to appropriate dashboard
  if (isPublicRoute && accessToken) {
    // We can't determine role from token in middleware without decoding,
    // so redirect to a default route or let the app handle it
    return NextResponse.redirect(new URL('/customer/dashboard', request.url));
  }

  // Protected routes
  if (!isPublicRoute && !accessToken) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  // Role-based routing
  if (accessToken && pathname === '/') {
    // Default redirect - will be handled by RoleGuard in the app
    return NextResponse.redirect(new URL('/customer/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};


