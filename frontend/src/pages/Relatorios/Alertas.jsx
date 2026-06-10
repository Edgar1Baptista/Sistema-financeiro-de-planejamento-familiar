import React, { useEffect, useState, useCallback } from 'react'
import { alertasAPI } from '../../api/client'
import { AlertBanner, Spinner, EmptyState } from '../../components/ui'
import { CheckCheck } from 'lucide-react'

export default function Alertas() {
  const [alertas, setAlertas] = useState([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(() => {
    setLoading(true)
    alertasAPI.listar().then(r => setAlertas(r.data)).finally(() => setLoading(false))
  }, [])

  useEffect(() => { load() }, [load])

  const marcarLido = async (id) => {
    await alertasAPI.marcarLido(id)
    load()
  }

  const marcarTodos = async () => {
    await alertasAPI.marcarTodosLidos()
    load()
  }

  const naoLidos = alertas.filter(a => !a.lido).length

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Alertas</h1>
          <p className="text-sm text-gray-400">{naoLidos} não lido{naoLidos !== 1 ? 's' : ''}</p>
        </div>
        {naoLidos > 0 && (
          <button onClick={marcarTodos} className="btn">
            <CheckCheck size={14} /> Marcar todos como lidos
          </button>
        )}
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Spinner size={8} /></div>
      ) : alertas.length === 0 ? (
        <EmptyState icon="🔔" title="Sem alertas" desc="Não existem alertas no seu sistema." />
      ) : (
        <div className="space-y-2">
          {alertas.map(a => (
            <div key={a.id} className={`transition-opacity ${a.lido ? 'opacity-50' : ''}`}>
              <AlertBanner
                tipo={a.tipo}
                mensagem={a.mensagem}
                onClose={!a.lido ? () => marcarLido(a.id) : undefined}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
