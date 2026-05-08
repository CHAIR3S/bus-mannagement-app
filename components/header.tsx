"use client"

import { LogOut, User, Sun, Moon } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { SidebarTrigger } from "@/components/ui/sidebar"

export function Header() {
  const { setTheme, theme } = useTheme()

  return (
    <header className="flex h-16 items-center justify-between border-b border-primary-200 dark:border-primary-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="text-primary-600 dark:text-primary-400 hover:bg-primary-100 dark:hover:bg-primary-800" />
      </div>

      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="text-primary-600 dark:text-primary-400 hover:bg-primary-100 dark:hover:bg-primary-800"
        >
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center gap-2 text-primary-700 dark:text-primary-300 hover:bg-primary-100 dark:hover:bg-primary-800"
            >
              <User className="h-4 w-4" />
              <span>Juan Pérez</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem className="text-red-600 focus:text-red-600 dark:text-red-400 dark:focus:text-red-400">
              <LogOut className="mr-2 h-4 w-4" />
              Cerrar Sesión
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
