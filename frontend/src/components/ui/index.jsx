import React from 'react'
import { clsx } from 'clsx'

// ── Spinner ──────────────────────────────────────────────────
export function Spinner({ size = 5 }) {
  return (
    <div className={`w-${size} h-${size} border-2 border-accent border-t-transparent rounded-full animate-spin`} />
  )
}

// ── LoadingPage ──────────────────────────────────────────────
export function LoadingPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <Spinner size={10} />
    </div>
  )
}

// ── EmptyState ───────────────────────────────────────────────
export function EmptyState({ icon, title, desc, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-base font-semibold text-gray-700 mb-1">{title}</h3>
      <p className="text-sm text-gray-400 mb-4">{desc}</p>
      {action}
    </div>
  )
}

// ── Modal ────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 z-10 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl leading-none">&times;</button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  )
}

// ── FormField ────────────────────────────────────────────────
export function FormField({ label, error, children }) {
  return (
    <div className="mb-4">
      {label && <label className="label">{label}</label>}
      {children}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  )
}

// ── ProgressBar ──────────────────────────────────────────────
export function ProgressBar({ value, max = 100, className }) {
  const pct = Math.min((value / max) * 100, 100)
  const color = pct >= 100 ? 'bg-red-500' : pct >= 80 ? 'bg-amber-500' : 'bg-accent'
  return (
    <div className={clsx('progress-bar', className)}>
      <div className={clsx('progress-fill', color)} style={{ width: `${pct}%` }} />
    </div>
  )
}

// ── Stat Card ────────────────────────────────────────────────
export function StatCard({ label, value, sub, subColor = 'text-gray-400', icon }) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-2 text-xs text-gray-400 font-medium mb-2">
        {icon && <span>{icon}</span>}
        {label}
      </div>
      <div className="text-2xl font-bold text-gray-900 leading-tight">{value}</div>
      {sub && <div className={clsx('text-xs mt-1', subColor)}>{sub}</div>}
    </div>
  )
}

// ── Alert Banner ─────────────────────────────────────────────
export function AlertBanner({ tipo, mensagem, onClose }) {
  const styles = {
    ORCAMENTO_100: 'bg-red-50 border-red-200 text-red-800',
    ORCAMENTO_80:  'bg-amber-50 border-amber-200 text-amber-800',
    META_CONCLUIDA:'bg-accent-light border-green-200 text-accent-dark',
    INFO:          'bg-blue-50 border-blue-200 text-blue-800',
  }
  return (
    <div className={clsx('flex items-start gap-3 px-4 py-3 rounded-lg border text-sm', styles[tipo] || styles.INFO)}>
      <span className="flex-1">{mensagem}</span>
      {onClose && <button onClick={onClose} className="opacity-60 hover:opacity-100">✕</button>}
    </div>
  )
}

// ── fmt helpers ──────────────────────────────────────────────
export const fmtMoeda = (v) =>
  new Intl.NumberFormat('pt-AO', { minimumFractionDigits: 0 }).format(v ?? 0) + ' Kz'

export const fmtData = (d) =>
  d ? new Date(d).toLocaleDateString('pt-AO') : '—'
