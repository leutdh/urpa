import { z } from 'zod'

export const crearInscripcionSchema = z.object({
    torneoId: z.number().int().positive(),
    jugador2Id: z.number().int().positive(),
})

export const crearListaEsperaSchema = z.object({
    torneoId: z.number().int().positive(),
    jugador2Id: z.number().int().positive(),
})