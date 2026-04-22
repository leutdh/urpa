import { eq, desc, sum, and } from 'drizzle-orm'
import { db } from '../db'
import { puntosRanking, usuarios, temporadas } from '../db/schema'

export class RankingService {

    static async getTemporadaActiva() {
        const resultado = await db
            .select()
            .from(temporadas)
            .where(eq(temporadas.activa, true))
            .limit(1)
        return resultado[0] ?? null
    }

    static async getGeneral(temporadaId: number) {
        return await db
            .select({
                jugadorId: puntosRanking.jugadorId,
                nombre: usuarios.nombre,
                fotoUrl: usuarios.fotoUrl,
                categoria: usuarios.categoria,
                nivel: usuarios.nivel,
                totalPuntos: sum(puntosRanking.puntos),
            })
            .from(puntosRanking)
            .innerJoin(usuarios, eq(puntosRanking.jugadorId, usuarios.id))
            .where(eq(puntosRanking.temporadaId, temporadaId))
            .groupBy(
                puntosRanking.jugadorId,
                usuarios.nombre,
                usuarios.fotoUrl,
                usuarios.categoria,
                usuarios.nivel,
            )
            .orderBy(desc(sum(puntosRanking.puntos)))
    }

    static async getPorCategoria(temporadaId: number, categoria: 'masculino' | 'femenino' | 'mixto') {
        return await db
            .select({
                jugadorId: puntosRanking.jugadorId,
                nombre: usuarios.nombre,
                fotoUrl: usuarios.fotoUrl,
                categoria: usuarios.categoria,
                nivel: usuarios.nivel,
                totalPuntos: sum(puntosRanking.puntos),
            })
            .from(puntosRanking)
            .innerJoin(usuarios, eq(puntosRanking.jugadorId, usuarios.id))
            .where(
                and(
                    eq(puntosRanking.temporadaId, temporadaId),
                    eq(usuarios.categoria, categoria)
                )
            )
            .groupBy(
                puntosRanking.jugadorId,
                usuarios.nombre,
                usuarios.fotoUrl,
                usuarios.categoria,
                usuarios.nivel,
            )
            .orderBy(desc(sum(puntosRanking.puntos)))
    }

    static async getPorNivel(temporadaId: number, nivel: string) {
        return await db
            .select({
                jugadorId: puntosRanking.jugadorId,
                nombre: usuarios.nombre,
                fotoUrl: usuarios.fotoUrl,
                categoria: usuarios.categoria,
                nivel: usuarios.nivel,
                totalPuntos: sum(puntosRanking.puntos),
            })
            .from(puntosRanking)
            .innerJoin(usuarios, eq(puntosRanking.jugadorId, usuarios.id))
            .where(
                and(
                    eq(puntosRanking.temporadaId, temporadaId),
                    eq(usuarios.nivel, nivel)
                )
            )
            .groupBy(
                puntosRanking.jugadorId,
                usuarios.nombre,
                usuarios.fotoUrl,
                usuarios.categoria,
                usuarios.nivel,
            )
            .orderBy(desc(sum(puntosRanking.puntos)))
    }

    static async cargarPuntos(
        torneoId: number,
        temporadaId: number,
        puntos: { jugadorId: number; puntos: number; posicionFinal?: 'campeon' | 'finalista' | 'semifinalista' | 'cuartos' }[]
    ) {
        const valores = puntos.map(p => ({
            jugadorId: p.jugadorId,
            torneoId,
            temporadaId,
            puntos: p.puntos,
            posicionFinal: p.posicionFinal ?? null,
        }))

        return await db.insert(puntosRanking).values(valores).returning()
    }

    static async getByTorneo(torneoId: number) {
        return await db
            .select()
            .from(puntosRanking)
            .where(eq(puntosRanking.torneoId, torneoId))
    }

}