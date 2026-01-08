import { Header } from '@/components/Header'
import { Button } from '@/components/ui/Button'
import { prisma } from '@/lib/db/prisma'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Link from 'next/link'

async function getFormation(id: string) {
  const formation = await prisma.formation.findUnique({
    where: { id },
    select: {
      id: true,
      title: true,
      description: true,
      price: true,
      image: true,
      formateur: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      videos: {
        select: {
          id: true,
          title: true,
          description: true,
          youtubeId: true,
          order: true,
        },
        orderBy: { order: 'asc' },
      },
    },
  })

  return formation
}

export default async function FormationDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const formation = await getFormation(params.id)

  if (!formation) {
    notFound()
  }

  const firstVideo = formation.videos[0]

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Video Player Section */}
        <div className="mb-12">
          <div className="relative rounded-lg overflow-hidden bg-gray-900 aspect-video">
            {firstVideo ? (
              <iframe
                src={`https://www.youtube.com/embed/${firstVideo.youtubeId}`}
                title={firstVideo.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <p className="text-white">Aucune vidéo disponible</p>
              </div>
            )}
          </div>
        </div>

        {/* Course Info */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {formation.title}
          </h1>
          <p className="text-gray-600 mb-2">
            Cours • {formation.videos.length} Leçons
          </p>
          <div className="prose max-w-none mt-6">
            <p className="text-lg text-gray-700 mb-4">
              {formation.description}
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="mb-12">
          <Link href={`/formations/${params.id}/checkout`}>
            <Button size="lg" className="w-full md:w-auto">
              Rejoindre La Formation
            </Button>
          </Link>
        </div>

        {/* Content Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Le contenu de cette formation ?
          </h2>
          
          <div className="space-y-4">
            {formation.videos.map((video, index) => (
              <div
                key={video.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{video.title}</h3>
                    {video.description && (
                      <p className="text-sm text-gray-600 mt-1">{video.description}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
