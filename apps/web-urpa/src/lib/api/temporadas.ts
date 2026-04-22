import type { Temporada } from '@urpa/types'
import { http } from './client'

type CrearTemporadaPayload = {
  nombre: string
  fechaInicio: string
  fechaFin: string
}

export const temporadasApi = {
  getAll: () => http.get<Temporada[]>('/temporadas'),

  getActiva: () => http.get<Temporada>('/temporadas/activa'),

  crear: (data: CrearTemporadaPayload, token: string) =>
    http.post<Temporada>('/temporadas', data, token),

  activar: (id: number, token: string) =>
    http.put<Temporada>(`/temporadas/${id}/activar`, {}, token),
}
