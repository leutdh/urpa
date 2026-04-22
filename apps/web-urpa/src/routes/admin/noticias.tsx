import { createFileRoute } from '@tanstack/react-router'
import { useNoticias, useEliminarNoticia } from '#/hooks/useNoticias'

export const Route = createFileRoute('/admin/noticias')({
  component: AdminNoticiasPage,
})

function AdminNoticiasPage() {
  const { data: noticias, isPending, isError } = useNoticias()
  const eliminar = useEliminarNoticia()

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Noticias</h1>
        <button className="rounded-md bg-[var(--lagoon)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--lagoon-deep)]">
          Nueva noticia
        </button>
      </div>

      {isPending && <p className="text-sm text-muted-foreground">Cargando...</p>}
      {isError && <p className="text-sm text-destructive">Error al cargar noticias.</p>}

      {noticias && (
        <div className="divide-y rounded-lg border">
          {noticias.length === 0 && (
            <p className="p-4 text-sm text-muted-foreground">No hay noticias.</p>
          )}
          {noticias.map((n) => (
            <div key={n.id} className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="font-medium">{n.titulo}</p>
                <div className="mt-0.5 flex items-center gap-2">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      n.estado === 'publicada'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {n.estado}
                  </span>
                  <span className="text-xs text-muted-foreground">{n.createdAt}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="text-xs text-muted-foreground hover:text-foreground">
                  Editar
                </button>
                <button
                  onClick={() => eliminar.mutate(n.id)}
                  disabled={eliminar.isPending}
                  className="text-xs text-destructive hover:opacity-70 disabled:opacity-40"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
