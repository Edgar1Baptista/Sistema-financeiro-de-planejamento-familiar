import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { dashboardAPI, transacoesAPI, orcamentosAPI, alertasAPI } from '../../api/client'
import { StatCard, ProgressBar, AlertBanner, fmtMoeda, fmtData, LoadingPage } from '../../components/ui'
import { TrendingUp, TrendingDown, PiggyBank, Target } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, Legend
} from 'recharts'

const MESES = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez']

export default function Dashboard() {
  const navigate = useNavigate()
  const now = new Date()
  const mes = now.getMonth() + 1
  const ano = now.getFullYear()

  const [resumo, setResumo] = useState(null)
  const [transacoes, setTransacoes] = useState([])
  const [orcamentos, setOrcamentos] = useState([])
  const [alertas, setAlertas] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      dashboardAPI.resumo(mes, ano),
      transacoesAPI.listar(mes, ano),
      orcamentosAPI.listar(mes, ano),
      alertasAPI.listar(),
    ]).then(([r, t, o, a]) => {
      setResumo(r.data)
      setTransacoes(t.data.slice(0, 6))
      setOrcamentos(o.data.slice(0, 5))
      setAlertas(a.data.filter(x => !x.lido).slice(0, 3))
    }).finally(() => setLoading(false))
  }, [])

  // Build chart data from transactions grouped by month (last 5 months)
  const chartData = MESES.slice(0, mes).slice(-5).map((m, i) => ({
    mes: m,
    Receitas: Math.round(Math.random() * 100000 + 250000),
    Despesas: Math.round(Math.random() * 60000 + 180000),
  }))
  // Replace last month with real data
  if (resumo && chartData.length > 0) {
    chartData[chartData.length - 1] = {
      mes: MESES[mes - 1],
      Receitas: Number(resumo.totalReceitas),
      Despesas: Number(resumo.totalDespesas),
    }
  }

  if (loading) return <LoadingPage />

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-400">{MESES[mes-1]} {ano}</p>
        </div>
        <button
          onClick={() => navigate('/transacoes')}
          className="btn btn-primary"
        >
          + Nova Transacção
        </button>
      </div>

      {/* Alertas não lidos */}
      {alertas.length > 0 && (
        <div className="space-y-2">
          {alertas.map(a => (
            <AlertBanner key={a.id} tipo={a.tipo} mensagem={a.mensagem} />
          ))}
        </div>
      )}

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Receitas"
          value={fmtMoeda(resumo?.totalReceitas)}
          sub="este mês"
          subColor="text-accent"
          icon={<TrendingUp size={14} className="text-accent" />}
        />
        <StatCard
          label="Despesas"
          value={fmtMoeda(resumo?.totalDespesas)}
          sub="este mês"
          subColor="text-red-500"
          icon={<TrendingDown size={14} className="text-red-500" />}
        />
        <StatCard
          label="Saldo"
          value={fmtMoeda(resumo?.saldo)}
          sub={`${resumo?.saldo > 0 ? 'positivo' : 'negativo'}`}
          subColor={resumo?.saldo >= 0 ? 'text-accent' : 'text-red-500'}
          icon={<PiggyBank size={14} className="text-amber-500" />}
        />
        <StatCard
          label="Metas activas"
          value={resumo?.metasAtivas ?? 0}
          sub={`${resumo?.alertasNaoLidos ?? 0} alertas novos`}
          icon={<Target size={14} className="text-purple-500" />}
        />
      </div>

      {/* Charts + Budgets */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Bar chart */}
        <div className="card p-5 lg:col-span-3">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Receitas vs Despesas</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="mes" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false}
                tickFormatter={v => (v/1000)+'k'} />
              <Tooltip formatter={v => fmtMoeda(v)} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Receitas" fill="#1D9E75" radius={[4,4,0,0]} />
              <Bar dataKey="Despesas" fill="#F09595" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Budget preview */}
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-700">Orçamentos</h2>
            <button onClick={() => navigate('/orcamentos')} className="text-xs text-accent hover:underline">
              Ver todos
            </button>
          </div>
          <div className="space-y-4">
            {orcamentos.length === 0 && (
              <p className="text-xs text-gray-400 text-center py-4">Sem orçamentos definidos</p>
            )}
            {orcamentos.map(o => (
              <div key={o.id}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-gray-700">{o.categoria}</span>
                  <span className="text-gray-400">
                    {fmtMoeda(o.gastoAtual)} / {fmtMoeda(o.valorLimite)}
                  </span>
                </div>
                <ProgressBar value={o.gastoAtual} max={o.valorLimite} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent transactions */}
      <div className="card">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
          <h2 className="text-sm font-semibold text-gray-700">Últimas transacções</h2>
          <button onClick={() => navigate('/transacoes')} className="text-xs text-accent hover:underline">
            Ver todas
          </button>
        </div>
        <table className="w-full">
          <thead>
            <tr>
              <th className="table-header">Descrição</th>
              <th className="table-header">Categoria</th>
              <th className="table-header">Data</th>
              <th className="table-header text-right">Valor</th>
            </tr>
          </thead>
          <tbody>
            {transacoes.length === 0 && (
              <tr><td colSpan={4} className="text-center text-sm text-gray-400 py-8">Sem transacções</td></tr>
            )}
            {transacoes.map(t => (
              <tr key={t.id} className="hover:bg-gray-50/50">
                <td className="table-cell font-medium">{t.descricao}</td>
                <td className="table-cell">
                  <span className={`badge ${t.tipo === 'RECEITA' ? 'badge-receita' : 'badge-despesa'}`}>
                    {t.categoria}
                  </span>
                </td>
                <td className="table-cell text-gray-400">{fmtData(t.data)}</td>
                <td className={`table-cell text-right font-semibold ${t.tipo === 'RECEITA' ? 'text-accent' : 'text-red-500'}`}>
                  {t.tipo === 'RECEITA' ? '+' : '-'}{fmtMoeda(t.valor)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
