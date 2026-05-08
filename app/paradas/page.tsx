"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, Edit, Trash2, Plus, Search, Maximize2, Minimize2 } from "lucide-react"
import { AddStopModal } from "@/components/modals/add-stop-modal"
import { EditStopModal } from "@/components/modals/edit-stop-modal"
import dynamic from "next/dynamic"
import type { Parada } from "@/lib/types"
import { paradasService } from "@/services/paradas"
import { safeText } from "@/lib/utils"
import { toast } from "sonner"

const StopsMap = dynamic(() => import("@/components/maps/stops-map"), {
  ssr: false,
  loading: () => (
    <div className="h-96 bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center">
      <p className="text-gray-500 dark:text-gray-400">Cargando mapa...</p>
    </div>
  ),
})

export default function ParadasPage() {
  const [stops, setStops] = useState<Parada[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedStop, setSelectedStop] = useState<Parada | null>(null)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [newStopCoordinates, setNewStopCoordinates] = useState<{ lat: number; lng: number } | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const mapRef = useRef<{ flyTo: (lat: number, lng: number) => void }>(null)
  const [isMapFullscreen, setIsMapFullscreen] = useState(false)

  useEffect(() => {
    loadStops()
  }, [])

  const loadStops = async () => {
    setLoading(true)
    const { data, error } = await paradasService.getAll()
    if (error) {
      toast.error("Error al cargar paradas")
      console.error(error)
    } else {
      setStops(data || [])
    }
    setLoading(false)
  }

  const filteredStops = stops.filter(
    (stop) =>
      safeText(stop.nombre).includes(safeText(searchTerm)) ||
      safeText(stop.calle_referencia).includes(safeText(searchTerm)),
  )

  const handleStopClick = (stop: Parada) => {
    setSelectedStop(selectedStop?.id_parada === stop.id_parada ? null : stop)
    if (mapRef.current && stop) {
      mapRef.current.flyTo(stop.latitud, stop.longitud)
    }
  }

  const handleMapClick = (lat: number, lng: number) => {
    setNewStopCoordinates({ lat, lng })
    setIsAddModalOpen(true)
  }

  const handleAddStop = async (stopData: Omit<Parada, "id_parada" | "create_at">) => {
    try {
      const { data, error } = await paradasService.create(stopData)
      if (error) {
        console.error("Error al crear parada:", error)
        toast.error(`Error al crear parada: ${error.message || "Error desconocido"}`)
      } else {
        toast.success("Parada creada exitosamente")
        await loadStops()
        setIsAddModalOpen(false)
        setNewStopCoordinates(null)
        setSelectedStop(data)
      }
    } catch (err) {
      console.error("Error inesperado:", err)
      toast.error("Error inesperado al crear parada")
    }
  }

  const handleEditStop = async (stopData: Partial<Parada>) => {
    if (selectedStop) {
      try {
        const { data, error } = await paradasService.update(selectedStop.id_parada, stopData)
        if (error) {
          console.error("Error al actualizar parada:", error)
          toast.error(`Error al actualizar parada: ${error.message || "Error desconocido"}`)
        } else {
          toast.success("Parada actualizada exitosamente")
          await loadStops()
          setSelectedStop(data)
          setIsEditModalOpen(false)
        }
      } catch (err) {
        console.error("Error inesperado:", err)
        toast.error("Error inesperado al actualizar parada")
      }
    }
  }

  const handleDeleteStop = async (stopId: number) => {
    if (window.confirm("¿Estás seguro de eliminar esta parada?")) {
      try {
        const { error } = await paradasService.delete(stopId)
        if (error) {
          console.error("Error al eliminar parada:", error)
          toast.error(`Error al eliminar parada: ${error.message || "Error desconocido"}`)
        } else {
          toast.success("Parada eliminada exitosamente")
          await loadStops()
          setSelectedStop(null)
        }
      } catch (err) {
        console.error("Error inesperado:", err)
        toast.error("Error inesperado al eliminar parada")
      }
    }
  }

  const toggleMapFullscreen = () => {
    setIsMapFullscreen(!isMapFullscreen)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Cargando paradas...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Paradas</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Gestiona las paradas del sistema de transporte ({stops.length} paradas)
          </p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)} className="bg-primary-500 hover:bg-primary-600 text-white">
          <Plus className="mr-2 h-4 w-4" />
          Agregar Parada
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
                <CardTitle className="text-gray-900 dark:text-gray-100">Mapa de Celaya</CardTitle>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Haz clic en el mapa para agregar una nueva parada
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
            <StopsMap
              ref={mapRef}
              stops={stops}
              selectedStop={selectedStop}
              onStopClick={handleStopClick}
              onMapClick={handleMapClick}
              isFullscreen={isMapFullscreen}
            />
          </CardContent>
        </Card>

        {!isMapFullscreen && (
          <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-gray-100">Información de Parada</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedStop ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100">{selectedStop.nombre}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{selectedStop.calle_referencia}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-sm">
                      <span className="font-medium text-gray-700 dark:text-gray-300">Latitud:</span>
                      <span className="ml-2 text-gray-600 dark:text-gray-400">{selectedStop.latitud.toFixed(6)}</span>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium text-gray-700 dark:text-gray-300">Longitud:</span>
                      <span className="ml-2 text-gray-600 dark:text-gray-400">{selectedStop.longitud.toFixed(6)}</span>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium text-gray-700 dark:text-gray-300">Estado:</span>
                      <span
                        className={`ml-2 ${selectedStop.estado ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}
                      >
                        {selectedStop.estado ? "Activa" : "Inactiva"}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsEditModalOpen(true)}
                      className="flex-1 border-primary-300 dark:border-primary-600 text-primary-700 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900/30 bg-transparent"
                    >
                      <Edit className="mr-1 h-3 w-3" />
                      Editar
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteStop(selectedStop.id_parada)}
                      className="flex-1 border-red-300 dark:border-red-600 text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30"
                    >
                      <Trash2 className="mr-1 h-3 w-3" />
                      Borrar
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                  <MapPin className="h-12 w-12 mx-auto mb-3 text-gray-400 dark:text-gray-600" />
                  <p className="text-sm">Selecciona una parada en el mapa</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {!isMapFullscreen && (
        <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-gray-100">Lista de Paradas ({stops.length})</CardTitle>
            <div className="flex items-center gap-2 mt-2">
              <Search className="h-4 w-4 text-gray-400" />
              <Input
                placeholder="Buscar paradas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-sm border-primary-200 dark:border-primary-700 focus:border-primary-400 dark:focus:border-primary-500 bg-white dark:bg-gray-700"
              />
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredStops.map((stop) => (
                <div
                  key={stop.id_parada}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedStop?.id_parada === stop.id_parada
                      ? "border-primary-400 dark:border-primary-500 bg-primary-50 dark:bg-primary-900/30"
                      : "border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600"
                  }`}
                  onClick={() => handleStopClick(stop)}
                >
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary-600 dark:text-primary-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 dark:text-gray-100 text-sm">{stop.nombre}</h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                        {stop.calle_referencia}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <AddStopModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false)
          setNewStopCoordinates(null)
        }}
        onSubmit={handleAddStop}
        initialCoordinates={newStopCoordinates}
      />

      <EditStopModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSubmit={handleEditStop}
        stop={selectedStop}
      />
    </div>
  )
}
