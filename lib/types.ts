// Tipos basados en el esquema de la base de datos

export interface User {
  id_usuario: string
  email: string
  nombre: string
  apellido_paterno: string
  apellido_materno: string
  id_rol: number
  estatus?: string
  created_at?: string
}

export interface Role {
  id: number
  nombre: string
}

export interface Parada {
  id_parada: number
  nombre: string
  calle_referencia: string
  latitud: number
  longitud: number
  estado: boolean
  create_at: string
}

export interface Ruta {
  id_ruta: number
  numero_ruta: number
  origen_ruta_descripcion: string | null
  destino_ruta_descripcion: string | null
  estado: boolean
  created_at: string
  ruta_descripcion: string | null
}

export interface RutaParada {
  id_rutas_paradas: number
  id_ruta: number
  id_parada: number
  orden: number
}

export interface Camion {
  id?: number
  camion_id: number
  ruta_id: number | null
  created_at?: string
  placas?: string
  numero_unidad?: string
  status?: string
}

export interface UbicacionCamion {
  camion_id: number
  latitud: number
  longitud: number
  ultima_actualizacion: string
}

export interface UsuarioRutaFavorita {
  id_favorito: number
  id_usuario: string
  id_ruta: number
}

// Tipos extendidos para la UI
export interface RutaConParadas extends Ruta {
  paradas: Array<Parada & { orden: number }>
}

export interface UserWithRole extends User {
  role_nombre?: string
}
