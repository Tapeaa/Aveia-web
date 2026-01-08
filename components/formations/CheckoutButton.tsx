'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { loadStripe } from '@stripe/stripe-js'
import { Button } from '@/components/ui/Button'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '')

interface CheckoutButtonProps {
  formationId: string
  price: number
}

export function CheckoutButton({ formationId, price }: CheckoutButtonProps) {
  const { data: session } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleCheckout = async () => {
    if (!session) {
      router.push('/login')
      return
    }

    setLoading(true)

    try {
      // Créer l'intention de paiement
      const response = await fetch('/api/payments/create-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formationId }),
      })

      if (!response.ok) {
        const error = await response.json()
        alert(error.error || 'Erreur lors de la création du paiement')
        setLoading(false)
        return
      }

      const { clientSecret, paymentIntentId } = await response.json()

      // Rediriger vers Stripe Checkout ou utiliser Stripe Elements
      const stripe = await stripePromise
      if (!stripe) {
        throw new Error('Stripe n\'est pas initialisé')
      }

      // Pour simplifier, on redirige vers une page de confirmation
      // En production, vous devriez utiliser Stripe Checkout ou Stripe Elements
      router.push(`/payments/confirm?payment_intent=${paymentIntentId}`)
    } catch (error) {
      console.error('Erreur lors du checkout:', error)
      alert('Une erreur est survenue')
      setLoading(false)
    }
  }

  return (
    <Button onClick={handleCheckout} disabled={loading} size="lg">
      {loading ? 'Traitement...' : `Acheter pour ${new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price)}`}
    </Button>
  )
}
