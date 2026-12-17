"use client";

import React, { useEffect, useRef } from "react";
import L from "leaflet";
import { Phone, ExternalLink, MapPin, ShieldCheck } from "lucide-react";

export interface BloodBankRecord {
  id: string;
  name_en: string;
  name_hi: string;
  category: string;
  area: string;
  address: string;
  coordinates: number[];
  phones: string[];
  email?: string;
  components: string[];
  free_thalassemia: boolean;
  open_24x7: boolean;
  demo_sync_hours_ago: number;
  demo_stock: Record<string, number>;
  notes: string;
}

interface BloodBankMapInnerProps {
  centres: BloodBankRecord[];
  selectedId: string;
  onSelect: (id: string) => void;
  language: "en" | "hi";
}

export default function BloodBankMapInner({
  centres,
  selectedId,
  onSelect,
  language,
}: BloodBankMapInnerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [23.362, 85.325],
      zoom: 12,
      minZoom: 10,
      maxZoom: 18,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    layerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    centres.forEach((c) => {
      const isSelected = c.id === selectedId;
      const color =
        c.category === "GOVT"
          ? "#059669"
          : c.category === "CHARITABLE"
          ? "#d97706"
          : "#e11d48";

      const marker = L.circleMarker([c.coordinates[0], c.coordinates[1]], {
        radius: isSelected ? 11 : 8,
        fillColor: color,
        color: isSelected ? "#111827" : "#ffffff",
        weight: isSelected ? 3 : 2,
        opacity: 1,
        fillOpacity: 0.92,
      });

      marker.bindTooltip(
        `<strong>${language === "hi" ? c.name_hi : c.name_en}</strong><br/>${c.area} • ${c.phones[0]}`,
        { direction: "top" }
      );

      marker.on("click", () => {
        onSelect(c.id);
      });

      marker.addTo(layer);
    });
  }, [centres, selectedId, language, onSelect]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const target = centres.find((c) => c.id === selectedId);
    if (target) {
      map.panTo([target.coordinates[0], target.coordinates[1]], { animate: true });
    }
  }, [selectedId, centres]);

  const active = centres.find((c) => c.id === selectedId) || centres[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-200 p-3 shadow-sm overflow-hidden">
        <div ref={containerRef} className="w-full h-[460px] rounded-2xl z-0" />
        <div className="mt-3 px-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-600">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
              Govt / PSU / Defence
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-600"></span>
              Charitable / Red Cross
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
              Private Hospital
            </span>
          </div>
          <span className="text-gray-400">Locality-level coordinates • Call desk before visit</span>
        </div>
      </div>

      {active && (
        <div className="lg:col-span-5 bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                active.category === "GOVT"
                  ? "bg-emerald-100 text-emerald-900"
                  : active.category === "CHARITABLE"
                  ? "bg-amber-100 text-amber-900"
                  : "bg-rose-100 text-rose-900"
              }`}
            >
              {active.category === "GOVT"
                ? "Government / PSU"
                : active.category === "CHARITABLE"
                ? "Charitable / Red Cross"
                : "Private Hospital"}
            </span>
            <span className="text-xs font-semibold text-gray-500">
              {active.open_24x7 ? "24×7 Desk" : "Day Hours"}
            </span>
          </div>

          <div>
            <h3 className="text-lg font-extrabold text-gray-900 leading-snug">
              {language === "hi" ? active.name_hi : active.name_en}
            </h3>
            <p className="text-xs text-gray-600 mt-1 flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
              <span>{active.address}</span>
            </p>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-3.5 space-y-2 text-xs">
            <div className="font-bold text-gray-900">Verified Helpline Numbers:</div>
            <div className="flex flex-wrap gap-2">
              {active.phones.map((p) => (
                <a
                  key={p}
                  href={`tel:${p}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-gray-300 font-mono font-bold text-rose-700 hover:bg-rose-50"
                >
                  <Phone className="w-3 h-3" />
                  <span>{p}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-bold text-gray-700">Available Components:</div>
            <div className="flex flex-wrap gap-1.5">
              {active.components.map((cp) => (
                <span
                  key={cp}
                  className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-900 border border-rose-200 text-xs font-semibold"
                >
                  {cp}
                </span>
              ))}
              {active.free_thalassemia && (
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-bold inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                  Free Thalassemia / Sickle Cell
                </span>
              )}
            </div>
          </div>

          <p className="text-xs text-gray-600 leading-relaxed">{active.notes}</p>

          <div className="pt-2 flex flex-wrap gap-2">
            <a
              href={`tel:${active.phones[0]}`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold shadow-sm"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call {active.phones[0]}</span>
            </a>
            <a
              href="https://eraktkosh.mohfw.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-900 text-xs font-bold"
            >
              <span>Check Live Stock on e-RaktKosh</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
