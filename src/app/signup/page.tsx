'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function SignupPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) setMessage(error.message)
    else setMessage('Cadastro realizado com sucesso! Verifique seu email.')
  }

  return (
    <div className="flex justify-center items-center h-screen bg-gray-50">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center">Cadastro</h2>
        <form className="flex flex-col gap-4" onSubmit={handleSignup}>
          <input type="text" placeholder="Nome completo" className="p-2 border rounded"
            value={name} onChange={e => setName(e.target.value)} />
          <input type="email" placeholder="Email" className="p-2 border rounded"
            value={email} onChange={e => setEmail(e.target.value)} />
          <input type="password" placeholder="Senha" className="p-2 border rounded"
            value={password} onChange={e => setPassword(e.target.value)} />
          <button type="submit" className="bg-green-600 text-white p-2 rounded hover:bg-green-700">
            Criar Conta
          </button>
        </form>
        {message && <p className="mt-4 text-center text-sm text-red-600">{message}</p>}
        <p className="mt-4 text-center text-sm text-gray-600">
          Já tem uma conta? <a href="/login" className="text-blue-600 hover:underline">Entrar</a>
        </p>
      </div>
    </div>
  )
}
