import { z } from 'zod'

export const crearTorneoSchema = z.object({
    serieId: z.number().int().positive(),
    temporadaId: z.number().int().positive(),
    nombre: z.string().min(1).max(100),
    fechaInicio: z.string().date(),
    fechaFin: z.string().date(),
    categoria: z.enum(['masculino', 'femenino', 'mixto']),
    nivel: z.string().max(50).optional(),
    maxParejas: z.number().int().positive(),
    precioInfo: z.string().optional(),
})

export const actualizarTorneoSchema = crearTorneoSchema.partial()

export const crearSedeSchema = z.object({
    nombre: z.string().min(1).max(100),
    direccion: z.string().max(255).optional(),
})