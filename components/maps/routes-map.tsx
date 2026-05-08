"use client"

import { useEffect, useRef, useState, useImperativeHandle, forwardRef } from "react"
import type { Ruta, Parada } from "@/lib/types"

interface RouteWithStops extends Ruta {
  paradas: Array<Parada & { orden: number }>
}

interface RoutesMapProps {
  routes: RouteWithStops[]
  selectedRoute: RouteWithStops | null
  onRouteClick: (route: RouteWithStops) => void
  isFullscreen?: boolean
}

const ROUTE_COLORS = ["#3B82F6", "#10B981", "#EF4444", "#F59E0B", "#8B5CF6", "#EC4899"]

const ORS_API_KEY =
  "eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjU3ZjJhZjNkOGQ5MDQxNDY5MzJhODczNDFkMmJmNTg5IiwiaCI6Im11cm11cjY0In0="
const ORS_API_URL = "https://api.openrouteservice.org/v2/directions/driving-car/geojson"

async function fetchRouteGeometry(coordinates: [number, number][]): Promise<[number, number][] | null> {
  try {
    // Validate coordinates
    if (!coordinates || coordinates.length < 2) {
      return null
    }

    // Filter out invalid coordinates
    const validCoordinates = coordinates.filter(
      (coord) => coord && coord.length === 2 && !isNaN(coord[0]) && !isNaN(coord[1]),
    )

    if (validCoordinates.length < 2) {
      return null
    }

    const response = await fetch(ORS_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: ORS_API_KEY,
      },
      body: JSON.stringify({
        coordinates: validCoordinates,
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("[v0] OpenRouteService API error:", response.status, errorText)
      return null
    }

    const data = await response.json()

    if (data.features && data.features[0] && data.features[0].geometry) {
      const geometry = data.features[0].geometry

      if (geometry.type === "LineString" && geometry.coordinates) {
        // Convert from [lng, lat] to [lat, lng] for Leaflet
        return geometry.coordinates.map((coord: [number, number]) => [coord[1], coord[0]] as [number, number])
      }
    }

    return null
  } catch (error) {
    console.error("[v0] Error fetching route from OpenRouteService:", error)
    return null
  }
}

const RoutesMap = forwardRef<{ toggleFullscreen: () => void }, RoutesMapProps>(
  ({ routes, selectedRoute, onRouteClick, isFullscreen = false }, ref) => {
    const mapRef = useRef<HTMLDivElement>(null)
    const mapInstanceRef = useRef<any>(null)
    const layersRef = useRef<any[]>([])
    const [isLoaded, setIsLoaded] = useState(false)

    useImperativeHandle(ref, () => ({
      toggleFullscreen: () => {
        // Fullscreen is now handled by parent component
      },
    }))

    useEffect(() => {
      if (mapInstanceRef.current) {
        // Esperar a que el DOM se actualice completamente
        const timer = setTimeout(() => {
          mapInstanceRef.current.invalidateSize()
          // Recentrar el mapa si hay rutas
          if (routes.length > 0) {
            const allStops = routes.flatMap((route) => route.paradas)
            if (allStops.length > 0) {
              const bounds = allStops.map((stop) => [stop.latitud, stop.longitud])
              mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50] })
            }
          }
        }, 150)

        return () => clearTimeout(timer)
      }
    }, [isFullscreen, routes])

    useEffect(() => {
      if (typeof window === "undefined") return

      const initMap = async () => {
        try {
          const L = (await import("leaflet")).default

          delete (L.Icon.Default.prototype as any)._getIconUrl
          L.Icon.Default.mergeOptions({
            iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
            iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
            shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
          })

          if (!mapInstanceRef.current && mapRef.current) {
            const map = L.map(mapRef.current).setView([20.5289, -100.8157], 13)

            L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
              attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            }).addTo(map)

            mapInstanceRef.current = map
            setIsLoaded(true)
          }
        } catch (error) {
          console.error("Error loading map:", error)
        }
      }

      initMap()

      return () => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.remove()
          mapInstanceRef.current = null
        }
      }
    }, [])

    useEffect(() => {
      if (!isLoaded || !mapInstanceRef.current) return

      const updateRoutes = async () => {
        const L = (await import("leaflet")).default

        layersRef.current.forEach((layer) => layer.remove())
        layersRef.current = []

        const defaultIcon = L.icon({
          iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
          iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
          shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
          iconSize: [25, 41],
          iconAnchor: [12, 41],
          popupAnchor: [1, -34],
          shadowSize: [41, 41],
        })

        for (let index = 0; index < routes.length; index++) {
          const route = routes[index]
          const routeColor = ROUTE_COLORS[index % ROUTE_COLORS.length]

          const validStops = route.paradas.filter(
            (stop) => stop.latitud != null && stop.longitud != null && !isNaN(stop.latitud) && !isNaN(stop.longitud),
          )

          if (validStops.length < 2) {
            continue
          }

          // Get coordinates in [lng, lat] format for OpenRouteService
          const coordinates: [number, number][] = validStops.map((stop) => [stop.longitud, stop.latitud])

          const routeGeometry = await fetchRouteGeometry(coordinates)

          // Use realistic geometry if available, otherwise fall back to straight lines
          const positions: [number, number][] = routeGeometry || validStops.map((stop) => [stop.latitud, stop.longitud])

          const polyline = L.polyline(positions, {
            color: selectedRoute?.id_ruta === route.id_ruta ? routeColor : routeColor + "80",
            weight: selectedRoute?.id_ruta === route.id_ruta ? 5 : 3,
          })
            .addTo(mapInstanceRef.current)
            .on("click", () => onRouteClick(route))

          layersRef.current.push(polyline)

          // Add markers for stops
          validStops.forEach((stop, stopIndex) => {
            const marker = L.marker([stop.latitud, stop.longitud], {
              icon: defaultIcon,
            })
              .addTo(mapInstanceRef.current)
              .bindPopup(
                `<div style="text-align: left;">
                <h3 style="font-weight: 600; color: #111827; margin: 0 0 4px 0;">${stop.nombre}</h3>
                <p style="color: #4B5563; font-size: 12px; margin: 4px 0;">Parada ${stopIndex + 1} - ${route.origen_ruta_descripcion || "Ruta"}</p>
              </div>`,
              )

            layersRef.current.push(marker)
          })
        }
      }

      updateRoutes()
    }, [routes, selectedRoute, isLoaded, onRouteClick])

    return (
      <>
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
        <div
          ref={mapRef}
          className={`rounded-lg overflow-hidden border-2 border-gray-200 dark:border-gray-700 ${
            isFullscreen ? "h-[calc(100vh-16rem)]" : "h-96"
          }`}
          style={{ minHeight: isFullscreen ? "calc(100vh - 16rem)" : "24rem" }}
        />
      </>
    )
  },
)

RoutesMap.displayName = "RoutesMap"

export default RoutesMap
