import { z } from 'zod'

export const cargarPuntosSchema = z.object({
    puntos: z.array(z.object({
        jugadorId: z.number().int().positive(),
        puntos: z.number().int().min(0),
        posicionFinal: z.enum(['campeon', 'finalista', 'semifinalista', 'cuartos']).optional(),
    })).min(1),
})