# CLAUDE.md — Instrucciones para Claude Code

## Contexto del proyecto

URPA es una plataforma de torneos de pádel. Monorepo con Turborepo + pnpm workspaces.

## Stack

- **Backend**: `apps/api` — Express + Drizzle ORM + PostgreSQL (Neon), puerto 4000
- **Frontend**: `apps/web-urpa` — TanStack Start, puerto 3000
- **Auth**: Clerk (`@clerk/express` en la API)
- **Tipos compartidos**: `packages/types` (importar como `@urpa/types`)

## Arquitectura de la API

Respetar siempre este orden de capas:

```
routes/ → services/ → db/
```

- **routes/**: Solo recibe request, llama al service, devuelve respuesta. Sin lógica.
- **services/**: Toda la lógica de negocio y queries con Drizzle.
- **schemas/**: Validación con Zod, usado por el middleware `validate(schema)`.

### Patrón de ruta (seguir siempre este patrón)

```typescript
router.get('/:id', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id)
    if (isNaN(id)) throw new AppError('ID inválido', 400)
    const resultado = await MiServicio.getById(id)
    if (!resultado) throw new AppError('No encontrado', 404)
    res.json(resultado)
  } catch (error) {
    next(error)
  }
})
```

### Middleware disponible

- `requireAuth` — verifica que el usuario esté logueado con Clerk
- `requireAdminUrpa` — verifica rol admin_urpa en la DB
- `requireAdminTorneo` — verifica rol admin_torneo o admin_urpa en la DB
- `validate(schema)` — valida el body con un schema Zod
- `AppError` — clase para errores con statusCode

### Obtener usuario en un endpoint

```typescript
import { getAuth } from '@clerk/express'
const { userId } = getAuth(req) // clerkId del usuario
```

---

## TAREAS PENDIENTES — Completar en orden

### TAREA 1 — Schema de organizadores

Crear `apps/api/src/schemas/organizador.schema.ts`:

```typescript
import { z } from 'zod'

export const crearOrganizadorSchema = z.object({
  nombre: z.string().min(1).max(100),
  logoUrl: z.string().url().optional(),
  contacto: z.string().max(100).optional(),
})

export const actualizarOrganizadorSchema = crearOrganizadorSchema.partial()

export const crearSerieSchema = z.object({
  organizadorId: z.number().int().positive(),
  nombre: z.string().min(1).max(100),
  multiplicadorPuntos: z.string().regex(/^\d+(\.\d{1,2})?$/).optional(),
})

export const actualizarSerieSchema = crearSerieSchema.partial()
```

---

### TAREA 2 — Service de organizadores

Crear `apps/api/src/services/organizadores.service.ts`:

```typescript
import { eq } from 'drizzle-orm'
import { db } from '../db'
import { organizadores, seriesTorneo } from '../db/schema'
import { AppError } from '../middleware/errorHandler'

export class OrganizadoresService {

  static async getAll() {
    return await db.select().from(organizadores)
  }

  static async getById(id: number) {
    const resultado = await db.select().from(organizadores).where(eq(organizadores.id, id)).limit(1)
    return resultado[0] ?? null
  }

  static async crear(data: typeof organizadores.$inferInsert) {
    const resultado = await db.insert(organizadores).values(data).returning()
    return resultado[0]
  }

  static async actualizar(id: number, data: Partial<typeof organizadores.$inferInsert>) {
    const resultado = await db.update(organizadores).set(data).where(eq(organizadores.id, id)).returning()
    return resultado[0] ?? null
  }

  static async eliminar(id: number) {
    const org = await db.select().from(organizadores).where(eq(organizadores.id, id)).limit(1)
    if (!org[0]) throw new AppError('Organizador no encontrado', 404)
    await db.delete(organizadores).where(eq(organizadores.id, id))
    return { success: true }
  }

  static async getSeries(organizadorId: number) {
    return await db.select().from(seriesTorneo).where(eq(seriesTorneo.organizadorId, organizadorId))
  }

  static async crearSerie(data: typeof seriesTorneo.$inferInsert) {
    const resultado = await db.insert(seriesTorneo).values(data).returning()
    return resultado[0]
  }

  static async actualizarSerie(id: number, data: Partial<typeof seriesTorneo.$inferInsert>) {
    const resultado = await db.update(seriesTorneo).set(data).where(eq(seriesTorneo.id, id)).returning()
    return resultado[0] ?? null
  }

  static async eliminarSerie(id: number) {
    await db.delete(seriesTorneo).where(eq(seriesTorneo.id, id))
    return { success: true }
  }

}
```

---

### TAREA 3 — Ruta de organizadores

Crear `apps/api/src/routes/organizadores.ts` con estos endpoints:

- `GET /organizadores` — todos (público)
- `GET /organizadores/:id` — uno (público)
- `POST /organizadores` — crear (requireAdminUrpa)
- `PUT /organizadores/:id` — actualizar (requireAdminUrpa)
- `DELETE /organizadores/:id` — eliminar (requireAdminUrpa)
- `GET /organizadores/:id/series` — series de un organizador (público)
- `POST /organizadores/:id/series` — crear serie (requireAdminUrpa)
- `PUT /organizadores/series/:id` — actualizar serie (requireAdminUrpa)
- `DELETE /organizadores/series/:id` — eliminar serie (requireAdminUrpa)

---

### TAREA 4 — Schema y service de temporadas

Crear `apps/api/src/schemas/temporada.schema.ts`:

```typescript
import { z } from 'zod'

export const crearTemporadaSchema = z.object({
  nombre: z.string().min(1).max(100),
  fechaInicio: z.string().date(),
  fechaFin: z.string().date(),
})
```

Crear `apps/api/src/services/temporadas.service.ts`:

```typescript
import { eq } from 'drizzle-orm'
import { db } from '../db'
import { temporadas } from '../db/schema'
import { AppError } from '../middleware/errorHandler'

export class TemporadasService {

  static async getAll() {
    return await db.select().from(temporadas)
  }

  static async getActiva() {
    const resultado = await db.select().from(temporadas).where(eq(temporadas.activa, true)).limit(1)
    return resultado[0] ?? null
  }

  static async crear(data: typeof temporadas.$inferInsert) {
    const resultado = await db.insert(temporadas).values(data).returning()
    return resultado[0]
  }

  static async activar(id: number) {
    await db.update(temporadas).set({ activa: false })
    const resultado = await db.update(temporadas).set({ activa: true }).where(eq(temporadas.id, id)).returning()
    if (!resultado[0]) throw new AppError('Temporada no encontrada', 404)
    return resultado[0]
  }

}
```

Crear `apps/api/src/routes/temporadas.ts` con estos endpoints:

- `GET /temporadas` — todas (público)
- `GET /temporadas/activa` — la activa (público)
- `POST /temporadas` — crear (requireAdminUrpa)
- `PUT /temporadas/:id/activar` — activar una temporada (requireAdminUrpa)

---

### TAREA 5 — Schema, service y ruta de fotos

Crear `apps/api/src/schemas/foto.schema.ts`:

```typescript
import { z } from 'zod'

export const crearFotoSchema = z.object({
  url: z.string().url(),
  descripcion: z.string().max(255).optional(),
})
```

Crear `apps/api/src/services/fotos.service.ts`:

```typescript
import { eq } from 'drizzle-orm'
import { db } from '../db'
import { fotosTorneo } from '../db/schema'
import { AppError } from '../middleware/errorHandler'

export class FotosService {

  static async getByTorneo(torneoId: number) {
    return await db.select().from(fotosTorneo).where(eq(fotosTorneo.torneoId, torneoId))
  }

  static async crear(torneoId: number, data: { url: string; descripcion?: string }) {
    const resultado = await db.insert(fotosTorneo).values({ ...data, torneoId }).returning()
    return resultado[0]
  }

  static async eliminar(id: number) {
    const foto = await db.select().from(fotosTorneo).where(eq(fotosTorneo.id, id)).limit(1)
    if (!foto[0]) throw new AppError('Foto no encontrada', 404)
    await db.delete(fotosTorneo).where(eq(fotosTorneo.id, id))
    return { success: true }
  }

}
```

Crear `apps/api/src/routes/fotos.ts` con estos endpoints:

- `GET /fotos/torneo/:torneoId` — fotos de un torneo (público)
- `POST /fotos/torneo/:torneoId` — subir foto (requireAdminUrpa)
- `DELETE /fotos/:id` — eliminar foto (requireAdminUrpa)

---

### TAREA 6 — Agregar rutas nuevas en index.ts

Agregar en `apps/api/src/index.ts`:

```typescript
import organizadoresRouter from './routes/organizadores'
import temporadasRouter from './routes/temporadas'
import fotosRouter from './routes/fotos'

app.use('/organizadores', organizadoresRouter)
app.use('/temporadas', temporadasRouter)
app.use('/fotos', fotosRouter)
```

---

### TAREA 7 — Agregar tipos faltantes en @urpa/types

Agregar en `packages/types/src/torneo.ts`:

```typescript
export type Temporada = {
  id: number
  nombre: string
  fechaInicio: string
  fechaFin: string
  activa: boolean
}

export type FotoTorneo = {
  id: number
  torneoId: number
  url: string
  descripcion: string | null
  uploadedAt: string
}
```

Exportarlos desde `packages/types/src/index.ts`.

---

### TAREA 8 — Verificar y commitear

1. Correr `pnpm --filter api dev` y verificar que no hay errores de TypeScript
2. Probar que estos endpoints responden:
   - `GET http://localhost:4000/organizadores` → `[]`
   - `GET http://localhost:4000/temporadas` → `[]`
   - `GET http://localhost:4000/temporadas/activa` → 404
3. Commitear:

```bash
git add .
git commit -m "feat: organizadores, series, temporadas, fotos — backend completo"
git push
```
