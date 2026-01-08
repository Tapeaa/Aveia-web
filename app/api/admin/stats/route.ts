import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db/prisma'

// GET - Statistiques globales de la plateforme
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 403 }
      )
    }

    const [
      totalUsers,
      totalFormations,
      totalPurchases,
      completedPurchases,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.formation.count(),
      prisma.purchase.count(),
      prisma.purchase.findMany({
        where: { status: 'completed' },
        select: { amount: true },
      }),
    ])

    const totalRevenue = completedPurchases.reduce((sum, purchase) => sum + purchase.amount, 0)

    return NextResponse.json({
      totalUsers,
      totalFormations,
      totalRevenue,
      totalPurchases,
    })
  } catch (error) {
    console.error('Erreur lors de la récupération des statistiques:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des statistiques' },
      { status: 500 }
    )
  }
}
