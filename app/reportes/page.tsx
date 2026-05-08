"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, FileSpreadsheet, TrendingUp, Users, Truck, AlertTriangle, Clock } from "lucide-react"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ComposedChart,
} from "recharts"

export default function ReportesPage() {
  // Datos para las gráficas
  const operatorsByStatusData = [
    { name: "Activos", value: 18, color: "#10B981" },
    { name: "Inactivos", value: 4, color: "#EF4444" },
    { name: "Vacaciones", value: 3, color: "#3B82F6" },
  ]

  const trucksByStatusData = [
    { name: "Operativo", value: 12 },
    { name: "Mantenimiento", value: 2 },
    { name: "Fuera de Servicio", value: 1 },
  ]

  const monthlyPerformanceData = [
    { month: "Ene", rutas: 120, operadores: 18, eficiencia: 92 },
    { month: "Feb", rutas: 135, operadores: 20, eficiencia: 89 },
    { month: "Mar", rutas: 150, operadores: 22, eficiencia: 94 },
    { month: "Abr", rutas: 145, operadores: 24, eficiencia: 91 },
    { month: "May", rutas: 165, operadores: 25, eficiencia: 95 },
    { month: "Jun", rutas: 170, operadores: 25, eficiencia: 94 },
  ]

  const routeUsageData = [
    { route: "Centro-Norte", trips: 245, percentage: 35 },
    { route: "Universidad", trips: 198, percentage: 28 },
    { route: "Circular", trips: 156, percentage: 22 },
    { route: "Industrial", trips: 105, percentage: 15 },
  ]

  // Nuevos datos para gráficas avanzadas
  const hourlyTrafficData = [
    { hour: "6am", pasajeros: 45, viajes: 8 },
    { hour: "7am", pasajeros: 120, viajes: 15 },
    { hour: "8am", pasajeros: 180, viajes: 18 },
    { hour: "9am", pasajeros: 95, viajes: 12 },
    { hour: "10am", pasajeros: 65, viajes: 10 },
    { hour: "12pm", pasajeros: 110, viajes: 14 },
    { hour: "2pm", pasajeros: 85, viajes: 11 },
    { hour: "5pm", pasajeros: 165, viajes: 17 },
    { hour: "6pm", pasajeros: 195, viajes: 19 },
    { hour: "7pm", pasajeros: 140, viajes: 16 },
    { hour: "8pm", pasajeros: 75, viajes: 10 },
  ]

  const performanceMetricsData = [
    { metric: "Puntualidad", value: 92, fullMark: 100 },
    { metric: "Satisfacción", value: 88, fullMark: 100 },
    { metric: "Mantenimiento", value: 85, fullMark: 100 },
    { metric: "Combustible", value: 78, fullMark: 100 },
    { metric: "Seguridad", value: 95, fullMark: 100 },
  ]

  const maintenanceCostData = [
    { month: "Ene", preventivo: 12000, correctivo: 8000, total: 20000 },
    { month: "Feb", preventivo: 11000, correctivo: 9500, total: 20500 },
    { month: "Mar", preventivo: 13000, correctivo: 7000, total: 20000 },
    { month: "Abr", preventivo: 12500, correctivo: 8500, total: 21000 },
    { month: "May", preventivo: 14000, correctivo: 6500, total: 20500 },
    { month: "Jun", preventivo: 13500, correctivo: 7500, total: 21000 },
  ]

  const routeEfficiencyData = [
    { route: "Ruta 1", onTime: 92, delayed: 8 },
    { route: "Ruta 2", onTime: 88, delayed: 12 },
    { route: "Ruta 3", onTime: 95, delayed: 5 },
    { route: "Ruta 4", onTime: 85, delayed: 15 },
    { route: "Ruta 5", onTime: 90, delayed: 10 },
  ]

  const handleDownloadPDF = () => {
    // Aquí iría la lógica para generar y descargar PDF
    alert("Generando reporte PDF...")
  }

  const handleDownloadExcel = () => {
    // Aquí iría la lógica para generar y descargar Excel
    alert("Generando reporte Excel...")
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Reportes y Análisis</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Visualiza métricas clave y descarga reportes detallados
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={handleDownloadPDF}
            variant="outline"
            className="border-primary-300 dark:border-primary-600 text-primary-700 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900/30 bg-transparent"
          >
            <FileText className="mr-2 h-4 w-4" />
            Descargar PDF
          </Button>
          <Button onClick={handleDownloadExcel} className="bg-primary-500 hover:bg-primary-600 text-white">
            <FileSpreadsheet className="mr-2 h-4 w-4" />
            Descargar Excel
          </Button>
        </div>
      </div>

      {/* Tarjetas de resumen */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Operadores</CardTitle>
            <Users className="h-4 w-4 text-primary-600 dark:text-primary-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">25</div>
            <p className="text-xs text-green-600 dark:text-green-400 mt-1">+12% vs mes anterior</p>
          </CardContent>
        </Card>

        <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Camiones Activos</CardTitle>
            <Truck className="h-4 w-4 text-primary-600 dark:text-primary-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">12/15</div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">80% de utilización</p>
          </CardContent>
        </Card>

        <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Eficiencia Promedio</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary-600 dark:text-primary-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">94%</div>
            <p className="text-xs text-green-600 dark:text-green-400 mt-1">+3% vs mes anterior</p>
          </CardContent>
        </Card>
      </div>

      {/* Gráficas principales */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfica de Operadores por Estado */}
        <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-gray-100">Operadores por Estado</CardTitle>
            <p className="text-sm text-gray-600 dark:text-gray-400">Distribución actual del personal</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={operatorsByStatusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {operatorsByStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Gráfica de Camiones por Estado */}
        <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-gray-100">Camiones por Estado</CardTitle>
            <p className="text-sm text-gray-600 dark:text-gray-400">Estado actual de la flota</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={trucksByStatusData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                <XAxis dataKey="name" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    border: "1px solid #E5E7EB",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="value" fill="#8e1516" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Análisis de Tráfico por Hora */}
      <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary-600 dark:text-primary-400" />
            Análisis de Tráfico por Hora
          </CardTitle>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Identifica horas pico para optimizar asignación de unidades
          </p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={hourlyTrafficData}>
              <defs>
                <linearGradient id="colorPasajeros" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorViajes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="hour" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                  border: "1px solid #E5E7EB",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="pasajeros"
                stroke="#3B82F6"
                fillOpacity={1}
                fill="url(#colorPasajeros)"
                name="Pasajeros"
              />
              <Area
                type="monotone"
                dataKey="viajes"
                stroke="#10B981"
                fillOpacity={1}
                fill="url(#colorViajes)"
                name="Viajes"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Métricas de Desempeño */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-gray-100">Métricas de Desempeño</CardTitle>
            <p className="text-sm text-gray-600 dark:text-gray-400">Evaluación integral del sistema</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <RadarChart data={performanceMetricsData}>
                <PolarGrid stroke="#374151" opacity={0.3} />
                <PolarAngleAxis dataKey="metric" stroke="#6B7280" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#6B7280" />
                <Radar name="Desempeño" dataKey="value" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Puntualidad por Ruta */}
        <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-gray-100">Puntualidad por Ruta</CardTitle>
            <p className="text-sm text-gray-600 dark:text-gray-400">Comparación de eficiencia operativa</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={routeEfficiencyData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                <XAxis type="number" stroke="#6B7280" />
                <YAxis dataKey="route" type="category" stroke="#6B7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    border: "1px solid #E5E7EB",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="onTime" stackId="a" fill="#10B981" name="A Tiempo %" radius={[0, 8, 8, 0]} />
                <Bar dataKey="delayed" stackId="a" fill="#EF4444" name="Retrasado %" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Análisis de Costos de Mantenimiento */}
      <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            Análisis de Costos de Mantenimiento
          </CardTitle>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Optimiza presupuesto priorizando mantenimiento preventivo
          </p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <ComposedChart data={maintenanceCostData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                  border: "1px solid #E5E7EB",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar dataKey="preventivo" fill="#10B981" name="Preventivo ($)" radius={[8, 8, 0, 0]} />
              <Bar dataKey="correctivo" fill="#EF4444" name="Correctivo ($)" radius={[8, 8, 0, 0]} />
              <Line type="monotone" dataKey="total" stroke="#F59E0B" strokeWidth={3} name="Total ($)" />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Rendimiento Mensual */}
      <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-gray-100">Rendimiento Mensual</CardTitle>
          <p className="text-sm text-gray-600 dark:text-gray-400">Evolución de rutas, operadores y eficiencia</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={monthlyPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                  border: "1px solid #E5E7EB",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="rutas" stroke="#3B82F6" strokeWidth={2} name="Rutas Completadas" />
              <Line type="monotone" dataKey="operadores" stroke="#10B981" strokeWidth={2} name="Operadores Activos" />
              <Line type="monotone" dataKey="eficiencia" stroke="#F59E0B" strokeWidth={2} name="Eficiencia %" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Uso de Rutas */}
      <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-gray-100">Uso de Rutas</CardTitle>
          <p className="text-sm text-gray-600 dark:text-gray-400">Rutas más utilizadas del mes</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {routeUsageData.map((route, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-900 dark:text-gray-100">{route.route}</span>
                  <span className="text-gray-600 dark:text-gray-400">
                    {route.trips} viajes ({route.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-primary-500 h-2 rounded-full transition-all"
                    style={{ width: `${route.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recomendaciones */}
      <Card className="border-primary-200 dark:border-primary-700 bg-white dark:bg-gray-800">
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-gray-100">Recomendaciones para Toma de Decisiones</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex-shrink-0 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                ✓
              </div>
              <div>
                <h4 className="font-semibold text-green-900 dark:text-green-300">Excelente Eficiencia</h4>
                <p className="text-sm text-green-700 dark:text-green-400 mt-1">
                  La eficiencia del 94% está por encima del objetivo del 90%. Mantener las prácticas actuales.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
              <div className="flex-shrink-0 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold">
                ⚠
              </div>
              <div>
                <h4 className="font-semibold text-yellow-900 dark:text-yellow-300">Utilización de Flota</h4>
                <p className="text-sm text-yellow-700 dark:text-yellow-400 mt-1">
                  Solo 12 de 15 camiones están operativos (80%). Considerar mantenimiento preventivo para los 3
                  restantes.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                i
              </div>
              <div>
                <h4 className="font-semibold text-blue-900 dark:text-blue-300">Optimización de Rutas</h4>
                <p className="text-sm text-blue-700 dark:text-blue-400 mt-1">
                  La ruta Centro-Norte representa el 35% del uso. Considerar agregar una unidad adicional en horas pico.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
              <div className="flex-shrink-0 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                📊
              </div>
              <div>
                <h4 className="font-semibold text-purple-900 dark:text-purple-300">Crecimiento de Personal</h4>
                <p className="text-sm text-purple-700 dark:text-purple-400 mt-1">
                  +12% en operadores activos indica expansión positiva. Planificar capacitación para nuevos ingresos.
                </p>
              </div>
            </div>

            {/* Nuevas recomendaciones */}
            <div className="flex items-start gap-3 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
              <div className="flex-shrink-0 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                🕐
              </div>
              <div>
                <h4 className="font-semibold text-orange-900 dark:text-orange-300">Horas Pico Identificadas</h4>
                <p className="text-sm text-orange-700 dark:text-orange-400 mt-1">
                  Mayor demanda entre 6-8pm (195 pasajeros). Asignar 2-3 unidades adicionales en este horario.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
              <div className="flex-shrink-0 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">
                🔧
              </div>
              <div>
                <h4 className="font-semibold text-red-900 dark:text-red-300">Optimizar Mantenimiento</h4>
                <p className="text-sm text-red-700 dark:text-red-400 mt-1">
                  Costos correctivos altos ($9,500 en Feb). Incrementar mantenimiento preventivo para reducir gastos
                  imprevistos.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
