import type { Sede, Torneo } from '@urpa/types'
import { http } from './client'

export const torneosApi = {
  getAll: () => http.get<Torneo[]>('/torneos'),
  getAbiertos: () => http.get<Torneo[]>('/torneos/abiertos'),
  getById: (id: number) => http.get<Torneo>(`/torneos/${id}`),
  getSedes: (id: number) => http.get<Sede[]>(`/torneos/${id}/sedes`),
}
