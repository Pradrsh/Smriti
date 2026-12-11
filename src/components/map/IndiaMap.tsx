"use client";

import React, { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
import { pickText, type Locale } from "@/lib/i18n";
import type { Attack } from "@/lib/schema";

interface IndiaMapProps {
  attacks: Attack[];
  lang: Locale;
}

export function IndiaMap({ attacks, lang }: IndiaMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mapError, setMapError] = useState<string | null>(null);

  useEffect(() => {
    let mapInstance: import("leaflet").Map | null = null;
    let isMounted = true;

    async function init() {
      try {
        const leafletMod = await import("leaflet");
        const L = leafletMod.default ?? leafletMod;
        (window as unknown as { L: typeof L }).L = L;

        await import("leaflet.markercluster");

        if (!isMounted || !containerRef.current) return;

        const container = containerRef.current as HTMLDivElement & {
          _leaflet_id?: number;
        };
        if (container._leaflet_id) {
          container._leaflet_id = undefined;
        }

        mapInstance = L.map(container, {
          center: [22.5, 80.5],
          zoom: 5,
          minZoom: 4,
          maxZoom: 14,
          zoomSnap: 0.5,
        });

        // Optional background tile layer (gracefully ignored if blocked/offline)
        L.tileLayer(
          "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
          {
            attribution: "&copy; OpenStreetMap &copy; CARTO | Survey of India depiction",
            maxZoom: 18,
            opacity: 0.55,
          }
        ).addTo(mapInstance);

        // Local India states & national boundary GeoJSON (always renders reliably)
        try {
          const geoRes = await fetch("/geo/india-states.min.json");
          if (geoRes.ok && isMounted && mapInstance) {
            const geoData = await geoRes.json();
            const geoLayer = L.geoJSON(geoData, {
              style: {
                color: "#8C857B",
                weight: 1,
                fillColor: "#FFFFFF",
                fillOpacity: 0.85,
              },
              onEachFeature: (feature, layer) => {
                if (feature.properties?.name) {
                  layer.bindTooltip(feature.properties.name, {
                    sticky: true,
                    direction: "top",
                    opacity: 0.85,
                  });
                }
              },
            }).addTo(mapInstance);
            mapInstance.fitBounds(geoLayer.getBounds(), { padding: [16, 16] });
          }
        } catch {
          // Non-fatal if GeoJSON fetch fails
        }

        if (!isMounted || !mapInstance) return;

        const LWithCluster = L as unknown as {
          markerClusterGroup?: () => L.LayerGroup;
        };
        const windowLWithCluster = (
          window as unknown as { L?: { markerClusterGroup?: () => L.LayerGroup } }
        ).L;

        const createCluster =
          LWithCluster.markerClusterGroup ?? windowLWithCluster?.markerClusterGroup;

        const layerGroup: L.LayerGroup = createCluster
          ? createCluster()
          : L.layerGroup();

        attacks.forEach((attack) => {
          const marker = L.circleMarker(
            [attack.location.lat, attack.location.lng],
            {
              radius: 9,
              color: "#9B2226",
              fillColor: "#B45309",
              fillOpacity: 0.92,
              weight: 2,
            }
          );

          const title = pickText(attack.title, lang);
          const city = pickText(attack.location.city, lang);
          const state = pickText(attack.location.state, lang);
          const linkLabel = lang === "hi" ? "विवरण देखें" : "View details";
          const gmapsLabel = lang === "hi" ? "गूगल मैप्स" : "Google Maps";
          const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${attack.location.lat},${attack.location.lng}`;

          marker.bindPopup(
            `<div style="font-family: Inter, sans-serif; min-width: 200px;">
              <div style="font-size: 11px; color: #5F5A52;">${attack.date}</div>
              <div style="font-weight: 600; font-size: 13px; margin: 2px 0 4px; color: #1C1B19;">${title}</div>
              <div style="font-size: 12px; color: #5F5A52; margin-bottom: 8px;">${city}, ${state}</div>
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px;">
                <a href="/${lang}/attacks/${attack.slug}" style="font-size: 12px; font-weight: 600; color: #B45309; text-decoration: none;">${linkLabel} →</a>
                <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer" style="font-size: 11px; color: #5F5A52; text-decoration: underline;">${gmapsLabel} ↗</a>
              </div>
            </div>`
          );

          layerGroup.addLayer(marker);
        });

        mapInstance.addLayer(layerGroup);

        setTimeout(() => {
          mapInstance?.invalidateSize();
        }, 120);
      } catch (err) {
        if (isMounted) {
          setMapError(
            err instanceof Error ? err.message : "Unable to load map."
          );
        }
      }
    }

    init();

    return () => {
      isMounted = false;
      if (mapInstance) {
        mapInstance.remove();
        mapInstance = null;
      }
    };
  }, [attacks, lang]);

  if (mapError) {
    return (
      <div className="p-8 text-center text-sm text-[var(--danger)]">
        {mapError}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{ height: "560px", width: "100%" }}
      className="rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)] z-0"
      aria-label={lang === "hi" ? "भारत घटना मानचित्र" : "India incident map"}
    />
  );
}
