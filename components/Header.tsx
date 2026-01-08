'use client'

import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { Button } from './ui/Button'
import { useState, useEffect } from 'react'

export function Header() {
  const [mounted, setMounted] = useState(false)
  const { data: session, status } = useSession({ required: false })
  
  // #region agent log
  useEffect(() => {
    if (typeof window !== 'undefined') {
      fetch('http://127.0.0.1:7243/ingest/ffeece5a-180f-4e4e-a887-8c20989fc0f1',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Header.tsx:useEffect',message:'Header mounted',data:{status},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
      setMounted(true);
    }
  }, [status]);
  // #endregion

  // Ne pas bloquer le rendu initial
  if (!mounted) {
    return (
      <header className="w-full px-8 py-6 flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-gray-100 absolute top-0 z-50 shadow-sm">
        <Link href="/" className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          AVEIA
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/mission" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
            Notre mission
          </Link>
          <Link href="/login">
            <Button variant="secondary" size="sm" className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
              Se Connecter
            </Button>
          </Link>
        </div>
      </header>
    )
  }

  return (
    <header className="w-full px-8 py-6 flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-gray-100 absolute top-0 z-50 shadow-sm">
      <Link href="/" className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
        AVEIA
      </Link>
      
      <div className="flex items-center gap-6">
        <Link href="/mission" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
          Notre mission
        </Link>
        {status === 'loading' ? (
          <div className="w-24 h-10 bg-gray-200 rounded-lg animate-pulse" />
        ) : session ? (
          <>
            <Link
              href={
                session.user.role === 'FORMATEUR'
                  ? '/formateur'
                  : session.user.role === 'ADMIN'
                  ? '/admin'
                  : '/client'
              }
              className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
            >
              Mon espace
            </Link>
            <Button
              variant="outline"
              size="sm"
              onClick={() => signOut()}
              className="border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              Déconnexion
            </Button>
          </>
        ) : (
          <>
            <Link href="/coaching" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
              Coaching privé
            </Link>
            <Link href="/login">
              <Button variant="secondary" size="sm" className="bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg transition-shadow">
                Se Connecter
              </Button>
            </Link>
          </>
        )}
      </div>
    </header>
  )
}
