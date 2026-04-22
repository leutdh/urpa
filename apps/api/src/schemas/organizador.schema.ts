import { z } from 'zod'

export const crearOrganizadorSchema = z.object({
  nombre: z.string().min(1).max(100),
  logoUrl: z.string().url().optional(),
  contacto: z.string().max(100).optional(),
})

export const actualizarOrganizadorSchema = crearOrganizadorSchema.partial()

export const crearSerieSchema = z.object({
  organizadorId: z.number().int().positive(),
  nombre: z.string().min(1).max(100),
  multiplicadorPuntos: z.string().regex(/^\d+(\.\d{1,2})?$/).optional(),
})

export const actualizarSerieSchema = crearSerieSchema.partial()
