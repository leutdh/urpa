import { clerkMiddleware, getAuth } from '@clerk/express'
import type { Request, Response, NextFunction } from 'express'
import { eq } from 'drizzle-orm'
import { db } from '../db'
import { usuarios } from '../db/schema'

export const clerkAuth = clerkMiddleware()

export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
    const auth = getAuth(req)
    if (!auth.userId) {
        res.status(401).json({ error: 'No autorizado' })
        return
    }
    next()
}

export const requireAdminUrpa = async (req: Request, res: Response, next: NextFunction) => {
    const auth = getAuth(req)
    if (!auth.userId) {
        res.status(401).json({ error: 'No autorizado' })
        return
    }

    const usuario = await db
        .select()
        .from(usuarios)
        .where(eq(usuarios.clerkId, auth.userId))
        .limit(1)

    if (!usuario[0] || usuario[0].rol !== 'admin_urpa') {
        res.status(403).json({ error: 'No tenés permisos para realizar esta acción' })
        return
    }

    next()
}

export const requireAdminTorneo = async (req: Request, res: Response, next: NextFunction) => {
    const auth = getAuth(req)
    if (!auth.userId) {
        res.status(401).json({ error: 'No autorizado' })
        return
    }

    const usuario = await db
        .select()
        .from(usuarios)
        .where(eq(usuarios.clerkId, auth.userId))
        .limit(1)

    if (!usuario[0] || !['admin_torneo', 'admin_urpa'].includes(usuario[0].rol)) {
        res.status(403).json({ error: 'No tenés permisos para realizar esta acción' })
        return
    }

    next()
}