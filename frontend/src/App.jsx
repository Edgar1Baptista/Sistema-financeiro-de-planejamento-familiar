import React, { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Layout from './components/layout/Layout'
import { LoadingPage } from './components/ui'
import { alertasAPI } from './api/client'

// Pages
import { LoginPage, RegisterPage } from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Transacoes from './pages/Transacoes'
import { OrcamentosPage } from './pages/Orcamentos'
import Metas from './pages/Metas'
import Relatorios from './pages/Relatorios'
import Alertas from './pages/Relatorios/Alertas'
import { ContasPage } from './pages/Contas'
import Membros from './pages/Membros'

// ── Protected route ──────────────────────────────────────────
function Protected({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <LoadingPage />
  if (!user) return <Navigate to="/login" replace />
  return children
}

// ── App Shell ────────────────────────────────────────────────
function AppShell() {
  const { user } = useAuth()
  const [alertasCount, setAlertasCount] = useState(0)

  useEffect(() => {
    if (!user) return
    alertasAPI.listar()
      .then(r => setAlertasCount(r.data.filter(a => !a.lido).length))
      .catch(() => {})
    const interval = setInterval(() => {
      alertasAPI.listar()
        .then(r => setAlertasCount(r.data.filter(a => !a.lido).length))
        .catch(() => {})
    }, 60000) // poll every 60s
    return () => clearInterval(interval)
  }, [user])

  return (
    <Protected>
      <Layout alertasCount={alertasCount}>
        <Routes>
          <Route path="/"           element={<Dashboard />} />
          <Route path="/transacoes" element={<Transacoes />} />
          <Route path="/orcamentos" element={<OrcamentosPage />} />
          <Route path="/metas"      element={<Metas />} />
          <Route path="/relatorios" element={<Relatorios />} />
          <Route path="/alertas"    element={<Alertas />} />
          <Route path="/contas"     element={<ContasPage />} />
          <Route path="/membros"    element={<Membros />} />
          <Route path="*"           element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Protected>
  )
}

// ── Root ─────────────────────────────────────────────────────
export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login"    element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/*"        element={<AppShell />} />
      </Routes>
    </AuthProvider>
  )
}
