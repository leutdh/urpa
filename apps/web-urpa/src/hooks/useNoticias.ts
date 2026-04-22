import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@clerk/clerk-react'
import { noticiasApi } from '#/lib/api'

export const noticiaKeys = {
  all: ['noticias'] as const,
  detail: (id: number) => ['noticias', id] as const,
}

export const useNoticias = () =>
  useQuery({ queryKey: noticiaKeys.all, queryFn: noticiasApi.getAll })

export const useNoticia = (id: number) =>
  useQuery({
    queryKey: noticiaKeys.detail(id),
    queryFn: () => noticiasApi.getById(id),
  })

export const useCrearNoticia = () => {
  const { getToken } = useAuth()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (data: Parameters<typeof noticiasApi.crear>[0]) => {
      const token = await getToken()
      return noticiasApi.crear(data, token!)
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: noticiaKeys.all })
    },
  })
}

export const useActualizarNoticia = () => {
  const { getToken } = useAuth()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: number
      data: Parameters<typeof noticiasApi.actualizar>[1]
    }) => {
      const token = await getToken()
      return noticiasApi.actualizar(id, data, token!)
    },
    onSuccess: (_, { id }) => {
      void qc.invalidateQueries({ queryKey: noticiaKeys.detail(id) })
      void qc.invalidateQueries({ queryKey: noticiaKeys.all })
    },
  })
}

export const useEliminarNoticia = () => {
  const { getToken } = useAuth()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (id: number) => {
      const token = await getToken()
      return noticiasApi.eliminar(id, token!)
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: noticiaKeys.all })
    },
  })
}
