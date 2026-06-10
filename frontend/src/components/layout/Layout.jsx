import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  LayoutDashboard, ArrowLeftRight, Wallet, Target,
  BarChart2, Users, Building2, LogOut, Bell, ChevronRight
} from 'lucide-react'
import { clsx } from 'clsx'

const NAV = [
  { to: '/',            icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/transacoes',  icon: ArrowLeftRight,  label: 'Transacções' },
  { to: '/orcamentos',  icon: Wallet,          label: 'Orçamentos' },
  { to: '/metas',       icon: Target,          label: 'Metas de Poupança' },
  { to: '/relatorios',  icon: BarChart2,        label: 'Relatórios' },
  { to: '/contas',      icon: Building2,        label: 'Contas Bancárias' },
  { to: '/membros',     icon: Users,            label: 'Membros' },
]

export default function Layout({ children, alertasCount = 0 }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)

  const initials = user?.nome
    ? user.nome.split(' ').slice(0,2).map(n => n[0]).join('').toUpperCase()
    : 'U'

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">

      {/* Sidebar */}
      <aside className={clsx(
        'flex flex-col bg-white border-r border-gray-100 transition-all duration-200 flex-shrink-0',
        collapsed ? 'w-16' : 'w-56'
      )}>
        {/* Logo */}
        <div className="px-4 py-5 border-b border-gray-100">
          {collapsed ? (
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-white font-bold text-xs mx-auto">S</div>
          ) : (
            <>
              <div className="inline-block bg-accent text-white text-xs font-bold px-2 py-0.5 rounded mb-1">SFPF</div>
              <p className="text-xs text-gray-400 truncate">{user?.nome?.split(' ')[0]}'s Família</p>
            </>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 p-2 space-y-0.5 overflow-y-auto">
          {NAV.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                clsx('sidebar-item', isActive && 'active')
              }
              title={collapsed ? label : undefined}
            >
              <Icon size={16} className="flex-shrink-0" />
              {!collapsed && <span className="truncate">{label}</span>}
              {!collapsed && to === '/relatorios' && alertasCount > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {alertasCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User + collapse */}
        <div className="border-t border-gray-100 p-2 space-y-1">
          <button
            onClick={() => navigate('/alertas')}
            className="sidebar-item w-full relative"
            title={collapsed ? 'Alertas' : undefined}
          >
            <Bell size={16} className="flex-shrink-0" />
            {!collapsed && <span>Alertas</span>}
            {alertasCount > 0 && (
              <span className="absolute top-1 left-5 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {alertasCount}
              </span>
            )}
          </button>

          <button onClick={logout} className="sidebar-item w-full text-red-500 hover:bg-red-50 hover:text-red-600">
            <LogOut size={16} className="flex-shrink-0" />
            {!collapsed && <span>Sair</span>}
          </button>

          <button
            onClick={() => setCollapsed(c => !c)}
            className="sidebar-item w-full"
          >
            <ChevronRight size={16} className={clsx('flex-shrink-0 transition-transform', collapsed && 'rotate-180')} />
            {!collapsed && <span className="text-xs text-gray-400">Recolher</span>}
          </button>

          {!collapsed && (
            <div className="flex items-center gap-2 px-2 py-2">
              <div className="w-7 h-7 rounded-full bg-accent-light text-accent-dark text-xs font-bold flex items-center justify-center flex-shrink-0">
                {initials}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-gray-800 truncate">{user?.nome}</p>
                <p className="text-xs text-gray-400">{user?.perfil}</p>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
