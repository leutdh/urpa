import type { Organizador, SerietTorneo } from '@urpa/types'
import { http } from './client'

type CrearOrganizadorPayload = {
  nombre: string
  logoUrl?: string
  contacto?: string
}

type CrearSeriePayload = {
  nombre: string
  multiplicadorPuntos?: string
}

export const organizadoresApi = {
  getAll: () => http.get<Organizador[]>('/organizadores'),

  getById: (id: number) => http.get<Organizador>(`/organizadores/${id}`),

  getSeries: (organizadorId: number) =>
    http.get<SerietTorneo[]>(`/organizadores/${organizadorId}/series`),

  crear: (data: CrearOrganizadorPayload, token: string) =>
    http.post<Organizador>('/organizadores', data, token),

  actualizar: (id: number, data: Partial<CrearOrganizadorPayload>, token: string) =>
    http.put<Organizador>(`/organizadores/${id}`, data, token),

  eliminar: (id: number, token: string) =>
    http.delete<{ success: boolean }>(`/organizadores/${id}`, token),

  crearSerie: (organizadorId: number, data: CrearSeriePayload, token: string) =>
    http.post<SerietTorneo>(`/organizadores/${organizadorId}/series`, data, token),

  actualizarSerie: (id: number, data: Partial<CrearSeriePayload>, token: string) =>
    http.put<SerietTorneo>(`/organizadores/series/${id}`, data, token),

  eliminarSerie: (id: number, token: string) =>
    http.delete<{ success: boolean }>(`/organizadores/series/${id}`, token),
}
