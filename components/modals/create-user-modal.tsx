"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Role, User } from "@/lib/types"

interface CreateUserModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (userData: Omit<User, "id_usuario" | "created_at"> & { password: string }) => void
  roles: Role[]
}

export function CreateUserModal({ isOpen, onClose, onSubmit, roles }: CreateUserModalProps) {
  const [formData, setFormData] = useState({
    nombre: "",
    apellido_paterno: "",
    apellido_materno: "",
    email: "",
    password: "",
    id_rol: 0,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (
      formData.nombre &&
      formData.apellido_paterno &&
      formData.apellido_materno &&
      formData.email &&
      formData.password &&
      formData.id_rol
    ) {
      onSubmit({
        nombre: formData.nombre,
        apellido_paterno: formData.apellido_paterno,
        apellido_materno: formData.apellido_materno,
        email: formData.email,
        password: formData.password,
        id_rol: formData.id_rol,
      })
      setFormData({ nombre: "", apellido_paterno: "", apellido_materno: "", email: "", password: "", id_rol: 0 })
    }
  }

  const handleClose = () => {
    setFormData({ nombre: "", apellido_paterno: "", apellido_materno: "", email: "", password: "", id_rol: 0 })
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md bg-white dark:bg-gray-800 border-primary-200 dark:border-primary-700">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-900 dark:text-gray-100">Crear Usuario</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nombre">Nombre</Label>
            <Input
              id="nombre"
              value={formData.nombre}
              onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              placeholder="Ingrese el nombre"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="apellido_paterno">Apellido Paterno</Label>
            <Input
              id="apellido_paterno"
              value={formData.apellido_paterno}
              onChange={(e) => setFormData({ ...formData, apellido_paterno: e.target.value })}
              placeholder="Ingrese el apellido paterno"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="apellido_materno">Apellido Materno</Label>
            <Input
              id="apellido_materno"
              value={formData.apellido_materno}
              onChange={(e) => setFormData({ ...formData, apellido_materno: e.target.value })}
              placeholder="Ingrese el apellido materno"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="usuario@ejemplo.com"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Contraseña</Label>
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="Ingrese la contraseña"
              required
              minLength={6}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="rol">Rol</Label>
            <Select
              value={formData.id_rol ? String(formData.id_rol) : ""}
              onValueChange={(value) => setFormData({ ...formData, id_rol: Number.parseInt(value) })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccione un rol" />
              </SelectTrigger>
              <SelectContent>
                {roles.map((role) => (
                  <SelectItem key={role.id} value={String(role.id)}>
                    {role.nombre}
                  </SelectItem>
                ))}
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
