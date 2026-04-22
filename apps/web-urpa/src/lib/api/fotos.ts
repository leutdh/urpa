import type { FotoTorneo } from '@urpa/types'
import { http } from './client'

type SubirFotoPayload = { url: string; descripcion?: string }

export const fotosApi = {
  getByTorneo: (torneoId: number) =>
    http.get<FotoTorneo[]>(`/fotos/torneo/${torneoId}`),

  subir: (torneoId: number, data: SubirFotoPayload, token: string) =>
    http.post<FotoTorneo>(`/fotos/torneo/${torneoId}`, data, token),

  eliminar: (id: number, token: string) =>
    http.delete<{ success: boolean }>(`/fotos/${id}`, token),
}
