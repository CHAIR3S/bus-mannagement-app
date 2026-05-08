"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Parada } from "@/lib/types"

interface AddStopModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (stopData: Omit<Parada, "id_parada" | "create_at">) => void
  initialCoordinates: { lat: number; lng: number } | null
}

export function AddStopModal({ isOpen, onClose, onSubmit, initialCoordinates }: AddStopModalProps) {
  const [formData, setFormData] = useState({
    nombre: "",
    calle_referencia: "",
    latitud: "",
    longitud: "",
    estado: true,
  })

  useEffect(() => {
    if (initialCoordinates) {
      setFormData((prev) => ({
        ...prev,
        latitud: initialCoordinates.lat.toFixed(6),
        longitud: initialCoordinates.lng.toFixed(6),
      }))
    }
  }, [initialCoordinates])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.nombre && formData.calle_referencia && formData.latitud && formData.longitud) {
      onSubmit({
        nombre: formData.nombre,
        calle_referencia: formData.calle_referencia,
        latitud: Number.parseFloat(formData.latitud),
        longitud: Number.parseFloat(formData.longitud),
        estado: formData.estado,
      })
      setFormData({ nombre: "", calle_referencia: "", latitud: "", longitud: "", estado: true })
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white dark:bg-gray-800 border-primary-200 dark:border-primary-700 z-[100]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-900 dark:text-gray-100">Agregar Nueva Parada</DialogTitle>
          <DialogDescription className="text-sm text-gray-600 dark:text-gray-400">
            Completa la información de la nueva parada
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nombre">Nombre de la Parada *</Label>
            <Input
              id="nombre"
              value={formData.nombre}
              onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              placeholder="Ej: Paradas Calle Eje Nor-Poniente"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="calle_referencia">Calle de Referencia *</Label>
            <Input
              id="calle_referencia"
              value={formData.calle_referencia}
              onChange={(e) => setFormData({ ...formData, calle_referencia: e.target.value })}
              placeholder="Ej: Avenida El Sauz"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="latitud">Latitud *</Label>
              <Input
                id="latitud"
                type="number"
                step="any"
                value={formData.latitud}
                onChange={(e) => setFormData({ ...formData, latitud: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="longitud">Longitud *</Label>
              <Input
                id="longitud"
                type="number"
                step="any"
                value={formData.longitud}
                onChange={(e) => setFormData({ ...formData, longitud: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancelar
            </Button>
            <Button type="submit" className="flex-1 bg-primary-500 hover:bg-primary-600 text-white">
              Agregar
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
