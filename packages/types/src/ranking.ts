export type PosicionRanking = {
    jugadorId: number
    nombre: string
    fotoUrl: string | null
    puntos: number
    posicion: number
    categoria: 'masculino' | 'femenino' | 'mixto' | null
    nivel: string | null
}

export type Ranking = {
    temporada: string
    jugadores: PosicionRanking[]
}

export type PuntosTorneo = {
    id: number
    jugadorId: number
    torneoId: number
    temporadaId: number
    puntos: number
    posicionFinal: 'campeon' | 'finalista' | 'semifinalista' | 'cuartos' | null
    createdAt: string
}