import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { clerkAuth } from './middleware/auth'
import { errorHandler } from './middleware/errorHandler'
import torneosRouter from './routes/torneos'
import usuariosRouter from './routes/usuarios'
import inscripcionesRouter from './routes/inscripciones'
import rankingRouter from './routes/ranking'
import noticiasRouter from './routes/noticias'
import webhooksRouter from './routes/webhooks'
import organizadoresRouter from './routes/organizadores'
import temporadasRouter from './routes/temporadas'
import fotosRouter from './routes/fotos'

const app = express()
const PORT = process.env.PORT || 4000

const ALLOWED_ORIGINS = [
  'http://localhost:3000',
  'http://localhost:3001',
  process.env.WEB_URPA_URL,
  process.env.WEB_TORNEO_URL,
].filter(Boolean) as string[]

app.use(cors({ origin: ALLOWED_ORIGINS, credentials: true }))
app.use('/webhooks', express.raw({ type: 'application/json' }))
app.use(express.json())
app.use(clerkAuth)

// Rutas públicas
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'URPA API corriendo' })
})

// Rutas
app.use('/torneos', torneosRouter)
app.use('/usuarios', usuariosRouter)
app.use('/inscripciones', inscripcionesRouter)
app.use('/ranking', rankingRouter)
app.use('/noticias', noticiasRouter)
app.use('/webhooks', webhooksRouter)
app.use('/organizadores', organizadoresRouter)
app.use('/temporadas', temporadasRouter)
app.use('/fotos', fotosRouter)

// Error handler — siempre al final
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`)
})

export default app