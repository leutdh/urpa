import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { useTemporadas, useCrearTemporada, useActivarTemporada } from '#/hooks/useTemporadas'

export const Route = createFileRoute('/admin/temporadas')({
  component: AdminTemporadasPage,
})

const emptyForm = { nombre: '', fechaInicio: '', fechaFin: '' }

function AdminTemporadasPage() {
  const { data: temporadas, isPending, isError } = useTemporadas()
  const crear = useCrearTemporada()
  const activar = useActivarTemporada()

  const [form, setForm] = useState(emptyForm)
  const [showForm, setShowForm] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await crear.mutateAsync(form)
    setForm(emptyForm)
    setShowForm(false)
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Temporadas</h1>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="rounded-md bg-[var(--lagoon)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--lagoon-deep)]"
        >
          {showForm ? 'Cancelar' : 'Nueva temporada'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={(e) => { void handleSubmit(e) }}
          className="mb-6 rounded-lg border p-5 space-y-4"
        >
          <h2 className="font-semibold">Nueva temporada</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-sm font-medium">Nombre</label>
              <input
                required
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                className="w-full rounded-md border px-3 py-2 text-sm"
                placeholder="Temporada 2025"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Fecha inicio</label>
              <input
                required
                type="date"
                value={form.fechaInicio}
                onChange={(e) => setForm({ ...form, fechaInicio: e.target.value })}
                className="w-full rounded-md border px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Fecha fin</label>
              <input
                required
                type="date"
                value={form.fechaFin}
                onChange={(e) => setForm({ ...form, fechaFin: e.target.value })}
                className="w-full rounded-md border px-3 py-2 text-sm"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={crear.isPending}
            className="rounded-md bg-[var(--lagoon)] px-4 py-2 text-sm font-medium text-white disabled:opacity-50 hover:bg-[var(--lagoon-deep)]"
          >
            {crear.isPending ? 'Guardando...' : 'Guardar'}
          </button>
        </form>
      )}

      {isPending && <p className="text-sm text-muted-foreground">Cargando...</p>}
      {isError && <p className="text-sm text-destructive">Error al cargar temporadas.</p>}

      {temporadas && (
        <div className="divide-y rounded-lg border">
          {temporadas.length === 0 && (
            <p className="p-4 text-sm text-muted-foreground">No hay temporadas creadas.</p>
          )}
          {temporadas.map((t) => (
            <div key={t.id} className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="font-medium">
                  {t.nombre}
                  {t.activa && (
                    <span className="ml-2 rounded-full bg-[var(--lagoon)] px-2 py-0.5 text-xs text-white">
                      Activa
                    </span>
                  )}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t.fechaInicio} — {t.fechaFin}
                </p>
              </div>
              {!t.activa && (
                <button
                  onClick={() => activar.mutate(t.id)}
                  disabled={activar.isPending}
                  className="rounded-md border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-accent disabled:opacity-50"
                >
                  Activar
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
