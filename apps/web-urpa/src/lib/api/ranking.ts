import type { PosicionRanking, PuntosTorneo, Temporada } from '@urpa/types'
import { http } from './client'

type RankingResponse = { temporada: Temporada; ranking: PosicionRanking[] }

type CargarPuntosPayload = {
  puntos: Array<{
    jugadorId: number
    puntos: number
    posicionFinal: 'campeon' | 'finalista' | 'semifinalista' | 'cuartos' | null
  }>
}

export const rankingApi = {
  getGeneral: () => http.get<RankingResponse>('/ranking'),

  getByCategoria: (categoria: 'masculino' | 'femenino' | 'mixto') =>
    http.get<RankingResponse>(`/ranking/categoria/${categoria}`),

  getByNivel: (nivel: string) =>
    http.get<RankingResponse>(`/ranking/nivel/${nivel}`),

  getByTorneo: (torneoId: number) =>
    http.get<PuntosTorneo[]>(`/ranking/torneo/${torneoId}`),

  cargarPuntos: (torneoId: number, data: CargarPuntosPayload, token: string) =>
    http.post<{ success: boolean }>(`/ranking/torneo/${torneoId}/puntos`, data, token),
}
