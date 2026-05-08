import { supabase } from "@/lib/supabase"
import type { UbicacionCamion } from "@/lib/types"

export const ubicacionCamionService = {
  async getAll(): Promise<{ data: UbicacionCamion[] | null; error: any }> {
    try {
      const { data, error } = await supabase
        .from("ubicacion_camion")
        .select("*")
        .order("ultima_actualizacion", { ascending: false })

      return { data, error }
    } catch (error) {
      console.error("Error fetching ubicaciones:", error)
      return { data: null, error }
    }
  },

  async getByCamionId(camionId: number): Promise<{ data: UbicacionCamion | null; error: any }> {
    try {
      const { data, error } = await supabase.from("ubicacion_camion").select("*").eq("camion_id", camionId).single()

      return { data, error }
    } catch (error) {
      console.error("Error fetching ubicacion:", error)
      return { data: null, error }
    }
  },

  async upsert(ubicacion: UbicacionCamion): Promise<{ data: UbicacionCamion | null; error: any }> {
    try {
      const { data, error } = await supabase
        .from("ubicacion_camion")
        .upsert([ubicacion], { onConflict: "camion_id" })
        .select()
        .single()

      return { data, error }
    } catch (error) {
      console.error("Error upserting ubicacion:", error)
      return { data: null, error }
    }
  },

  async delete(camionId: number): Promise<{ error: any }> {
    try {
      const { error } = await supabase.from("ubicacion_camion").delete().eq("camion_id", camionId)

      return { error }
    } catch (error) {
      console.error("Error deleting ubicacion:", error)
      return { error }
    }
  },
}
