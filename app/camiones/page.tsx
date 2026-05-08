"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Edit, Search, Plus, Trash2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { EditTruckModal } from "@/components/modals/edit-truck-modal"
import { CreateTruckModal } from "@/components/modals/create-truck-modal"
import { camionesService } from "@/services/camiones"
import { rutasService } from "@/services/rutas"
import type { Camion, Ruta } from "@/lib/types"
import { toast } from "sonner"

export default function CamionesPage() {
  const [trucks, setTrucks] = useState<Camion[]>([])
  const [rutas, setRutas] = useState<Ruta[]>([])
  const [loading, setLoading] = useState(true)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [selectedTruck, setSelectedTruck] = useState<Camion | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  const fetchTrucks = async () => {
    setLoading(true)
    const { data, error } = await camionesService.getAll()
    if (error) {
      console.error("Error al cargar camiones:", error)
      toast.error("Error al cargar camiones")
    } else if (data) {
      setTrucks(data)
    }
    setLoading(false)
  }

  const fetchRutas = async () => {
    const { data, error } = await rutasService.getAll()
    if (error) {
      console.error("Error al cargar rutas:", error)
    } else if (data) {
      setRutas(data)
    }
  }

  useEffect(() => {
    fetchTrucks()
    fetchRutas()
  }, [])

  const getRutaName = (rutaId: number | null) => {
    if (!rutaId) return "Sin Asignar"
    const ruta = rutas.find((r) => r.id_ruta === rutaId)
    return ruta ? `Ruta #${ruta.numero_ruta}` : `ID ${rutaId}`
  }

  const filteredTrucks = trucks.filter(
    (truck) =>
      truck.camion_id.toString().includes(searchTerm.toLowerCase()) ||
      truck.numero_unidad?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      truck.placas?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleCreateTruck = async (truckData: Omit<Camion, "id" | "created_at">) => {
    const { data, error } = await camionesService.create(truckData)
    if (error) {
      console.error("Error al crear camión:", error)
      toast.error("Error al crear camión")
    } else if (data) {
      await fetchTrucks()
      setIsCreateModalOpen(false)
      toast.success("Camión creado exitosamente")
    }
  }

  const handleEditTruck = async (truckData: Partial<Camion>) => {
    if (selectedTruck) {
      const { data, error } = await camionesService.update(selectedTruck.camion_id, truckData)
      if (error) {
        console.error("Error al editar camión:", error)
        toast.error("Error al editar camión")
      } else if (data) {
        await fetchTrucks()
        setIsEditModalOpen(false)
        setSelectedTruck(null)
        toast.success("Camión actualizado exitosamente")
      }
    }
  }

  const handleDeleteTruck = async (truckId: number) => {
    if (window.confirm("¿Estás seguro de eliminar este camión?")) {
      const { error } = await camionesService.delete(truckId)
      if (error) {
        console.error("Error al eliminar camión:", error)
        toast.error("Error al eliminar camión")
      } else {
        await fetchTrucks()
        toast.success("Camión eliminado exitosamente")
      }
    }
  }

  const openEditModal = (truck: Camion) => {
    setSelectedTruck(truck)
    setIsEditModalOpen(true)
  }

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "Operativo":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
      case "Mantenimiento":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
      case "Fuera de Servicio":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400"
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Cargando camiones...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Camiones</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Gestiona la información de los camiones</p>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)} className="bg-primary-500 hover:bg-primary-600 text-white">
          <Plus className="mr-2 h-4 w-4" />
          Crear Camión
        </Button>
      </div>

      <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-gray-100">Tabla con información de camiones</CardTitle>
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 text-gray-400" />
            <Input
              placeholder="Buscar camiones..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm border-primary-200 dark:border-primary-700 focus:border-primary-400 dark:focus:border-primary-500 bg-white dark:bg-gray-700"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-gray-700 dark:text-gray-300">ID Camión</TableHead>
                <TableHead className="text-gray-700 dark:text-gray-300">Número de Unidad</TableHead>
                <TableHead className="text-gray-700 dark:text-gray-300">Placas</TableHead>
                <TableHead className="text-gray-700 dark:text-gray-300">Ruta Asignada</TableHead>
                <TableHead className="text-gray-700 dark:text-gray-300">Estado</TableHead>
                <TableHead className="text-gray-700 dark:text-gray-300">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTrucks.map((truck) => (
                <TableRow key={truck.camion_id} className="hover:bg-primary-50 dark:hover:bg-primary-900/20">
                  <TableCell className="font-medium text-gray-900 dark:text-gray-100">#{truck.camion_id}</TableCell>
                  <TableCell className="text-gray-700 dark:text-gray-300">{truck.numero_unidad || "N/A"}</TableCell>
                  <TableCell className="text-gray-700 dark:text-gray-300">{truck.placas || "N/A"}</TableCell>
                  <TableCell className="text-gray-700 dark:text-gray-300">{getRutaName(truck.ruta_id)}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(truck.status)}>{truck.status || "Sin Estado"}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEditModal(truck)}
                        className="border-primary-300 dark:border-primary-600 text-primary-700 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900/30"
                      >
                        <Edit className="mr-1 h-3 w-3" />
                        Editar
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteTruck(truck.camion_id)}
                        className="border-red-300 dark:border-red-600 text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30"
                      >
                        <Trash2 className="mr-1 h-3 w-3" />
                        Eliminar
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <CreateTruckModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateTruck}
        rutas={rutas}
      />

      <EditTruckModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false)
          setSelectedTruck(null)
        }}
        onSubmit={handleEditTruck}
        truck={selectedTruck}
        rutas={rutas}
      />
    </div>
  )
}
