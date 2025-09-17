export default function SignupPage() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-50">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center">Cadastro</h2>
        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Nome completo" className="p-2 border rounded" />
          <input type="email" placeholder="Email" className="p-2 border rounded" />
          <input type="password" placeholder="Senha" className="p-2 border rounded" />
          <button type="submit" className="bg-green-600 text-white p-2 rounded hover:bg-green-700">
            Criar Conta
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-600">
          Já tem uma conta? <a href="/login" className="text-blue-600 hover:underline">Entrar</a>
        </p>
      </div>
    </div>
  )
}
