import { supabase } from "@/lib/supabase"
import type { Parada } from "@/lib/types"

export const paradasService = {
  async getAll(): Promise<{ data: Parada[] | null; error: any }> {
    try {
      const { data, error } = await supabase.from("paradas").select("*").order("create_at", { ascending: false })

      return { data, error }
    } catch (error) {
      console.error("Error fetching paradas:", error)
      return { data: null, error }
    }
  },

  async getById(id: number): Promise<{ data: Parada | null; error: any }> {
    try {
      const { data, error } = await supabase.from("paradas").select("*").eq("id_parada", id).single()

      return { data, error }
    } catch (error) {
      console.error("Error fetching parada:", error)
      return { data: null, error }
    }
  },

  async create(parada: Omit<Parada, "id_parada" | "create_at">): Promise<{ data: Parada | null; error: any }> {
    try {
      const { data, error } = await supabase.from("paradas").insert([parada]).select().single()

      return { data, error }
    } catch (error) {
      console.error("Error creating parada:", error)
      return { data: null, error }
    }
  },

  async update(id: number, parada: Partial<Parada>): Promise<{ data: Parada | null; error: any }> {
    try {
      const { data, error } = await supabase.from("paradas").update(parada).eq("id_parada", id).select().single()

      return { data, error }
    } catch (error) {
      console.error("Error updating parada:", error)
      return { data: null, error }
    }
  },

  async delete(id: number): Promise<{ error: any }> {
    try {
      const { error } = await supabase.from("paradas").delete().eq("id_parada", id)

      return { error }
    } catch (error) {
      console.error("Error deleting parada:", error)
      return { error }
    }
  },
}
