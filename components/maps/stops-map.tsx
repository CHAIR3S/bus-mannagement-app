"use client"

import { useEffect, useRef, useState, useImperativeHandle, forwardRef } from "react"
import type { Parada } from "@/lib/types"

interface StopsMapProps {
  stops: Parada[]
  selectedStop: Parada | null
  onStopClick: (stop: Parada) => void
  onMapClick: (lat: number, lng: number) => void
  isFullscreen?: boolean
}

const StopsMap = forwardRef<{ flyTo: (lat: number, lng: number) => void }, StopsMapProps>(
  ({ stops, selectedStop, onStopClick, onMapClick, isFullscreen = false }, ref) => {
    const mapRef = useRef<HTMLDivElement>(null)
    const mapInstanceRef = useRef<any>(null)
    const markersRef = useRef<Map<number, any>>(new Map())
    const [isLoaded, setIsLoaded] = useState(false)
    const [mapReady, setMapReady] = useState(false)

    useImperativeHandle(ref, () => ({
      flyTo: (lat: number, lng: number) => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.flyTo([lat, lng], 16, {
            duration: 1.5,
            easeLinearity: 0.25,
          })
        }
      },
    }))

    useEffect(() => {
      if (mapInstanceRef.current) {
        const timer = setTimeout(() => {
          mapInstanceRef.current.invalidateSize()
          if (stops.length > 0) {
            const bounds = stops.map((stop) => [stop.latitud, stop.longitud])
            if (bounds.length > 0) {
              mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50] })
            }
          }
        }, 150)

        return () => clearTimeout(timer)
      }
    }, [isFullscreen, stops])

    useEffect(() => {
      if (typeof window === "undefined" || mapReady) return

      const initMap = async () => {
        try {
          const L = (await import("leaflet")).default

          delete (L.Icon.Default.prototype as any)._getIconUrl
          L.Icon.Default.mergeOptions({
            iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
            iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
            shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
          })

          if (mapRef.current && !mapInstanceRef.current) {
            const map = L.map(mapRef.current).setView([20.5289, -100.8157], 13)

            L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
              attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            }).addTo(map)

            map.on("click", (e: any) => {
              onMapClick(e.latlng.lat, e.latlng.lng)
            })

            mapInstanceRef.current = map
            setIsLoaded(true)
            setMapReady(true)
          }
        } catch (error) {
          console.error("Error loading map:", error)
        }
      }

      initMap()
    }, [mapReady, onMapClick])

    useEffect(() => {
      if (!isLoaded || !mapInstanceRef.current) return

      const updateMarkers = async () => {
        const L = (await import("leaflet")).default

        const defaultIcon = L.icon({
          iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
          iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
          shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
          iconSize: [25, 41],
          iconAnchor: [12, 41],
          popupAnchor: [1, -34],
          shadowSize: [41, 41],
        })

        const selectedIcon = L.icon({
          iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
          shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
          iconSize: [25, 41],
          iconAnchor: [12, 41],
          popupAnchor: [1, -34],
          shadowSize: [41, 41],
        })

        stops.forEach((stop) => {
          const existingMarker = markersRef.current.get(stop.id_parada)

          if (existingMarker) {
            existingMarker.setIcon(selectedStop?.id_parada === stop.id_parada ? selectedIcon : defaultIcon)
            existingMarker.setLatLng([stop.latitud, stop.longitud])
          } else {
            const marker = L.marker([stop.latitud, stop.longitud], {
              icon: selectedStop?.id_parada === stop.id_parada ? selectedIcon : defaultIcon,
            })
              .addTo(mapInstanceRef.current)
              .bindPopup(
                `<div style="text-align: left;">
                <h3 style="font-weight: 600; color: #111827; margin: 0 0 4px 0;">${stop.nombre}</h3>
                <p style="color: #4B5563; font-size: 12px; margin: 4px 0;">${stop.calle_referencia}</p>
              </div>`,
              )
              .on("click", () => onStopClick(stop))

            markersRef.current.set(stop.id_parada, marker)
          }
        })

        const currentStopIds = new Set(stops.map((s) => s.id_parada))
        markersRef.current.forEach((marker, id) => {
          if (!currentStopIds.has(id)) {
            marker.remove()
            markersRef.current.delete(id)
          }
        })
      }

      updateMarkers()
    }, [stops, selectedStop, isLoaded, onStopClick])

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

StopsMap.displayName = "StopsMap"

export default StopsMap
