export default function PerfilPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Perfil do Usuário</h2>
      <p className="mb-6">Gerencie suas informações, preferências e histórico de leituras.</p>
      <div className="bg-white p-4 rounded shadow max-w-md">
        <p><strong>Nome:</strong> Fulano de Tal</p>
        <p><strong>Email:</strong> fulano@email.com</p>
        <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Editar Perfil
        </button>
      </div>
    </div>
  )
}
