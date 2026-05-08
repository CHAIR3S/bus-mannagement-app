import { supabase } from "@/lib/supabase"
import type { Camion } from "@/lib/types"

export const camionesService = {
  async getAll(): Promise<{ data: Camion[] | null; error: any }> {
    try {
      const { data, error } = await supabase
        .from("camiones")
        .select(`
          *,
          rutas (
            numero_ruta,
            origen_ruta_descripcion,
            destino_ruta_descripcion
          )
        `)
        .order("camion_id", { ascending: true })

      return { data, error }
    } catch (error) {
      console.error("Error fetching camiones:", error)
      return { data: null, error }
    }
  },

  async getById(id: number): Promise<{ data: Camion | null; error: any }> {
    try {
      const { data, error } = await supabase
        .from("camiones")
        .select(`
          *,
          rutas (
            numero_ruta,
            origen_ruta_descripcion,
            destino_ruta_descripcion
          )
        `)
        .eq("camion_id", id)
        .single()

      return { data, error }
    } catch (error) {
      console.error("Error fetching camion:", error)
      return { data: null, error }
    }
  },

  async create(camion: Omit<Camion, "id" | "created_at">): Promise<{ data: Camion | null; error: any }> {
    try {
      const { data, error } = await supabase.from("camiones").insert([camion]).select().single()

      return { data, error }
    } catch (error) {
      console.error("Error creating camion:", error)
      return { data: null, error }
    }
  },

  async update(id: number, camion: Partial<Camion>): Promise<{ data: Camion | null; error: any }> {
    try {
      const { data, error } = await supabase.from("camiones").update(camion).eq("camion_id", id).select().single()

      return { data, error }
    } catch (error) {
      console.error("Error updating camion:", error)
      return { data: null, error }
    }
  },

  async delete(id: number): Promise<{ error: any }> {
    try {
      const { error } = await supabase.from("camiones").delete().eq("camion_id", id)

      return { error }
    } catch (error) {
      console.error("Error deleting camion:", error)
      return { error }
    }
  },
}
