import { Router } from 'express'
import { TorneosService } from '../services/torneos.service'

const router = Router()

// GET /torneos - todos los torneos
router.get('/', async (req, res) => {
    try {
        const todos = await TorneosService.getAll()
        res.json(todos)
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener torneos' })
    }
})

// GET /torneos/abiertos - solo torneos abiertos
router.get('/abiertos', async (req, res) => {
    try {
        const abiertos = await TorneosService.getAbiertos()
        res.json(abiertos)
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener torneos abiertos' })
    }
})

// GET /torneos/:id - detalle de un torneo
router.get('/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const torneo = await TorneosService.getById(id)
        if (!torneo) {
            res.status(404).json({ error: 'Torneo no encontrado' })
            return
        }
        res.json(torneo)
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener torneo' })
    }
})

// GET /torneos/:id/sedes
router.get('/:id/sedes', async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const sedesDelTorneo = await TorneosService.getSedes(id)
        res.json(sedesDelTorneo)
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener sedes' })
    }
})

export default router