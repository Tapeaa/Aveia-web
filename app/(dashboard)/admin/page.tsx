'use client'

import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/Button'

interface AdminStats {
  totalUsers: number
  totalFormations: number
  totalRevenue: number
  totalPurchases: number
}

interface User {
  id: string
  email: string
  name: string | null
  role: string
  createdAt: string
}

interface Formation {
  id: string
  title: string
  price: number
  published: boolean
  formateur: {
    name: string | null
  }
  _count: {
    purchases: number
  }
}

export default function AdminDashboard() {
  const { data: session } = useSession()
  const [stats, setStats] = useState<AdminStats | null>(null)
  const [users, setUsers] = useState<User[]>([])
  const [formations, setFormations] = useState<Formation[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'formations' | 'payments'>('overview')

  useEffect(() => {
    if (session && session.user.role === 'ADMIN') {
      fetchStats()
      fetchUsers()
      fetchFormations()
    }
  }, [session])

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/admin/stats')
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

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/admin/users')
      if (response.ok) {
        const data = await response.json()
        setUsers(data)
      }
    } catch (error) {
      console.error('Erreur lors de la récupération des utilisateurs:', error)
    }
  }

  const fetchFormations = async () => {
    try {
      const response = await fetch('/api/admin/formations')
      if (response.ok) {
        const data = await response.json()
        setFormations(data)
      }
    } catch (error) {
      console.error('Erreur lors de la récupération des formations:', error)
    }
  }

  const handleToggleFormation = async (formationId: string, published: boolean) => {
    try {
      const response = await fetch(`/api/admin/formations/${formationId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: !published }),
      })

      if (response.ok) {
        fetchFormations()
      }
    } catch (error) {
      console.error('Erreur lors de la modification:', error)
    }
  }

  if (!session || session.user.role !== 'ADMIN') {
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
            Back Office Admin
          </h1>
          <p className="text-gray-600">Gestion de la plateforme</p>
        </div>

        {/* Tabs */}
        <div className="mb-8 border-b">
          <div className="flex gap-4">
            {(['overview', 'users', 'formations', 'payments'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 font-medium transition-colors capitalize ${
                  activeTab === tab
                    ? 'text-purple-600 border-b-2 border-purple-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab === 'overview' ? 'Vue d\'ensemble' : tab === 'users' ? 'Utilisateurs' : tab === 'formations' ? 'Formations' : 'Paiements'}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <p>Chargement...</p>
        ) : (
          <>
            {activeTab === 'overview' && stats && (
              <div className="grid md:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Utilisateurs</h3>
                  <p className="text-3xl font-bold text-blue-600">{stats.totalUsers}</p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Formations</h3>
                  <p className="text-3xl font-bold text-purple-600">{stats.totalFormations}</p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Revenus totaux</h3>
                  <p className="text-3xl font-bold text-green-600">{formatPrice(stats.totalRevenue)}</p>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Achats</h3>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalPurchases}</p>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nom</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rôle</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date d'inscription</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {users.map((user) => (
                        <tr key={user.id}>
                          <td className="px-6 py-4 text-sm text-gray-900">{user.email}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{user.name || '-'}</td>
                          <td className="px-6 py-4 text-sm">
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              user.role === 'ADMIN' ? 'bg-red-100 text-red-800' :
                              user.role === 'FORMATEUR' ? 'bg-blue-100 text-blue-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {user.role}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">
                            {new Date(user.createdAt).toLocaleDateString('fr-FR')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'formations' && (
              <div className="bg-white rounded-lg shadow">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Titre</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Formateur</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Prix</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ventes</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {formations.map((formation) => (
                        <tr key={formation.id}>
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">{formation.title}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{formation.formateur.name || '-'}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{formatPrice(formation.price)}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{formation._count.purchases}</td>
                          <td className="px-6 py-4 text-sm">
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              formation.published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {formation.published ? 'Publiée' : 'Brouillon'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm">
                            <Button
                              size="sm"
                              variant={formation.published ? 'outline' : 'primary'}
                              onClick={() => handleToggleFormation(formation.id, formation.published)}
                            >
                              {formation.published ? 'Dépublier' : 'Publier'}
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'payments' && (
              <div className="bg-white rounded-lg shadow p-6">
                <p className="text-gray-600">Gestion des paiements - À implémenter</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
