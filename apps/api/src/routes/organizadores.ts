import { Router } from 'express'
import { OrganizadoresService } from '../services/organizadores.service'
import { AppError } from '../middleware/errorHandler'
import { requireAdminUrpa } from '../middleware/auth'
import { validate } from '../middleware/validate'
import { crearOrganizadorSchema, actualizarOrganizadorSchema, crearSerieSchema, actualizarSerieSchema } from '../schemas/organizador.schema'

const router = Router()

// GET /organizadores — todos (público)
router.get('/', async (req, res, next) => {
    try {
        const todos = await OrganizadoresService.getAll()
        res.json(todos)
    } catch (error) {
        next(error)
    }
})

// GET /organizadores/:id — uno (público)
router.get('/:id', async (req, res, next) => {
    try {
        const id = parseInt(req.params.id as string)
        if (isNaN(id)) throw new AppError('ID inválido', 400)

        const organizador = await OrganizadoresService.getById(id)
        if (!organizador) throw new AppError('Organizador no encontrado', 404)

        res.json(organizador)
    } catch (error) {
        next(error)
    }
})

// POST /organizadores — crear (requireAdminUrpa)
router.post('/', requireAdminUrpa, validate(crearOrganizadorSchema), async (req, res, next) => {
    try {
        const organizador = await OrganizadoresService.crear(req.body)
        res.status(201).json(organizador)
    } catch (error) {
        next(error)
    }
})

// PUT /organizadores/:id — actualizar (requireAdminUrpa)
router.put('/:id', requireAdminUrpa, validate(actualizarOrganizadorSchema), async (req, res, next) => {
    try {
        const id = parseInt(req.params.id as string)
        if (isNaN(id)) throw new AppError('ID inválido', 400)

        const organizador = await OrganizadoresService.actualizar(id, req.body)
        if (!organizador) throw new AppError('Organizador no encontrado', 404)

        res.json(organizador)
    } catch (error) {
        next(error)
    }
})

// DELETE /organizadores/:id — eliminar (requireAdminUrpa)
router.delete('/:id', requireAdminUrpa, async (req, res, next) => {
    try {
        const id = parseInt(req.params.id as string)
        if (isNaN(id)) throw new AppError('ID inválido', 400)

        const resultado = await OrganizadoresService.eliminar(id)
        res.json(resultado)
    } catch (error) {
        next(error)
    }
})

// GET /organizadores/:id/series — series de un organizador (público)
router.get('/:id/series', async (req, res, next) => {
    try {
        const id = parseInt(req.params.id as string)
        if (isNaN(id)) throw new AppError('ID inválido', 400)

        const series = await OrganizadoresService.getSeries(id)
        res.json(series)
    } catch (error) {
        next(error)
    }
})

// POST /organizadores/:id/series — crear serie (requireAdminUrpa)
router.post('/:id/series', requireAdminUrpa, validate(crearSerieSchema), async (req, res, next) => {
    try {
        const id = parseInt(req.params.id as string)
        if (isNaN(id)) throw new AppError('ID inválido', 400)

        const serie = await OrganizadoresService.crearSerie({ ...req.body, organizadorId: id })
        res.status(201).json(serie)
    } catch (error) {
        next(error)
    }
})

// PUT /organizadores/series/:id — actualizar serie (requireAdminUrpa)
router.put('/series/:id', requireAdminUrpa, validate(actualizarSerieSchema), async (req, res, next) => {
    try {
        const id = parseInt(req.params.id as string)
        if (isNaN(id)) throw new AppError('ID inválido', 400)

        const serie = await OrganizadoresService.actualizarSerie(id, req.body)
        if (!serie) throw new AppError('Serie no encontrada', 404)

        res.json(serie)
    } catch (error) {
        next(error)
    }
})

// DELETE /organizadores/series/:id — eliminar serie (requireAdminUrpa)
router.delete('/series/:id', requireAdminUrpa, async (req, res, next) => {
    try {
        const id = parseInt(req.params.id as string)
        if (isNaN(id)) throw new AppError('ID inválido', 400)

        const resultado = await OrganizadoresService.eliminarSerie(id)
        res.json(resultado)
    } catch (error) {
        next(error)
    }
})

export default router
