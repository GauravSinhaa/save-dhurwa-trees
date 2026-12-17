"use client";

import React from "react";
import dynamic from "next/dynamic";
import type { BloodBankRecord } from "./BloodBankMapInner";

const BloodBankMapInner = dynamic(() => import("./BloodBankMapInner"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[460px] rounded-3xl bg-gray-100 flex flex-col items-center justify-center text-gray-500 border border-gray-200 animate-pulse">
      <div className="w-10 h-10 rounded-full border-4 border-rose-600 border-t-transparent animate-spin mb-3"></div>
      <p className="font-semibold text-sm text-gray-800">Loading Ranchi Blood Bank GIS Map...</p>
      <p className="text-xs text-gray-500 mt-1">Plotting Licensed Government, Red Cross &amp; Hospital Centres</p>
    </div>
  ),
});

interface BloodBankInteractiveMapProps {
  centres: BloodBankRecord[];
  selectedId: string;
  onSelect: (id: string) => void;
  language: "en" | "hi";
}

export const BloodBankInteractiveMap: React.FC<BloodBankInteractiveMapProps> = (props) => {
  return <BloodBankMapInner {...props} />;
};
