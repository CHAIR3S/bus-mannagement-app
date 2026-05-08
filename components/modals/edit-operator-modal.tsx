"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface Operator {
  id: number
  name: string
  lastName: string
  age: number
  registrationDate: string
  status: "Activo" | "Inactivo" | "Vacaciones"
}

interface EditOperatorModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (operatorData: Partial<Operator>) => void
  operator: Operator | null
}

export function EditOperatorModal({ isOpen, onClose, onSubmit, operator }: EditOperatorModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    age: 0,
    registrationDate: "",
    status: "Activo" as "Activo" | "Inactivo" | "Vacaciones",
  })

  useEffect(() => {
    if (operator) {
      setFormData({
        name: operator.name,
        lastName: operator.lastName,
        age: operator.age,
        registrationDate: operator.registrationDate,
        status: operator.status,
      })
    }
  }, [operator])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const handleClose = () => {
    onClose()
  }

  if (!operator) return null

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-900">Modal Operador</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label className="text-sm font-medium text-gray-700">Nombre Operador</Label>
            <p className="text-lg font-semibold text-gray-900 mt-1">
              {operator.name} {operator.lastName}
            </p>
          </div>

          <div className="text-sm text-gray-600 bg-yellow-50 p-3 rounded border border-yellow-200">
            Formulario con información del operador
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="border-yellow-200 focus:border-yellow-400"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">Apellidos</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="border-yellow-200 focus:border-yellow-400"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="age">Edad</Label>
            <Input
              id="age"
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: Number.parseInt(e.target.value) || 0 })}
              className="border-yellow-200 focus:border-yellow-400"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="registrationDate">Fecha Alta</Label>
            <Input
              id="registrationDate"
              type="date"
              value={formData.registrationDate}
              onChange={(e) => setFormData({ ...formData, registrationDate: e.target.value })}
              className="border-yellow-200 focus:border-yellow-400"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Estado</Label>
            <Select
              value={formData.status}
              onValueChange={(value: "Activo" | "Inactivo" | "Vacaciones") =>
                setFormData({ ...formData, status: value })
              }
            >
              <SelectTrigger className="border-yellow-200 focus:border-yellow-400">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Activo">Activo</SelectItem>
                <SelectItem value="Inactivo">Inactivo</SelectItem>
                <SelectItem value="Vacaciones">Vacaciones</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={handleClose} className="flex-1 border-gray-300">
              Cancelar
            </Button>
            <Button type="submit" className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white">
              Guardar
            </Button>
          </div>
        </form>
        <div className="text-xs text-gray-500 mt-2">Al guardar se guardan los cambios del operador</div>
      </DialogContent>
    </Dialog>
  )
}
