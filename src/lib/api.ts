// Utilitários de API para Pérolas das Profundezas
import { TarotCard, Reading, DailyCard } from './types'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

// Função para buscar carta do dia
export async function getDailyCard(userId: string): Promise<DailyCard | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/daily-card/${userId}`)
    if (!response.ok) return null
    return await response.json()
  } catch (error) {
    console.error('Erro ao buscar carta do dia:', error)
    return null
  }
}

// Função para criar leitura
export async function createReading(
  userId: string, 
  question: string, 
  type: string
): Promise<Reading | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/readings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, question, type })
    })
    if (!response.ok) return null
    return await response.json()
  } catch (error) {
    console.error('Erro ao criar leitura:', error)
    return null
  }
}
