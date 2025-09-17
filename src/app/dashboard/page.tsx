'use client'
import { useState } from 'react'

export default function Dashboard() {
  const [stats] = useState({
    totalReadings: 15,
    thisMonth: 8,
    streak: 5,
    plan: 'Semente'
  })

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white text-center mb-12">
          📊 Meu Dashboard
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="card-mystical p-6 text-center">
            <div className="text-3xl mb-2">🔮</div>
            <div className="text-2xl font-bold text-white mb-1">{stats.totalReadings}</div>
            <div className="text-white/70 text-sm">Total de Leituras</div>
          </div>

          <div className="card-mystical p-6 text-center">
            <div className="text-3xl mb-2">📅</div>
            <div className="text-2xl font-bold text-white mb-1">{stats.thisMonth}</div>
            <div className="text-white/70 text-sm">Este Mês</div>
          </div>

          <div className="card-mystical p-6 text-center">
            <div className="text-3xl mb-2">🔥</div>
            <div className="text-2xl font-bold text-white mb-1">{stats.streak}</div>
            <div className="text-white/70 text-sm">Dias Seguidos</div>
          </div>

          <div className="card-mystical p-6 text-center">
            <div className="text-3xl mb-2">💎</div>
            <div className="text-lg font-bold text-white mb-1">{stats.plan}</div>
            <div className="text-white/70 text-sm">Plano Atual</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="card-mystical p-6">
            <h3 className="text-xl font-bold text-white mb-4">🌅 Última Carta do Dia</h3>
            <div className="text-white/80">
              <p className="mb-2"><strong>O Louco</strong></p>
              <p className="text-sm text-white/70">Novos começos e aventuras te aguardam...</p>
            </div>
          </div>

          <div className="card-mystical p-6">
            <h3 className="text-xl font-bold text-white mb-4">📈 Progresso Semanal</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-white/80">
                <span>Segunda</span>
                <span>✨</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Terça</span>
                <span>✨</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>Quarta</span>
                <span>-</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
