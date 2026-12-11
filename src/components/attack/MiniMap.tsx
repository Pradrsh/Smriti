"use client";

import React, { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

interface MiniMapProps {
  lat: number;
  lng: number;
  label: string;
}

export function MiniMap({ lat, lng, label }: MiniMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mapInstance: import("leaflet").Map | null = null;
    let isMounted = true;

    async function init() {
      const leafletMod = await import("leaflet");
      const L = leafletMod.default ?? leafletMod;
      if (!isMounted || !containerRef.current) return;

      const container = containerRef.current as HTMLDivElement & {
        _leaflet_id?: number;
      };
      if (container._leaflet_id) {
        container._leaflet_id = undefined;
      }

      mapInstance = L.map(container, {
        center: [lat, lng],
        zoom: 7,
        zoomControl: true,
        scrollWheelZoom: false,
        attributionControl: true,
      });

      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
        {
          attribution: "&copy; OpenStreetMap &copy; CARTO",
          maxZoom: 18,
          opacity: 0.55,
        }
      ).addTo(mapInstance);

      try {
        const geoRes = await fetch("/geo/india-states.min.json");
        if (geoRes.ok && isMounted && mapInstance) {
          const geoData = await geoRes.json();
          L.geoJSON(geoData, {
            style: {
              color: "#8C857B",
              weight: 1,
              fillColor: "#FFFFFF",
              fillOpacity: 0.85,
            },
          }).addTo(mapInstance);
        }
      } catch {}

      if (!isMounted || !mapInstance) return;

      L.circleMarker([lat, lng], {
        radius: 8,
        color: "#9B2226",
        fillColor: "#B45309",
        fillOpacity: 0.92,
        weight: 2,
      })
        .bindPopup(label)
        .addTo(mapInstance);

      setTimeout(() => {
        mapInstance?.invalidateSize();
      }, 120);
    }

    init();

    return () => {
      isMounted = false;
      if (mapInstance) {
        mapInstance.remove();
        mapInstance = null;
      }
    };
  }, [lat, lng, label]);

  return (
    <div
      ref={containerRef}
      style={{ height: "208px", width: "100%" }}
      className="rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)] z-0"
      aria-label={label}
    />
  );
}
