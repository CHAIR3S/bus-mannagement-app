import { supabase } from "@/lib/supabase"
import type { Role } from "@/lib/types"

export const rolesService = {
  async getAll(): Promise<{ data: Role[] | null; error: any }> {
    try {
      const { data, error } = await supabase.from("roles").select("*").order("id", { ascending: true })

      return { data, error }
    } catch (error) {
      console.error("Error fetching roles:", error)
      return { data: null, error }
    }
  },

  async getById(id: number): Promise<{ data: Role | null; error: any }> {
    try {
      const { data, error } = await supabase.from("roles").select("*").eq("id", id).single()

      return { data, error }
    } catch (error) {
      console.error("Error fetching role:", error)
      return { data: null, error }
    }
  },

  async create(role: Omit<Role, "id">): Promise<{ data: Role | null; error: any }> {
    try {
      const { data, error } = await supabase.from("roles").insert([role]).select().single()

      return { data, error }
    } catch (error) {
      console.error("Error creating role:", error)
      return { data: null, error }
    }
  },

  async update(id: number, role: Partial<Role>): Promise<{ data: Role | null; error: any }> {
    try {
      const { data, error } = await supabase.from("roles").update(role).eq("id", id).select().single()

      return { data, error }
    } catch (error) {
      console.error("Error updating role:", error)
      return { data: null, error }
    }
  },

  async delete(id: number): Promise<{ error: any }> {
    try {
      const { error } = await supabase.from("roles").delete().eq("id", id)

      return { error }
    } catch (error) {
      console.error("Error deleting role:", error)
      return { error }
    }
  },
}
