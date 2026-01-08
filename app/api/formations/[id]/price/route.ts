import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db/prisma'
import { z } from 'zod'

const priceSchema = z.object({
  price: z.number().positive(),
})

// PUT - Modifier uniquement le tarif d'une formation
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'FORMATEUR') {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 403 }
      )
    }

    // Vérifier que le formateur est propriétaire de la formation
    const formation = await prisma.formation.findUnique({
      where: { id: params.id },
    })

    if (!formation) {
      return NextResponse.json(
        { error: 'Formation non trouvée' },
        { status: 404 }
      )
    }

    if (formation.formateurId !== session.user.id) {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const { price } = priceSchema.parse(body)

    const updatedFormation = await prisma.formation.update({
      where: { id: params.id },
      data: { price },
      select: {
        id: true,
        title: true,
        price: true,
      },
    })

    return NextResponse.json(updatedFormation)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Données invalides', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Erreur lors de la modification du tarif:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la modification du tarif' },
      { status: 500 }
    )
  }
}
