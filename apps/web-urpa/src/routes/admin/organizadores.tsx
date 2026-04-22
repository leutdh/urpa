import { createFileRoute } from '@tanstack/react-router'
import { useOrganizadores, useEliminarOrganizador } from '#/hooks/useOrganizadores'

export const Route = createFileRoute('/admin/organizadores')({
  component: AdminOrganizadoresPage,
})

function AdminOrganizadoresPage() {
  const { data: organizadores, isPending, isError } = useOrganizadores()
  const eliminar = useEliminarOrganizador()

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Organizadores</h1>
        <button className="rounded-md bg-[var(--lagoon)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--lagoon-deep)]">
          Nuevo organizador
        </button>
      </div>

      {isPending && <p className="text-sm text-muted-foreground">Cargando...</p>}
      {isError && <p className="text-sm text-destructive">Error al cargar organizadores.</p>}

      {organizadores && (
        <div className="divide-y rounded-lg border">
          {organizadores.length === 0 && (
            <p className="p-4 text-sm text-muted-foreground">No hay organizadores.</p>
          )}
          {organizadores.map((o) => (
            <div key={o.id} className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="font-medium">{o.nombre}</p>
                {o.contacto && (
                  <p className="text-xs text-muted-foreground">{o.contacto}</p>
                )}
              </div>
              <div className="flex items-center gap-3">
                <button className="text-xs text-muted-foreground hover:text-foreground">
                  Ver series
                </button>
                <button className="text-xs text-muted-foreground hover:text-foreground">
                  Editar
                </button>
                <button
                  onClick={() => eliminar.mutate(o.id)}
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
