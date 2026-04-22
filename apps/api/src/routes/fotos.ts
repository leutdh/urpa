import { Router } from 'express'
import { FotosService } from '../services/fotos.service'
import { AppError } from '../middleware/errorHandler'
import { requireAdminUrpa } from '../middleware/auth'
import { validate } from '../middleware/validate'
import { crearFotoSchema } from '../schemas/foto.schema'

const router = Router()

// GET /fotos/torneo/:torneoId — fotos de un torneo (público)
router.get('/torneo/:torneoId', async (req, res, next) => {
    try {
        const torneoId = parseInt(req.params.torneoId as string)
        if (isNaN(torneoId)) throw new AppError('ID inválido', 400)

        const fotos = await FotosService.getByTorneo(torneoId)
        res.json(fotos)
    } catch (error) {
        next(error)
    }
})

// POST /fotos/torneo/:torneoId — subir foto (requireAdminUrpa)
router.post('/torneo/:torneoId', requireAdminUrpa, validate(crearFotoSchema), async (req, res, next) => {
    try {
        const torneoId = parseInt(req.params.torneoId as string)
        if (isNaN(torneoId)) throw new AppError('ID inválido', 400)

        const foto = await FotosService.crear(torneoId, req.body)
        res.status(201).json(foto)
    } catch (error) {
        next(error)
    }
})

// DELETE /fotos/:id — eliminar foto (requireAdminUrpa)
router.delete('/:id', requireAdminUrpa, async (req, res, next) => {
    try {
        const id = parseInt(req.params.id as string)
        if (isNaN(id)) throw new AppError('ID inválido', 400)

        const resultado = await FotosService.eliminar(id)
        res.json(resultado)
    } catch (error) {
        next(error)
    }
})

export default router
