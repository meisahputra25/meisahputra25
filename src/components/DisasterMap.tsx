import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { Hospital, Layers, MapPin, Navigation, ShieldCheck, Tent } from 'lucide-react';
import { haversineDistanceKm } from '../data/bengkuluRegions';
import {
  BENGKULU_EVACUATION_POINTS,
  BENGKULU_EVACUATION_ROUTES,
  BENGKULU_HAZARD_ZONES,
} from '../data/disasterData';
import { EvacuationFacilityType, Regency, Village } from '../types/disaster';

interface DisasterMapProps {
  regency: Regency;
  village: Village;
}

const FACILITY_META: Record<
  EvacuationFacilityType,
  { label: string; color: string; short: string }
> = {
  titik_kumpul: { label: 'Titik Kumpul', color: '#F97316', short: 'TK' },
  tes: { label: 'TES (Sementara)', color: '#0284C7', short: 'TES' },
  tea: { label: 'TEA (Akhir)', color: '#16A34A', short: 'TEA' },
  faskes: { label: 'Puskesmas / RS', color: '#DC2626', short: 'RS' },
  posko_bpbd: { label: 'Posko BPBD', color: '#0F172A', short: 'BPBD' },
};

const HAZARD_COLORS: Record<string, { stroke: string; fill: string; label: string }> = {
  gempa_tsunami: { stroke: '#DC2626', fill: '#EF4444', label: 'Gempa & Tsunami' },
  banjir: { stroke: '#0284C7', fill: '#0EA5E9', label: 'Banjir / Luapan' },
  longsor: { stroke: '#D97706', fill: '#F59E0B', label: 'Tanah Longsor' },
  karhutla: { stroke: '#EA580C', fill: '#FB923C', label: 'Karhutla / Gambut' },
};

export const DisasterMap: React.FC<DisasterMapProps> = ({ regency, village }) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  const [showHazardZones, setShowHazardZones] = useState(true);
  const [showEvacuation, setShowEvacuation] = useState(true);
  const [showRoutes, setShowRoutes] = useState(true);

  const nearbyPoints = useMemo(() => {
    return BENGKULU_EVACUATION_POINTS.map((pt) => ({
      ...pt,
      distanceKm: Math.round(haversineDistanceKm(village.lat, village.lng, pt.lat, pt.lng) * 10) / 10,
    }))
      .sort((a, b) => a.distanceKm - b.distanceKm)
      .slice(0, 6);
  }, [village.lat, village.lng]);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [village.lat, village.lng],
      zoom: 12,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    layerGroupRef.current = group;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  // Update map center & overlays whenever village or layer toggles change
  useEffect(() => {
    const map = mapInstanceRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    map.setView([village.lat, village.lng], 12, { animate: true });
    group.clearLayers();

    // 1. Selected Village Marker
    const villageIcon = L.divIcon({
      className: 'custom-village-pin',
      html: `<div style="width:18px;height:18px;border-radius:9999px;background:#F97316;border:3px solid #FFFFFF;box-shadow:0 2px 8px rgba(15,23,42,0.4);"></div>`,
      iconSize: [18, 18],
      iconAnchor: [9, 9],
    });

    L.marker([village.lat, village.lng], { icon: villageIcon })
      .bindPopup(
        `<div style="min-width:180px">
          <div style="font-weight:700;color:#0F172A;font-size:13px">${village.type} ${village.name}</div>
          <div style="color:#475569;font-size:11px;margin-top:2px">${regency.name} · Elevasi ${village.elevationM} mdpl</div>
          <div style="color:#EA580C;font-family:monospace;font-size:11px;margin-top:4px">Kode BMKG: ${village.adm4}</div>
        </div>`
      )
      .addTo(group);

    // 2. Hazard Zones Layer
    if (showHazardZones) {
      BENGKULU_HAZARD_ZONES.forEach((zone) => {
        const style = HAZARD_COLORS[zone.hazard] || HAZARD_COLORS.banjir;
        L.circle(zone.center, {
          radius: zone.radiusM,
          color: style.stroke,
          weight: 2,
          fillColor: style.fill,
          fillOpacity: 0.18,
        })
          .bindPopup(
            `<div style="min-width:200px">
              <div style="font-weight:700;color:#0F172A;font-size:13px">${zone.name}</div>
              <div style="font-size:11px;font-weight:600;color:${style.stroke};margin-top:2px">Risiko ${zone.riskLevel} · ${style.label}</div>
              <div style="color:#475569;font-size:11px;margin-top:4px;line-height:1.4">${zone.description}</div>
            </div>`
          )
          .addTo(group);
      });
    }

    // 3. Evacuation Routes Layer
    if (showRoutes) {
      BENGKULU_EVACUATION_ROUTES.forEach((route) => {
        L.polyline(route.points, {
          color: '#F97316',
          weight: 4,
          dashArray: '8 6',
          opacity: 0.9,
        })
          .bindPopup(
            `<div style="font-size:12px;font-weight:700;color:#0F172A">${route.name}</div>`
          )
          .addTo(group);
      });
    }

    // 4. Evacuation Points Layer (Titik Kumpul, TES, TEA, Faskes, Posko BPBD)
    if (showEvacuation) {
      BENGKULU_EVACUATION_POINTS.forEach((pt) => {
        const meta = FACILITY_META[pt.type];
        const markerIcon = L.divIcon({
          className: 'custom-evac-pin',
          html: `<div style="padding:2px 6px;border-radius:6px;background:${meta.color};color:#FFFFFF;font-weight:700;font-size:10px;border:2px solid #FFFFFF;box-shadow:0 2px 6px rgba(15,23,42,0.3);white-space:nowrap;">${meta.short}</div>`,
          iconSize: [36, 22],
          iconAnchor: [18, 11],
        });

        L.marker([pt.lat, pt.lng], { icon: markerIcon })
          .bindPopup(
            `<div style="min-width:200px">
              <div style="font-size:11px;font-weight:700;color:${meta.color}">${meta.label}</div>
              <div style="font-weight:700;color:#0F172A;font-size:13px;margin-top:2px">${pt.name}</div>
              <div style="color:#475569;font-size:11px;margin-top:2px">${pt.address}</div>
              <div style="color:#334155;font-size:11px;margin-top:4px">Elevasi: ${pt.elevationM} mdpl${pt.capacity ? ` · Kapasitas ±${pt.capacity} jiwa` : ''}</div>
              <div style="color:#475569;font-size:11px;margin-top:4px;line-height:1.35">${pt.notes}</div>
            </div>`
          )
          .addTo(group);
      });
    }
  }, [village, regency, showHazardZones, showEvacuation, showRoutes]);

  const handleFocusPoint = (lat: number, lng: number) => {
    mapInstanceRef.current?.setView([lat, lng], 14, { animate: true });
  };

  return (
    <section aria-labelledby="map-section-title" className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="map-section-title" className="text-xl font-extrabold tracking-tight text-slate-900">
            Peta Risiko Bencana &amp; Titik Evakuasi
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Menampilkan zona kerawanan dan lokasi aman terdekat dari {village.type} {village.name}.
          </p>
        </div>

        {/* Layer Filter Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Layer:
          </span>
          <button
            type="button"
            onClick={() => setShowHazardZones((v) => !v)}
            className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap ${
              showHazardZones
                ? 'border-orange-300 bg-orange-50 text-orange-800'
                : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            Zona Risiko
          </button>
          <button
            type="button"
            onClick={() => setShowEvacuation((v) => !v)}
            className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap ${
              showEvacuation
                ? 'border-orange-300 bg-orange-50 text-orange-800'
                : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            Titik Evakuasi &amp; RS
          </button>
          <button
            type="button"
            onClick={() => setShowRoutes((v) => !v)}
            className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap ${
              showRoutes
                ? 'border-orange-300 bg-orange-50 text-orange-800'
                : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            Jalur Evakuasi
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Leaflet Map Canvas */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-8">
          <div
            ref={mapContainerRef}
            className="h-[360px] w-full sm:h-[430px]"
            aria-label="Peta WebGIS Risiko Bencana Provinsi Bengkulu"
          />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
            <span className="font-semibold text-slate-800">Legenda:</span>
            <span>● Oranye: Lokasi Desa Dipilih</span>
            <span>● Merah: Rawan Tsunami</span>
            <span>● Biru: Rawan Banjir</span>
            <span>● Kuning: Rawan Longsor</span>
            <span>--- Garis Putus: Jalur Evakuasi</span>
          </div>
        </div>

        {/* Nearest Evacuation Facilities List */}
        <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 lg:col-span-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">
              Titik Aman &amp; Faskes Terdekat
            </h3>
            <button
              type="button"
              onClick={() => handleFocusPoint(village.lat, village.lng)}
              className="text-xs font-semibold text-orange-600 hover:text-orange-700"
            >
              Pusatkan Desa
            </button>
          </div>

          <div className="mt-3 divide-y divide-slate-100 overflow-y-auto">
            {nearbyPoints.map((pt) => {
              const meta = FACILITY_META[pt.type];
              return (
                <button
                  key={pt.id}
                  type="button"
                  onClick={() => handleFocusPoint(pt.lat, pt.lng)}
                  className="flex w-full items-start justify-between gap-3 py-3 text-left transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-orange-500"
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold text-white"
                      style={{ backgroundColor: meta.color }}
                    >
                      {pt.type === 'faskes' ? (
                        <Hospital className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : pt.type === 'posko_bpbd' ? (
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : pt.type === 'tea' || pt.type === 'tes' ? (
                        <Tent className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-500">{meta.label}</p>
                      <p className="text-sm font-bold text-slate-900 leading-snug">{pt.name}</p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {pt.address} · Elevasi {pt.elevationM} mdpl
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-bold text-orange-600 tabular-nums">
                    <Navigation className="h-3 w-3" aria-hidden="true" />
                    {pt.distanceKm} km
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
