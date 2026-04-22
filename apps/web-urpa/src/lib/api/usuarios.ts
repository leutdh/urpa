import type { Usuario } from '@urpa/types'
import { http } from './client'

type SetRolPayload = {
  rol: 'jugador' | 'admin_torneo' | 'admin_urpa'
  adminTorneoId?: number
}

type UpdateMePayload = Partial<
  Pick<Usuario, 'nombre' | 'telefono' | 'categoria' | 'nivel'>
>

export const usuariosApi = {
  getMe: (token: string) => http.get<Usuario>('/usuarios/me', token),

  updateMe: (data: UpdateMePayload, token: string) =>
    http.put<Usuario>('/usuarios/me', data, token),

  getAll: (token: string) => http.get<Usuario[]>('/usuarios', token),

  getById: (id: number, token: string) =>
    http.get<Usuario>(`/usuarios/${id}`, token),

  setRol: (id: number, data: SetRolPayload, token: string) =>
    http.put<Usuario>(`/usuarios/${id}/rol`, data, token),
}
