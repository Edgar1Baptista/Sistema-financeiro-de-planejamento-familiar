// ── Contas ──────────────────────────────────────────────────
import React, { useEffect, useState, useCallback } from 'react'
import { contasAPI } from '../../api/client'
import { Modal, fmtMoeda, Spinner, EmptyState } from '../../components/ui'
import { useForm } from 'react-hook-form'
import { Plus, Building2, Wallet, Smartphone } from 'lucide-react'

export function ContasPage() {
  const [contas, setContas] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm()

  const load = useCallback(() => {
    setLoading(true)
    contasAPI.listar().then(r => setContas(r.data)).finally(() => setLoading(false))
  }, [])

  useEffect(() => { load() }, [load])

  const onSubmit = async (data) => {
    await contasAPI.criar({ ...data, saldoInicial: parseFloat(data.saldoInicial || 0) })
    reset(); setModalOpen(false); load()
  }

  const iconeTipo = {
    BANCARIA: <Building2 size={20} className="text-blue-500" />,
    DIGITAL:  <Smartphone size={20} className="text-purple-500" />,
    DINHEIRO: <Wallet size={20} className="text-amber-500" />,
  }

  const badgeTipo = {
    BANCARIA: 'bg-blue-100 text-blue-700',
    DIGITAL:  'bg-purple-100 text-purple-700',
    DINHEIRO: 'bg-amber-100 text-amber-700',
  }

  const totalSaldo = contas.reduce((s, c) => s + Number(c.saldoAtual), 0)

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Contas Bancárias</h1>
          <p className="text-sm text-gray-400">Gestão de contas e carteiras</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="btn btn-primary">
          <Plus size={14} /> Nova Conta
        </button>
      </div>

      {/* Total */}
      <div className="card p-5 flex items-center gap-4 bg-gradient-to-r from-accent to-accent-dark text-white border-0">
        <div className="flex-1">
          <p className="text-white/70 text-sm">Saldo total consolidado</p>
          <p className="text-3xl font-bold mt-1">{fmtMoeda(totalSaldo)}</p>
        </div>
        <Building2 size={40} className="text-white/30" />
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Spinner size={8} /></div>
      ) : contas.length === 0 ? (
        <EmptyState icon="🏦" title="Sem contas" desc="Adicione a sua primeira conta bancária ou carteira." action={<button onClick={() => setModalOpen(true)} className="btn btn-primary"><Plus size={14}/>Adicionar conta</button>} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {contas.map(c => (
            <div key={c.id} className="card p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  {iconeTipo[c.tipo]}
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm">{c.nomeConta}</h3>
                    <p className="text-xs text-gray-400">{c.utilizador}</p>
                  </div>
                </div>
                <span className={`badge ${badgeTipo[c.tipo]}`}>{c.tipo}</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-2">{fmtMoeda(c.saldoAtual)}</p>
            </div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Nova Conta">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label">Nome da conta</label>
            <input {...register('nomeConta', { required: true })} className="input" placeholder="Ex: BAI Conta Corrente" />
          </div>
          <div>
            <label className="label">Tipo</label>
            <select {...register('tipo', { required: true })} className="input">
              <option value="BANCARIA">Bancária</option>
              <option value="DIGITAL">Carteira Digital</option>
              <option value="DINHEIRO">Dinheiro em Caixa</option>
            </select>
          </div>
          <div>
            <label className="label">Saldo inicial (Kz)</label>
            <input {...register('saldoInicial')} type="number" step="0.01" className="input" placeholder="0.00" />
          </div>
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="btn flex-1 justify-center">Cancelar</button>
            <button type="submit" disabled={isSubmitting} className="btn btn-primary flex-1 justify-center">
              {isSubmitting ? 'A guardar...' : 'Adicionar'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

// ── Membros ──────────────────────────────────────────────────
import { useAuth } from '../../context/AuthContext'

export function MembrosPage() {
  const { user } = useAuth()

  const membros = [
    { id: 1, nome: user?.nome || 'Administrador', email: user?.email || '', perfil: 'ADMIN', ativo: true },
    { id: 2, nome: 'Maria Afonso', email: 'maria@sfpf.ao', perfil: 'MEMBRO', ativo: true },
    { id: 3, nome: 'Pedro Afonso', email: 'pedro@sfpf.ao', perfil: 'CONVIDADO', ativo: true },
  ]

  const perfilBadge = {
    ADMIN:     'badge-admin',
    MEMBRO:    'badge-membro',
    CONVIDADO: 'badge-guest',
  }

  const initials = (nome) => nome.split(' ').slice(0,2).map(n=>n[0]).join('').toUpperCase()
  const avatarBg = { ADMIN: 'bg-purple-100 text-purple-700', MEMBRO: 'bg-blue-100 text-blue-700', CONVIDADO: 'bg-gray-100 text-gray-600' }

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Membros da Família</h1>
          <p className="text-sm text-gray-400">Gestão de utilizadores e permissões</p>
        </div>
      </div>

      <div className="card divide-y divide-gray-50">
        {membros.map(m => (
          <div key={m.id} className="flex items-center gap-4 px-5 py-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${avatarBg[m.perfil]}`}>
              {initials(m.nome)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-800 text-sm">{m.nome}</p>
              <p className="text-xs text-gray-400">{m.email}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`badge ${perfilBadge[m.perfil]}`}>{m.perfil}</span>
              <span className="badge bg-accent-light text-accent-dark">Activo</span>
            </div>
          </div>
        ))}
      </div>

      <div className="card p-5 bg-amber-50 border-amber-100">
        <h3 className="text-sm font-semibold text-amber-800 mb-2">Permissões por perfil</h3>
        <div className="text-xs text-amber-700 space-y-1">
          <p><strong>ADMIN:</strong> Acesso total — gestão de membros, orçamentos, relatórios e configurações.</p>
          <p><strong>MEMBRO:</strong> Pode registar transacções e consultar orçamentos e relatórios.</p>
          <p><strong>CONVIDADO:</strong> Acesso apenas de leitura ao dashboard e transacções próprias.</p>
        </div>
      </div>
    </div>
  )
}
