import { NextRequest, NextResponse } from 'next/server'

const authRoutes = ['/login', '/register']

const protectedPrefixes = [
  '/dashboard',
  '/notifications',
  '/post-cargo',
  '/my-freights',
  '/my-bids',
  '/vehicles',
  '/admin',
]

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get('logist_access_token')?.value

  const isAuthRoute = authRoutes.includes(pathname)
  const isProtectedRoute = protectedPrefixes.some((prefix) =>
    pathname.startsWith(prefix),
  )

  if (!token && isProtectedRoute) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  if (token && isAuthRoute) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next|favicon.ico|.*\\..*).*)'],
}