import { createFileRoute, Link } from '@tanstack/react-router'
import { useTorneos } from '#/hooks/useTorneos'
import { useNoticias } from '#/hooks/useNoticias'
import { useTemporadaActiva } from '#/hooks/useTemporadas'

export const Route = createFileRoute('/admin/')({
  component: AdminDashboard,
})

function StatCard({
  label,
  value,
  to,
}: {
  label: string
  value: number | string
  to: string
}) {
  return (
    <Link
      to={to}
      className="block rounded-lg border p-5 transition-colors hover:bg-accent"
    >
      <p className="text-2xl font-bold">{value}</p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </Link>
  )
}

function AdminDashboard() {
  const { data: torneos } = useTorneos()
  const { data: noticias } = useNoticias()
  const { data: temporadaActiva } = useTemporadaActiva()

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Panel de administración</h1>

      {temporadaActiva && (
        <div className="mb-6 rounded-lg border border-[var(--lagoon)] bg-[var(--sand)] px-4 py-3 text-sm">
          Temporada activa: <span className="font-semibold">{temporadaActiva.nombre}</span>
          {' '}({temporadaActiva.fechaInicio} — {temporadaActiva.fechaFin})
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <StatCard
          label="Torneos totales"
          value={torneos?.length ?? '—'}
          to="/admin/torneos"
        />
        <StatCard
          label="Noticias publicadas"
          value={noticias?.filter((n) => n.estado === 'publicada').length ?? '—'}
          to="/admin/noticias"
        />
        <StatCard
          label="Noticias en borrador"
          value={noticias?.filter((n) => n.estado === 'borrador').length ?? '—'}
          to="/admin/noticias"
        />
      </div>
    </div>
  )
}
