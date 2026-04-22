import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@clerk/clerk-react'
import { usuariosApi } from '#/lib/api'
import type { Usuario } from '@urpa/types'

export const usuarioKeys = {
  me: ['usuarios', 'me'] as const,
  all: ['usuarios'] as const,
  detail: (id: number) => ['usuarios', id] as const,
}

export const useUsuarioMe = () => {
  const { getToken, isSignedIn } = useAuth()

  return useQuery({
    queryKey: usuarioKeys.me,
    enabled: !!isSignedIn,
    queryFn: async () => {
      const token = await getToken()
      return usuariosApi.getMe(token!)
    },
  })
}

export const useUsuarios = () => {
  const { getToken } = useAuth()

  return useQuery({
    queryKey: usuarioKeys.all,
    queryFn: async () => {
      const token = await getToken()
      return usuariosApi.getAll(token!)
    },
  })
}

export const useUsuario = (id: number) => {
  const { getToken } = useAuth()

  return useQuery({
    queryKey: usuarioKeys.detail(id),
    queryFn: async () => {
      const token = await getToken()
      return usuariosApi.getById(id, token!)
    },
  })
}

export const useUpdateMe = () => {
  const { getToken } = useAuth()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (
      data: Partial<Pick<Usuario, 'nombre' | 'telefono' | 'categoria' | 'nivel'>>,
    ) => {
      const token = await getToken()
      return usuariosApi.updateMe(data, token!)
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: usuarioKeys.me })
    },
  })
}

export const useSetRol = () => {
  const { getToken } = useAuth()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async ({
      id,
      rol,
      adminTorneoId,
    }: {
      id: number
      rol: 'jugador' | 'admin_torneo' | 'admin_urpa'
      adminTorneoId?: number
    }) => {
      const token = await getToken()
      return usuariosApi.setRol(id, { rol, adminTorneoId }, token!)
    },
    onSuccess: (_, { id }) => {
      void qc.invalidateQueries({ queryKey: usuarioKeys.detail(id) })
      void qc.invalidateQueries({ queryKey: usuarioKeys.all })
    },
  })
}
