export default function Planos() {
  const plans = [
    {
      name: 'Semente',
      price: 'R$ 9,90',
      period: '/mês',
      emoji: '🌱',
      features: [
        'Carta do dia + notificações push',
        '22 Arcanos Maiores',
        '10 perguntas/mês',
        'Leitura de 1 carta',
        'Histórico 15 dias'
      ],
      popular: false
    },
    {
      name: 'Maré',
      price: 'R$ 19,90',
      period: '/mês',
      emoji: '🌊',
      features: [
        'Tudo do Semente +',
        '56 Arcanos completos',
        '30 perguntas/mês',
        'Leituras 1 e 3 cartas',
        'Histórico 90 dias',
        'Tarô fitoterápico básico'
      ],
      popular: true
    },
    {
      name: 'Profundezas',
      price: 'R$ 39,90',
      period: '/mês',
      emoji: '🔮',
      features: [
        'Tudo do Maré +',
        'Perguntas ilimitadas',
        'Tarô fitoterápico completo',
        'IA interpretações avançadas',
        'Histórico ilimitado',
        'Leituras personalizadas',
        'Suporte prioritário'
      ],
      popular: false
    }
  ]

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            💎 Escolha Seu Plano
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Encontre o plano perfeito para sua jornada espiritual
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative card-mystical p-8 ${
                plan.popular ? 'ring-2 ring-purple-400 scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Mais Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <div className="text-4xl mb-4">{plan.emoji}</div>
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="text-3xl font-bold text-white">
                  {plan.price}
                  <span className="text-lg text-white/70">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start text-white/80">
                    <span className="text-purple-400 mr-2">✨</span>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white hover:shadow-lg'
                    : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
                }`}
              >
                Escolher Plano
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-white/60 text-sm">
            💳 Aceitamos PIX, cartões de crédito e débito
          </p>
          <p className="text-white/60 text-sm mt-1">
            🔒 Cancele quando quiser, sem taxas
          </p>
        </div>
      </div>
    </div>
  )
}
