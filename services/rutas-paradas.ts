import { supabase } from "@/lib/supabase"
import type { RutaParada } from "@/lib/types"

export const rutasParadasService = {
  async getByRutaId(rutaId: number): Promise<{ data: RutaParada[] | null; error: any }> {
    try {
      const { data, error } = await supabase
        .from("rutas_paradas")
        .select("*")
        .eq("id_ruta", rutaId)
        .order("orden", { ascending: true })

      return { data, error }
    } catch (error) {
      console.error("Error fetching rutas_paradas:", error)
      return { data: null, error }
    }
  },

  async create(rutaParada: Omit<RutaParada, "id_rutas_paradas">): Promise<{ data: RutaParada | null; error: any }> {
    try {
      const { data, error } = await supabase.from("rutas_paradas").insert([rutaParada]).select().single()

      return { data, error }
    } catch (error) {
      console.error("Error creating ruta_parada:", error)
      return { data: null, error }
    }
  },

  async delete(id: number): Promise<{ error: any }> {
    try {
      const { error } = await supabase.from("rutas_paradas").delete().eq("id_rutas_paradas", id)

      return { error }
    } catch (error) {
      console.error("Error deleting ruta_parada:", error)
      return { error }
    }
  },

  async deleteByRutaId(rutaId: number): Promise<{ error: any }> {
    try {
      const { error } = await supabase.from("rutas_paradas").delete().eq("id_ruta", rutaId)

      return { error }
    } catch (error) {
      console.error("Error deleting rutas_paradas:", error)
      return { error }
    }
  },
}
