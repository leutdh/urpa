import { z } from 'zod'

export const crearTemporadaSchema = z.object({
  nombre: z.string().min(1).max(100),
  fechaInicio: z.string().date(),
  fechaFin: z.string().date(),
})
