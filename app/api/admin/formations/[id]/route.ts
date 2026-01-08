import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db/prisma'
import { z } from 'zod'

const updateSchema = z.object({
  published: z.boolean(),
})

// PUT - Modifier le statut de publication d'une formation
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const { published } = updateSchema.parse(body)

    const formation = await prisma.formation.update({
      where: { id: params.id },
      data: { published },
    })

    return NextResponse.json(formation)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Données invalides', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Erreur lors de la modification de la formation:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la modification de la formation' },
      { status: 500 }
    )
  }
}
