import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white/10 backdrop-blur-lg border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="text-2xl font-bold text-white">
            Pérolas das Profundezas
          </Link>
          
          <nav className="flex space-x-6">
            <Link href="/carta-dia" className="text-white/80 hover:text-white transition-colors">
              Carta do Dia
            </Link>
            <Link href="/leitura" className="text-white/80 hover:text-white transition-colors">
              Leituras
            </Link>
            <Link href="/dashboard" className="text-white/80 hover:text-white transition-colors">
              Dashboard
            </Link>
            <Link href="/planos" className="text-white/80 hover:text-white transition-colors">
              Planos
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
