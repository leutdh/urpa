import { createFileRoute, Link, Outlet } from '@tanstack/react-router'
import { useAuth } from '@clerk/clerk-react'
import { useUsuarioMe } from '#/hooks/useUsuarios'

export const Route = createFileRoute('/admin')({
  component: AdminLayout,
})

const navLinks: Array<{ to: string; label: string; exact?: boolean }> = [
  { to: '/admin/', label: 'Dashboard', exact: true },
  { to: '/admin/torneos', label: 'Torneos' },
  { to: '/admin/temporadas', label: 'Temporadas' },
  { to: '/admin/organizadores', label: 'Organizadores' },
  { to: '/admin/noticias', label: 'Noticias' },
  { to: '/admin/usuarios', label: 'Usuarios' },
]

function AdminLayout() {
  const { isLoaded, isSignedIn } = useAuth()
  const { data: usuario, isPending } = useUsuarioMe()

  if (!isLoaded || isPending) {
    return <div className="flex h-screen items-center justify-center text-sm text-muted-foreground">Cargando...</div>
  }

  if (!isSignedIn) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-sm">Tenés que iniciar sesión para acceder.</p>
      </div>
    )
  }

  if (usuario?.rol !== 'admin_urpa') {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-sm text-destructive">No tenés permisos para acceder al panel de administración.</p>
      </div>
    )
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <aside className="w-52 shrink-0 border-r px-3 py-6">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Administración
        </p>
        <nav className="space-y-0.5">
          {navLinks.map(({ to, label, exact }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: exact ?? false }}
              className="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent"
              activeProps={{ className: 'block rounded-md px-3 py-2 text-sm bg-accent font-medium' }}
            >
              {label}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="flex-1 px-8 py-6">
        <Outlet />
      </main>
    </div>
  )
}
