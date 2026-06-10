import React, { useEffect, useState } from 'react'
import { transacoesAPI, orcamentosAPI } from '../../api/client'
import { fmtMoeda, Spinner } from '../../components/ui'
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
  LineChart, Line
} from 'recharts'

const COLORS = ['#1D9E75','#85B7EB','#FAC775','#F09595','#AFA9EC','#9FE1CB','#FCA5A5','#6EE7B7']
const MESES = ['','Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez']

function SectionTitle({ children }) {
  return <h2 className="text-sm font-semibold text-gray-700 mb-4">{children}</h2>
}

export default function Relatorios() {
  const now = new Date()
  const [mes, setMes] = useState(now.getMonth() + 1)
  const [ano, setAno] = useState(now.getFullYear())
  const [transacoes, setTransacoes] = useState([])
  const [orcamentos, setOrcamentos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    Promise.all([transacoesAPI.listar(mes, ano), orcamentosAPI.listar(mes, ano)])
      .then(([t, o]) => { setTransacoes(t.data); setOrcamentos(o.data) })
      .finally(() => setLoading(false))
  }, [mes, ano])

  const totalReceitas = transacoes.filter(t=>t.tipo==='RECEITA').reduce((s,t)=>s+Number(t.valor),0)
  const totalDespesas = transacoes.filter(t=>t.tipo==='DESPESA').reduce((s,t)=>s+Number(t.valor),0)
  const saldo = totalReceitas - totalDespesas

  // Despesas por categoria
  const despByCat = {}
  transacoes.filter(t=>t.tipo==='DESPESA').forEach(t => {
    despByCat[t.categoria] = (despByCat[t.categoria] || 0) + Number(t.valor)
  })
  const pieData = Object.entries(despByCat).map(([name, value]) => ({ name, value }))

  // Orçamento vs gasto
  const budData = orcamentos.map(o => ({
    name: o.categoria,
    Limite: Number(o.valorLimite),
    Gasto: Number(o.gastoAtual),
  }))

  // Trend (simulated for previous months)
  const trendData = Array.from({ length: mes }, (_, i) => ({
    mes: MESES[i+1],
    Receitas: i === mes - 1 ? totalReceitas : Math.round(Math.random() * 80000 + 280000),
    Despesas: i === mes - 1 ? totalDespesas : Math.round(Math.random() * 50000 + 190000),
  }))

  const MESES_FULL = ['','Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro']

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Relatórios</h1>
          <p className="text-sm text-gray-400">Análise financeira detalhada</p>
        </div>
        <div className="flex gap-2">
          <select className="input w-36" value={mes} onChange={e => setMes(+e.target.value)}>
            {MESES_FULL.slice(1).map((m,i) => <option key={i+1} value={i+1}>{m}</option>)}
          </select>
          <select className="input w-24" value={ano} onChange={e => setAno(+e.target.value)}>
            {[2024,2025,2026].map(a => <option key={a}>{a}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Spinner size={10} /></div>
      ) : (
        <>
          {/* Summary cards */}
          <div className="grid grid-cols-3 gap-4">
            <div className="card p-5 text-center">
              <p className="text-xs text-gray-400 mb-1">Total Receitas</p>
              <p className="text-2xl font-bold text-accent">{fmtMoeda(totalReceitas)}</p>
            </div>
            <div className="card p-5 text-center">
              <p className="text-xs text-gray-400 mb-1">Total Despesas</p>
              <p className="text-2xl font-bold text-red-500">{fmtMoeda(totalDespesas)}</p>
            </div>
            <div className="card p-5 text-center">
              <p className="text-xs text-gray-400 mb-1">Saldo</p>
              <p className={`text-2xl font-bold ${saldo >= 0 ? 'text-accent' : 'text-red-500'}`}>{fmtMoeda(saldo)}</p>
            </div>
          </div>

          {/* Charts row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Pie */}
            <div className="card p-5">
              <SectionTitle>Despesas por categoria</SectionTitle>
              {pieData.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-8">Sem despesas neste período</p>
              ) : (
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, percent }) => `${name} ${(percent*100).toFixed(0)}%`} labelLine={false}>
                      {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip formatter={v => fmtMoeda(v)} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>

            {/* Orçamento vs Gasto */}
            <div className="card p-5">
              <SectionTitle>Orçamento vs Gasto</SectionTitle>
              {budData.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-8">Sem orçamentos definidos</p>
              ) : (
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={budData} barSize={14}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => (v/1000)+'k'} />
                    <Tooltip formatter={v => fmtMoeda(v)} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="Limite" fill="#9FE1CB" radius={[3,3,0,0]} />
                    <Bar dataKey="Gasto" fill="#F09595" radius={[3,3,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Trend */}
          <div className="card p-5">
            <SectionTitle>Evolução mensal — {ano}</SectionTitle>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis dataKey="mes" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => (v/1000)+'k'} />
                <Tooltip formatter={v => fmtMoeda(v)} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="Receitas" stroke="#1D9E75" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Despesas" stroke="#F09595" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Transactions list for report */}
          <div className="card">
            <div className="px-5 py-4 border-b border-gray-50">
              <h2 className="text-sm font-semibold text-gray-700">
                Detalhe de transacções — {MESES_FULL[mes]} {ano}
              </h2>
            </div>
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-header">Descrição</th>
                  <th className="table-header">Categoria</th>
                  <th className="table-header">Tipo</th>
                  <th className="table-header text-right">Valor</th>
                </tr>
              </thead>
              <tbody>
                {transacoes.length === 0 ? (
                  <tr><td colSpan={4} className="text-center text-sm text-gray-400 py-8">Sem transacções neste período</td></tr>
                ) : (
                  transacoes.map(t => (
                    <tr key={t.id} className="hover:bg-gray-50/50">
                      <td className="table-cell font-medium">{t.descricao}</td>
                      <td className="table-cell">{t.categoria}</td>
                      <td className="table-cell">
                        <span className={`badge ${t.tipo === 'RECEITA' ? 'badge-receita' : 'badge-despesa'}`}>
                          {t.tipo === 'RECEITA' ? 'Receita' : 'Despesa'}
                        </span>
                      </td>
                      <td className={`table-cell text-right font-semibold ${t.tipo==='RECEITA'?'text-accent':'text-red-500'}`}>
                        {t.tipo==='RECEITA'?'+':'-'}{fmtMoeda(t.valor)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}
