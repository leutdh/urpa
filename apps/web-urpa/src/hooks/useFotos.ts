import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@clerk/clerk-react'
import { fotosApi } from '#/lib/api'

export const fotoKeys = {
  byTorneo: (torneoId: number) => ['fotos', torneoId] as const,
}

export const useFotosTorneo = (torneoId: number) =>
  useQuery({
    queryKey: fotoKeys.byTorneo(torneoId),
    queryFn: () => fotosApi.getByTorneo(torneoId),
  })

export const useSubirFoto = (torneoId: number) => {
  const { getToken } = useAuth()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (data: { url: string; descripcion?: string }) => {
      const token = await getToken()
      return fotosApi.subir(torneoId, data, token!)
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: fotoKeys.byTorneo(torneoId) })
    },
  })
}

export const useEliminarFoto = (torneoId: number) => {
  const { getToken } = useAuth()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (id: number) => {
      const token = await getToken()
      return fotosApi.eliminar(id, token!)
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: fotoKeys.byTorneo(torneoId) })
    },
  })
}
