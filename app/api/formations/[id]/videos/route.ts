import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db/prisma'
import { z } from 'zod'

const videoSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  youtubeId: z.string().min(1),
  duration: z.number().positive().optional(),
  order: z.number().int().min(0).optional(),
})

// POST - Ajouter une vidéo à une formation
export async function POST(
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
    const validatedData = videoSchema.parse(body)

    const video = await prisma.video.create({
      data: {
        ...validatedData,
        formationId: params.id,
        order: validatedData.order ?? 0,
      },
    })

    return NextResponse.json(video, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Données invalides', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Erreur lors de la création de la vidéo:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la création de la vidéo' },
      { status: 500 }
    )
  }
}
