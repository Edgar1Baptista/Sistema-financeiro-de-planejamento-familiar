import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

// Attach JWT on every request
api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('sfpf_token')
  if (token) cfg.headers.Authorization = `Bearer ${token}`
  return cfg
})

// Redirect to login on 401
api.interceptors.response.use(
  r => r,
  err => {
    if (err.response?.status === 401) {
      localStorage.clear()
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// ── Auth ─────────────────────────────────────────────────────
export const authAPI = {
  login:    data => api.post('/auth/login', data),
  register: data => api.post('/auth/register', data),
}

// ── Dashboard ────────────────────────────────────────────────
export const dashboardAPI = {
  resumo: (mes, ano) => api.get('/dashboard', { params: { mes, ano } }),
}

// ── Transacoes ───────────────────────────────────────────────
export const transacoesAPI = {
  listar:  (mes, ano) => api.get('/transacoes', { params: mes ? { mes, ano } : {} }),
  criar:   data => api.post('/transacoes', data),
  eliminar: id => api.delete(`/transacoes/${id}`),
}

// ── Orcamentos ───────────────────────────────────────────────
export const orcamentosAPI = {
  listar:   (mes, ano) => api.get('/orcamentos', { params: { mes, ano } }),
  criar:    data => api.post('/orcamentos', data),
  atualizar: (id, data) => api.put(`/orcamentos/${id}`, data),
  eliminar:  id => api.delete(`/orcamentos/${id}`),
}

// ── Metas ────────────────────────────────────────────────────
export const metasAPI = {
  listar:       () => api.get('/metas'),
  criar:        data => api.post('/metas', data),
  depositar:    (id, valor) => api.patch(`/metas/${id}/depositar`, null, { params: { valor } }),
  eliminar:     id => api.delete(`/metas/${id}`),
}

// ── Categorias ───────────────────────────────────────────────
export const categoriasAPI = {
  listar: () => api.get('/categorias'),
  criar:  data => api.post('/categorias', data),
}

// ── Contas ───────────────────────────────────────────────────
export const contasAPI = {
  listar: () => api.get('/contas'),
  criar:  data => api.post('/contas', data),
}

// ── Alertas ──────────────────────────────────────────────────
export const alertasAPI = {
  listar:          () => api.get('/alertas'),
  marcarLido:      id => api.patch(`/alertas/${id}/lido`),
  marcarTodosLidos: () => api.patch('/alertas/lidos'),
}

export default api
