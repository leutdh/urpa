import { eq } from 'drizzle-orm'
import { db } from '../db'
import { temporadas } from '../db/schema'
import { AppError } from '../middleware/errorHandler'

export class TemporadasService {

  static async getAll() {
    return await db.select().from(temporadas)
  }

  static async getActiva() {
    const resultado = await db.select().from(temporadas).where(eq(temporadas.activa, true)).limit(1)
    return resultado[0] ?? null
  }

  static async crear(data: typeof temporadas.$inferInsert) {
    const resultado = await db.insert(temporadas).values(data).returning()
    return resultado[0]
  }

  static async activar(id: number) {
    await db.update(temporadas).set({ activa: false })
    const resultado = await db.update(temporadas).set({ activa: true }).where(eq(temporadas.id, id)).returning()
    if (!resultado[0]) throw new AppError('Temporada no encontrada', 404)
    return resultado[0]
  }

}
