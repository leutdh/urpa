import type { Noticia } from '@urpa/types'
import { http } from './client'

type CrearNoticiaPayload = {
  titulo: string
  contenido: string
  imagenUrl?: string
  estado?: 'borrador' | 'publicada'
}

type ActualizarNoticiaPayload = Partial<CrearNoticiaPayload>

export const noticiasApi = {
  getAll: () => http.get<Noticia[]>('/noticias'),

  getById: (id: number) => http.get<Noticia>(`/noticias/${id}`),

  crear: (data: CrearNoticiaPayload, token: string) =>
    http.post<Noticia>('/noticias', data, token),

  actualizar: (id: number, data: ActualizarNoticiaPayload, token: string) =>
    http.put<Noticia>(`/noticias/${id}`, data, token),

  eliminar: (id: number, token: string) =>
    http.delete<{ success: boolean }>(`/noticias/${id}`, token),
}
