import { useQuery } from '@tanstack/react-query'
import { torneosApi } from '#/lib/api'

export const torneoKeys = {
  all: ['torneos'] as const,
  abiertos: () => [...torneoKeys.all, 'abiertos'] as const,
  detail: (id: number) => [...torneoKeys.all, id] as const,
  sedes: (id: number) => [...torneoKeys.detail(id), 'sedes'] as const,
}

export const useTorneos = () =>
  useQuery({ queryKey: torneoKeys.all, queryFn: torneosApi.getAll })

export const useTorneosAbiertos = () =>
  useQuery({ queryKey: torneoKeys.abiertos(), queryFn: torneosApi.getAbiertos })

export const useTorneo = (id: number) =>
  useQuery({
    queryKey: torneoKeys.detail(id),
    queryFn: () => torneosApi.getById(id),
  })

export const useTorneoSedes = (id: number) =>
  useQuery({
    queryKey: torneoKeys.sedes(id),
    queryFn: () => torneosApi.getSedes(id),
  })
