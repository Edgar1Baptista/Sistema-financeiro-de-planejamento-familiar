import React from 'react'
import { useAuth } from '../../context/AuthContext'

const PERFIL_BADGE = {
  ADMIN:     'bg-purple-100 text-purple-700',
  MEMBRO:    'bg-blue-100  text-blue-700',
  CONVIDADO: 'bg-gray-100  text-gray-600',
}
const AVATAR_BG = {
  ADMIN:     'bg-purple-100 text-purple-700',
  MEMBRO:    'bg-blue-100  text-blue-700',
  CONVIDADO: 'bg-gray-100  text-gray-600',
}

function initials(nome) {
  return nome.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase()
}

export default function Membros() {
  const { user } = useAuth()

  /* Em produção estes dados viriam de GET /api/utilizadores */
  const membros = [
    {
      id: 1,
      nome: user?.nome || 'Administrador',
      email: user?.email || '',
      perfil: 'ADMIN',
      ativo: true,
    },
    { id: 2, nome: 'Maria Afonso', email: 'maria@sfpf.ao', perfil: 'MEMBRO',    ativo: true },
    { id: 3, nome: 'Pedro Afonso', email: 'pedro@sfpf.ao', perfil: 'CONVIDADO', ativo: true },
  ]

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-gray-900">Membros da Família</h1>
        <p className="text-sm text-gray-400">Gestão de utilizadores e permissões</p>
      </div>

      {/* Tabela */}
      <div className="card divide-y divide-gray-50">
        {membros.map(m => (
          <div key={m.id} className="flex items-center gap-4 px-5 py-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center
                            text-sm font-bold flex-shrink-0 ${AVATAR_BG[m.perfil]}`}>
              {initials(m.nome)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-800 text-sm truncate">{m.nome}</p>
              <p className="text-xs text-gray-400 truncate">{m.email}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`badge ${PERFIL_BADGE[m.perfil]}`}>{m.perfil}</span>
              <span className="badge bg-accent-light text-accent-dark">Activo</span>
            </div>
          </div>
        ))}
      </div>

      {/* Legenda de permissões */}
      <div className="card p-5 bg-amber-50 border-amber-100">
        <h3 className="text-sm font-semibold text-amber-800 mb-3">Permissões por perfil</h3>
        <div className="space-y-2 text-xs text-amber-700">
          <div className="flex gap-2">
            <span className="font-bold w-24 flex-shrink-0">ADMIN</span>
            <span>Acesso total — gestão de membros, orçamentos, relatórios e configurações.</span>
          </div>
          <div className="flex gap-2">
            <span className="font-bold w-24 flex-shrink-0">MEMBRO</span>
            <span>Pode registar transacções e consultar orçamentos e relatórios.</span>
          </div>
          <div className="flex gap-2">
            <span className="font-bold w-24 flex-shrink-0">CONVIDADO</span>
            <span>Acesso de leitura ao dashboard e às suas próprias transacções.</span>
          </div>
        </div>
      </div>
    </div>
  )
}
