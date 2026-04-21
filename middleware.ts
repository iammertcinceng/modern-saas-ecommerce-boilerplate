import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(request: NextRequest) {
  const token = await getToken({ 
    req: request,
    secret: process.env.NEXTAUTH_SECRET 
  });
  const { pathname } = request.nextUrl;

  // Skip middleware for API routes, static files, and public assets
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api/') ||
    pathname.includes('.') && !pathname.endsWith('.tsx')
  ) {
    return NextResponse.next();
  }

  // 1. Kullanıcı giriş yaptıysa /login sayfasına gidemez
  if (pathname === '/login') {
    if (token && token.role === 'USER') {
      return NextResponse.redirect(new URL('/', request.url));
    }
    // Admin should never reach /login, they get logged out when leaving /admin
    return NextResponse.next();
  }

  // 2. Admin login sayfasına gidince tüm sessionlar logout olmalı
  if (pathname === '/admin/login') {
    if (token) {
      // Force silent logout by redirecting to silent signout
      return NextResponse.redirect(new URL('/api/auth/signout-silent?callbackUrl=%2Fadmin%2Flogin', request.url));
    }
    return NextResponse.next();
  }

  // 3. Admin route'larına sadece admin erişebilir
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
    
    if (token.role !== 'ADMIN') {
      // Non-admin (USER) trying to access admin area - just redirect, NO logout
      return NextResponse.redirect(new URL('/', request.url));
    }
    
    // Admin is logged in and accessing admin routes - allow
    return NextResponse.next();
  }

  // 4. Admin root sayfalarında gezemez - admin route dışına çıkınca logout
  if (token && token.role === 'ADMIN' && !pathname.startsWith('/admin') && !pathname.startsWith('/api/auth')) {
    // Admin is trying to access non-admin pages - silent logout and redirect
    return NextResponse.redirect(new URL('/api/auth/signout-silent?callbackUrl=%2F', request.url));
  }

  // 5. User protected routes (profile, checkout only - cart is public for guest users)
  const userProtectedPaths = ['/profile', '/checkout'];
  const isUserProtectedPath = userProtectedPaths.some(path => pathname.startsWith(path));
  
  if (isUserProtectedPath && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // 6. Prevent users from accessing admin-only API routes
  if (pathname.startsWith('/api/admin') && (!token || token.role !== 'ADMIN')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public folder)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.gif$|.*\\.svg$).*)',
  ],
};
