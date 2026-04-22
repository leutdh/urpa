export type Sede = {
    id: number
    nombre: string
    direccion: string | null
}

export type Torneo = {
    id: number
    nombre: string
    fechaInicio: string
    fechaFin: string
    categoria: 'masculino' | 'femenino' | 'mixto'
    nivel: string | null
    maxParejas: number
    precioInfo: string | null
    estado: 'abierto' | 'cerrado' | 'finalizado'
    sedes: Sede[]
}

export type SerietTorneo = {
    id: number
    organizadorId: number
    nombre: string
    multiplicadorPuntos: string
}

export type Organizador = {
    id: number
    nombre: string
    logoUrl: string | null
    contacto: string | null
}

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