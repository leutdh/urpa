import { z } from 'zod'

export const crearNoticiaSchema = z.object({
    titulo: z.string().min(1).max(255),
    contenido: z.string().min(1).max(5000),
    imagenUrl: z.string().url().optional(),
    estado: z.enum(['borrador', 'publicada']).default('borrador'),
})

export const actualizarNoticiaSchema = crearNoticiaSchema.partial()