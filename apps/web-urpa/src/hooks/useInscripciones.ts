import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@clerk/clerk-react'
import { inscripcionesApi } from '#/lib/api'

export const inscripcionKeys = {
  byTorneo: (torneoId: number) => ['inscripciones', torneoId] as const,
  esperaByTorneo: (torneoId: number) => ['inscripciones', torneoId, 'espera'] as const,
}

export const useInscripcionesTorneo = (torneoId: number) =>
  useQuery({
    queryKey: inscripcionKeys.byTorneo(torneoId),
    queryFn: () => inscripcionesApi.getByTorneo(torneoId),
  })

export const useListaEspera = (torneoId: number) =>
  useQuery({
    queryKey: inscripcionKeys.esperaByTorneo(torneoId),
    queryFn: () => inscripcionesApi.getEspera(torneoId),
  })

export const useInscribirse = () => {
  const { getToken } = useAuth()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (data: { torneoId: number; jugador2Id?: number }) => {
      const token = await getToken()
      return inscripcionesApi.inscribirse(data, token!)
    },
    onSuccess: (_, { torneoId }) => {
      void qc.invalidateQueries({ queryKey: inscripcionKeys.byTorneo(torneoId) })
    },
  })
}

export const useAddListaEspera = () => {
  const { getToken } = useAuth()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (data: { torneoId: number; jugador2Id?: number }) => {
      const token = await getToken()
      return inscripcionesApi.addEspera(data, token!)
    },
    onSuccess: (_, { torneoId }) => {
      void qc.invalidateQueries({ queryKey: inscripcionKeys.esperaByTorneo(torneoId) })
    },
  })
}

export const useCancelarInscripcion = (torneoId: number) => {
  const { getToken } = useAuth()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async (inscripcionId: number) => {
      const token = await getToken()
      return inscripcionesApi.cancelar(inscripcionId, token!)
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: inscripcionKeys.byTorneo(torneoId) })
    },
  })
}
