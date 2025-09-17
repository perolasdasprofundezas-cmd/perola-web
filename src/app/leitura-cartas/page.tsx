export default function LeituraCartasPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Leitura de Cartas</h2>
      <p className="mb-6">Selecione uma carta para receber sua interpretação espiritual.</p>
      <div className="grid grid-cols-3 gap-4">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="p-4 bg-white rounded shadow hover:scale-105 transition">
            Carta {i + 1}
          </div>
        ))}
      </div>
    </div>
  )
}
