"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, UserCheck, UserX, Truck, TruckIcon, MapPin, Route, RouteOff, History } from "lucide-react"
import { ActivityHistoryModal } from "@/components/modals/activity-history-modal"
import { dashboardService, type DashboardStats } from "@/services/dashboard"
import { Skeleton } from "@/components/ui/skeleton"

export default function Dashboard() {
  const [isActivityModalOpen, setIsActivityModalOpen] = useState(false)
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [systemStatus, setSystemStatus] = useState<{
    camionesOperativos: { actual: number; total: number }
    operadoresEnTurno: { actual: number; total: number }
    rutasActivas: { actual: number; total: number }
  } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const [statsResponse, statusResponse] = await Promise.all([
          dashboardService.getStats(),
          dashboardService.getSystemStatus(),
        ])

        if (statsResponse.data) {
          setStats(statsResponse.data)
        }
        if (statusResponse.data) {
          setSystemStatus(statusResponse.data)
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const statsCards = [
    {
      title: "Total Usuarios",
      value: stats?.totalUsuarios ?? 0,
      icon: Users,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
    },
    {
      title: "Operadores Activos",
      value: stats?.operadoresActivos ?? 0,
      icon: UserCheck,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-100 dark:bg-green-900/30",
    },
    {
      title: "Operadores Inactivos",
      value: stats?.operadoresInactivos ?? 0,
      icon: UserX,
      color: "text-red-600 dark:text-red-400",
      bgColor: "bg-red-100 dark:bg-red-900/30",
    },
    {
      title: "Camiones en Servicio",
      value: stats?.camionesEnServicio ?? 0,
      icon: Truck,
      color: "text-emerald-600 dark:text-emerald-400",
      bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
    },
    {
      title: "Camiones Fuera de Servicio",
      value: stats?.camionesFueraServicio ?? 0,
      icon: TruckIcon,
      color: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-100 dark:bg-orange-900/30",
    },
    {
      title: "Paradas Registradas",
      value: stats?.paradasRegistradas ?? 0,
      icon: MapPin,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-100 dark:bg-purple-900/30",
    },
    {
      title: "Rutas Activas",
      value: stats?.rutasActivas ?? 0,
      icon: Route,
      color: "text-teal-600 dark:text-teal-400",
      bgColor: "bg-teal-100 dark:bg-teal-900/30",
    },
    {
      title: "Rutas Inactivas",
      value: stats?.rutasInactivas ?? 0,
      icon: RouteOff,
      color: "text-gray-600 dark:text-gray-400",
      bgColor: "bg-gray-100 dark:bg-gray-700/30",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Bienvenido al sistema de gestión de autobuses</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat) => (
          <Card
            key={stat.title}
            className="border-primary-200 dark:border-primary-700 hover:shadow-lg transition-shadow bg-white dark:bg-gray-800"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stat.value}</div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-gray-900 dark:text-gray-100">Actividad Reciente</CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsActivityModalOpen(true)}
                className="border-primary-300 dark:border-primary-600 text-primary-700 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900/30"
              >
                <History className="mr-2 h-4 w-4" />
                Ver Todo
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-primary-50 dark:bg-primary-900/30 rounded-lg">
                <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Operador Carlos Mendoza asignado al Camión #001
                </span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-orange-50 dark:bg-orange-900/30 rounded-lg">
                <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-700 dark:text-gray-300">Nueva parada agregada en Av. Principal</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-primary-50 dark:bg-primary-900/30 rounded-lg">
                <div className="h-2 w-2 bg-purple-500 rounded-full"></div>
                <span className="text-sm text-gray-700 dark:text-gray-300">Ruta Centro-Norte actualizada</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-gray-100">Estado del Sistema</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Camiones Operativos</span>
                {loading ? (
                  <Skeleton className="h-5 w-12" />
                ) : (
                  <span className="text-sm font-medium text-green-600 dark:text-green-400">
                    {systemStatus?.camionesOperativos.actual}/{systemStatus?.camionesOperativos.total}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Operadores en Turno</span>
                {loading ? (
                  <Skeleton className="h-5 w-12" />
                ) : (
                  <span className="text-sm font-medium text-green-600 dark:text-green-400">
                    {systemStatus?.operadoresEnTurno.actual}/{systemStatus?.operadoresEnTurno.total}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Rutas Activas</span>
                {loading ? (
                  <Skeleton className="h-5 w-12" />
                ) : (
                  <span className="text-sm font-medium text-green-600 dark:text-green-400">
                    {systemStatus?.rutasActivas.actual}/{systemStatus?.rutasActivas.total}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Sistema</span>
                <span className="text-sm font-medium text-green-600 dark:text-green-400">Operativo</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <ActivityHistoryModal isOpen={isActivityModalOpen} onClose={() => setIsActivityModalOpen(false)} />
    </div>
  )
}
