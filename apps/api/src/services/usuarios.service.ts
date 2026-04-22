import { eq } from 'drizzle-orm'
import { db } from '../db'
import { usuarios } from '../db/schema'
import { AppError } from '../middleware/errorHandler'

export class UsuariosService {

    static async getById(id: number) {
        const resultado = await db
            .select()
            .from(usuarios)
            .where(eq(usuarios.id, id))
            .limit(1)
        return resultado[0] ?? null
    }

    static async getByClerkId(clerkId: string) {
        const resultado = await db
            .select()
            .from(usuarios)
            .where(eq(usuarios.clerkId, clerkId))
            .limit(1)
        return resultado[0] ?? null
    }

    static async getAll() {
        return await db.select().from(usuarios)
    }

    static async actualizar(id: number, data: Partial<typeof usuarios.$inferInsert>) {
        const resultado = await db
            .update(usuarios)
            .set(data)
            .where(eq(usuarios.id, id))
            .returning()
        return resultado[0] ?? null
    }

    static async actualizarRol(id: number, rol: 'jugador' | 'admin_torneo' | 'admin_urpa', adminTorneoId?: number) {
        const resultado = await db
            .update(usuarios)
            .set({ rol, adminTorneoId: adminTorneoId ?? null })
            .where(eq(usuarios.id, id))
            .returning()
        return resultado[0] ?? null
    }

}