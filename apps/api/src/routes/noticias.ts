import { Router } from 'express'
import { NoticiasService } from '../services/noticias.service'
import { AppError } from '../middleware/errorHandler'
import { requireAdminUrpa } from '../middleware/auth'
import { validate } from '../middleware/validate'
import { crearNoticiaSchema, actualizarNoticiaSchema } from '../schemas/noticia.schema'

const router = Router()

// GET /noticias — todas las noticias publicadas
router.get('/', async (req, res, next) => {
    try {
        const todas = await NoticiasService.getAll()
        res.json(todas)
    } catch (error) {
        next(error)
    }
})

// GET /noticias/:id
router.get('/:id', async (req, res, next) => {
    try {
        const id = parseInt(req.params.id as string)
        if (isNaN(id)) throw new AppError('ID inválido', 400)
        const noticia = await NoticiasService.getById(id)
        if (!noticia) throw new AppError('Noticia no encontrada', 404)
        res.json(noticia)
    } catch (error) {
        next(error)
    }
})

// POST /noticias — crear noticia (solo admin URPA)
router.post('/', requireAdminUrpa, validate(crearNoticiaSchema), async (req, res, next) => {
    try {
        const noticia = await NoticiasService.crear(req.body)
        res.status(201).json(noticia)
    } catch (error) {
        next(error)
    }
})

// PUT /noticias/:id — actualizar noticia (solo admin URPA)
router.put('/:id', requireAdminUrpa, validate(actualizarNoticiaSchema), async (req, res, next) => {
    try {
        const id = parseInt(req.params.id as string)
        if (isNaN(id)) throw new AppError('ID inválido', 400)
        const noticia = await NoticiasService.actualizar(id, req.body)
        res.json(noticia)
    } catch (error) {
        next(error)
    }
})

// DELETE /noticias/:id — eliminar noticia (solo admin URPA)
router.delete('/:id', requireAdminUrpa, async (req, res, next) => {
    try {
        const id = parseInt(req.params.id as string)
        if (isNaN(id)) throw new AppError('ID inválido', 400)
        const resultado = await NoticiasService.eliminar(id)
        res.json(resultado)
    } catch (error) {
        next(error)
    }
})

export default router