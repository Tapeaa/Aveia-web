import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db/prisma'

// GET - Vérifier si le client a accès à une formation
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'CLIENT') {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 403 }
      )
    }

    const purchase = await prisma.purchase.findFirst({
      where: {
        userId: session.user.id,
        formationId: params.id,
        status: 'completed',
      },
    })

    return NextResponse.json({ hasAccess: !!purchase })
  } catch (error) {
    console.error('Erreur lors de la vérification de l\'accès:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la vérification de l\'accès' },
      { status: 500 }
    )
  }
}
