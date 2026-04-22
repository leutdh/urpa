# Frontend URPA — Guía de implementación

## Arquitectura de capas

```
src/lib/api/      ← Funciones puras de fetch. Sin estado React, sin hooks.
src/hooks/        ← Hooks de TanStack Query. Toda la lógica de datos vive acá.
src/routes/       ← Páginas. Solo consumen hooks. Cero fetch directo.
src/components/   ← Componentes UI reutilizables. No saben nada de la API.
```

**Regla de oro:** una página nunca llama a `fetch` ni a `apiClient` directamente.
Siempre usa un hook. El hook usa el cliente. El cliente usa `fetch`.

---

## Principios aplicados

| Principio | Cómo se aplica |
|---|---|
| **S** — Single Responsibility | Cada archivo de `lib/api/` maneja un solo recurso |
| **O** — Open/Closed | `client.ts` no se toca; los recursos extienden sin modificarlo |
| **I** — Interface Segregation | Cada hook expone solo lo que su feature necesita |
| **D** — Dependency Inversion | Las páginas dependen de hooks (abstracción), no de fetch |

---

## Cómo crear una nueva página

### 1. Crear el archivo de ruta

TanStack Router es file-based. El path en el sistema de archivos define la URL.

```
src/routes/torneos/index.tsx    →  /torneos
src/routes/torneos/$id.tsx      →  /torneos/:id
src/routes/torneos/$id/inscribirse.tsx  →  /torneos/:id/inscribirse
```

### 2. Estructura mínima de una ruta

```tsx
// src/routes/torneos/index.tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/torneos/')({
  component: TorneosPage,
})

function TorneosPage() {
  return <div>Torneos</div>
}
```

### 3. Agregar datos con un hook

```tsx
import { useTorneosAbiertos } from '#/hooks/useTorneos'

function TorneosPage() {
  const { data: torneos, isPending, isError } = useTorneosAbiertos()

  if (isPending) return <p>Cargando...</p>
  if (isError) return <p>Error al cargar torneos</p>

  return (
    <ul>
      {torneos.map((t) => (
        <li key={t.id}>{t.nombre}</li>
      ))}
    </ul>
  )
}
```

---

## Usar los hooks de lectura (useQuery)

Todos los hooks de lectura siguen este contrato:

```ts
const { data, isPending, isError, error } = useAlgo()
```

| Campo | Cuándo usarlo |
|---|---|
| `isPending` | Mostrar skeleton / spinner mientras carga por primera vez |
| `isError` | Mostrar mensaje de error |
| `error` | Es un `ApiError` con `.status` y `.message` |
| `data` | El dato tipado, disponible cuando no hay pending/error |

**Ejemplo con detalle:**

```tsx
import { useTorneo } from '#/hooks/useTorneos'
import { ApiError } from '#/lib/api'

function TorneoDetalle({ id }: { id: number }) {
  const { data: torneo, isPending, error } = useTorneo(id)

  if (isPending) return <Skeleton />
  if (error) {
    if (error instanceof ApiError && error.status === 404) {
      return <p>Torneo no encontrado</p>
    }
    return <p>Error inesperado</p>
  }

  return <h1>{torneo.nombre}</h1>
}
```

---

## Usar los hooks de escritura (useMutation)

Todos los hooks de escritura siguen este contrato:

```ts
const { mutate, mutateAsync, isPending, isError } = useCrearAlgo()
```

| Opción | Cuándo usarla |
|---|---|
| `mutate(data)` | Fire-and-forget, con callbacks `onSuccess`/`onError` en el hook |
| `mutateAsync(data)` | Cuando necesitás `await` (ej: redirigir después del submit) |

**Ejemplo con formulario:**

```tsx
import { useInscribirse } from '#/hooks/useInscripciones'
import { useNavigate } from '@tanstack/react-router'

function InscribirseForm({ torneoId }: { torneoId: number }) {
  const inscribirse = useInscribirse()
  const navigate = useNavigate()

  const handleSubmit = async () => {
    try {
      await inscribirse.mutateAsync({ torneoId })
      await navigate({ to: '/mis-inscripciones' })
    } catch (e) {
      if (e instanceof ApiError) {
        alert(e.message)  // mensaje del backend
      }
    }
  }

  return (
    <button onClick={handleSubmit} disabled={inscribirse.isPending}>
      {inscribirse.isPending ? 'Inscribiendo...' : 'Inscribirme'}
    </button>
  )
}
```

---

## Rutas protegidas con Clerk

### Verificar si el usuario está logueado

```tsx
import { SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react'

function MiPaginaProtegida() {
  return (
    <>
      <SignedIn>
        <ContenidoProtegido />
      </SignedIn>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  )
}
```

### Obtener datos del usuario logueado

```tsx
import { useUsuarioMe } from '#/hooks/useUsuarios'

function PerfilPage() {
  const { data: usuario, isPending } = useUsuarioMe()

  if (isPending) return null
  return <p>Hola, {usuario.nombre}</p>
}
```

### Verificar rol (admin)

```tsx
import { useUsuarioMe } from '#/hooks/useUsuarios'

function AdminOnlySection() {
  const { data: usuario } = useUsuarioMe()

  if (usuario?.rol !== 'admin_urpa') return null

  return <AdminPanel />
}
```

---

## Patrón de query keys

Cada hook file exporta un objeto `xyzKeys` con las query keys del recurso.
Usá estas keys para invalidar manualmente o hacer prefetch:

```tsx
import { torneoKeys } from '#/hooks/useTorneos'
import { useQueryClient } from '@tanstack/react-query'

// Invalidar torneos después de alguna acción externa
const qc = useQueryClient()
void qc.invalidateQueries({ queryKey: torneoKeys.all })

// Invalidar solo un torneo específico
void qc.invalidateQueries({ queryKey: torneoKeys.detail(42) })
```

---

## Convenciones de naming

| Qué | Convención | Ejemplo |
|---|---|---|
| Archivos de ruta | kebab-case | `mis-inscripciones.tsx` |
| Componentes | PascalCase | `TorneoCard.tsx` |
| Hooks | camelCase con `use` | `useTorneos.ts` |
| API modules | camelCase con `Api` suffix | `torneosApi` |
| Query keys | camelCase con `Keys` suffix | `torneoKeys` |
| Variables de estado | camelCase descriptivo | `isPending`, `isError` |

---

## Estructura de carpetas recomendada para features

Cuando una feature crece, agrupar por dominio:

```
src/
├── routes/
│   ├── torneos/
│   │   ├── index.tsx          ← lista
│   │   ├── $id.tsx            ← detalle
│   │   └── $id.inscribirse.tsx
│   ├── ranking/
│   │   └── index.tsx
│   └── noticias/
│       ├── index.tsx
│       └── $id.tsx
├── components/
│   ├── torneos/
│   │   ├── TorneoCard.tsx
│   │   └── TorneoEstadoBadge.tsx
│   └── ranking/
│       └── RankingTable.tsx
├── hooks/          ← un archivo por recurso (ya creados)
└── lib/
    └── api/        ← un archivo por recurso (ya creados)
```

---

## Manejo de errores global

`ApiError` (de `#/lib/api`) siempre tiene:
- `.status` — el HTTP status code (404, 400, 401, 403, 500...)
- `.message` — el mensaje que viene del backend

Podés distinguir casos:

```ts
import { ApiError } from '#/lib/api'

try {
  await mutateAsync(data)
} catch (e) {
  if (e instanceof ApiError) {
    if (e.status === 401) // no autenticado
    if (e.status === 403) // sin permiso
    if (e.status === 404) // no encontrado
    if (e.status === 400) // validación fallida — e.message tiene el detalle
  }
}
```

---

## Variables de entorno requeridas

Configuradas en `apps/web-urpa/.env.local`:

```env
VITE_API_URL=http://localhost:4000
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
```

`VITE_API_URL` es el base URL del backend Express. Todos los hooks lo usan internamente vía `env.VITE_API_URL`.
