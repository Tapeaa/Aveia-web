import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db/prisma'
import { stripe } from '@/lib/stripe'
import { z } from 'zod'

const intentSchema = z.object({
  formationId: z.string(),
})

// POST - Créer une intention de paiement Stripe
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'CLIENT') {
      return NextResponse.json(
        { error: 'Non autorisé' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const { formationId } = intentSchema.parse(body)

    // Vérifier que la formation existe
    const formation = await prisma.formation.findUnique({
      where: { id: formationId },
    })

    if (!formation) {
      return NextResponse.json(
        { error: 'Formation non trouvée' },
        { status: 404 }
      )
    }

    // Vérifier que le client n'a pas déjà acheté cette formation
    const existingPurchase = await prisma.purchase.findFirst({
      where: {
        userId: session.user.id,
        formationId,
        status: 'completed',
      },
    })

    if (existingPurchase) {
      return NextResponse.json(
        { error: 'Vous avez déjà acheté cette formation' },
        { status: 400 }
      )
    }

    // Créer l'intention de paiement Stripe
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(formation.price * 100), // Convertir en centimes
      currency: 'eur',
      metadata: {
        userId: session.user.id,
        formationId: formation.id,
      },
    })

    // Créer un enregistrement de purchase en attente
    await prisma.purchase.create({
      data: {
        userId: session.user.id,
        formationId: formation.id,
        amount: formation.price,
        status: 'pending',
        stripeId: paymentIntent.id,
      },
    })

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Données invalides', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Erreur lors de la création de l\'intention de paiement:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la création de l\'intention de paiement' },
      { status: 500 }
    )
  }
}
