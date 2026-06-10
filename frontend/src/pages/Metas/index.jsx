import React, { useEffect, useState, useCallback } from 'react'
import { metasAPI } from '../../api/client'
import { Modal, ProgressBar, fmtMoeda, fmtData, Spinner, EmptyState } from '../../components/ui'
import { useForm } from 'react-hook-form'
import { Plus, Trash2, PiggyBank } from 'lucide-react'

export default function Metas() {
  const [metas, setMetas] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalNew, setModalNew] = useState(false)
  const [modalDep, setModalDep] = useState(null) // meta id
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm()
  const { register: regDep, handleSubmit: hdlDep, reset: resetDep, formState: { isSubmitting: depLoading } } = useForm()

  const load = useCallback(() => {
    setLoading(true)
    metasAPI.listar().then(r => setMetas(r.data)).finally(() => setLoading(false))
  }, [])

  useEffect(() => { load() }, [load])

  const onCreate = async (data) => {
    await metasAPI.criar({ ...data, valorAlvo: parseFloat(data.valorAlvo) })
    reset(); setModalNew(false); load()
  }

  const onDepositar = async (data) => {
    await metasAPI.depositar(modalDep, parseFloat(data.valor))
    resetDep(); setModalDep(null); load()
  }

  const onDelete = async (id) => {
    if (!confirm('Eliminar esta meta?')) return
    await metasAPI.eliminar(id); load()
  }

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Metas de Poupança</h1>
          <p className="text-sm text-gray-400">Objectivos financeiros da família</p>
        </div>
        <button onClick={() => setModalNew(true)} className="btn btn-primary">
          <Plus size={14} /> Nova Meta
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Spinner size={8} /></div>
      ) : metas.length === 0 ? (
        <EmptyState icon="🎯" title="Sem metas" desc="Defina o primeiro objectivo financeiro da família." action={<button onClick={() => setModalNew(true)} className="btn btn-primary"><Plus size={14}/>Criar meta</button>} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {metas.map(m => {
            const pct = m.progresso
            const icons = ['✈️','🏠','📚','🚗','💍','🏖️','🎓','💻']
            const icon = icons[m.id % icons.length]
            return (
              <div key={m.id} className={`card p-5 ${m.completa ? 'ring-2 ring-accent' : ''}`}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{icon}</span>
                    <div>
                      <h3 className="font-semibold text-gray-800 text-sm">{m.descricao}</h3>
                      <p className="text-xs text-gray-400">Prazo: {fmtData(m.dataFim)}</p>
                    </div>
                  </div>
                  <button onClick={() => onDelete(m.id)} className="text-gray-300 hover:text-red-500">
                    <Trash2 size={13} />
                  </button>
                </div>

                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-500">{fmtMoeda(m.valorAtual)}</span>
                  <span className="font-semibold text-gray-700">{fmtMoeda(m.valorAlvo)}</span>
                </div>
                <ProgressBar value={m.valorAtual} max={m.valorAlvo} />
                <div className="flex items-center justify-between mt-3">
                  <span className={`text-sm font-bold ${m.completa ? 'text-accent' : 'text-gray-700'}`}>
                    {pct.toFixed(1)}% {m.completa && '🎉'}
                  </span>
                  {!m.completa && (
                    <button
                      onClick={() => setModalDep(m.id)}
                      className="btn btn-sm btn-primary"
                    >
                      <PiggyBank size={12} /> Depositar
                    </button>
                  )}
                  {m.completa && <span className="badge badge-receita">Concluída!</span>}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Modal nova meta */}
      <Modal open={modalNew} onClose={() => setModalNew(false)} title="Nova Meta de Poupança">
        <form onSubmit={handleSubmit(onCreate)} className="space-y-4">
          <div>
            <label className="label">Descrição</label>
            <input {...register('descricao', { required: true })} className="input" placeholder="Ex: Viagem familiar" />
          </div>
          <div>
            <label className="label">Valor alvo (Kz)</label>
            <input {...register('valorAlvo', { required: true, min: 1 })} type="number" className="input" placeholder="0.00" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Data início</label>
              <input {...register('dataInicio', { required: true })} type="date" className="input" />
            </div>
            <div>
              <label className="label">Data fim</label>
              <input {...register('dataFim', { required: true })} type="date" className="input" />
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={() => setModalNew(false)} className="btn flex-1 justify-center">Cancelar</button>
            <button type="submit" disabled={isSubmitting} className="btn btn-primary flex-1 justify-center">
              {isSubmitting ? <Spinner size={4}/> : 'Criar Meta'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal depositar */}
      <Modal open={!!modalDep} onClose={() => setModalDep(null)} title="Depositar na Meta">
        <form onSubmit={hdlDep(onDepositar)} className="space-y-4">
          <div>
            <label className="label">Valor a depositar (Kz)</label>
            <input {...regDep('valor', { required: true, min: 1 })} type="number" step="0.01" className="input" placeholder="0.00" autoFocus />
          </div>
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={() => setModalDep(null)} className="btn flex-1 justify-center">Cancelar</button>
            <button type="submit" disabled={depLoading} className="btn btn-primary flex-1 justify-center">
              {depLoading ? <Spinner size={4}/> : 'Confirmar'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
