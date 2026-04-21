import { pgTable, serial, varchar, boolean, date, integer, decimal, timestamp, pgEnum } from 'drizzle-orm/pg-core'

// Enums
export const rolEnum = pgEnum('rol', ['jugador', 'admin_torneo', 'admin_urpa'])
export const categoriaEnum = pgEnum('categoria', ['masculino', 'femenino', 'mixto'])
export const estadoTorneoEnum = pgEnum('estado_torneo', ['abierto', 'cerrado', 'finalizado'])
export const posicionFinalEnum = pgEnum('posicion_final', ['campeon', 'finalista', 'semifinalista', 'cuartos'])

// Temporadas
export const temporadas = pgTable('temporadas', {
  id: serial('id').primaryKey(),
  nombre: varchar('nombre', { length: 100 }).notNull(),
  fechaInicio: date('fecha_inicio').notNull(),
  fechaFin: date('fecha_fin').notNull(),
  activa: boolean('activa').default(false).notNull(),
})

// Organizadores
export const organizadores = pgTable('organizadores', {
  id: serial('id').primaryKey(),
  nombre: varchar('nombre', { length: 100 }).notNull(),
  logoUrl: varchar('logo_url', { length: 255 }),
  contacto: varchar('contacto', { length: 100 }),
})

// Series de torneo
export const seriesTorneo = pgTable('series_torneo', {
  id: serial('id').primaryKey(),
  organizadorId: integer('organizador_id').notNull().references(() => organizadores.id),
  nombre: varchar('nombre', { length: 100 }).notNull(),
  multiplicadorPuntos: decimal('multiplicador_puntos', { precision: 4, scale: 2 }).default('1.00').notNull(),
})

// Torneos
export const torneos = pgTable('torneos', {
  id: serial('id').primaryKey(),
  serieId: integer('serie_id').notNull().references(() => seriesTorneo.id),
  temporadaId: integer('temporada_id').notNull().references(() => temporadas.id),
  nombre: varchar('nombre', { length: 100 }).notNull(),
  fechaInicio: date('fecha_inicio').notNull(),
  fechaFin: date('fecha_fin').notNull(),
  categoria: categoriaEnum('categoria').notNull(),
  nivel: varchar('nivel', { length: 50 }),
  maxParejas: integer('max_parejas').notNull(),
  precioInfo: decimal('precio_info', { precision: 10, scale: 2 }),
  estado: estadoTorneoEnum('estado').default('abierto').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

// Usuarios
export const usuarios = pgTable('usuarios', {
  id: serial('id').primaryKey(),
  clerkId: varchar('clerk_id', { length: 255 }).notNull().unique(),
  nombre: varchar('nombre', { length: 100 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  fotoUrl: varchar('foto_url', { length: 255 }),
  telefono: varchar('telefono', { length: 20 }),
  rol: rolEnum('rol').default('jugador').notNull(),
  categoria: categoriaEnum('categoria'),
  nivel: varchar('nivel', { length: 50 }),
  adminTorneoId: integer('admin_torneo_id').references(() => torneos.id),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

// Sedes
export const sedes = pgTable('sedes', {
  id: serial('id').primaryKey(),
  torneoId: integer('torneo_id').notNull().references(() => torneos.id),
  nombre: varchar('nombre', { length: 100 }).notNull(),
  direccion: varchar('direccion', { length: 255 }),
})

// Parejas
export const parejas = pgTable('parejas', {
  id: serial('id').primaryKey(),
  torneoId: integer('torneo_id').notNull().references(() => torneos.id),
  jugador1Id: integer('jugador1_id').notNull().references(() => usuarios.id),
  jugador2Id: integer('jugador2_id').notNull().references(() => usuarios.id),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

// Lista de espera
export const listaEspera = pgTable('lista_espera', {
  id: serial('id').primaryKey(),
  torneoId: integer('torneo_id').notNull().references(() => torneos.id),
  jugador1Id: integer('jugador1_id').notNull().references(() => usuarios.id),
  jugador2Id: integer('jugador2_id').notNull().references(() => usuarios.id),
  posicion: integer('posicion').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

// Puntos ranking
export const puntosRanking = pgTable('puntos_ranking', {
  id: serial('id').primaryKey(),
  jugadorId: integer('jugador_id').notNull().references(() => usuarios.id),
  torneoId: integer('torneo_id').notNull().references(() => torneos.id),
  temporadaId: integer('temporada_id').notNull().references(() => temporadas.id),
  puntos: integer('puntos').notNull(),
  posicionFinal: posicionFinalEnum('posicion_final'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

// Fotos torneo
export const fotosTorneo = pgTable('fotos_torneo', {
  id: serial('id').primaryKey(),
  torneoId: integer('torneo_id').notNull().references(() => torneos.id),
  url: varchar('url', { length: 255 }).notNull(),
  descripcion: varchar('descripcion', { length: 255 }),
  uploadedAt: timestamp('uploaded_at').defaultNow().notNull(),
})

// Noticias
export const noticias = pgTable('noticias', {
  id: serial('id').primaryKey(),
  titulo: varchar('titulo', { length: 255 }).notNull(),
  contenido: varchar('contenido', { length: 5000 }).notNull(),
  imagenUrl: varchar('imagen_url', { length: 255 }),
  estado: varchar('estado', { length: 20 }).default('borrador').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  publishedAt: timestamp('published_at'),
})

// Notificaciones
export const notificaciones = pgTable('notificaciones', {
  id: serial('id').primaryKey(),
  titulo: varchar('titulo', { length: 255 }).notNull(),
  mensaje: varchar('mensaje', { length: 2000 }).notNull(),
  tipo: varchar('tipo', { length: 20 }).notNull(),
  destinatario: varchar('destinatario', { length: 20 }).notNull(),
  filtroValor: varchar('filtro_valor', { length: 50 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})