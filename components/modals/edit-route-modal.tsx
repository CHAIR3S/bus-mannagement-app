"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import type { RutaConParadas, Parada } from "@/lib/types"
import { MapPin, Search, X } from "lucide-react"
import { safeText } from "@/lib/utils"

interface EditRouteModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (routeData: any) => void
  route: RutaConParadas | null
  availableStops: Parada[]
}

export function EditRouteModal({ isOpen, onClose, onSubmit, route, availableStops }: EditRouteModalProps) {
  const [formData, setFormData] = useState({
    numero_ruta: "",
    origen_ruta_descripcion: "",
    destino_ruta_descripcion: "",
    ruta_descripcion: "",
    estado: true,
  })
  const [selectedStops, setSelectedStops] = useState<number[]>([])
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    if (route) {
      setFormData({
        numero_ruta: route.numero_ruta.toString(),
        origen_ruta_descripcion: route.origen_ruta_descripcion || "",
        destino_ruta_descripcion: route.destino_ruta_descripcion || "",
        ruta_descripcion: route.ruta_descripcion || "",
        estado: route.estado,
      })
      setSelectedStops(route.paradas.map((p) => p.id_parada))
    }
  }, [route])

  const filteredStops = availableStops.filter(
    (stop) =>
      safeText(stop.nombre).includes(safeText(searchTerm)) ||
      safeText(stop.calle_referencia).includes(safeText(searchTerm)),
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.numero_ruta && selectedStops.length >= 2) {
      const paradasConOrden = selectedStops.map((id_parada, index) => ({
        id_parada,
        orden: index + 1,
      }))

      onSubmit({
        numero_ruta: Number.parseInt(formData.numero_ruta),
        origen_ruta_descripcion: formData.origen_ruta_descripcion || null,
        destino_ruta_descripcion: formData.destino_ruta_descripcion || null,
        ruta_descripcion: formData.ruta_descripcion || null,
        estado: formData.estado,
        paradas: paradasConOrden,
      })
    }
  }

  const toggleStop = (stopId: number) => {
    setSelectedStops((prev) => {
      if (prev.includes(stopId)) {
        return prev.filter((id) => id !== stopId)
      }
      return [...prev, stopId]
    })
  }

  const removeStop = (stopId: number) => {
    setSelectedStops((prev) => prev.filter((id) => id !== stopId))
  }

  const moveStopUp = (index: number) => {
    if (index === 0) return
    const newStops = [...selectedStops]
    ;[newStops[index - 1], newStops[index]] = [newStops[index], newStops[index - 1]]
    setSelectedStops(newStops)
  }

  const moveStopDown = (index: number) => {
    if (index === selectedStops.length - 1) return
    const newStops = [...selectedStops]
    ;[newStops[index], newStops[index + 1]] = [newStops[index + 1], newStops[index]]
    setSelectedStops(newStops)
  }

  if (!route) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl bg-white dark:bg-gray-800 border-primary-200 dark:border-primary-700 max-h-[90vh] overflow-y-auto z-[100]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-900 dark:text-gray-100">Editar Ruta</DialogTitle>
          <DialogDescription className="text-sm text-gray-600 dark:text-gray-400">
            Modifica la información de la ruta
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-numero-ruta" className="text-gray-700 dark:text-gray-300">
                Número de Ruta *
              </Label>
              <Input
                id="edit-numero-ruta"
                type="number"
                value={formData.numero_ruta}
                onChange={(e) => setFormData({ ...formData, numero_ruta: e.target.value })}
                className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-700"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-estado" className="text-gray-700 dark:text-gray-300">
                Estado
              </Label>
              <Select
                value={formData.estado ? "true" : "false"}
                onValueChange={(value) => setFormData({ ...formData, estado: value === "true" })}
              >
                <SelectTrigger className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-gray-800">
                  <SelectItem value="true">Activa</SelectItem>
                  <SelectItem value="false">Inactiva</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-origen">Origen (Opcional)</Label>
            <Input
              id="edit-origen"
              value={formData.origen_ruta_descripcion}
              onChange={(e) => setFormData({ ...formData, origen_ruta_descripcion: e.target.value })}
              className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-700"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-destino">Destino (Opcional)</Label>
            <Input
              id="edit-destino"
              value={formData.destino_ruta_descripcion}
              onChange={(e) => setFormData({ ...formData, destino_ruta_descripcion: e.target.value })}
              className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-700"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-descripcion">Descripción (Opcional)</Label>
            <Input
              id="edit-descripcion"
              value={formData.ruta_descripcion}
              onChange={(e) => setFormData({ ...formData, ruta_descripcion: e.target.value })}
              className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-700"
            />
          </div>

          {selectedStops.length > 0 && (
            <div className="space-y-2">
              <Label>Paradas Seleccionadas ({selectedStops.length})</Label>
              <div className="space-y-2 max-h-48 overflow-y-auto border border-primary-200 dark:border-primary-700 rounded-lg p-3 bg-primary-50 dark:bg-primary-900/20">
                {selectedStops.map((stopId, index) => {
                  const stop = availableStops.find((s) => s.id_parada === stopId)
                  if (!stop) return null
                  return (
                    <div key={stopId} className="flex items-center gap-2 p-2 bg-white dark:bg-gray-800 rounded border">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-500 text-white text-sm font-bold">
                        {index + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{stop.nombre}</p>
                        <p className="text-xs text-gray-500 truncate">{stop.calle_referencia}</p>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => moveStopUp(index)}
                          disabled={index === 0}
                          className="h-7 w-7 p-0"
                        >
                          ↑
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => moveStopDown(index)}
                          disabled={index === selectedStops.length - 1}
                          className="h-7 w-7 p-0"
                        >
                          ↓
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => removeStop(stopId)}
                          className="h-7 w-7 p-0 text-red-600"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label>Buscar Paradas</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar..."
                className="pl-10 border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-700"
              />
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto border border-primary-200 dark:border-primary-700 rounded-lg p-3 bg-gray-50 dark:bg-gray-900/50">
              {filteredStops.map((stop) => (
                <div
                  key={stop.id_parada}
                  className="flex items-center space-x-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                >
                  <Checkbox
                    id={`edit-stop-${stop.id_parada}`}
                    checked={selectedStops.includes(stop.id_parada)}
                    onCheckedChange={() => toggleStop(stop.id_parada)}
                  />
                  <label
                    htmlFor={`edit-stop-${stop.id_parada}`}
                    className="flex items-start gap-2 text-sm cursor-pointer flex-1"
                  >
                    <MapPin className="h-4 w-4 text-primary-500 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{stop.nombre}</p>
                      <p className="text-xs text-gray-500 truncate">{stop.calle_referencia}</p>
                    </div>
                    {selectedStops.includes(stop.id_parada) && (
                      <span className="text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-700 px-2 py-0.5 rounded">
                        #{selectedStops.indexOf(stop.id_parada) + 1}
                      </span>
                    )}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancelar
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-primary-500 hover:bg-primary-600 text-white"
              disabled={selectedStops.length < 2}
            >
              Guardar
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
