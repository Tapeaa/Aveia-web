import { Header } from '@/components/Header'
import { Wave } from '@/components/ui/Wave'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function MissionPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-red-900">
      <Header />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Link href="/formations/1">
              <Button size="lg" className="mb-8">Voir La Formation</Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <p className="text-sm uppercase text-white/70 mb-2">UNE ÉCOLE SANS FRONTIÈRES</p>
              <h1 className="text-5xl font-bold text-white mb-6">Notre mission</h1>
              <p className="text-lg text-white/90 leading-relaxed">
                Nous sommes la boussole qui guide chaque apprenant vers ses objectifs. Que vous viviez sur une île ou que vous souhaitiez explorer de nouveaux savoirs, nos formateurs spécialisés vous ont transformé leurs compétences sous format de vidéo pour vous.
              </p>
            </div>
            
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
                <div className="space-y-6">
                  <div className="bg-purple-600/20 rounded-lg p-4">
                    <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <p className="text-white font-semibold">Consultation privée</p>
                    <p className="text-green-300 mt-2">✓ Paiement en ligne</p>
                  </div>
                  
                  <div className="bg-blue-600/20 rounded-lg p-4">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <p className="text-white font-semibold">Formations interactives</p>
                    <p className="text-white/70 text-sm mt-2">Apprenez à votre rythme</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Wave />
    </div>
  )
}
