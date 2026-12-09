import { NextResponse, type NextRequest } from 'next/server'

// Levanta vive en levanta.saulgonzalez.pro dentro de este mismo proyecto.
// - En el host de Levanta: "/" muestra app/levanta; /tools/* se sirve igual.
// - En el host principal: /tools/* y /levanta redirigen al subdominio SOLO cuando
//   LEVANTA_REDIRECT=1 (encender después de que el DNS del subdominio esté vivo).
const LEVANTA_HOST = 'levanta.saulgonzalez.pro'

export function middleware(req: NextRequest) {
  const host = (req.headers.get('host') || '').toLowerCase().split(':')[0]
  const { pathname, search } = req.nextUrl
  const isLevanta = host === LEVANTA_HOST || host.startsWith('levanta.')

  if (isLevanta) {
    if (pathname === '/') return NextResponse.rewrite(new URL('/levanta', req.url))
    return NextResponse.next()
  }

  if (process.env.LEVANTA_REDIRECT === '1' && (pathname === '/levanta' || pathname.startsWith('/tools'))) {
    const dest = pathname === '/levanta' ? '/' : pathname
    return NextResponse.redirect(`https://${LEVANTA_HOST}${dest}${search}`, 308)
  }
  return NextResponse.next()
}

export const config = { matcher: ['/', '/levanta', '/tools/:path*'] }
