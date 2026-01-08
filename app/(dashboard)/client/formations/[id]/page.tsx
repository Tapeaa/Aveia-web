'use client'

import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

interface Video {
  id: string
  title: string
  description: string | null
  youtubeId: string
  order: number
}

interface Formation {
  id: string
  title: string
  description: string
  videos: Video[]
  formateur: {
    name: string | null
  }
}

export default function ClientFormationPage() {
  const { data: session } = useSession()
  const params = useParams()
  const [formation, setFormation] = useState<Formation | null>(null)
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)
  const [loading, setLoading] = useState(true)
  const [hasAccess, setHasAccess] = useState(false)

  useEffect(() => {
    if (session && params.id) {
      fetchFormation()
      checkAccess()
    }
  }, [session, params.id])

  const fetchFormation = async () => {
    try {
      const response = await fetch(`/api/formations/${params.id}`)
      if (response.ok) {
        const data = await response.json()
        setFormation(data)
        if (data.videos && data.videos.length > 0) {
          setSelectedVideo(data.videos[0])
        }
      }
    } catch (error) {
      console.error('Erreur lors de la récupération de la formation:', error)
    } finally {
      setLoading(false)
    }
  }

  const checkAccess = async () => {
    try {
      const response = await fetch(`/api/client/purchases/${params.id}`)
      if (response.ok) {
        const data = await response.json()
        setHasAccess(data.hasAccess)
      }
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'accès:', error)
    }
  }

  if (!session || session.user.role !== 'CLIENT') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Accès non autorisé</p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Chargement...</p>
      </div>
    )
  }

  if (!formation) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Formation non trouvée</p>
      </div>
    )
  }

  if (!hasAccess) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Accès non autorisé
            </h2>
            <p className="text-gray-600 mb-6">
              Vous devez acheter cette formation pour y accéder.
            </p>
            <Link href={`/formations/${params.id}`}>
              <Button>Voir la formation</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-6">
          <Link href="/client" className="text-purple-600 hover:underline">
            ← Retour à mes formations
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Video Player */}
          <div className="lg:col-span-2">
            <div className="bg-black rounded-lg overflow-hidden aspect-video mb-6">
              {selectedVideo ? (
                <iframe
                  src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}`}
                  title={selectedVideo.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <p className="text-white">Sélectionnez une vidéo</p>
                </div>
              )}
            </div>

            {selectedVideo && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {selectedVideo.title}
                </h2>
                {selectedVideo.description && (
                  <p className="text-gray-600">{selectedVideo.description}</p>
                )}
              </div>
            )}
          </div>

          {/* Video List */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Contenu de la formation
            </h3>
            <div className="space-y-2">
              {formation.videos.map((video, index) => (
                <button
                  key={video.id}
                  onClick={() => setSelectedVideo(video)}
                  className={`w-full text-left p-4 rounded-lg transition-colors ${
                    selectedVideo?.id === video.id
                      ? 'bg-purple-100 border-2 border-purple-600'
                      : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 text-sm">
                        {video.title}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
