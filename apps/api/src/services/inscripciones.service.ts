import { eq, and } from 'drizzle-orm'
import { db } from '../db'
import { parejas, listaEspera, torneos, usuarios } from '../db/schema'
import { AppError } from '../middleware/errorHandler'

export class InscripcionesService {

    static async crear(torneoId: number, jugador1Id: number, jugador2Id: number) {
        // Verificar que el torneo existe y está abierto
        const torneo = await db
            .select()
            .from(torneos)
            .where(eq(torneos.id, torneoId))
            .limit(1)

        if (!torneo[0]) throw new AppError('Torneo no encontrado', 404)
        if (torneo[0].estado !== 'abierto') throw new AppError('El torneo no está abierto para inscripciones', 400)

        // Verificar que ninguno ya está inscripto
        const inscriptoExistente = await db
            .select()
            .from(parejas)
            .where(
                and(
                    eq(parejas.torneoId, torneoId),
                    eq(parejas.jugador1Id, jugador1Id)
                )
            )
            .limit(1)

        if (inscriptoExistente[0]) throw new AppError('Ya estás inscripto en este torneo', 400)

        // Verificar cupo
        const inscriptosActuales = await db
            .select()
            .from(parejas)
            .where(eq(parejas.torneoId, torneoId))

        if (inscriptosActuales.length >= torneo[0].maxParejas) {
            throw new AppError('El torneo está completo', 400)
        }

        // Crear la pareja
        const resultado = await db
            .insert(parejas)
            .values({ torneoId, jugador1Id, jugador2Id })
            .returning()

        return resultado[0]
    }

    static async getByTorneo(torneoId: number) {
        return await db
            .select()
            .from(parejas)
            .where(eq(parejas.torneoId, torneoId))
    }

    static async eliminar(id: number, jugadorId: number) {
        const pareja = await db
            .select()
            .from(parejas)
            .where(eq(parejas.id, id))
            .limit(1)

        if (!pareja[0]) throw new AppError('Inscripción no encontrada', 404)
        if (pareja[0].jugador1Id !== jugadorId && pareja[0].jugador2Id !== jugadorId) {
            throw new AppError('No podés eliminar esta inscripción', 403)
        }

        await db.delete(parejas).where(eq(parejas.id, id))
        return { success: true }
    }

    static async getListaEspera(torneoId: number) {
        return await db
            .select()
            .from(listaEspera)
            .where(eq(listaEspera.torneoId, torneoId))
    }

    static async agregarListaEspera(torneoId: number, jugador1Id: number, jugador2Id: number) {
        const ultimaPosicion = await db
            .select()
            .from(listaEspera)
            .where(eq(listaEspera.torneoId, torneoId))

        const posicion = ultimaPosicion.length + 1

        const resultado = await db
            .insert(listaEspera)
            .values({ torneoId, jugador1Id, jugador2Id, posicion })
            .returning()

        return resultado[0]
    }

}