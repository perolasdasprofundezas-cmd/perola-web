export default function TarotFitoterapicoPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Tarô Fitoterápico</h2>
      <p className="mb-6">Aqui você encontra orientações de tarô combinadas com fitoterapia.</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {['Alecrim', 'Camomila', 'Hortelã', 'Lavanda', 'Manjericão', 'Erva-doce'].map((planta, i) => (
          <div key={i} className="p-4 bg-white rounded shadow hover:bg-green-50 transition">
            {planta}
          </div>
        ))}
      </div>
    </div>
  )
}
