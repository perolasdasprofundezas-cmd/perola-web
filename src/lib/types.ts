// Types para o projeto Pérolas das Profundezas
export interface TarotCard {
  id: string
  name: string
  type: 'maior' | 'menor'
  suit?: 'copas' | 'espadas' | 'paus' | 'ouros'
  meaning: string
  reversed_meaning?: string
  image_url: string
  description: string
}

export interface Reading {
  id: string
  user_id: string
  cards: TarotCard[]
  question: string
  interpretation: string
  created_at: string
  reading_type: '1-carta' | '3-cartas' | 'fitoterapico'
}

export interface User {
  id: string
  email: string
  plan: 'semente' | 'mare' | 'profundezas'
  created_at: string
  subscription_status: 'active' | 'canceled' | 'expired'
}

export interface DailyCard {
  id: string
  user_id: string
  card: TarotCard
  date: string
  viewed: boolean
}
