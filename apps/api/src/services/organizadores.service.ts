import { eq } from 'drizzle-orm'
import { db } from '../db'
import { organizadores, seriesTorneo } from '../db/schema'
import { AppError } from '../middleware/errorHandler'

export class OrganizadoresService {

  static async getAll() {
    return await db.select().from(organizadores)
  }

  static async getById(id: number) {
    const resultado = await db.select().from(organizadores).where(eq(organizadores.id, id)).limit(1)
    return resultado[0] ?? null
  }

  static async crear(data: typeof organizadores.$inferInsert) {
    const resultado = await db.insert(organizadores).values(data).returning()
    return resultado[0]
  }

  static async actualizar(id: number, data: Partial<typeof organizadores.$inferInsert>) {
    const resultado = await db.update(organizadores).set(data).where(eq(organizadores.id, id)).returning()
    return resultado[0] ?? null
  }

  static async eliminar(id: number) {
    const org = await db.select().from(organizadores).where(eq(organizadores.id, id)).limit(1)
    if (!org[0]) throw new AppError('Organizador no encontrado', 404)
    await db.delete(organizadores).where(eq(organizadores.id, id))
    return { success: true }
  }

  static async getSeries(organizadorId: number) {
    return await db.select().from(seriesTorneo).where(eq(seriesTorneo.organizadorId, organizadorId))
  }

  static async crearSerie(data: typeof seriesTorneo.$inferInsert) {
    const resultado = await db.insert(seriesTorneo).values(data).returning()
    return resultado[0]
  }

  static async actualizarSerie(id: number, data: Partial<typeof seriesTorneo.$inferInsert>) {
    const resultado = await db.update(seriesTorneo).set(data).where(eq(seriesTorneo.id, id)).returning()
    return resultado[0] ?? null
  }

  static async eliminarSerie(id: number) {
    await db.delete(seriesTorneo).where(eq(seriesTorneo.id, id))
    return { success: true }
  }

}
