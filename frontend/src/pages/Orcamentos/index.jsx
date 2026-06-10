// ── Orcamentos ──────────────────────────────────────────────
import React, { useEffect, useState, useCallback } from 'react'
import { orcamentosAPI, categoriasAPI } from '../../api/client'
import { Modal, ProgressBar, fmtMoeda, Spinner, EmptyState } from '../../components/ui'
import { useForm } from 'react-hook-form'
import { Plus, Pencil, Trash2 } from 'lucide-react'

export function OrcamentosPage() {
  const now = new Date()
  const [mes, setMes] = useState(now.getMonth() + 1)
  const [ano, setAno] = useState(now.getFullYear())
  const [orcamentos, setOrcamentos] = useState([])
  const [categorias, setCategorias] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const { register, handleSubmit, reset, setValue, formState: { isSubmitting } } = useForm()

  const load = useCallback(() => {
    setLoading(true)
    Promise.all([orcamentosAPI.listar(mes, ano), categoriasAPI.listar()])
      .then(([o, c]) => { setOrcamentos(o.data); setCategorias(c.data.filter(x => x.tipo === 'DESPESA')) })
      .finally(() => setLoading(false))
  }, [mes, ano])

  useEffect(() => { load() }, [load])

  const openModal = (orc = null) => {
    setEditing(orc)
    if (orc) { setValue('valorLimite', orc.valorLimite); setValue('idCategoria', orc.idCategoria) }
    else reset({ mes, ano })
    setModalOpen(true)
  }

  const onSubmit = async (data) => {
    const payload = { ...data, valorLimite: parseFloat(data.valorLimite), mes: parseInt(data.mes || mes), ano: parseInt(data.ano || ano), idCategoria: parseInt(data.idCategoria) }
    if (editing) await orcamentosAPI.atualizar(editing.id, payload)
    else await orcamentosAPI.criar(payload)
    setModalOpen(false); setEditing(null); load()
  }

  const onDelete = async (id) => {
    if (!confirm('Eliminar orçamento?')) return
    await orcamentosAPI.eliminar(id); load()
  }

  const MESES = ['','Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro']

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Orçamentos</h1>
          <p className="text-sm text-gray-400">Limite mensal por categoria</p>
        </div>
        <button onClick={() => openModal()} className="btn btn-primary"><Plus size={14} />Novo Orçamento</button>
      </div>

      <div className="flex gap-3 items-center">
        <select className="input w-40" value={mes} onChange={e => setMes(+e.target.value)}>
          {MESES.slice(1).map((m, i) => <option key={i+1} value={i+1}>{m}</option>)}
        </select>
        <select className="input w-28" value={ano} onChange={e => setAno(+e.target.value)}>
          {[2024,2025,2026].map(a => <option key={a}>{a}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Spinner size={8} /></div>
      ) : orcamentos.length === 0 ? (
        <EmptyState icon="💰" title="Sem orçamentos" desc={`Defina limites para ${MESES[mes]}.`} action={<button onClick={() => openModal()} className="btn btn-primary"><Plus size={14}/>Criar orçamento</button>} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {orcamentos.map(o => {
            const pct = o.percentagemGasta
            const statusColor = pct >= 100 ? 'text-red-600' : pct >= 80 ? 'text-amber-600' : 'text-accent'
            const badge = pct >= 100 ? 'bg-red-100 text-red-700' : pct >= 80 ? 'bg-amber-100 text-amber-700' : 'bg-accent-light text-accent-dark'
            return (
              <div key={o.id} className="card p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-800">{o.categoria}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {fmtMoeda(o.gastoAtual)} de {fmtMoeda(o.valorLimite)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className={`badge ${badge}`}>{pct.toFixed(0)}%</span>
                    <button onClick={() => openModal(o)} className="text-gray-300 hover:text-gray-600 p-1"><Pencil size={12}/></button>
                    <button onClick={() => onDelete(o.id)} className="text-gray-300 hover:text-red-500 p-1"><Trash2 size={12}/></button>
                  </div>
                </div>
                <ProgressBar value={o.gastoAtual} max={o.valorLimite} />
                <div className={`text-xs mt-2 font-medium ${statusColor}`}>
                  {pct >= 100 ? '⚠️ Orçamento excedido' : pct >= 80 ? '⚡ Atenção: quase no limite' : `✓ ${fmtMoeda(o.valorLimite - o.gastoAtual)} disponível`}
                </div>
              </div>
            )
          })}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => { setModalOpen(false); setEditing(null) }} title={editing ? 'Editar Orçamento' : 'Novo Orçamento'}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {!editing && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Mês</label>
                <select {...register('mes')} defaultValue={mes} className="input">
                  {MESES.slice(1).map((m,i) => <option key={i+1} value={i+1}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Ano</label>
                <select {...register('ano')} defaultValue={ano} className="input">
                  {[2024,2025,2026].map(a => <option key={a}>{a}</option>)}
                </select>
              </div>
            </div>
          )}
          {!editing && (
            <div>
              <label className="label">Categoria</label>
              <select {...register('idCategoria', { required: true })} className="input">
                <option value="">Seleccionar categoria...</option>
                {categorias.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
              </select>
            </div>
          )}
          <div>
            <label className="label">Limite (Kz)</label>
            <input {...register('valorLimite', { required: true, min: 1 })} type="number" step="0.01" className="input" placeholder="0.00" />
          </div>
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={() => { setModalOpen(false); setEditing(null) }} className="btn flex-1 justify-center">Cancelar</button>
            <button type="submit" disabled={isSubmitting} className="btn btn-primary flex-1 justify-center">
              {isSubmitting ? <Spinner size={4}/> : editing ? 'Guardar' : 'Criar'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
