import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db/prisma'

// GET - Liste des achats du client
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'CLIENT') {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 403 }
      )
    }

    const purchases = await prisma.purchase.findMany({
      where: {
        userId: session.user.id,
        status: 'completed',
      },
      include: {
        formation: {
          include: {
            formateur: {
              select: {
                name: true,
              },
            },
            videos: {
              orderBy: { order: 'asc' },
              select: {
                id: true,
                title: true,
                youtubeId: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json(purchases)
  } catch (error) {
    console.error('Erreur lors de la récupération des achats:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des achats' },
      { status: 500 }
    )
  }
}
