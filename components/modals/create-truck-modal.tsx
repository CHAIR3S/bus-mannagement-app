"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Camion, Ruta } from "@/lib/types"

interface CreateTruckModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (truckData: Omit<Camion, "id" | "created_at">) => void
  rutas: Ruta[]
}

export function CreateTruckModal({ isOpen, onClose, onSubmit, rutas }: CreateTruckModalProps) {
  const [formData, setFormData] = useState({
    camion_id: 0,
    numero_unidad: "",
    placas: "",
    ruta_id: null as number | null,
    status: "Operativo",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.camion_id) {
      onSubmit({
        camion_id: formData.camion_id,
        numero_unidad: formData.numero_unidad,
        placas: formData.placas,
        ruta_id: formData.ruta_id,
        status: formData.status,
      })
      setFormData({
        camion_id: 0,
        numero_unidad: "",
        placas: "",
        ruta_id: null,
        status: "Operativo",
      })
    }
  }

  const handleClose = () => {
    setFormData({
      camion_id: 0,
      numero_unidad: "",
      placas: "",
      ruta_id: null,
      status: "Operativo",
    })
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md bg-white dark:bg-gray-800 border-primary-200 dark:border-primary-700">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-900 dark:text-gray-100">Crear Camión</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="camion_id">ID Camión</Label>
            <Input
              id="camion_id"
              type="number"
              value={formData.camion_id || ""}
              onChange={(e) => setFormData({ ...formData, camion_id: Number.parseInt(e.target.value) || 0 })}
              placeholder="Ingrese el ID del camión"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="numero_unidad">Número de Unidad</Label>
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
            <Label htmlFor="status">Estado</Label>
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
              Crear
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
