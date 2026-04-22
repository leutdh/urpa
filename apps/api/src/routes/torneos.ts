import { Router } from 'express'
import { TorneosService } from '../services/torneos.service'
import { AppError } from '../middleware/errorHandler'

const router = Router()

router.get('/', async (req, res, next) => {
    try {
        const todos = await TorneosService.getAll()
        res.json(todos)
    } catch (error) {
        next(error)
    }
})

router.get('/abiertos', async (req, res, next) => {
    try {
        const abiertos = await TorneosService.getAbiertos()
        res.json(abiertos)
    } catch (error) {
        next(error)
    }
})

router.get('/:id', async (req, res, next) => {
    try {
        const id = parseInt(req.params.id)
        if (isNaN(id)) throw new AppError('ID inválido', 400)

        const torneo = await TorneosService.getById(id)
        if (!torneo) throw new AppError('Torneo no encontrado', 404)

        res.json(torneo)
    } catch (error) {
        next(error)
    }
})

router.get('/:id/sedes', async (req, res, next) => {
    try {
        const id = parseInt(req.params.id)
        if (isNaN(id)) throw new AppError('ID inválido', 400)

        const sedesDelTorneo = await TorneosService.getSedes(id)
        res.json(sedesDelTorneo)
    } catch (error) {
        next(error)
    }
})

export default router