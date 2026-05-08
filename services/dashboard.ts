import { supabase } from "@/lib/supabase"

export interface DashboardStats {
  totalUsuarios: number
  operadoresActivos: number
  operadoresInactivos: number
  camionesEnServicio: number
  camionesFueraServicio: number
  paradasRegistradas: number
  rutasActivas: number
  rutasInactivas: number
}

export const dashboardService = {
  async getStats(): Promise<{ data: DashboardStats | null; error: any }> {
    try {
      // Total usuarios
      const { count: totalUsuarios, error: usersError } = await supabase
        .from("users")
        .select("*", { count: "exact", head: true })

      if (usersError) {
        console.error("Error fetching total users:", usersError)
      }

      // Obtener el id del rol "Operador"
      const { data: operadorRole, error: roleError } = await supabase
        .from("roles")
        .select("id")
        .eq("nombre", "Operador")
        .single()

      if (roleError) {
        console.error("Error fetching operador role:", roleError)
      }

      const operadorRoleId = operadorRole?.id || 3

      // Operadores activos (usuarios con rol Operador y estatus Activo)
      const { count: operadoresActivos, error: opActivosError } = await supabase
        .from("users")
        .select("*", { count: "exact", head: true })
        .eq("id_rol", operadorRoleId)
        .eq("estatus", "Activo")

      if (opActivosError) {
        console.error("Error fetching active operators:", opActivosError)
      }

      // Operadores inactivos (usuarios con rol Operador y estatus Inactivo)
      const { count: operadoresInactivos, error: opInactivosError } = await supabase
        .from("users")
        .select("*", { count: "exact", head: true })
        .eq("id_rol", operadorRoleId)
        .eq("estatus", "Inactivo")

      if (opInactivosError) {
        console.error("Error fetching inactive operators:", opInactivosError)
      }

      // Camiones en servicio (status = Activo)
      const { count: camionesEnServicio, error: camActivosError } = await supabase
        .from("camiones")
        .select("*", { count: "exact", head: true })
        .eq("status", "Activo")

      if (camActivosError) {
        console.error("Error fetching active trucks:", camActivosError)
      }

      // Camiones fuera de servicio (status = Inactivo)
      const { count: camionesFueraServicio, error: camInactivosError } = await supabase
        .from("camiones")
        .select("*", { count: "exact", head: true })
        .eq("status", "Inactivo")

      if (camInactivosError) {
        console.error("Error fetching inactive trucks:", camInactivosError)
      }

      // Paradas registradas
      const { count: paradasRegistradas, error: paradasError } = await supabase
        .from("paradas")
        .select("*", { count: "exact", head: true })

      if (paradasError) {
        console.error("Error fetching stops:", paradasError)
      }

      // Rutas activas (estado = true)
      const { count: rutasActivas, error: rutasActivasError } = await supabase
        .from("rutas")
        .select("*", { count: "exact", head: true })
        .eq("estado", true)

      if (rutasActivasError) {
        console.error("Error fetching active routes:", rutasActivasError)
      }

      // Rutas inactivas (estado = false)
      const { count: rutasInactivas, error: rutasInactivasError } = await supabase
        .from("rutas")
        .select("*", { count: "exact", head: true })
        .eq("estado", false)

      if (rutasInactivasError) {
        console.error("Error fetching inactive routes:", rutasInactivasError)
      }

      return {
        data: {
          totalUsuarios: totalUsuarios || 0,
          operadoresActivos: operadoresActivos || 0,
          operadoresInactivos: operadoresInactivos || 0,
          camionesEnServicio: camionesEnServicio || 0,
          camionesFueraServicio: camionesFueraServicio || 0,
          paradasRegistradas: paradasRegistradas || 0,
          rutasActivas: rutasActivas || 0,
          rutasInactivas: rutasInactivas || 0,
        },
        error: null,
      }
    } catch (error) {
      console.error("Error fetching dashboard stats:", error)
      return { data: null, error }
    }
  },

  async getSystemStatus(): Promise<{
    data: {
      camionesOperativos: { actual: number; total: number }
      operadoresEnTurno: { actual: number; total: number }
      rutasActivas: { actual: number; total: number }
    } | null
    error: any
  }> {
    try {
      // Total camiones
      const { count: totalCamiones } = await supabase
        .from("camiones")
        .select("*", { count: "exact", head: true })

      // Camiones activos
      const { count: camionesActivos } = await supabase
        .from("camiones")
        .select("*", { count: "exact", head: true })
        .eq("status", "Activo")

      // Obtener el id del rol "Operador"
      const { data: operadorRole } = await supabase
        .from("roles")
        .select("id")
        .eq("nombre", "Operador")
        .single()

      const operadorRoleId = operadorRole?.id || 3

      // Total operadores
      const { count: totalOperadores } = await supabase
        .from("users")
        .select("*", { count: "exact", head: true })
        .eq("id_rol", operadorRoleId)

      // Operadores activos
      const { count: operadoresActivos } = await supabase
        .from("users")
        .select("*", { count: "exact", head: true })
        .eq("id_rol", operadorRoleId)
        .eq("estatus", "Activo")

      // Total rutas
      const { count: totalRutas } = await supabase
        .from("rutas")
        .select("*", { count: "exact", head: true })

      // Rutas activas
      const { count: rutasActivas } = await supabase
        .from("rutas")
        .select("*", { count: "exact", head: true })
        .eq("estado", true)

      return {
        data: {
          camionesOperativos: { actual: camionesActivos || 0, total: totalCamiones || 0 },
          operadoresEnTurno: { actual: operadoresActivos || 0, total: totalOperadores || 0 },
          rutasActivas: { actual: rutasActivas || 0, total: totalRutas || 0 },
        },
        error: null,
      }
    } catch (error) {
      console.error("Error fetching system status:", error)
      return { data: null, error }
    }
  },
}
