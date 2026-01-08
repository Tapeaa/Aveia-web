import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

// #region agent log
const logDebug = (location: string, message: string, data: any, hypothesisId: string) => {
  // Edge Runtime compatible: utiliser fetch au lieu de fs
  try {
    fetch('http://127.0.0.1:7243/ingest/ffeece5a-180f-4e4e-a887-8c20989fc0f1', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({location,message,data:{...data,timestamp:Date.now()},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId})
    }).catch(() => {});
  } catch(e) {}
};
// #endregion

export default withAuth(
  function middleware(req) {
    // #region agent log
    logDebug('middleware.ts:middleware', 'Middleware executing', {path:req.nextUrl.pathname}, 'C');
    // #endregion
    const token = req.nextauth.token
    const path = req.nextUrl.pathname
    // #region agent log
    logDebug('middleware.ts:middleware', 'Middleware token check', {hasToken:!!token,path}, 'C');
    // #endregion

    // Redirection selon le rôle
    if (token) {
      if (path.startsWith('/formateur') && token.role !== 'FORMATEUR') {
        return NextResponse.redirect(new URL('/client', req.url))
      }
      if (path.startsWith('/client') && token.role !== 'CLIENT') {
        return NextResponse.redirect(new URL('/formateur', req.url))
      }
      if (path.startsWith('/admin') && token.role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/', req.url))
      }
    }

    // #region agent log
    logDebug('middleware.ts:middleware', 'Middleware returning', {path}, 'C');
    // #endregion
    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const path = req.nextUrl.pathname
        // #region agent log
        logDebug('middleware.ts:authorized', 'Authorized callback', {path,hasToken:!!token}, 'C');
        // #endregion
        
        // Routes publiques
        if (path === '/' || path.startsWith('/formations') || path.startsWith('/mission') || path.startsWith('/api') || path.startsWith('/login') || path.startsWith('/register')) {
          return true
        }
        
        // Routes protégées nécessitent un token
        return !!token
      },
    },
  }
)

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
