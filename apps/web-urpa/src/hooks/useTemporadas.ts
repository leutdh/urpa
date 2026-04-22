import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@clerk/clerk-react'
import { temporadasApi } from '#/lib/api'

export const temporadaKeys = {
  all: ['temporadas'] as const,
  activa: ['temporadas', 'activa'] as const,
}

export const useTemporadas = () =>
  useQuery({ queryKey: temporadaKeys.all, queryFn: temporadasApi.getAll })

export const useTemporadaActiva = () =>
  useQuery({ queryKey: temporadaKeys.activa, queryFn: temporadasApi.getActiva })

export const useCrearTemporada = () => {
  const { getToken } = useAuth()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (data: Parameters<typeof temporadasApi.crear>[0]) => {
      const token = await getToken()
      return temporadasApi.crear(data, token!)
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: temporadaKeys.all })
    },
  })
}

export const useActivarTemporada = () => {
  const { getToken } = useAuth()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (id: number) => {
      const token = await getToken()
      return temporadasApi.activar(id, token!)
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: temporadaKeys.all })
      void qc.invalidateQueries({ queryKey: temporadaKeys.activa })
    },
  })
}
