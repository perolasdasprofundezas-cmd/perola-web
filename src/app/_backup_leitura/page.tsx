import Header from '@/components/layout/Header'
import TarotCard from '@/components/cards/TarotCard'

export default function LeituraPage() {
  const cartas = [
    { id: 1, name: "O Louco", type: "maior" as const, meaning: "Novos começos, espontaneidade, fé no desconhecido." },
    { id: 2, name: "A Imperatriz", type: "maior" as const, meaning: "Fertilidade, abundância, energia criativa." },
    { id: 3, name: "A Estrela", type: "maior" as const, meaning: "Esperança, renovação e cura espiritual." },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-branco-perola via-lavanda/10 to-verde-agua/10">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-12">
        <h1 className="font-playfair text-4xl font-bold text-center text-azul-profundo mb-12">
          Leitura de Cartas
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cartas.map((carta) => (
            <TarotCard key={carta.id} {...carta} />
          ))}
        </div>
      </main>
    </div>
  )
}
