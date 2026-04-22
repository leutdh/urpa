import type { Request, Response, NextFunction } from 'express'

export class AppError extends Error {
    constructor(
        public message: string,
        public statusCode: number = 400
    ) {
        super(message)
        this.name = 'AppError'
    }
}

export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error(err)

    if (err instanceof AppError) {
        res.status(err.statusCode).json({ error: err.message })
        return
    }

    res.status(500).json({ error: 'Error interno del servidor' })
}