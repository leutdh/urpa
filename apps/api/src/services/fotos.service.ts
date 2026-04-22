import { eq } from 'drizzle-orm'
import { db } from '../db'
import { fotosTorneo } from '../db/schema'
import { AppError } from '../middleware/errorHandler'

export class FotosService {

  static async getByTorneo(torneoId: number) {
    return await db.select().from(fotosTorneo).where(eq(fotosTorneo.torneoId, torneoId))
  }

  static async crear(torneoId: number, data: { url: string; descripcion?: string }) {
    const resultado = await db.insert(fotosTorneo).values({ ...data, torneoId }).returning()
    return resultado[0]
  }

  static async eliminar(id: number) {
    const foto = await db.select().from(fotosTorneo).where(eq(fotosTorneo.id, id)).limit(1)
    if (!foto[0]) throw new AppError('Foto no encontrada', 404)
    await db.delete(fotosTorneo).where(eq(fotosTorneo.id, id))
    return { success: true }
  }

}
