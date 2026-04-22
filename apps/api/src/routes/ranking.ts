import { Router } from 'express'
import { RankingService } from '../services/ranking.service'
import { AppError } from '../middleware/errorHandler'
import { requireAdminTorneo } from '../middleware/auth'
import { validate } from '../middleware/validate'
import { cargarPuntosSchema } from '../schemas/ranking.schema'

const router = Router()

// GET /ranking — ranking general de la temporada activa
router.get('/', async (req, res, next) => {
    try {
        const temporada = await RankingService.getTemporadaActiva()
        if (!temporada) throw new AppError('No hay temporada activa', 404)
        const ranking = await RankingService.getGeneral(temporada.id)
        res.json({ temporada, ranking })
    } catch (error) {
        next(error)
    }
})

// GET /ranking/categoria/:categoria
router.get('/categoria/:categoria', async (req, res, next) => {
    try {
        const categoria = req.params.categoria as 'masculino' | 'femenino' | 'mixto'
        if (!['masculino', 'femenino', 'mixto'].includes(categoria)) {
            throw new AppError('Categoría inválida', 400)
        }
        const temporada = await RankingService.getTemporadaActiva()
        if (!temporada) throw new AppError('No hay temporada activa', 404)
        const ranking = await RankingService.getPorCategoria(temporada.id, categoria)
        res.json({ temporada, ranking })
    } catch (error) {
        next(error)
    }
})

// GET /ranking/nivel/:nivel
router.get('/nivel/:nivel', async (req, res, next) => {
    try {
        const { nivel } = req.params
        const temporada = await RankingService.getTemporadaActiva()
        if (!temporada) throw new AppError('No hay temporada activa', 404)
        const ranking = await RankingService.getPorNivel(temporada.id, nivel)
        res.json({ temporada, ranking })
    } catch (error) {
        next(error)
    }
})

// POST /ranking/torneo/:torneoId/puntos — cargar puntos (admin torneo o URPA)
router.post('/torneo/:torneoId/puntos', requireAdminTorneo, validate(cargarPuntosSchema), async (req, res, next) => {
    try {
        const torneoId = parseInt(req.params.torneoId as string)
        if (isNaN(torneoId)) throw new AppError('ID inválido', 400)

        const temporada = await RankingService.getTemporadaActiva()
        if (!temporada) throw new AppError('No hay temporada activa', 404)

        const resultado = await RankingService.cargarPuntos(torneoId, temporada.id, req.body.puntos)
        res.status(201).json(resultado)
    } catch (error) {
        next(error)
    }
})

// GET /ranking/torneo/:torneoId — puntos y ganadores de un torneo
router.get('/torneo/:torneoId', async (req, res, next) => {
    try {
        const torneoId = parseInt(req.params.torneoId as string)
        if (isNaN(torneoId)) throw new AppError('ID inválido', 400)
        const puntos = await RankingService.getByTorneo(torneoId)
        res.json(puntos)
    } catch (error) {
        next(error)
    }
})

export default router