import { Header } from '@/components/Header'
import { Wave } from '@/components/ui/Wave'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

export default function HomePage() {
  // #region agent log
  if (typeof process !== 'undefined') {
    const fs = require('fs');
    const path = require('path');
    const logPath = path.join(process.cwd(), '..', '.cursor', 'debug.log');
    try {
      const logEntry = JSON.stringify({location:'page.tsx:6',message:'HomePage rendering',data:{timestamp:Date.now()},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'E'}) + '\n';
      fs.appendFileSync(logPath, logEntry, 'utf8');
    } catch(e) {}
  }
  // #endregion
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-blue-600/10 to-indigo-600/10"></div>
        <div className="relative max-w-5xl mx-auto">
          <div className="mb-12">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center mb-8 shadow-xl shadow-purple-500/20">
              <svg
                className="w-14 h-14 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                />
              </svg>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight">
            Cap sur l'avenir :<br />
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Formez-vous en toute liberté
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Développez vos compétences et ouvrez la porte à des carrières et projets enrichissants.
          </p>
          
          <div className="flex justify-center gap-6 mb-16">
            <a href="#" className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-gray-700 hover:text-purple-600 transition-all hover:scale-110 hover:shadow-xl">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="#" className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-gray-700 hover:text-purple-600 transition-all hover:scale-110 hover:shadow-xl">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="#" className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-gray-700 hover:text-purple-600 transition-all hover:scale-110 hover:shadow-xl">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>
        </div>
      </section>

      <Wave className="relative" />

      {/* Nouvelles Formations Section */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Nouvelles formations
            </h2>
            <p className="text-xl text-gray-600 mb-3 italic max-w-3xl mx-auto leading-relaxed">
              "Certains veulent que ça arrive, d'autres aimeraient que ça arrive, et quelques-uns font en sorte que ça arrive."
            </p>
            <p className="text-gray-500 font-medium">— Michael Jordan</p>
          </div>
          
          <div className="text-center mb-16">
            <Link href="/formations">
              <Button size="lg" className="px-8 py-4 text-lg">Découvrir nos formations</Button>
            </Link>
          </div>

          {/* Formation Card - Placeholder */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 max-w-5xl mx-auto hover:shadow-2xl transition-shadow duration-300">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-2/5">
                <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 rounded-xl p-10 text-white h-72 flex items-center justify-center shadow-lg">
                  <div className="text-center">
                    <p className="text-lg font-bold mb-2 tracking-wide">LES OUTILS INDISPENSABLES DU MARKETING</p>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-3/5 flex flex-col justify-between">
                <div>
                  <div className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    339,90 €
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                    Créer, structurer, réussir : les indispensables de la création de projet
                  </h3>
                  <p className="text-gray-600 text-lg mb-6">Cours complet</p>
                </div>
                <Link href="/formations/1">
                  <Button className="w-full md:w-auto px-8">Voir la formation</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formateurs Section */}
      <section className="bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/90 via-indigo-600/90 to-blue-600/90"></div>
        <div className="relative max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
            Des formations conçues pour vous guider vers vos objectifs
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Formateur 1 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative h-72 bg-gradient-to-br from-orange-400 via-pink-500 to-red-500">
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-3xl md:text-4xl font-bold text-white uppercase mb-1">Alan</h3>
                  <h3 className="text-3xl md:text-4xl font-bold text-white uppercase">Touchard</h3>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-600 mb-6 text-sm uppercase tracking-wider font-semibold">ENTREPRENARIAT / ÉVÉNEMENTIEL</p>
                <Button variant="secondary" className="w-full py-3">Voir les formations</Button>
              </div>
            </div>

            {/* Formateur 2 */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative h-72 bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-600">
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-3xl md:text-4xl font-bold text-white uppercase mb-1">Thierry</h3>
                  <h3 className="text-3xl md:text-4xl font-bold text-white uppercase">Chaussinand</h3>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-600 mb-6 text-sm uppercase tracking-wider font-semibold">MARKETING</p>
                <Button variant="secondary" className="w-full py-3">Voir les formations</Button>
              </div>
            </div>
          </div>
        </div>
        
        <Wave className="absolute bottom-0 rotate-180" />
      </section>

      {/* Notre Mission Section */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm uppercase text-gray-500 mb-4 tracking-wider font-semibold">UNE ÉCOLE SANS FRONTIÈRES</p>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">Notre mission</h2>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                Nous sommes la boussole qui guide chaque apprenant vers ses objectifs. Que vous viviez sur une île ou que vous souhaitiez explorer de nouveaux savoirs, nos formateurs spécialisés vous ont transformé leurs compétences sous format de vidéo pour vous.
              </p>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 rounded-2xl p-12 h-96 flex items-center justify-center shadow-xl border border-purple-100">
                <div className="text-center">
                  <div className="w-28 h-28 mx-auto mb-6 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-purple-600 font-bold text-lg mb-2">Consultation privée</p>
                  <p className="text-green-600 font-semibold">✓ Paiement en ligne sécurisé</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
