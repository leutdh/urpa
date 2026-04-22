import { z } from 'zod'

export const crearFotoSchema = z.object({
  url: z.string().url(),
  descripcion: z.string().max(255).optional(),
})
