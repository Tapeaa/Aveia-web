'use client'

import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/Button'

interface Formation {
  id: string
  title: string
  description: string
  price: number
  image: string | null
  formateur: {
    name: string | null
  }
  videos: Array<{
    id: string
    title: string
    youtubeId: string
  }>
}

interface Purchase {
  id: string
  formation: Formation
  createdAt: string
}

export default function ClientDashboard() {
  const { data: session } = useSession()
  const [formations, setFormations] = useState<Formation[]>([])
  const [myFormations, setMyFormations] = useState<Purchase[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'catalogue' | 'mes-formations'>('catalogue')

  useEffect(() => {
    if (session) {
      fetchFormations()
      fetchMyFormations()
    }
  }, [session])

  const fetchFormations = async () => {
    try {
      const response = await fetch('/api/formations?published=true')
      if (response.ok) {
        const data = await response.json()
        setFormations(data)
      }
    } catch (error) {
      console.error('Erreur lors de la récupération des formations:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchMyFormations = async () => {
    try {
      const response = await fetch('/api/client/purchases')
      if (response.ok) {
        const data = await response.json()
        setMyFormations(data)
      }
    } catch (error) {
      console.error('Erreur lors de la récupération de mes formations:', error)
    }
  }

  if (!session || session.user.role !== 'CLIENT') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Accès non autorisé</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Espace Client
          </h1>
          <p className="text-gray-600">Bienvenue, {session.user.name}</p>
        </div>

        {/* Tabs */}
        <div className="mb-8 border-b">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('catalogue')}
              className={`px-4 py-2 font-medium transition-colors ${
                activeTab === 'catalogue'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Catalogue
            </button>
            <button
              onClick={() => setActiveTab('mes-formations')}
              className={`px-4 py-2 font-medium transition-colors ${
                activeTab === 'mes-formations'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Mes formations ({myFormations.length})
            </button>
          </div>
        </div>

        {loading ? (
          <p>Chargement...</p>
        ) : (
          <>
            {activeTab === 'catalogue' && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {formations.map((formation) => (
                  <div
                    key={formation.id}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                  >
                    {formation.image ? (
                      <img
                        src={formation.image}
                        alt={formation.title}
                        className="w-full h-48 object-cover"
                      />
                    ) : (
                      <div className="w-full h-48 bg-gradient-to-br from-blue-800 to-purple-800" />
                    )}
                    <div className="p-6">
                      <div className="text-blue-600 text-xl font-bold mb-2">
                        {formatPrice(formation.price)}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                        {formation.title}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">
                        {formation.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">
                          {formation.videos.length} leçons
                        </span>
                        <Link href={`/formations/${formation.id}`}>
                          <Button size="sm">Voir la formation</Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
                {formations.length === 0 && (
                  <div className="col-span-full text-center py-12 text-gray-500">
                    <p>Aucune formation disponible pour le moment.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'mes-formations' && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myFormations.map((purchase) => (
                  <div
                    key={purchase.id}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                  >
                    {purchase.formation.image ? (
                      <img
                        src={purchase.formation.image}
                        alt={purchase.formation.title}
                        className="w-full h-48 object-cover"
                      />
                    ) : (
                      <div className="w-full h-48 bg-gradient-to-br from-blue-800 to-purple-800" />
                    )}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {purchase.formation.title}
                      </h3>
                      <p className="text-sm text-gray-500 mb-4">
                        Par {purchase.formation.formateur.name || 'Formateur'}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">
                          {purchase.formation.videos.length} leçons
                        </span>
                        <Link href={`/client/formations/${purchase.formation.id}`}>
                          <Button size="sm">Accéder</Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
                {myFormations.length === 0 && (
                  <div className="col-span-full text-center py-12 text-gray-500">
                    <p>Vous n'avez pas encore acheté de formation.</p>
                    <Link href="/client" className="text-purple-600 hover:underline mt-4 inline-block">
                      Parcourir le catalogue
                    </Link>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
