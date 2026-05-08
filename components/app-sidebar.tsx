"use client"

import { Bus, Users, UserCheck, Truck, MapPin, Route, LayoutDashboard, BarChart3 } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const menuItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Usuarios",
    url: "/usuarios",
    icon: Users,
  },
  {
    title: "Operadores",
    url: "/operadores",
    icon: UserCheck,
  },
  {
    title: "Camiones",
    url: "/camiones",
    icon: Truck,
  },
  {
    title: "Paradas",
    url: "/paradas",
    icon: MapPin,
  },
  {
    title: "Rutas",
    url: "/rutas",
    icon: Route,
  },
  {
    title: "Reportes",
    url: "/reportes",
    icon: BarChart3,
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar className="border-r border-primary-200 dark:border-primary-700 bg-gradient-to-b from-primary-500 to-primary-600 dark:from-primary-400 dark:to-primary-500">
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
            <Bus className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">UbiBus</h1>
            <p className="text-sm text-white/80">Sistema de Gestión</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.url}
                    className="text-white hover:bg-white/20 data-[active=true]:bg-white/30 data-[active=true]:text-white"
                  >
                    <Link href={item.url}>
                      <item.icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
