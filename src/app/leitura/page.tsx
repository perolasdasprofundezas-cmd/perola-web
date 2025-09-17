'use client'
import { useState } from 'react'

export default function Leitura() {
  const [question, setQuestion] = useState('')
  const [readingType, setReadingType] = useState<'1-carta' | '3-cartas'>('1-carta')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aqui será implementada a lógica de leitura
    console.log('Pergunta:', question, 'Tipo:', readingType)
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-white text-center mb-8">
          🔮 Nova Leitura
        </h1>

        <div className="card-mystical p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-white font-semibold mb-2">
                Qual é sua pergunta?
              </label>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Digite sua pergunta aqui..."
                className="w-full p-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-purple-400"
                rows={3}
                required
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-4">
                Tipo de Leitura
              </label>
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="1-carta"
                    checked={readingType === '1-carta'}
                    onChange={(e) => setReadingType(e.target.value as '1-carta')}
                    className="mr-3"
                  />
                  <span className="text-white">1 Carta - Resposta Direta</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="3-cartas"
                    checked={readingType === '3-cartas'}
                    onChange={(e) => setReadingType(e.target.value as '3-cartas')}
                    className="mr-3"
                  />
                  <span className="text-white">3 Cartas - Passado, Presente, Futuro</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="w-full btn-mystical"
            >
              Realizar Leitura
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
