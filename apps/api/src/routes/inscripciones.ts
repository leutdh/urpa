import { Router } from 'express'
import { InscripcionesService } from '../services/inscripciones.service'
import { AppError } from '../middleware/errorHandler'
import { requireAuth } from '../middleware/auth'
import { validate } from '../middleware/validate'
import { crearInscripcionSchema, crearListaEsperaSchema } from '../schemas/inscripcion.schema'
import { getAuth } from '@clerk/express'
import { UsuariosService } from '../services/usuarios.service'

const router = Router()

// POST /inscripciones — inscribirse a un torneo
router.post('/', requireAuth, validate(crearInscripcionSchema), async (req, res, next) => {
    try {
        const { userId } = getAuth(req)
        const usuario = await UsuariosService.getByClerkId(userId!)
        if (!usuario) throw new AppError('Usuario no encontrado', 404)

        const { torneoId, jugador2Id } = req.body
        const inscripcion = await InscripcionesService.crear(torneoId, usuario.id, jugador2Id)
        res.status(201).json(inscripcion)
    } catch (error) {
        next(error)
    }
})

// GET /inscripciones/torneo/:torneoId — parejas de un torneo
router.get('/torneo/:torneoId', async (req, res, next) => {
    try {
        const torneoId = parseInt(req.params.torneoId as string)
        if (isNaN(torneoId)) throw new AppError('ID inválido', 400)
        const parejas = await InscripcionesService.getByTorneo(torneoId)
        res.json(parejas)
    } catch (error) {
        next(error)
    }
})

// DELETE /inscripciones/:id — cancelar inscripción
router.delete('/:id', requireAuth, async (req, res, next) => {
    try {
        const id = parseInt(req.params.id as string)
        if (isNaN(id)) throw new AppError('ID inválido', 400)

        const { userId } = getAuth(req)
        const usuario = await UsuariosService.getByClerkId(userId!)
        if (!usuario) throw new AppError('Usuario no encontrado', 404)

        const resultado = await InscripcionesService.eliminar(id, usuario.id)
        res.json(resultado)
    } catch (error) {
        next(error)
    }
})

// GET /inscripciones/torneo/:torneoId/espera — lista de espera
router.get('/torneo/:torneoId/espera', async (req, res, next) => {
    try {
        const torneoId = parseInt(req.params.torneoId as string)
        if (isNaN(torneoId)) throw new AppError('ID inválido', 400)
        const lista = await InscripcionesService.getListaEspera(torneoId)
        res.json(lista)
    } catch (error) {
        next(error)
    }
})

// POST /inscripciones/espera — anotarse en lista de espera
router.post('/espera', requireAuth, validate(crearListaEsperaSchema), async (req, res, next) => {
    try {
        const { userId } = getAuth(req)
        const usuario = await UsuariosService.getByClerkId(userId!)
        if (!usuario) throw new AppError('Usuario no encontrado', 404)

        const { torneoId, jugador2Id } = req.body
        const resultado = await InscripcionesService.agregarListaEspera(torneoId, usuario.id, jugador2Id)
        res.status(201).json(resultado)
    } catch (error) {
        next(error)
    }
})

export default router