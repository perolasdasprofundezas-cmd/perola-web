import Header from '@/components/layout/Header'
import TarotCard from '@/components/cards/TarotCard'

export default function CartaDiaPage() {
  const carta = {
    id: 2,
    name: "A Sacerdotisa",
    type: "maior" as const,
    meaning: "Simboliza a intuição, mistério e sabedoria interior."
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-branco-perola via-lavanda/10 to-verde-agua/10">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="font-playfair text-4xl font-bold text-center text-azul-profundo mb-12">
          Carta do Dia
        </h1>
        <div className="max-w-md mx-auto">
          <TarotCard {...carta} />
        </div>
      </main>
    </div>
  )
}
