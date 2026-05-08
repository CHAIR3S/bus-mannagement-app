"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Edit, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { EditOperatorModal } from "@/components/modals/edit-operator-modal"

interface Operator {
  id: number
  name: string
  lastName: string
  age: number
  registrationDate: string
  status: "Activo" | "Inactivo" | "Vacaciones"
}

const mockOperators: Operator[] = [
  {
    id: 1,
    name: "Carlos",
    lastName: "Mendoza",
    age: 35,
    registrationDate: "2024-01-15",
    status: "Activo",
  },
  {
    id: 2,
    name: "Ana",
    lastName: "Rodríguez",
    age: 28,
    registrationDate: "2024-02-01",
    status: "Activo",
  },
  {
    id: 3,
    name: "Miguel",
    lastName: "Torres",
    age: 42,
    registrationDate: "2023-12-10",
    status: "Vacaciones",
  },
  {
    id: 4,
    name: "Laura",
    lastName: "Jiménez",
    age: 31,
    registrationDate: "2024-01-20",
    status: "Inactivo",
  },
]

export default function OperadoresPage() {
  const [operators, setOperators] = useState<Operator[]>(mockOperators)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [selectedOperator, setSelectedOperator] = useState<Operator | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredOperators = operators.filter((operator) =>
    `${operator.name} ${operator.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleEditOperator = (operatorData: Partial<Operator>) => {
    if (selectedOperator) {
      setOperators(
        operators.map((operator) =>
          operator.id === selectedOperator.id ? { ...operator, ...operatorData } : operator,
        ),
      )
      setIsEditModalOpen(false)
      setSelectedOperator(null)
    }
  }

  const openEditModal = (operator: Operator) => {
    setSelectedOperator(operator)
    setIsEditModalOpen(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Activo":
        return "bg-green-100 text-green-800"
      case "Inactivo":
        return "bg-red-100 text-red-800"
      case "Vacaciones":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Operadores</h1>
          <p className="text-gray-600 mt-2">Gestiona la información de los operadores</p>
        </div>
      </div>

      <Card className="border-yellow-200">
        <CardHeader>
          <CardTitle className="text-gray-900">Tabla con información de operadores</CardTitle>
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 text-gray-400" />
            <Input
              placeholder="Buscar operadores..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm border-yellow-200 focus:border-yellow-400"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Apellidos</TableHead>
                <TableHead>Edad</TableHead>
                <TableHead>Fecha de Alta</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Columnas de acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOperators.map((operator) => (
                <TableRow key={operator.id}>
                  <TableCell className="font-medium">{operator.name}</TableCell>
                  <TableCell>{operator.lastName}</TableCell>
                  <TableCell>{operator.age} años</TableCell>
                  <TableCell>{operator.registrationDate}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(operator.status)}>{operator.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openEditModal(operator)}
                      className="border-yellow-300 text-yellow-700 hover:bg-yellow-50"
                    >
                      <Edit className="mr-1 h-3 w-3" />
                      Editar
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <EditOperatorModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false)
          setSelectedOperator(null)
        }}
        onSubmit={handleEditOperator}
        operator={selectedOperator}
      />
    </div>
  )
}
