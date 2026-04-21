export type Usuario = {
    id: number
    nombre: string
    email: string
    fotoUrl: string | null
    telefono: string | null
    rol: 'jugador' | 'admin_torneo' | 'admin_urpa'
    categoria: 'masculino' | 'femenino' | 'mixto' | null
    nivel: string | null
    createdAt: string
}

export type Pareja = {
    id: number
    torneoId: number
    jugador1: Usuario
    jugador2: Usuario
    createdAt: string
}