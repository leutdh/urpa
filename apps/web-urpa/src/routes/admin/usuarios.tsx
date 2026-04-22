import { createFileRoute } from '@tanstack/react-router'
import { useUsuarios } from '#/hooks/useUsuarios'

export const Route = createFileRoute('/admin/usuarios')({
  component: AdminUsuariosPage,
})

const rolStyles: Record<string, string> = {
  admin_urpa: 'bg-purple-100 text-purple-800',
  admin_torneo: 'bg-blue-100 text-blue-800',
  jugador: 'bg-gray-100 text-gray-600',
}

function AdminUsuariosPage() {
  const { data: usuarios, isPending, isError } = useUsuarios()

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Usuarios</h1>

      {isPending && <p className="text-sm text-muted-foreground">Cargando...</p>}
      {isError && <p className="text-sm text-destructive">Error al cargar usuarios.</p>}

      {usuarios && (
        <div className="rounded-lg border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/40 text-left">
                <th className="px-4 py-3 font-medium">Nombre</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Categoría</th>
                <th className="px-4 py-3 font-medium">Rol</th>
                <th className="px-4 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {usuarios.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-4 text-muted-foreground">
                    No hay usuarios.
                  </td>
                </tr>
              )}
              {usuarios.map((u) => (
                <tr key={u.id} className="hover:bg-muted/20">
                  <td className="px-4 py-3 font-medium">{u.nombre}</td>
                  <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
                  <td className="px-4 py-3 capitalize">{u.categoria ?? '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${rolStyles[u.rol] ?? ''}`}>
                      {u.rol}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="text-xs text-muted-foreground hover:text-foreground">
                      Cambiar rol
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
