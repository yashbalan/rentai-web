import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/admin')) {
    const auth = request.headers.get('authorization')

    if (!auth || !auth.startsWith('Basic ')) {
      return new NextResponse('Authentication required', {
        status: 401,
        headers: { 'WWW-Authenticate': 'Basic realm="RentAI Admin"' },
      })
    }

    const encoded = auth.slice(6)
    const decoded = Buffer.from(encoded, 'base64').toString('utf-8')
    const colonIdx = decoded.indexOf(':')
    const username = decoded.slice(0, colonIdx)
    const password = decoded.slice(colonIdx + 1)

    const validUser = process.env.ADMIN_USER ?? 'admin'
    const validPass = process.env.ADMIN_PASSWORD ?? 'rentai-admin'

    if (username !== validUser || password !== validPass) {
      return new NextResponse('Invalid credentials', {
        status: 401,
        headers: { 'WWW-Authenticate': 'Basic realm="RentAI Admin"' },
      })
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/admin/:path*',
}
