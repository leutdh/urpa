import express from 'express'
import dotenv from 'dotenv'
import torneosRouter from './routes/torneos'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 4000

app.use(express.json())

// Rutas
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'URPA API corriendo' })
})

app.use('/torneos', torneosRouter)

app.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`)
})

export default app