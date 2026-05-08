"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bus, Loader2 } from "lucide-react"
import { toast } from "sonner"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Intentar iniciar sesión
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (authError) {
        toast.error("Error al iniciar sesión", {
          description: authError.message,
        })
        setIsLoading(false)
        return
      }

      if (!authData.user) {
        toast.error("Error al iniciar sesión", {
          description: "No se pudo obtener la información del usuario",
        })
        setIsLoading(false)
        return
      }

      // Obtener el rol del usuario desde la tabla users
      const { data: userData, error: userError } = await supabase
        .from("users")
        .select(
          `
          id_usuario,
          email,
          nombre,
          apellido_paterno,
          apellido_materno,
          id_rol,
          roles (
            id,
            nombre
          )
        `,
        )
        .eq("id_usuario", authData.user.id)
        .single()

      if (userError || !userData) {
        toast.error("Error al obtener información del usuario", {
          description: "No se pudo verificar el rol del usuario",
        })
        await supabase.auth.signOut()
        setIsLoading(false)
        return
      }

      // Verificar que el usuario tenga rol de Admin (id_rol = 2)
      if (userData.id_rol !== 2) {
        toast.error("Acceso denegado", {
          description: "Solo los administradores pueden acceder al sistema",
        })
        await supabase.auth.signOut()
        setIsLoading(false)
        return
      }

      // Si todo está bien, redirigir al dashboard
      toast.success("Bienvenido", {
        description: `Hola ${userData.nombre} ${userData.apellido_paterno}`,
      })

      router.push("/")
    } catch (error) {
      console.error("Error during login:", error)
      toast.error("Error inesperado", {
        description: "Ocurrió un error al intentar iniciar sesión",
      })
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <Card className="w-full max-w-md shadow-2xl border-2 border-primary-200 dark:border-primary-800">
        <CardHeader className="space-y-4 text-center">
          <div className="mx-auto w-16 h-16 bg-primary-500 dark:bg-primary-600 rounded-full flex items-center justify-center">
            <Bus className="w-10 h-10 text-white" />
          </div>
          <div>
            <CardTitle className="text-3xl font-bold text-gray-900 dark:text-gray-100">UbiBus</CardTitle>
            <CardDescription className="text-base mt-2 text-gray-600 dark:text-gray-400">
              Sistema de Gestión de Autobuses
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700 dark:text-gray-300">
                Correo Electrónico
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@ubibus.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
                className="border-gray-300 dark:border-gray-600 focus:border-primary-500 dark:focus:border-primary-400"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-700 dark:text-gray-300">
                Contraseña
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
                className="border-gray-300 dark:border-gray-600 focus:border-primary-500 dark:focus:border-primary-400"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-primary-500 hover:bg-primary-600 dark:bg-primary-600 dark:hover:bg-primary-700 text-white font-semibold py-6 text-base"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Iniciando sesión...
                </>
              ) : (
                "Iniciar Sesión"
              )}
            </Button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Solo usuarios con rol de{" "}
              <span className="font-semibold text-primary-600 dark:text-primary-400">Administrador</span> pueden acceder
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
