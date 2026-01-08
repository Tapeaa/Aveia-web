import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { prisma } from '@/lib/db/prisma'
import Stripe from 'stripe'

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json(
      { error: 'Signature manquante' },
      { status: 400 }
    )
  }

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET || ''
    )
  } catch (err) {
    console.error('Erreur de vérification du webhook:', err)
    return NextResponse.json(
      { error: 'Webhook signature verification failed' },
      { status: 400 }
    )
  }

  // Gérer les événements Stripe
  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object as Stripe.PaymentIntent

    // Mettre à jour le purchase dans la base de données
    await prisma.purchase.updateMany({
      where: {
        stripeId: paymentIntent.id,
      },
      data: {
        status: 'completed',
      },
    })

    // Créer une statistique pour le formateur
    const purchase = await prisma.purchase.findFirst({
      where: { stripeId: paymentIntent.id },
      include: { formation: true },
    })

    if (purchase) {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      
      // Mettre à jour ou créer les stats
      const existingStats = await prisma.stats.findFirst({
        where: {
          formationId: purchase.formationId,
          date: today,
        },
      })

      if (existingStats) {
        await prisma.stats.update({
          where: { id: existingStats.id },
          data: {
            purchases: { increment: 1 },
            revenue: { increment: purchase.amount },
          },
        })
      } else {
        await prisma.stats.create({
          data: {
            formationId: purchase.formationId,
            purchases: 1,
            revenue: purchase.amount,
            views: 0,
            date: today,
          },
        })
      }
    }
  } else if (event.type === 'payment_intent.payment_failed') {
    const paymentIntent = event.data.object as Stripe.PaymentIntent

    // Marquer le purchase comme échoué
    await prisma.purchase.updateMany({
      where: {
        stripeId: paymentIntent.id,
      },
      data: {
        status: 'failed',
      },
    })
  }

  return NextResponse.json({ received: true })
}
