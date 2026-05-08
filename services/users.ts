import { supabase } from "@/lib/supabase"
import type { User } from "@/lib/types"

export const usersService = {
  async getAll(): Promise<{ data: User[] | null; error: any }> {
    try {
      const { data, error } = await supabase
        .from("users")
        .select(`
          *,
          roles (
            nombre
          )
        `)
        .order("nombre", { ascending: true })

      return { data, error }
    } catch (error) {
      console.error("Error fetching users:", error)
      return { data: null, error }
    }
  },

  async getById(id: string): Promise<{ data: User | null; error: any }> {
    try {
      const { data, error } = await supabase
        .from("users")
        .select(`
          *,
          roles (
            nombre
          )
        `)
        .eq("id_usuario", id)
        .single()

      return { data, error }
    } catch (error) {
      console.error("Error fetching user:", error)
      return { data: null, error }
    }
  },

  async create(
    user: Omit<User, "id_usuario" | "created_at"> & { password: string },
  ): Promise<{ data: User | null; error: any }> {
    try {
      // First, create the auth user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: user.email,
        password: user.password,
      })

      if (authError || !authData.user) {
        console.error("Error creating auth user:", authError)
        return { data: null, error: authError }
      }

      // Then, create the user record in the users table with the auth user's UUID
      const { data, error } = await supabase
        .from("users")
        .insert([
          {
            id_usuario: authData.user.id,
            email: user.email,
            nombre: user.nombre,
            apellido_paterno: user.apellido_paterno,
            apellido_materno: user.apellido_materno,
            id_rol: user.id_rol,
          },
        ])
        .select()
        .single()

      if (error) {
        // If user table insert fails, try to delete the auth user
        await supabase.auth.admin.deleteUser(authData.user.id)
        console.error("Error creating user record:", error)
        return { data: null, error }
      }

      return { data, error: null }
    } catch (error) {
      console.error("Error creating user:", error)
      return { data: null, error }
    }
  },

  async update(id: string, user: Partial<User>): Promise<{ data: User | null; error: any }> {
    try {
      const { data, error } = await supabase.from("users").update(user).eq("id_usuario", id).select().single()

      return { data, error }
    } catch (error) {
      console.error("Error updating user:", error)
      return { data: null, error }
    }
  },

  async delete(id: string): Promise<{ error: any }> {
    try {
      // First delete from users table
      const { error: deleteError } = await supabase.from("users").delete().eq("id_usuario", id)

      if (deleteError) {
        console.error("Error deleting user record:", deleteError)
        return { error: deleteError }
      }

      // Then delete the auth user
      const { error: authError } = await supabase.auth.admin.deleteUser(id)

      if (authError) {
        console.error("Error deleting auth user:", authError)
        // Don't return error here as the user record is already deleted
      }

      return { error: null }
    } catch (error) {
      console.error("Error deleting user:", error)
      return { error }
    }
  },
}
