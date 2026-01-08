import { Header } from '@/components/Header'
import { Wave } from '@/components/ui/Wave'
import { prisma } from '@/lib/db/prisma'
import Link from 'next/link'
import { formatPrice } from '@/lib/utils'

async function getFormations() {
  return await prisma.formation.findMany({
    where: { published: true },
    select: {
      id: true,
      title: true,
      price: true,
      image: true,
      formateur: {
        select: {
          name: true,
        },
      },
      _count: {
        select: {
          videos: true,
        },
      },
    },
    take: 20,
    orderBy: {
      createdAt: 'desc',
    },
  })
}

export default async function FormationsPage() {
  const formations = await getFormations()

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-red-900">
      <Header />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold text-center text-white mb-4">
            Nouvelles formations
          </h1>
          <p className="text-center text-white/90 mb-4 italic">
            "Certains veulent que ça arrive, d'autres aimeraient que ça arrive, et quelques-uns font en sorte que ça arrive."
          </p>
          <p className="text-center text-white/70 mb-12">Michael Jordan</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {formations.map((formation) => (
              <Link
                key={formation.id}
                href={`/formations/${formation.id}`}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                {formation.image && (
                  <div className="w-full h-48 bg-gradient-to-br from-blue-800 to-purple-800" />
                )}
                <div className="p-6">
                  <div className="text-blue-600 text-xl font-bold mb-2">
                    {formatPrice(formation.price)}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                    {formation.title}
                  </h3>
                  <p className="text-gray-600 mb-2">Cours • {formation._count.videos} Leçons</p>
                  {formation.formateur.name && (
                    <p className="text-sm text-gray-500">Par {formation.formateur.name}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>

          {formations.length === 0 && (
            <div className="text-center py-12">
              <p className="text-white text-lg">Aucune formation disponible pour le moment.</p>
            </div>
          )}
        </div>
      </div>
      
      <Wave />
    </div>
  )
}
