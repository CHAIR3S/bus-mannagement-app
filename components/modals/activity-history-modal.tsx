"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { Clock, User, Truck, MapPin, RouteIcon, Filter, Calendar } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface ActivityHistoryModalProps {
  isOpen: boolean
  onClose: () => void
}

type ActivityType = "all" | "operator" | "stop" | "route" | "truck"

export function ActivityHistoryModal({ isOpen, onClose }: ActivityHistoryModalProps) {
  const [selectedFilter, setSelectedFilter] = useState<ActivityType>("all")
  const [startDate, setStartDate] = useState<Date | undefined>(undefined)
  const [endDate, setEndDate] = useState<Date | undefined>(undefined)

  // Mock activity data - in real app, this would come from a database
  const activities = [
    {
      id: 1,
      type: "operator" as const,
      icon: User,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-50 dark:bg-green-900/30",
      message: "Operador Carlos Mendoza asignado al Camión #001",
      timestamp: "Hace 5 minutos",
      date: new Date(Date.now() - 5 * 60 * 1000),
    },
    {
      id: 2,
      type: "stop" as const,
      icon: MapPin,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-50 dark:bg-blue-900/30",
      message: "Nueva parada agregada en Av. Principal",
      timestamp: "Hace 15 minutos",
      date: new Date(Date.now() - 15 * 60 * 1000),
    },
    {
      id: 3,
      type: "route" as const,
      icon: RouteIcon,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-50 dark:bg-purple-900/30",
      message: "Ruta Centro-Norte actualizada",
      timestamp: "Hace 30 minutos",
      date: new Date(Date.now() - 30 * 60 * 1000),
    },
    {
      id: 4,
      type: "truck" as const,
      icon: Truck,
      color: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-50 dark:bg-orange-900/30",
      message: "Camión #005 enviado a mantenimiento",
      timestamp: "Hace 1 hora",
      date: new Date(Date.now() - 60 * 60 * 1000),
    },
    {
      id: 5,
      type: "operator" as const,
      icon: User,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-50 dark:bg-green-900/30",
      message: "Nuevo operador registrado: María González",
      timestamp: "Hace 2 horas",
      date: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
    {
      id: 6,
      type: "route" as const,
      icon: RouteIcon,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-50 dark:bg-purple-900/30",
      message: "Ruta Universidad completada exitosamente",
      timestamp: "Hace 3 horas",
      date: new Date(Date.now() - 3 * 60 * 60 * 1000),
    },
    {
      id: 7,
      type: "stop" as const,
      icon: MapPin,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-50 dark:bg-blue-900/30",
      message: "Parada 'Plaza Mayor' desactivada temporalmente",
      timestamp: "Hace 4 horas",
      date: new Date(Date.now() - 4 * 60 * 60 * 1000),
    },
    {
      id: 8,
      type: "truck" as const,
      icon: Truck,
      color: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-50 dark:bg-orange-900/30",
      message: "Camión #003 completó mantenimiento preventivo",
      timestamp: "Hace 5 horas",
      date: new Date(Date.now() - 5 * 60 * 60 * 1000),
    },
    {
      id: 9,
      type: "operator" as const,
      icon: User,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-50 dark:bg-green-900/30",
      message: "Operador Juan Pérez inició turno matutino",
      timestamp: "Hace 6 horas",
      date: new Date(Date.now() - 6 * 60 * 60 * 1000),
    },
    {
      id: 10,
      type: "route" as const,
      icon: RouteIcon,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-50 dark:bg-purple-900/30",
      message: "Nueva ruta 'Industrial-Centro' creada",
      timestamp: "Hace 8 horas",
      date: new Date(Date.now() - 8 * 60 * 60 * 1000),
    },
    {
      id: 11,
      type: "stop" as const,
      icon: MapPin,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-50 dark:bg-blue-900/30",
      message: "Parada 'Terminal Norte' reactivada",
      timestamp: "Hace 10 horas",
      date: new Date(Date.now() - 10 * 60 * 60 * 1000),
    },
    {
      id: 12,
      type: "truck" as const,
      icon: Truck,
      color: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-50 dark:bg-orange-900/30",
      message: "Camión #008 asignado a Ruta 4",
      timestamp: "Hace 12 horas",
      date: new Date(Date.now() - 12 * 60 * 60 * 1000),
    },
  ]

  const filteredActivities = activities.filter((activity) => {
    // Filtro por tipo
    if (selectedFilter !== "all" && activity.type !== selectedFilter) {
      return false
    }

    // Filtro por fecha de inicio
    if (startDate && activity.date < startDate) {
      return false
    }

    // Filtro por fecha de fin
    if (endDate) {
      const endOfDay = new Date(endDate)
      endOfDay.setHours(23, 59, 59, 999)
      if (activity.date > endOfDay) {
        return false
      }
    }

    return true
  })

  const getFilterLabel = (type: ActivityType) => {
    const labels = {
      all: "Todas",
      operator: "Operadores",
      stop: "Paradas",
      route: "Rutas",
      truck: "Camiones",
    }
    return labels[type]
  }

  const clearDateFilters = () => {
    setStartDate(undefined)
    setEndDate(undefined)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] bg-white dark:bg-gray-800">
        <DialogHeader>
          <DialogTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary-600 dark:text-primary-400" />
            Historial de Actividad
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-3 pb-2 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            <span className="text-sm text-gray-600 dark:text-gray-400">Filtrar por tipo:</span>
            {(["all", "operator", "stop", "route", "truck"] as ActivityType[]).map((type) => (
              <Button
                key={type}
                variant={selectedFilter === type ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedFilter(type)}
                className={`text-xs ${
                  selectedFilter === type
                    ? "bg-primary-500 hover:bg-primary-600 text-white dark:bg-primary-600 dark:hover:bg-primary-700"
                    : "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                {getFilterLabel(type)}
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Calendar className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            <span className="text-sm text-gray-600 dark:text-gray-400">Filtrar por fecha:</span>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="text-xs bg-transparent">
                  {startDate ? format(startDate, "dd/MM/yyyy", { locale: es }) : "Fecha inicio"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent mode="single" selected={startDate} onSelect={setStartDate} initialFocus />
              </PopoverContent>
            </Popover>

            <span className="text-gray-500 dark:text-gray-400">-</span>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="text-xs bg-transparent">
                  {endDate ? format(endDate, "dd/MM/yyyy", { locale: es }) : "Fecha fin"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <CalendarComponent mode="single" selected={endDate} onSelect={setEndDate} initialFocus />
              </PopoverContent>
            </Popover>

            {(startDate || endDate) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearDateFilters}
                className="text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
              >
                Limpiar fechas
              </Button>
            )}
          </div>
        </div>

        <div className="text-sm text-gray-600 dark:text-gray-400">
          Mostrando {filteredActivities.length} de {activities.length} actividades
        </div>

        <ScrollArea className="h-[50vh] pr-4">
          <div className="space-y-3">
            {filteredActivities.map((activity) => (
              <div
                key={activity.id}
                className={`flex items-start gap-3 p-4 rounded-lg border ${activity.bgColor} border-gray-200 dark:border-gray-700`}
              >
                <div className={`p-2 rounded-lg bg-white dark:bg-gray-800`}>
                  <activity.icon className={`h-5 w-5 ${activity.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm text-gray-900 dark:text-gray-100 font-medium">{activity.message}</p>
                    <Badge variant="outline" className="text-xs whitespace-nowrap">
                      {getFilterLabel(activity.type as ActivityType)}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {activity.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
