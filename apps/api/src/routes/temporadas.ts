import { Router } from 'express'
import { TemporadasService } from '../services/temporadas.service'
import { AppError } from '../middleware/errorHandler'
import { requireAdminUrpa } from '../middleware/auth'
import { validate } from '../middleware/validate'
import { crearTemporadaSchema } from '../schemas/temporada.schema'

const router = Router()

// GET /temporadas — todas (público)
router.get('/', async (req, res, next) => {
    try {
        const todas = await TemporadasService.getAll()
        res.json(todas)
    } catch (error) {
        next(error)
    }
})

// GET /temporadas/activa — la activa (público)
router.get('/activa', async (req, res, next) => {
    try {
        const activa = await TemporadasService.getActiva()
        if (!activa) throw new AppError('No hay temporada activa', 404)

        res.json(activa)
    } catch (error) {
        next(error)
    }
})

// POST /temporadas — crear (requireAdminUrpa)
router.post('/', requireAdminUrpa, validate(crearTemporadaSchema), async (req, res, next) => {
    try {
        const temporada = await TemporadasService.crear(req.body)
        res.status(201).json(temporada)
    } catch (error) {
        next(error)
    }
})

// PUT /temporadas/:id/activar — activar una temporada (requireAdminUrpa)
router.put('/:id/activar', requireAdminUrpa, async (req, res, next) => {
    try {
        const id = parseInt(req.params.id as string)
        if (isNaN(id)) throw new AppError('ID inválido', 400)

        const temporada = await TemporadasService.activar(id)
        res.json(temporada)
    } catch (error) {
        next(error)
    }
})

export default router
