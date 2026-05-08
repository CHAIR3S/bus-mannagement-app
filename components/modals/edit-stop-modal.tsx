"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Parada } from "@/lib/types"

interface EditStopModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (stopData: Partial<Parada>) => void
  stop: Parada | null
}

export function EditStopModal({ isOpen, onClose, onSubmit, stop }: EditStopModalProps) {
  const [formData, setFormData] = useState({
    nombre: "",
    calle_referencia: "",
    latitud: "",
    longitud: "",
  })

  useEffect(() => {
    if (stop) {
      setFormData({
        nombre: stop.nombre,
        calle_referencia: stop.calle_referencia,
        latitud: stop.latitud.toFixed(6),
        longitud: stop.longitud.toFixed(6),
      })
    }
  }, [stop])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      nombre: formData.nombre,
      calle_referencia: formData.calle_referencia,
      latitud: Number.parseFloat(formData.latitud),
      longitud: Number.parseFloat(formData.longitud),
    })
  }

  if (!stop) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white dark:bg-gray-800 z-[100]">
        <DialogHeader>
          <DialogTitle>Editar Parada</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="edit-nombre">Nombre</Label>
            <Input
              id="edit-nombre"
              value={formData.nombre}
              onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-calle">Calle de Referencia</Label>
            <Input
              id="edit-calle"
              value={formData.calle_referencia}
              onChange={(e) => setFormData({ ...formData, calle_referencia: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-lat">Latitud</Label>
              <Input
                id="edit-lat"
                type="number"
                step="any"
                value={formData.latitud}
                onChange={(e) => setFormData({ ...formData, latitud: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-lng">Longitud</Label>
              <Input
                id="edit-lng"
                type="number"
                step="any"
                value={formData.longitud}
                onChange={(e) => setFormData({ ...formData, longitud: e.target.value })}
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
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
