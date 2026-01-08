'use client'

import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

interface Stats {
  totalRevenue: number
  totalSales: number
  totalViews: number
  totalFormations: number
  formations: Array<{
    id: string
    title: string
    price: number
    sales: number
    revenue: number
    views: number
  }>
}

export default function FormateurDashboard() {
  const { data: session } = useSession()
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)
  const [formations, setFormations] = useState<any[]>([])
  const [editingPrice, setEditingPrice] = useState<string | null>(null)
  const [newPrice, setNewPrice] = useState('')

  useEffect(() => {
    if (session) {
      fetchStats()
      fetchFormations()
    }
  }, [session])

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/formateur/stats')
      if (response.ok) {
        const data = await response.json()
        setStats(data)
      }
    } catch (error) {
      console.error('Erreur lors de la récupération des statistiques:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchFormations = async () => {
    try {
      const response = await fetch('/api/formations?published=false')
      if (response.ok) {
        const data = await response.json()
        // Filtrer seulement les formations du formateur connecté
        const myFormations = data.filter((f: any) => f.formateur.id === session?.user.id)
        setFormations(myFormations)
      }
    } catch (error) {
      console.error('Erreur lors de la récupération des formations:', error)
    }
  }

  const handleUpdatePrice = async (formationId: string) => {
    try {
      const response = await fetch(`/api/formations/${formationId}/price`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ price: parseFloat(newPrice) }),
      })

      if (response.ok) {
        setEditingPrice(null)
        setNewPrice('')
        fetchStats()
        fetchFormations()
      }
    } catch (error) {
      console.error('Erreur lors de la modification du tarif:', error)
    }
  }

  if (!session || session.user.role !== 'FORMATEUR') {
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
            Dashboard Formateur
          </h1>
          <p className="text-gray-600">Bienvenue, {session.user.name}</p>
        </div>

        {loading ? (
          <p>Chargement...</p>
        ) : (
          <>
            {/* Statistiques globales */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Revenus totaux</h3>
                <p className="text-3xl font-bold text-green-600">
                  {stats ? formatPrice(stats.totalRevenue) : '0,00 €'}
                </p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Ventes totales</h3>
                <p className="text-3xl font-bold text-blue-600">
                  {stats?.totalSales || 0}
                </p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Vues totales</h3>
                <p className="text-3xl font-bold text-purple-600">
                  {stats?.totalViews || 0}
                </p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Formations</h3>
                <p className="text-3xl font-bold text-gray-900">
                  {stats?.totalFormations || 0}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="mb-8">
              <Link href="/formateur/formations/new">
                <Button>Créer une nouvelle formation</Button>
              </Link>
            </div>

            {/* Liste des formations */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b">
                <h2 className="text-2xl font-bold text-gray-900">Mes formations</h2>
              </div>
              <div className="divide-y">
                {formations.map((formation) => (
                  <div key={formation.id} className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          {formation.title}
                        </h3>
                        <div className="flex gap-6 text-sm text-gray-600">
                          <span>Prix: {formatPrice(formation.price)}</span>
                          <span>Vidéos: {formation.videos?.length || 0}</span>
                          <span className={formation.published ? 'text-green-600' : 'text-yellow-600'}>
                            {formation.published ? 'Publiée' : 'Brouillon'}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {editingPrice === formation.id ? (
                          <div className="flex gap-2">
                            <input
                              type="number"
                              value={newPrice}
                              onChange={(e) => setNewPrice(e.target.value)}
                              className="px-3 py-2 border rounded-lg w-32"
                              placeholder="Nouveau prix"
                            />
                            <Button
                              size="sm"
                              onClick={() => handleUpdatePrice(formation.id)}
                            >
                              Valider
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setEditingPrice(null)
                                setNewPrice('')
                              }}
                            >
                              Annuler
                            </Button>
                          </div>
                        ) : (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditingPrice(formation.id)
                              setNewPrice(formation.price.toString())
                            }}
                          >
                            Modifier le tarif
                          </Button>
                        )}
                        <Link href={`/formateur/formations/${formation.id}`}>
                          <Button size="sm" variant="secondary">
                            Modifier
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {formations.length === 0 && (
                <div className="p-12 text-center text-gray-500">
                  <p>Aucune formation pour le moment.</p>
                </div>
              )}
            </div>

            {/* Statistiques par formation */}
            {stats && stats.formations.length > 0 && (
              <div className="mt-8 bg-white rounded-lg shadow">
                <div className="p-6 border-b">
                  <h2 className="text-2xl font-bold text-gray-900">Statistiques par formation</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Formation</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Prix</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ventes</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Revenus</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vues</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {stats.formations.map((stat) => (
                        <tr key={stat.id}>
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">{stat.title}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{formatPrice(stat.price)}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{stat.sales}</td>
                          <td className="px-6 py-4 text-sm text-green-600 font-semibold">{formatPrice(stat.revenue)}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{stat.views}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
