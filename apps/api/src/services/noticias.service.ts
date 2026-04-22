import { eq, desc } from 'drizzle-orm'
import { db } from '../db'
import { noticias } from '../db/schema'
import { AppError } from '../middleware/errorHandler'

export class NoticiasService {

    static async getAll() {
        return await db
            .select()
            .from(noticias)
            .where(eq(noticias.estado, 'publicada'))
            .orderBy(desc(noticias.publishedAt))
    }

    static async getById(id: number) {
        const resultado = await db
            .select()
            .from(noticias)
            .where(eq(noticias.id, id))
            .limit(1)
        return resultado[0] ?? null
    }

    static async crear(data: typeof noticias.$inferInsert) {
        const resultado = await db
            .insert(noticias)
            .values({
                ...data,
                publishedAt: data.estado === 'publicada' ? new Date() : null,
            })
            .returning()
        return resultado[0]
    }

    static async actualizar(id: number, data: Partial<typeof noticias.$inferInsert>) {
        const noticia = await db
            .select()
            .from(noticias)
            .where(eq(noticias.id, id))
            .limit(1)

        if (!noticia[0]) throw new AppError('Noticia no encontrada', 404)

        const resultado = await db
            .update(noticias)
            .set({
                ...data,
                publishedAt: data.estado === 'publicada' && !noticia[0].publishedAt
                    ? new Date()
                    : noticia[0].publishedAt,
            })
            .where(eq(noticias.id, id))
            .returning()

        return resultado[0]
    }

    static async eliminar(id: number) {
        const noticia = await db
            .select()
            .from(noticias)
            .where(eq(noticias.id, id))
            .limit(1)

        if (!noticia[0]) throw new AppError('Noticia no encontrada', 404)

        await db.delete(noticias).where(eq(noticias.id, id))
        return { success: true }
    }

}