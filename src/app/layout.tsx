import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Pérolas das Profundezas',
  description: 'Tarô Online',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>
        <main>
          {children}
        </main>
      </body>
    </html>
  )
}
