import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@clerk/clerk-react'
import { organizadoresApi } from '#/lib/api'

export const organizadorKeys = {
  all: ['organizadores'] as const,
  detail: (id: number) => ['organizadores', id] as const,
  series: (id: number) => ['organizadores', id, 'series'] as const,
}

export const useOrganizadores = () =>
  useQuery({ queryKey: organizadorKeys.all, queryFn: organizadoresApi.getAll })

export const useOrganizador = (id: number) =>
  useQuery({
    queryKey: organizadorKeys.detail(id),
    queryFn: () => organizadoresApi.getById(id),
  })

export const useSeriesOrganizador = (organizadorId: number) =>
  useQuery({
    queryKey: organizadorKeys.series(organizadorId),
    queryFn: () => organizadoresApi.getSeries(organizadorId),
  })

export const useCrearOrganizador = () => {
  const { getToken } = useAuth()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (data: Parameters<typeof organizadoresApi.crear>[0]) => {
      const token = await getToken()
      return organizadoresApi.crear(data, token!)
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: organizadorKeys.all })
    },
  })
}

export const useActualizarOrganizador = () => {
  const { getToken } = useAuth()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: number
      data: Parameters<typeof organizadoresApi.actualizar>[1]
    }) => {
      const token = await getToken()
      return organizadoresApi.actualizar(id, data, token!)
    },
    onSuccess: (_, { id }) => {
      void qc.invalidateQueries({ queryKey: organizadorKeys.detail(id) })
      void qc.invalidateQueries({ queryKey: organizadorKeys.all })
    },
  })
}

export const useEliminarOrganizador = () => {
  const { getToken } = useAuth()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (id: number) => {
      const token = await getToken()
      return organizadoresApi.eliminar(id, token!)
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: organizadorKeys.all })
    },
  })
}

export const useCrearSerie = () => {
  const { getToken } = useAuth()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async ({
      organizadorId,
      data,
    }: {
      organizadorId: number
      data: Parameters<typeof organizadoresApi.crearSerie>[1]
    }) => {
      const token = await getToken()
      return organizadoresApi.crearSerie(organizadorId, data, token!)
    },
    onSuccess: (_, { organizadorId }) => {
      void qc.invalidateQueries({ queryKey: organizadorKeys.series(organizadorId) })
    },
  })
}

export const useEliminarSerie = (organizadorId: number) => {
  const { getToken } = useAuth()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (id: number) => {
      const token = await getToken()
      return organizadoresApi.eliminarSerie(id, token!)
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: organizadorKeys.series(organizadorId) })
    },
  })
}
