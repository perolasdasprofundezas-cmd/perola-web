'use client'
import { useState } from 'react'
import TarotCard from '@/components/cards/TarotCard'
import { TarotCard as TarotCardType } from '@/lib/types'

// Mock da carta para demonstração
const mockCard: TarotCardType = {
  id: '1',
  name: 'O Louco',
  type: 'maior',
  meaning: 'Novos começos, aventura, potencial ilimitado',
  image_url: '',
  description: 'O Louco representa o início de uma jornada espiritual.'
}

export default function CartaDia() {
  const [isRevealed, setIsRevealed] = useState(false)

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-white mb-8">
          🌅 Sua Carta do Dia
        </h1>
        
        <p className="text-white/80 mb-12">
          Clique na carta para revelar sua mensagem de hoje
        </p>

        <div className="flex justify-center mb-8">
          <TarotCard 
            card={mockCard}
            isRevealed={isRevealed}
            onClick={() => setIsRevealed(true)}
          />
        </div>

        {isRevealed && (
          <div className="card-mystical p-6 text-left">
            <h3 className="text-2xl font-bold text-white mb-4">
              {mockCard.name}
            </h3>
            <p className="text-white/80 mb-4">
              <strong>Significado:</strong> {mockCard.meaning}
            </p>
            <p className="text-white/70">
              {mockCard.description}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
