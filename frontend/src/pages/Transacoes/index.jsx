import React, { useEffect, useState, useCallback } from 'react'
import { transacoesAPI, categoriasAPI, contasAPI } from '../../api/client'
import { Modal, fmtMoeda, fmtData, Spinner, EmptyState } from '../../components/ui'
import { useForm } from 'react-hook-form'
import { Plus, Trash2, Search } from 'lucide-react'

const MESES = ['','Janeiro','Fevereiro','Março','Abril','Maio','Junho',
               'Julho','Agosto','Setembro','Outubro','Novembro','Dezembro']

export default function Transacoes() {
  const now  = new Date()
  const dataHoje = now.toISOString().split('T')[0]

  const [mes,       setMes]       = useState(now.getMonth() + 1)
  const [ano,       setAno]       = useState(now.getFullYear())
  const [transacoes, setTransacoes] = useState([])
  const [todasCats,  setTodasCats]  = useState([])   // todas as categorias carregadas
  const [contas,    setContas]    = useState([])
  const [loading,   setLoading]   = useState(true)
  const [erroLoad,  setErroLoad]  = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [search,    setSearch]    = useState('')

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { isSubmitting, errors }
  } = useForm({
    defaultValues: { tipo: 'DESPESA', data: dataHoje }
  })

  // Observa o campo tipo em tempo real
  const tipoActual = watch('tipo')

  // Filtra categorias pelo tipo seleccionado no formulário
  const catsFiltradas = todasCats.filter(c => c.tipo === tipoActual)

  // ── Carregamento de dados ────────────────────────────────
  const load = useCallback(() => {
    setLoading(true)
    setErroLoad('')
    Promise.all([
      transacoesAPI.listar(mes, ano),
      categoriasAPI.listar(),
      contasAPI.listar(),
    ])
      .then(([t, c, ct]) => {
        setTransacoes(t.data   || [])
        setTodasCats(c.data    || [])
        setContas(ct.data      || [])
      })
      .catch(err => {
        console.error('Erro ao carregar dados:', err)
        setErroLoad('Não foi possível carregar os dados. Verifique se o backend está a correr.')
      })
      .finally(() => setLoading(false))
  }, [mes, ano])

  useEffect(() => { load() }, [load])

  // ── Submissão do formulário ──────────────────────────────
  const onSubmit = async (data) => {
    try {
      await transacoesAPI.criar({
        descricao:   data.descricao,
        valor:       parseFloat(data.valor),
        tipo:        data.tipo,
        data:        data.data,
        idCategoria: parseInt(data.idCategoria),
        idConta:     parseInt(data.idConta),
      })
      reset({ tipo: 'DESPESA', data: dataHoje })
      setModalOpen(false)
      load()
    } catch (err) {
      console.error('Erro ao criar transacção:', err)
      alert('Erro ao registar transacção. Verifique os dados e tente novamente.')
    }
  }

  const onDelete = async (id) => {
    if (!confirm('Eliminar esta transacção?')) return
    try {
      await transacoesAPI.eliminar(id)
      load()
    } catch {
      alert('Erro ao eliminar transacção.')
    }
  }

  // ── Filtro de pesquisa ───────────────────────────────────
  const filtered = transacoes.filter(t =>
    (t.descricao || '').toLowerCase().includes(search.toLowerCase()) ||
    (t.categoria || '').toLowerCase().includes(search.toLowerCase())
  )

  const totalReceitas = transacoes
    .filter(t => t.tipo === 'RECEITA')
    .reduce((s, t) => s + Number(t.valor), 0)

  const totalDespesas = transacoes
    .filter(t => t.tipo === 'DESPESA')
    .reduce((s, t) => s + Number(t.valor), 0)

  // ── Render ───────────────────────────────────────────────
  return (
    <div className="p-6 space-y-5">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Transacções</h1>
          <p className="text-sm text-gray-400">Registo de receitas e despesas</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="btn btn-primary">
          <Plus size={14} /> Nova Transacção
        </button>
      </div>

      {/* Erro de carregamento */}
      {erroLoad && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">
          {erroLoad}
        </div>
      )}

      {/* Filtros + Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card p-4">
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="label">Mês</label>
              <select className="input" value={mes} onChange={e => setMes(+e.target.value)}>
                {MESES.slice(1).map((m, i) => (
                  <option key={i + 1} value={i + 1}>{m}</option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label className="label">Ano</label>
              <select className="input" value={ano} onChange={e => setAno(+e.target.value)}>
                {[2024, 2025, 2026, 2027].map(a => <option key={a}>{a}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="card p-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-accent-light flex items-center justify-center text-accent font-bold">↑</div>
          <div>
            <p className="text-xs text-gray-400">Total receitas</p>
            <p className="font-bold text-accent">{fmtMoeda(totalReceitas)}</p>
          </div>
        </div>

        <div className="card p-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-500 font-bold">↓</div>
          <div>
            <p className="text-xs text-gray-400">Total despesas</p>
            <p className="font-bold text-red-500">{fmtMoeda(totalDespesas)}</p>
          </div>
        </div>
      </div>

      {/* Tabela */}
      <div className="card">
        <div className="px-5 py-4 border-b border-gray-50 flex items-center gap-3">
          <Search size={14} className="text-gray-400" />
          <input
            className="flex-1 text-sm outline-none bg-transparent placeholder-gray-400"
            placeholder="Pesquisar por descrição ou categoria..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <span className="text-xs text-gray-400">{filtered.length} registos</span>
        </div>

        {loading ? (
          <div className="flex justify-center py-12"><Spinner size={8} /></div>
        ) : filtered.length === 0 ? (
          <EmptyState
            icon="💸"
            title="Sem transacções"
            desc={`Não há transacções em ${MESES[mes]} ${ano}.`}
            action={
              <button onClick={() => setModalOpen(true)} className="btn btn-primary">
                <Plus size={14} /> Registar transacção
              </button>
            }
          />
        ) : (
          <table className="w-full">
            <thead>
              <tr>
                <th className="table-header">Descrição</th>
                <th className="table-header">Categoria</th>
                <th className="table-header">Tipo</th>
                <th className="table-header">Conta</th>
                <th className="table-header">Data</th>
                <th className="table-header text-right">Valor</th>
                <th className="table-header w-8" />
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t.id} className="hover:bg-gray-50/50 group">
                  <td className="table-cell font-medium">{t.descricao}</td>
                  <td className="table-cell">{t.categoria}</td>
                  <td className="table-cell">
                    <span className={`badge ${t.tipo === 'RECEITA' ? 'badge-receita' : 'badge-despesa'}`}>
                      {t.tipo === 'RECEITA' ? 'Receita' : 'Despesa'}
                    </span>
                  </td>
                  <td className="table-cell text-gray-400 text-xs">{t.conta}</td>
                  <td className="table-cell text-gray-400">{fmtData(t.data)}</td>
                  <td className={`table-cell text-right font-bold ${t.tipo === 'RECEITA' ? 'text-accent' : 'text-red-500'}`}>
                    {t.tipo === 'RECEITA' ? '+' : '-'}{fmtMoeda(t.valor)}
                  </td>
                  <td className="table-cell">
                    <button
                      onClick={() => onDelete(t.id)}
                      className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 transition"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* ── Modal Nova Transacção ── */}
      <Modal open={modalOpen} onClose={() => { setModalOpen(false); reset({ tipo: 'DESPESA', data: dataHoje }) }} title="Nova Transacção">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* Tipo + Valor */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Tipo *</label>
              <select {...register('tipo', { required: true })} className="input">
                <option value="DESPESA">Despesa</option>
                <option value="RECEITA">Receita</option>
              </select>
            </div>
            <div>
              <label className="label">Valor (Kz) *</label>
              <input
                {...register('valor', { required: 'Campo obrigatório', min: { value: 1, message: 'Valor mínimo: 1' } })}
                type="number"
                step="0.01"
                className="input"
                placeholder="0.00"
              />
              {errors.valor && <p className="text-red-500 text-xs mt-1">{errors.valor.message}</p>}
            </div>
          </div>

          {/* Descrição */}
          <div>
            <label className="label">Descrição *</label>
            <input
              {...register('descricao', { required: 'Campo obrigatório' })}
              className="input"
              placeholder="Ex: Supermercado Shoprite"
            />
            {errors.descricao && <p className="text-red-500 text-xs mt-1">{errors.descricao.message}</p>}
          </div>

          {/* Categoria + Conta */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">
                Categoria * 
                <span className="text-gray-400 font-normal ml-1">
                  ({catsFiltradas.length} disponíveis)
                </span>
              </label>
              <select
                {...register('idCategoria', { required: 'Seleccione uma categoria' })}
                className="input"
              >
                <option value="">— Seleccionar —</option>
                {catsFiltradas.length === 0 ? (
                  <option disabled>Sem categorias para {tipoActual === 'DESPESA' ? 'Despesa' : 'Receita'}</option>
                ) : (
                  catsFiltradas.map(c => (
                    <option key={c.id} value={c.id}>{c.nome}</option>
                  ))
                )}
              </select>
              {errors.idCategoria && <p className="text-red-500 text-xs mt-1">{errors.idCategoria.message}</p>}
              {catsFiltradas.length === 0 && todasCats.length > 0 && (
                <p className="text-amber-600 text-xs mt-1">
                  Não há categorias do tipo {tipoActual === 'DESPESA' ? 'Despesa' : 'Receita'}.
                  Crie uma em <strong>Categorias</strong>.
                </p>
              )}
              {todasCats.length === 0 && !loading && (
                <p className="text-red-500 text-xs mt-1">
                  Nenhuma categoria carregada. O backend pode estar offline.
                </p>
              )}
            </div>

            <div>
              <label className="label">
                Conta *
                <span className="text-gray-400 font-normal ml-1">
                  ({contas.length} disponíveis)
                </span>
              </label>
              <select
                {...register('idConta', { required: 'Seleccione uma conta' })}
                className="input"
              >
                <option value="">— Seleccionar —</option>
                {contas.map(c => (
                  <option key={c.id} value={c.id}>{c.nomeConta}</option>
                ))}
              </select>
              {errors.idConta && <p className="text-red-500 text-xs mt-1">{errors.idConta.message}</p>}
              {contas.length === 0 && !loading && (
                <p className="text-red-500 text-xs mt-1">
                  Nenhuma conta carregada. Adicione uma em <strong>Contas Bancárias</strong>.
                </p>
              )}
            </div>
          </div>

          {/* Data */}
          <div>
            <label className="label">Data *</label>
            <input
              {...register('data', { required: 'Campo obrigatório' })}
              type="date"
              className="input"
            />
            {errors.data && <p className="text-red-500 text-xs mt-1">{errors.data.message}</p>}
          </div>

          {/* Botões */}
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => { setModalOpen(false); reset({ tipo: 'DESPESA', data: dataHoje }) }}
              className="btn flex-1 justify-center"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary flex-1 justify-center"
            >
              {isSubmitting ? <Spinner size={4} /> : 'Registar'}
            </button>
          </div>

        </form>
      </Modal>

    </div>
  )
}
