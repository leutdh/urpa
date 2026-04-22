import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '@clerk/clerk-react'
import { rankingApi } from '#/lib/api'

export const rankingKeys = {
  general: ['ranking', 'general'] as const,
  byCategoria: (cat: string) => ['ranking', 'categoria', cat] as const,
  byNivel: (nivel: string) => ['ranking', 'nivel', nivel] as const,
  byTorneo: (torneoId: number) => ['ranking', 'torneo', torneoId] as const,
}

export const useRanking = () =>
  useQuery({ queryKey: rankingKeys.general, queryFn: rankingApi.getGeneral })

export const useRankingCategoria = (categoria: 'masculino' | 'femenino' | 'mixto') =>
  useQuery({
    queryKey: rankingKeys.byCategoria(categoria),
    queryFn: () => rankingApi.getByCategoria(categoria),
  })

export const useRankingNivel = (nivel: string) =>
  useQuery({
    queryKey: rankingKeys.byNivel(nivel),
    queryFn: () => rankingApi.getByNivel(nivel),
    enabled: nivel.length > 0,
  })

export const useRankingTorneo = (torneoId: number) =>
  useQuery({
    queryKey: rankingKeys.byTorneo(torneoId),
    queryFn: () => rankingApi.getByTorneo(torneoId),
  })

export const useCargarPuntos = () => {
  const { getToken } = useAuth()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: async ({
      torneoId,
      puntos,
    }: {
      torneoId: number
      puntos: Parameters<typeof rankingApi.cargarPuntos>[1]['puntos']
    }) => {
      const token = await getToken()
      return rankingApi.cargarPuntos(torneoId, { puntos }, token!)
    },
    onSuccess: (_, { torneoId }) => {
      void qc.invalidateQueries({ queryKey: rankingKeys.byTorneo(torneoId) })
      void qc.invalidateQueries({ queryKey: rankingKeys.general })
    },
  })
}
