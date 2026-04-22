import { z } from 'zod'

export const actualizarUsuarioSchema = z.object({
    nombre: z.string().min(1).max(100).optional(),
    telefono: z.string().max(20).optional(),
    categoria: z.enum(['masculino', 'femenino', 'mixto']).optional(),
    nivel: z.string().max(50).optional(),
    fotoUrl: z.string().url().optional(),
})

export const actualizarRolSchema = z.object({
    rol: z.enum(['jugador', 'admin_torneo', 'admin_urpa']),
    adminTorneoId: z.number().int().positive().optional(),
})