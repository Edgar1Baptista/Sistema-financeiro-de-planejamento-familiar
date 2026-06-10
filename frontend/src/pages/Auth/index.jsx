import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useForm } from 'react-hook-form'
import { Spinner } from '../../components/ui'

function AuthShell({ title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-accent-dark via-accent to-emerald-400 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-block bg-white/20 backdrop-blur text-white text-sm font-bold px-3 py-1 rounded-lg mb-3">SFPF</div>
          <h1 className="text-2xl font-bold text-white">{title}</h1>
          <p className="text-white/70 text-sm mt-1">{subtitle}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {children}
        </div>
        <p className="text-center text-white/50 text-xs mt-6">
          Instituto Superior Politécnico Metropolitano de Angola · Grupo 15
        </p>
      </div>
    </div>
  )
}

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const { register, handleSubmit, formState: { isSubmitting } } = useForm()

  const onSubmit = async ({ email, senha }) => {
    try {
      setError('')
      await login(email, senha)
      navigate('/')
    } catch {
      setError('Email ou senha incorrectos. Verifique as suas credenciais.')
    }
  }

  return (
    <AuthShell title="Bem-vindo de volta" subtitle="Sistema Financeiro de Planeamento Familiar">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="label">Email</label>
          <input
            {...register('email', { required: true })}
            type="email"
            className="input"
            placeholder="jose@sfpf.ao"
            autoComplete="email"
          />
        </div>
        <div>
          <label className="label">Senha</label>
          <input
            {...register('senha', { required: true })}
            type="password"
            className="input"
            placeholder="••••••••"
            autoComplete="current-password"
          />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full justify-center py-2.5">
          {isSubmitting ? <Spinner size={4} /> : 'Entrar'}
        </button>

        <p className="text-center text-sm text-gray-500">
          Não tem conta?{' '}
          <Link to="/register" className="text-accent font-medium hover:underline">
            Registar família
          </Link>
        </p>

        <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-500">
          <strong>Demo:</strong> jose@sfpf.ao / admin123
        </div>
      </form>
    </AuthShell>
  )
}

export function RegisterPage() {
  const { register: regAuth } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const { register, handleSubmit, formState: { isSubmitting } } = useForm()

  const onSubmit = async (data) => {
    try {
      setError('')
      await regAuth(data)
      navigate('/')
    } catch (e) {
      setError(e.response?.data?.message || 'Erro ao registar. Tente novamente.')
    }
  }

  return (
    <AuthShell title="Criar conta familiar" subtitle="Registe o seu agregado familiar">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="label">Nome completo</label>
          <input {...register('nome', { required: true })} className="input" placeholder="José Afonso" />
        </div>
        <div>
          <label className="label">Nome da família</label>
          <input {...register('nomeFamilia', { required: true })} className="input" placeholder="Família Afonso" />
        </div>
        <div>
          <label className="label">Email</label>
          <input {...register('email', { required: true })} type="email" className="input" placeholder="jose@familia.ao" />
        </div>
        <div>
          <label className="label">Senha</label>
          <input {...register('senha', { required: true, minLength: 6 })} type="password" className="input" placeholder="Mínimo 6 caracteres" />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">{error}</div>
        )}

        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full justify-center py-2.5">
          {isSubmitting ? <Spinner size={4} /> : 'Criar conta'}
        </button>

        <p className="text-center text-sm text-gray-500">
          Já tem conta?{' '}
          <Link to="/login" className="text-accent font-medium hover:underline">Entrar</Link>
        </p>
      </form>
    </AuthShell>
  )
}
