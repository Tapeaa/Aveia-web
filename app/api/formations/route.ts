import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db/prisma'
import { z } from 'zod'

const formationSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  price: z.number().positive(),
  image: z.string().url().optional(),
  published: z.boolean().optional(),
})

// GET - Liste des formations (public)
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const published = searchParams.get('published')
    
    const formations = await prisma.formation.findMany({
      where: published === 'true' ? { published: true } : undefined,
      select: {
        id: true,
        title: true,
        description: true,
        price: true,
        image: true,
        published: true,
        createdAt: true,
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
            youtubeId: true,
            order: true,
          },
          orderBy: { order: 'asc' },
        },
        _count: {
          select: {
            purchases: true,
          },
        },
      },
      take: 50,
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json(formations)
  } catch (error) {
    console.error('Erreur lors de la récupération des formations:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des formations' },
      { status: 500 }
    )
  }
}

// POST - Créer une formation (formateur uniquement)
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'FORMATEUR') {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const validatedData = formationSchema.parse(body)

    const formation = await prisma.formation.create({
      data: {
        ...validatedData,
        formateurId: session.user.id,
        published: validatedData.published ?? false,
      },
      include: {
        formateur: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    })

    return NextResponse.json(formation, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Données invalides', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Erreur lors de la création de la formation:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la création de la formation' },
      { status: 500 }
    )
  }
}
