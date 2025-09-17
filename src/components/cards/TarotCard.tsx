import { TarotCard as TarotCardType } from '@/lib/types'

interface Props {
  card: TarotCardType
  isRevealed?: boolean
  onClick?: () => void
}

export default function TarotCard({ card, isRevealed = false, onClick }: Props) {
  return (
    <div 
      className={`relative w-32 h-48 rounded-lg cursor-pointer transition-all duration-500 transform hover:scale-105 ${
        isRevealed ? 'bg-white' : 'bg-gradient-to-br from-purple-600 to-blue-600'
      }`}
      onClick={onClick}
    >
      {isRevealed ? (
        <div className="p-4 h-full flex flex-col">
          <h3 className="text-sm font-bold text-gray-800 mb-2">{card.name}</h3>
          <div className="flex-1 bg-gray-100 rounded mb-2 flex items-center justify-center">
            <span className="text-2xl">🔮</span>
          </div>
          <p className="text-xs text-gray-600">{card.type}</p>
        </div>
      ) : (
        <div className="h-full flex items-center justify-center">
          <div className="text-center text-white">
            <div className="text-3xl mb-2">✨</div>
            <div className="text-xs">Pérolas das</div>
            <div className="text-xs">Profundezas</div>
          </div>
        </div>
      )}
    </div>
  )
}
