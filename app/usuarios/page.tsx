"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Search, Trash2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { CreateUserModal } from "@/components/modals/create-user-modal"
import { EditUserModal } from "@/components/modals/edit-user-modal"
import { usersService } from "@/services/users"
import { rolesService } from "@/services/roles"
import type { User, Role } from "@/lib/types"
import { toast } from "sonner"

export default function UsuariosPage() {
  const [users, setUsers] = useState<User[]>([])
  const [roles, setRoles] = useState<Role[]>([])
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(true)

  const fetchUsers = async () => {
    setLoading(true)
    const { data, error } = await usersService.getAll()
    if (error) {
      console.error("Error al cargar usuarios:", error)
      toast.error("Error al cargar usuarios")
    } else if (data) {
      setUsers(data)
    }
    setLoading(false)
  }

  const fetchRoles = async () => {
    const { data, error } = await rolesService.getAll()
    if (error) {
      console.error("Error al cargar roles:", error)
      toast.error("Error al cargar roles")
    } else if (data) {
      setRoles(data)
    }
  }

  useEffect(() => {
    fetchUsers()
    fetchRoles()
  }, [])

  const getRoleName = (roleId: number) => {
    const role = roles.find((r) => r.id === roleId)
    return role?.nombre ?? `ID ${roleId}`
  }

  const filteredUsers = users.filter(
    (user) =>
      user.nombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.apellido_paterno?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.apellido_materno?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleCreateUser = async (userData: Omit<User, "id_usuario" | "created_at"> & { password: string }) => {
    const { data, error } = await usersService.create(userData)
    if (error) {
      console.error("Error al crear usuario:", error)
      toast.error(`Error al crear usuario: ${error.message || "Error desconocido"}`)
    } else if (data) {
      await fetchUsers()
      setIsCreateModalOpen(false)
      toast.success("Usuario creado exitosamente")
    }
  }

  const handleEditUser = async (userData: Partial<User>) => {
    if (selectedUser) {
      const { data, error } = await usersService.update(selectedUser.id_usuario, userData)
      if (error) {
        console.error("Error al editar usuario:", error)
        toast.error(`Error al editar usuario: ${error.message || "Error desconocido"}`)
      } else if (data) {
        await fetchUsers()
        setIsEditModalOpen(false)
        setSelectedUser(null)
        toast.success("Usuario actualizado exitosamente")
      }
    }
  }

  const handleDeleteUser = async (userId: string) => {
    if (window.confirm("¿Estás seguro de eliminar este usuario?")) {
      const { error } = await usersService.delete(userId)
      if (error) {
        console.error("Error al eliminar usuario:", error)
        toast.error(`Error al eliminar usuario: ${error.message || "Error desconocido"}`)
      } else {
        await fetchUsers()
        toast.success("Usuario eliminado exitosamente")
      }
    }
  }

  const openEditModal = (user: User) => {
    setSelectedUser(user)
    setIsEditModalOpen(true)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Cargando usuarios...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Usuarios</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Gestiona los usuarios del sistema</p>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)} className="bg-primary-500 hover:bg-primary-600 text-white">
          <Plus className="mr-2 h-4 w-4" />
          Crear Usuario
        </Button>
      </div>

      <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-gray-100">Lista de Usuarios</CardTitle>
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 text-gray-400" />
            <Input
              placeholder="Buscar usuarios..."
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
                <TableHead className="text-gray-700 dark:text-gray-300">Nombre Completo</TableHead>
                <TableHead className="text-gray-700 dark:text-gray-300">Email</TableHead>
                <TableHead className="text-gray-700 dark:text-gray-300">Rol</TableHead>
                <TableHead className="text-gray-700 dark:text-gray-300">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id_usuario} className="hover:bg-primary-50 dark:hover:bg-primary-900/20">
                  <TableCell className="font-medium text-gray-900 dark:text-gray-100">
                    {user.nombre} {user.apellido_paterno} {user.apellido_materno}
                  </TableCell>
                  <TableCell className="text-gray-700 dark:text-gray-300">{user.email}</TableCell>
                  <TableCell className="text-gray-700 dark:text-gray-300">
                    <Badge className="bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400">
                      {getRoleName(user.id_rol)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEditModal(user)}
                        className="border-primary-300 dark:border-primary-600 text-primary-700 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900/30"
                      >
                        <Edit className="mr-1 h-3 w-3" />
                        Editar
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteUser(user.id_usuario)}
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

      <CreateUserModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateUser}
        roles={roles}
      />

      <EditUserModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false)
          setSelectedUser(null)
        }}
        onSubmit={handleEditUser}
        user={selectedUser}
        roles={roles}
      />
    </div>
  )
}
