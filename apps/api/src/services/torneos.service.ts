import { eq } from 'drizzle-orm'
import { db } from '../db'
import { torneos, sedes, seriesTorneo, organizadores } from '../db/schema'
import type { Torneo } from '@urpa/types'

export class TorneosService {

    static async getAll() {
        return await db
            .select()
            .from(torneos)
            .leftJoin(seriesTorneo, eq(torneos.serieId, seriesTorneo.id))
            .leftJoin(organizadores, eq(seriesTorneo.organizadorId, organizadores.id))
    }

    static async getById(id: number) {
        const resultado = await db
            .select()
            .from(torneos)
            .leftJoin(seriesTorneo, eq(torneos.serieId, seriesTorneo.id))
            .leftJoin(organizadores, eq(seriesTorneo.organizadorId, organizadores.id))
            .where(eq(torneos.id, id))

        return resultado[0] ?? null
    }

    static async getAbiertos() {
        return await db
            .select()
            .from(torneos)
            .where(eq(torneos.estado, 'abierto'))
    }

    static async getSedes(torneoId: number) {
        return await db
            .select()
            .from(sedes)
            .where(eq(sedes.torneoId, torneoId))
    }

}