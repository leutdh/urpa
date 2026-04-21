export type Noticia = {
    id: number
    titulo: string
    contenido: string
    imagenUrl: string | null
    estado: 'borrador' | 'publicada'
    createdAt: string
    publishedAt: string | null
}

export type Notificacion = {
    id: number
    titulo: string
    mensaje: string
    tipo: 'email' | 'notificacion_web'
    destinatario: 'todos' | 'categoria' | 'nivel'
    filtroValor: string | null
    createdAt: string
}