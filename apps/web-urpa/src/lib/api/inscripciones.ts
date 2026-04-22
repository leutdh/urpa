import type { Pareja } from '@urpa/types'
import { http } from './client'

type InscribirsePayload = { torneoId: number; jugador2Id?: number }

type EsperaEntry = {
  id: number
  torneoId: number
  jugador1Id: number
  jugador2Id: number | null
  createdAt: string
}

export const inscripcionesApi = {
  getByTorneo: (torneoId: number) =>
    http.get<Pareja[]>(`/inscripciones/torneo/${torneoId}`),

  getEspera: (torneoId: number) =>
    http.get<EsperaEntry[]>(`/inscripciones/torneo/${torneoId}/espera`),

  inscribirse: (data: InscribirsePayload, token: string) =>
    http.post<Pareja>('/inscripciones', data, token),

  addEspera: (data: InscribirsePayload, token: string) =>
    http.post<EsperaEntry>('/inscripciones/espera', data, token),

  cancelar: (id: number, token: string) =>
    http.delete<{ success: boolean }>(`/inscripciones/${id}`, token),
}
