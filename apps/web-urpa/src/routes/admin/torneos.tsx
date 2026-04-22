import { createFileRoute } from '@tanstack/react-router'
import { useTorneos } from '#/hooks/useTorneos'

export const Route = createFileRoute('/admin/torneos')({
  component: AdminTorneosPage,
})

const estadoStyles: Record<string, string> = {
  abierto: 'bg-green-100 text-green-800',
  cerrado: 'bg-yellow-100 text-yellow-800',
  finalizado: 'bg-gray-100 text-gray-600',
}

function AdminTorneosPage() {
  const { data: torneos, isPending, isError } = useTorneos()

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Torneos</h1>
        <button className="rounded-md bg-[var(--lagoon)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--lagoon-deep)]">
          Nuevo torneo
        </button>
      </div>

      {isPending && <p className="text-sm text-muted-foreground">Cargando...</p>}
      {isError && <p className="text-sm text-destructive">Error al cargar torneos.</p>}

      {torneos && (
        <div className="rounded-lg border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/40 text-left">
                <th className="px-4 py-3 font-medium">Nombre</th>
                <th className="px-4 py-3 font-medium">Categoría</th>
                <th className="px-4 py-3 font-medium">Fecha</th>
                <th className="px-4 py-3 font-medium">Estado</th>
                <th className="px-4 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {torneos.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-4 text-muted-foreground">
                    No hay torneos.
                  </td>
                </tr>
              )}
              {torneos.map((t) => (
                <tr key={t.id} className="hover:bg-muted/20">
                  <td className="px-4 py-3 font-medium">{t.nombre}</td>
                  <td className="px-4 py-3 capitalize">{t.categoria}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {t.fechaInicio} — {t.fechaFin}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${estadoStyles[t.estado] ?? ''}`}>
                      {t.estado}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="text-xs text-muted-foreground hover:text-foreground">
                      Editar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
