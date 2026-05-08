import { supabase } from "@/lib/supabase"
import type { UsuarioRutaFavorita } from "@/lib/types"

export const usuariosRutasFavoritasService = {
  async getByUserId(userId: string): Promise<{ data: UsuarioRutaFavorita[] | null; error: any }> {
    try {
      const { data, error } = await supabase.from("usuarios_rutas_favoritas").select("*").eq("id_usuario", userId)

      return { data, error }
    } catch (error) {
      console.error("Error fetching favoritas:", error)
      return { data: null, error }
    }
  },

  async create(
    favorita: Omit<UsuarioRutaFavorita, "id_favorito">,
  ): Promise<{ data: UsuarioRutaFavorita | null; error: any }> {
    try {
      const { data, error } = await supabase.from("usuarios_rutas_favoritas").insert([favorita]).select().single()

      return { data, error }
    } catch (error) {
      console.error("Error creating favorita:", error)
      return { data: null, error }
    }
  },

  async delete(id: number): Promise<{ error: any }> {
    try {
      const { error } = await supabase.from("usuarios_rutas_favoritas").delete().eq("id_favorito", id)

      return { error }
    } catch (error) {
      console.error("Error deleting favorita:", error)
      return { error }
    }
  },

  async deleteByUserAndRoute(userId: string, rutaId: number): Promise<{ error: any }> {
    try {
      const { error } = await supabase
        .from("usuarios_rutas_favoritas")
        .delete()
        .eq("id_usuario", userId)
        .eq("id_ruta", rutaId)

      return { error }
    } catch (error) {
      console.error("Error deleting favorita:", error)
      return { error }
    }
  },
}
