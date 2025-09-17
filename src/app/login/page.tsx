'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setMessage(error.message)
    else setMessage('Login realizado com sucesso!')
  }

  return (
    <div className="flex justify-center items-center h-screen bg-gray-50">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        <form className="flex flex-col gap-4" onSubmit={handleLogin}>
          <input type="email" placeholder="Email" className="p-2 border rounded"
            value={email} onChange={e => setEmail(e.target.value)} />
          <input type="password" placeholder="Senha" className="p-2 border rounded"
            value={password} onChange={e => setPassword(e.target.value)} />
          <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
            Entrar
          </button>
        </form>
        {message && <p className="mt-4 text-center text-sm text-red-600">{message}</p>}
        <p className="mt-4 text-center text-sm text-gray-600">
          Não tem uma conta? <a href="/signup" className="text-blue-600 hover:underline">Cadastre-se</a>
        </p>
      </div>
    </div>
  )
}
