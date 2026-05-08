"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Route, MapPin, Plus, Edit, Search, Maximize2, Minimize2 } from "lucide-react"
import { CreateRouteModal } from "@/components/modals/create-route-modal"
import { EditRouteModal } from "@/components/modals/edit-route-modal"
import dynamic from "next/dynamic"
import { rutasService } from "@/services/rutas"
import { paradasService } from "@/services/paradas"
import type { RutaConParadas, Parada } from "@/lib/types"
import { toast } from "sonner"
import { safeText } from "@/lib/utils"

const RoutesMap = dynamic(() => import("@/components/maps/routes-map"), {
  ssr: false,
  loading: () => (
    <div className="h-96 bg-gradient-to-br from-blue-100 to-green-100 dark:from-blue-900/20 dark:to-green-900/20 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center">
      <p className="text-gray-500 dark:text-gray-400">Cargando mapa de rutas...</p>
    </div>
  ),
})

const ROUTE_COLORS = ["#3B82F6", "#10B981", "#EF4444", "#F59E0B", "#8B5CF6", "#EC4899"]

export default function RutasPage() {
  const [routes, setRoutes] = useState<RutaConParadas[]>([])
  const [availableStops, setAvailableStops] = useState<Parada[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedRoute, setSelectedRoute] = useState<RutaConParadas | null>(null)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [isMapFullscreen, setIsMapFullscreen] = useState(false)
  const mapRef = useRef<{ toggleFullscreen: () => void }>(null)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    const [rutasRes, paradasRes] = await Promise.all([rutasService.getAllWithStops(), paradasService.getAll()])

    if (rutasRes.error) {
      toast.error("Error al cargar rutas")
      console.error(rutasRes.error)
    } else {
      setRoutes(rutasRes.data || [])
    }

    if (paradasRes.error) {
      toast.error("Error al cargar paradas")
      console.error(paradasRes.error)
    } else {
      setAvailableStops(paradasRes.data || [])
    }

    setLoading(false)
  }

  const filteredRoutes = routes.filter(
    (route) =>
      route.numero_ruta.toString().includes(searchTerm) ||
      safeText(route.origen_ruta_descripcion).includes(safeText(searchTerm)) ||
      safeText(route.destino_ruta_descripcion).includes(safeText(searchTerm)) ||
      safeText(route.ruta_descripcion).includes(safeText(searchTerm)),
  )

  const handleRouteClick = (route: RutaConParadas) => {
    setSelectedRoute(selectedRoute?.id_ruta === route.id_ruta ? null : route)
  }

  const handleCreateRoute = async (routeData: any) => {
    const { paradas, ...rutaData } = routeData
    const { data, error } = await rutasService.create(rutaData, paradas)

    if (error) {
      toast.error("Error al crear ruta")
      console.error(error)
    } else {
      toast.success("Ruta creada exitosamente")
      await loadData()
      setIsCreateModalOpen(false)
      const newRoute = await rutasService.getById(data!.id_ruta)
      if (newRoute.data) setSelectedRoute(newRoute.data)
    }
  }

  const handleEditRoute = async (routeData: any) => {
    if (!selectedRoute) return

    const { paradas, ...rutaData } = routeData
    const { data, error } = await rutasService.update(selectedRoute.id_ruta, rutaData, paradas)

    if (error) {
      toast.error("Error al actualizar ruta")
      console.error(error)
    } else {
      toast.success("Ruta actualizada exitosamente")
      await loadData()
      const updatedRoute = await rutasService.getById(selectedRoute.id_ruta)
      if (updatedRoute.data) setSelectedRoute(updatedRoute.data)
      setIsEditModalOpen(false)
    }
  }

  const getStatusColor = (estado: boolean) => {
    return estado
      ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
      : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400"
  }

  const toggleMapFullscreen = () => {
    setIsMapFullscreen(!isMapFullscreen)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Cargando rutas...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Rutas</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Crea y gestiona rutas conectando las paradas existentes en Celaya
          </p>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)} className="bg-primary-500 hover:bg-primary-600 text-white">
          <Plus className="mr-2 h-4 w-4" />
          Crear Ruta
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card
          className={`border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800 ${
            isMapFullscreen ? "lg:col-span-3" : "lg:col-span-2"
          }`}
        >
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-gray-900 dark:text-gray-100">Mapa de Rutas - Celaya</CardTitle>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Visualiza todas las rutas activas y sus conexiones
                </p>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={toggleMapFullscreen}
                className="border-primary-300 dark:border-primary-600 bg-transparent"
              >
                {isMapFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <RoutesMap
              ref={mapRef}
              routes={routes}
              selectedRoute={selectedRoute}
              onRouteClick={handleRouteClick}
              isFullscreen={isMapFullscreen}
            />
          </CardContent>
        </Card>

        {!isMapFullscreen && (
          <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-gray-100">Información de Ruta</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedRoute ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100">
                      Ruta #{selectedRoute.numero_ruta}
                    </h3>
                    <Badge className={getStatusColor(selectedRoute.estado)}>
                      {selectedRoute.estado ? "Activa" : "Inactiva"}
                    </Badge>
                  </div>

                  {selectedRoute.origen_ruta_descripcion && (
                    <div className="text-sm">
                      <span className="font-medium text-gray-700 dark:text-gray-300">Origen:</span>
                      <span className="ml-2 text-gray-600 dark:text-gray-400">
                        {selectedRoute.origen_ruta_descripcion}
                      </span>
                    </div>
                  )}

                  {selectedRoute.destino_ruta_descripcion && (
                    <div className="text-sm">
                      <span className="font-medium text-gray-700 dark:text-gray-300">Destino:</span>
                      <span className="ml-2 text-gray-600 dark:text-gray-400">
                        {selectedRoute.destino_ruta_descripcion}
                      </span>
                    </div>
                  )}

                  {selectedRoute.ruta_descripcion && (
                    <div className="text-sm">
                      <span className="font-medium text-gray-700 dark:text-gray-300">Descripción:</span>
                      <span className="ml-2 text-gray-600 dark:text-gray-400">{selectedRoute.ruta_descripcion}</span>
                    </div>
                  )}

                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
                      Paradas de la Ruta: ({selectedRoute.paradas.length})
                    </h4>
                    <div className="space-y-2">
                      {selectedRoute.paradas.map((stop, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div className="flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold text-white bg-primary-500">
                            {stop.orden}
                          </div>
                          <span className="text-sm text-gray-700 dark:text-gray-300">{stop.nombre}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditModalOpen(true)}
                    className="w-full border-primary-300 dark:border-primary-600 text-primary-700 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900/30 bg-transparent"
                  >
                    <Edit className="mr-1 h-3 w-3" />
                    Editar Ruta
                  </Button>
                </div>
              ) : (
                <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                  <Route className="h-12 w-12 mx-auto mb-3 text-gray-400 dark:text-gray-600" />
                  <p className="text-sm">Selecciona una ruta</p>
                  <p className="text-xs mt-1">para ver su información</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {!isMapFullscreen && (
        <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-gray-100">Rutas Disponibles ({routes.length})</CardTitle>
            <div className="flex items-center gap-2 mt-2">
              <Search className="h-4 w-4 text-gray-400" />
              <Input
                placeholder="Buscar rutas por número, origen o destino..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-md border-primary-200 dark:border-primary-700 focus:border-primary-400 dark:focus:border-primary-500 bg-white dark:bg-gray-700"
              />
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredRoutes.map((route, index) => {
                const routeColor = ROUTE_COLORS[index % ROUTE_COLORS.length]
                return (
                  <div
                    key={route.id_ruta}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedRoute?.id_ruta === route.id_ruta
                        ? "border-primary-400 dark:border-primary-500 bg-primary-50 dark:bg-primary-900/30"
                        : "border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 hover:bg-primary-25 dark:hover:bg-primary-900/10"
                    }`}
                    onClick={() => handleRouteClick(route)}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg" style={{ backgroundColor: `${routeColor}20` }}>
                            <Route className="h-5 w-5" style={{ color: routeColor }} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-gray-900 dark:text-gray-100">Ruta #{route.numero_ruta}</h4>
                            <Badge className={`${getStatusColor(route.estado)} text-xs mt-1`}>
                              {route.estado ? "Activa" : "Inactiva"}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          <span>{route.paradas.length} paradas</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      <CreateRouteModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateRoute}
        availableStops={availableStops}
      />

      <EditRouteModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSubmit={handleEditRoute}
        route={selectedRoute}
        availableStops={availableStops}
      />
    </div>
  )
}
