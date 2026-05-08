import { supabase } from "@/lib/supabase"
import type { Ruta, RutaConParadas } from "@/lib/types"

export const rutasService = {
  async getAll(): Promise<{ data: Ruta[] | null; error: any }> {
    try {
      const { data, error } = await supabase.from("rutas").select("*").order("created_at", { ascending: false })

      return { data, error }
    } catch (error) {
      console.error("Error fetching rutas:", error)
      return { data: null, error }
    }
  },

  async getAllWithStops(): Promise<{ data: RutaConParadas[] | null; error: any }> {
    try {
      // Obtener todas las rutas
      const { data: rutas, error: rutasError } = await supabase
        .from("rutas")
        .select("*")
        .order("created_at", { ascending: false })

      if (rutasError) return { data: null, error: rutasError }

      // Para cada ruta, obtener sus paradas
      const rutasConParadas: RutaConParadas[] = []

      for (const ruta of rutas || []) {
        const { data: rutasParadas, error: paradasError } = await supabase
          .from("rutas_paradas")
          .select(`
            orden,
            paradas (
              id_parada,
              nombre,
              calle_referencia,
              latitud,
              longitud,
              estado,
              create_at
            )
          `)
          .eq("id_ruta", ruta.id_ruta)
          .order("orden", { ascending: true })

        if (paradasError) {
          console.error("Error fetching paradas for ruta:", ruta.id_ruta, paradasError)
          continue
        }

        const paradas = (rutasParadas || []).map((rp: any) => ({
          ...rp.paradas,
          orden: rp.orden,
        }))

        rutasConParadas.push({
          ...ruta,
          paradas,
        })
      }

      return { data: rutasConParadas, error: null }
    } catch (error) {
      console.error("Error fetching rutas with stops:", error)
      return { data: null, error }
    }
  },

  async getById(id: number): Promise<{ data: RutaConParadas | null; error: any }> {
    try {
      const { data: ruta, error: rutaError } = await supabase.from("rutas").select("*").eq("id_ruta", id).single()

      if (rutaError) return { data: null, error: rutaError }

      const { data: rutasParadas, error: paradasError } = await supabase
        .from("rutas_paradas")
        .select(`
          orden,
          paradas (
            id_parada,
            nombre,
            calle_referencia,
            latitud,
            longitud,
            estado,
            create_at
          )
        `)
        .eq("id_ruta", id)
        .order("orden", { ascending: true })

      if (paradasError) return { data: null, error: paradasError }

      const paradas = (rutasParadas || []).map((rp: any) => ({
        ...rp.paradas,
        orden: rp.orden,
      }))

      return { data: { ...ruta, paradas }, error: null }
    } catch (error) {
      console.error("Error fetching ruta:", error)
      return { data: null, error }
    }
  },

  async create(
    ruta: Omit<Ruta, "id_ruta" | "created_at">,
    paradas: Array<{ id_parada: number; orden: number }>,
  ): Promise<{ data: Ruta | null; error: any }> {
    try {
      // Validate input
      if (!ruta.numero_ruta) {
        return { data: null, error: { message: "El número de ruta es requerido" } }
      }

      if (!paradas || paradas.length === 0) {
        return { data: null, error: { message: "Debe agregar al menos una parada a la ruta" } }
      }

      // Insertar la ruta
      const { data: nuevaRuta, error: rutaError } = await supabase.from("rutas").insert([ruta]).select().single()

      if (rutaError) {
        console.error("Error creating ruta:", rutaError)
        return { data: null, error: rutaError }
      }

      // Insertar las relaciones ruta-parada
      const rutasParadas = paradas.map((p) => ({
        id_ruta: nuevaRuta.id_ruta,
        id_parada: p.id_parada,
        orden: p.orden,
      }))

      const { error: paradasError } = await supabase.from("rutas_paradas").insert(rutasParadas)

      if (paradasError) {
        console.error("Error creating rutas_paradas:", paradasError)
        // Si falla, eliminar la ruta creada
        await supabase.from("rutas").delete().eq("id_ruta", nuevaRuta.id_ruta)
        return { data: null, error: paradasError }
      }

      return { data: nuevaRuta, error: null }
    } catch (error) {
      console.error("Error creating ruta:", error)
      return { data: null, error }
    }
  },

  async update(
    id: number,
    ruta: Partial<Omit<Ruta, "id_ruta" | "created_at">>,
    paradas?: Array<{ id_parada: number; orden: number }>,
  ): Promise<{ data: Ruta | null; error: any }> {
    try {
      // Actualizar la ruta
      const { data: rutaActualizada, error: rutaError } = await supabase
        .from("rutas")
        .update(ruta)
        .eq("id_ruta", id)
        .select()
        .single()

      if (rutaError) return { data: null, error: rutaError }

      // Si se proporcionaron paradas, actualizar la relación
      if (paradas) {
        // Eliminar las paradas existentes
        const { error: deleteError } = await supabase.from("rutas_paradas").delete().eq("id_ruta", id)

        if (deleteError) return { data: null, error: deleteError }

        // Insertar las nuevas paradas
        if (paradas.length > 0) {
          const rutasParadas = paradas.map((p) => ({
            id_ruta: id,
            id_parada: p.id_parada,
            orden: p.orden,
          }))

          const { error: insertError } = await supabase.from("rutas_paradas").insert(rutasParadas)

          if (insertError) return { data: null, error: insertError }
        }
      }

      return { data: rutaActualizada, error: null }
    } catch (error) {
      console.error("Error updating ruta:", error)
      return { data: null, error }
    }
  },

  async delete(id: number): Promise<{ error: any }> {
    try {
      // Primero eliminar las relaciones ruta-parada
      const { error: paradasError } = await supabase.from("rutas_paradas").delete().eq("id_ruta", id)

      if (paradasError) return { error: paradasError }

      // Luego eliminar la ruta
      const { error } = await supabase.from("rutas").delete().eq("id_ruta", id)

      return { error }
    } catch (error) {
      console.error("Error deleting ruta:", error)
      return { error }
    }
  },
}
