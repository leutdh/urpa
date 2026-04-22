import { Router } from 'express'
import { UsuariosService } from '../services/usuarios.service'
import { AppError } from '../middleware/errorHandler'
import { requireAuth, requireAdminUrpa } from '../middleware/auth'
import { validate } from '../middleware/validate'
import { actualizarUsuarioSchema, actualizarRolSchema } from '../schemas/usuario.schema'
import { getAuth } from '@clerk/express'

const router = Router()

// GET /usuarios/me — perfil del usuario logueado
router.get('/me', requireAuth, async (req, res, next) => {
    try {
        const { userId } = getAuth(req)
        const usuario = await UsuariosService.getByClerkId(userId!)
        if (!usuario) throw new AppError('Usuario no encontrado', 404)
        res.json(usuario)
    } catch (error) {
        next(error)
    }
})

// PUT /usuarios/me — actualizar perfil propio
router.put('/me', requireAuth, validate(actualizarUsuarioSchema), async (req, res, next) => {
    try {
        const { userId } = getAuth(req)
        const usuario = await UsuariosService.getByClerkId(userId!)
        if (!usuario) throw new AppError('Usuario no encontrado', 404)
        const actualizado = await UsuariosService.actualizar(usuario.id, req.body)
        res.json(actualizado)
    } catch (error) {
        next(error)
    }
})

// GET /usuarios — todos los usuarios (solo admin URPA)
router.get('/', requireAdminUrpa, async (req, res, next) => {
    try {
        const todos = await UsuariosService.getAll()
        res.json(todos)
    } catch (error) {
        next(error)
    }
})

// GET /usuarios/:id
router.get('/:id', requireAdminUrpa, async (req, res, next) => {
    try {
        const id = parseInt(req.params.id as string)
        if (isNaN(id)) throw new AppError('ID inválido', 400)
        const usuario = await UsuariosService.getById(id)
        if (!usuario) throw new AppError('Usuario no encontrado', 404)
        res.json(usuario)
    } catch (error) {
        next(error)
    }
})

// PUT /usuarios/:id/rol — cambiar rol (solo admin URPA)
router.put('/:id/rol', requireAdminUrpa, validate(actualizarRolSchema), async (req, res, next) => {
    try {
        const id = parseInt(req.params.id as string)
        if (isNaN(id)) throw new AppError('ID inválido', 400)
        const { rol, adminTorneoId } = req.body
        const actualizado = await UsuariosService.actualizarRol(id, rol, adminTorneoId)
        res.json(actualizado)
    } catch (error) {
        next(error)
    }
})

export default router