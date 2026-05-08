"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Camion, Ruta } from "@/lib/types"

interface EditTruckModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (truckData: Partial<Camion>) => void
  truck: Camion | null
  rutas: Ruta[]
}

export function EditTruckModal({ isOpen, onClose, onSubmit, truck, rutas }: EditTruckModalProps) {
  const [formData, setFormData] = useState({
    numero_unidad: "",
    placas: "",
    ruta_id: null as number | null,
    status: "Operativo",
  })

  useEffect(() => {
    if (truck) {
      setFormData({
        numero_unidad: truck.numero_unidad || "",
        placas: truck.placas || "",
        ruta_id: truck.ruta_id,
        status: truck.status || "Operativo",
      })
    }
  }, [truck])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const handleClose = () => {
    onClose()
  }

  if (!truck) return null

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md bg-white dark:bg-gray-800 border-primary-200 dark:border-primary-700">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Editar Camión #{truck.camion_id}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="numero_unidad">Número Unidad</Label>
            <Input
              id="numero_unidad"
              value={formData.numero_unidad}
              onChange={(e) => setFormData({ ...formData, numero_unidad: e.target.value })}
              placeholder="Ej: 001"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="placas">Placas</Label>
            <Input
              id="placas"
              value={formData.placas}
              onChange={(e) => setFormData({ ...formData, placas: e.target.value })}
              placeholder="Ej: ABC-123"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="ruta">Ruta Asignada</Label>
            <Select
              value={formData.ruta_id ? String(formData.ruta_id) : "0"}
              onValueChange={(value) => setFormData({ ...formData, ruta_id: value ? Number.parseInt(value) : null })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccione una ruta" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">Sin Asignar</SelectItem>
                {rutas.map((ruta) => (
                  <SelectItem key={ruta.id_ruta} value={String(ruta.id_ruta)}>
                    Ruta #{ruta.numero_ruta}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Estado Camión</Label>
            <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Operativo">Operativo</SelectItem>
                <SelectItem value="Mantenimiento">Mantenimiento</SelectItem>
                <SelectItem value="Fuera de Servicio">Fuera de Servicio</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={handleClose} className="flex-1 bg-transparent">
              Cancelar
            </Button>
            <Button type="submit" className="flex-1 bg-primary-500 hover:bg-primary-600 text-white">
              Guardar
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
