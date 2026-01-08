'use client'

import { SessionProvider as NextAuthSessionProvider } from 'next-auth/react'
import { useEffect } from 'react'

export function SessionProvider({ children }: { children: React.ReactNode }) {
  // #region agent log
  useEffect(() => {
    if (typeof window !== 'undefined') {
      fetch('http://127.0.0.1:7243/ingest/ffeece5a-180f-4e4e-a887-8c20989fc0f1',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'SessionProvider.tsx:8',message:'SessionProvider mounting',data:{timestamp:Date.now()},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'D'})}).catch(()=>{});
    }
  }, []);
  // #endregion
  return <NextAuthSessionProvider>{children}</NextAuthSessionProvider>
}
