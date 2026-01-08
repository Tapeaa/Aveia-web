import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db/prisma'

// GET - Statistiques du formateur
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'FORMATEUR') {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 403 }
      )
    }

    // Récupérer toutes les formations du formateur
    const formations = await prisma.formation.findMany({
      where: { formateurId: session.user.id },
      include: {
        purchases: {
          where: { status: 'completed' },
        },
        stats: true,
        _count: {
          select: {
            purchases: true,
          },
        },
      },
    })

    // Calculer les statistiques globales
    const totalRevenue = formations.reduce((sum, formation) => {
      return sum + formation.purchases.reduce((pSum, purchase) => pSum + purchase.amount, 0)
    }, 0)

    const totalSales = formations.reduce((sum, formation) => sum + formation.purchases.length, 0)

    const totalViews = formations.reduce((sum, formation) => {
      return sum + formation.stats.reduce((sSum, stat) => sSum + stat.views, 0)
    }, 0)

    // Statistiques par formation
    const formationStats = formations.map((formation) => ({
      id: formation.id,
      title: formation.title,
      price: formation.price,
      sales: formation.purchases.length,
      revenue: formation.purchases.reduce((sum, purchase) => sum + purchase.amount, 0),
      views: formation.stats.reduce((sum, stat) => sum + stat.views, 0),
    }))

    return NextResponse.json({
      totalRevenue,
      totalSales,
      totalViews,
      totalFormations: formations.length,
      formations: formationStats,
    })
  } catch (error) {
    console.error('Erreur lors de la récupération des statistiques:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des statistiques' },
      { status: 500 }
    )
  }
}
