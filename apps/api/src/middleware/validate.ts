import type { Request, Response, NextFunction } from 'express'
import { z } from 'zod'
import { AppError } from './errorHandler'

export const validate = (schema: z.ZodSchema) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            req.body = schema.parse(req.body)
            next()
        } catch (error) {
            if (error instanceof z.ZodError) {
                const zodError = error as any
                const mensaje = zodError.errors.map((e: any) => `${e.path.join('.')}: ${e.message}`).join(', ')
                next(new AppError(mensaje, 400))
                return
            }
            next(error)
        }
    }
}